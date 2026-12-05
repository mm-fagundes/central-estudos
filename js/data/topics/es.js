/* Tópicos: Engenharia de Software Ágil */
TOPICS=TOPICS.concat([
{id:"es-soft",s:"es",u:"Unidade I",t:"Software: definição, deterioração e versões",h:`
<ul>
<li><b>Software</b> é um conjunto de programas organizados de forma lógica para atender objetivos de um negócio. Qualidade e produtividade andam juntas.</li>
<li><b>Sistema computacional</b> = software + hardware + pessoas (<i>peopleware</i>) + base de dados + redes.</li>
<li><b>Hardware se desgasta; software "se deteriora".</b> Cada mudança (correção, nova função, pedido do usuário) pode causar efeitos colaterais e fazer a taxa de falhas subir (curva real × curva idealizada).</li>
<li><b>Deterioração</b> = acúmulo de código obsoleto, fragmentação lógica e redundância por falta de planejamento técnico e manutenção contínua. A saída é <b>reestruturar</b> (limpar dados e código redundante, atualizar versões, adaptar à nova arquitetura).</li>
<li><b>Fatores de qualidade (McCall):</b> Revisão do produto (manutenção, flexibilidade, testabilidade), Transição (portabilidade, reusabilidade, interoperabilidade) e Operação (correção, confiabilidade, usabilidade, eficiência, integridade).</li>
</ul>
<table><tr><th>Termo</th><th>O que é</th></tr>
<tr><td><b>Versão</b></td><td>Registro interno de uma mudança/teste. <b>Não</b> vai para o cliente.</td></tr>
<tr><td><b>Release</b></td><td>A versão liberada <b>para o cliente</b>.</td></tr></table>
<div class="tip"><b>Numeração "3.21":</b> o 3 identifica mudança de estrutura, o 2 inserção de funcionalidade e o 1 indica que houve implementação de uma mudança.</div>
<ul><li><b>Aplicações do software:</b> apps mobile, cloud, e-commerce (B2B, B2C, C2C), IoT, IA/Machine Learning, blockchain, BI/Big Data, DevOps, sustentabilidade e ética.</li></ul>`},
{id:"es-req",s:"es",u:"Unidade I",t:"Engenharia de requisitos",h:`
<p>Ordem das atividades:</p>
<ul>
<li><b>1. Estudo de viabilidade</b>: o projeto é possível e viável (custo, prazo, tecnologia)?</li>
<li><b>2. Elicitação</b>: identificar envolvidos (<i>stakeholders</i>) e coletar necessidades.</li>
<li><b>3. Análise</b>: interpretar as informações e definir o escopo.</li>
<li><b>4. Especificação e modelagem</b>: detalhar e representar os requisitos.</li>
<li><b>5. Validação</b>: confirmar que estão corretos e alinhados com o cliente (se não validar, nova iteração).</li>
<li><b>6. Gestão de requisitos</b>: acompanhar durante todo o ciclo de vida.</li>
</ul>
<table><tr><th>Tipo</th><th>Descrição</th></tr>
<tr><td><b>Requisito do usuário</b></td><td>Linguagem natural, visão do cliente.</td></tr>
<tr><td><b>Requisito do sistema</b></td><td>Versão detalhada, técnica.</td></tr>
<tr><td><b>Funcional (RF)</b></td><td>O que o sistema <b>faz</b> (ex.: gerar relatório de pagamentos).</td></tr>
<tr><td><b>Não funcional (RNF)</b></td><td>Qualidade, desempenho, segurança (ex.: responder em até 2 s sob carga).</td></tr></table>
<ul>
<li><b>Técnicas de elicitação:</b> entrevistas, reuniões, questionários, brainstorm, grupos focais, <b>protótipos</b> e <b>casos de uso</b>.</li>
<li><b>UML:</b> diagramas <i>estruturais</i> (classes, objetos, pacotes, componentes, implantação) e <i>comportamentais</i> (casos de uso, atividades, sequência, colaboração, máquina de estado).</li>
<li><b>V&amp;V:</b> a <b>verificação inspeciona</b>; a <b>validação demonstra</b> que o produto satisfaz os objetivos.</li>
</ul>`},
{id:"es-proc",s:"es",u:"Unidade II",t:"Processos de software: PSP, TSP e modelos",h:`
<ul>
<li><b>Prescritivo</b> (ex.: cascata) = requisitos detalhados antes de começar. <b>Ágil</b> = iterativo e incremental, adapta-se a mudanças, entrega valor contínuo.</li>
<li><b>PSP</b> = processo pessoal (melhora o indivíduo). <b>TSP</b> = extensão do PSP para a equipe. <b>CMMI</b> = melhora a organização.</li>
</ul>
<table><tr><th>Modelo</th><th>Ideia-chave</th></tr>
<tr><td><b>Cascata</b></td><td>Sequencial linear: comunicação → planejamento → modelagem → construção → entrega. É o modelo clássico e a base dos demais.</td></tr>
<tr><td><b>Balbúrdia</b></td><td>"Codifica/corrige". Sem planejamento nem controle de riscos. <b>Deve ser evitado.</b></td></tr>
<tr><td><b>Prototipagem</b></td><td>Simula o comportamento (mockups) para validar com o cliente.</td></tr>
<tr><td><b>Incremental</b></td><td>Evolucionário. Aplica a sequência da cascata a cada funcionalidade; cada incremento é uma versão operacional.</td></tr>
<tr><td><b>RAD</b></td><td>Entrega rápida (<b>60 a 90 dias</b>), baseado em componentes, uma equipe por função e depois integração.</td></tr>
<tr><td><b>Espiral</b></td><td>Combina prototipagem + cascata, com <b>análise de riscos</b> a cada volta.</td></tr></table>`},
{id:"es-camadas",s:"es",u:"Unidade III",t:"Camadas da engenharia de software, JAD e gestão",h:`
<p>A engenharia de software é uma <b>tecnologia em camadas</b> (Pressman): <b>Qualidade</b> (base) → <b>Processo</b> → <b>Métodos</b> → <b>Ferramentas</b>.</p>
<table><tr><th>Camada</th><th>Exemplos dos slides</th></tr>
<tr><td><b>Qualidade</b></td><td>ISO 25010 (e ISO 9126), ISO 12207, ISO 9001, CMMI, MPS.BR</td></tr>
<tr><td><b>Processo</b></td><td>Cascata, Incremental, RAD, Espiral, Prototipagem, RUP, PSP, TSP</td></tr>
<tr><td><b>Métodos</b></td><td>Metodologias ágeis (Scrum, XP), matriz de responsabilidades, PERT/CPM</td></tr>
<tr><td><b>Ferramentas</b></td><td>Astah, Draw.io, BizAgi, GanttProject, Project, Trello, Eclipse, NetBeans, Visual Studio</td></tr></table>
<ul>
<li><b>JAD (Joint Application Development):</b> sessões em grupo com cliente, analistas/desenvolvedores, gerente de projeto e um <b>secretário (escriba)</b> que documenta.</li>
<li><b>Matriz de responsabilidades:</b> define papéis e responsabilidades de cada membro. <b>PERT/CPM:</b> técnica do caminho crítico.</li>
</ul>`},
{id:"es-agil",s:"es",u:"Unidade IV",t:"Manifesto Ágil, XP e Kanban",h:`
<p><b>Manifesto Ágil:</b> valorizamos mais os itens da esquerda:</p>
<ul>
<li>Indivíduos e interações <b>mais que</b> processos e ferramentas</li>
<li>Software em funcionamento <b>mais que</b> documentação abrangente</li>
<li>Colaboração com o cliente <b>mais que</b> negociação de contratos</li>
<li>Responder a mudanças <b>mais que</b> seguir um plano</li>
</ul>
<ul>
<li><b>XP (Extreme Programming):</b> programação em <b>duplas</b> (colaboração constante no mesmo computador), testes de unidade e de aceitação, integração contínua, refatoração, versões pequenas, projetos simples, histórias de usuário. Equipe pequena (&lt; 10).</li>
<li><b>Distribuição do esforço no XP:</b> codificação 50%, teste 25%, planejamento 12,5%, projeto 12,5%.</li>
<li><b>Kanban:</b> quadro visual (Backlog → Análise → Desenvolvimento → Testes → Feito), flexibilidade e melhoria contínua.</li>
</ul>
<div class="tip"><b>Comparativo por tamanho de equipe:</b> XP = pequena (&lt;10, "liberdade"), FDD = média (10 a 20, "alto rigor"), RUP = grande (&gt;20, "controle").</div>`},
{id:"es-scrum",s:"es",u:"Unidade IV",t:"Scrum",h:`
<ul>
<li><b>Sprint:</b> ciclo de <b>2 a 4 semanas</b>. Ao final, nova demonstração de funcionalidade.</li>
<li><b>Daily Scrum:</b> reunião diária de <b>15 minutos</b> com 3 perguntas: o que fez desde a última? tem alguma dificuldade? o que fará até a próxima?</li>
<li><b>Backlog:</b> lista priorizada de trabalho pendente.</li>
</ul>
<table><tr><th>Papel</th><th>Função</th></tr>
<tr><td><b>Product Owner</b></td><td>Maximiza o valor do produto e gerencia/prioriza o backlog. <b>Não</b> gerencia diretamente a equipe.</td></tr>
<tr><td><b>Scrum Master</b></td><td>Facilitador: remove obstáculos e promove colaboração e comunicação.</td></tr>
<tr><td><b>Equipe de desenvolvimento</b></td><td>Cria o produto (especificação, modelagem, programação, dados...).</td></tr>
<tr><td><b>Agile Coach</b></td><td>Orienta várias equipes Scrum e promove práticas ágeis.</td></tr></table>`},
{id:"es-outros",s:"es",u:"Unidade IV",t:"FDD, DSDM, Crystal, AM e DevOps",h:`
<ul>
<li><b>FDD (Feature Driven Development):</b> divide o desenvolvimento em <b>features</b> (funções pequenas alinhadas ao cliente). Ciclos de cerca de 2 semanas. É a metodologia ágil que <b>mais enfatiza a gestão de projetos</b>.</li>
<li><b>DSDM:</b> iterativo e incremental, baseado em componentes, <b>extensão do RAD</b>. Prazo e custo limitados; <b>qualidade inegociável</b>.</li>
<li><b>Crystal (Clear):</b> para equipes pequenas. Práticas: entrega frequente, melhoria reflexiva, segurança pessoal, acesso fácil a usuários especialistas, testes automatizados, comunicação osmótica, foco.</li>
<li><b>AM (Agile Modeling):</b> prática de modelagem e documentação ágil.</li>
<li><b>DevOps:</b> integra desenvolvimento e operações para automatizar processos e melhorar a qualidade.</li>
</ul>`}
]);
