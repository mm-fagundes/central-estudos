# Central de Estudos

Portal de estudos em HTML/CSS/JS puro (sem build, sem dependências) com conteúdo, simulados e banco de questões organizados por **curso** e **semestre**.

## Como rodar

Abra o `index.html` no navegador. Para publicar, basta o GitHub Pages apontando para a raiz do repositório (o arquivo `.nojekyll` já está incluso).

## Funcionalidades

- **Início**: painel com progresso geral e atalho para continuar de onde parou.
- **Meus cursos**: cursos em que o aluno está matriculado, disciplinas por semestre e progresso.
- **Catálogo de cursos**: matrícula nos cursos disponíveis.
- **Estudar / Simulado / Banco de questões**: por curso e semestre, com explicação de cada alternativa errada e link para o tópico a reler.
- **Estudo para o exame**: o aluno informa as respostas que deu numa prova já aplicada e recebe diagnóstico por habilidade, resolução comentada e um caminho de estudo ordenado. Cursos sem prova cadastrada mostram "Nenhum material cadastrado ainda".
- Progresso salvo no navegador (`localStorage`); tema claro, escuro ou automático.

## Estrutura

```
index.html
css/style.css
js/
  exam.js           aba Estudo para o exame (diagnóstico e plano de estudo)
  app.js            núcleo: estudo, simulado, mini-provas, banco de questões
  portal.js         navegação, painel, Meus cursos, catálogo, tema e perfil
  data/
    subjects.js     matérias (nome, descrição, cores)
    courses.js      cursos e quais matérias aparecem em cada semestre
    exams/<id>.js   provas aplicadas (questões, gabarito, habilidades)
    topics/<m>.js   tópicos de cada matéria
    questions/<m>.js perguntas de cada matéria
    questions/_00-base.js e _zz-finalize.js   estrutura e ids estáveis
```

## Como adicionar uma matéria

1. Em `js/data/subjects.js`, crie a entrada (ex.: `xyz:{name:"...",desc:"...",color:"#...",color2:"#..."}`).
2. Crie `js/data/topics/xyz.js` com `TOPICS=TOPICS.concat([{id:"xyz-tema",s:"xyz",u:"Unidade I",t:"Título",h:\`...HTML...\`}]);`
3. Crie `js/data/questions/xyz.js` com linhas `N('xyz-tema','Enunciado','Certa',[['Errada','Por quê'],['Errada','Por quê'],['Errada','Por quê']],'Por que a certa está certa','Slides Unidade I › Tema');`
4. Adicione os dois `<script>` no `index.html` (antes de `_zz-finalize.js` para as perguntas).
5. Em `js/data/courses.js`, inclua a chave em `content` do curso e semestre certos.

## Cursos disponíveis

- Comércio Exterior, 2º semestre: Relações Étnico-Raciais, Teoria e Prática Cambial, Matemática Financeira, Gestão de Pessoas.
- Análise e Desenvolvimento de Sistemas, 2º semestre: Engenharia de Software Ágil, Programação Estruturada em C, Modelagem de Banco de Dados.

## Git

Rode `iniciar-git.bat` (Windows) uma vez para criar o repositório e o primeiro commit, ou:

```
git init -b main
git add .
git commit -m "Central de Estudos: versão inicial"
```

## Estudo para o exame

Aba do curso com a prova substitutiva de Matemática Financeira (2º sem. 2026): o aluno marca as respostas que deu, e o site mostra o diagnóstico por habilidade e um caminho de estudo ordenado (base → avançado), com botões para abrir o tópico e praticar.

- Dados da prova: `js/data/exams/mf-2026-2.js` (questões, gabarito próprio, habilidades e tópicos ligados). Para adicionar outra prova, crie um arquivo parecido e inclua no `index.html`.
- Lógica e tela: `js/exam.js`.
- O gabarito foi resolvido sem gabarito oficial; dá para ajustar letra a letra na própria aba.
