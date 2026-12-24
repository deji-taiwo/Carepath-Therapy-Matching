(function(){
"use strict";
var CONCERNS=["Anxiety","Low mood & depression","Stress & burnout","Relationships","Grief & loss","Sleep","Self-esteem","Life transitions"];
var STYLES=["Practical tools & skills","Talk it through","Mindfulness & grounding","Not sure yet"];
var FORMATS=["Virtual","In-person (Dallas area)","Either works"];
var INSURERS=["Aetna","Blue Cross Blue Shield","Cigna","UnitedHealthcare","Self-pay / not sure"];
var TIMES=["Weekday mornings","Weekday afternoons","Weekday evenings","Weekends"];
var URGENCY=["As soon as possible","Within a couple of weeks","Flexible"];

var THERAPISTS=[
 {name:"Maya Okafor",cred:"LCSW",years:9,spec:["Anxiety","Stress & burnout","Sleep"],style:"Practical tools & skills",
  formats:["Virtual","In-person (Dallas area)"],place:"Uptown Dallas + virtual",ins:["Aetna","Blue Cross Blue Shield","Cigna"],
  price:140,times:["Weekday evenings","Weekends"],next:"Tomorrow, 6:00 PM",nextDays:1,langs:"English",
  bio:"Former hospital social worker who helps busy professionals quiet racing thoughts and rebuild sleep. Sessions are structured, warm, and end with one small, doable step for the week.",
  slots:["Tomorrow, 6:00 PM","Sat, 10:00 AM","Mon, 7:00 PM"]},
 {name:"Daniel Reyes",cred:"LPC",years:7,spec:["Low mood & depression","Relationships","Life transitions"],style:"Talk it through",
  formats:["Virtual"],place:"Virtual only",ins:["Blue Cross Blue Shield","UnitedHealthcare"],
  price:110,times:["Weekday evenings"],next:"Thu, 5:30 PM",nextDays:2,langs:"English, Spanish",
  bio:"Bilingual counselor focused on low mood and relationship patterns. Unhurried, conversational style — good if you process out loud and want space to make sense of things.",
  slots:["Thu, 5:30 PM","Tue, 6:30 PM","Wed, 5:00 PM"]},
 {name:"Sarah Lindqvist",cred:"PhD",years:14,spec:["Anxiety","Grief & loss","Self-esteem"],style:"Mindfulness & grounding",
  formats:["Virtual","In-person (Dallas area)"],place:"Bishop Arts + virtual",ins:["Aetna","UnitedHealthcare"],
  price:175,times:["Weekday mornings","Weekday afternoons"],next:"Fri, 9:00 AM",nextDays:3,langs:"English",
  bio:"Clinical psychologist blending mindfulness-based therapy with grief work. Calm, precise, and especially experienced with clients new to therapy.",
  slots:["Fri, 9:00 AM","Mon, 11:00 AM","Wed, 2:00 PM"]},
 {name:"James Whitfield",cred:"LMFT",years:11,spec:["Relationships","Stress & burnout","Life transitions"],style:"Talk it through",
  formats:["In-person (Dallas area)"],place:"Lakewood, Dallas",ins:["Cigna","Blue Cross Blue Shield"],
  price:150,times:["Weekday afternoons","Weekday evenings"],next:"Mon, 4:00 PM",nextDays:5,langs:"English",
  bio:"Marriage and family therapist who also sees individuals navigating career and family transitions. Direct but kind; homework is light and practical.",
  slots:["Mon, 4:00 PM","Wed, 6:00 PM","Thu, 3:00 PM"]},
 {name:"Priya Nair",cred:"PsyD",years:10,spec:["Anxiety","Low mood & depression","Sleep"],style:"Practical tools & skills",
  formats:["Virtual"],place:"Virtual only",ins:["Aetna","Cigna","UnitedHealthcare","Blue Cross Blue Shield"],
  price:160,times:["Weekday mornings","Weekday evenings"],next:"Tomorrow, 8:00 AM",nextDays:1,langs:"English, Hindi",
  bio:"Evidence-based psychologist (CBT/ACT) for anxiety and depression. You'll leave each session with a clear plan and tools you can actually use between visits.",
  slots:["Tomorrow, 8:00 AM","Tomorrow, 7:00 PM","Fri, 8:30 AM"]},
 {name:"Alicia Gomez",cred:"LCSW",years:8,spec:["Grief & loss","Low mood & depression","Self-esteem"],style:"Mindfulness & grounding",
  formats:["Virtual","In-person (Dallas area)"],place:"Oak Cliff + virtual",ins:["Blue Cross Blue Shield","Aetna"],
  price:120,times:["Weekends","Weekday evenings"],next:"Sat, 11:00 AM",nextDays:4,langs:"English, Spanish",
  bio:"Bilingual therapist supporting clients through grief and rebuilding confidence after loss. Gentle pace, body-based grounding, weekend availability.",
  slots:["Sat, 11:00 AM","Sun, 1:00 PM","Tue, 6:00 PM"]},
 {name:"Marcus Bell",cred:"LPC",years:6,spec:["Stress & burnout","Self-esteem","Life transitions"],style:"Practical tools & skills",
  formats:["Virtual"],place:"Virtual only",ins:["UnitedHealthcare","Cigna"],
  price:95,times:["Weekday evenings"],next:"Wed, 7:30 PM",nextDays:6,langs:"English",
  bio:"Former operations manager turned counselor. Specializes in burnout and career crossroads, with the lowest self-pay rate in this sample and evening-only hours.",
  slots:["Wed, 7:30 PM","Thu, 8:00 PM","Mon, 7:00 PM"]},
 {name:"Emily Chen",cred:"LMFT",years:12,spec:["Relationships","Anxiety","Grief & loss"],style:"Talk it through",
  formats:["Virtual","In-person (Dallas area)"],place:"Richardson + virtual",ins:["Aetna","Blue Cross Blue Shield"],
  price:135,times:["Weekday mornings","Weekends"],next:"Sun, 10:00 AM",nextDays:5,langs:"English, Mandarin",
  bio:"Family therapist working with anxiety and relationship stress across generations and cultures. Reflective, story-driven sessions in English or Mandarin.",
  slots:["Sun, 10:00 AM","Tue, 9:00 AM","Sat, 9:30 AM"]}
];

var state={view:"flow",step:0,sort:"match",selected:null,slot:null,
  answers:{concerns:[],style:"",format:"",insurance:"",budget:150,times:[],urgency:""}};
var card=document.getElementById("flowCard");

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function initials(n){return n.split(" ").map(function(w){return w[0];}).join("");}
function focusHead(){var h=card.querySelector("[data-focus]");if(h)h.focus({preventScroll:true});}

var STEPS=[
 {q:"What would you like support with?",hint:"Pick any that fit. This only ranks your matches — it’s not a diagnosis, and you can skip anything.",type:"multi",key:"concerns",opts:CONCERNS},
 {q:"How do you like to work through things?",hint:"There’s no wrong answer. “Not sure yet” is a perfectly good place to start.",type:"single",key:"style",opts:STYLES},
 {q:"Virtual, in-person, or either?",hint:"In-person matches are in the Dallas area. Virtual therapists are licensed in Texas.",type:"single",key:"format",opts:FORMATS},
 {q:"Insurance and budget",hint:"We show prices before you book, always. If you’re not sure about coverage, choose self-pay and we’ll rank by price.",type:"insurance"},
 {q:"When works for you?",hint:"Pick the times you could realistically make — consistency beats perfection.",type:"availability"}
];

function optBtn(label,pressed,attrs){
  return '<button type="button" class="opt" aria-pressed="'+pressed+'" '+attrs+'>'+esc(label)+'</button>';
}

function renderFlow(){
  var s=STEPS[state.step],a=state.answers;
  var pct=Math.round(((state.step)/STEPS.length)*100);
  var body="";
  if(s.type==="multi"||s.type==="single"){
    body='<div class="options">'+s.opts.map(function(o){
      var on=s.type==="multi"?a[s.key].indexOf(o)>-1:a[s.key]===o;
      return optBtn(o,on,'data-opt="'+esc(o)+'"');
    }).join("")+"</div>";
  }else if(s.type==="insurance"){
    body='<div class="options">'+INSURERS.map(function(o){
      return optBtn(o,a.insurance===o,'data-opt="'+esc(o)+'"');
    }).join("")+"</div>"+
    '<label for="budget" style="font-weight:650;display:block;margin-top:18px">Most I’d pay per session (self-pay)</label>'+
    '<div class="slider-row"><input type="range" id="budget" min="60" max="200" step="10" value="'+a.budget+'" aria-describedby="budgetVal">'+
    '<span class="budget-val" id="budgetVal">$'+a.budget+'</span></div>'+
    '<p class="small muted">Sample session prices here run $95–$175. With insurance, your cost is usually a copay — confirmed before booking, never guessed.</p>';
  }else if(s.type==="availability"){
    body='<div class="options">'+TIMES.map(function(o){
      return optBtn(o,a.times.indexOf(o)>-1,'data-opt="'+esc(o)+'" data-group="times"');
    }).join("")+"</div>"+
    '<p style="font-weight:650;margin:18px 0 8px">How soon would you like to start?</p>'+
    '<div class="options">'+URGENCY.map(function(o){
      return optBtn(o,a.urgency===o,'data-opt="'+esc(o)+'" data-group="urgency"');
    }).join("")+"</div>";
  }
  card.innerHTML=
    '<div class="progress-meta"><span class="small muted" style="font-weight:700">Step '+(state.step+1)+' of '+STEPS.length+'</span>'+
    '<span class="small muted">You can skip any question</span></div>'+
    '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'" aria-label="Matching progress"><div style="width:'+pct+'%"></div></div>'+
    '<h2 class="step-q" tabindex="-1" data-focus>'+esc(s.q)+'</h2>'+
    '<p class="step-hint">'+esc(s.hint)+'</p>'+body+
    '<div class="flow-nav">'+
      (state.step>0?'<button type="button" class="btn ghost" id="backBtn">← Back</button>':'<span></span>')+
      '<button type="button" class="btn" id="nextBtn">'+(state.step===STEPS.length-1?"See my matches":"Continue")+'</button>'+
    '</div>';

  Array.prototype.forEach.call(card.querySelectorAll("[data-opt]"),function(btn){
    btn.addEventListener("click",function(){
      var v=btn.getAttribute("data-opt"),g=btn.getAttribute("data-group");
      if(s.type==="multi"||g==="times"){
        var key=g==="times"?"times":s.key,arr=a[key],i=arr.indexOf(v);
        if(i>-1)arr.splice(i,1);else arr.push(v);
      }else if(g==="urgency"){a.urgency=a.urgency===v?"":v;}
      else if(s.type==="insurance"){a.insurance=a.insurance===v?"":v;}
      else{a[s.key]=a[s.key]===v?"":v;}
      renderFlow();
    });
  });
  var slider=document.getElementById("budget");
  if(slider)slider.addEventListener("input",function(){
    a.budget=+slider.value;
    document.getElementById("budgetVal").textContent="$"+a.budget;
  });
  var back=document.getElementById("backBtn");
  if(back)back.addEventListener("click",function(){state.step--;renderFlow();focusHead();});
  document.getElementById("nextBtn").addEventListener("click",function(){
    if(state.step<STEPS.length-1){state.step++;renderFlow();}
    else{state.view="results";renderResults();}
    focusHead();
  });
}

function score(t){
  var a=state.answers,earned=0,possible=0,reasons=[];
  if(a.concerns.length){
    possible+=35;
    var hits=a.concerns.filter(function(c){return t.spec.indexOf(c)>-1;});
    earned+=35*(hits.length/a.concerns.length);
    if(hits.length)reasons.push("Specializes in "+hits.join(" and ").toLowerCase());
  }
  if(a.style&&a.style!=="Not sure yet"){
    possible+=15;
    if(t.style===a.style){earned+=15;reasons.push("Works the way you prefer: "+a.style.toLowerCase());}
  }
  if(a.format&&a.format!=="Either works"){
    possible+=15;
    if(t.formats.indexOf(a.format)>-1){earned+=15;reasons.push(a.format==="Virtual"?"Offers virtual sessions":"Sees clients in person in the Dallas area");}
  }
  if(a.insurance&&a.insurance!=="Self-pay / not sure"){
    possible+=20;
    if(t.ins.indexOf(a.insurance)>-1){earned+=20;reasons.push("Accepts "+a.insurance);}
  }
  possible+=10;
  if(t.price<=a.budget){earned+=10;reasons.push("$"+t.price+"/session is within your $"+a.budget+" budget");}
  else if(t.price<=a.budget+20){earned+=5;}
  if(a.times.length){
    possible+=15;
    var th=a.times.filter(function(x){return t.times.indexOf(x)>-1;});
    earned+=15*(th.length/a.times.length);
    if(th.length)reasons.push("Available "+th.join(" and ").toLowerCase());
  }
  if(a.urgency==="As soon as possible"&&t.nextDays<=2)reasons.push("Opening soon: "+t.next);
  var pct=possible?Math.round(55+43*(earned/possible)):75;
  return {pct:Math.min(98,pct),reasons:reasons.slice(0,4)};
}

function ranked(){
  var list=THERAPISTS.map(function(t){var s=score(t);return {t:t,pct:s.pct,reasons:s.reasons};});
  if(state.sort==="price")list.sort(function(x,y){return x.t.price-y.t.price;});
  else if(state.sort==="soon")list.sort(function(x,y){return x.t.nextDays-y.t.nextDays||y.pct-x.pct;});
  else list.sort(function(x,y){return y.pct-x.pct||x.t.price-y.t.price;});
  return list;
}

function summaryChips(){
  var a=state.answers,parts=[];
  function chip(label,step){parts.push('<button type="button" data-edit="'+step+'">'+esc(label)+' <span>Edit</span></button>');}
  chip(a.concerns.length?a.concerns.join(", "):"Any concern",0);
  chip(a.style||"Any style",1);
  chip(a.format||"Any format",2);
  chip((a.insurance||"Insurance not set")+" · up to $"+a.budget,3);
  chip(a.times.length?a.times.join(", "):"Any time",4);
  return '<div class="summary" aria-label="Your answers">'+parts.join("")+"</div>";
}

function renderResults(){
  var list=ranked();
  card.innerHTML=
    '<div class="results-head"><div><h2 tabindex="-1" data-focus style="margin-bottom:4px">Your matches</h2>'+
    '<p class="muted" style="margin:0">Ranked by your stated preferences only. Sample profiles — prices and openings are illustrative.</p></div>'+
    '<div class="sortrow" role="group" aria-label="Sort matches">'+
      '<button type="button" data-sort="match" aria-pressed="'+(state.sort==="match")+'">Best match</button>'+
      '<button type="button" data-sort="price" aria-pressed="'+(state.sort==="price")+'">Lowest price</button>'+
      '<button type="button" data-sort="soon" aria-pressed="'+(state.sort==="soon")+'">Soonest opening</button>'+
    '</div></div>'+summaryChips()+
    '<div class="grid grid2" style="margin-top:18px">'+list.map(function(r,i){
      var t=r.t;
      return '<article class="card tcard" style="box-shadow:none">'+
        '<div class="thead"><div class="avatar" aria-hidden="true">'+initials(t.name)+'</div>'+
        '<div><div class="tname">'+esc(t.name)+', '+esc(t.cred)+'</div>'+
        '<div class="small muted">'+t.years+' yrs experience · '+esc(t.langs)+'</div>'+
        '<div class="small verified">✓ License verified (sample)</div></div>'+
        '<div class="match-badge">'+r.pct+'%<small>match</small></div></div>'+
        '<div class="tags">'+t.spec.map(function(s){return '<span class="tag">'+esc(s)+'</span>';}).join("")+'</div>'+
        (r.reasons.length?'<div class="why"><strong>Why this match</strong><ul>'+r.reasons.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul></div>":
          '<div class="why">Add a few preferences and we’ll explain exactly why each therapist fits.</div>')+
        '<div class="tmeta"><span><strong style="color:var(--ink)">$'+t.price+'</strong>/session</span>'+
        '<span>'+esc(t.place)+'</span><span>Next: <strong style="color:var(--ink)">'+esc(t.next)+'</strong></span></div>'+
        '<div class="small muted">Insurance: '+esc(t.ins.join(", "))+'</div>'+
        '<button type="button" class="btn secondary" data-view="'+i+'" style="align-self:flex-start">View profile &amp; times</button>'+
      '</article>';
    }).join("")+"</div>"+
    '<div class="flow-nav"><button type="button" class="btn ghost" id="restartBtn">Start over</button>'+
    '<span class="small muted">Not feeling it? A free rematch is part of the product promise — fit matters more than speed.</span></div>';

  Array.prototype.forEach.call(card.querySelectorAll("[data-sort]"),function(b){
    b.addEventListener("click",function(){state.sort=b.getAttribute("data-sort");renderResults();});
  });
  Array.prototype.forEach.call(card.querySelectorAll("[data-edit]"),function(b){
    b.addEventListener("click",function(){state.step=+b.getAttribute("data-edit");state.view="flow";renderFlow();focusHead();});
  });
  Array.prototype.forEach.call(card.querySelectorAll("[data-view]"),function(b){
    b.addEventListener("click",function(){
      state.selected=list[+b.getAttribute("data-view")];state.slot=null;state.view="detail";renderDetail();focusHead();
    });
  });
  document.getElementById("restartBtn").addEventListener("click",reset);
}

function renderDetail(){
  var r=state.selected,t=r.t;
  card.innerHTML=
    '<button type="button" class="btn ghost" id="backResults">← Back to matches</button>'+
    '<div class="thead" style="margin-top:18px"><div class="avatar" aria-hidden="true" style="width:72px;height:72px;font-size:1.4rem">'+initials(t.name)+'</div>'+
    '<div><h2 tabindex="-1" data-focus style="margin:0">'+esc(t.name)+', '+esc(t.cred)+'</h2>'+
    '<div class="muted">'+t.years+' years experience · '+esc(t.langs)+' · '+esc(t.place)+'</div>'+
    '<div class="small verified">✓ Licensed &amp; verified against the state board registry (sample profile)</div></div>'+
    '<div class="match-badge">'+r.pct+'%<small>match</small></div></div>'+
    '<p style="margin-top:18px;max-width:44rem">'+esc(t.bio)+'</p>'+
    '<div class="tags">'+t.spec.map(function(s){return '<span class="tag">'+esc(s)+'</span>';}).join("")+
    '<span class="tag">'+esc(t.style)+'</span></div>'+
    (r.reasons.length?'<div class="why" style="margin-top:16px"><strong>Why this match</strong><ul>'+
      r.reasons.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul></div>":"")+
    '<dl class="kv">'+
      '<dt>Session price</dt><dd>$'+t.price+' (50 minutes)</dd>'+
      '<dt>Insurance</dt><dd>'+esc(t.ins.join(", "))+' — coverage confirmed before your first session</dd>'+
      '<dt>Cancellation</dt><dd>Free up to 24 hours before; no charge for a first-session reschedule</dd>'+
      '<dt>Format</dt><dd>'+esc(t.formats.join(" · "))+' — '+esc(t.place)+'</dd>'+
    '</dl>'+
    '<h3 style="margin-top:8px">Pick a first-session time</h3>'+
    '<p class="small muted">Sample openings. In the real product, this requests the slot — no payment is taken until coverage is confirmed.</p>'+
    '<div class="slotrow">'+t.slots.map(function(s){
      return optBtn(s,state.slot===s,'data-slot="'+esc(s)+'"');
    }).join("")+"</div>"+
    '<div class="flow-nav"><span class="small muted">Free rematch if the fit isn’t right.</span>'+
    '<button type="button" class="btn" id="confirmBtn" '+(state.slot?"":"disabled")+'>Request this time</button></div>';

  document.getElementById("backResults").addEventListener("click",function(){state.view="results";renderResults();focusHead();});
  Array.prototype.forEach.call(card.querySelectorAll("[data-slot]"),function(b){
    b.addEventListener("click",function(){state.slot=b.getAttribute("data-slot");renderDetail();});
  });
  document.getElementById("confirmBtn").addEventListener("click",function(){
    if(!state.slot)return;state.view="confirm";renderConfirm();focusHead();
  });
}

function renderConfirm(){
  var t=state.selected.t;
  var ref="CP-"+Math.random().toString(36).slice(2,7).toUpperCase();
  card.innerHTML=
    '<div class="confirm"><div class="mark" aria-hidden="true">✓</div>'+
    '<h2 tabindex="-1" data-focus>Request noted — nice step.</h2>'+
    '<p class="muted" style="max-width:34rem;margin:0 auto 8px">In the real CarePath, <strong>'+esc(t.name)+', '+esc(t.cred)+'</strong> would confirm your '+
    '<strong>'+esc(state.slot)+'</strong> session and we’d verify insurance before anything is charged. '+
    'This is a prototype, so nothing was booked, sent, or saved.</p>'+
    '<p class="small muted">Prototype reference: '+ref+' · $'+t.price+'/session · '+esc(t.place)+'</p>'+
    '<div class="btnrow" style="justify-content:center">'+
    '<button type="button" class="btn secondary" id="againBtn">Back to matches</button>'+
    '<button type="button" class="btn ghost" id="resetBtn">Start over</button></div>'+
    '<p class="small muted">If things feel urgent before a first session, call or text <strong>988</strong> (US) any time.</p></div>';
  document.getElementById("againBtn").addEventListener("click",function(){state.view="results";renderResults();focusHead();});
  document.getElementById("resetBtn").addEventListener("click",reset);
}

function reset(){
  state={view:"flow",step:0,sort:"match",selected:null,slot:null,
    answers:{concerns:[],style:"",format:"",insurance:"",budget:150,times:[],urgency:""}};
  renderFlow();focusHead();
}

renderFlow();
})();
