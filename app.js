/* ============================================================================
   Egypt Tech Companies Intelligence Platform — behaviour
   ----------------------------------------------------------------------------
   Reads window.APP_DATA (data.js) and renders the page:

   - company search in Arabic and English (normalised hamza/ta/ya spelling),
     with an accessible combobox, keyboard navigation and suggestions
   - the company report card (mention counts only, never a score)
   - the descriptive two-company comparison table
   - the quarterly economic chart and the topic bar charts
   - a scrollspy that highlights the current section in the sticky nav

   Deliberately dependency-free: plain DOM APIs in one closure. Copy lives in
   index.html, numbers in data.js, rendering and interaction here.
   ============================================================================ */
(function () {
  'use strict';

  var DATA = window.APP_DATA;
  var CONTACT_EMAIL = ""; // TODO: set the real contact email after the owner supplies it.
  var companies = DATA.companies;
  var arabicNames = DATA.arabicNames;
  var searchAliases = DATA.searchAliases;
  var dimLabels = DATA.dimLabels;
  var quarters = DATA.quarters;
  var confidenceLevels = Object.freeze({
    postType: "ضعيفة",
    economy: "ضعيفة",
    salaryDetection: "ضعيفة",
    topics: "متوسطة",
    companyDetection: "متوسطة",
    roles: "الأقوى بين التصنيفات"
  });

  /* ---------- dataset preparation ---------- */
  /* every company carries its name in Arabic and English, so search works
     in both; aliases are the other spellings people actually type */
  companies.forEach(function (c) {
    c.nameAr = arabicNames[c.name] || c.name;
    c.aliases = searchAliases[c.name] || [];
  });
  /* ---------- search normalisation and matching ---------- */

/* normalize Arabic spelling so hamza, ta marbuta, diacritics and spacing
   never block a match: أمازون = امازون, ثقة = ثقه, حالا = حالاً, باي موب = بايموب */
function normalizeSearch(s){
  return String(s||"").toLowerCase()
    .replace(/[ً-ٰٟـ]/g,"")
    .replace(/[إأآٱ]/g,"ا").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ء/g,"")
    .replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ک/g,"ك").replace(/ی/g,"ي")
    .replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)})
    .replace(/[^a-z0-9؀-ۿ]+/g," ")
    .replace(/\s+/g," ").trim();
}
function compactSearch(s){return normalizeSearch(s).replace(/ /g,"")}
function searchTerms(c){return [c.name,c.nameAr].concat(c.aliases||[])}
function termRank(c,q){
  var qc=q.replace(/ /g,""), best=-1;
  searchTerms(c).forEach(function(t,i){
    var n=normalizeSearch(t), nc=n.replace(/ /g,""), r=-1;
    if(n===q||nc===qc)r=0;
    else if(n.indexOf(q)===0||nc.indexOf(qc)===0)r=1;
    else if(n.indexOf(q)>-1||nc.indexOf(qc)>-1)r=2;
    /* the two real names outrank aliases at the same match quality,
       so فودا lands on فودافون, not on an alias that starts with it */
    if(r>-1)r=r*2+(i>1?1:0);
    if(r>-1&&(best===-1||r<best))best=r;
  });
  return best;
}
function displayName(c){return c.nameAr+" · "+c.name}
function displayNameHtml(c){
  return '<span class="names"><bdi>'+esc(c.nameAr)+'</bdi> <span class="name-en" dir="ltr">'+esc(c.name)+'</span></span>';
}
/* companies under 5 mentions carry only their mention count here:
   no comments/dimensions/recency breakdown is published for them */
function mentionText(n){return n===1?"مرة واحدة":n===2?"مرتين":n+" مرات"}
function isWeak(c){return c.posts<5}
function badgeLabel(c){return isWeak(c)?"بيانات ضعيفة — مش كفاية لحكم":(c.confLabel||"غير كافية للاتجاه")}
function confidenceChip(classifier){
  var level=confidenceLevels[classifier],tone=level==="ضعيفة"?"weak":level==="متوسطة"?"medium":"strong";
  return '<span class="confidence-chip confidence-'+tone+'" aria-label="ثقة التصنيف: '+level+'">'+level+'</span>';
}
function renderConfidenceSlots(){
  Array.prototype.forEach.call(document.querySelectorAll(".confidence-slot"),function(slot){
    slot.innerHTML=confidenceChip(slot.getAttribute("data-confidence"));
  });
}
companies.forEach(function(c){

  if(!c.conf)c.conf="weak";
  if(c.comments===undefined)c.comments=null;
  if(!c.dims)c.dims={};
  if(!c.recency)c.recency=null;
  if(!c.note)c.note=isWeak(c)
    ? "اتذكرت "+mentionText(c.posts)+" بس في العينة — أقل من 5 مرات، فدي بيانات ضعيفة ومش كفاية لحكم ولا اتجاه ولا سكور."
    : "اتذكرت "+mentionText(c.posts)+" في العينة — لسه من غير اتجاه ولا سكور، وتفصيلة الكومنتات والأبعاد مش متاحة هنا.";
});

function esc(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bidiLabel(s){return esc(s).replace(/[A-Za-z][A-Za-z0-9]*(?:[ /-][A-Za-z0-9]+)*/g,function(run){return '<bdi dir="ltr">'+run+'</bdi>'})}
function pctOf(count,base){return base?(count/base*100).toFixed(1)+"%":""}
function barRow(label,count,max,cls,base,confidence){
  var w=max?Math.max(3,Math.round(count/max*100)):0;
  var approximate=confidence!=="roles",low=confidence==="weak",prefix=approximate?"~":"";
  var numClass=low?' class="num low-confidence-number"':' class="num"';
  var c=base?'<b'+numClass+'>'+prefix+count+'</b> · <span'+numClass+'>'+prefix+pctOf(count,base)+'</span>'
            :'<span'+numClass+'>'+prefix+count+'</span>';
  return '<div class="bar-row"><span>'+bidiLabel(label)+'</span><span class="track" aria-hidden="true"><span class="fill '+(cls||"")+
    '" style="width:'+w+'%"></span></span><span class="c">'+c+'</span></div>';
}

  /* ---------- DOM references and shared state ---------- */

var input=document.getElementById("search"), suggest=document.getElementById("suggest"),
    resultsLive=document.getElementById("search-results-live"),
    reportEl=document.getElementById("report"), statusEl=document.getElementById("search-status"),
    errorEl=document.getElementById("search-error"), clearBtn=document.getElementById("clear"),
    goBtn=document.getElementById("go"), form=document.getElementById("company-search");
var activeIndex=-1, currentMatches=[], selectedName="", loadTimer=null, suppressSuggest=false;

  /* ---------- report rendering ---------- */

function setStatus(html){statusEl.innerHTML=html}
function setError(msg){
  if(msg){errorEl.textContent="⚠ "+msg;errorEl.className="field-error show";input.setAttribute("aria-invalid","true")}
  else{errorEl.textContent="";errorEl.className="field-error";input.setAttribute("aria-invalid","false")}
}
function markSelected(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-company]"),function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-company")===selectedName ? "true" : "false");
  });
  clearBtn.hidden=!selectedName && !input.value.trim();
}
function recoveryButtons(){
  return '<div class="empty-actions"><span class="recovery-lead">جرّب واحدة من الأكتر ذكرًا:</span>'+
    companies.filter(function(c){return !isWeak(c)}).map(function(c){
      return '<button type="button" class="chip" data-recover="'+esc(c.name)+'">'+displayNameHtml(c)+'</button>';
    }).join("")+'</div>';
}
function bindRecovery(){
  Array.prototype.forEach.call(reportEl.querySelectorAll("[data-recover]"),function(b){
    b.addEventListener("click",function(){
      input.value=b.getAttribute("data-recover");
      runSearch(findCompany(input.value), true);
    });
  });
}
function renderEmptyInitial(){
  selectedName="";markSelected();
  reportEl.innerHTML='<div class="report-head"><h2 id="report-title" tabindex="-1">تقرير الشركة هيظهر هنا</h2>'+
    '<span class="badge med">لسه ما اخترتش</span></div>'+
    '<div class="summary3"><p>اكتب اسم الشركة فوق بالعربي أو بالإنجليزي — البحث بيغطي الـ89 شركة كلهم — أو اختار واحدة من الأكتر ذكرًا.</p>'+
    '<p>التقرير هيقولك اتذكرت كام مرة، واللي أقل من 5 مرات ذكر هيبان عليها بادج «بيانات ضعيفة — مش كفاية لحكم»، وليه لسه مفيش اتجاه أو سكور أو ترتيب لأي شركة.</p></div>';
}
function renderNotFound(q){
  selectedName="";markSelected();
  reportEl.innerHTML='<div class="report-head"><h2 id="report-title" tabindex="-1">مش لقينا «'+esc(q)+'» في العينة</h2>'+
    '<span class="badge none">مش في العينة</span></div>'+
    '<div class="summary3"><p>البحث بيغطي الـ89 شركة اللي اترصد ذكرهم في العينة، والاسم ده مش منهم.</p>'+
    '<p>ممكن تكون بره قاموس الشركات اللي التصنيف بيدوّر فيه، أو الجروب لسه ما ذكرهاش أصلًا — والاكتشاف ممكن يفوّت أسماء بره القاموس.</p>'+
    '<p>غياب الشركة من هنا مش معناه إنها كويسة ولا وحشة — معناه إن الجروب لسه ما اتكلمش عنها كفاية.</p></div>'+
    '<details class="warn note acc"><summary><span class="lead"><b>كل الـ89 شركة في البحث</b> — واللي أقل من 5 مرات ذكر عليها بادج بيانات ضعيفة.</span></summary>'+
    '<div class="note-body"><p>عدد مرات الذكر بيظهر لكل شركة اتذكرت، واللي أقل من <span class="num">5</span> مرات عليها بادج «بيانات ضعيفة — مش كفاية لحكم». الاتجاه من <span class="num">10</span>، المقارنة العادلة من <span class="num">30</span>، والترتيب من <span class="num">50</span> — وكلها بتجارب مستقلة مؤكدة، مش بعدد مرات الذكر، ومفيش سكور لأي شركة لحد دلوقتي.</p></div></details>'+
    recoveryButtons();
  bindRecovery();
}
function renderReport(c){
  selectedName=c.name;markSelected();
  var weak=isWeak(c);
  var dimKeys=Object.keys(dimLabels);
  var dimMax=Math.max.apply(null,dimKeys.map(function(k){return c.dims[k]||0}).concat([1]));
  var dimHtml=dimKeys.map(function(k){return barRow(dimLabels[k],c.dims[k]||0,dimMax,"",null,"medium")}).join("");
  var verdict=weak
    ? "مفيش اتجاه ولا مقارنة جودة ولا ترتيب ولا سكور على الرقم ده — هو بيقول «اتذكرت» بس."
    : "لسه من غير اتجاه ولا مقارنة ولا ترتيب: عدد التجارب المستقلة المؤكدة مش محسوب بعد.";
  var mentionLine='<b>'+displayNameHtml(c)+'</b> اتذكرت حسب التصنيف في <span class="num">~'+c.posts+'</span> بوست مختلف'+
    (c.comments===null?'':' و<span class="num">~'+c.comments+'</span> كومنت')+
    ' في العينة — وعدد الذكر تقريبي.'+
    (c.comments===null?' المتاح هنا عدد مرات الذكر بس، من غير تفصيلة كومنتات أو أبعاد أو حداثة ذكر.':'');
  var commentsStat=c.comments===null
    ? '<div class="bigstat"><div class="v is-text">مش متاحة</div><div class="l">تفصيلة الكومنتات — للشركات قليلة الذكر بنعرض عدد مرات الذكر بس</div></div>'
    : '<div class="bigstat"><div class="v num medium-confidence-number">~'+c.comments+'</div><div class="l">كومنت على البوستات دي — رقم ثانوي</div></div>';
  var detailsHtml=c.recency
    ? '<details class="disclose"><summary>ليه الرقم ده تقريبي؟ تفاصيل الأبعاد وحداثة الذكر — وليه المشاعر مش معروضة</summary>'+
      '<p class="empty-note empty-note-tight"><b>مشاعر الشركة مش معروضة:</b> عينة التحقق أظهرت إن مشاعر الشركات غير قابلة للنشر من الكلمات لوحدها.</p>'+
      '<div class="dimension-block"><div><h3>الأبعاد اللي رصدها التصنيف في الكومنتات '+confidenceChip("topics")+'</h3>'+dimHtml+
      '<p class="empty-note empty-note-snug">كل بُعد بعدده لوحده، مفيش رقم واحد مخلوط، والأعداد تقريبية. الصفر معناه «ما ظهرش في التصنيف»، مش «وحش».</p></div></div>'+
      '<p class="muted-block">حداثة الذكر: <span class="num">~'+c.recency.last6m+'</span> بوست آخر 6 شهور، '+
      '<span class="num">~'+c.recency["6to12m"]+'</span> من 6 لـ12 شهر، <span class="num">~'+c.recency.older+'</span> أقدم من سنة. '+
      'الكلام القديم وزنه أقل في أي قراءة مستقبلية.</p></details>'
    : '<details class="disclose"><summary>ليه الرقم ده تقريبي؟ وليه مفيش تفاصيل أكتر من عدد الذكر؟</summary>'+
      (weak
        ? '<p class="empty-note empty-note-tight">الشركة دي اتذكرت '+mentionText(c.posts)+' بس، فأي تفصيلة كومنتات أو أبعاد أو حداثة ذكر هتبقى مبنية على بوست أو اتنين وتعمل انطباع مش حقيقي. عشان كده بنعرض عدد مرات الذكر وبادج «بيانات ضعيفة — مش كفاية لحكم» بس، من غير سكور.</p>'
        : '<p class="empty-note empty-note-tight">المتاح هنا عدد مرات الذكر بس، من غير تفصيلة كومنتات أو أبعاد أو حداثة ذكر — فمفيش اتجاه ولا سكور على الرقم ده.</p>')+
      '<p class="empty-note empty-note-snug"><b>ومشاعر الشركة مش معروضة أصلًا:</b> عينة تحقق أعمى على <span class="num">200</span> بوست أظهرت إن مشاعر الشركات غير قابلة للنشر من الكلمات لوحدها.</p></details>';
  reportEl.innerHTML=
   '<div class="report-head"><h2 id="report-title" tabindex="-1">'+displayNameHtml(c)+'</h2><span class="badge '+c.conf+'">'+badgeLabel(c)+'</span></div>'+
   '<div class="summary3"><p>'+mentionLine+' '+confidenceChip("companyDetection")+'</p>'+
   '<p>'+esc(c.note)+'</p><p>'+verdict+'</p></div>'+
   '<div class="bigstats">'+
     '<div class="bigstat primary"><div class="v is-text">لسه مش محسوبة</div><div class="l">تجارب مستقلة مؤكدة — الرقم الأساسي، والعتبات بتتحسب منه</div></div>'+
     '<div class="bigstat"><div class="v num medium-confidence-number">~'+c.posts+'</div><div class="l">بوست مختلف ذكرها — رقم ثانوي</div></div>'+
     commentsStat+
     (weak
       ? '<div class="bigstat"><div class="v is-text">بيانات ضعيفة</div><div class="l">أقل من 5 مرات ذكر — مش كفاية لحكم ولا اتجاه ولا سكور</div></div>'
       : '<div class="bigstat"><div class="v num">0</div><div class="l">أسابيع انفجار (4+ بوستات في أسبوع) — مفيش علامة حملة</div></div>')+
   '</div>'+
   '<div class="threshold"><div class="track" aria-hidden="true"><div class="fill"></div></div>'+
    '<div class="marks"><span>الاتجاه 10 تجارب مؤكدة</span><span>المقارنة 30</span><span>الترتيب 50</span></div>'+
    '<p class="cap">شريط التقدم فاضي لأن التجارب المؤكدة لسه مش محسوبة — مش لأنها صفر.</p></div>'+
   detailsHtml;
}
function renderLoading(name){
  reportEl.setAttribute("aria-busy","true");
  goBtn.disabled=true;goBtn.textContent="بنجهز بيانات الشركة…";
  setStatus('<span class="spinner" aria-hidden="true"></span> بنجهز تقرير <b><bdi>'+esc(name)+'</bdi></b>…');
  reportEl.innerHTML='<h2 id="report-title" class="sr-only">بنجهز التقرير</h2>'+
    '<div class="skeleton" aria-hidden="true"><div class="sk big"></div><div class="sk"></div>'+
    '<div class="sk mid"></div><div class="sk"></div></div>';
}
function finishLoading(){
  reportEl.setAttribute("aria-busy","false");
  goBtn.disabled=false;goBtn.textContent="شوف بيانات الشركة";
}
function runSearch(c, moveFocus){
  var q=input.value.trim();
  closeSuggest();setError("");
  if(loadTimer)clearTimeout(loadTimer);
  renderLoading(c?displayName(c):q);
  loadTimer=setTimeout(function(){
    finishLoading();
    if(c){
      renderReport(c);
      setStatus('✓ ده تقرير <b>'+displayNameHtml(c)+'</b> — اتذكرت في <span class="num">~'+c.posts+
        '</span> بوست'+(c.comments===null?'':' و<span class="num">~'+c.comments+'</span> كومنت')+
        '، و'+badgeLabel(c)+'.');
    }else{
      renderNotFound(q);
      setStatus('مفيش تقرير لـ<b>'+esc(q)+'</b> في العينة الحالية — جرّب اسم من الاقتراحات اللي تحت التقرير.');
    }
    clearBtn.hidden=false;
    if(moveFocus){
      var t=document.getElementById("report-title");
      if(t)t.focus({preventScroll:true});
      var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      reportEl.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});
    }
  },320);
}
function findCompany(q){
  q=normalizeSearch(q); if(!q) return null;
  var ranked=companies.map(function(c,i){return {c:c,i:i,r:termRank(c,q)}})
    .filter(function(x){return x.r>-1})
    .sort(function(a,b){return a.r-b.r||a.i-b.i});
  if(!ranked.length) return null;
  /* an exact or prefix match wins outright; a lone substring match is
     unambiguous too, but several substring matches need the suggestions */
  if(ranked[0].r<4||ranked.length===1) return ranked[0].c;
  return null;
}
function selectedCompany(){
  for(var i=0;i<companies.length;i++) if(companies[i].name===selectedName) return companies[i];
  return null;
}
function closeSuggest(){
  suggest.className="suggest";suggest.innerHTML="";
  input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");
  resultsLive.textContent="";
  activeIndex=-1;currentMatches=[];
}
function paintActive(){
  Array.prototype.forEach.call(suggest.children,function(el,i){
    el.className=i===activeIndex?"active":"";
    el.setAttribute("aria-selected",i===activeIndex?"true":"false");
  });
  if(activeIndex>-1){
    input.setAttribute("aria-activedescendant","suggest-"+activeIndex);
    suggest.children[activeIndex].scrollIntoView({block:"nearest"});
  }else input.removeAttribute("aria-activedescendant");
}
function showSuggest(){
  var q=normalizeSearch(input.value);
  /* an empty field shows a short starting list; all 89 would bury the
     page under a dropdown nobody asked to open */
  currentMatches=!q?companies.slice(0,6):companies
    .map(function(c,i){return {c:c,i:i,r:termRank(c,q)}})
    .filter(function(x){return x.r>-1})
    .sort(function(a,b){return a.r-b.r||a.i-b.i})
    .map(function(x){return x.c});
  activeIndex=-1;
  resultsLive.textContent="عدد النتائج: "+currentMatches.length+".";
  if(!currentMatches.length){
    suggest.innerHTML='<div role="option" aria-selected="false" aria-disabled="true" id="suggest-none">'+
      '<span>مفيش شركة بالاسم ده في الـ89 شركة اللي اتذكرت</span><span class="hint">دوس Enter تشوف ليه</span></div>';
    suggest.className="suggest open";input.setAttribute("aria-expanded","true");return;
  }
  suggest.innerHTML=currentMatches.map(function(c,i){
    return '<div role="option" aria-selected="false" id="suggest-'+i+'" data-name="'+esc(c.name)+'">'+
      displayNameHtml(c)+
      '<span class="hint"><span class="num">~'+c.posts+'</span> بوست · '+badgeLabel(c)+'</span></div>';
  }).join("");
  suggest.className="suggest open";input.setAttribute("aria-expanded","true");
  Array.prototype.forEach.call(suggest.children,function(el){
    el.addEventListener("mousedown",function(e){
      e.preventDefault();
      input.value=el.getAttribute("data-name");
      runSearch(findCompany(input.value),true);
    });
  });
}
  /* ---------- search interaction ---------- */

input.addEventListener("input",function(){
  setError("");
  clearBtn.hidden=!input.value.trim()&&!selectedName;
  if(selectedName){
    var sel=selectedCompany(), nq=normalizeSearch(input.value);
    var matches=!!sel&&searchTerms(sel).some(function(term){return normalizeSearch(term)===nq||compactSearch(term)===nq.replace(/ /g,"")});
    Array.prototype.forEach.call(document.querySelectorAll("[data-company]"),function(b){
      b.setAttribute("aria-pressed",matches&&b.getAttribute("data-company")===selectedName?"true":"false");
    });
    if(!matches)setStatus('البيانات اللي تحت لسه بتاعة <b>'+(sel?displayNameHtml(sel):esc(selectedName))+'</b> — عدّلت الاسم، دوس «شوف بيانات الشركة» عشان نحدّثها.');
  }
  showSuggest();
});
input.addEventListener("focus",function(){if(suppressSuggest){suppressSuggest=false;return}showSuggest()});
input.addEventListener("keydown",function(e){
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
    e.preventDefault();
    if(!currentMatches.length){showSuggest();if(!currentMatches.length)return}
    activeIndex=e.key==="ArrowDown"
      ?(activeIndex+1)%currentMatches.length
      :(activeIndex-1+currentMatches.length)%currentMatches.length;
    paintActive();
  }else if(e.key==="Enter"&&activeIndex>-1&&currentMatches[activeIndex]){
    e.preventDefault();
    input.value=currentMatches[activeIndex].name;
    runSearch(currentMatches[activeIndex],true);
  }else if(e.key==="Escape"){
    if(suggest.className.indexOf("open")>-1){closeSuggest()}
    else if(input.value){input.value="";setError("");clearBtn.hidden=!selectedName;
      var sel2=selectedCompany();
      setStatus(selectedName?'اتمسح الاسم — التقرير اللي تحت لسه بتاع <b>'+(sel2?displayNameHtml(sel2):esc(selectedName))+'</b>.'
                             :"اتمسح الاسم — اكتب اسم شركة أو اختار واحدة من اللي فوق.");}
  }else if(e.key==="Home"&&currentMatches.length){
    e.preventDefault();activeIndex=0;paintActive();
  }else if(e.key==="End"&&currentMatches.length){
    e.preventDefault();activeIndex=currentMatches.length-1;paintActive();
  }
});
document.addEventListener("click",function(e){
  if(!e.target.closest(".searchbox")) closeSuggest();
});
form.addEventListener("submit",function(e){
  e.preventDefault();
  if(!input.value.trim()){
    closeSuggest();
    setError("اكتب اسم الشركة الأول، أو اختار واحدة من الأكتر ذكرًا.");
    setStatus("البحث فاضي — اكتب اسم شركة عشان نعرض تقريرها.");
    suppressSuggest=true;input.focus();
    return;
  }
  runSearch(findCompany(input.value),true);
});
clearBtn.addEventListener("click",function(){
  if(loadTimer)clearTimeout(loadTimer);
  finishLoading();closeSuggest();setError("");
  input.value="";renderEmptyInitial();
  setStatus("اتمسح البحث — اختار شركة جديدة لما تكون جاهز.");
  clearBtn.hidden=true;suppressSuggest=true;input.focus();
});
var contactForm=document.getElementById("policy-contact-form"),
    contactStatus=document.getElementById("contact-status");
contactForm.addEventListener("submit",function(e){
  e.preventDefault();
  if(!CONTACT_EMAIL.trim()){
    contactStatus.textContent="لسه محتاجة عنوان تواصل حقيقي عشان الطلب يتبعت. ابعتلي العنوان عشان أفعّله.";
    return;
  }
  var requestType=contactForm.elements["request-type"].value;
  var requestNames={reply:"طلب حق الرد",correction:"طلب تصحيح رقم أو تصنيف",deletion:"طلب حذف رقم"};
  var subject="سوء العمل — "+requestNames[requestType];
  var body=[
    "نوع الطلب: "+requestNames[requestType],
    "الاسم أو الصفة: "+contactForm.elements["name"].value.trim(),
    "إيميل للرد: "+contactForm.elements["reply-email"].value.trim(),
    "التفاصيل:",contactForm.elements.message.value.trim()
  ].join("\n");
  window.location.href="mailto:"+CONTACT_EMAIL.trim()+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
  contactStatus.textContent="اتفتحت مسودة الطلب في برنامج البريد.";
});

  /* ---------- company chips and cards ---------- */

/* chips (most-mentioned) + company cards: all 89, weak ones compact */
var chips=document.getElementById("chips"), compEl=document.getElementById("companies"),
    weakEl=document.getElementById("companies-weak");
companies.forEach(function(c){
  if(!isWeak(c)){
    var chip=document.createElement("button");
    chip.className="chip";chip.type="button";
    chip.setAttribute("data-company",c.name);chip.setAttribute("aria-pressed","false");
    chip.innerHTML=displayNameHtml(c);
    chip.addEventListener("click",function(){input.value=c.name;runSearch(c,true)});
    chips.appendChild(chip);
  }

  var card=document.createElement("button");
  card.className="company"+(isWeak(c)?" company-weak":"");card.type="button";
  card.setAttribute("data-company",c.name);card.setAttribute("aria-pressed","false");
  card.setAttribute("data-search",normalizeSearch(searchTerms(c).join(" ")));
  card.setAttribute("aria-label","شوف بيانات الشركة "+displayName(c));
  card.innerHTML='<span class="name">'+displayNameHtml(c)+'</span>'+
    (isWeak(c)
      ? '<span class="nums"><b class="num">~'+c.posts+'</b> '+
        (c.posts<=2?'مرة ذكر':'مرات ذكر')+' في العينة</span>'
      : '<span class="nums"><b class="num">~'+c.posts+'</b> بوست مختلف'+
        (c.comments===null?'':' · <span class="num">~'+c.comments+'</span> كومنت')+
        '<br>'+esc(c.note)+'</span>');
  card.addEventListener("click",function(){input.value=c.name;runSearch(c,true)});
  (isWeak(c)?weakEl:compEl).appendChild(card);
});
var weakFilter=document.getElementById("weak-company-filter"),
    weakFilterStatus=document.getElementById("weak-filter-status"),
    weakFilterEmpty=document.getElementById("weak-filter-empty");
function filterWeakCompanies(){
  var query=normalizeSearch(weakFilter.value),visible=0,total=weakEl.children.length;
  Array.prototype.forEach.call(weakEl.children,function(card){
    var matches=!query||card.getAttribute("data-search").indexOf(query)>-1;
    card.hidden=!matches;
    if(matches)visible++;
  });
  weakFilterStatus.textContent=visible+" من "+total+" شركة ظاهرة";
  weakFilterEmpty.hidden=visible!==0;
}
weakFilter.addEventListener("input",filterWeakCompanies);
filterWeakCompanies();

  /* ---------- two-company comparison ---------- */

/* compare two companies */
var cmpA=document.getElementById("compare-a"), cmpB=document.getElementById("compare-b"),
    cmpGo=document.getElementById("compare-go"), cmpResult=document.getElementById("compare-result");
var cmpIdleHtml=cmpResult.innerHTML;
companies.forEach(function(c){
  [cmpA,cmpB].forEach(function(sel){
    var o=document.createElement("option");o.value=c.name;o.textContent=displayName(c);sel.appendChild(o);
  });
});
cmpA.value=companies[2].name; cmpB.value=companies[3].name;
function syncCompareOptions(){
  Array.prototype.forEach.call(cmpA.options,function(o){o.disabled=o.value===cmpB.value});
  Array.prototype.forEach.call(cmpB.options,function(o){o.disabled=o.value===cmpA.value});
}
function resetCompare(){cmpResult.innerHTML=cmpIdleHtml}
function renderCompare(scrollToResult){
  var a=findCompany(cmpA.value), b=findCompany(cmpB.value);
  if(!a||!b) return;
  if(a.name===b.name){
    cmpResult.innerHTML='<p class="cmp-note">اخترت نفس الشركة مرتين — اختار شركتين مختلفتين عشان المقارنة تبقى لها معنى.</p>';
    return;
  }
  function numOrNA(v,suffix){return v===null||v===undefined?"مش متاحة":'<span class="num">~'+v+'</span>'+(suffix||"")}
  var rows=[
    ["بوست مختلف ذكرها",'<span class="num">~'+a.posts+'</span>','<span class="num">~'+b.posts+'</span>'],
    ["كومنت على بوستاتها",numOrNA(a.comments),numOrNA(b.comments)],
    ["تجارب مستقلة مؤكدة","لسه مش محسوبة","لسه مش محسوبة"],
    ["شارة البيانات",badgeLabel(a),badgeLabel(b)],
    ["ذكر آخر 6 شهور",numOrNA(a.recency?a.recency.last6m:null," بوست"),numOrNA(b.recency?b.recency.last6m:null," بوست")]
  ];
  Object.keys(dimLabels).forEach(function(k){
    rows.push(["ظهر في الكومنتات: "+dimLabels[k],
      a.comments===null?"مش متاحة":'<span class="num">'+(a.dims[k]||0)+'</span>',
      b.comments===null?"مش متاحة":'<span class="num">'+(b.dims[k]||0)+'</span>']);
  });
  cmpResult.innerHTML='<p class="cmp-status">✓ دي مقارنة <b>'+displayNameHtml(a)+'</b> و<b>'+displayNameHtml(b)+'</b> — بيانات وصفية متاحة، ومفيش فائز.'+
    ((isWeak(a)||isWeak(b))?' وفيه شركة بياناتها ضعيفة (أقل من 5 مرات ذكر) — المقارنة دي مش كفاية لحكم جودة.':'')+' '+confidenceChip("companyDetection")+'</p>'+
    '<table class="cmp-table"><caption class="sr-only">مقارنة وصفية بين '+esc(displayName(a))+' و'+esc(displayName(b))+': عدد مرات الذكر والكومنتات وحداثة الذكر والأبعاد المتاحة</caption>'+
    '<thead><tr><th scope="col">وجه المقارنة</th><th scope="col">'+displayNameHtml(a)+'</th>'+
    '<th scope="col">'+displayNameHtml(b)+'</th></tr></thead><tbody>'+
    rows.map(function(r){return '<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join("")+
    '</tbody></table>'+
    '<details class="warn note acc"><summary><span class="lead"><b>مفيش فائز هنا</b> — دي مقارنة وصفية للذكر والكومنتات، من غير حكم جودة.</span></summary>'+
    '<div class="note-body"><p>مشاعر الشركتين مش معروضة: عينة التحقق أظهرت إن مشاعر الشركات غير قابلة للنشر من الكلمات لوحدها. وأعداد الذكر تقريبية. '+
    'المقارنة العادلة محتاجة <span class="num">30</span> تجربة مستقلة مؤكدة لكل شركة، والاتنين لسه تحتها.</p></div></details>';
  if(scrollToResult){
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cmpResult.scrollIntoView({behavior:reduced?"auto":"smooth",block:"nearest"});
  }
}
cmpGo.addEventListener("click",function(){renderCompare(true)});
cmpA.addEventListener("change",function(){syncCompareOptions();resetCompare()});
cmpB.addEventListener("change",function(){syncCompareOptions();resetCompare()});
syncCompareOptions();

renderEmptyInitial();

  /* ---------- charts and tables ---------- */

/* economic quarters */

var maxPct=15;
document.getElementById("qchart").innerHTML=quarters.map(function(x){
  return '<div class="qcol low-confidence'+(x.thin?" thin":"")+'"><span class="pct-label"><span class="pct num low-confidence-number">~'+x.pct+'%</span><span class="qstatus">'+(x.thin?"رقيق":"كافي")+'</span></span>'+
    '<div class="bar" style="height:'+Math.round(x.pct/maxPct*150)+'px"></div>'+
    '<span class="ql num">'+x.q+'</span><span class="qn num">n='+x.posts+'</span></div>';
}).join("");
document.getElementById("qtable").innerHTML=quarters.map(function(x){
  return '<div class="qrow"><span class="q num">'+x.q+'</span>'+
    '<span class="d"><b class="num">'+x.posts+'</b> بوست (n) · <span class="num">'+x.comments+'</span> كومنت · '+
    '<b class="num low-confidence-number">~'+x.econ+'</b> بوست اقتصادي (~<span class="num low-confidence-number">'+x.pct+'%</span>) — '+x.detail+'</span>'+
    '<span class="tag '+(x.thin?"thin":"ok")+'">'+(x.thin?"رقيق":"كافي للترند")+'</span></div>';
}).join("");

/* bars: count + % of base n */
function fillBars(id,rows,base,confidence){
  var max=Math.max.apply(null,rows.map(function(r){return r[1]}));
  document.getElementById(id).innerHTML=rows.map(function(r){return barRow(r[0],r[1],max,"",base,confidence)}).join("");
}
fillBars("postThemes",DATA.postThemes,621,"weak");
fillBars("interview",DATA.interview,1967,"medium");
fillBars("roles",DATA.roles,621,"roles");
renderConfidenceSlots();
function renderKeyFindings(){
  var role=DATA.roles.find(function(row){return row[0]==="Data / AI";});
  var topic=DATA.postThemes.find(function(row){return row[0]==="تعلم ونمو";});
  var company=companies.find(function(item){return item.name==="Wuzzuf";});
  var target=document.getElementById("key-finding-cards");
  if(!role||!topic||!company||!target)return;
  target.innerHTML=
    '<article class="finding-card finding-strong"><div class="finding-value strong-confidence-number num">'+role[1]+'</div><p>بوست ذكر <bdi dir="ltr">Data / AI</bdi></p>'+confidenceChip("roles")+'</article>'+
    '<article class="finding-card"><div class="finding-value medium-confidence-number num">~'+topic[1]+'</div><p>بوست عن تعلم ونمو</p>'+confidenceChip("topics")+'</article>'+
    '<article class="finding-card"><div class="finding-value medium-confidence-number num">~'+company.posts+'</div><p>بوست مختلف ذكر <bdi dir="ltr">Wuzzuf</bdi></p>'+confidenceChip("companyDetection")+'</article>';
}
renderKeyFindings();

  /* ---------- section scrollspy ---------- */

/* nav scrollspy: highlight the section being read (policy counts as methodology) */
(function(){
  var links=[].slice.call(document.querySelectorAll(".navlinks a[data-nav]"));
  var nav=document.querySelector(".mainnav");
  var targets=[
    {id:"company-search",key:"company-search"},
    {id:"featured-companies",key:"featured-companies"},
    {id:"key-findings",key:"key-findings"},
    {id:"econ",key:"econ"},
    {id:"market",key:"market"},
    {id:"companies-sec",key:"companies-sec"},
    {id:"radar",key:"radar"},
    {id:"method",key:"method"},
    {id:"policy",key:"policy"}
  ].map(function(t){t.el=document.getElementById(t.id);return t}).filter(function(t){return t.el});
  if(!links.length||!targets.length)return;
  function setActive(key){
    links.forEach(function(a){
      if(a.getAttribute("data-nav")===key)a.setAttribute("aria-current","true");
      else a.removeAttribute("aria-current");
    });
  }
  function update(){
    var probe=window.scrollY+(nav?nav.offsetHeight:0)+48;
    var current=targets[0].key;
    targets.forEach(function(t){
      if(t.el.getBoundingClientRect().top+window.scrollY<=probe)current=t.key;
    });
    setActive(current);
  }
  var ticking=false;
  function requestUpdate(){
    if(ticking)return;
    ticking=true;
    window.requestAnimationFrame(function(){ticking=false;update()});
  }
  links.forEach(function(a){
    a.addEventListener("click",function(){setActive(a.getAttribute("data-nav"))});
  });
  window.addEventListener("scroll",requestUpdate,{passive:true});
  window.addEventListener("resize",requestUpdate);
  window.addEventListener("hashchange",requestUpdate);
  update();
})();
})();
