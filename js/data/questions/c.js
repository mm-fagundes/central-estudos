/* Perguntas: Programação Estruturada em C */
QUIZ=QUIZ.concat([
{s:"c",q:"Qual especificador deve ser usado no scanf para ler uma variável do tipo double?",
 ok:"%lf",
 bad:[["%f","No scanf, %f é para <b>float</b>. Para double precisa de %lf."],
      ["%d","%d é para int."],
      ["%c","%c é para um único caractere (char)."]],
 why:"No scanf é obrigatório diferenciar: %f para float e %lf para double. No printf, %f serve para os dois.",
 read:["c-base"],ref:"Slides Unidade I › Tipos reais: leitura e impressão"},
{s:"c",q:"Qual é um identificador VÁLIDO em C?",
 ok:"_media",
 bad:[["1numero","Identificador não pode começar com número."],
      ["valor$","O caractere especial $ não é permitido."],
      ["nome cliente","Identificadores não podem ter espaços."]],
 why:"Deve começar com letra ou sublinhado e só pode ter letras, números e sublinhado.",
 read:["c-ident"],ref:"Slides Unidade I › Identificadores e Variáveis"},
{s:"c",q:"Qual é o resultado de 17 % 5 em C?",
 ok:"2",
 bad:[["3","3 é o quociente inteiro (17 / 5). O % devolve o <b>resto</b>."],
      ["3.4","Divisão com decimal seria 17 / 5.0; o % trabalha só com inteiros e dá o resto."],
      ["12","Seria a subtração 17 - 5."]],
 why:"17 dividido por 5 dá 3 e sobra 2. O operador % retorna o resto da divisão inteira.",
 read:["c-ident"],ref:"Slides Unidade I › Operadores aritméticos (módulo %)"},
{s:"c",q:"Considere: int x = 5; int y = x++;\nQuais os valores de x e y depois disso?",
 ok:"y = 5 e x = 6",
 bad:[["y = 6 e x = 6","Isso seria com ++x (incrementa antes de usar)."],
      ["y = 5 e x = 5","x++ incrementa x depois de usar o valor; então x vira 6."],
      ["y = 6 e x = 5","x também é incrementado, e y recebe o valor <b>antes</b> do incremento."]],
 why:"x++ (pós-incremento) usa o valor atual e depois soma 1: y recebe 5 e x passa a valer 6.",
 read:["c-ident"],ref:"Slides Unidade I › Operadores de incremento/decremento"},
{s:"c",q:"Qual laço garante que o bloco execute PELO MENOS UMA VEZ, mesmo com a condição falsa?",
 ok:"do-while",
 bad:[["while","O while testa antes; se for falso de início, não executa."],
      ["for","O for também testa a condição antes de cada repetição."],
      ["switch","switch não é laço, é seleção múltipla."]],
 why:"No do-while o bloco roda primeiro e a condição é verificada depois.",
 read:["c-lacos"],ref:"Slides Unidade II › Estruturas de Repetição: do-while"},
{s:"c",q:"O que imprime este trecho?\n\nint soma = 0;\nfor (int i = 1; i <= 4; i++) { soma += i; }\nprintf(\"%d\", soma);",
 ok:"10",
 bad:[["4","4 é o último valor de i, mas soma acumula todos."],
      ["6","Seria 1+2+3; o laço vai até i = 4 (<=)."],
      ["24","Seria o produto 1×2×3×4; aqui é soma."]],
 why:"soma acumula 1+2+3+4 = 10.",
 read:["c-lacos"],ref:"Slides Unidade II › Estruturas de Repetição: for"},
{s:"c",q:"Em int v[5], qual é o índice do ÚLTIMO elemento?",
 ok:"4",
 bad:[["5","Seria fora do vetor. O índice vai de 0 a tamanho − 1."],
      ["6","Fora dos limites; C não avisa, mas é erro."],
      ["0","0 é o primeiro elemento."]],
 why:"O índice começa em 0, então um vetor de 5 posições vai de v[0] a v[4].",
 read:["c-vet"],ref:"Slides Unidade III › Vetores em C"},
{s:"c",q:"Quantos elementos tem a matriz int m[2][3]?",
 ok:"6",
 bad:[["5","Não se soma; multiplica-se linhas × colunas."],
      ["8","Não é 2³; é 2 × 3."],
      ["2","2 é apenas o número de linhas."]],
 why:"2 linhas × 3 colunas = 6 elementos.",
 read:["c-vet"],ref:"Slides Unidade III › Matriz em C"},
{s:"c",q:"Qual conjunto de leituras está CORRETO para ler um inteiro (idade) e uma string (nome)?",
 ok:"scanf(\"%d\", &idade);  scanf(\"%s\", nome);",
 bad:[["scanf(\"%d\", idade);  scanf(\"%s\", nome);","Faltou o <b>&</b> antes de idade (int precisa do endereço)."],
      ["scanf(\"%d\", idade);  scanf(\"%s\", &nome);","O & está trocado: int precisa de &, string não."],
      ["scanf(\"%f\", &idade);  scanf(\"%s\", nome);","%f é para float, não para int."]],
 why:"Use & antes das variáveis, exceto em strings (o nome do vetor já representa o endereço).",
 read:["c-base"],ref:"Slides Unidade I › Lendo uma string / Analise as afirmações sobre printf() e scanf()"},
{s:"c",q:"Qual será o valor impresso?\n\nvoid dobrar(int x) { x = x * 2; }\nint main() {\n  int num = 10;\n  dobrar(num);\n  printf(\"%d\", num);\n}",
 ok:"10, pois a função altera apenas uma cópia (passagem por valor).",
 bad:[["20","Só seria 20 se a função recebesse um ponteiro (passagem por referência)."],
      ["0","Nada zera num; ele mantém o valor original."],
      ["Erro de compilação","O código está correto; apenas não altera o original."]],
 why:"Em C a passagem é por valor: x é uma cópia de num, e alterar x não muda num.",
 read:["c-func"],ref:"Slides Unidade IV › Funções em C: Passagem de Parâmetros"},
{s:"c",q:"No contexto de ponteiros, o que faz o operador & (antes de uma variável)?",
 ok:"Retorna o endereço de memória da variável.",
 bad:[["Acessa o valor apontado por um ponteiro.","Isso é o operador * (desreferência)."],
      ["Soma dois endereços de memória.","Não é uma operação de & nesse contexto."],
      ["Lê um caractere do teclado.","Leitura é com scanf/getchar."]],
 why:"& = endereço de; * = valor apontado.",
 read:["c-ptr"],ref:"Slides Unidade IV › Ponteiros em C"},
{s:"c",q:"O que faz fopen(\"dados.txt\", \"w\")?",
 ok:"Cria o arquivo ou sobrescreve se já existir, para escrita.",
 bad:[["Abre o arquivo somente para leitura.","Leitura é o modo \"r\"."],
      ["Acrescenta dados ao final sem apagar nada.","Esse é o modo \"a\" (append)."],
      ["Fecha o arquivo.","Quem fecha é fclose."]],
 why:"O modo \"w\" cria o arquivo ou o substitui, e o programa escreve nele com fprintf. Lembre sempre de fechar com fclose.",
 read:["c-ptr"],ref:"Slides Unidade IV › Arquivos em C"},
{s:"c",q:"Em C, as variáveis Aluno, aluno e ALUNO são:",
 ok:"Três variáveis diferentes (C é case sensitive).",
 bad:[["A mesma variável.","C diferencia maiúsculas e minúsculas."],
      ["Um erro de compilação.","Não é erro; são identificadores distintos."],
      ["Só a primeira é válida.","Todas são válidas e distintas."]],
 why:"C é sensível a maiúsculas e minúsculas (case sensitive).",
 read:["c-base"],ref:"Slides Unidade I › Estrutura de um Programa em C"},
{s:"c",q:"Qual é a função do break dentro de cada case de um switch?",
 ok:"Interrompe o switch, evitando que a execução continue nos cases seguintes.",
 bad:[["Reinicia o programa desde o início.","break só sai da estrutura onde está."],
      ["Fecha o arquivo que estiver aberto.","Quem fecha arquivo é fclose."],
      ["Define o caso padrão quando nenhum case combina.","Isso é o default."]],
 why:"Sem break, o fluxo \"cai\" nos cases seguintes e executa blocos que não deveriam rodar.",
 read:["c-cond"],ref:"Slides Unidade II › Estrutura Switch-case"},
{s:"c",q:"Com idade = 20, qual o resultado da condição (idade >= 18 && idade < 60)?",
 ok:"Verdadeira (1), pois as duas condições são verdadeiras.",
 bad:[["Falsa (0).","20 é maior ou igual a 18 e menor que 60; as duas são verdadeiras."],
      ["Erro de compilação.","A expressão é válida em C."],
      ["Depende de o usuário digitar de novo.","A expressão é avaliada com o valor atual de idade."]],
 why:"O operador && só retorna 1 quando as duas condições são verdadeiras. Aqui idade está dentro do intervalo.",
 read:["c-cond"],ref:"Slides Unidade II › Estrutura if – else"},
{s:"c",q:"Qual estrutura executa um bloco ALTERNATIVO quando a condição do if é falsa?",
 ok:"else",
 bad:[["while","while é laço de repetição, não bloco alternativo."],
      ["break","break interrompe switch ou laços."],
      ["default","default pertence ao switch, não ao if."]],
 why:"O if executa o bloco quando a condição é verdadeira e o else é o caminho para quando é falsa.",
 read:["c-cond"],ref:"Slides Unidade II › Estrutura Condicional em C"},
{s:"c",q:"Para que uma função altere o valor ORIGINAL de uma variável, o que se deve passar a ela?",
 ok:"O endereço da variável (&x), recebido como ponteiro (int *p).",
 bad:[["Uma cópia do valor.","Isso é passagem por valor: a função altera só a cópia."],
      ["O nome da variável entre aspas.","Aspas criam uma string, não referenciam a variável."],
      ["Nada: funções sempre alteram o original.","Em C o padrão é passagem por valor."]],
 why:"Passando o endereço, a função usa *p para acessar e modificar a variável original.",
 read:["c-func"],ref:"Slides Unidade IV › Passagem por referência"}
]);
N('c-base','Qual biblioteca é incluída para usar printf e scanf?','#include &lt;stdio.h&gt;',[['#include &lt;math.h&gt;','math.h traz funções matemáticas.'],['#include &lt;string.h&gt;','string.h traz funções de texto.'],['#include &lt;stdlib.h&gt;','stdlib.h traz alocação e outras utilidades.']],'stdio.h é a biblioteca de entrada e saída.','Slides Unidade I › Estrutura de um programa');
N('c-base','O que significa return 0; no final do main?','O programa terminou corretamente',[['O programa deu erro','Valores diferentes de 0 indicam erro.'],['O programa vai reiniciar','return não reinicia.'],['Nada, é obrigatório ignorar','Tem significado: término correto.']],'main retorna int: 0 = terminou como esperado.','Slides Unidade I › Estrutura de um programa');
N('c-base','Qual símbolo inicia um comentário de uma linha em C?','//',[['#','# inicia diretivas do pré-processador.'],['--','Isso é SQL.'],['/* sozinho','/* abre comentário de várias linhas e precisa de */.']],'// = uma linha; /* ... */ = várias linhas.','Slides Unidade I › Comentários');
N('c-base','Qual é o tamanho de um int e de um double nos slides?','4 bytes e 8 bytes',[['2 bytes e 4 bytes','Os slides indicam 4 e 8.'],['1 byte e 8 bytes','1 byte é o char.'],['8 bytes e 4 bytes','Está invertido.']],'char 1 byte; int 4; float 4; double 8.','Slides Unidade I › Tipos de dados');
N('c-base','Qual especificador lê uma variável float com scanf?','%f',[['%lf','%lf é para double no scanf.'],['%d','%d é para int.'],['%c','%c é para char.']],'float usa %f; double usa %lf no scanf.','Slides Unidade I › Entrada e saída');
N('c-base','Para ler um nome COM espaços, qual é a forma indicada?','scanf("%[^\\n]", nome);',[['scanf("%s", nome);','%s para no primeiro espaço.'],['scanf("%d", nome);','%d é para inteiros.'],['scanf("%c", &amp;nome);','%c lê só um caractere.']],'%[^\\n] lê tudo até o fim da linha, incluindo espaços.','Slides Unidade I › Leitura de strings');
N('c-base','Ao usar scanf com uma string (vetor de char), o que se faz com o &amp;?','Não se usa o &amp;, pois o nome do vetor já é o endereço',[['Sempre se usa o &amp;','Em strings o nome já é o endereço.'],['Usa-se * no lugar','Não se usa * aqui.'],['Usa-se $ antes do nome','$ não é operador em C.']],'No scanf use &amp; antes da variável, exceto em strings.','Slides Unidade I › scanf');
N('c-base','Qual é o separador decimal em C?','O ponto (.)',[['A vírgula (,)','Vírgula não é separador decimal em C.'],['O ponto e vírgula (;)','; termina comandos.'],['O espaço','Não é separador decimal.']],'Em C escreve-se 3.14, não 3,14.','Slides Unidade I › Tipos de dados');
N('c-base','Qual é a função do #include?','Inserir um arquivo de cabeçalho (.h) via pré-processador',[['Declarar uma variável','Variáveis são declaradas com tipo.'],['Encerrar o programa','Isso seria return.'],['Criar um laço','Laços são for, while e do-while.']],'#include é diretiva do pré-processador.','Slides Unidade I › Estrutura de um programa');
N('c-base','Qual especificador de printf imprime um char?','%c',[['%d','%d imprime inteiro.'],['%s','%s imprime string.'],['%f','%f imprime real.']],'char usa %c.','Slides Unidade I › Entrada e saída');
N('c-ident','Qual identificador é INVÁLIDO?','1numero',[['_media','Pode começar com _.'],['nomeCliente','É válido.'],['teste123','Números são permitidos após a primeira letra.']],'Identificadores começam com letra ou _ e não podem começar com número.','Slides Unidade I › Identificadores');
N('c-ident','Por que "nome cliente" é inválido como identificador?','Contém espaço',[['É muito curto','Tamanho não é o problema.'],['Usa letras minúsculas','Minúsculas são permitidas.'],['É palavra reservada','Não é palavra reservada.']],'Identificadores não aceitam espaços nem caracteres especiais.','Slides Unidade I › Identificadores');
N('c-ident','Qual é o resultado de 10 % 3 em C?','1',[['3','3 é o quociente.'],['0','O resto não é zero.'],['3.33','% opera com inteiros e dá o resto.']],'% é o resto da divisão: 10 = 3×3 + 1.','Slides Unidade I › Operadores');
N('c-ident','Qual é o resultado de 7 / 2 quando ambos são int?','3',[['3.5','Divisão de inteiros descarta a parte decimal.'],['4','Não arredonda para cima.'],['1','1 seria o resto (7 % 2).']],'Divisão de inteiros descarta a parte decimal.','Slides Unidade I › Operadores');
N('c-ident','Se x = 10, qual o valor de x depois de x += 5;?','15',[['5','+= soma ao valor atual.'],['10','O valor muda.'],['50','Isso seria *=.']],'x += 5 equivale a x = x + 5.','Slides Unidade I › Atribuição combinada');
N('c-ident','Qual operador compara igualdade em C?','==',[['=','= é atribuição.'],['!=','!= é diferente.'],['=>','Não existe como comparação.']],'= atribui, == compara.','Slides Unidade I › Operadores relacionais');
N('c-ident','Qual operador lógico representa o E?','&amp;&amp;',[['||','|| é o OU.'],['!','! é o NÃO.'],['&amp;','&amp; sozinho é operador de bits/endereço.']],'&amp;&amp; = E; || = OU; ! = NÃO.','Slides Unidade I › Operadores lógicos');
N('c-ident','Dado int a = 3; int b = ++a;, quais os valores de a e b?','a = 4 e b = 4',[['a = 3 e b = 4','++a soma antes de usar, então a também muda.'],['a = 4 e b = 3','Isso seria a++.'],['a = 3 e b = 3','a foi incrementado.']],'++x soma 1 e depois usa; x++ usa e depois soma.','Slides Unidade I › Incremento');
N('c-ident','Uma variável GLOBAL é aquela que:','É declarada fora das funções e vive durante todo o programa',[['É declarada dentro de { } e vive só no bloco','Isso é variável local.'],['Só existe dentro do main','Não é a definição de global.'],['É apagada após cada função','Essa é a ideia da local.']],'Global: fora das funções. Local: dentro de { }, usa a pilha.','Slides Unidade I › Escopo');
N('c-ident','Qual é o resultado de uma comparação verdadeira em C?','1',[['0','0 representa falso.'],['-1','Não é o valor retornado.'],['true como texto','C usa 1 e 0.']],'Relacionais resultam em 1 (verdadeiro) ou 0 (falso).','Slides Unidade I › Operadores relacionais');
N('c-cond','Qual estrutura permite várias condições encadeadas?','else if',[['do-while','É um laço, não condicional.'],['break','Interrompe o case ou o laço.'],['return','Retorna de uma função.']],'else if encadeia várias condições.','Slides Unidade II › if / else');
N('c-cond','O que o default faz em um switch?','Trata o caso em que nenhum case corresponde',[['Executa sempre antes de tudo','Só roda se nenhum case bater.'],['Encerra o programa','Não encerra o programa.'],['Repete o switch','Não repete.']],'default é o caso inválido/padrão.','Slides Unidade II › switch');
N('c-cond','O que ocorre se esquecer o break em um case?','A execução "cai" no case seguinte',[['O programa dá erro de sintaxe','Não é erro de sintaxe.'],['O switch é cancelado','Ele segue executando.'],['O default é ignorado para sempre','Continua o fluxo normal para os próximos cases.']],'Sem break, o fluxo continua nos cases seguintes.','Slides Unidade II › switch');
N('c-cond','Qual é a diferença entre if (x = 5) e if (x == 5)?','O primeiro atribui 5 a x; o segundo compara x com 5',[['São idênticos','= atribui e == compara.'],['O primeiro compara e o segundo atribui','Está invertido.'],['O segundo é um erro de sintaxe','É válido e é o correto para comparar.']],'Confundir = com == é erro clássico.','Slides Unidade I › Operadores');
N('c-cond','Quando o switch é mais indicado?','Quando há seleção múltipla com vários valores possíveis (ex.: opções de menu)',[['Para repetir um bloco','Isso são laços.'],['Para declarar variáveis','Não é a função.'],['Para ler arquivos','Não tem relação.']],'switch é alternativa a vários else if.','Slides Unidade II › switch');
N('c-cond','Um if executa seu bloco quando a condição é:','Verdadeira (diferente de 0)',[['Igual a 0','0 é falso.'],['Sempre','Depende da condição.'],['Uma string vazia','C não trata assim.']],'Verdadeiro = 1 (ou qualquer valor diferente de 0).','Slides Unidade II › Condicionais');
N('c-cond','O que imprime?\n\nint n = 7;\nif (n % 2 == 0) printf("par"); else printf("impar");','impar',[['par','7 % 2 = 1, então não é par.'],['parimpar','Só um dos ramos executa.'],['Nada','O else imprime impar.']],'7 % 2 = 1, a condição é falsa e o else executa.','Slides Unidade II › if / else');
N('c-lacos','Qual laço testa a condição ANTES de executar o bloco?','while',[['do-while','do-while executa antes e testa depois.'],['switch','Não é laço.'],['goto','Não é laço padrão nos slides.']],'while pode não executar nenhuma vez.','Slides Unidade II › while');
N('c-lacos','Quando o for é mais indicado?','Quando se sabe quantas vezes repetir',[['Quando o número é desconhecido e depende de uma sentinela','Isso favorece while/do-while.'],['Para decisões','Isso é if/switch.'],['Para declarar funções','Não é o uso do for.']],'for (inicialização; condição; atualização) é ideal para contagens conhecidas.','Slides Unidade II › for');
N('c-lacos','O que é repetição indeterminada?','Controlada por uma sentinela, como parar ao digitar -1',[['Controlada por um contador fixo','Isso é determinada.'],['Que nunca termina','Não é a definição.'],['Que executa uma só vez','Não é a definição.']],'Determinada = contador; indeterminada = sentinela.','Slides Unidade II › Repetição');
N('c-lacos','Qual o risco de esquecer de atualizar a variável de controle?','Loop infinito',[['Erro de compilação','O compilador não acusa isso.'],['O programa roda mais rápido','Ele travaria no laço.'],['A variável é apagada','Não é o efeito.']],'Sem atualização a condição nunca fica falsa.','Slides Unidade II › Repetição');
N('c-lacos','Quantas linhas imprime?\n\nfor (int i = 0; i &lt; 3; i++) printf("*\\n");','3',[['2','i vale 0, 1 e 2: três vezes.'],['4','A condição i &lt; 3 impede a quarta.'],['0','O laço executa.']],'i = 0, 1, 2 → 3 repetições.','Slides Unidade II › for');
N('c-lacos','O que imprime?\n\nint i = 5;\nwhile (i &lt; 5) { printf("A"); i++; }','Nada',[['A','A condição já é falsa no início.'],['AAAAA','Não executa nenhuma vez.'],['Loop infinito','A condição é falsa logo de cara.']],'while testa antes; falsa de início = não executa.','Slides Unidade II › while');
N('c-lacos','Laços aninhados são úteis para:','Tabuadas, triângulos de asteriscos e matrizes',[['Declarar constantes','Não é o uso.'],['Comentar código','Não é o uso.'],['Abrir arquivos','Não é o uso.']],'Um laço dentro de outro percorre linhas e colunas.','Slides Unidade II › Laços aninhados');
N('c-lacos','Para um menu que deve aparecer pelo menos uma vez, o ideal é:','do-while',[['while','Pode nunca exibir o menu.'],['switch','Não repete.'],['if','Não repete.']],'do-while executa o bloco e testa depois.','Slides Unidade II › do-while');
N('c-lacos','Qual o valor final de soma?\n\nint soma = 0;\nfor (int i = 1; i &lt;= 3; i++) soma += i * 2;','12',[['6','Cada i é multiplicado por 2: 2+4+6.'],['3','Não é só a contagem.'],['18','Não é 3*6.']],'2 + 4 + 6 = 12.','Slides Unidade II › for');
N('c-vet','Como declarar um vetor de 10 inteiros?','int v[10];',[['int v(10);','Parênteses não declaram vetor.'],['vector v[10];','Não é sintaxe de C.'],['int[10] v;','Sintaxe de outras linguagens.']],'tipo nome[tamanho];','Slides Unidade III › Vetores');
N('c-vet','O que acontece ao acessar v[10] em int v[5]?','O C não avisa; é acesso fora dos limites e perigoso',[['O compilador sempre acusa erro','C não verifica limites automaticamente.'],['Retorna 0 com segurança','Não há garantia.'],['O vetor aumenta sozinho','Vetores têm tamanho fixo.']],'C não verifica limites.','Slides Unidade III › Vetores');
N('c-vet','Com int idades[3] = {10, 20, 30};, qual o valor de idades[1]?','20',[['10','O índice 0 é o 10.'],['30','O índice 2 é o 30.'],['1','1 é o índice.']],'Índices começam em 0.','Slides Unidade III › Vetores');
N('c-vet','Em m[2][3], o primeiro índice representa:','Linhas',[['Colunas','Colunas são o segundo.'],['Elementos totais','Seria 2×3.'],['Tipo de dado','Não é isso.']],'tipo m[linhas][colunas].','Slides Unidade III › Matrizes');
N('c-vet','Para percorrer uma matriz, usa-se:','Um for dentro de outro',[['Um único if','Não percorre.'],['Um switch','Não percorre.'],['Apenas return','Não percorre.']],'O for externo percorre as linhas e o interno, as colunas.','Slides Unidade III › Matrizes');
N('c-vet','Qual o primeiro índice de um vetor em C?','0',[['1','Começa em 0.'],['-1','Não existe.'],['Depende do tipo','Sempre começa em 0.']],'Índices vão de 0 até tamanho - 1.','Slides Unidade III › Vetores');
N('c-vet','O que imprime?\n\nint v[3] = {2, 4, 6};\nprintf("%d", v[0] + v[2]);','8',[['6','Soma v[0] e v[2]: 2+6.'],['10','Não é a soma de todos.'],['12','Não é multiplicação.']],'v[0]=2 e v[2]=6, soma 8.','Slides Unidade III › Vetores');
N('c-vet','Um vetor guarda valores:','Do mesmo tipo, em posições consecutivas',[['De tipos diferentes','Isso seria struct.'],['Somente textos','Pode ser de qualquer tipo, mas todos iguais.'],['Em posições aleatórias','São consecutivas.']],'Vetor = vários valores de um mesmo tipo.','Slides Unidade III › Vetores');
N('c-vet','Em m[3][4], quantos elementos existem?','12',[['7','Não é soma.'],['3','Só linhas.'],['4','Só colunas.']],'3 × 4 = 12.','Slides Unidade III › Matrizes');
N('c-func','O que é o protótipo de uma função?','Declaração antes do main que avisa o compilador que a função existe',[['O corpo da função','Isso é a definição.'],['Uma variável global','Não é variável.'],['Um comentário','Não é comentário.']],'int soma(int a, int b); informa assinatura antes da definição.','Slides Unidade IV › Funções');
N('c-func','Uma função void:','Não retorna valor (procedimento)',[['Retorna sempre int','void não retorna valor.'],['Não pode ter parâmetros','Pode ter parâmetros.'],['Só existe no main','Qualquer função pode ser void.']],'void = procedimento.','Slides Unidade IV › Funções');
N('c-func','Na passagem por valor, a função recebe:','Uma cópia da variável',[['O endereço da variável','Isso é por referência.'],['A variável original','Recebe cópia, a original não muda.'],['Somente o nome','Não é nome.']],'Alterar a cópia não muda o original.','Slides Unidade IV › Passagem de parâmetros');
N('c-func','Qual assinatura recebe um parâmetro por referência?','void dobrar(int *p)',[['void dobrar(int p)','Isso é por valor.'],['int dobrar(void)','Sem parâmetro.'],['void dobrar(&amp;p)','Sintaxe inválida.']],'Por referência: parâmetro ponteiro e chamada com &amp;x.','Slides Unidade IV › Passagem por referência');
N('c-func','O que imprime?\n\nvoid dobrar(int *p) { *p = *p * 2; }\nint main() { int n = 10; dobrar(&amp;n); printf("%d", n); }','20',[['10','Por referência altera o original.'],['5','Não divide.'],['100','Não eleva ao quadrado.']],'*p altera o valor original apontado.','Slides Unidade IV › Passagem por referência');
N('c-func','Uma variável local com o mesmo nome de uma global:','Oculta a global dentro da função',[['Apaga a global','Não apaga.'],['Dá erro de compilação','É permitido.'],['Soma os dois valores','Não soma.']],'No escopo local, o nome local vale.','Slides Unidade IV › Escopo');
N('c-func','Qual é a vantagem das variáveis locais?','Evitam conflito de nomes e efeitos colaterais',[['Ficam acessíveis em todo o programa','Isso é global.'],['Duram até o fim do programa','Duram só no bloco.'],['Não ocupam memória','Usam a pilha.']],'Local evita efeitos colaterais; global é difícil de rastrear.','Slides Unidade IV › Escopo');
N('c-func','O que faz return dentro de uma função?','Devolve o valor ao ponto onde ela foi chamada',[['Reinicia o programa','Não reinicia.'],['Declara variável','Não declara.'],['Abre um arquivo','Não abre.']],'return encerra a função e devolve o resultado.','Slides Unidade IV › Funções');
N('c-func','Para que servem as funções?','Reutilizar um bloco que executa uma tarefa',[['Substituir os comentários','Não é o objetivo.'],['Impedir o uso de variáveis','Não é o objetivo.'],['Compilar mais rápido sempre','Não é o objetivo principal.']],'Função = bloco reutilizável.','Slides Unidade IV › Funções');
N('c-func','Quais são as partes de uma função?','Tipo de retorno, nome, parâmetros, corpo e return',[['Só o nome','Faltam partes.'],['Apenas parâmetros','Faltam partes.'],['Somente o corpo','Faltam partes.']],'Estrutura completa de uma função em C.','Slides Unidade IV › Funções');
N('c-ptr','O que faz o operador * em int *p?','Declara p como ponteiro (e *p acessa o valor apontado)',[['Multiplica p por zero','Aqui não é multiplicação.'],['Pega o endereço de p','Isso é &amp;.'],['Apaga a variável','Não apaga.']],'* acessa o valor apontado.','Slides Unidade IV › Ponteiros');
N('c-ptr','O que armazena um ponteiro?','O endereço de memória de outra variável',[['Um valor inteiro qualquer','Guarda endereço.'],['Um comentário','Não.'],['O nome da variável','Guarda o endereço.']],'int *p = &amp;x; guarda o endereço de x.','Slides Unidade IV › Ponteiros');
N('c-ptr','Qual função fecha um arquivo?','fclose',[['fopen','Abre.'],['feof','Verifica o fim do arquivo.'],['fprintf','Escreve formatado.']],'Sempre feche o arquivo com fclose.','Slides Unidade IV › Arquivos');
N('c-ptr','Para que serve feof?','Verificar se chegou ao fim do arquivo',[['Abrir o arquivo','Isso é fopen.'],['Escrever uma string','Isso é fputs.'],['Fechar','Isso é fclose.']],'feof detecta o fim do arquivo.','Slides Unidade IV › Arquivos');
N('c-ptr','Qual função escreve dados formatados no ARQUIVO (não na tela)?','fprintf',[['printf','printf escreve na tela.'],['fgetc','Lê caractere.'],['scanf','Lê do teclado.']],'fprintf escreve formatado em arquivo; fscanf lê formatado.','Slides Unidade IV › Arquivos');
N('c-ptr','fgets e fputs trabalham com:','Strings',[['Caracteres únicos','Isso é fgetc/fputc.'],['Somente números','Trabalham com texto.'],['Endereços','Não.']],'fgets lê string; fputs escreve string.','Slides Unidade IV › Arquivos');
N('c-ptr','fgetc e fputc trabalham com:','Um caractere por vez',[['Strings inteiras','Isso é fgets/fputs.'],['Matrizes','Não.'],['Funções','Não.']],'fgetc lê um caractere; fputc escreve um caractere.','Slides Unidade IV › Arquivos');
N('c-ptr','Qual é uma vantagem dos arquivos?','Guardam dados de forma permanente, mesmo após o programa encerrar',[['Apagam os dados ao fechar','O objetivo é manter.'],['Só funcionam na memória RAM','São persistentes.'],['Aceleram o processador','Não é a vantagem.']],'Arquivos persistem dados.','Slides Unidade IV › Arquivos');
N('c-ptr','Com int x = 5; int *p = &amp;x; *p = 9; qual o valor de x?','9',[['5','Alterar *p altera x.'],['0','Não.'],['O endereço de x','x guarda um inteiro.']],'*p é o próprio x.','Slides Unidade IV › Ponteiros');
N('c-ptr','Qual é um uso de ponteiros citado nos slides?','Alocação dinâmica e passagem por referência',[['Comentar código','Não.'],['Declarar constantes','Não.'],['Evitar uso de memória','Não.']],'Também vetores, strings e structs.','Slides Unidade IV › Ponteiros');
