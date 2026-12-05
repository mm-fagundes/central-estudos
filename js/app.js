/* ============ NÚCLEO: cursos, estudo, prova e banco ============ */

var curCourse=null,curSem=null;
function courseById(id){return COURSES.find(function(c){return c.id===id})}
function activeKeys(){var c=courseById(curCourse);return (c&&c.content[curSem])||[]}
function isEnrolled(id){return store("enroll-"+id)==="1"}
function emptyCard(){return '<div class="card empty"><h3 style="margin-top:0">Sem conteúdo ainda</h3><p class="muted">Este semestre ainda não tem matérias cadastradas. Escolha outro semestre acima ou volte aos cursos.</p></div>'}

function art(c){
  var id="g"+c.id+(art.n=(art.n||0)+1),w="#fff";
  var bg='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.c1+'"/><stop offset="1" stop-color="'+c.c2+'"/></linearGradient></defs><rect width="320" height="140" fill="url(#'+id+')"/>';
  var f='';
  if(c.art==="code"){
    f='<rect x="70" y="26" width="180" height="94" rx="10" fill="#0f172a" opacity=".92"/><circle cx="86" cy="40" r="4" fill="#f87171"/><circle cx="100" cy="40" r="4" fill="#fbbf24"/><circle cx="114" cy="40" r="4" fill="#4ade80"/>'
     +'<text x="160" y="92" font-size="34" font-weight="700" fill="'+w+'" font-family="monospace" text-anchor="middle">&lt;/&gt;</text><rect x="86" y="104" width="60" height="5" rx="2.5" fill="#38bdf8"/><rect x="152" y="104" width="40" height="5" rx="2.5" fill="#a78bfa"/><rect x="86" y="54" width="50" height="5" rx="2.5" fill="#4ade80"/>';
  }else if(c.art==="globe"){
    f='<circle cx="160" cy="70" r="46" fill="'+w+'" opacity=".95"/><ellipse cx="160" cy="70" rx="20" ry="46" fill="none" stroke="'+c.c1+'" stroke-width="3"/><line x1="114" y1="70" x2="206" y2="70" stroke="'+c.c1+'" stroke-width="3"/><path d="M122 46q38 14 76 0M122 94q38-14 76 0" fill="none" stroke="'+c.c1+'" stroke-width="3"/><path d="M60 112q50-30 100-6t100-10" fill="none" stroke="'+w+'" stroke-width="4" stroke-linecap="round" opacity=".8"/><rect x="246" y="88" width="30" height="14" rx="2" fill="'+w+'" opacity=".9"/><rect x="252" y="76" width="18" height="12" rx="2" fill="'+w+'" opacity=".7"/>';
  }else if(c.art==="cpu"){
    f='<rect x="110" y="30" width="100" height="80" rx="10" fill="#1e1b4b" opacity=".9"/><rect x="132" y="50" width="56" height="40" rx="6" fill="'+w+'" opacity=".9"/>';
    for(var i=0;i<4;i++){f+='<rect x="'+(122+i*24)+'" y="18" width="6" height="12" fill="'+w+'"/><rect x="'+(122+i*24)+'" y="110" width="6" height="12" fill="'+w+'"/>'}
    f+='<rect x="98" y="52" width="12" height="6" fill="'+w+'"/><rect x="98" y="82" width="12" height="6" fill="'+w+'"/><rect x="210" y="52" width="12" height="6" fill="'+w+'"/><rect x="210" y="82" width="12" height="6" fill="'+w+'"/>';
  }else if(c.art==="data"){
    f='<ellipse cx="160" cy="44" rx="48" ry="14" fill="'+w+'"/><path d="M112 44v26c0 8 21 14 48 14s48-6 48-14V44c0 8-21 14-48 14s-48-6-48-14z" fill="'+w+'" opacity=".85"/><path d="M112 70v26c0 8 21 14 48 14s48-6 48-14V70c0 8-21 14-48 14s-48-6-48-14z" fill="'+w+'" opacity=".7"/><ellipse cx="160" cy="44" rx="48" ry="14" fill="none" stroke="'+c.c1+'" stroke-width="3"/>';
  }else if(c.art==="board"){
    for(var j=0;j<3;j++){f+='<rect x="'+(52+j*72)+'" y="26" width="64" height="94" rx="8" fill="'+w+'" opacity=".92"/><rect x="'+(60+j*72)+'" y="38" width="48" height="16" rx="4" fill="'+c.c1+'" opacity="'+(0.9-j*0.2)+'"/>'+(j<2?'<rect x="'+(60+j*72)+'" y="60" width="48" height="16" rx="4" fill="'+c.c1+'" opacity=".5"/>':'')+(j==0?'<rect x="60" y="82" width="48" height="16" rx="4" fill="'+c.c1+'" opacity=".3"/>':'')}
  }else if(c.art==="net"){
    var pts=[[160,70],[80,40],[240,40],[80,104],[240,104]];
    pts.slice(1).forEach(function(q){f+='<line x1="160" y1="70" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+w+'" stroke-width="3" opacity=".8"/>'});
    pts.forEach(function(q,i){f+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i?14:20)+'" fill="'+w+'"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(i?6:9)+'" fill="'+c.c1+'"/>'});
  }else{
    f='<rect x="80" y="70" width="28" height="50" rx="4" fill="'+w+'" opacity=".7"/><rect x="122" y="52" width="28" height="68" rx="4" fill="'+w+'" opacity=".8"/><rect x="164" y="38" width="28" height="82" rx="4" fill="'+w+'" opacity=".9"/><rect x="206" y="24" width="28" height="96" rx="4" fill="'+w+'"/><polyline points="88,62 136,44 178,30 220,16" fill="none" stroke="'+w+'" stroke-width="3" stroke-linecap="round"/>';
  }
  return '<svg class="art" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustração do curso '+c.name+'">'+bg+f+'</svg>';
}







function selectSem(n,silent){
  curSem=n;store("sem-"+curCourse,String(n));
  var ks=activeKeys();
  studyFilter=ks[0]||"";quizFilter="all";bankSubject=ks[0]||"";bankStatus="all";
  renderCtx();renderStudy();renderQuizPills();renderCountPills();
  el("quiz-run").classList.add("hide");el("quiz-end").classList.add("hide");el("quiz-setup").classList.remove("hide");
  showBest();
  if(!silent&&!el("bank").classList.contains("hide"))renderBank();
}

/* ============ ESTADO ============ */
var studyFilter = "es";
var quizFilter = "all";
var run = null;

function store(k,v){try{if(v===undefined){return localStorage.getItem(k)}localStorage.setItem(k,v)}catch(e){return null}}

function el(id){return document.getElementById(id)}
function esc(s){return s}

/* ============ ABAS ============ */


/* ============ ESTUDAR ============ */
function pills(container,withAll,current,handler){
  var h="";
  if(withAll)h+='<button class="pill'+(current==="all"?' on':'')+'" data-s="all" onclick="'+handler+'(\'all\')">Todas</button>';
  activeKeys().forEach(function(k){
    h+='<button class="pill'+(current===k?' on':'')+'" data-s="'+k+'" onclick="'+handler+'(\''+k+'\')">'+SUBJECTS[k].name+'</button>';
  });
  el(container).innerHTML=h;
}
function setStudy(s){studyFilter=s;renderStudy()}
function renderStudy(){
  pills("study-pills",false,studyFilter,"setStudy");
  if(!activeKeys().length){el("study-content").innerHTML=emptyCard();return}
  var S=SUBJECTS[studyFilter];
  var h='<div class="subject-head s-'+studyFilter+'"><h2>'+S.name+'</h2><p>'+S.desc+'</p></div>';
  TOPICS.filter(function(t){return t.s===studyFilter}).forEach(function(t){
    var done=store("mini-"+t.id)==="ok"?'✓ dominado':'';
    h+='<details class="topic" id="'+t.id+'" data-s="'+t.s+'"><summary><span>'+t.t+'<span class="done" id="done-'+t.id+'">'+done+'</span></span><span class="u">'+t.u+'</span></summary><div class="body">'+t.h
      +'<div class="mini" id="mini-'+t.id+'">'+miniStart(t.id)+'</div></div></details>';
  });
  el("study-content").innerHTML=h;
}
function goTopic(id){
  var t=TOPICS.find(function(x){return x.id===id});
  if(!t)return;
  studyFilter=t.s;
  renderStudy();
  showTab("study");
  var d=el(id);
  if(d){d.open=true;setTimeout(function(){d.scrollIntoView({behavior:"smooth",block:"start"})},60)}
}

/* ============ STATUS DAS QUESTÕES ============ */
function getSt(q){return store("q-"+q.id)||""}
function setSt(q,v){store("q-"+q.id,v)}
function markQ(q,ok){setSt(q,ok?"ok":"w")}
var PRI={"":0,"w":1,"r":2,"ok":3};
function normQ(t){return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&[a-z]+;/g," ").replace(/[^a-z0-9]+/g," ").trim()}
/* remove perguntas repetidas (mesmo enunciado ou mesmo id) mantendo a primeira */
function uniq(list){
  var seenId={},seenTxt={};
  return list.filter(function(q){
    var t=normQ(q.q);
    if(seenId[q.id]||seenTxt[t])return false;
    seenId[q.id]=1;seenTxt[t]=1;return true;
  });
}
function pick(pool,n){
  var a=shuffle(uniq(pool));
  a.sort(function(x,y){return PRI[getSt(x)]-PRI[getSt(y)]});
  return n>0?a.slice(0,n):a;
}
var quizCount=20;
function setCount(n){quizCount=n;renderCountPills()}
function renderCountPills(){
  var h="";[10,20,30,0].forEach(function(n){h+='<button class="pill f'+(quizCount===n?' on':'')+'" onclick="setCount('+n+')">'+(n?n:'Todas')+'</button>'});
  el("count-pills").innerHTML=h;
}

/* ============ PROVA ============ */
function setQuiz(s){quizFilter=s;renderQuizPills()}
function renderQuizPills(){
  pills("quiz-pills",true,quizFilter,"setQuiz");
  var b=el("start-btn");if(b)b.disabled=!activeKeys().length;
}
function bestKey(){return quizFilter==="all"?"best-"+curCourse+"-"+curSem+"-all":"best-"+quizFilter}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

function buildQuestions(list){
  return shuffle(uniq(list)).map(function(q){
    var opts=[{t:q.ok,ok:true,w:""}].concat(q.bad.map(function(b){return {t:b[0],ok:false,w:b[1]}}));
    return {src:q,opts:shuffle(opts)};
  });
}
function startQuiz(list){
  var pool=Array.isArray(list)?list:pick(QUIZ.filter(function(q){return activeKeys().indexOf(q.s)>-1&&(quizFilter==="all"||q.s===quizFilter)}),quizCount);
  if(!pool.length)return;
  run={qs:buildQuestions(pool),i:0,right:0,wrong:[],answered:false};
  el("quiz-setup").classList.add("hide");
  el("quiz-end").classList.add("hide");
  el("quiz-run").classList.remove("hide");
  renderQ();
}
function renderQ(){
  var cur=run.qs[run.i],q=cur.src,n=run.qs.length;
  run.answered=false;
  var h='<div class="card"><div class="row" style="justify-content:space-between"><span class="tag '+q.s+'">'+SUBJECTS[q.s].name.split(" (")[0]+'</span><span class="muted">Questão '+(run.i+1)+' de '+n+'</span></div>';
  h+='<div class="prog"><i style="width:'+(run.i/n*100)+'%"></i></div>';
  h+='<div class="q">'+q.q+'</div><div id="opts">';
  cur.opts.forEach(function(o,k){h+='<button class="opt" onclick="answer('+k+')">'+o.t+'</button>'});
  h+='</div><div id="fb"></div><div class="row" style="margin-top:14px"><button class="btn hide" id="next" onclick="nextQ()">'+(run.i===n-1?'Ver resultado':'Próxima')+'</button></div></div>';
  el("quiz-run").innerHTML=h;
  window.scrollTo({top:0,behavior:"smooth"});
}
function answer(k){
  if(run.answered)return;
  run.answered=true;
  var cur=run.qs[run.i],q=cur.src,chosen=cur.opts[k];
  var btns=document.querySelectorAll("#opts .opt");
  btns.forEach(function(b,i){
    b.disabled=true;
    if(cur.opts[i].ok)b.classList.add("right");
    else if(i===k)b.classList.add("wrong");
  });
  var fb="";
  markQ(q,chosen.ok);
  if(chosen.ok){
    run.right++;
    fb='<div class="fb good"><h4>✅ Correto!</h4><p>'+q.why+'</p></div>';
  }else{
    run.wrong.push({q:q,chosen:chosen.t,w:chosen.w});
    fb='<div class="fb miss"><h4>❌ Não foi dessa vez</h4>'
      +'<p><b>Por que sua resposta está errada:</b> '+chosen.w+'</p>'
      +'<p><b>Por que a certa é a certa:</b> '+q.why+'</p>'
      +'<div class="read"><b>📖 Reler:</b> '+q.ref+'<br>'
      +q.read.map(function(id){var t=TOPICS.find(function(x){return x.id===id});return '<a href="#" onclick="goTopic(\''+id+'\');return false">Ir para: '+t.t+'</a>'}).join("")
      +'</div></div>';
  }
  el("fb").innerHTML=fb;
  el("next").classList.remove("hide");
}
function nextQ(){
  if(run.i<run.qs.length-1){run.i++;renderQ()}else endQuiz();
}
function endQuiz(){
  var n=run.qs.length,pct=Math.round(run.right/n*100);
  var key=bestKey(),prev=parseInt(store(key)||"0",10);
  if(pct>prev)store(key,String(pct));
  el("quiz-run").classList.add("hide");
  var h='<div class="card"><p class="muted" style="margin:0">Resultado</p><p class="score">'+run.right+' / '+n+' ('+pct+'%)</p>';
  h+='<p>'+(pct>=80?"Muito bem! Revise só os pontos abaixo.":pct>=50?"Está no caminho. Releia os tópicos marcados e tente de novo.":"Vale reler os tópicos antes de refazer.")+'</p>';
  h+='<div class="row"><button class="btn" onclick="startQuiz()">Refazer tudo</button>';
  if(run.wrong.length)h+='<button class="btn sec" onclick="retryWrong()">Refazer só os erros</button>';
  h+='<button class="btn sec" onclick="backSetup()">Voltar</button></div></div>';
  if(run.wrong.length){
    h+='<div class="card"><h3 style="margin-top:0">O que reler</h3>';
    var seen={};
    run.wrong.forEach(function(w){
      h+='<div class="rev"><b>'+w.q.q.split("\n")[0]+'</b>Sua resposta: '+w.chosen+'<br><i>'+w.w+'</i><br>📖 '+w.q.ref+'<br>'
        +w.q.read.map(function(id){var t=TOPICS.find(function(x){return x.id===id});return '<a href="#" style="color:inherit;font-weight:700" onclick="goTopic(\''+id+'\');return false">→ '+t.t+'</a>'}).join(" ")+'</div>';
    });
    h+='</div>';
  }
  el("quiz-end").innerHTML=h;
  el("quiz-end").classList.remove("hide");
  window.scrollTo({top:0,behavior:"smooth"});
}
function retryWrong(){
  var list=run.wrong.map(function(w){return w.q});
  var seen=[];list=list.filter(function(q){if(seen.indexOf(q)>-1)return false;seen.push(q);return true});
  startQuiz(list);
}
function backSetup(){
  el("quiz-end").classList.add("hide");
  el("quiz-run").classList.add("hide");
  el("quiz-setup").classList.remove("hide");
  showBest();
}
function showBest(){
  var b=store(bestKey());
  el("best").textContent=b?("Melhor resultado: "+b+"%"):"";
}
var _setQuiz=setQuiz;
setQuiz=function(s){_setQuiz(s);showBest()};

/* ============ MINI-PROVAS POR MÓDULO ============ */
var mini={};
function miniPool(id){return QUIZ.filter(function(q){return q.read.indexOf(id)>-1})}
function miniStart(id){
  var n=miniPool(id).length;
  if(!n)return "";
  var k=Math.min(n,MINI_N);
  return '<button class="btn sec" onclick="startMini(\''+id+'\')">🧠 Testar este módulo ('+k+' sorteadas de '+n+' no banco)</button> <a href="#" class="muted" onclick="goBank(\''+id+'\');return false">ver todas</a>';
}
var MINI_N=8;
function startMini(id){
  mini[id]={qs:buildQuestions(pick(miniPool(id),MINI_N)),i:0,right:0,wrong:[],answered:false};
  renderMini(id);
}
function renderMini(id){
  var m=mini[id],cur=m.qs[m.i],q=cur.src,n=m.qs.length;
  m.answered=false;
  var h='<div class="miniq"><div class="row" style="justify-content:space-between"><b>🧠 Mini-prova do módulo</b><span class="muted">'+(m.i+1)+' de '+n+'</span></div>';
  h+='<div class="prog"><i style="width:'+(m.i/n*100)+'%"></i></div><div class="q">'+q.q+'</div><div id="mopts-'+id+'">';
  cur.opts.forEach(function(o,k){h+='<button class="opt" onclick="miniAnswer(\''+id+'\','+k+')">'+o.t+'</button>'});
  h+='</div><div id="mfb-'+id+'"></div><div class="row" style="margin-top:12px"><button class="btn hide" id="mnext-'+id+'" onclick="miniNext(\''+id+'\')">'+(m.i===n-1?'Ver resultado':'Próxima')+'</button></div></div>';
  el("mini-"+id).innerHTML=h;
}
function miniAnswer(id,k){
  var m=mini[id];
  if(m.answered)return;
  m.answered=true;
  var cur=m.qs[m.i],q=cur.src,chosen=cur.opts[k];
  document.querySelectorAll("#mopts-"+id+" .opt").forEach(function(b,i){
    b.disabled=true;
    if(cur.opts[i].ok)b.classList.add("right");
    else if(i===k)b.classList.add("wrong");
  });
  var fb;
  markQ(q,chosen.ok);
  if(chosen.ok){
    m.right++;
    fb='<div class="fb good"><h4>✅ Correto!</h4><p>'+q.why+'</p></div>';
  }else{
    m.wrong.push(q);
    fb='<div class="fb miss"><h4>❌ Errou</h4><p><b>Por que está errada:</b> '+chosen.w+'</p><p><b>Por que a certa é a certa:</b> '+q.why+'</p>'
      +'<div class="read"><b>📖 Reler:</b> '+q.ref+'<br><a href="#" onclick="document.getElementById(\''+id+'\').scrollIntoView({behavior:\'smooth\',block:\'start\'});return false">↑ Subir para o texto deste módulo</a></div></div>';
  }
  el("mfb-"+id).innerHTML=fb;
  el("mnext-"+id).classList.remove("hide");
}
function miniNext(id){
  var m=mini[id];
  if(m.i<m.qs.length-1){m.i++;renderMini(id);return}
  var n=m.qs.length,perfect=m.right===n;
  if(perfect){store("mini-"+id,"ok");var d=el("done-"+id);if(d)d.textContent="✓ dominado"}
  var h='<div class="miniq"><b>Resultado do módulo: '+m.right+' de '+n+'</b>';
  h+='<p>'+(perfect?"🎉 Módulo dominado! Pode seguir para o próximo.":"Releia o texto acima, principalmente os pontos que você errou, e tente de novo.")+'</p>';
  h+='<div class="row"><button class="btn" onclick="startMini(\''+id+'\')">Refazer</button><button class="btn sec" onclick="el(\'mini-'+id+'\').innerHTML=miniStart(\''+id+'\')">Fechar</button></div></div>';
  el("mini-"+id).innerHTML=h;
}

/* ============ BANCO DE QUESTÕES ============ */
var bankSubject="es", bankStatus="all", bankOpen={}, bankSt={};
function modQs(id){return QUIZ.filter(function(q){return q.read[0]===id})}
function setBankSubject(s){bankSubject=s;renderBank()}
function setBankStatus(f){bankStatus=f;renderBank()}
function statusMatch(q){
  var v=getSt(q);
  if(bankStatus==="all")return true;
  if(bankStatus==="new")return v==="";
  if(bankStatus==="wrong")return v==="w";
  if(bankStatus==="right")return v==="ok"||v==="r";
  return true;
}
function badge(q){
  var v=getSt(q);
  if(v==="ok")return '<span class="st ok" id="st-'+q.id+'">✅ acertou</span>';
  if(v==="r")return '<span class="st r" id="st-'+q.id+'">↻ acertou após errar</span>';
  if(v==="w")return '<span class="st w" id="st-'+q.id+'">❌ errou</span>';
  return '<span class="st" id="st-'+q.id+'">⚪ não respondida</span>';
}
function counts(list){
  var a=0,r=0,w=0;
  list.forEach(function(q){var v=getSt(q);if(v)a++;if(v==="ok"||v==="r")r++;if(v==="w")w++});
  return {total:list.length,ans:a,right:r,wrong:w};
}
function renderBank(){
  pills("bank-pills",false,bankSubject,"setBankSubject");
  if(!activeKeys().length){el("bank-stat").innerHTML="";el("bank-filter").innerHTML="";el("bank-content").innerHTML=emptyCard();return}
  var F=[["all","Todas"],["new","Não respondidas"],["wrong","Erradas"],["right","Acertadas"]],fh="";
  F.forEach(function(f){fh+='<button class="pill f'+(bankStatus===f[0]?' on':'')+'" onclick="setBankStatus(\''+f[0]+'\')">'+f[1]+'</button>'});
  el("bank-filter").innerHTML=fh;
  var all=QUIZ.filter(function(q){return q.s===bankSubject}),c=counts(all);
  el("bank-stat").innerHTML='<span>📦 '+c.total+' questões</span><span>✍️ '+c.ans+' respondidas</span><span>✅ '+c.right+' acertadas</span><span>❌ '+c.wrong+' erradas</span>';
  var h="";
  TOPICS.filter(function(t){return t.s===bankSubject}).forEach(function(t){
    var list=modQs(t.id),cc=counts(list),vis=list.filter(statusMatch);
    var body="";
    vis.forEach(function(q,i){body+=bankItem(q,list.indexOf(q)+1)});
    if(!vis.length)body='<p class="muted" style="padding:0 6px 6px">Nenhuma questão neste filtro.</p>';
    h+='<details class="bmod" data-s="'+t.s+'" id="bm-'+t.id+'"'+(bankOpen["m-"+t.id]?' open':'')+' ontoggle="bankOpen[\'m-'+t.id+'\']=this.open">'
      +'<summary><span>'+t.t+' <span class="muted" style="font-weight:500">· '+t.u+'</span></span><span class="cnt" id="cnt-'+t.id+'">'+cc.ans+'/'+cc.total+' respondidas · '+cc.right+' certas</span></summary>'
      +'<div class="prog"><i id="bar-'+t.id+'" style="width:'+(cc.total?cc.ans/cc.total*100:0)+'%"></i></div>'
      +'<div class="blist">'+body+'</div></details>';
  });
  el("bank-content").innerHTML=h;
}
function bankItem(q,n){
  var first=q.q.split("\n")[0];
  return '<div class="bq" id="bq-'+q.id+'"><button class="bh" onclick="bankToggle(\''+q.id+'\')"><span class="n">'+n+'.</span><span class="qt">'+first+'</span>'+badge(q)+'</button><div class="bb hide" id="bb-'+q.id+'"></div></div>';
}
function qById(id){return QUIZ.find(function(q){return q.id===id})}
function bankToggle(id){
  var b=el("bb-"+id);
  if(!b.classList.contains("hide")){b.classList.add("hide");return}
  var q=qById(id);
  if(!bankSt[id]||bankSt[id].done)bankSt[id]={opts:shuffle([{t:q.ok,ok:true,w:""}].concat(q.bad.map(function(x){return {t:x[0],ok:false,w:x[1]}}))),tried:[],done:false,wasWrong:false};
  b.classList.remove("hide");
  bankBody(id);
}
function readLinks(q){
  return q.read.map(function(id){var t=TOPICS.find(function(x){return x.id===id});return '<a href="#" onclick="goTopic(\''+id+'\');return false">Ir para: '+t.t+'</a>'}).join("");
}
function bankBody(id){
  var q=qById(id),S=bankSt[id],h="";
  h+='<div class="q">'+q.q+'</div>';
  S.opts.forEach(function(o,k){
    var cls="opt",dis="";
    if(S.tried.indexOf(k)>-1){cls+=" wrong";dis=" disabled"}
    if(S.done){dis=" disabled";if(o.ok)cls="opt right"}
    h+='<button class="'+cls+'"'+dis+' onclick="bankAnswer(\''+id+'\','+k+')">'+o.t+'</button>';
  });
  S.tried.forEach(function(k){
    var o=S.opts[k];
    h+='<div class="fb miss tryfb"><h4>❌ "'+o.t+'" não é a resposta</h4><p><b>Por que está errada:</b> '+o.w+'</p></div>';
  });
  if(S.tried.length&&!S.done)h+='<p class="muted" style="margin-top:10px">Tente outra alternativa. Pode escolher quantas vezes precisar.</p>'
    +'<div class="read"><b>📖 Reler:</b> '+q.ref+'<br>'+readLinks(q)+'</div>';
  if(S.done){
    h+='<div class="fb good tryfb"><h4>✅ Correto!</h4><p><b>Por que a certa é a certa:</b> '+q.why+'</p>'
      +'<div class="read"><b>📖 Onde reler:</b> '+q.ref+'<br>'+readLinks(q)+'</div></div>'
      +'<div class="row" style="margin-top:12px"><button class="btn sec" onclick="bankRetry(\''+id+'\')">Refazer esta</button><button class="btn sec" onclick="bankToggle(\''+id+'\')">Fechar</button></div>';
  }
  el("bb-"+id).innerHTML=h;
}
function bankAnswer(id,k){
  var q=qById(id),S=bankSt[id];
  if(S.done||S.tried.indexOf(k)>-1)return;
  if(S.opts[k].ok){
    S.done=true;
    setSt(q,S.wasWrong?"r":"ok");
  }else{
    S.tried.push(k);S.wasWrong=true;
    setSt(q,"w");
  }
  bankBody(id);
  var st=el("st-"+id);if(st)st.outerHTML=badge(q);
  bankUpdateCounts(q.read[0]);
}
function bankRetry(id){
  var q=qById(id);
  bankSt[id]={opts:shuffle([{t:q.ok,ok:true,w:""}].concat(q.bad.map(function(x){return {t:x[0],ok:false,w:x[1]}}))),tried:[],done:false,wasWrong:false};
  bankBody(id);
}
function bankUpdateCounts(topicId){
  var cc=counts(modQs(topicId));
  var c=el("cnt-"+topicId);if(c)c.textContent=cc.ans+'/'+cc.total+' respondidas · '+cc.right+' certas';
  var b=el("bar-"+topicId);if(b)b.style.width=(cc.total?cc.ans/cc.total*100:0)+'%';
  var all=counts(QUIZ.filter(function(q){return q.s===bankSubject}));
  el("bank-stat").innerHTML='<span>📦 '+all.total+' questões</span><span>✍️ '+all.ans+' respondidas</span><span>✅ '+all.right+' acertadas</span><span>❌ '+all.wrong+' erradas</span>';
}
function goBank(topicId){
  var t=TOPICS.find(function(x){return x.id===topicId});
  if(!t)return;
  bankSubject=t.s;bankStatus="all";bankOpen["m-"+topicId]=true;
  showTab("bank");
  var d=el("bm-"+topicId);
  if(d)setTimeout(function(){d.scrollIntoView({behavior:"smooth",block:"start"})},60);
}
