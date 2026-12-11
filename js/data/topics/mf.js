/* Tópicos: Matemática Financeira */
TOPICS=TOPICS.concat([
{id:"mf-conceitos",s:"mf",u:"Unidade I",t:"Conceitos básicos, taxa de juros e porcentagem",h:`
<ul>
<li>A Matemática Financeira estuda o <b>comportamento do dinheiro ao longo do tempo</b>. <b>R$ 100 hoje valem mais que R$ 100 no futuro.</b></li>
<li><b>Capital (C, PV, principal):</b> valor inicial da operação. <b>Juros (J):</b> valor acrescido pela taxa. <b>Montante (M, FV, valor futuro):</b> capital + juros → <b>M = C + J</b>.</li>
<li><b>Taxa (i):</b> pode ser <b>percentual</b> (11%) ou <b>unitária</b> (0,11). Passagem: percentual ÷ 100 = unitária. Ex.: 24,5% a.d. = 0,245 a.d.; 0,003 a.b. = 0,3% a.b.</li>
<li><b>Taxa e prazo devem estar na mesma unidade de tempo.</b></li>
<li><b>Exemplo:</b> emprestou R$ 5.000 e recebeu R$ 5.250 em 50 dias → J = 250; i = 250/5.000 = 0,05 (5% em 50 dias).</li>
<li><b>Porcentagem:</b> acrescentar 15% a R$ 35 → 0,15 × 35 = 5,25 → novo preço R$ 40,25.</li>
</ul>
<table><tr><th>Operação com mercadorias</th><th>Fórmula</th><th>Exemplo (PC = R$ 500, lucro 20%)</th></tr>
<tr><td><b>Lucro sobre o custo</b></td><td>PV = PC + 0,20·PC</td><td>PV = R$ 600,00</td></tr>
<tr><td><b>Lucro sobre a venda</b></td><td>PV = PC + 0,20·PV → PV = PC / 0,8</td><td>PV = R$ 625,00</td></tr></table>
<div class="tip">Lucro sobre o <b>preço de venda</b> dá um preço maior que lucro sobre o <b>custo</b>, porque a base de cálculo é o próprio PV.</div>
<p><b>Como resolver exercícios:</b> (1) coletar os dados, (2) interpretar a terminologia, (3) calcular com fórmulas, tábuas financeiras, <b>HP12c</b> ou Excel. A grande dificuldade está na <b>interpretação</b>, o cálculo é complementar.</p>`},
{id:"mf-simples",s:"mf",u:"Unidade I",t:"Juros simples e taxas equivalentes",h:`
<ul>
<li>Os juros de cada período incidem <b>só sobre o capital inicial</b> (juros não rendem juros). Crescimento <b>linear</b> (progressão aritmética). Pouco usado em operações financeiras e comerciais.</li>
<li><b>J = C · i · n</b> e <b>M = C + J = C · (1 + i · n)</b></li>
<li><b>Taxas equivalentes (simples):</b> basta multiplicar ou dividir. 2% a.m. → 2 × 12 = <b>24% a.a.</b>; 8% a.b. → 8/2 = 4% a.m.; 12% a.a. → 12/6 = 2% a.b.</li>
<li><b>Erro comum:</b> usar a taxa em % (2) em vez da unitária (0,02) e taxa e prazo em unidades diferentes. Ex.: 10% a.b. por 2 meses → 5% a.m. × 2 → J = 150 (não 300).</li>
</ul>
<table><tr><th>Exemplo</th><th>Resolução</th></tr>
<tr><td>R$ 3.000 a 2% a.m. por 5 meses</td><td>J = 3.000 · 0,02 · 5 = <b>R$ 300</b>; M = R$ 3.300</td></tr>
<tr><td>Capital para render R$ 6.000 em 4 meses a 6% a.m.</td><td>6.000 = C · 0,06 · 4 → C = <b>R$ 25.000</b></td></tr>
<tr><td>R$ 3.500 por 7 meses a 5,5% a.m.</td><td>M = 3.500 · (1 + 0,055 · 7) = <b>R$ 4.847,50</b></td></tr>
<tr><td>R$ 1.200 a 13% a.t. por 4 meses e 15 dias</td><td>13/90 = 0,1444% a.d.; n = 135 dias → J = <b>R$ 234,00</b></td></tr></table>
<ul>
<li><b>Juro exato:</b> ano civil de <b>365</b> dias (30% a.a. = 0,082191% a.d.). <b>Juro comercial:</b> mês de 30 e ano de <b>360</b> dias (30% a.a. = 0,083333% a.d.).</li>
<li><b>Fluxo de caixa:</b> linha horizontal = tempo; entradas (+) e saídas (−).</li>
<li>Exemplo complementar: dobrar capital a 10% a.b. em juros simples: C = C(1 + 0,10n) → n = 10 bimestres. Taxa de um empréstimo de R$ 10.000 resgatado por R$ 13.000 em 5 meses: 3.000/(10.000 · 5) = <b>6% a.m.</b></li>
</ul>`},
{id:"mf-desc",s:"mf",u:"Unidade I",t:"Descontos simples: racional e bancário",h:`
<table><tr><th></th><th>Desconto racional (“por dentro”)</th><th>Desconto bancário/comercial (“por fora”)</th></tr>
<tr><td><b>Base</b></td><td>Juros simples sobre o <b>valor atual</b></td><td>Taxa de desconto d sobre o <b>valor nominal</b></td></tr>
<tr><td><b>Fórmulas</b></td><td>Dr = N − Vr; <b>N = Vr · (1 + i·n)</b></td><td><b>DF = N · d · n</b>; <b>VF = N · (1 − d·n)</b></td></tr>
<tr><td><b>Uso</b></td><td>Conceito teórico</td><td><b>Amplamente adotado</b> em crédito bancário e comercial de curto prazo</td></tr></table>
<ul>
<li><b>N:</b> valor nominal (de face, de resgate). <b>VL:</b> valor líquido recebido.</li>
<li><b>Racional:</b> título de R$ 3.500, 2 meses antes, 48% a.a. (4% a.m.): Vr = 3.500/1,08 = <b>R$ 3.240,74</b>; Dr = <b>R$ 259,26</b>.</li>
<li><b>Bancário:</b> duplicata de R$ 100, 60 dias, d = 0,2% a.d.: DF = 100 · 0,002 · 60 = <b>R$ 12,00</b>.</li>
</ul>
<p><b>Duplicata com despesas e IOF</b> (complementar): N = R$ 25.000, 2 meses, 2,5% a.m., 1% de administração, IOF 0,0041% a.d. sobre o líquido.</p>
<ul>
<li>Desconto = 25.000 · 0,025 · 2 = 1.250; administração = 250 → líquido = 23.500.</li>
<li>IOF = 23.500 · 0,000041 · 60 = 57,81 → <b>VL = R$ 23.442,19</b>.</li>
<li>Taxa líquida da operação = (25.000/23.442,19)^(1/2) − 1 ≈ <b>3,27% a.m.</b> Como o empréstimo alternativo custa <b>2,8% a.m.</b>, o <b>empréstimo é melhor</b>.</li>
</ul>
<p><b>Borderô</b> (conjunto de títulos descontados juntos, 3% a.m.): duplicatas A R$ 2.500 (25 dias), B R$ 3.500 (57 dias), C R$ 6.500 (72 dias). Total R$ 12.500. <b>Prazo médio ponderado pelos valores</b> = 730.000/12.500 = <b>58,4 dias</b>. Desconto = 12.500 · 0,03/30 · 58,4 = 730 → <b>VL = R$ 11.770,00</b>.</p>`},
{id:"mf-compostos",s:"mf",u:"Unidade I",t:"Juros compostos e taxas equivalentes",h:`
<ul>
<li>Os juros de cada período incidem sobre o <b>saldo do início do período</b>: <b>juros rendem juros</b>. Crescimento <b>exponencial</b> (progressão geométrica). É o regime <b>mais comum no sistema financeiro</b>.</li>
<li><b>M = C · (1 + i)^n</b></li>
<li><b>Exemplos:</b> R$ 6.000, 3 meses, 2% a.m. → M = <b>R$ 6.367,20</b>, J = 367,20. R$ 4.000, 4 meses, 1,5% a.m. → <b>R$ 4.245,45</b>. Capital que rende R$ 3.500 em 1 ano a 2,5% a.m.: C = 3.500/1,025^12 = <b>R$ 2.602,42</b>.</li>
<li>R$ 13.500 a 25% a.a. por 92 dias: M = 13.500 · 1,25^(92/360) = <b>R$ 14.292,22</b> (ano comercial de 360 dias).</li>
<li><b>Prazo:</b> usar logaritmos. R$ 22.000 → R$ 26.596,40 a 2,4% a.m.: n = log(1,2089)/log(1,024) ≈ <b>8 meses</b>.</li>
</ul>
<table><tr><th>Equivalência de taxas (compostos)</th><th>Fórmula</th></tr>
<tr><td>Taxa <b>maior</b> a partir da menor (q períodos)</td><td><b>iq = (1 + i)^q − 1</b></td></tr>
<tr><td>Taxa <b>menor</b> a partir da maior</td><td><b>iq = (1 + i)^(1/q) − 1</b></td></tr></table>
<ul>
<li>2,3% a.m. → a.a.: 1,023^12 − 1 = <b>31,37%</b>. 0,14% a.d. → 23 dias: <b>3,27%</b>. 7,45% a.t. → a.a.: <b>33,29%</b>.</li>
<li>34% a.a. → a.m.: 1,34^(1/12) − 1 = <b>2,47%</b>. 9,5% a.a. → a.d.: <b>0,0252%</b>. 50% a.s. → a.m.: <b>7%</b>.</li>
<li>Em juros <b>compostos</b> não se multiplica a taxa mensal por 12: 0,5% a.m. → trimestre é 1,005³ − 1 ≈ 1,5075%.</li>
</ul>
<p><b>Taxa acumulada e média:</b> <b>I acumulada = (1+i1)(1+i2)...(1+in) − 1</b>; <b>I média = [(1+i1)(1+i2)...(1+in)]^(1/n) − 1</b>.</p>
<p>Exemplo: ago +1%, set 0%, out −0,3%: acumulada = 1,01 · 1 · 0,997 − 1 = <b>0,697 ≈ 0,7%</b>; média ≈ <b>0,23% a.m.</b>; como é positiva, houve <b>inflação</b>.</p>
<p><b>Taxa real:</b> (1 + taxa nominal)/(1 + inflação) − 1. Operação a 10% no período com inflação de 0,7% → 1,10/1,007 − 1 ≈ <b>9,2%</b>.</p>`},
{id:"mf-series",s:"mf",u:"Material complementar",t:"Séries de pagamentos e HP12c",h:`
<ul>
<li><b>Série de pagamentos:</b> mais de um pagamento ou recebimento no fluxo de uma operação.</li>
<li><b>Temporária</b> (finita) × <b>infinita</b>; <b>periódica</b> (intervalos iguais) × não periódica; <b>uniforme/fixa</b> (parcelas iguais) × variável.</li>
<li><b>Postecipada (vencida):</b> pagamentos no <b>final</b> de cada período (1ª parcela em 30 dias). <b>Antecipada:</b> pagamento no <b>momento 0</b> (início). <b>Diferida:</b> primeiro pagamento após um prazo de <b>carência</b>.</li>
<li><b>Valor presente de série postecipada:</b> <b>VP = PMT · [1 − (1+i)^−n] / i</b>. O termo entre colchetes é o <b>fator de valor presente</b> (FPV), encontrado em <b>tábuas financeiras</b>.</li>
</ul>
<table><tr><th>Exemplo</th><th>Resultado</th></tr>
<tr><td>6 pagamentos de R$ 1.500, 1ª em 30 dias, 3,5% a.m. (postecipada)</td><td>VP = 1.500 × 5,3286 ≈ <b>R$ 7.992,83</b></td></tr>
<tr><td>5 parcelas de R$ 150, 3% a.m., com carência (diferida)</td><td>Calcula-se como postecipada: 150 × 4,5797 = <b>R$ 686,96</b> e traz-se o valor para trás pelos períodos de carência: <b>R$ 610,35</b> (slide)</td></tr></table>
<table><tr><th>Tecla HP12c</th><th>Significado</th></tr>
<tr><td><b>n</b></td><td>número de períodos</td></tr>
<tr><td><b>i</b></td><td>taxa de juros em %</td></tr>
<tr><td><b>PV</b></td><td>capital/valor presente (instante zero)</td></tr>
<tr><td><b>FV</b></td><td>montante/valor futuro</td></tr>
<tr><td><b>PMT</b></td><td>valor de cada prestação</td></tr>
<tr><td><b>CHS</b></td><td>inverte o sinal</td></tr>
<tr><td><b>BEG / END</b></td><td>série <b>antecipada</b> / <b>postecipada</b></td></tr>
<tr><td><b>f e g</b></td><td>teclas de prefixo (laranja e azul), dão 2ª função</td></tr>
<tr><td><b>CFo / CFj</b></td><td>fluxo de caixa no instante 0 / em cada período</td></tr></table>
<ul>
<li>A HP12c usa lógica <b>RPN</b>: operadores digitados <b>depois</b> dos números (2 ENTER 3 + = 5).</li>
<li><b>Diagrama de fluxo de caixa:</b> saídas negativas, entradas positivas (ex.: aplicação de R$ 10.000 que rende R$ 2.000 por 3 meses e resgata R$ 4.000 no fim).</li>
</ul>`},
{id:"mf-sac",s:"mf",u:"Unidade II",t:"Sistemas de amortização e SAC",h:`
<ul>
<li>Servem para <b>empréstimos e financiamentos de longo prazo</b>, com pagamentos periódicos de principal e encargos. Sistemas: SAC, francês (SAF/Price), misto (SAM), americano (SAA) e crescente (SACRE).</li>
<li><b>Definições:</b> <b>encargos financeiros</b> = juros (custo para o devedor, retorno para o credor); <b>amortização</b> = parte do capital paga; <b>saldo devedor</b> = valor principal da dívida; <b>prestação</b> = pagamento periódico; <b>carência</b> = prazo em que o devedor <b>não amortiza</b> o principal.</li>
</ul>
<p><b>SAC (Sistema de Amortização Constante)</b></p>
<ul>
<li>Amortização <b>igual</b> em todas as parcelas: <b>Amort = PV / n</b>.</li>
<li><b>Juros decrescentes</b> (incidem sobre saldo que diminui). <b>Prestações decrescentes</b> em progressão aritmética.</li>
<li><b>J = PV · (n − t + 1) · i / n</b> e <b>PMT = (PV/n) · [1 + (n − t + 1) · i]</b>.</li>
</ul>
<table><tr><th>Exemplo (R$ 100.000, 10 semestres, 30% a.a. = 14,0175% a.s.)</th><th>Resultado</th></tr>
<tr><td>Taxa semestral equivalente</td><td>1,30^(1/2) − 1 = <b>14,0175% a.s.</b></td></tr>
<tr><td>Juros no 3º semestre</td><td>10.000 · 8 · 0,140175 = <b>R$ 11.214,00</b></td></tr>
<tr><td>Prestação no 5º semestre</td><td>10.000 · (1 + 6 · 0,140175) = <b>R$ 18.410,50</b></td></tr>
<tr><td>Prestação no 7º semestre</td><td>10.000 · (1 + 4 · 0,140175) = <b>R$ 15.607,00</b></td></tr></table>
<p><b>SAC com carência:</b> se os juros são <b>pagos</b> na carência (4 semestres de R$ 14.017,50), o total de juros é R$ 133.166,25 e de prestações R$ 233.166,25. Se os juros são <b>capitalizados</b> e somados ao saldo, a dívida cresce (R$ 168.999,75 antes da amortização) e o total pago sobe para <b>R$ 299.292,22</b>, o maior entre os exemplos.</p>
<p><b>Exemplo complementar (R$ 100.000, 4 parcelas, 2% a.m.):</b> amortização R$ 25.000; juros 2.000, 1.500, 1.000, 500; prestações 27.000, 26.500, 26.000, 25.500; total de juros <b>R$ 5.000</b>.</p>`},
{id:"mf-saf",s:"mf",u:"Unidade II",t:"Sistema Francês (SAF) e Tabela Price",h:`
<ul>
<li>Muito usado no mercado brasileiro. Prestações <b>iguais, periódicas e sucessivas</b>.</li>
<li><b>Juros decrescentes</b> e <b>amortizações crescentes</b> (progressão geométrica de razão 1 + i).</li>
<li><b>PV = PMT · FPV(i, n)</b>, com <b>FPV = [1 − (1+i)^−n] / i</b>.</li>
<li><b>J1 = SD0 · i</b>, J2 = SD1 · i, ... (juros sobre o saldo do início do período).</li>
<li><b>Amort = PMT − J</b>; <b>Amort t = Amort1 · (1 + i)^(t−1)</b>.</li>
<li><b>Saldo devedor:</b> <b>SDt = PMT · FPV(i, n − t)</b>.</li>
<li>Para montar a planilha, calcula-se primeiro a prestação e depois juros, amortização e saldo.</li>
<li>A <b>Tabela Price</b> é uma <b>variante do SAF</b>.</li>
</ul>
<table><tr><th>Exemplo (R$ 100.000, 10 semestres, 14,0175% a.s.)</th><th>Resultado</th></tr>
<tr><td>FPV</td><td>5,212556</td></tr>
<tr><td>Prestação</td><td>100.000/5,212556 = <b>R$ 19.184,44</b></td></tr>
<tr><td>Amortização no 1º semestre</td><td>19.184,44 − 14.017,50 = <b>R$ 5.166,94</b></td></tr>
<tr><td>Amortização no 4º semestre</td><td>5.166,90 · 1,140175³ ≈ <b>R$ 7.658,60</b></td></tr>
<tr><td>Saldo devedor no 6º semestre</td><td>19.184,40 · 2,91267 ≈ <b>R$ 55.877,90</b></td></tr></table>
<table><tr><th>Price: R$ 100.000, 10 anos, 25% a.a.</th><th>Resultado</th></tr>
<tr><td>FPV</td><td>3,570503</td></tr>
<tr><td>Prestação anual</td><td><b>R$ 28.007,26</b></td></tr></table>
<p><b>Exemplo complementar (Price):</b> R$ 100.000, 4 parcelas, 10% a.m.: prestação ≈ <b>R$ 31.547,08</b>; juros do 1º período = R$ 10.000; amortização ≈ R$ 21.547; total de juros ≈ R$ 26.188.</p>
<div class="tip">O slide da Unidade II calcula a amortização do 3º semestre (R$ 800.000, 5 parcelas, 4% a.s.) = 147.701,70 · 1,04² = <b>R$ 159.754,15</b>.</div><h4>Amortização de uma parcela qualquer</h4>
<ul>
<li><b>Prestação (PMT)</b> = juros + amortização. Não confunda o PMT com a amortização.</li>
<li>a<sub>t</sub> = a<sub>1</sub> · (1 + i)^(t−1), ou seja, cada amortização é a anterior × (1 + i).</li>
<li>A <b>última amortização</b> é <b>PMT / (1 + i)</b>: os juros da última parcela incidem só sobre o saldo que sobra, que é a própria amortização final.</li>
<li>Exemplo (prova): R$ 200.000, 10 meses, 2,2% a.m. → PMT = R$ 22.498,93; a<sub>1</sub> = 22.498,93 − 4.400 = 18.098,93; <b>a<sub>10</sub> = 22.498,93 / 1,022 = R$ 22.014,61</b>.</li>
<li>No SAC a amortização é constante (200.000/10 = R$ 20.000). No SAF ela cresce, então "R$ 20.000" para a 10ª é a conta do sistema errado.</li>
</ul>
`},
{id:"mf-outros",s:"mf",u:"Unidade II",t:"SAM, SAA (americano), sinking fund e SACRE",h:`
<table><tr><th>Sistema</th><th>Característica</th></tr>
<tr><td><b>SAM</b> (misto)</td><td>Criado para o <b>SFH</b>. É a <b>média aritmética</b> entre o SAC e o SAF (Price): PMT e saldo devedor são a média dos dois.</td></tr>
<tr><td><b>SAA</b> (americano)</td><td>O capital é devolvido <b>de uma só vez no final</b>. Sem amortizações intermediárias. Os <b>juros costumam ser pagos periodicamente</b>.</td></tr>
<tr><td><b>SACRE</b> (crescente)</td><td>Sistema misto do SFH muito usado pela <b>Caixa Econômica Federal</b>. Permite <b>maior amortização</b> reduzindo os juros; na Price as prestações tendem a aumentar sempre, no Sacre <b>passam a diminuir</b>.</td></tr></table>
<ul>
<li><b>SAM:</b> com SAC = 24.017,50 e SAF = 19.184,44, PMT do SAM = (24.017,50 + 19.184,44)/2 = R$ 21.600,97. Para o período 2: (22.615,75 + 19.184,44)/2 = <b>R$ 20.900,10</b>.</li>
<li><b>SAA (R$ 100.000, 6 semestres, 14,0175% a.s.):</b> juros de R$ 14.017,50 em cada período; no último, +R$ 100.000 → prestação R$ 114.017,50. Total de juros <b>R$ 84.105,00</b>. (No exemplo do complementar: R$ 100.000, 4 parcelas, 2% a.m. → juros 2.000, última prestação 102.000.)</li>
<li><b>Sinking fund (fundo de amortização):</b> no SAA, o devedor acumula <b>poupanças periódicas</b> para que, no fim, o fundo seja igual à dívida; evita um desembolso grande de uma vez. <b>R = S / k</b>.</li>
<li>Exemplo: dívida de R$ 100.000, fundo a 10% a.a., 4 anos, k = 4,641 → R = <b>R$ 21.547,08</b> por ano.</li>
</ul>`},
{id:"mf-texto",s:"mf",u:"Texto complementar",t:"A Matemática Financeira e você (aplicações)",h:`
<ul>
<li>Base: o <b>valor do dinheiro no tempo</b> (influenciado por juros e inflação). Serve para empréstimos, financiamentos, investimentos e cálculo de juros, no contexto pessoal e corporativo.</li>
<li><b>Juros simples:</b> como um “aluguel fixo” sobre o valor inicial; sempre o mesmo valor de juros por período (R$ 100 a 10% a.a. rendem R$ 10 por ano). Citado para operações de curto prazo. <b>Juros compostos:</b> juros geram juros; comuns em investimentos de longo prazo. Rendem (e endividam) mais rápido: R$ 1.000 a 5% a.a. em 3 anos → <b>R$ 1.157,63</b>.</li>
<li><b>Taxa de juros:</b> “aluguel” do dinheiro. Alta incentiva poupança e desestimula consumo; é instrumento dos bancos centrais para controlar inflação e estimular a economia.</li>
</ul>
<table><tr><th>Tipo de taxa</th><th>Ideia</th></tr>
<tr><td><b>Selic</b></td><td>Taxa básica, definida pelo Banco Central; referência para as demais.</td></tr>
<tr><td><b>CDI</b></td><td>Taxa média das aplicações financeiras de <b>um dia</b>; muitas aplicações são atreladas a ele.</td></tr>
<tr><td><b>Pré</b></td><td>Definida na contratação e <b>fixa</b> até o fim.</td></tr>
<tr><td><b>Pós</b></td><td>Ajustável conforme índices (ex.: inflação).</td></tr>
<tr><td><b>Nominal × efetiva</b></td><td>Nominal é a anual; efetiva considera a capitalização no período.</td></tr>
<tr><td><b>Real</b></td><td>Considera a <b>inflação</b>.</td></tr></table>
<ul>
<li><b>Fatores que influenciam a taxa:</b> política econômica (Selic), inflação, demanda por crédito e risco do país.</li>
<li><b>Desconto simples comercial (“por fora”):</b> sobre o valor nominal, curto prazo. Ex.: dívida de R$ 5.000, 2% a.m., 3 meses → desconto de <b>R$ 300</b>. <b>Racional (“por dentro”):</b> considera o valor presente.</li>
<li><b>Amortização:</b> pagamento gradual da dívida em parcelas com parte de principal e parte de juros. <b>SAC:</b> amortização constante, parcelas decrescentes (comum em imóveis). <b>Price:</b> parcelas fixas, juros maiores no início (comum em veículos). <b>Americano:</b> só juros durante o prazo e principal no final.</li>
<li><b>Planejamento financeiro:</b> objetivos, análise da situação atual, orçamento, reserva de emergência, estratégia de investimento. <b>Curto prazo</b> (&lt; 1 ano): CDB de liquidez diária, Tesouro Selic. <b>Médio</b> (1 a 5 anos): LCI, LCA, Tesouro IPCA+. <b>Longo:</b> ações, fundos imobiliários, previdência privada. <b>Renda fixa</b> (poupança, CDB, Tesouro) × <b>renda variável</b> (ações, FIIs). Ex.: R$ 1.000 em CDB a 6% a.a. → R$ 1.060 em 1 ano.</li>
<li><b>Mercado de trabalho:</b> finanças usa <b>VPL</b> e <b>TIR</b>; vendas usa preço, desconto e parcelamento; gestão de projetos usa <b>payback</b> (investimento ÷ retorno anual: R$ 300.000 ÷ R$ 100.000 = <b>3 anos</b>) e fluxo de caixa descontado.</li>
<li>Exemplo de VPL: investimento de R$ 500.000, receitas de R$ 150.000 por 5 anos, taxa 8% a.a. → VP das receitas ≈ R$ 598.906 → <b>VPL ≈ R$ 98.906</b> (positivo, o projeto é viável).</li>
</ul>`}
,{id:"mf-desc-comp",s:"mf",u:"Complemento (exame)",t:"Desconto composto, taxa nominal × efetiva e capitalização",h:`
<p class="muted">Tópico de reforço criado a partir da prova substitutiva (as fórmulas aparecem na própria questão).</p>
<ul>
<li><b>Desconto racional composto ("por dentro"):</b> o valor atual é o nominal trazido para trás com juros compostos: <b>Vr = N / (1 + i)^n</b>.</li>
<li><b>Desconto:</b> D = N − Vr = <b>N · [(1 + i)^n − 1] / (1 + i)^n</b>.</li>
<li><b>Leia o que a questão pede:</b> "valor atual" (ou valor descontado/líquido) é <b>Vr</b>; "desconto" é <b>D</b>. Os dois somam N.</li>
</ul>
<h4>Taxa nominal × efetiva (capitalização)</h4>
<ul>
<li>Taxa <b>nominal</b> é a que vem "ao ano, capitalizada semestralmente (ou mensalmente...)". A taxa do período é <b>proporcional</b>: i = nominal ÷ nº de períodos no ano.</li>
<li>15% a.a. capitalizados semestralmente → <b>i = 7,5% a.s.</b> (dois semestres por ano).</li>
<li>O prazo precisa ficar na <b>mesma unidade da capitalização</b>: 3 anos = <b>6 semestres</b>.</li>
<li>Taxa <b>efetiva</b> anual: (1,075)² − 1 = 15,5625% a.a. (maior que a nominal, por causa dos juros sobre juros).</li>
</ul>
<h4>Passo a passo</h4>
<ol>
<li>Identifique o regime (composto) e o que se pede (Vr ou D).</li>
<li>Converta a taxa para o período de capitalização.</li>
<li>Converta o prazo para esse mesmo período.</li>
<li>Aplique a fórmula e confira se o resultado faz sentido (Vr < N; D < N).</li>
</ol>
<table><tr><th>Exemplo</th><th>Resolução</th></tr>
<tr><td>N = R$ 3.000; 15% a.a. capitalizados semestralmente; 3 anos antes do vencimento</td><td>i = 7,5% a.s.; n = 6 → Vr = 3.000/1,075⁶ = <b>R$ 1.943,88</b>; D = <b>R$ 1.056,12</b></td></tr>
<tr><td>N = R$ 10.000; 24% a.a. capitalizados mensalmente; 6 meses</td><td>i = 2% a.m.; n = 6 → Vr = 10.000/1,02⁶ = <b>R$ 8.879,71</b>; D = R$ 1.120,29</td></tr></table>
<div class="tip"><b>Comparação:</b> para n &gt; 1 período, o desconto composto é <b>maior</b> que o simples (porque (1+i)^n &gt; 1 + i·n).</div>
`}
,{id:"mf-frac",s:"mf",u:"Complemento (exame)",t:"Juros compostos em prazo fracionário (resgate antes do fim do período)",h:`
<p class="muted">Tópico de reforço criado a partir da prova substitutiva.</p>
<ul>
<li>Quando a taxa é <b>semestral</b> e o resgate é no <b>3º mês</b>, o prazo é <b>n = 3/6 = 0,5 semestre</b>. Taxa e prazo sempre na mesma unidade.</li>
<li><b>Convenção exponencial</b> (padrão em juros compostos): M = C · (1 + i)^n com <b>n fracionário</b>.</li>
<li>Exemplo da prova: C = 6.400, i = 7% a.s., 3 meses → M = 6.400 · 1,07^0,5 = <b>R$ 6.620,21</b>.</li>
<li>Equivale a usar a taxa equivalente mensal: (1,07)^(1/6) − 1 = 1,1340% a.m. → 6.400 · (1,011340)³ = R$ 6.620,21.</li>
<li><b>Convenção linear</b> (juros compostos na parte inteira e simples na fração): 6.400 · (1 + 0,07 · 0,5) = R$ 6.624,00. Só use se o enunciado mandar.</li>
</ul>
<h4>Erros comuns</h4>
<table><tr><th>Erro</th><th>Resultado (mesmo exemplo)</th></tr>
<tr><td>Aplicar a taxa semestral inteira (como se fosse 1 período)</td><td>6.400 · 1,07 = R$ 6.848,00 (ignora que resgatou antes)</td></tr>
<tr><td>Usar n = 3 com taxa semestral (mistura meses com semestres)</td><td>6.400 · 1,07³ = R$ 7.840,28</td></tr>
<tr><td>Capitalizar a taxa dividida por 6 (proporcional) em vez da equivalente</td><td>6.400 · (1 + 0,07/6)³ = R$ 6.626,62</td></tr></table>
<div class="tip">Em juros compostos, <b>taxa equivalente</b> usa raiz: (1 + i)^(1/q) − 1. Dividir a taxa só vale em juros simples.</div>
<table><tr><th>Mais exemplos</th><th>Resultado</th></tr>
<tr><td>R$ 1.000 a 21% a.a. por 6 meses</td><td>1.000 · 1,21^0,5 = R$ 1.100,00</td></tr>
<tr><td>R$ 8.000 a 4% a.m. por 45 dias (1,5 mês)</td><td>8.000 · 1,04^1,5 = R$ 8.484,77</td></tr></table>
`}

]);

