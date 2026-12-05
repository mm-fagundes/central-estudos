/* Junta tudo e gera o id estável de cada pergunta (usado no progresso salvo). */
QUIZ=QUIZ.concat(NEW);
function qhash(str){var h=5381;for(var i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))|0}return (h>>>0).toString(36)}
QUIZ.forEach(function(q){q.id="q"+qhash(q.q+"|"+q.ok)});
