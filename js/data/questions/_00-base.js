/* Estrutura do banco de perguntas.
   ok = alternativa certa; bad = [texto, por que está errada]; read = ids de tópicos; ref = onde nos slides.
   N(topicId, enunciado, certa, [[errada, porquê] x3], porquê da certa, referência) é o atalho para criar perguntas. */
var QUIZ=[];
var NEW=[];
function N(t,q,ok,bad,why,ref){NEW.push({s:t.split("-")[0],q:q,ok:ok,bad:bad,why:why,read:[t],ref:ref})}
