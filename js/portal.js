/* ============ PORTAL: navegação, painel, meus cursos, catálogo, tema e perfil ============ */
function injectSubjectStyles(){
  var css="";
  Object.keys(SUBJECTS).forEach(function(k){
    var s=SUBJECTS[k];
    css+=".pill[data-s="+k+"].on{background:"+s.color+";border-color:"+s.color+";color:#fff}"
      +".subject-head.s-"+k+"{background:linear-gradient(120deg,"+s.color+","+s.color2+")}"
      +"details.topic[data-s="+k+"],.bmod[data-s="+k+"]{--accent:"+s.color+"}"
      +".tag."+k+"{background:"+s.color+"}";
  });
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
}

/* ---- perfil e tema ---- */
function userName(){return store("aluno-nome")||""}
function initials(n){var p=n.trim().split(/\s+/).filter(Boolean);return p.length?(p[0][0]+(p.length>1?p[p.length-1][0]:"")).toUpperCase():"A"}
function renderUser(){
  var n=userName();
  el("user-ini").textContent=initials(n);
  el("user-name").textContent=n||"Aluno";
}
function setUserName(){
  var n=prompt("Como você quer ser chamado?",userName());
  if(n===null)return;
  store("aluno-nome",n.trim());renderUser();
  if(!el("home").classList.contains("hide"))renderDash();
}
var THEMES=["auto","light","dark"],THEME_LABEL={auto:"Tema: automático",light:"Tema: claro",dark:"Tema: escuro"};
function applyTheme(){
  var t=store("tema")||"auto";
  document.documentElement.setAttribute("data-theme",t);
  el("theme-btn").textContent=THEME_LABEL[t];
}
function toggleTheme(){
  var t=store("tema")||"auto";
  store("tema",THEMES[(THEMES.indexOf(t)+1)%THEMES.length]);applyTheme();
}
function toggleMenu(open){document.body.classList.toggle("menu-open",open===undefined?!document.body.classList.contains("menu-open"):open)}
function toast(msg){
  var t=el("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove("show")},2600);
}

/* ---- estatísticas ---- */
function courseKeys(c){var s={};Object.keys(c.content).forEach(function(n){c.content[n].forEach(function(k){s[k]=1})});return Object.keys(s)}
function courseStats(c){
  var ks=courseKeys(c),qs=QUIZ.filter(function(q){return ks.indexOf(q.s)>-1}),ok=0,seen=0;
  qs.forEach(function(q){var s=getSt(q);if(s==="ok")ok++;if(s)seen++});
  var tp=TOPICS.filter(function(t){return ks.indexOf(t.s)>-1});
  var dom=tp.filter(function(t){return store("mini-"+t.id)==="ok"}).length;
  return {subjects:ks.length,qs:qs.length,ok:ok,seen:seen,topics:tp.length,dom:dom,pct:qs.length?Math.round(ok*100/qs.length):0};
}
function enrolledCourses(){return COURSES.filter(function(c){return isEnrolled(c.id)})}
function semLabel(c){
  var ks=Object.keys(c.content).map(Number).sort();
  return ks.length?ks.map(function(n){return n+"º"}).join(", ")+" sem.":"Em breve";
}
function ordinalList(c){
  return Object.keys(c.content).map(Number).sort().map(function(n){
    return '<div class="sem-line"><b>'+n+'º semestre</b><span>'+c.content[n].map(function(k){return SUBJECTS[k].name}).join(" · ")+'</span></div>';
  }).join("");
}
function progressBar(p){return '<div class="prog"><i style="width:'+p+'%"></i></div>'}

/* ---- painel inicial ---- */
function renderDash(){
  var en=enrolledCourses(),n=userName(),hr=new Date().getHours();
  var hello=hr<5?"Boa madrugada":hr<12?"Bom dia":hr<18?"Boa tarde":"Boa noite";
  var q=0,ok=0,seen=0,tp=0,dom=0;
  en.forEach(function(c){var s=courseStats(c);q+=s.qs;ok+=s.ok;seen+=s.seen;tp+=s.topics;dom+=s.dom});
  var h='<div class="welcome"><div><h1>'+hello+(n?', '+n:'')+'</h1><p class="muted">'+(en.length?'Continue de onde parou ou revise o que ainda não dominou.':'Matricule-se em um curso para liberar o conteúdo, os simulados e o banco de questões.')+'</p></div></div>';
  h+='<div class="tiles">'
    +tile("Cursos matriculados",en.length,"de "+COURSES.length+" disponíveis")
    +tile("Questões acertadas",ok,"de "+q+" no banco")
    +tile("Aproveitamento",seen?Math.round(ok*100/seen)+"%":"—",seen?seen+" respondidas":"sem respostas ainda")
    +tile("Tópicos dominados",dom,"de "+tp+" estudados")
    +'</div>';
  if(!en.length){
    h+='<div class="card empty"><h3 style="margin-top:0">Você ainda não está matriculado em nenhum curso</h3><p class="muted">Veja o catálogo e matricule-se para começar.</p><button class="btn" onclick="showTab(\'catalog\')">Ver catálogo de cursos</button></div>';
  }else{
    var last=courseById(store("last-course"));if(!last||!isEnrolled(last.id))last=en[0];
    var s=courseStats(last),sem=parseInt(store("sem-"+last.id)||"0",10);
    h+='<h2 class="sec-title">Continuar estudando</h2><div class="card cont"><div class="cont-art">'+art(last)+'</div><div class="cont-b"><h3>'+last.name+'</h3><div class="muted">'+(sem?sem+'º semestre · ':'')+s.subjects+' disciplina(s)</div>'+progressBar(s.pct)+'<div class="muted small">'+s.ok+' de '+s.qs+' questões acertadas · '+s.dom+' de '+s.topics+' tópicos dominados</div><div class="row" style="margin-top:12px"><button class="btn" onclick="openCourse(\''+last.id+'\')">Continuar</button><button class="btn sec" onclick="showTab(\'my\')">Todos os meus cursos</button></div></div></div>';
  }
  el("home-content").innerHTML=h;
}
function tile(label,val,sub){return '<div class="tile"><div class="t-l">'+label+'</div><div class="t-v">'+val+'</div><div class="t-s">'+sub+'</div></div>'}

/* ---- meus cursos ---- */
function renderMy(){
  var en=enrolledCourses(),h='';
  if(!en.length){
    h='<div class="card empty"><h3 style="margin-top:0">Nenhum curso por aqui ainda</h3><p class="muted">Quando você se matricular, seus cursos aparecem nesta lista com o progresso de cada um.</p><button class="btn" onclick="showTab(\'catalog\')">Ver catálogo de cursos</button></div>';
  }else{
    en.forEach(function(c){
      var s=courseStats(c);
      h+='<article class="mycard"><div class="my-art">'+art(c)+'</div><div class="my-b"><div class="my-top"><h3>'+c.name+'</h3><span class="chip ok">Matriculado</span></div>'
        +'<p class="muted">'+c.desc+'</p>'
        +'<div class="sems">'+ordinalList(c)+'</div>'
        +'<div class="my-prog">'+progressBar(s.pct)+'<div class="muted small"><b>'+s.pct+'%</b> · '+s.ok+' de '+s.qs+' questões acertadas · '+s.dom+' de '+s.topics+' tópicos dominados</div></div>'
        +'<div class="row"><button class="btn" onclick="openCourse(\''+c.id+'\')">Acessar curso</button><button class="lnk" onclick="unenroll(\''+c.id+'\')">Cancelar matrícula</button></div></div></article>';
    });
  }
  el("my-content").innerHTML=h;
}

/* ---- catálogo ---- */
function renderCatalog(){
  var h='';
  COURSES.forEach(function(c){
    var en=isEnrolled(c.id),s=courseStats(c);
    h+='<div class="ccard">'+art(c)+'<div class="cb"><h3>'+c.name+'</h3><p>'+c.desc+'</p>'
      +'<div class="meta">'+c.sems+' semestres · '+s.subjects+' disciplina(s) · '+s.qs+' questões</div>'
      +'<div class="meta">Conteúdo: '+semLabel(c)+'</div>'
      +'<div class="row">'+(en?'<button class="btn" onclick="openCourse(\''+c.id+'\')">Acessar curso</button><span class="chip ok">Matriculado</span>'
        :'<button class="btn" onclick="enroll(\''+c.id+'\')">Matricular-se</button>')+'</div></div></div>';
  });
  el("catalog-grid").innerHTML=h;
}
function enroll(id){store("enroll-"+id,"1");toast("Matrícula realizada em "+courseById(id).name);renderCatalog()}
function unenroll(id){
  if(!confirm("Cancelar a matrícula em "+courseById(id).name+"? Seu progresso é mantido caso você se matricule de novo."))return;
  store("enroll-"+id,"0");
  if(curCourse===id){curCourse=null;curSem=null}
  renderMy();renderSideCourse();
}
function goHome(){showTab("home")}
function openCourse(id){
  if(!isEnrolled(id))return;
  var c=courseById(id);
  curCourse=id;store("last-course",id);
  var saved=parseInt(store("sem-"+id)||"0",10);
  var first=Object.keys(c.content).map(Number).sort()[0]||1;
  selectSem(saved>=1&&saved<=c.sems?saved:first,true);
  showTab("study");
}
function renderCtx(){
  var c=courseById(curCourse),h='<div class="ctx-in"><div><div class="ctx-k">Curso</div><div class="cname">'+c.name+'</div></div><div class="segs" role="tablist" aria-label="Semestre">';
  for(var n=1;n<=c.sems;n++){
    h+='<button class="pill sem'+(n===curSem?' on':'')+(c.content[n]?'':' dim')+'" onclick="selectSem('+n+')" title="'+(c.content[n]?'':'Sem conteúdo ainda')+'">'+n+'º sem.</button>';
  }
  el("ctx").innerHTML=h+'</div></div>';
  renderSideCourse();
}
function renderSideCourse(){
  var g=el("tabs");
  if(!curCourse){g.classList.add("hide");return}
  g.classList.remove("hide");
  el("side-course").textContent=courseById(curCourse).name+(curSem?" · "+curSem+"º sem.":"");
}

/* ---- navegação ---- */
var SECTIONS=["home","my","catalog","study","quiz","exam","bank"],COURSE_TABS={study:"Estudar",quiz:"Simulado",exam:"Estudo para o exame",bank:"Banco de questões"};
function renderCrumb(t){
  var names={home:"Início",my:"Meus cursos",catalog:"Catálogo de cursos"},h;
  if(COURSE_TABS[t]){
    var c=courseById(curCourse);
    h='<span>Meus cursos</span><i>›</i><span>'+c.name+'</span><i>›</i><b>'+COURSE_TABS[t]+'</b>';
  }else h='<b>'+names[t]+'</b>';
  el("crumb").innerHTML=h;
}
function showTab(t){
  SECTIONS.forEach(function(id){el(id).classList.toggle("hide",id!==t)});
  var inCourse=!!COURSE_TABS[t];
  el("ctx").classList.toggle("hide",!inCourse);
  ["home","my","catalog"].forEach(function(id){el("nav-"+id).classList.toggle("on",id===t)});
  ["study","quiz","exam","bank"].forEach(function(id){el("tab-"+id).classList.toggle("on",id===t)});
  renderSideCourse();
  if(t==="bank")renderBank();
  if(t==="exam")renderExam();
  if(t==="home")renderDash();
  if(t==="my")renderMy();
  if(t==="catalog")renderCatalog();
  renderCrumb(t);
  toggleMenu(false);
  window.scrollTo({top:0});
}

/* ---- iniciar ---- */
injectSubjectStyles();
applyTheme();
renderUser();
if(uniq(QUIZ).length!==QUIZ.length&&window.console)console.warn("Banco com perguntas repetidas:",QUIZ.length-uniq(QUIZ).length);
showTab("home");
