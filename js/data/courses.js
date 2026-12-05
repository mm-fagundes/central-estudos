/* Cursos e semestres.
   content: { semestre: [chaves das matérias em SUBJECTS] }.
   Para liberar conteúdo: crie a matéria em subjects.js, os tópicos em data/topics/, as perguntas em data/questions/ e liste a chave aqui. */
var COURSES=[
 {id:"comex",name:"Comércio Exterior",desc:"Formação para atuar em importação, exportação, logística internacional, câmbio e negociação com o mercado global.",sems:4,content:{2:["rer","cam","mf","gp"]},art:"globe",c1:"#0369a1",c2:"#22d3ee"},
 {id:"ads",name:"Análise e Desenvolvimento de Sistemas",desc:"Tecnólogo voltado a projetar, programar e manter sistemas: lógica, banco de dados, engenharia de software e web.",sems:5,content:{2:["es","c","db"]},art:"code",c1:"#1d4ed8",c2:"#38bdf8"}
];
