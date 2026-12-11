/* ============ ESTUDO PARA O EXAME ============ */
var examId="mf-2026-2",examShown=false;
function examObj(){return EXAMS.find(function(e){return e.id===examId})}
function exLoad(k){try{return JSON.parse(store("exam-"+examId+"-"+k)||"{}")}catch(e){return {}}}
function exSave(k,v){store("exam-"+examId+"-"+k,JSON.stringify(v))}
function exKey(ex,q){var o=exLoad("key");return o[q.n]||q.key}
function exSet(n,l){var a=exLoad("ans");if(a[n]===l)delete a[n];else a[n]=l;exSave("ans",a);examShown=false;renderExam()}
function exSetKey(n,l){var o=exLoad("key");if(l===""||l===examObj().q[n-1].key)delete o[n];else o[n]=l;exSave("key",o);renderExam()}
function exReset(){if(!confirm("Apagar suas respostas desta prova?"))return;exSave("ans",{});examShown=false;renderExam()}
function exShow(){examShown=true;renderExam();var d=el("exam-diag");if(d)d.scrollIntoView({behavior:"smooth",block:"start"})}
function exPractice(ids){
  var set={};ids.forEach(function(i){set[i]=1});
  var pool=QUIZ.filter(function(q){return q.s==="mf"&&q.read&&q.read.some(function(r){return set[r]})});
  showTab("quiz");startQuiz(pick(pool,15));
}
function exDiagnose(ex){
  var ans=exLoad("ans"),res=[],miss={},tot={};
  ex.q.forEach(function(q){
    var key=exKey(ex,q),a=ans[q.n]||"",ok=a===key;
    res.push({q:q,a:a,key:key,ok:ok});
    q.skills.forEach(function(s,i){
      var w=i===0?1:.5;tot[s]=(tot[s]||0)+w;
      if(!ok)miss[s]=(miss[s]||0)+w;
    });
  });
  var skills=Object.keys(tot).map(function(s){return {id:s,def:ex.skills[s],miss:miss[s]||0,tot:tot[s],rate:(miss[s]||0)/tot[s]}});
  var weak=skills.filter(function(s){return s.miss>0}).sort(function(a,b){return b.rate-a.rate||b.miss-a.miss});
  /* plano: união dos caminhos das habilidades fracas, em ordem canônica */
  var steps={};
  weak.forEach(function(s){
    s.def.path.forEach(function(t){
      var st=steps[t]||(steps[t]={id:t,target:[],base:[],hits:0});
      var isT=t===s.def.target;
      (isT?st.target:st.base).push(s);
      st.hits+=s.miss;
    });
  });
  var plan=ex.order.filter(function(t){return steps[t]}).map(function(t){return steps[t]});
  return {res:res,skills:skills,weak:weak,plan:plan,right:res.filter(function(r){return r.ok}).length,answered:res.filter(function(r){return r.a}).length};
}
function topicTitle(id){var t=TOPICS.find(function(x){return x.id===id});return t?t.t:id}
function pct(n){return Math.round(n*100)}
function renderExam(){
  var host=el("exam-content");if(!host)return;
  var ex=examObj(),c=courseById(curCourse),has=activeKeys().indexOf(ex.subject)>-1;
  var h='';
  if(!has){
    h='<div class="card"><h3>Prova de Matemática Financeira</h3><p class="muted">Este exame pertence ao curso de Comércio Exterior (2º semestre), na disciplina Matemática Financeira. Selecione esse curso e semestre para usá-lo.</p></div>';
    host.innerHTML=h;return;
  }
  var ans=exLoad("ans"),keys=exLoad("key");
  var n=Object.keys(ans).length;
  h+='<div class="card"><h2 style="margin:0 0 6px">'+ex.title+'</h2><p class="muted" style="margin:0 0 10px">'+ex.note+'</p>'
   +'<p style="margin:0"><b>Como usar:</b> leia cada questão e marque a alternativa que <b>você realmente marcou</b> na prova (se deixou em branco, não marque nada). No fim, clique em <b>Ver diagnóstico</b>.</p></div>';
  ex.q.forEach(function(q){
    var key=exKey(ex,q),mine=ans[q.n]||"";
    h+='<div class="card exq" id="exq-'+q.n+'"><div class="exq-h"><span class="chip">Questão '+q.n+'</span>'+(examShown?(mine===key?'<span class="chip ok">acertou</span>':'<span class="chip bad">'+(mine?'errou':'em branco')+'</span>'):'')+'</div>'
     +'<p class="exq-t">'+q.t+'</p><div class="exopts">';
    Object.keys(q.o).forEach(function(l){
      var cls="opt exo"+(mine===l?" sel":"");
      if(examShown){if(l===key)cls+=" right";else if(mine===l)cls+=" wrong"}
      h+='<button class="'+cls+'" onclick="exSet('+q.n+',\''+l+'\')"><b>'+l+')</b> '+q.o[l]+'</button>';
    });
    h+='</div>';
    if(examShown){
      h+='<div class="exsol"><b>Resolução:</b> '+q.sol;
      if(mine&&mine!==key&&q.w[mine])h+='<div class="exwhy"><b>Por que a '+mine+' não serve:</b> '+q.w[mine]+'</div>';
      if(q.flag)h+='<div class="tip">'+q.flag+'</div>';
      h+='</div>';
    }
    h+='</div>';
  });
  h+='<div class="card"><div class="exbar"><button class="btn" onclick="exShow()">Ver diagnóstico ('+n+'/10 respondidas)</button><button class="btn sec" onclick="exReset()">Limpar respostas</button></div>'
   +'<details class="exkey"><summary>Ajustar gabarito</summary><p class="muted">O gabarito foi resolvido por conta própria. Se o oficial (AVA) for diferente em alguma questão, escolha aqui a letra oficial.</p><div class="exkeys">';
  ex.q.forEach(function(q){
    h+='<label>Q'+q.n+' <select onchange="exSetKey('+q.n+',this.value)">';
    Object.keys(q.o).forEach(function(l){h+='<option'+(exKey(ex,q)===l?' selected':'')+'>'+l+'</option>'});
    h+='</select></label>';
  });
  h+='</div></details></div>';
  if(examShown)h+=renderDiag(ex);
  host.innerHTML=h;
}
function renderDiag(ex){
  var d=exDiagnose(ex),h='<div id="exam-diag">';
  var rate=d.right/10;
  h+='<div class="card"><h2 style="margin:0 0 8px">Diagnóstico</h2><p style="margin:0 0 6px"><b>'+d.right+' de 10</b> certas ('+pct(rate)+'%)'+(d.answered<10?' · '+(10-d.answered)+' em branco':'')+'.</p><div class="prog"><i style="width:'+pct(rate)+'%"></i></div>';
  h+='<div class="exgrid">';
  d.res.forEach(function(r){h+='<a href="#exq-'+r.q.n+'" class="exdot '+(r.ok?'ok':'bad')+'" title="Questão '+r.q.n+'">'+r.q.n+'<small>'+(r.a||'–')+'</small></a>'});
  h+='</div></div>';
  if(!d.weak.length){
    h+='<div class="card"><h3 style="margin:0 0 6px">Nada a reforçar neste exame</h3><p class="muted">Você acertou todas pelo gabarito atual. Para manter o ritmo, faça um simulado de Matemática Financeira.</p><button class="btn" onclick="exPractice(['+ex.order.map(function(t){return "\\'"+t+"\\'"}).join(',')+'])">Simulado geral de MF</button></div></div>';
    return h;
  }
  h+='<div class="card"><h3 style="margin:0 0 4px">Onde você mais perdeu pontos</h3><p class="muted" style="margin:0 0 10px">Cada habilidade agrupa as questões que dependem do mesmo conteúdo.</p>';
  d.skills.sort(function(a,b){return b.rate-a.rate||b.miss-a.miss}).forEach(function(s){
    var qs=d.res.filter(function(r){return r.q.skills.indexOf(s.id)>-1}).map(function(r){return 'Q'+r.q.n+(r.ok?' ✓':' ✗')}).join(' · ');
    h+='<div class="exsk"><div class="exsk-h"><b>'+s.def.name+'</b><span class="muted">'+qs+'</span></div><div class="prog"><i class="'+(s.rate?'bad':'')+'" style="width:'+pct(s.rate)+'%"></i></div>'
     +(s.miss?'<div class="muted exsk-d">Ponto-chave: '+s.def.hint+'.</div>':'')+'</div>';
  });
  h+='</div>';
  h+='<div class="card"><h3 style="margin:0 0 4px">Seu caminho de estudo</h3><p class="muted" style="margin:0 0 12px">Siga na ordem: os tópicos de base vêm antes dos que dependem deles.</p><ol class="explan">';
  var bigBase=d.plan.filter(function(s){return s.hits>=2&&!s.target.length});
  d.plan.forEach(function(s,i){
    var isT=s.target.length>0;
    var why;
    if(isT){
      why='Resolve: '+s.target.map(function(x){return x.def.name}).join('; ')+'.';
      if(s.base.length)why+=' Também é base de: '+s.base.map(function(x){return x.def.name}).join('; ')+'.';
    }else{
      why='Base para: '+s.base.map(function(x){return x.def.name}).join('; ')+'.';
    }
    var strong=s.target.some(function(x){return x.rate>=.5});
    var tag=isT?(strong?'<span class="chip bad">estudar a fundo</span>':'<span class="chip warn">reforçar</span>'):(s.base.length>=2||s.hits>=2?'<span class="chip warn">base importante</span>':'<span class="chip">revisão rápida</span>');
    h+='<li><div class="explan-h"><b>'+topicTitle(s.id)+'</b> '+tag+'</div><div class="muted">'+why+'</div>'
     +'<div class="exbtns"><button class="btn sec sm" onclick="goTopic(\''+s.id+'\')">Abrir tópico</button><button class="btn sec sm" onclick="exPractice([\''+s.id+'\'])">Praticar</button></div></li>';
  });
  h+='</ol>';
  var root=d.plan.filter(function(s){return s.id==="mf-compostos"&&d.weak.filter(function(w){return w.def.path.indexOf("mf-compostos")>-1}).length>=2})[0];
  if(root)h+='<div class="tip"><b>Raiz comum:</b> juros compostos aparece na base de várias habilidades em que você errou. Começar por ele costuma destravar as outras.</div>';
  var all=d.plan.map(function(s){return "'"+s.id+"'"}).join(',');
  h+='<button class="btn" onclick="exPractice(['+all+'])">Treino misto nos tópicos do plano</button></div>';
  h+='</div>';
  return h;
}
