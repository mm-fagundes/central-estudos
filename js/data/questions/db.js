/* Perguntas: Modelagem de Banco de Dados */
QUIZ=QUIZ.concat([
{s:"db",q:"Qual é a função da chave primária?",
 ok:"Identificar unicamente cada registro, sem poder ser nula.",
 bad:[["Referenciar a chave de outra tabela.","Isso é a chave <b>estrangeira</b>."],
      ["Permitir valores repetidos desde que o nome mude.","A PK deve ser única."],
      ["Ser sempre um atributo real, como o CPF.","Pode ser natural ou artificial (sequencial)."]],
 why:"A PK identifica de forma única e não nula, base dos relacionamentos.",
 read:["db-rel"],ref:"Slides Unidade I › Elementos Fundamentais / Chave Primária: Natural vs. Artificial"},
{s:"db",q:"Como um relacionamento N:N deve ser implementado no modelo relacional?",
 ok:"Com uma tabela (entidade) associativa entre as duas tabelas.",
 bad:[["Diretamente entre as duas tabelas, se ambas tiverem PK artificial.","Tipo de chave não resolve; N:N exige tabela intermediária."],
      ["Com uma única chave estrangeira em uma das tabelas.","Isso resolve 1:N, não N:N."],
      ["Transformando-o em 1:1 sem mudar nada.","Isso perderia a informação do relacionamento."]],
 why:"Exemplo dos slides: Alunos ↔ Disciplinas gera a entidade associativa Matrícula.",
 read:["db-ent"],ref:"Slides Unidade I › Relacionamento N:N / Entidades Associativas"},
{s:"db",q:"Em que fase da modelagem se usa o DER (Diagrama Entidade-Relacionamento)?",
 ok:"Na modelagem conceitual, antes da implementação física.",
 bad:[["Na modelagem física, dentro do SGBD.","O físico é a implementação (tabelas, tipos, índices)."],
      ["Apenas após o banco estar em produção.","O DER serve para planejar antes."],
      ["Somente na fase de testes.","Não é fase de testes."]],
 why:"As etapas são conceitual (DER) → lógico → físico.",
 read:["db-rel"],ref:"Slides Unidade I › O que é Modelagem Relacional? / O Diagrama Entidade-Relacionamento"},
{s:"db",q:"Qual situação VIOLA a 1ª Forma Normal?",
 ok:"Vários telefones separados por vírgula em um único campo.",
 bad:[["Atributo não-chave dependendo só de parte da chave composta.","Isso viola a 2FN."],
      ["Atributo não-chave dependendo de outro não-chave.","Isso viola a 3FN (dependência transitiva)."],
      ["Uma tabela ter chave estrangeira.","FK é normal e desejável."]],
 why:"A 1FN exige valores atômicos, uma informação por célula e sem grupos repetitivos.",
 read:["db-norm"],ref:"Slides Unidade I › Primeira Forma Normal (1FN)"},
{s:"db",q:"Qual dependência a 3ª Forma Normal elimina?",
 ok:"A dependência transitiva (cod_funcionario → cod_departamento → nome_departamento).",
 bad:[["A dependência parcial da chave composta.","Essa é a 2FN."],
      ["Campos com valores múltiplos.","Essa é a 1FN."],
      ["A falta de chave primária.","Não é uma forma normal; é requisito de identificação."]],
 why:"Na 3FN, os atributos não-chave dependem direta e exclusivamente da chave primária.",
 read:["db-norm"],ref:"Slides Unidade I › Terceira Forma Normal (3FN)"},
{s:"db",q:"A 2ª Forma Normal só se aplica a tabelas com:",
 ok:"Chave primária composta.",
 bad:[["Qualquer tabela, com chave simples ou composta.","Tabelas com chave simples na 1FN já satisfazem a 2FN."],
      ["Colunas multivaloradas.","Isso é questão da 1FN."],
      ["Mais de 10 colunas.","Quantidade de colunas não importa."]],
 why:"A dependência parcial só existe quando a chave é composta.",
 read:["db-norm"],ref:"Slides Unidade I › Segunda Forma Normal (2FN)"},
{s:"db",q:"Qual comando pertence ao grupo DCL (controle de dados)?",
 ok:"GRANT",
 bad:[["COMMIT","COMMIT é de transação (DTL)."],
      ["SELECT","SELECT é consulta (DQL)."],
      ["ALTER","ALTER é definição de estrutura (DDL)."]],
 why:"DCL = GRANT (autoriza) e REVOKE (remove permissões).",
 read:["db-sql"],ref:"Slides Unidade II › DQL, DCL e DTL"},
{s:"db",q:"O que acontece ao executar UPDATE Funcionario SET Salario = Salario + 100 SEM a cláusula WHERE?",
 ok:"Todas as linhas da tabela são atualizadas.",
 bad:[["Nenhuma linha é alterada.","Sem WHERE não há filtro, então todas entram."],
      ["Só a primeira linha é alterada.","O UPDATE não para na primeira."],
      ["Ocorre erro de sintaxe.","O WHERE é opcional."]],
 why:"O WHERE restringe as linhas afetadas. Sem ele, o comando age sobre toda a tabela.",
 read:["db-sql"],ref:"Slides Unidade II › DML na Prática: Exemplos de Código"},
{s:"db",q:"Na chave estrangeira, o que faz a ação RESTRICT?",
 ok:"Impede a operação se existirem registros dependentes.",
 bad:[["Propaga a alteração/exclusão aos dependentes.","Isso é CASCADE."],
      ["Define o valor como nulo nos dependentes.","Isso é SET NULL."],
      ["Apaga a tabela pai.","Não é essa a função."]],
 why:"CASCADE propaga, RESTRICT bloqueia e SET NULL anula.",
 read:["db-cria"],ref:"Slides Unidade II › Chaves Estrangeiras e Integridade Referencial (Ações de Cascata)"},
{s:"db",q:"Sobre o índice CLUSTERED no SQL Server, é correto afirmar:",
 ok:"Só pode haver um por tabela, pois define a ordem física dos dados.",
 bad:[["Uma tabela pode ter vários índices clustered.","Só um, porque os dados só podem ter uma ordem física."],
      ["Não altera a ordem física dos dados.","Quem não altera é o nonclustered."],
      ["Serve apenas para colunas de texto.","Não há essa restrição."]],
 why:"O clustered organiza a própria tabela; por isso só pode existir um, e a escolha é estratégica.",
 read:["db-idx"],ref:"Slides Unidade III › Tipos de Índices: Índice Clustered"},
{s:"db",q:"Qual é o principal trade-off ao criar índices?",
 ok:"Aceleram as leituras, mas aumentam o custo de INSERT, UPDATE e DELETE.",
 bad:[["Aceleram leituras e escritas igualmente.","Escritas ficam mais custosas (é preciso manter o índice)."],
      ["Só ocupam espaço, sem melhorar nada.","Melhoram bastante as consultas."],
      ["Eliminam a necessidade de plano de execução.","O plano de execução continua sendo essencial para analisar."]],
 why:"Dualidade dos índices: leitura × escrita. É preciso uma abordagem equilibrada.",
 read:["db-idx"],ref:"Slides Unidade III › Dualidade dos Índices: Leitura vs. Escrita"},
{s:"db",q:"Para fragmentação SEVERA de um índice, o recomendado é:",
 ok:"Reconstruir o índice (mais custoso; planejar em janela de manutenção).",
 bad:[["Reorganizar o índice.","Reorganização é para fragmentação moderada."],
      ["Ignorar, pois não afeta desempenho.","A fragmentação aumenta leitura e tempo de resposta."],
      ["Remover todos os índices.","Prejudicaria as consultas."]],
 why:"Moderada → reorganizar (menos invasivo). Severa → reconstruir (recria a estrutura).",
 read:["db-idx"],ref:"Slides Unidade III › Reorganização vs. Reconstrução de Índices"},
{s:"db",q:"Qual tipo de NoSQL é mais indicado para redes sociais, recomendação e detecção de fraudes?",
 ok:"Grafos (ex.: Neo4j)",
 bad:[["Chave-valor (ex.: Redis)","Ideal para cache e sessões, com acesso rápido pela chave."],
      ["Colunas (ex.: Cassandra)","Indicado para escrita intensiva e grandes volumes."],
      ["Documentos (ex.: MongoDB)","Indicado para dados flexíveis e conteúdo; relações profundas são mais difíceis."]],
 why:"Grafos armazenam relações nativamente e consultam conexões em múltiplos níveis de forma eficiente.",
 read:["db-nosql"],ref:"Slides Unidade IV › Bancos Orientados a Grafos"},
{s:"db",q:"Qual a diferença entre os modelos ACID e BASE?",
 ok:"ACID prioriza consistência forte; BASE prioriza disponibilidade e aceita consistência eventual.",
 bad:[["ACID é típico do NoSQL e BASE do relacional.","Está invertido."],
      ["Os dois garantem consistência imediata sempre.","BASE aceita consistência eventual."],
      ["BASE não tem relação com bancos de dados.","BASE é o contraponto do ACID em NoSQL."]],
 why:"Relacional costuma seguir ACID; muitos NoSQL seguem BASE (Basically Available, Soft state, Eventual consistency).",
 read:["db-nosql"],ref:"Slides Unidade IV › ACID vs. BASE: Consistência em Perspectiva"},
{s:"db",q:"Qual é um exemplo de atributo MULTIVALORADO?",
 ok:"Telefones de um aluno (pode ter vários).",
 bad:[["Idade, calculada a partir da data de nascimento.","Esse é um atributo derivado."],
      ["CPF.","Atributo simples, com um valor indivisível."],
      ["Endereço (rua, número, cidade).","Esse é um atributo composto."]],
 why:"Multivalorado = pode ter vários valores para uma mesma instância. Na 1FN, vira tabela separada.",
 read:["db-ent"],ref:"Slides Unidade I › Atributos: Classificação e Tipos"},
{s:"db",q:"Qual restrição impede que o e-mail se repita, sem ser a chave primária da tabela?",
 ok:"UNIQUE",
 bad:[["NOT NULL","Impede valor nulo, mas não impede repetição."],
      ["DEFAULT","Só define um valor padrão."],
      ["FOREIGN KEY","Referencia a chave de outra tabela."]],
 why:"UNIQUE garante unicidade em colunas que não são o identificador principal (ex.: e-mail, CPF).",
 read:["db-cria"],ref:"Slides Unidade II › Restrições UNIQUE"}
]);
N('db-rel','Quem propôs o modelo relacional?','Codd, nos anos 1970',[['Chen, nos anos 1990','Chen é associado ao modelo entidade-relacionamento (DER), não ao relacional.'],['Oracle, nos anos 2000','Não é essa a origem.'],['Bachman, em 2010','Não é a origem do modelo relacional.']],'O modelo relacional é de Codd (anos 1970).','Slides Unidade I › Modelo relacional');
N('db-rel','No modelo relacional, o que representa uma TUPLA?','Uma linha (instância da entidade)',[['Uma coluna','Colunas são atributos.'],['A tabela inteira','A tabela é a relação.'],['Um índice','Não é índice.']],'Tabela = relação; linha = tupla; coluna = atributo.','Slides Unidade I › Modelo relacional');
N('db-rel','Qual é a ordem das 3 etapas da modelagem?','Conceitual → lógico → físico',[['Físico → lógico → conceitual','Está invertida.'],['Lógico → conceitual → físico','Ordem incorreta.'],['Conceitual → físico → lógico','Ordem incorreta.']],'O DER é conceitual; depois a estrutura relacional (lógico) e a implementação no SGBD (físico).','Slides Unidade I › Etapas da modelagem');
N('db-rel','Qual é a ordem da pirâmide DIKW?','Dado → Informação → Conhecimento → Sabedoria',[['Sabedoria → Conhecimento → Informação → Dado','Está invertida.'],['Informação → Dado → Sabedoria → Conhecimento','Ordem incorreta.'],['Dado → Conhecimento → Informação → Sabedoria','Informação vem antes do conhecimento.']],'DIKW: Data, Information, Knowledge, Wisdom.','Slides Unidade I › Pirâmide DIKW');
N('db-rel','Qual regra vale para a chave primária?','Nunca pode ser nula e deve ser única',[['Pode ser nula','PK nunca é nula.'],['Pode se repetir','PK é única.'],['Deve mudar com frequência','Deve ser estável.']],'PK: única, estável, simples e não nula.','Slides Unidade I › Chave primária');
N('db-rel','Qual é um exemplo de chave primária NATURAL?','CPF',[['Um código sequencial gerado pelo sistema','Isso é chave artificial.'],['Um número aleatório','Não é natural.'],['Um índice nonclustered','Não é chave.']],'Natural: vem do mundo real (CPF, matrícula). Artificial: criada pelo sistema.','Slides Unidade I › Chaves');
N('db-rel','Para que serve a chave estrangeira?','Referenciar a PK de outra tabela e garantir integridade referencial',[['Ordenar fisicamente os dados','Isso é índice clustered.'],['Impedir valores nulos em qualquer coluna','Isso é NOT NULL.'],['Criar cópias da tabela','Não é isso.']],'FK evita registros órfãos.','Slides Unidade I › Chave estrangeira');
N('db-rel','No DER, qual símbolo representa um relacionamento?','Losango',[['Retângulo','Retângulo = entidade.'],['Elipse','Elipse = atributo.'],['Sublinhado','Sublinhado marca a chave primária.']],'Retângulo (entidade), elipse (atributo), losango (relacionamento).','Slides Unidade I › DER');
N('db-rel','O que significa integridade referencial?','Todo valor de FK corresponde a uma PK existente (sem registros órfãos)',[['Todos os campos são obrigatórios','Não é essa a definição.'],['A tabela não pode ter índices','Não tem relação.'],['Os dados são criptografados','Não é isso.']],'A FK sempre aponta para um registro existente.','Slides Unidade I › Chave estrangeira');
N('db-rel','Cada tabela do modelo relacional representa:','Uma entidade',[['Um índice','Não.'],['Um usuário','Não.'],['Uma consulta','Não.']],'Cada tabela = entidade; cada tupla = instância.','Slides Unidade I › Modelo relacional');
N('db-ent','O que é uma entidade FRACA?','Entidade que depende de outra (ex.: Item de Pedido depende de Pedido)',[['Entidade com poucos atributos','Fraca é por dependência.'],['Entidade sem relacionamentos','Fraca depende de outra.'],['Entidade com PK própria independente','Isso é forte.']],'Chave da fraca = chave da forte + atributo extra.','Slides Unidade I › Entidades fortes e fracas');
N('db-ent','Qual é um exemplo de entidade FORTE?','Cliente',[['Item de Pedido','Depende de Pedido, então é fraca.'],['Atributo telefone','Atributo não é entidade.'],['Índice','Não é entidade.']],'Forte: existe de forma independente e tem PK própria (Cliente, Produto).','Slides Unidade I › Entidades fortes e fracas');
N('db-ent','A idade calculada a partir da data de nascimento é um atributo:','Derivado',[['Multivalorado','Multivalorado tem vários valores.'],['Composto','Composto se divide em partes.'],['Simples','Simples não se calcula de outro.']],'Derivado vem de outro atributo.','Slides Unidade I › Atributos');
N('db-ent','O endereço dividido em rua, número e bairro é um atributo:','Composto',[['Derivado','Derivado é calculado.'],['Multivalorado','Multivalorado tem vários valores.'],['Nulo','Nulo é ausência de valor.']],'Composto = formado por partes.','Slides Unidade I › Atributos');
N('db-ent','O CPF é um exemplo de atributo:','Simples',[['Composto','Não se divide.'],['Multivalorado','Um valor por pessoa.'],['Derivado','Não é calculado.']],'Simples = valor único e indivisível.','Slides Unidade I › Atributos');
N('db-ent','Um relacionamento 1:N é exemplificado por:','Departamento → Funcionários',[['Campus ↔ Diretor','Isso é 1:1.'],['Alunos ↔ Disciplinas','Isso é N:N.'],['Funcionário + Projeto + Papel','Isso é ternário.']],'Um departamento tem vários funcionários.','Slides Unidade I › Relacionamentos');
N('db-ent','Um relacionamento 1:1 é exemplificado por:','Campus ↔ Diretor',[['Departamento → Funcionários','Isso é 1:N.'],['Alunos ↔ Disciplinas','Isso é N:N.'],['Pedido → Itens','Isso é 1:N.']],'Um campus tem um diretor e vice-versa.','Slides Unidade I › Relacionamentos');
N('db-ent','O que caracteriza participação OBRIGATÓRIA em um relacionamento?','A FK não pode ser nula',[['A FK pode ser nula','Isso é opcional.'],['A tabela não tem PK','Sempre tem PK.'],['Não há relacionamento','Há relacionamento.']],'Obrigatória = FK não nula; opcional = FK pode ser nula.','Slides Unidade I › Participação');
N('db-ent','Um relacionamento ternário:','Envolve 3 entidades ao mesmo tempo',[['Envolve apenas 2 entidades','Isso é binário.'],['É sempre 1:1','Não.'],['Não gera tabelas','Não é isso.']],'Ex.: Funcionário + Projeto + Papel.','Slides Unidade I › Relacionamentos');
N('db-ent','A chave da entidade fraca é formada por:','A chave da entidade forte + um atributo extra',[['Somente um atributo qualquer','Combina com a forte.'],['Nenhuma chave','Tem chave composta.'],['Um índice nonclustered','Não é índice.']],'Chave combinada identifica a fraca.','Slides Unidade I › Entidades fortes e fracas');
N('db-norm','Para estar na 3FN, a tabela precisa:','Cumprir 1FN e 2FN, sem dependência transitiva',[['Só cumprir a 1FN','A normalização é progressiva.'],['Ter muitos índices','Não é requisito.'],['Não ter chave primária','Precisa de PK.']],'3FN exige 1FN, 2FN e ausência de dependência transitiva.','Slides Unidade I › Normalização');
N('db-norm','A 1FN exige:','Valores atômicos, sem grupos repetitivos',[['Eliminar dependências transitivas','Isso é 3FN.'],['Eliminar dependências parciais','Isso é 2FN.'],['Criar índices','Não é o foco.']],'Um telefone por célula, nada de vírgulas.','Slides Unidade I › 1FN');
N('db-norm','A 2FN elimina:','Dependência parcial da chave composta',[['Dependência transitiva','Isso é 3FN.'],['Valores repetidos em colunas','Isso é 1FN.'],['Chaves estrangeiras','Não elimina.']],'Atributo que depende só de parte da chave composta.','Slides Unidade I › 2FN');
N('db-norm','Exemplo de violação da 2FN:','Nome do aluno na tabela Matrículas (chave composta aluno_id + disciplina_id)',[['Telefones separados por vírgula','Isso viola a 1FN.'],['cod_funcionario → cod_departamento → nome_departamento','Isso é transitiva (3FN).'],['Tabela com chave simples','2FN só se aplica a chave composta.']],'O nome depende só de aluno_id (parte da chave).','Slides Unidade I › 2FN');
N('db-norm','Exemplo de violação da 3FN:','cod_funcionario → cod_departamento → nome_departamento',[['Telefones em vírgula','Isso é 1FN.'],['Nome do aluno em Matrículas','Isso é 2FN.'],['Chave primária composta','Não viola a 3FN.']],'Atributo não-chave dependendo de outro não-chave.','Slides Unidade I › 3FN');
N('db-norm','A anomalia de INSERÇÃO ocorre quando:','Não é possível cadastrar um dado sem outro',[['A mesma informação se repete e fica inconsistente','Isso é anomalia de atualização.'],['Apagar um registro apaga informação importante','Isso é de exclusão.'],['A tabela fica muito grande','Não é isso.']],'Ex.: não dá para cadastrar um departamento sem funcionário.','Slides Unidade I › Anomalias');
N('db-norm','A anomalia de ATUALIZAÇÃO ocorre quando:','A mesma informação repetida em vários registros precisa ser alterada em todos',[['Não se pode inserir um dado','Isso é inserção.'],['Apagar um registro apaga dados que deveriam ficar','Isso é exclusão.'],['O banco fica offline','Não é isso.']],'Redundância gera inconsistência na atualização.','Slides Unidade I › Anomalias');
N('db-norm','A anomalia de EXCLUSÃO ocorre quando:','Apagar um registro apaga informação que deveria permanecer',[['Não é possível inserir','Isso é inserção.'],['É preciso alterar vários registros','Isso é atualização.'],['O índice fica fragmentado','Não é isso.']],'Apagar a última venda apaga também os dados do produto, por exemplo.','Slides Unidade I › Anomalias');
N('db-norm','Uma tabela com chave primária SIMPLES e na 1FN já está:','Na 2FN',[['Na 3FN automaticamente','Ainda pode ter dependência transitiva.'],['Fora da 1FN','Já está na 1FN.'],['Em nenhuma forma normal','Está na 2FN.']],'2FN só se aplica a chaves compostas.','Slides Unidade I › 2FN');
N('db-norm','Qual é o objetivo principal da normalização?','Reduzir redundância e evitar anomalias',[['Aumentar o tamanho do banco','É o contrário.'],['Remover chaves primárias','Mantém.'],['Impedir consultas','Não impede.']],'Normalização organiza os dados e evita anomalias.','Slides Unidade I › Normalização');
N('db-sql','Qual comando pertence ao grupo DDL?','CREATE',[['INSERT','INSERT é DML.'],['SELECT','SELECT é DQL.'],['COMMIT','COMMIT é DTL.']],'DDL = CREATE, ALTER, DROP.','Slides Unidade II › Grupos de comandos');
N('db-sql','Qual comando pertence ao grupo DML?','UPDATE',[['GRANT','GRANT é DCL.'],['ALTER','ALTER é DDL.'],['ROLLBACK','ROLLBACK é DTL.']],'DML = INSERT, UPDATE, DELETE.','Slides Unidade II › Grupos de comandos');
N('db-sql','Qual é o único comando do grupo DQL?','SELECT',[['INSERT','É DML.'],['DROP','É DDL.'],['REVOKE','É DCL.']],'DQL = consulta = SELECT.','Slides Unidade II › Grupos de comandos');
N('db-sql','GRANT e REVOKE servem para:','Controlar permissões (DCL)',[['Criar tabelas','Isso é DDL.'],['Consultar dados','Isso é DQL.'],['Controlar transações','Isso é DTL.']],'DCL = controle de acesso.','Slides Unidade II › Grupos de comandos');
N('db-sql','BEGIN, COMMIT e ROLLBACK pertencem a qual grupo?','DTL (transações)',[['DDL','Define estrutura.'],['DML','Manipula dados.'],['DCL','Controla permissões.']],'DTL = controle de transações.','Slides Unidade II › Grupos de comandos');
N('db-sql','Qual comando remove uma tabela inteira e sua estrutura?','DROP TABLE',[['DELETE','DELETE remove linhas, não a estrutura.'],['UPDATE','Altera dados.'],['SELECT','Consulta.']],'DROP é DDL e remove o objeto.','Slides Unidade II › DDL');
N('db-sql','O que faz DELETE FROM Clientes; (sem WHERE)?','Remove todas as linhas da tabela',[['Remove só a primeira linha','Sem WHERE afeta todas.'],['Remove a tabela','Isso é DROP.'],['Não faz nada','Executa em todas as linhas.']],'DELETE/UPDATE sem WHERE afeta todas as linhas.','Slides Unidade II › DML');
N('db-sql','Para desfazer uma transação, usa-se:','ROLLBACK',[['COMMIT','COMMIT confirma.'],['GRANT','Dá permissão.'],['ALTER','Altera estrutura.']],'ROLLBACK desfaz; COMMIT confirma.','Slides Unidade II › DTL');
N('db-cria','Qual restrição impede valores nulos?','NOT NULL',[['UNIQUE','Impede repetição.'],['DEFAULT','Define valor padrão.'],['FOREIGN KEY','Referencia outra tabela.']],'NOT NULL = campo obrigatório.','Slides Unidade II › Restrições');
N('db-cria','O que faz a ação CASCADE na chave estrangeira?','Propaga a alteração/exclusão para os dependentes',[['Impede a operação se houver dependentes','Isso é RESTRICT.'],['Coloca nulo nos dependentes','Isso é SET NULL.'],['Cria um índice','Não é isso.']],'CASCADE propaga a mudança.','Slides Unidade II › Cascata');
N('db-cria','O que faz SET NULL na FK?','Coloca nulo nos registros dependentes',[['Propaga a exclusão','Isso é CASCADE.'],['Impede a exclusão','Isso é RESTRICT.'],['Apaga a tabela','Não.']],'SET NULL zera a referência.','Slides Unidade II › Cascata');
N('db-cria','Qual cláusula elimina linhas duplicadas no resultado?','DISTINCT',[['WHERE','Filtra linhas.'],['GROUP','Não é suficiente.'],['UNION','Combina conjuntos.']],'SELECT DISTINCT remove duplicatas.','Slides Unidade II › SELECT');
N('db-cria','Qual a ordem lógica básica de um SELECT simples?','SELECT → FROM → WHERE',[['WHERE → FROM → SELECT','Ordem invertida.'],['FROM → SELECT → WHERE','A escrita é SELECT primeiro.'],['SELECT → WHERE → FROM','FROM vem antes do WHERE.']],'SELECT colunas FROM tabela WHERE condição.','Slides Unidade II › SELECT');
N('db-cria','Qual operador filtra por intervalo?','BETWEEN',[['IN','IN testa lista de valores.'],['LIKE','LIKE busca padrão em texto.'],['DISTINCT','Remove duplicatas.']],'BETWEEN a AND b.','Slides Unidade II › Filtros');
N('db-cria','Qual função agregada calcula a média?','AVG',[['SUM','Soma.'],['COUNT','Conta.'],['MAX','Maior valor.']],'AVG = média; SUM = soma; MIN/MAX; COUNT.','Slides Unidade II › Agregação');
N('db-cria','Qual operador de conjuntos devolve só as linhas comuns às duas consultas?','INTERSECT',[['UNION','União.'],['EXCEPT','Diferença.'],['JOIN','Junção, não é conjunto.']],'UNION une; INTERSECT é a interseção; EXCEPT é a diferença.','Slides Unidade II › Conjuntos');
N('db-cria','Qual operador faz busca por padrão em texto?','LIKE',[['BETWEEN','Intervalo.'],['IN','Lista.'],['MAX','Agregada.']],'LIKE com % e _ para padrões.','Slides Unidade II › Filtros');
N('db-cria','Qual função agregada conta o número de linhas?','COUNT',[['SUM','Soma valores.'],['AVG','Média.'],['MIN','Menor valor.']],'COUNT conta registros.','Slides Unidade II › Agregação');
N('db-idx','Quantos índices CLUSTERED uma tabela pode ter?','Apenas um',[['Quantos quiser','Define a ordem física, só pode haver um.'],['Dois','Só um.'],['Nenhum','Pode ter um.']],'Clustered define a ordem física dos dados.','Slides Unidade III › Índices');
N('db-idx','O índice NONCLUSTERED:','É uma estrutura separada, permite vários por tabela e não altera a ordem física',[['Define a ordem física','Isso é clustered.'],['Só pode haver um','Vários são permitidos.'],['Não acelera consultas','Acelera leituras.']],'Nonclustered = estrutura separada.','Slides Unidade III › Índices');
N('db-idx','Para que tipo de consulta o clustered é bom?','Intervalos e ordenação',[['Apenas valores únicos','Também ajuda em intervalos.'],['Somente escrita','O foco é leitura ordenada.'],['Nenhuma','Ajuda bastante nesses casos.']],'Dados ordenados fisicamente favorecem intervalos.','Slides Unidade III › Índices');
N('db-idx','Em um índice composto, a ordem das colunas:','Importa',[['Não importa','Importa.'],['Só importa para PK','Importa para o índice.'],['É sempre alfabética','Não.']],'A ordem define como o índice é usado.','Slides Unidade III › Índices');
N('db-idx','O que o plano de execução mostra?','Varreduras × buscas direcionadas e o custo de cada operação',[['Quem criou o banco','Não.'],['O código-fonte do SGBD','Não.'],['Backups feitos','Não.']],'Ajuda a ver como o SGBD executa a consulta.','Slides Unidade III › Plano de execução');
N('db-idx','Qual é um gargalo comum de desempenho?','Função aplicada em coluna, conversão implícita ou junção sem índice',[['Usar índices bem planejados','Isso ajuda.'],['Atualizar estatísticas','Estatísticas desatualizadas é que são problema.'],['Reorganizar índices moderadamente fragmentados','Isso é manutenção, não gargalo.']],'Também: estatísticas desatualizadas.','Slides Unidade III › Otimização');
N('db-idx','Fragmentação MODERADA de índice deve ser tratada com:','Reorganizar (menos invasivo)',[['Reconstruir sempre','Reconstruir é para severa.'],['Excluir a tabela','Não.'],['Ignorar sempre','É recomendado tratar.']],'Moderada: reorganizar. Severa: reconstruir em janela de manutenção.','Slides Unidade III › Fragmentação');
N('db-idx','Qual o custo dos índices nas escritas?','INSERT, UPDATE e DELETE ficam mais custosos',[['Ficam mais rápidos','O índice precisa ser atualizado.'],['Não há custo','Há custo.'],['Só afetam o SELECT','Também afetam escritas.']],'Índices aceleram leituras mas custam nas escritas.','Slides Unidade III › Índices');
N('db-idx','Quais indicadores monitorar na performance?','Tempo de execução, CPU, leitura/escrita e esperas (waits)',[['Somente o tamanho do disco','Há mais indicadores.'],['Apenas o número de tabelas','Não é indicador de performance.'],['O nome dos usuários','Não é.']],'Performance é um processo contínuo.','Slides Unidade III › Monitoramento');
N('db-idx','A PRIMARY KEY, por padrão no SQL Server, cria:','Um índice',[['Uma view','Não.'],['Uma trigger','Não.'],['Nada','Cria índice.']],'PK é única, não nula e cria índice.','Slides Unidade II › Restrições');
N('db-nosql','Qual tipo de NoSQL é indicado para cache e sessões com acesso rápido por chave?','Chave-valor',[['Grafos','Grafos servem para conexões.'],['Colunas','Colunas para escrita intensiva.'],['Documentos','Documentos para dados flexíveis.']],'Ex.: Redis, DynamoDB. Limite: só consulta pela chave.','Slides Unidade IV › NoSQL');
N('db-nosql','O MongoDB é exemplo de banco:','De documentos',[['Chave-valor','Redis é chave-valor.'],['Grafos','Neo4j é grafos.'],['Colunas','Cassandra é colunas.']],'Documentos: MongoDB.','Slides Unidade IV › NoSQL');
N('db-nosql','Cassandra e HBase são bancos de:','Colunas',[['Documentos','MongoDB.'],['Grafos','Neo4j.'],['Chave-valor','Redis.']],'Bons para escrita intensiva e big data.','Slides Unidade IV › NoSQL');
N('db-nosql','O Neo4j é exemplo de banco de:','Grafos',[['Colunas','Cassandra.'],['Documentos','MongoDB.'],['Chave-valor','Redis.']],'Grafos: Neo4j.','Slides Unidade IV › NoSQL');
N('db-nosql','Qual é o limite do banco chave-valor?','Só consulta pela chave',[['Não aceita cache','Aceita.'],['Não é rápido','É rápido.'],['Só funciona com grafos','Não.']],'Consultas complexas não são o ponto forte.','Slides Unidade IV › NoSQL');
N('db-nosql','Qual é o risco do banco de documentos?','Desnormalização excessiva gera duplicação',[['Não aceita dados flexíveis','Aceita.'],['Só consulta por chave','Isso é chave-valor.'],['Exige esquema rígido','É flexível.']],'Desnormalizar demais duplica dados.','Slides Unidade IV › NoSQL');
N('db-nosql','No banco de colunas, a modelagem é guiada por:','As consultas',[['As entidades fortes','Não é isso.'],['A normalização','Não é isso.'],['Os índices clustered','Não é isso.']],'Modelagem guiada pelas consultas.','Slides Unidade IV › NoSQL');
N('db-nosql','Por que o NoSQL surgiu?','Pelas limitações do relacional em escala e flexibilidade',[['Porque o SQL foi proibido','Não.'],['Porque tabelas deixaram de existir','Não.'],['Porque o hardware ficou lento','Não.']],'Características: esquema flexível e distribuição nativa.','Slides Unidade IV › NoSQL');
N('db-nosql','Qual característica é típica do NoSQL?','Esquema flexível e distribuição nativa',[['Esquema rígido e centralizado','É o contrário.'],['Só funciona com SQL','Não.'],['Somente tabelas normalizadas','Não.']],'Flexibilidade e escalabilidade.','Slides Unidade IV › NoSQL');
