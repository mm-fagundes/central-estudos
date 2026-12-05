/* Tópicos: Programação Estruturada em C */
TOPICS=TOPICS.concat([
{id:"c-base",s:"c",u:"Unidade I",t:"Estrutura do programa, tipos e entrada/saída",h:`
<pre>#include &lt;stdio.h&gt;   // biblioteca de entrada/saída (arquivo .h = cabeçalho)

int main() {          // execução começa aqui
    printf("Hello, World!\\n");   // \\n pula linha
    return 0;         // terminou corretamente
}</pre>
<ul>
<li><code>#include</code> é uma diretiva do pré-processador que insere um arquivo <b>.h</b>.</li>
<li>Blocos usam <code>{ }</code>. Comentários: <code>//</code> (uma linha) e <code>/* ... */</code> (várias). A maioria dos comandos termina com <code>;</code></li>
<li>C é <b>case sensitive</b>: <code>Aluno</code>, <code>aluno</code> e <code>ALUNO</code> são variáveis diferentes. Variáveis são declaradas antes de usar.</li>
</ul>
<table><tr><th>Tipo</th><th>Tamanho</th><th>scanf</th><th>printf</th></tr>
<tr><td><code>char</code></td><td>1 byte</td><td><code>%c</code></td><td><code>%c</code></td></tr>
<tr><td><code>int</code></td><td>4 bytes</td><td><code>%d</code></td><td><code>%d</code></td></tr>
<tr><td><code>float</code></td><td>4 bytes</td><td><code>%f</code></td><td><code>%f</code></td></tr>
<tr><td><code>double</code></td><td>8 bytes</td><td><code>%lf</code></td><td><code>%f</code></td></tr>
<tr><td>string (vetor de char)</td><td>-</td><td><code>%s</code></td><td><code>%s</code></td></tr></table>
<div class="tip"><b>scanf:</b> use <code>&amp;</code> antes da variável, <b>exceto em strings</b> (o nome do vetor já é o endereço). <code>%s</code> não lê espaços; para ler espaços use <code>scanf("%[^\\n]", nome)</code>. O separador decimal é o <b>ponto</b>.</div>`},
{id:"c-ident",s:"c",u:"Unidade I",t:"Identificadores, operadores e escopo",h:`
<ul>
<li><b>Identificadores:</b> começam com letra ou <code>_</code>; depois podem ter letras, números e <code>_</code>. Sem espaços, sem caracteres especiais e sem palavras reservadas.
<br>Válidos: <code>contador</code>, <code>_media</code>, <code>nomeCliente</code>, <code>teste123</code>. Inválidos: <code>1numero</code>, <code>valor$</code>, <code>nome cliente</code>.</li>
<li><b>Aritméticos:</b> <code>+ - * / %</code>. O <code>%</code> é o <b>resto</b> da divisão (10 % 3 = 1). Divisão de inteiros descarta a parte decimal.</li>
<li><b>Atribuição combinada:</b> <code>+=</code>, <code>-=</code>, <code>*=</code> (x += y é x = x + y).</li>
<li><b>Relacionais:</b> <code>== != &gt; &lt; &gt;= &lt;=</code> (resultam em 1 ou 0). <b>Lógicos:</b> <code>&amp;&amp;</code> (E), <code>||</code> (OU), <code>!</code> (NÃO).</li>
<li><b>Incremento:</b> <code>x++</code> usa o valor e depois soma 1; <code>++x</code> soma 1 e depois usa.</li>
<li><b>Escopo:</b> variável <b>global</b> (fora das funções, vive o programa todo) e <b>local</b> (dentro de <code>{ }</code>, vive só no bloco, usa a pilha).</li>
</ul>
<div class="tip"><b>Cuidado:</b> <code>=</code> atribui, <code>==</code> compara.</div>`},
{id:"c-cond",s:"c",u:"Unidade II",t:"Estrutura condicional: if e switch",h:`
<ul>
<li><code>if</code> executa um bloco se a condição for verdadeira (1). <code>else</code> é o caminho alternativo. <code>else if</code> encadeia várias condições.</li>
<li>A condição pode combinar comparações e operadores lógicos (<code>idade &gt;= 18 &amp;&amp; idade &lt; 60</code>).</li>
<li><code>switch</code> é a seleção múltipla, alternativa a vários <code>else if</code>. Compara o valor com cada <code>case</code>; use <code>break</code> para não "cair" no case seguinte e <code>default</code> para o caso inválido.</li>
</ul>
<pre>int idade = 18;
if (idade &gt;= 18) printf("Pode votar.");</pre>`},
{id:"c-lacos",s:"c",u:"Unidade II",t:"Estruturas de repetição",h:`
<table><tr><th>Laço</th><th>Quando usar</th></tr>
<tr><td><code>while</code></td><td>Testa a condição <b>antes</b>. Se for falsa de início, não executa nenhuma vez.</td></tr>
<tr><td><code>do-while</code></td><td>Executa o bloco <b>primeiro</b> e testa depois: roda <b>pelo menos 1 vez</b> (ex.: menu).</td></tr>
<tr><td><code>for</code></td><td>Quando você sabe quantas vezes repetir: <code>for (inicialização; condição; atualização)</code>.</td></tr></table>
<ul>
<li><b>Repetição determinada:</b> controlada por contador. <b>Indeterminada:</b> controlada por <b>sentinela</b> (ex.: parar ao digitar -1).</li>
<li><b>Atualize a variável de controle</b> para evitar loop infinito.</li>
<li><b>Laços aninhados</b> (um dentro do outro): tabuada, triângulo de asteriscos, matrizes.</li>
</ul>
<pre>int soma = 0;
for (int i = 1; i &lt;= 4; i++) {
    soma += i;      // 1+2+3+4
}
printf("%d", soma); // 10</pre>`},
{id:"c-vet",s:"c",u:"Unidade III",t:"Vetores e matrizes",h:`
<ul>
<li><b>Vetor</b> guarda vários valores do <b>mesmo tipo</b> em posições consecutivas: <code>tipo nome[tamanho];</code></li>
<li>O <b>índice começa em 0</b> e vai até <code>tamanho - 1</code>. Em <code>int v[5]</code> o último é <code>v[4]</code>.</li>
<li>C <b>não verifica limites</b>: acessar fora do vetor não dá erro automático (e é perigoso).</li>
<li>Inicialização: <code>int idades[3] = {10, 20, 30};</code>. Para preencher/imprimir, use <code>for</code>.</li>
<li><b>Matriz</b> = vetor de duas dimensões: <code>tipo m[linhas][colunas];</code>. Primeiro índice = <b>linha</b>, segundo = <b>coluna</b>. <code>int m[2][3]</code> tem 2 linhas, 3 colunas e <b>6 elementos</b>.</li>
<li>Para percorrer matriz, use um <code>for</code> dentro de outro (o externo percorre as linhas).</li>
</ul>`},
{id:"c-func",s:"c",u:"Unidade IV",t:"Funções, parâmetros e escopo",h:`
<ul>
<li><b>Função</b> = bloco que executa uma tarefa e pode ser reutilizado. Partes: tipo de retorno, nome, parâmetros, corpo e <code>return</code>. <code>void</code> = procedimento (não retorna valor).</li>
<li><b>Protótipo</b> (<code>int soma(int a, int b);</code>) antes do <code>main</code> avisa o compilador que a função existe (a definição pode vir depois).</li>
<li><code>main</code> retorna <code>int</code>: 0 = terminou como esperado, outro valor = erro.</li>
<li><b>Passagem por valor (padrão):</b> a função recebe uma <b>cópia</b>; alterar o parâmetro <b>não muda</b> a variável original.</li>
<li><b>Passagem por referência:</b> passa o endereço (<code>&amp;x</code>) e o parâmetro é ponteiro (<code>int *p</code>). Com <code>*p</code> a função altera o original.</li>
<li><b>Local × global:</b> local evita conflito de nomes e efeitos colaterais; global é acessível em todo o programa, mas difícil de rastrear. Uma variável local com o mesmo nome <b>oculta</b> a global.</li>
</ul>
<pre>void dobrar(int x) { x = x * 2; }   // altera só a cópia
int main() {
    int num = 10;
    dobrar(num);
    printf("%d", num);   // continua 10
}</pre>`},
{id:"c-ptr",s:"c",u:"Unidade IV",t:"Ponteiros e arquivos",h:`
<ul>
<li><b>Ponteiro</b> é uma variável que guarda o <b>endereço de memória</b> de outra: <code>int *p = &amp;x;</code></li>
<li><code>&amp;</code> = endereço de uma variável. <code>*</code> = acessa o valor apontado.</li>
<li>Usos: acesso direto à memória, alocação dinâmica, passagem por referência, vetores, strings e structs.</li>
<li><b>Arquivos</b> guardam dados de forma permanente (mesmo após o programa encerrar).</li>
</ul>
<table><tr><th>Função</th><th>O que faz</th></tr>
<tr><td><code>fopen</code></td><td>Abre/cria. Com <code>"w"</code> cria ou <b>sobrescreve</b>.</td></tr>
<tr><td><code>fclose</code></td><td>Fecha o arquivo (sempre feche).</td></tr>
<tr><td><code>fprintf</code> / <code>fscanf</code></td><td>Escreve / lê dados formatados no arquivo (não na tela).</td></tr>
<tr><td><code>fgetc</code> / <code>fputc</code></td><td>Lê / escreve um caractere.</td></tr>
<tr><td><code>fgets</code> / <code>fputs</code></td><td>Lê / escreve uma string.</td></tr>
<tr><td><code>feof</code></td><td>Verifica se chegou ao fim do arquivo.</td></tr></table>`}
]);
