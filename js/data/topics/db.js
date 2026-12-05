/* Tópicos: Modelagem de Banco de Dados */
TOPICS=TOPICS.concat([
{id:"db-rel",s:"db",u:"Unidade I",t:"Modelo relacional, etapas e chaves",h:`
<ul>
<li>Modelo relacional (Codd, anos 1970): <b>tabelas</b> (relações) com <b>linhas</b> (tuplas) e <b>colunas</b> (atributos). Cada tabela = uma entidade; cada tupla = uma instância.</li>
<li><b>3 etapas:</b> modelo <b>conceitual</b> (DER) → <b>lógico</b> (estrutura relacional) → <b>físico</b> (implementação no SGBD).</li>
<li><b>Pirâmide DIKW:</b> Dado → Informação → Conhecimento → Sabedoria.</li>
<li><b>Chave primária (PK):</b> identifica unicamente cada registro; <b>nunca nula</b>; deve ser única, estável e simples. Pode ser <b>natural</b> (CPF, matrícula) ou <b>artificial</b> (código sequencial).</li>
<li><b>Chave estrangeira (FK):</b> referencia a PK de outra tabela e garante a <b>integridade referencial</b> (evita registros órfãos).</li>
<li><b>DER:</b> retângulo = entidade, elipse = atributo, losango = relacionamento, <u>sublinhado</u> = chave primária.</li>
</ul>`},
{id:"db-ent",s:"db",u:"Unidade I",t:"Entidades, atributos e relacionamentos",h:`
<ul>
<li><b>Entidade forte:</b> existe de forma independente, tem PK própria (Cliente, Produto). <b>Entidade fraca:</b> depende de outra (Item de Pedido depende de Pedido); sua chave combina a da forte com um atributo extra.</li>
<li><b>Atributos:</b> simples (CPF), <b>compostos</b> (endereço → rua, número...), <b>multivalorados</b> (telefones), <b>derivados</b> (idade ← data de nascimento) e nulos.</li>
</ul>
<table><tr><th>Relacionamento</th><th>Exemplo</th></tr>
<tr><td><b>1:1</b></td><td>Campus ↔ Diretor</td></tr>
<tr><td><b>1:N</b></td><td>Departamento → Funcionários</td></tr>
<tr><td><b>N:N</b></td><td>Alunos ↔ Disciplinas (<b>exige tabela/entidade associativa</b>, ex.: Matrícula)</td></tr></table>
<ul>
<li><b>Participação obrigatória:</b> FK não nula. <b>Opcional:</b> FK pode ser nula.</li>
<li><b>Relacionamento ternário</b> envolve 3 entidades ao mesmo tempo (Funcionário + Projeto + Papel).</li>
</ul>`},
{id:"db-norm",s:"db",u:"Unidade I",t:"Normalização e anomalias",h:`
<table><tr><th>Forma</th><th>Regra</th><th>Exemplo de problema</th></tr>
<tr><td><b>1FN</b></td><td>Valores <b>atômicos</b>, sem grupos repetitivos</td><td>Vários telefones separados por vírgula num campo</td></tr>
<tr><td><b>2FN</b></td><td>1FN + sem <b>dependência parcial</b> da chave composta</td><td>Nome do aluno na tabela Matrículas (depende só de aluno_id)</td></tr>
<tr><td><b>3FN</b></td><td>2FN + sem <b>dependência transitiva</b></td><td>cod_funcionario → cod_departamento → nome_departamento</td></tr></table>
<ul>
<li>A normalização é <b>progressiva</b>: para estar na 3FN, precisa cumprir 1FN e 2FN.</li>
<li>A <b>2FN só se aplica a chaves primárias compostas</b>; tabela com chave simples na 1FN já está na 2FN.</li>
<li><b>Anomalias:</b> de <b>inserção</b> (não dá para cadastrar um dado sem outro), de <b>atualização</b> (mesma informação repetida em vários registros) e de <b>exclusão</b> (apagar um registro apaga informação que deveria ficar).</li>
</ul>`},
{id:"db-sql",s:"db",u:"Unidade II",t:"SQL: grupos de comandos",h:`
<table><tr><th>Grupo</th><th>Para quê</th><th>Comandos</th></tr>
<tr><td><b>DDL</b></td><td>Definir a estrutura</td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code></td></tr>
<tr><td><b>DML</b></td><td>Manipular dados</td><td><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></td></tr>
<tr><td><b>DQL</b></td><td>Consultar</td><td><code>SELECT</code> (único)</td></tr>
<tr><td><b>DCL</b></td><td>Controlar permissões</td><td><code>GRANT</code>, <code>REVOKE</code></td></tr>
<tr><td><b>DTL</b></td><td>Transações</td><td><code>BEGIN</code>, <code>COMMIT</code>, <code>ROLLBACK</code></td></tr></table>
<div class="tip"><b>Atenção:</b> <code>UPDATE</code> ou <code>DELETE</code> <b>sem WHERE</b> afeta <b>todas</b> as linhas da tabela.</div>
<pre>UPDATE Funcionario
SET Salario = Salario + 100
WHERE Salario &lt;= 1000;</pre>`},
{id:"db-cria",s:"db",u:"Unidade II",t:"Criar tabelas, chaves, cascata e SELECT",h:`
<pre>CREATE TABLE Clientes (
  id_cliente INT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  data_cadastro DATE DEFAULT CURRENT_DATE
);</pre>
<ul>
<li><code>PRIMARY KEY</code> (única e não nula, cria índice), <code>NOT NULL</code>, <code>UNIQUE</code> (ex.: e-mail, CPF), <code>DEFAULT</code>, <code>FOREIGN KEY</code>.</li>
<li><b>Ações de cascata na FK:</b> <code>CASCADE</code> propaga a alteração/exclusão; <code>RESTRICT</code> <b>impede</b> se houver dependentes; <code>SET NULL</code> coloca nulo nos dependentes.</li>
<li><b>SELECT:</b> <code>SELECT</code> (colunas) → <code>FROM</code> (tabelas) → <code>WHERE</code> (filtro). <code>DISTINCT</code> elimina duplicatas.</li>
<li><b>Filtros:</b> <code>= &lt;&gt; &gt; &gt;= &lt; &lt;=</code>, <code>BETWEEN</code>, <code>IN</code>, <code>LIKE</code>, <code>AND/OR/NOT</code>.</li>
<li><b>Conjuntos:</b> <code>UNION</code>, <code>INTERSECT</code>, <code>EXCEPT</code>.</li>
<li><b>Agregadas:</b> <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>.</li>
</ul>`},
{id:"db-idx",s:"db",u:"Unidade III",t:"Índices e otimização (SQL Server)",h:`
<ul>
<li><b>Índices</b> aceleram <b>leituras</b>, mas têm <b>custo nas escritas</b> (INSERT, UPDATE, DELETE). A estratégia é equilibrar.</li>
</ul>
<table><tr><th>Índice</th><th>Característica</th></tr>
<tr><td><b>Clustered</b></td><td>Define a <b>ordem física</b> dos dados. <b>Só um</b> por tabela. Bom para intervalos e ordenação.</td></tr>
<tr><td><b>Nonclustered</b></td><td>Estrutura separada; <b>vários</b> por tabela, sem mudar a ordem física.</td></tr>
<tr><td><b>Composto</b></td><td>Várias colunas; a <b>ordem</b> das colunas importa.</td></tr></table>
<ul>
<li><b>Plano de execução:</b> mostra varreduras × buscas direcionadas e o custo de cada operação.</li>
<li><b>Gargalos comuns:</b> função aplicada em coluna, conversão implícita, junção sem índice, estatísticas desatualizadas.</li>
<li><b>Fragmentação:</b> <b>reorganizar</b> quando for moderada (menos invasivo); <b>reconstruir</b> quando for severa (mais custoso, em janela de manutenção).</li>
<li><b>Monitorar:</b> tempo de execução, CPU, leitura/escrita, esperas (<i>waits</i>). Performance é um processo contínuo.</li>
</ul>`},
{id:"db-nosql",s:"db",u:"Unidade IV",t:"NoSQL: os 4 tipos, ACID e BASE",h:`
<p>NoSQL surgiu pelas limitações do relacional em escala e flexibilidade. Características: <b>esquema flexível</b> e <b>distribuição nativa</b>.</p>
<table><tr><th>Tipo</th><th>Exemplos</th><th>Bom para</th><th>Limite</th></tr>
<tr><td><b>Chave-valor</b></td><td>Redis, DynamoDB</td><td>Cache, sessões, acesso rápido por chave</td><td>Só consulta pela chave</td></tr>
<tr><td><b>Documentos</b></td><td>MongoDB</td><td>Dados flexíveis, catálogos, conteúdo</td><td>Desnormalização excessiva gera duplicação</td></tr>
<tr><td><b>Colunas</b></td><td>Cassandra, HBase</td><td>Escrita intensiva, big data</td><td>Modelagem guiada pelas consultas</td></tr>
<tr><td><b>Grafos</b></td><td>Neo4j</td><td>Redes sociais, recomendação, fraude</td><td>Escala depende da densidade das conexões</td></tr></table>
<ul>
<li><b>ACID</b> (relacional): consistência forte. <b>BASE</b> (NoSQL): disponibilidade e <b>consistência eventual</b>.</li>
</ul>`}
]);
