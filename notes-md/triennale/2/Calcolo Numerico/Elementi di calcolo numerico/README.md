---
title: "Elementi di calcolo numerico"
lang: it
pages: 108
---

# Elementi di calcolo numerico

![Image on page 1, not described yet](images/88a9b25f6379.webp)

## Elementi di calcolo numerico

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Capitolo 1: Sistema floating-point e propagazione degli errori; costo computazionale

#### Lezione 1 e 2 - Numeri e floating point

Parliamo dei numeri con segno. In particolare per un numero si intende una parte con segno, una parte intera ed una parte frazionaria, solitamente realizzata con una codifica binaria.

Le cifre e gli indici corrispondono alle potenze, positive e negative.

Noi ci focalizzeremo sulla base *b=10,* nonostante siano rimaste altre basi come la base 60 (sessagesimale). All’interno del calcolatore si usa invece la base 2, corrispondente ai 2 possibili stati assunti da una macchina. In merito ad un numero sappiamo essere composto da una parte intera e una serie frazionaria, definita come serie convergente. Ciò è visibile come:

![Image on page 4, not described yet](images/f12495286291.webp)

La serie della parte frazionaria (che sta tra 0 ed 1) è convergente e ciò si dimostra per confronto per serie a termini non negativi, da cui viene maggiorata.

Genericamente tutto si riduce alla serie geometrica di ragione a= b−1.

In generale la successione delle somme parziali con an+1 diverge con a \> 1, mentre per a \< 1 la serie della parte frazionaria è maggiorata da una serie geometrica convergente e quindi converge.

Per vedere che la parte frazionaria sta effettivamente tra 0 ed 1, ciò viene visto in base 10 si considera come esempio 0.99 periodico in base 10. Usando la serie geometrica e raccogliendo la cifra massima si dimostra che si ottiene proprio 1.

Alcune osservazioni:

- *i numeri irrazionali hanno parte frazionaria infinita in qualsiasi base*, dato che i numeri con parte frazionaria finita in una base sono necessariamente razionali, perché somma della parte intera che è numero naturale e di una combinazione lineare;
- i numeri razionali possono avere una base finita od infinita, per esempio:

1 3 = (0,100)3 (caso finito) Ma in base 10 diventa: (0,333…)10 = 1/3 (caso infinito)

Fondamentale nel calcolo numerico è il concetto di *errore* e in particolare il *troncamento* dei numeri, tagliando *n* cifre nella parte frazionaria ma mantenendo tutta la parte intera.

Introduciamo quindi due concetti chiave: *l’approssimazione* e l’errore stesso.

In merito al troncamento abbiamo:

![Image on page 4, not described yet](images/ff12622610bf.webp)

La quantità errore è il modulo della distanza tra due reali, *a* ed *̃a*, (quindi una differenza, vista come errore assoluto). Quindi:

![Image on page 4, not described yet](images/f70d100b8d28.webp)

Vediamo di stimarla ed approssimarla correttamente.

L’errore di troncamento non è altro che il resto della serie geometrica per avere una stima (usando i conti di a= b−1) dell’effettivo errore di troncamento generabile dai calcoli. Si nota quindi che esso non supera b−n , dove il *b* 4 varia a seconda delle cifre utilizzate.

Attenzione: l’errore è stato solo stimato, che è una situazione tipica del calcolo numerico.

Quante cifre devo prendere dopo la virgola per non superare una certa soglia di tolleranza lo determina la risoluzione

![Formula, read automatically: log(ε)](images/00e1f7695fb8.webp)

di una disuguaglianza logaritmica, che porta come risultato n ≥ − log(b)

Il fatto di avere una stima permette di controllare l’errore, che dovrà necessariamente essere ≤ ε, che sarebbe la soglia di tolleranza.

La tecnica generalmente più usata è *l’arrotondamento*, che corrisponde alla serie infinita, considerando l’arrotondamento per *difetto* (quindi prima cifra va da 0 a 4 nella base 10) oppure per *eccesso* (da 5 a 9 base 10). Noi ci limitiamo a vedere basi pari. L’esempio è:

![Image on page 5, not described yet](images/e8bc42aaefe0.webp)

Il massimo errore nel caso di basi pari è metà del massimo errore di troncamento ad n cifre, quindi:

![Image on page 5, not described yet](images/ac344105c98a.webp)

Ad esempio nel caso del numero 0,44:

- nel caso del troncamento tutti i numeri dell’intervallo \[0.44 e 0.449) tendono a 0.45
- nel caso dell’arrotondamento approssima tutti i numeri dell’intervallo (0.435,0.445) seguendo le regole di prima dell’arrotondamento per eccesso/per difetto.

In generale è meglio l’arrotondamento perché considera un intervallo più ampio e in generale è effettivamente migliore.

#### Floating point

Un numero viene scritto come numero con segno, mantissa (vista come serie da 1 ad inf delle cifre) moltiplicato per una potenza della base.

L’esponente può essere positivo, nullo o negativo. Si adotta la convenzione che la prima cifra dopo la virgola *d1* sia diversa da 0 in maniera tale da non avere infinite rappresentazioni dello stesso numero.

Questa è la classica scrittura *floating point*, utile ad introdurre il concetto di *precisione macchina* ma anche di definizione dell’insieme dei *reali macchina*.

Per esempio: x = 1278.3405 diventa +0,12783405 … ∗104 oppure: x = −0.0003267 = − (0.3267 … ) ∗ 10−3 Semplicemente si sposta la virgola con un opportuno spostamento della base.

La mantissa sta in 0 ed 1 (con 0 escluso), avendo in particolare la mantissa compressa tra 0.1 ad 1 (entrambi inclusi).

In generale un numero reale ha mantissa infinita, perché comprendiamo anche gli irrazionali; i numeri con mantissa finita sono invece i razionali (un esempio può essere 1/3 di prima con base 3 e base 10)

A questo punto si è in grado di definire *l’insieme dei reali-macchina* che, in un sistema di calcolo, lavora un insieme di numeri con una quantità finita di cifre di mantissa (definito come *d*) e un esponente che varia in un intervallo finito di numeri (*p* che dipende dalla sua base *b*). Il fatto che il numero di cifre di mantissa sia finito e l’intervallo di esponenti sia finito permette la memorizzazione utilizzando sequenze di bit in base 2.

A questa lezione segue modello di rappresentazione a 64 bit dei reali-macchina.

Ora vogliamo stimare l’errore in cui l’approssimazione avviene per arrotondamento della mantissa al numero di cifre disponibili. Quindi:

![Image on page 6, not described yet](images/3f5222e4c50f.webp)

![Formula, read automatically: b−t bp−t](images/e93ee299098e.webp)

Come detto, l’errore massimo sarà ≤ 2 , da cui sappiamo che non supera ≤ 2 ,

Subito si nota che l’errore dipende da *p*, cioè dall’ordine di grandezza del numero.

Numeri grandi in modulo avranno errori grandi, numeri piccoli in modulo avranno errori piccoli.

Allontanandosi oppure avvicinandosi agli estremi, è accettabile un errore variabile con l’ordine di grandezza del numero? Questo succede se ci spostiamo dall’*errore assoluto*, quindi dati due numeri *a* e *̃a* in modulo, *all’errore* *relativo*, definito invece come il rapporto dell’errore assoluto per il modulo di *a*. In generale l’errore relativo è il più importante in campo sperimentale e viene infatti espresso in percentuale.

Quindi:

![Image on page 6, not described yet](images/daee8b6f9f02.webp)

![Formula, read automatically: 1 1](images/f87da903bb0c.webp)

Per questo motivo andremo ad eseguire una stima da sotto, con \|x\| ≤ \|α\|

Di fatto viene poi eseguito un calcolo in cui, usando la tecnica di arrotondamento, mettiamo a frazione la stima da sopra e da sotto, si calcola il massimo errore relativo di arrotondamento possibile, cosiddetta precisione di macchina,

![Formula, read automatically: b1−t](images/eec8a1e0eddd.webp)

che sarebbe 2 . Esso dipende solo da *b* e da *t.*

Un esempio del concetto del floating point sono *overflow* ed *underflow*, arrotondando a seconda della situazione a t cifre di mantissa. Nell’intervallo di rappresentazione ogni “tacchetta” nella rappresentazione è un intorno di precisione e, unendo tutti questi intorni, ogni numero se non è numero macchina viene arrotondato per difetto.

#### Lezione 3 - Struttura del sistema floating point e distribuzione

Trattiamo l’insieme dei reali macchina e la rappresentazione dei numeri, discutendo poi un modello di rappresentazione a 64 bit in MATLAB. In questo caso trattiamo una base *b* generica, prima di passare al modello a 64 bit. I *reali macchina* sono dei numeri con una quantità finita di cifre di mantissa e con un intervallo discreto di esponenti a disposizione che sposta la virgola a destra o a sinistra dando l’intervallo massimo e minimo dei numeri in modulo. Avendo *L* \< 0 e *U* \> 0 (estremi inferiore e superiore dell’intervallo), il numero rappresentato sarà nell’intervallo *L, L+1, … , -1, 0, 1, 2, …. U-1, U*.

Cercheremo quindi di capire:

- quanti sono i reali-macchina?
- quali reali sono approssimabili per arrotondamento con i reali macchina?
- come sono distribuiti nell’asse reale i reali-macchina?

![Image on page 7, not described yet](images/21ae7a738628.webp)

I reali macchina sono l’insieme finito di tacche sull’asse reale, considerando lo 0, anch’esso reale macchina, i numeri stanno *nell’unione di due intervalli simmetrici*.

I due intervalli sono in particolare:

![Image on page 7, not described yet](images/f10e8b4ccae7.webp)

Questi intervalli nel continuo sono i reali approssimabili tramite i reali-macchina, sapendo che l’errore relativo sarà \<= a b(1−t)/2. I numeri al di fuori di questi due intervalli sono troppo grandi oppure troppo piccoli per poter essere rappresentati e parliamo di overflow (intorno di ∞) ed underflow (intorno di 0).

In questi casi il numero rappresentato è fuori dall’intervallo rappresentabile e, nei vecchi linguaggi, questi errori potevano determinare l’arresto dello stato di calcolo del programma, dando degli errori oppure visualizzando *Inf* (*infinito)* oppure *NaN (Not a Number)*.

La struttura di un reale macchina è data da *μ* = segno \* mantissa \* bp

Per cercare di prevenire underflow/overflow, conviene calcolare min F+ e max F+.

Il *minimo numero positivo* si otterrà *moltiplicando* la *minima mantissa* per la *potenza della base con il minimo* *esponente*, quindi:

![Image on page 7, not described yet](images/a9e63b6ad655.webp)

![Image on page 7, not described yet](images/faeba49d07ab.webp)

E quindi:

Invece il *massimo numero positivo* è ottenuto *moltiplicando* la *mantissa massima* per la *potenza della base col* *massimo esponente*, quindi:

![Image on page 8, not described yet](images/c8c92a9ea4af.webp)

avendo le t cifre uguali alla cifra massima, cioè b - 1.

Andiamo a calcolare la serie geometrica di ragione b(−1):

![Image on page 8, not described yet](images/e5fd693b0019.webp)

![Image on page 8, not described yet](images/877bf9718862.webp)

e con un po’ di passaggi si ottiene:

A questo punto, avremo che l’esponente massimo e l’estremo vero e

![Image on page 8, not described yet](images/f7265693f826.webp)

proprio sono dati da (qui a destra):

Ad esempio, in base *10* con *16* cifre di mantissa, avendo esponenti minimo

L = − 307 e massimo

U = + 308, avremo quindi intervalli con estremi grandissimi e piccolissimi:

![Image on page 8, not described yet](images/57038addeab0.webp)

Importante ricordarsi che la rappresentazione avviene per arrotondamento e gli unici numeri rappresentabili dal calcolatore sono proprio i *reali macchina* (numero di tacchette intuitivamente). La *cardinalità* (quindi il numero degli elementi) è data dal numero delle possibili mantisse moltiplicato per il numero dei possibili esponenti. Quindi:

![Image on page 8, not described yet](images/d845c932cde2.webp)

che sarà uguale a:

![Image on page 8, not described yet](images/7fa7b7bdd916.webp)

avendo *b* scelte per ogni cifra e *b-1* scelte per la prima cifra di mantissa. Andando fuori dagli intervalli detti siamo fuori dall’intervallo di rappresentazione.

Nel modello simil-Matlab di prima si ottiene una cardinalità data da un numero nell’ordine di 10(19).

Nel caso del modello simil-Matlab, in quanto i numeri rappresentati non sono in base 2. Si sfrutta lo standard IEEE dedicando ai numeri una sequenza di 64 bit.

Qui avremo 1 bit riservato al segno, 52 (+1, quindi come fossero 53, perché la prima cifra di mantissa deve essere non nulla) bit alla mantissa ed 11 bit dedicati all’esponente.

Graficamente questa è la situazione:

![Image on page 8, not described yet](images/9b869e7fbaf9.webp)

In ciascuna delle caselle possiamo rappresentare gli stati dei bit 0/1 (i segni sono dati da “+” o “-“ scegliendo uno dei due) e la precisione di macchina con un ordine di grandezza espresso da 10(−16), in cui gli errori saranno ≤ a questa 8 quantità. La precisione macchina è data da:

![Image on page 9, not described yet](images/a00a0f54d8dc.webp)

Per il range degli esponenti, invece, avremo che il numero massimo (immagine sotto) e relativi estremi (immagine successiva) sono:

![Image on page 9, not described yet](images/451aef5d1210.webp)

![Image on page 9, not described yet](images/bd1dda9257ca.webp)

Attenzione che potremmo avere comportamenti strani/imprevisti; questo perché stiamo lavorando in base 2, mentre appunto stiamo rappresentando tutto in base 10. L’interfaccia dei numeri è data da

**F** (10, 16, -307, 308), avendo l’ordine di grandezza dei parametri chiave corretto.

Resta da analizzare come sono distribuiti i reali macchina, sapendo che questi numeri sono a *densità variabile* e *non* *sono distribuiti uniformemente*, avendo i numeri piccoli più vicini, mentre i numeri grandi più distanti tra di loro (si vede quindi che la densità varia).

![Image on page 9, not described yet](images/1a4a8715f6bb.webp)

Questo si può capire calcolando la distanza tra reali-macchina consecutivi (con lo stesso esponente). La distanza è b^(p−t) e i numeri differiscono del minimo possibile, in particolar modo di 1 nella t-esima cifra di mantissa. Questa distanza è assoluta; a noi interessa invece una distanza relativa, sapendo che varia (grazie a *p*, quindi l’ordine di grandezza del numero in base *b*) quando si passa per una potenza della base.

![Image on page 9, not described yet](images/7b9041c68eb7.webp)

*Chi è il reale-macchina successivo ad 1?* Pensando a due cifre decimali, si potrebbe rispondere 1.01. In realtà non va bene, perché 1.01 ha 3 cifre di mantissa e in questo esempio t=2.

Il reale macchina successivo ad 1 è in realtà *1.1*. Arrotondando i numeri da 0.99, 1, 1.1, avremo graficamente:

![Image on page 10, not described yet](images/3c2927f10f70.webp)

I reali macchina hanno come centro un intorno di approssimazione a *t* cifre di mantissa, avendo un errore assoluto \<=

![Formula, read automatically: b(p−t)/2.](images/16edc4b0eb02.webp)

![Image on page 10, not described yet](images/80c6258f4426.webp)

I numeri vengono arrotondati per eccesso o per difetto da una parte o dall’altra. Passando per le potenze della base gli intorni diventano asimmetrici.

L’intorno è asimmetrico e, a sx o a dx, si allunga a seconda di un fattore *b*. Tutti i reali di questi intorni vengono approssimati dal reale-macchina centro dell’intorno per arrotondamento a *t* cifre di mantissa. Nel caso di errore relativo sappiamo che non supererà la precisione di macchina ε, sapendo che è indipendente dal parametro *p*. L’unione di tutti questi intervalli che coprono il continuo degli intervalli di rappresentazione per arrotondamento (partendo dal discreto) è il seguente:

![Image on page 10, not described yet](images/0b4c6334b6d7.webp)

Abbiamo quindi due esempi conclusivi:

![Image on page 10, not described yet](images/363e6b5680a8.webp)

Avendo una sola cifra, l’intervallo rappresentato è molto limitato e “povero”, dove la precisione macchina arriva al massimo fino al 50% e si ha un range di esponenti molto piccolo, che parte dai centesimi.

Un esempio più preciso può essere l’intervallo **F** (10, 2, -2, 2) per esercizio (facendo opportuni zoom sui vari ordini di grandezza). Riporto l’esempio molto semplice (nella parte finale dell’immagine avanza appunto di 2 partendo da 1, 10 nel caso non si leggesse):

![Image on page 11, not described yet](images/b88640ca352f.webp)

Questo è un intervallo più ricco del precedente, calcolando i giusti valori di max e di min di errori e di arrotondamento vero.

In questo caso avendo due cifre di mantissa, partendo dai millesimi, avrò i decimillesimi, poi ai centesimi coi millesimi, i decimi coi centesimi, ecc.

Questo esempio dovrebbe far capire la ricchezza del sistema floating-point a 64 bit (precisione doppia). Analogamente esiste la precisione singola (32 bit) o precisione quadrupla (128 bit).

La precisione viene scelta dal linguaggio, permettendo di scegliere tra singola, doppia, quadrupla e solitamente vengono implementate a livello hardware (circuiti elettronici). Eventualmente è possibile aumentare il livello di precisione, implementando l’operazione aritmetica non più a livello hardware ma software, usando un algoritmo e quindi cresce il costo dell’operazione (risultando pesante in caso di grandi quantità di dati).

Tendenzialmente l’errore di misura è molto più “realistico”, arrivando a 10(−4), 10(−3)o misure simili; chiaramente 10(−16) è un esempio ideale. Operazioni come la sottrazione può far perdere gran parte della precisione, unita ad altre operazioni di calcolo eseguite. Tutto questo studio conduce alla *stabilità* degli algoritmi numerici, considerando appunto la propagazione di errori in algoritmi instabili.

#### Lezione 4 - Operazioni aritmetiche con numeri approssimati

Tutti i calcoli e le varie operazioni sono sempre affetti da errori. Dato un insieme di reali-macchina il modo in cui il processore realizza l’operazione tra due reali rappresentabili x, y è indicata come si vede sotto (caso moltiplicazione tra due reali rappresentabili *x* ed *y*):

![Image on page 11, not described yet](images/7ccf26a785b2.webp)

In generale per le *operazioni macchina* si ha l’arrotondamento dei due reali, viene eseguita l’operazione tra gli arrotondamenti e il risultato viene a sua volta arrotondato. In questi casi però non sono più valide la proprietà associativa e distributiva.

Le operazioni macchina quindi sono così esprimibili:

![Image on page 11, not described yet](images/de05eaf1aa44.webp)

L’esempio viene fatto con la moltiplicazione con **F** (10, 16, -307, 308) in cui poniamo:

![Image on page 11, not described yet](images/5a74a0bf4dba.webp)

Con le limitazioni degli esponenti reali si ha un overflow e:

![Image on page 12, not described yet](images/ed3c14e107fc.webp)

Infatti si verifica che la proprietà associativa (anche la distributiva) e similmente la commutativa possono generare errori di arrotondamento (dati dal rimescolamento degli operandi).

Sempre con il sistema **F** (10, 16, -307, 308) si esegue:

![Image on page 12, not described yet](images/1fe6c22eac9d.webp)

Non esiste più un unico elemento neutro nell’addizione, avendo 17 cifre significative ed eseguendo l’arrotondamento, che porta quindi ad 1. Nel caso invece:

![Image on page 12, not described yet](images/79b7f8cd1055.webp)

In questo caso invece le cifre significative sono 16 e non vengono fatti particolari arrotondamenti.

Si può quindi dare una seconda caratterizzazione della precisione di macchina (da noi non dimostrata):

![Image on page 12, not described yet](images/2e27f3ceac06.webp)

Dato che non si può superare la precisione di macchina, l’errore chiave da stimare è l’errore relativo:

![Image on page 12, not described yet](images/55d48e484a1d.webp)

supponendo *x* ed *y* entrambi non nulli, tutto in funzione degli errori relativi sui dati εx ed εy:

![Image on page 12, not described yet](images/1669018cff2d.webp)

da cui utilizzando i dati approssimati:

![Image on page 12, not described yet](images/1bbf52b72073.webp)

Nel caso dei dati approssimati quindi diremo *stabile* un’operazione aritmetica per cui l’errore sul risultato ha lo stesso ordine di grandezza dell’errore (massimo) sui dati.

Iniziamo con la *moltiplicazione:*

![Image on page 12, not described yet](images/d98c82d169d1.webp)

Usando la stessa tecnica di stima che si usa per dimostrare che il limite del prodotto di due successioni o funzioni è il prodotto dei limiti, aggiungendo e togliendo a numeratore ad esempio ˜xy.

![Image on page 13, not described yet](images/45e8eaf58c92.webp)

![Image on page 13, not described yet](images/750f86ceed82.webp)

![Image on page 13, not described yet](images/183375693163.webp)

Usiamo quindi la *disuguaglianza triangolare* per operare correttamente questa stima otteniamo:

![Image on page 13, not described yet](images/0215343c1a1a.webp)

La moltiplicazione è *stabile*, perché l’errore relativo sul risultato è maggiorato da una quantità che è dello stesso ordine di errore sui dati. Siccome x≈~x, qualitativamente:

![Image on page 13, not described yet](images/faca2a98d8e7.webp)

![Image on page 13, not described yet](images/9e14973ec030.webp)

Per esprimere questo fatto possiamo usare la notazione:

La stima quindi, grazie anche alla *disuguaglianza triangolare* diventa:

![Image on page 13, not described yet](images/c8925ac485bf.webp)

Passiamo ora alla *divisione*, essendo che è la moltiplicazione del reciproco, basta analizzare la stabilità dell’ordine di reciproco. Quindi:

![Image on page 13, not described yet](images/d68925de0c0f.webp)

Assumendo che l’errore relativo sia minore di 1, situazione ragionevole. Usando la stima da sotto nella disuguaglianza triangolare (usandola nel senso opposto, cioè):

![Image on page 13, not described yet](images/eac3e961bc13.webp)

avremo:

![Image on page 13, not described yet](images/f3ef05882ce5.webp)

![Image on page 13, not described yet](images/71be439fca78.webp)

L’ordine del reciproco ha stabilità, in quanto anche qui maggiorato dall’errore su “y”, considerando che l’errore relativo è \<= 1. Parliamo quindi di *addizione* e di *sottrazione*.

Andremo quindi ad analizzare gli errori sui dati della somma algebrica “x + y”.

![Image on page 14, not described yet](images/7b5f7029fda0.webp)

Attenzione che i pesi dipendono “x” e da “y”, ma non dipendono dagli errori, avendo inoltre ragionato con una somma pesata degli errori sui dati con pesi ω1 ed ω2.

Per quanto riguarda l’addizione avremo (considerando che nell’addizione i pesi sono \<= 1):

![Image on page 14, not described yet](images/b9e9eacc0783.webp)

Nel caso invece della *sottrazione* avremo che \|x + y\| \< \|y\|, quindi max {w1, w2 } \> 1, quindi la sottrazione può farci perdere precisione, ma quanta?

Può succedere che \|x\| e \|y\| siano molti vicini in termini relativi, cioè che \|x + y\| \<\< \|x\|, \|y\| ed in queste situazioni i pesi w1, w2 sono \>\> 1 e la sottrazione diventa instabile.

I casi instabili quindi non sono quelli in cui \|x + y\| è “piccolo”, ma quelli in cui è piccolo rispetto a \|x\|, \|y\|. Ad esempio, sono analoghi:

![Image on page 14, not described yet](images/583be99ced52.webp)

Detto a parole, due numeri dell’ordine delle unità che distano di qualche milionesimo sono altrettanto vicini, in termini relativi, a due numeri dell’ordine del milione che distano di qualche unità.

Da questo si può notare che la sottrazione è potenzialmente instabile (questo non accade sempre comunque). Se \|x\|ed \|y\| sono *distanti* in termini relativi, la sottrazione perde *poca* precisione; se invece gli stessi sono *vicini* si perderà *molta* precisione (definito anche come *cancellazione numerica*) e ci può portare ad un algoritmo instabile. Si fronteggia in 2 modi:

1) cercare di riscrivere espressioni ed algoritmi in modo tale da evitare sottrazioni instabili (ad esempio nella formula risolutiva delle equazioni di secondo grado, aggirabile riscrivendo la formula con una semplice

```
manipolazione algebrica);
```

2) aumentando la precisione in funzione della grandezza di w1 e di w2.

In campo sperimentale, quindi, questo aumenta la precisione, andando ad un sistema floating point a precisione estesa. Si consideri questo esempio per fissare le idee:

![Image on page 15, not described yet](images/9968bd417e54.webp)

*Alcuni commenti:* 2(−50) non è un numero macchina, in base 2, e con 1 + 2(−50) avrò 51 cifre significative, ma ne ho 53 a disposizione. Dato che si moltiplica 0, va bene e non si fa influenzare dall’arrotondamento.

Nel caso invece di 1 + 2(−53)arrotonderei ad 1 ed il risultato verrebbe 0, in quanto, similmente a prima, avrei bisogno di 54 cifre significative.

#### Lezione 5 – Esempi di instabilità della sottrazione

Nella scorsa lezione abbiamo analizzato la risposta delle operazioni aritmetiche agli errori sui dati. In particolare, dati x ed y in R, ed ~x circa x , ~y circa y, l’errore può essere espresso dalla disuguaglianza:

![Image on page 15, not described yet](images/8a730bedfb50.webp)

I pesi w1 e w2 sono maggiori di 0 i quali possono dipendere da x,y (ma non dagli errori). Nel caso delle altre operazioni (moltiplicazione, divisione, addizione), w1 e w2 sono circa 1 oppure \<= 1, dunque sono considerate *stabili*. Nel caso della sottrazione i pesi:

![Image on page 15, not described yet](images/5a0ecb7679ff.webp)

Se avessimo \|x\| = −\|y\| possono essere invece grandi. Questo accade in particolare se x ed y sono vicini in termini relativi, rendendo l’operazione di sottrazione instabile e distruggendo completamente il risultato rendendolo privo di significato (quando w1, w2 \> max{1/εx , 1/εy} ), attendendosi un errore relativo \> 100%.

Noi ci focalizzeremo su errori relativi, lavorando su sistemi floating point in base 10.

Alla luce di queste considerazioni, seguono esempi che dimostrano l’instabilità della sottrazione.

Esempio 1

Si consideri **F** (10, 4, L, U) (rappresentando con L ed U numeri da noi scelti), con x = 0.10016 ed y = −0.10012. Allora ~x = 0.1002 (espressi entrambi come fl(4), arrotondamento a 4 cifre FP) ed ~y = −0.1001.

Eseguendo l’operazione macchina è:

![Image on page 15, not described yet](images/ec08c2316f86.webp)

Invece x+ y= 4 ∗10(−5) e l’errore relativo sarà:

![Image on page 15, not described yet](images/9d65d5d50754.webp)

Si vede come avremo una perdita di precisione di ben 3 ordini di grandezza. Il problema è dai numeri scelti, dato che sono estremamente vicini tra di loro, con \|x\| ed \|y\| che sono circa 10(−1) per ordine di grandezza. Infatti, se 15 calcoliamo i pesi:

![Image on page 16, not described yet](images/ce6a34991528.webp)

dove analogamente anche w2 è circa 2500.

I fattori di amplificazione degli errori sono nell’ordine di 10(3) e spiegano perché l’errore superi il 100%: si considera inoltre che questi fattori siano \> 1/εr. Se avessimo avuto una cifra di mantissa in più non occorreva neppure arrotondare.

Esempio 2

Considerando invece **F**(10,8,L,U) con t= 8 ed εr = 10(−7)/2

Vogliamo calcolare in floating point la somma algebrica a + b + c, dove (si guardi soprattutto l’ordine di grandezza più che i numeri in sé):

![Formula, read automatically: a = 0.23371258 ∗10(−4), b = 0.33678429 ∗10(2) e c = −0.33677811 ∗10(2)](images/4175475c2f36.webp)

Il risultato della somma sarà: 0.64137126 ∗10(−3)

Tuttavia non vale la proprietà associativa, come si vede da:

![Image on page 16, not described yet](images/100190b586e4.webp)

Si verifica inoltre che *I* è diverso da *II* e si verifica che l’arrotondamento vero di *II* è fl(8)(a+ b+ c).

Il risultato è quindi il meglio ottenibile da un’aritmetica floating point, con l’errore relativo di *I* dato da:

![Image on page 16, not described yet](images/08ca8853f098.webp)

La perdita di precisione perde ben 4 ordini di grandezza, con un fenomeno di cancellazione di cifre significative, rispetto ad εr = 10(−7)/2.

Ora calcolo l’ordine di grandezza dei pesi:

![Image on page 16, not described yet](images/c542d1a9082d.webp)

e anche qui analogamente w2 è circa 50000.

Nell’espressione di calcolo *II non ci sta perdita di precisione*: la spiegazione sta nel fatto che i numeri a, b, c entrano con 8 cifre significative e non occorre arrotondarli, cioè εa = εb = εc = 0 quindi la sottrazione “b+c” non perde precisione (invece ne perderebbe se b oppure c fossero arrotondati).

Nel caso invece della prima espressione, si ha un arrotondamento che, come si vede dal valore del peso, ben influisce sul risultato. *In generale in una sottrazione basta che uno dei due dati possegga errore e si perde precisione*, come nel caso della prima espressione appena descritto*.*

Esempio 3

Si consideri la funzione seguente (dove f(x) coincide (≡) con 1):

![Image on page 16, not described yet](images/a34d120e7518.webp)

dove il Matlab esegue le operazioni in questo modo, avendo poi:

![Image on page 17, not described yet](images/bc7bad13761e.webp)

dove l’errore relativo nel calcolo è maggiore dell’11%, con la differenza tra 1 e 1.11.

Anche qui, 1 e (1 + x) sono estremamente vicini, con il secondo che viene arrotondato, mentre il primo no. Questi piccolissimi errori di arrotondamento *vengono però amplificati dal peso w1* nella sottrazione (1 + x) −1, x=

![Formula, read automatically: 10(−15).](images/103a249090c9.webp)

Calcoliamo poi:

![Image on page 17, not described yet](images/37ad5d86df5f.webp)

Nel caso invece della sottrazione (1 + x) – 1 con x= 2(−50) è sempre dell’ordine di 10(15) e quindi il risultato sarà esattamente uguale ad 1, perché sia 2(−50) che 1 + 2(−50) sono entrambi reali-macchina in base 2, pertanto non vengono arrotondati e anche il fattore di amplificazione non ha effetto.

Esempio 4

Consideriamo un’equazione di secondo grado del tipo

![Image on page 17, not described yet](images/ecd26e37a3cd.webp)

az(2) + bz+ c= 0, dove sappiamo che le soluzioni si calcolano come:

*Attenzione*: in aritmetica floating point la radice viene sempre arrotondata, dato che in essa vi è sempre un errore, dipendente sempre dal peso nel caso della sottrazione.

Prendiamo in oltre per semplicità *b* \> 0, con la sottrazione ∆(1/2) −b il primo dato sicuramente affetto da un errore al massimo dell’ordine della precisione di macchina, considerando che nella sottrazione si perde precisione a causa di ∆(1/2), già arrotondata di per sé e accade quando vicina a “b” in termini relativi.

Posti quindi x come ∆(1/2) e y = − b, avremo:

![Image on page 17, not described yet](images/5b8e007167eb.webp)

![Image on page 17, not described yet](images/0bf6aadf85f1.webp)

Possiamo quindi perdere molta precisione, ma successivamente basterà arrotondare la sottrazione. Quindi appunto la soluzione z+ subisce fortissimi arrotondamenti e perdita di precisione a causa del rapporto che può diventare molto grande.

Ulteriore esempio z(2) + 100z − 1 = 0, con un ∆ = 10004 , arrotondato poi a 10000 (avendo 0.10004 ∗10(5)). Quindi viene calcolato ∆(1/2)= 100. Le soluzioni portano quindi ad un possibile errore relativo del 100%.

Per effetto dei coefficienti di amplificazione (quindi si vede come siano i pesi a determinare, oltre all’operazione stessa, la precisione del risultato, influenzati dall’algoritmo di calcolo).

![Image on page 17, not described yet](images/8c5f9afcee9d.webp)

Consideriamo poi un ulteriore esempio:

![Image on page 18, not described yet](images/e1d1d36ad524.webp)

Commettiamo un errore dello 0.01%, errore che potrebbe essere comunque accettabile in molti contesti applicativi, ma è 2000 volte più grande della precisione di macchina (poteva esserlo fino a 5000 volte, ma va tenuto presente che la precisione di macchina è una soglia massima e che gli errori relativi sono di solito più piccoli di essa). Anche qui la perdita dei tre ordini di grandezza proviene dall’influsso ricevuto dai pesi stessi. Facciamo un altro esempio considerando:

![Image on page 18, not described yet](images/26e16ee2c6a3.webp)

con un errore relativo totale, addirittura del 100%.

![Image on page 18, not described yet](images/c4ba6109dbc3.webp)

Si vede quindi che la formula delle equazioni di secondo grado sia molto instabile. Invece:

![Image on page 18, not described yet](images/76fd4623b07a.webp)

![Image on page 18, not described yet](images/cd10e4d9dab3.webp)

usando una formula stabile eliminando la sottrazione:

![Image on page 18, not described yet](images/22fd1f90a955.webp)

avendo poi una formula stabilizzata, ottenuta combinando operazione stabili (non sempre è possibile eliminare la sottrazione):

```
La perdita di precisione quindi non è completamente eliminabile, data anche la sottrazione nel caso b(2) – 4ac;
```

tuttavia può essere approssimata grazie all’uso di un algoritmo che cambia l’ordine d’errore delle soluzioni stesse, avvicinandolo all’errore relativo.

#### Lezione 6 - Propagazione degli errori, condizionamento delle funzioni

Ci interessa in questa lezione l’effetto degli errori di arrotondamento su una variabile generica e la costruzione di un algoritmo iterativo che sfrutta una successione convergente alla quantità approssimabile.

Qual è l’effetto sul valore di *f* della variabile indipendente *x*?

Consideriamo quindi una funzione dove I è intervallo, con ~x ≈ x, x ≠ 0, con il solito errore relativo εx.

![Image on page 19, not described yet](images/7ab774bfc859.webp)

Il cosiddetto *cond* rappresenta *l’indice di condizionamento* di f in x ed è la quantità che misura la risposta della funzione ad errori e quantifica l’amplificazione dell’errore sulla variabile.

Generalmente il condizionamento viene definito come riguarda il rapporto tra errore commesso sul risultato di un calcolo e incertezza sui dati in ingresso. Abbiamo il primo esempio di *problema instabile*, definibile in modo empirico e non formale. Cominciamo quindi dal considerare:

![Image on page 19, not described yet](images/93c8ca577ac1.webp)

Questa è la funzione costante 1, che risponde in modo ottimale agli errori su *x*, dato che ovunque vale 1 e l’errore relativo vale 0. In aritmetica floating-point il calcolo è instabile se usiamo la formula scritta nel modo di prima. Per x → 0, il peso w1 tende a +∞, a causa della piccolezza di \|x\|, crescendo la sottrazione ma avendo condizionamento ottimale.

Attenzione però: in sé *la funzione è perfettamente stabile*, tuttavia *è l’algoritmo ad essere instabile*.

Quello appena analizzato è un caso limite, ma ora diamo esempi di casi meno estremi:

![Image on page 19, not described yet](images/5e216fef0b91.webp)

![Image on page 19, not described yet](images/3a3172049cd8.webp)

![Image on page 20, not described yet](images/e027b4424956.webp)

dove il condizionamento (con qualche passaggio algebrico):

![Image on page 20, not described yet](images/a361d4734525.webp)

Avremo quindi che la funzione è ben condizionata, avendo che *condf(x)* → 2.

La formula di calcolo è quella che fa perdere precisione; sfrutteremo il solito trucco per rendere la funzione ed il calcolo stesso stabile, creandosi un altro algoritmo stabile.

Ciò vale quando x è piccolo in modulo, quindi x ≈ 0.

Tuttavia il calcolo sull’espressione:

![Image on page 20, not described yet](images/c60b83502d1f.webp)

è *stabile* nella sottrazione *interna* alla radice, *instabile* invece nella sottrazione *esterna*.

Questo succede perché, per x → 0, i numeri si allontanano in termini relativi e si vede da:

![Image on page 20, not described yet](images/1d324c203e4c.webp)

La formula quindi si stabilizza per x ≈ 0:

![Image on page 20, not described yet](images/ebf1587cbbe9.webp)

Questo succede perché tutte le operazioni coinvolte sono stabili e la funzione in sé strutturalmente risponde agli errori sulla variabile, che non dipende da come è scritta (quindi qual è l’algoritmo di calcolo) ma solo dall’indice di condizionamento *condf(x)*.

Dunque sta a noi scegliere un algoritmo stabile nel caso di una funzione ben condizionata e quindi errori piccoli, come arrotondamenti, possono dare grossi errori nei risultati.

Ci si aspetta che se una funzione sia ben condizionata, *condf(x)* non sia grande. Questo accade ad esempio:

![Image on page 20, not described yet](images/00b8e92cb75a.webp)

Viceversa, se una funzione è instabile ci aspettiamo che gli algoritmi siano a loro volta instabili.

Tutti questi concetti sono quindi empirici, perché ragioniamo in termini puramente astratti.

Nel caso sottostante ci si aspetta di avere errori, avendo una funzione in sé mal condizionata:

![Image on page 21, not described yet](images/deb3bd3d91c1.webp)

In questa seconda parte, abbiamo il calcolo di una successione che *converge* alla quantità che vogliamo approssimare tramite un *algoritmo iterativo*.

Affrontiamo quindi il calcolo di π in un sistema floating-point a 64 bit con un errore della precisione di macchina (avendo 15 cifre corrette nell’interfaccia in base 10).

Consideriamo quindi due successioni convergenti a π.

![Image on page 21, not described yet](images/e467a1984eb8.webp)

La prima si può ottenere dal fatto che la cosiddetta serie armonica ha come somma:

![Image on page 21, not described yet](images/23ee6061af27.webp)

Detta poi la somma come 1/k(2), avremo:

Il calcolo della serie anche qui è stabile perché coinvolge solo operazioni stabili, ma la successione sotto radice è inutilizzabile per calcolare π con grande precisione, dato che la successione in sé converge lentamente. Per il criterio di confronto integrale con serie:

![Image on page 21, not described yet](images/63b9e84048c9.webp)

![Image on page 21, not described yet](images/2e9b99aaa5ca.webp)

schematizzato poi da:

![Image on page 21, not described yet](images/f7c603145f98.webp)

Avremo quindi una stima approssimata con:

Per approssimare quindi correttamente l’errore in precisione macchina, dovremmo sommare 10(16).

Nel caso invece di una successione definita per ricorrenza, cosiddetta “successione di Archimede”, avremo che il limite della successione per x → ∞ tende a π.

Mostriamo quindi com’è fatta questa successione (nota: il prof ha corretto qui e mette x2 e non x0)

![Image on page 21, not described yet](images/0875f23d473d.webp)

Calcolando in Matlab l’errore relativo in scala logaritmica e ciclando in maniera regolare, ottiene in maniera grafica:

![Image on page 22, not described yet](images/34890fb91b41.webp)

L’errore decresce linearmente fino a circa 10(−10) dopodiché comincia a crescere, dato che la successione con lo schema descritto comincia ad allontanarsi da π, avendo poi un decadimento esponenziale, come si vede da qui:

![Image on page 22, not described yet](images/bb0dfb1f2a68.webp)

Dunque l’algoritmo è instabile e questa instabilità, da un certo *n* in poi, distrugge la convergenza della successione.

![Image on page 22, not described yet](images/5231dcb3f907.webp)

Di fatto la prima sottrazione risulta stabile perché an è un infinitesimo, invece la seconda (quella ad esponente a destra) diventa sempre più instabile al crescere di n, avendo una rapida convergenza ad 1.

Il peso w2 di questa sottrazione sarà sicuramente affetto da errore (dato dalla radice a numeratore), in cui:

![Image on page 22, not described yet](images/47c6cc06a145.webp)

![Image on page 22, not described yet](images/859a4c64a4dd.webp)

che sarà circa →

La stima dell’errore è dato da una combinazione della convergenza e la stabilità in questo modo:

![Image on page 22, not described yet](images/0ed70cc7b390.webp)

![Image on page 22, not described yet](images/5a777ed8631c.webp)

e l’errore \|π – xn\| è legato alla *convergenza teorica*, avendo: mentre l’altro \|xn-~xn\| è legato alla *stabilità dell’algoritmo* che implementa il metodo.

![Image on page 22, not described yet](images/9a224c32088b.webp)

Il termine esponenziale sovrasta e allontana la successione dal valore calcolato; tuttavia accade che l’errore diventi costante quando an è molto piccolo, ~xn = 0 e l’errore è del 100%. Inoltre:

![Image on page 23, not described yet](images/266736c9bbfc.webp)

![Image on page 23, not described yet](images/9dad704d428e.webp)

Dunque l’iterazione viene scritta (due formule coincidenti, ma in

FP la seconda è stabile, la prima fortemente instabile):

Nel grafico degli errori presente sopra la successione stabiilizzata ha un errore coincidente con quello della successione, finché in quest’ultima si innesca l’instabilità distruttiva, stabilizzandosi poi sotto l’ordine della precisione di macchina, dato che si comincia a dominare sugli errori di arrotondamento.

Questa cosa detta si vede in termini formali dalla stima sottostante (dove ci aspettiamo che per *n* abbastanza grande, ci aspettiamo che il secondo addendo dell’ultima somma sia dominante nell’errore:

![Image on page 23, not described yet](images/68b3b3718b37.webp)

#### Lezione 7 – Costo computazionale degli algoritmi numerici

Partiamo da due concetti base del calcolo numerico:

- *convergenza*, dove la maggior parte dei metodi numerici prevede la costruzione di una successione (di somme parziali oppure insieme di oggetti, come vedremo) che converge in senso opportuno ad un oggetto limite, oggetto a cui approssimare. Si tratta di un processo infinito che va fermato e prefissato intorno ad un limite, determinato da una certa tolleranza.

Lo schema tipico che viene seguito è: *errore(n)/ en = \|xn – L\| \<= stima(n) \<= tolleranza(ε)* dove la successione *xn* tende ad L per n -\> ∞

- *stabilità*, in tutti gli algoritmi numerici, anche quelli che fanno a priori un numero finito di passi (come alcuni algoritmi ad es. il metodo di eliminazione di Gauss), vengono introdotti errori durante il processo di calcolo, come errori di arrotondamento/di misura dei dati o anche dovuti all’uso di un algoritmo secondario che fornisce all’algoritmo primario dei risultati approssimati da elaborare. Cerchiamo quindi algoritmi che siano sia *convergenti* che *stabili*.
- *efficienza*, in cui cerchiamo gli algoritmi con basso costo computazionale (qui parlando di costo a *parità di* *errore*, perché si sa che il risultato non è mai esatto, poiché approssimato ad una certa tolleranza). Ad esempio l’algoritmo di Archimede stabilizzato è molto efficiente, riducendo la soglia esponenziale che ci sarebbe normalmente.

Per calcolare la complessità computazionale, consideriamo quindi due parametri:

- *numero/\# di flops* (floating point operations, operazioni in virgola mobile)
- *tempo di calcolo* in merito alle singole operazioni eseguite. I processori puntano ad una potenza di calcolo che si aggira sui Petaflops, la tecnologia agli Exaflops. Questo è il parametro più importante e dipende dal tipo di macchina e di processore/memoria che si sta usando.

Il tempo di calcolo è influenzato anche dalla velocità dei flussi di dati tra le varie parti della macchina (*machine* *dependent*). Il numero di flops invece è *machine independent*, dando quindi una misura parzialmente incompleta ma universale. L’effetto dei flussi di dati viene mostrato con un esempio semplificato. Ad esempio l’accesso veloce alla memoria centrale che prelevano dati più velocemente di quanti ce ne siano. Si cerca di minimizzare i flussi di dati e assumiamo un modello molto semplice:

*PROCESSORE* → *MEMORIA CENTRALE (RAM)* → *HARD DISK* e supponendo di dover fare un prodotto di due matrici, con il vincolo che nella memoria centrale si può memorizzare solo 1 matrice e qualche vettore di dimensione n, ma non due matrici. Definiamo come “float” un reale macchina e, prendendo come esempio una RAM da 8 GB, possiamo memorizzare circa 1 miliardo di floats, avendo 8 bytes. Se avessimo un numero troppo grande (ad es. in questo caso 30000), nella RAM, non ci stanno entrambe le matrici e una di queste deve essere memorizzata nell’hard disk, così come la matrice prodotto.

![Image on page 24, not described yet](images/1c19e6041579.webp)

Ricordiamo che: cioè prodotto riga/colonna in una matrice, ha un costo cubico, avendo infatti un costo quadratico di prodotti riga/colonna, n prodotti ed n – 1 somme algebriche. Qui avremo asintoticamente 2n(3) come costo del calcolo misurato in floats.

Possiamo costruire la matrice C per righe e, man mano che le costruiamo, le memorizziamo nell’hard disk. Per ogni riga dobbiamo spostare dall’hard disk alla RAM tutte le colonne, viceversa invece con la riga risultato.

Naturalmente, non è il modo migliore di procedere, osservando in generale che il prodotto matrice-vettore è combinazione lineare delle colonne e della matrice che ha per coefficienti gli elementi del vettore, scritta così in notazione vettoriale:

![Image on page 24, not described yet](images/c17795ae44a5.webp)

Costruendo invece la matrice per colonne, ogni colonna di B viene spostata una volta sola, rispetto a prima dove si doveva forzatamente spostare tutto. Il flusso dei dati si riduce a 2n floats, miglioramento sostanziale anche sul tempo di calcolo.

Non ci occuperemo di algoritmi che elaborano grandi masse di dati, ma faremo esempi di confronti di algoritmi che risolvono lo stesso problema con casi computazionali diversi.

Prendiamo vari esempi:

*Esempio 1: calcolo del valore di un polinomio*

Per esempio prendiamo:

![Image on page 24, not described yet](images/7cb74bbfbc62.webp)

in cui si vuole calcolare il valore di p in un punto e l’idea è di usare un ciclo *for* dipendente dal grado *n* del polinomio, prendendo i monomi e sommandoli linearmente così:

![Image on page 24, not described yet](images/7561ee758285.webp)

avendo costo c(n) = 3n flops. Possiamo procedere in altri modi però, ad esempio con un polinomio di grado 3:

![Image on page 24, not described yet](images/34247a0ea8c2.webp)

Qui le potenze non appaiono esplicitamente, ma sono implicite nella rappresentazione. Quindi in generale, dando la sottostante rappresentazione dove non si calcolano le potenze:

![Image on page 25, not described yet](images/cff2480453ef.webp)

![Image on page 25, not described yet](images/4411949018c2.webp)

avremo come costo:

Non dovremo calcolare le potenze di x, con un costo dato da:

![Image on page 25, not described yet](images/a89d191bb95c.webp)

Lo *speedup*/guadagno dell’algoritmo 2 è (abbattendo il numero di moltiplicazioni, basato sullo schema di Horner):

*Esempio 2: calcolo di una potenza ad esponente intero*

Il problema è il calcolo di an, dove sappiamo che la potenza è definita come la moltiplicazione *n* volte di “a” e il costo computazionale è n – 1.

È possibile però, diversificare, considerando che se n è potenza di 2, n = 2n, si può calcolare an facendo solo m moltiplicazioni.

Per capirlo prendiamo n = 16 = 24

![Image on page 25, not described yet](images/7c29c63d9e7c.webp)

![Image on page 25, not described yet](images/d2993bf43461.webp)

dove a^(2m) si calcola con m = log2(n) moltiplicazioni.

Se x non fosse una potenza di 2, la rappresentazione sarebbe:

![Image on page 25, not described yet](images/0abf45d0fe9f.webp)

Usando poi la proprietà delle potenze:

![Image on page 25, not described yet](images/6487f5dd791b.webp)

con ad esempio:

![Image on page 25, not described yet](images/56496416ba04.webp)

Quindi m= \[log2(n)\] moltiplicazioni per calcolare a(2), a(4), . . . , a(2m) e nella produttoria c’è un numero di moltiplicazioni uguale al numero di cifre 1 nella codifica binaria – 1.

![Image on page 25, not described yet](images/cdca51aa212d.webp)

Quindi lo speed up minimo sarà:

![Image on page 26, not described yet](images/3ad57247111c.webp)

Lo speedup è comunque notevole, essendo proporzionale a n/log(2)\[n\].

Per fissare le idee, a(100) richiederebbe 99 moltiplicazioni con l’algoritmo 1 e solo 8

![Image on page 26, not described yet](images/441b1c56cc44.webp)

moltiplicazioni con l’algoritmo 2. Lo speedup (dato proprio da 99/8) è circa 12.4.

Si potrebbe invece pensare che per calcolare an sia di considerarlo come usando algoritmi veloci.

Parliamo ora di funzioni, con *l’approssimazione della funzione esponenziale*, utilizzando la formula di Taylor centrata in 0, come ad esempio:

![Image on page 26, not described yet](images/5943a0f8fd16.webp)

![Image on page 26, not described yet](images/355ee8dc7548.webp)

L’errore relativo quindi commesso approssimando è:

![Image on page 26, not described yet](images/d3e57d208e1d.webp)

Il fattoriale ha una crescita estremamente rapida, mentre:

![Image on page 26, not described yet](images/0834ec7a94ec.webp)

Conseguentemente il calcolo di e(x) alla precisione di macchina è molto efficiente per x \<= 1 ma richiede un polinomio di Taylor di grado \> x per x \> 1.

![Image on page 27, not described yet](images/ebc25aa8bef1.webp)

Tuttavia sfruttando le proprietà della funzione esponenziale si può adottare il trucco:

Il calcolo quindi è stabile perché tutte le operazioni (addizioni/moltiplicazioni) sono stabili e, avendo t(18) che permette di avere un calcolo con errore relativo \< 1, la precisione macchina è già sufficiente per ottenere una buona precisione, sfruttando questa scalabilità della potenza rapida applicata sull’argomento dell’esponenziale. Grazie a questa “furbata” dell’approssimazione, si ha una stabilità della cosa e anche una buona efficienza, con basso costo computazionale.

### Capitolo 2: Soluzione numerica di equazioni non lineari

#### Lezione 8: Introduzione alla soluzione numerica di equazioni non lineari, metodo di bisezione

Ci occuperemo del calcolo approssimato della soluzione numerica di equazioni non lineari, trattando sia zeri di funzione (*f(x) = 0*) ed equazioni di punto fisso (*x = φ(x)*)

In entrambi i casi daremo condizioni sufficienti per esistenza ed unicità della soluzione in un certo intervallo. Ricordiamo a tale scopo, un fondamentale teorema:

![Image on page 27, not described yet](images/04461afa5cad.webp)

Togliendo una delle ipotesi, la condizione restante non basta a garantire l’esistenza degli zeri, dato che può cambiare segno ed avere un salto.

Diamo due classiche condizioni sufficienti per garantire l’unicità dello zero:

- f strettamente monotona (strett. crescente/decrescente in \[a,b\]
- f strettamente convessa/concava (f(a)f(b) \< 0 e C ∈ (a,b))

La monotonia è quindi legata al segno della derivata prima, con f che ha:

- derivata prima maggiore di 0 → f strettamente crescente
- derivata prima minore di 0 → f strettamente decrescente

La convessità/concavità, invece, sono legate al segno della derivata seconda, con f che ha:

- derivata seconda maggiore di 0 → f strettamente convessa
- derivata seconda minore di 0 → f strettamente concava

Dati i giusti richiami teorici, il *metodo di bisezione* consiste nell’applicazione del teorema degli zeri di funzioni continue, si assume che f ∈ C\[a, b\], f(a)f(b) \< 0 . Sappiamo intuitivamente che “uno zero sta qui dentro”, aggiungendo inoltre che grazie anche alle successive derivate, per una serie di teoremi, dimostro l’unicità effettiva della soluzione, iterando nell’intervallo \[a,b\]:

![Image on page 27, not described yet](images/79ee72d95cad.webp)

L’idea quindi è di calcolarsi il punto medio e se f(x0)=0 siamo su uno zero. Altrimenti avendo f(a0) e f(b0) hanno segno definito, f(x0) sarà discorde con uno solo dei due e quindi sicuramente ci sarà uno zero in (a0, x0) se f(a0)f(x0) \< 0 altrimenti ci sarà uno zero in (x0, b0) visto che f(x0)f(b0) \< 0 (sempre per il teorema degli zeri). Questo processo infinito, in generale, permette di costruire 3 successioni an, bn, xn tali che:

![Image on page 28, not described yet](images/f5af020090d7.webp)

La distanza dal punto medio, si vede facendo un disegno, non può superare la metà della lunghezza dell’intervallo disegnato \[an, bn\]. Iterando miglioriamo l’errore, intuendo la correttezza e l’idea di calcolo grazie al teorema dei due carabinieri, sapendo inoltre che le 3 successioni convergono ad uno zero ξ.

Tecnicamente quindi:

![Image on page 28, not described yet](images/9eb9dadb43af.webp)

Rappresenta quindi l’idea intuitiva che ho descritto poco fa.

Volendo garantire una certa tolleranza ε nel calcolo approssimato del vero ξ, risolviamo:

![Image on page 28, not described yet](images/cba3405d9d76.webp)

![Image on page 28, not described yet](images/307052dbf5df.webp)

Questa disuguaglianza decide a priori a quale iterazione fermarsi garantendo la tolleranza prendendo:

![Image on page 28, not described yet](images/affecd3b5e1b.webp)

Una stima data dal tipo e(n) \<= stima(n) è usualmente chiamata *stima a priori*. Spesso questo tipo di stima è definito sovrastima, non vicina all’errore effettivo ma ne dà solo un confine superiore.

Per avere una stima dell’errore più aderente, facciamo queste osservazioni:

![Image on page 29, not described yet](images/04ea9b220fc1.webp)

dicendo che “f è continua se e solo se il limite si può trasportare “dentro” la funzione”.

![Image on page 29, not described yet](images/e7776e538af8.webp)

Il succo di questa cosa sopra è il fatto di capire che la grandezza del residuo non è in sé un buon indicatore dell’errore, ma va opportunamente “pesata”. Per capirlo, vediamo i grafici seguenti:

![Image on page 29, not described yet](images/a7d5b6dec8dc.webp)

avendo nel primo caso un errore grande (con un residuo piccolo, quindi *sottostima* dell’errore), nel secondo caso l’errore è piccolo (con residuo grande, quindi *sovrastima* dell’errore).

Importante dire che una *sottostima* dell’errore è molto pericolosa perché potremmo fermare le iterazioni quando la successione non è ancora vicina alla tolleranza, avendo poi un *errore più grande della tolleranza.*

Una *sovrastima* invece genera un *incremento del costo computazionale*.

L’idea quindi fa notare che il residuo sottostima la funzione quando è “piatta”, mentre la sovrastima quando la funzione è “ripida”, variazione veloce intorno allo zero.

Ricordiamo il *teorema del valor medio/di Lagrange*, utile per introdurre il concetto di intorno pesato, quindi approssimabile:

![Image on page 29, not described yet](images/510930d141ae.webp)

![Image on page 30, not described yet](images/4f74263b273d.webp)

Osserviamo prima di dimostrare questa stima che:

- la rappresentazione dell’errore mostra che *l’errore è un residuo pesato*
- l’ipotesi che la derivata sia diversa da zero dice che lo zero è semplice, ovvero diversa da 0 quando calcolata in ξ. Diciamo quindi che i limiti delle successioni contenute, per il teorema della permanenza del segno:

![Image on page 30, not described yet](images/72d2224265da.webp)

Significa umanamente parlando che la successione sta dentro all’intervallo e che ci sta anche il limite della successione stessa, perché intervallo chiuso.

- dalla rappresentazione possiamo ricavare *stime a posteriori* dell’errore (utilizzando il residuo dopo aver prodotto xn tramite il calcolo).

*Dimostrazione della rappresentazione*

![Image on page 30, not described yet](images/018736aab5e2.webp)

*usando il teorema del valor medio,* e supponendo che xn \> ξ (l’altro caso è del tutto analogo), con α = ξ, β = xn*:* vedendo la successione come residuo ed eseguendo il calcolo.

Il teorema del valor medio non dice chi sia zn ma solo che esiste almeno un zn nell’intervallo. Ricaviamo quindi stime “pratiche” dell’errore, usando il residuo opportunamente pesato.

![Image on page 30, not described yet](images/1cdf28e35553.webp)

definita come “stima rigorosa” perché mi fermo sotto la soglia di tolleranza.

![Image on page 31, not described yet](images/83a35b165923.webp)

iii) Se invece *f’* non è vuota esplicitamente, va in qualche modo approssimata. Non sempre abbiamo una formula analitica di calcolo, perché *f* può provenire da altri calcoli, senza avere espressioni esplicite.

Se però sapessimo che *f* è derivabile, approssimiamo *f’* ad un rapporto incrementale:

![Image on page 31, not described yet](images/62a15c5da4d2.webp)

Detto kn il peso calcolato con uno degli approcci da 1 a 3 appena mostrati, siamo in grado di scrivere un *test di* *arresto* per il metodo di bisezione che combina stima *a priori* con la stima *a posteriori*.

![Image on page 31, not described yet](images/896ce791f7ef.webp)

Facciamo alcune considerazioni di carattere computazionale:

- il metodo di bisezione funziona con richieste analitiche e computazionali minime. La versione base con la stima a priori chiede solo che siano soddisfatte le ipotesi del teorema degli zeri (continuità e cambio segno agli estremi) e unicamente la possibilità di calcolare correttamente il segno di f(xn) (per cui è sufficiente un errore relativo \< 100%). Infatti in generale se:

![Image on page 31, not described yet](images/3af4716ba396.webp)

- mentre la stima a priori è decrescente, l’errore effettivo

![Image on page 31, not described yet](images/18093d6237dc.webp)

invece no in generale, come si vede da: dove la stima del residuo pesato è tendenzialmente più accurata, dimezzandosi “in media” su una parte di iterazioni.

Vediamo quindi l’esempio del calcolo di √2 alla precisione di macchina.

Consideriamo l’equazione algebrica f(x) = x2 − 2 = 0

Supponendo poi la funzione all’interno dell’intervallo C, derivabile infinite volte in R con derivate tutte continue, possiamo applicare il metodo di bisezione:

![Image on page 32, not described yet](images/3797345e8ada.webp)

![Image on page 32, not described yet](images/919947b99c92.webp)

![Image on page 32, not described yet](images/2b68da0e5664.webp)

vedendo che l’errore “in media” segue l’andamento della stima a priori, la sovrastima a volte di vari ordini di grandezza (picchi di errore verso il basso). D’altra parte la stima del residuo pesato è praticamente sovrapposta all’errore effettivo.

#### Lezione 9: Metodo di Newton (tangenti), convergenza e velocità di convergenza: parte 1

Come visto il metodo di bisezione è abbastanza lento e, come visto, la stima a priori cade in media ad ogni iterazione di un fattore 1/2; lo stesso fattore si ha pure nel caso di errore relativo.

Affinché l’errore relativo scenda di 1/10 abbiamo bisogno almeno di 3-4 iterazioni; con 50 iterazioni si arriva alla precisione di macchina..

Useremo un metodo molto più efficace, cioè il *metodo di Newton/metodo delle tangenti*, usando le tecniche del calcolo differenziale, pagando un prezzo dal punto di vista di richieste analitiche. L’idea del metodo è di linearizzare iterativamente l’equazione f(x)=0, sostituendo f ad ogni iterazione con la retta tangente del grafico, purché f sia derivabile, come visibile da:

![Image on page 32, not described yet](images/5d897c32b20d.webp)

Per trovare l’espressione analitica, calcoliamo lo zero della retta tangente nel punto x0, f(x0):

![Image on page 33, not described yet](images/d92151b81f65.webp)

È essenziale anche la posizione del valore iniziale in quanto, se scritto male, potrebbe far uscire dall’intervallo di definizione:

![Image on page 33, not described yet](images/375a57646829.webp)

In generale si cerca di ottenere l’intersezione della tangente:

![Image on page 33, not described yet](images/c33bb3de767a.webp)

dando noi un set di condizioni sufficienti, garantendo quindi la convergenza, con ipotesi di tipo geometrico, garantendo una convergenza globale (quindi importante che x0 sia nella zona giusta dell’intervallo).

Diamo poi il teorema di *convergenza del metodo di Newton con f’’ segno costante:*

![Image on page 33, not described yet](images/9f08ad54da6d.webp)

*Dimostrazione:*

Abbiamo 4 casi possibili in base al segno di f’’, dando per (1) e (2) una f strettamente convessa, in (3) e (4) f concava, 33 x0 scelto tra (ε, b\] in (1) e (3), x0 scelto tra \[a, ε) in (2), (4).

![Image on page 34, not described yet](images/dac4d1ebc4ed.webp)

Non è escluso che la derivata cambi segno, ma l’importante è che sia *la derivata seconda a non cambiare di segno.* Trattando il caso, con gli altri casi la dimostrazione è totalmente analoga.

![Image on page 34, not described yet](images/bedab5e53851.webp)

![Image on page 34, not described yet](images/142ab86f7e50.webp)

![Image on page 34, not described yet](images/2dcb48dbe9a0.webp)

La lettera η corrisponde ad “eta”, mentre la lettera ξ corrisponde a “csi”

![Image on page 35, not described yet](images/6521289ba32a.webp)

Di fatto η convergerà a ξ in quanto lo 0 è unico, avendo dunque ξ che equivale a *inf* e *sup* per il calcolo del limite della successione.

![Image on page 35, not described yet](images/42d8ee1f580e.webp)

Oltre al discorso della convergenza anche con condizioni meno forti (chiamata “*locale*”), l’altro punto di forza è la *velocità di convergenza*. Calcoliamo quindi radice di 2 con la bisezione e con Newton.

Qui sono soddisfatte le ipotesi del teorema degli zeri, avendo inoltre derivata prima finita e derivata seconda positiva. Abbiamo quindi una sequenza di iterazioni sapendo che in doppia precisione:

![Image on page 35, not described yet](images/da46225c72ef.webp)

![Image on page 35, not described yet](images/c6e056a8dd5f.webp)

con il numero di cifre decimali corrette che aumenta di 1 ogni 3/4 iterazioni, avendo poi con 50 iterazioni almeno 16 cifre corrette.

Tutte le cifre corrette sono ricavate dalle tangenti.

![Image on page 36, not described yet](images/e7d32023b13d.webp)

Di fatto il numero di cifre decimali corrette raddoppia ad ogni iterazione, mostrando che Newton converge più che esponenzialmente. Dal punto di vista dei grafici di errore, abbiamo un grafico *superesponenziale*, con una curva che va rapidamente alla precisione di macchina, rispetto invece ad una convergenza esponenziale:

Vediamo quindi come decade la relazione di errore. Diamo inoltre il *teorema della velocitò di convergenza* *del metodo di Newton:*

![Image on page 36, not described yet](images/7fc120f8205a.webp)

Prima di dimostrare diciamo che:

![Image on page 36, not described yet](images/85305a0c924b.webp)

*Dimostrazione*

Usando poi Taylor centrata in x0 con resto del secondo ordine in forma di Lagrange:

![Image on page 36, not described yet](images/59e938cf5edd.webp)

Importante: Vianello dice di mettere i moduli nell’esecuzione delle stime dato che è una cosa spesso sbagliata agli esami.

![Image on page 36, not described yet](images/6ff5a0681b03.webp)

La successione poi è limitata, si vede, poi applicando Weierstrass (quest’ultimo dice che se la funzione è continua esiste almeno un punto di massimo/minimo assoluto nell’intervallo \[a,b\]):

![Image on page 37, not described yet](images/45878425a906.webp)

Operiamo poi il confronto con la bisezione, avendo una relazione di tipo *quadratico*, *con un errore* al passo n+1 *maggiorato* da una quantità *proporzionale al quadrato dell’errore al passo n*.

![Image on page 37, not described yet](images/cff42a89f105.webp)

*La relazione è:*

![Image on page 37, not described yet](images/37af4f8516d4.webp)

osservando che: successivamente:

![Image on page 37, not described yet](images/af0094f235b1.webp)

Confrontiamo quindi con il metodo di bisezione e, prendendo θ=1/2.

![Image on page 37, not described yet](images/d8328932f102.webp)

Quindi il theta è stato scelto per fare un confronto con la bisezione, dimostrando che la differenza è molto grande data dalla crescita esponenziale dell’esponente presente, sapendo che si innesca una riduzione rapidissima dell’errore con quadrati successivi, detta convergenza quadratica.

#### Lezione 10: Metodo di Newton: convergenza locale, test d’arresto, esempi e metodi di linearizzazione (parte 2)

Partendo dal risultato dell’altra volta del metodo di Newton, fa capire che il metodo converge più che esponenzialmente.

![Image on page 38, not described yet](images/b36561aebe0b.webp)

Cosa succede invece quando x0 vale ce0 \< 1?

![Image on page 38, not described yet](images/e040a2108368.webp)

Di fatto non entriamo nei dettagli della dimostrazione della cosa qui sopra, infatti si dimostra che 1/c sia decrescente e ci sarà convergenza con la precedente.

![Image on page 38, not described yet](images/32d116a85659.webp)

Il metodo quindi è veloce e basta che la funzione sia di classe 2 e abbia f’ ≠ 0 in un intorno di ε, sapendo che è sempre soddisfatta la seconda ipotesi del set di condizioni se lo 0 è semplice.

Diamo quindi la definizione precisa di ordine di convergenza:

![Image on page 39, not described yet](images/6fbfac8699a0.webp)

Nel caso p=1 abbiamo una convergenza almeno lineare e quindi resta minore di 1. Analogamente, sapendo che la derivata seconda ha ordine avendo limite:

![Image on page 39, not described yet](images/57eecfd14ccd.webp)

Se ci sta convergenza, necessariamente L\<=1.

![Image on page 39, not described yet](images/d9a565400c30.webp)

Di fatto il metodo di Newton, per definizione di ordine di convergenza, permette di dire che l’ordine è almeno p=2 per zeri semplici, perché sappiamo che en+1 \< cen2, infatti:

![Image on page 39, not described yet](images/0d3c59b73818.webp)

Quindi sappiamo anche che la bisezione in media si comporta come un metodo di ordine p= 1 e costante asintotica L= 1/2. Per il metodo di Newton invece, quando lo zero non è semplice, l’ordine di convergenza di Newton scende a p= 1 con costante asintotica 1 – 1/m, poi usando Taylor:

![Image on page 40, not described yet](images/6d8fd6f37672.webp)

Significa quindi che l’errore decade di un fattore 1/2 in maniera abbastanza lineare.

![Image on page 40, not described yet](images/48e27002ad71.webp)

Spieghiamo quindi il calcolo del metodo di Newton applicato a √2

Quando si parla di cifre corrette, si parla dell’errore relativo come:

![Image on page 40, not described yet](images/29aaf8e5fb96.webp)

Dunque per c\|ξ\| \<= 1 ha un errore relativo al passo n+1 maggiorato dal quadrato dell’errore relativo al passo n, quindi che raddoppia. Le iterazioni di Newton portano ad avere tutte le cifre corrette eseguendo le operazioni macchina insieme:

![Image on page 40, not described yet](images/c86311aec407.webp)

Occorre saper stimare l’ordine di grandezza di f ed f’ almeno per n abbastanza grande, quindi col metodo di Newton diventa essenziale poter calcolare con accuratezza f(xn) e anche f’(xn), per eseguire correttamente la stima. Comunque il metodo di Newton non ha una stima a priori facile per arrestare le iterazioni e per usarla bene dovremo stimare\|f’\|ma anche il max di\|f’’\|.

Grazie a Newton possiamo sfruttare una semplice stima a posteriori, cosiddetto STEP \|xn+1 – xn\|

Il metodo di Newton quindi ha una buona stima per costruzione, nonostante lo step vada a 0 per n → ∞, avendo sempre per Newton:

![Image on page 40, not described yet](images/a2725d356a8c.webp)

Quindi per Newton lo step è per costruzione un residuo pesato, calcolato ad ogni iterazione. Ciò è dato dal teorema di convergenza globale (anche quello locale), dato che l’errore è decrescente (en+1 \< en) stabilizzandosi per: 40

![Image on page 41, not described yet](images/ae40a88d26a8.webp)

Questo approccio può essere utile come metodo ibrido ma affidabile, per fare alcune iterazioni partendo con un metodo veloce e adottando un controllo di convergenza, iterando il procedimento finché non entriamo in condizioni di convergenza rapida perché parte dell’intorno.

Siamo quindi interessati all’errore relativo, a meno che ξ = 0.

![Image on page 41, not described yet](images/0078d999738b.webp)

Per avere un test di arresto che funziona si usa di solito un test tipo:

La stima dello step quindi si comporta molto bene, come ad esempio nel calcolo di √2:

![Image on page 41, not described yet](images/93c0166b08f9.webp)

La curva dello step è parallela alla curva di errore, ma è slittata in avanti di 1, dovuto al calcolo del residuo pesato.

![Image on page 41, not described yet](images/21a8bc2d5e65.webp)

Seguono due esempi di applicabilità del metodo di Newton.

*Esempio 1: Metodo di Erone per le radici quadrate*

![Image on page 41, not described yet](images/6336877bc806.webp)

La sostanza è: si innesca una convergenza più che esponenziale e la cosa era già storicamente nota.

*Esempio 2: Applicazione del metodo di Newton a un’equazione trascendente*

Newton è applicabile quindi alle equazioni del tipo f(x)=0, osservando che anche le equazioni algebriche richiedono metodi numerici: è noto che gli zeri di polinomi di grado \>= 5 non sono calcolabili tramite radicali e anche le stesse equazioni di secondo grado richiedono il calcolo di √∆ fatto con un metodo approssimato. Consideriamo l’equazione trascendente f(x) = x – e-αx = 0

Osserviamo che f(0) \< 0 ed f(1) \> 0, quindi esisterà un ξ tale per cui f(ξ)=0.

Avremo inoltre che f’ \> 0 mentre f’’ \< 0 (rispettivamente strettamente crescente e strettamente concava).

![Image on page 42, not described yet](images/3c550dbce7ee.webp)

![Image on page 42, not described yet](images/a7405aa609a6.webp)

![Image on page 42, not described yet](images/ec901620df79.webp)

#### Lezione 11: Iterazioni di punto fisso, teorema delle contrazioni, convergenza locale, ordine di convergenza, Newton come iterazione di punto fisso

Partiamo enunciando il metodo delle corde (segmento che unisce due punti distinti di una curva) e delle secanti (cioè l’intersezione della retta tangente con l’asse delle ascisse), metodo che considera la derivata n-esima della funzione calcolata e utile per la linearizzazione nel calcolo di soluzioni numeriche, con calcolo della soluzione convergente. Andiamo quindi a scrivere semplicemente il coefficiente angolare, partendo appunto da:

![Image on page 42, not described yet](images/abb7e17e1274.webp)

![Image on page 43, not described yet](images/2edf5cb58e19.webp)

Entrambi i metodi hanno ipotesi di convergenza locale/globale, ma il metodo delle corde ha convergenza lineare, mentre quello delle secanti ha convergenza superlineare, avendo rispetto a Newton un rapporto incrementale (senza dover conoscere la derivata):

![Image on page 43, not described yet](images/a94857e965ba.webp)

in cui se per il teorema dei carabinieri converge, allora la secante si comporta come la tangente, dato dal valor medio e con estremo fisso:

![Image on page 43, not described yet](images/bbcfc710b647.webp)

dimostrando poi che l’ordine di convergenza arriva alla sezione aurea, con convergenza rapida nel caso utile (avendo p \> 1):

![Image on page 43, not described yet](images/0efe491538ba.webp)

Studiamo quindi equazione nella forma:

![Image on page 43, not described yet](images/0501d9401c96.webp)

Enunciamo quindi il “teorema delle contrazioni”, descrivendo come contrazione “una funzione da uno spazio metrico in sé stesso tale che la distanza tra l'immagine di due elementi qualsiasi dello spazio sia inferiore alla distanza degli elementi stessi”:

![Image on page 44, not described yet](images/e186fd692226.webp)

dando come osservazioni:

![Image on page 44, not described yet](images/1c51c99fd6e4.webp)

![Image on page 44, not described yet](images/deffe9f0427d.webp)

*Dimostrazione*

Essendo φ continua, dimostriamo l’esistenza di un punto fisso nell’intervallo \[a,b\] limitato, grazie al cambiamento di segno che garantisce che ci sia almeno un punto in esso contenuto:

![Image on page 45, not described yet](images/ab4edc7b6dce.webp)

ma avendo φ contrazione, l’unicità è assicurata.

![Image on page 45, not described yet](images/c4264ccef3d9.webp)

Diamo due osservazioni: nel teorema delle contrazioni, si ha una successione convergente a ξ ∈ I (con I chiuso) e si ha che con la dimostrazione scritta sopra si ottiene la stima a priori dell’errore:

![Image on page 45, not described yet](images/6ca9da9e6fbf.webp)

avendo le successioni che convergono tutte allo stesso limite, che è l’unico punto fisso di φ in I, con convergenza almeno lineare. si può anche avere una stima a posteriori, spesso più precisa della precedente, scrivendo (qui come al solito assumendo f sia derivabile):

![Image on page 46, not described yet](images/6ab6b7185567.webp)

1

Diciamo quindi che l’errore è stimato dallo step \|Xn+1 - Xn\| a meno del fattore 1−θ. Con θ piccolo, lo step preso da solo dà una buona stima dell’errore, mentre se θ è vicino ad 1 lo step va corretto per evitare sottostime. Facciamo poi un esempio, considerando un’equazione a punto fisso:

![Image on page 46, not described yet](images/02c289473987.webp)

Nel grafico sotto si ha l’errore effettivo, stima a priori e stima a posteriori dello step pesato/non pesato con: α = 0.2 → fl(ξ) = 0.8445798674955478 α = 0.9 → fl(ξ) = 0.5887032951482605 avendo la stima a priori che è una brutta sovrastima. Con 0.2 si ha convergenza più rapida, essendo α più piccolo, per quanto la stima in blu non sia molto lontana dalle altre. Il modulo di f’(ξ) comanda la convergenza, come si vede sotto:

![Image on page 47, not described yet](images/092e118896f2.webp)

![Image on page 47, not described yet](images/35457e6b4963.webp)

Anche per le iterazioni di punto fisso vale un risultato di convergenza locale (con dim. facoltativa che non inserisco), in questo caso con x0 abbastanza vicino a ξ:

![Image on page 47, not described yet](images/4e66a05ebd74.webp)

Dando poi un teorema fondamentale:

![Image on page 47, not described yet](images/4f26680285f2.webp)

*Dimostrazione*

![Image on page 48, not described yet](images/dd43bfb262a5.webp)

![Image on page 48, not described yet](images/bb237915abf8.webp)

![Image on page 48, not described yet](images/008b0f7a3588.webp)

![Image on page 48, not described yet](images/97aff1184934.webp)

ribadendo che la condizione è necessaria e sufficiente, caratterizzando completamente le iterazioni di punto fisso con ordine p \>= 1, avendo in particolare convergenza quadratica con φ’’(ξ) ≠ 0, cubica con φ’’’(ξ) ≠ 0, ecc. Vediamo infine che il metodo di Newton è reinterpretabile come iterazione di punto fisso e ammette convergenza locale, con convergenza quadratica per zeri semplici.

![Image on page 49, not described yet](images/af32c2159ab8.webp)

Interpretando Newton come iterazione di punto fisso, la convergenza per zeri semplici è almeno quadratica, con φ’(ξ) = 0 e quadratica con φ’’(ξ) ≠ 0, infatti:

![Image on page 49, not described yet](images/1d9308ea2d51.webp)

### Capitolo 3: Interpolazione e approssimazione di dati e funzioni

#### Lezione 12 - Ricostruzione di funzioni da dati discreti, interpolazione polinomiale, esistenza e unicità, il problema della convergenza, esempio di Runge

Ci occupiamo della ricostruzione approssimata di funzioni da dati discreti, partendo da un campionamento finito, concentrandoci sull’interpolazione e sull’approssimazione ai minimi quadrati.

Partendo quindi dall’interpolazione polinomiale:

![Image on page 50, not described yet](images/740fdb5b85f8.webp)

Lo scopo dell’interpolazione è la ricostruzione della funzione fuori dal campionamento, avendo quindi fn scelta in modo tale che dist(f, fn) → 0, n → ∞ rappresentando con “dist” la distanza tra due funzioni, errore commesso in fase di approssimazione.

Date due funzioni continue *f, g* ∈ C\[a, b\]:

![Image on page 50, not described yet](images/bbba7455d902.webp)

quindi il massimo modulo della differenza dei valori assunti dalle due funzioni (grazie a Weierstrass esistono min e max assoluti) e la distanza è ben definita, con una convergenza definita come *convergenza uniforme*, avendo un errore ben approssimato dappertutto. Potremo quindi parlare di convergenza una volta decisa la famiglia di funzioni e avendo garanzia dell’esistenza di fn.

Ci concentriamo sui *polinomi*, funzioni facili da gestire e memorizzare, scritte nella forma:

![Image on page 50, not described yet](images/0eb529f98fae.webp)

![Image on page 50, not described yet](images/4a67e10f1fda.webp)

con i seguenti vincoli di interpolazione dati da un sistema lineare di 6 equazioni nelle varie incognite:

![Image on page 50, not described yet](images/442abe2a4818.webp)

Di fatto il sistema è lineare perché un polinomio di grado \<= n si scrive come combinazione lineare degli n+1 50 monomi, prendendo ad esempio il seguente spazio vettoriale con dimensione n+1 dei monomi linearmente indipendenti:

![Image on page 51, not described yet](images/98a833080b7c.webp)

generalmente poi interpretato sotto forma di sistema lineare di interpolazione partendo da:

![Image on page 51, not described yet](images/70d57dfb830e.webp)

![Image on page 51, not described yet](images/feda8f3df83c.webp)

dove rappresentiamo poi in forma compatta come dove:

![Image on page 51, not described yet](images/582d89761c39.webp)

dove questi sopra sono rispettivamente vettori dei coefficienti incogniti e vettore dei valori campionati, mentre V=xij è definita a livello matriciale come “matrice di Vandermonde”, dipendente solo dai nodi di interpolazione (se i nodi sono distinti il sistema ha soluzione unica, quindi esiste il polinomio di grado \<= n che interpola gli n+1 dati, definita come prodotto di tutte le possibili differenze):

![Image on page 51, not described yet](images/e526c70d9c6a.webp)

Supponendo che esistano due polinomi p, q ∈ Pn \| p(xi) = yi = q(xi) allora il polinomio “p−q”, dimostrando che il polinomio interpolatore è unico:

![Image on page 51, not described yet](images/1bc759865e6d.webp)

Per dire poi che esiste il polinomio interpolatore, consideriamo che:

![Image on page 51, not described yet](images/1d7057afe847.webp)

avendo che Ni(x) è polinomio di grado effettivo “n” mentre Ni(xi) è numero ≠ 0 e:

![Image on page 52, not described yet](images/248b48878007.webp)

quindi Ni(xk) che contiene un fattore nullo che annulla il prodotto, ad esempio:

![Image on page 52, not described yet](images/cded61f25fd1.webp)

che è il polinomio interpolatore di Lagrange, definito come:

![Image on page 52, not described yet](images/23a655e06995.webp)

che è interpolatore su n+1 nodi distinti.

*Prima osservazione importante:*

Chi è l’interpolatore?

![Image on page 52, not described yet](images/99cd2a2c18a0.webp)

![Image on page 53, not described yet](images/871f8cff25d5.webp)

*Seconda osservazione importante:*

Una volta dimostrata l’unicità avremo anche l’esistenza, infatti, si parte dall’interpolazione in Pn su n+1 nodi diversi,

![Image on page 53, not described yet](images/ceef185fefb6.webp)

equivalente al sistema lineare di dimensione n+1

![Image on page 53, not described yet](images/9a24a9a553e3.webp)

Si pone poi il *problema della convergenza*, in cui l’interpolazione si pone l’idea di usare l’informazione su una funzione ottenuta tramite campionamento discreto ricostruendo la funzione. Partiamo sempre dalla formula di Taylor, che però ha carattere locale, ma noi ovviamente siamo interessati ad un’approssimazione globale, infittendo il campionamento.

Citiamo solo il seguente teorema utile al nostro scopo:

![Image on page 53, not described yet](images/18213ecb3bbc.webp)

osservando che avendo una distanza fra funzioni siamo in grado di definire cosa sia un intorno di raggio ε\>0 di una f ∈ C\[a, b\]:

![Image on page 54, not described yet](images/3ccaa125b886.webp)

![Image on page 54, not described yet](images/3e32af464aa9.webp)

Diciamo inoltre che il teorema di densità di Weierstrass afferma che ogni funzione f∈C\[a, b\] si può *approssimare* *arbitrariamente* bene su tutto l’intervallo (perché si parla del *massimo errore*) con un *opportuno polinomio*.

![Image on page 54, not described yet](images/2d1561ee7c44.webp)

![Image on page 54, not described yet](images/56e3e643b46d.webp)

Un classico esempio verificabile sperimentalmente è la *funzione di Runge*, definita come:

![Image on page 55, not described yet](images/473bc6812bb4.webp)

![Image on page 55, not described yet](images/aa0e0e5eb28f.webp)

vedendo che verso gli estremi dell’intervallo, anche infittendo il campionamento, l’approssimazione peggiora. Il fenomeno persiste al crescere di “n” e verso gli estremi si generano oscillazioni sempre più ampie definite da:

![Image on page 55, not described yet](images/68b90c82a6cb.webp)

Tale fenomeno di divergenza mostra che la scelta di nodi equispaziati non è appropriata per ricostruire la funzione per interpolazione, essendo troppo vicini all’intervallo in rapporto alla lunghezza dell’intervallo stesso. Ci sono quindi due strade per risolvere il problema di convergenza dell’interpolazione polinomiale:

- usando distribuzioni speciali di nodi di campionamento
- cambiando tipo di interpolazione, passando dall’interpolazione con un polinomio di grado → ∞ all’interpolazione polinomiale a tratti, in cui si usano polinomi di grado fissato di sottointervalli di ampiezza → 0

#### Lezione 13 - Formula dell’errore di interpolazione, interpolazione di Chebyshev, costante di

#### Lebesgue e stabilità dell’interpolazione

Finora non abbiamo fornito stime dell’errore di interpolazione e della distanza:

![Image on page 55, not described yet](images/f1f78ed6800d.webp)

![Image on page 55, not described yet](images/80b3922ec1f3.webp)

Pensiamo di aver ordinato i nodi tale che siano equispaziati ( a \<= x0 \< x1 \< … \< xn \<= b, non è detto che x0 = a o x0 = b). In questo caso la formula è simile a Taylor, ma l’interpolazione è a carattere globale e abbiamo la produttoria con “x” che varia nell’intervallo \[a,b\] (dim. facoltativa che non inserisco).

Ricordiamo il *teorema di Rolle*:

![Image on page 56, not described yet](images/2fcdcf763073.webp)

notando che la dimostrazione del teorema vale quando la funzione è costante oppure max/min assoluti sono nell’intervallo aperto \[a,b\] con la derivata che si annulla e, per il teorema applicato a *g* esistono n+1 punti ognuno interno a ciascun intervallo tali che g’(ξji)=0. Quindi avremo una serie di *n* intervalli con estremi i punti ξji in cui g’ si annulla.

![Image on page 56, not described yet](images/5e94eba6fa0a.webp)

Grazie alla rappresentazione esplicita di En siamo in grado di fare stime di:

![Image on page 56, not described yet](images/0b0e8246ba70.webp)

![Image on page 56, not described yet](images/a16a05d6750c.webp)

La stima potrebbe sembrare tendente a 0 per n → ∞, dato che:

![Image on page 56, not described yet](images/815e2591491f.webp)

Può quindi succedere che il fattore Mn+1 sia non limitato e cresca più rapidamente del termine generale della serie, 56 avendo stima divergente. Nel caso però di nodi equispaziati, al posto dell’esempio di Runge (in cui si ha l’errore max divergente e di fatto stima divergente), si ricava:

![Image on page 57, not described yet](images/2f564fae1502.webp)

La stima fa quindi capire che ci sono funzioni per cui l’interpolazione è sempre convergente e se una funzione C\[a,b\] ha tutte le derivate *equilimitate* (limitate in modulo dalla stessa costante), allora:

![Image on page 57, not described yet](images/b467565f5557.webp)

idea che comunque, pur in maniera “fortunata” non risolve il problema della convergenza.

Volendo usare un unico polinomio interpolatore, anche con nodi sparsi, si hanno situazioni di non convergenza. Vediamo infatti la famiglia di nodi \[a,b\] =\[-1,1\]:

![Image on page 57, not described yet](images/3741c8a1a9d5.webp)

cosiddetti punti equispaziati sulla semicirconferenza di centro (0,0) e raggio 1 corrispondenti agli angoli:

![Image on page 57, not described yet](images/5b80f76e7bb2.webp)

con θ0=0, θ1= π/n, θ2= 2π/n … θn=nπ/n proiettati sull’intervallo \[-1, 1\]. e trattansi di coseni, in quanto il segno viene cambiato per avere -1 = t0 \< t1 \< … tn = 1, addensandosi al crescere di n verso 0 per interpolazione. Sono così definiti:

![Image on page 57, not described yet](images/8f307a69e089.webp)

![Image on page 57, not described yet](images/9b88e54de6b5.webp)

Diamo quindi il seguente teorema:

![Image on page 58, not described yet](images/ecc944029635.webp)

Con i nodi di Chebyshev si risolve il problema della convergenza uniforme per l’interpolazione polinomiale. Non risulta essere l’unica famiglia di nodi di questo tipo, ad esempio anche:

![Image on page 58, not described yet](images/2a7d36d44332.webp)

Resta quindi da discutere il problema della *stabilità*, dato che i valori campionati non sono mai noti in modo esatto, in quanto sempre affetti da errore del tipo:

![Image on page 58, not described yet](images/c05a24f5157c.webp)

Come risponde quindi l’interpolatore agli errori sui dati? Dobbiamo fare una stima della distanza, capendo come dipende da “ε” e da “n”. Usiamo quindi la forma di Lagrange, con interpolatore esatto:

![Image on page 58, not described yet](images/6e32b0366f37.webp)

![Image on page 58, not described yet](images/d37c0bedb16c.webp)

![Image on page 59, not described yet](images/135471289b24.webp)

Prendendo poi il massimo, capiamo che l’errore dipende da ε, infatti: (ricordando che Λ rappresenta la lambda maiuscola)

![Image on page 59, not described yet](images/28407d723942.webp)

quindi la costante di Lebesgue cresce almeno logaritmicamente, ma nel caso di nodi equispaziati ha crescita di fatto esponenziale, con distribuzioni dei nodi tipo Chebyshev con crescita logaritmica e quasi ottimale.

La stima mostra che l’interpolazione su nodi equispaziati risulta *instabile*, mentre l’int. di Chebyshev risulta *stabile*.

![Image on page 59, not described yet](images/d6c9df808952.webp)

Ciò significa che anche per le classi di funzioni su cui convergerebbe (ad es. funzioni equilimitate), l’interpolazione polimoniale su nodi equispaziati è inutilizzabile appena *n* cresce.

![Image on page 60, not described yet](images/2e63102eb1fe.webp)

Nell’interpolazione di Chebyshev si ha uno svantaggio, in quanto è necessario interpolare su *quei* nodi specificamente per poter avere convergenza e stabilità.

#### Lezione 14 - Interpolazione polinomiale a tratti, convergenza e stabilità, interpolazione spline

L’idea è di costruire funzioni polinomiali interpolanti *a tratti*, “incollando” per continuità interpolatori di grado *fissato* su una partizione dell’intervallo \[a,b\] in intervalli consecutivi.

Assumiamo che a = x0 \< x1 \< x2 \< … \< xn = b

Il parametro che infittisce il campionamento è *h* = max ∆xi con ∆xi = xi+1−xi , 0 \<= i \<= n – 1.

Aumentando il numero di nodi non si aumenta l’informazione campionata, ma vengono solo infittiti in una parte dell’intervallo:

![Image on page 60, not described yet](images/825319b99f71.webp)

![Image on page 60, not described yet](images/985f8c4c4d1e.webp)

Nel primo caso l’interpolante si ottiene tracciando i tratti di retta congiungenti i 2 punti del grafico a nodi corrispondenti a 2 nodi consecutivi e nel secondo caso si tracciano le parabole corrispondenti a pacchetti di 3 nodi 60 consecutivi, come ad esempio:

![Image on page 61, not described yet](images/ee4934e6658f.webp)

In generale per costruire una funzione interpolante di grado *s* a tratti si prendono pacchetti consecutivi con *s+1* nodi distinti, che individuano un unico polinomio interpolatore “locale” di grado *s*, con un nodo di raccordo tra 2 pacchetti consecutivi.

Prendiamo quindi questo insieme di vincoli, avendo *n* multiplo intero di *s*, quindi n = k ∗ s:

![Image on page 61, not described yet](images/9f152aa50a46.webp)

La funzione interpolante, definita come Πsc , è ottenuta incollando i nodi di raccordo dei vari polinomi interpolatori locali di grado si che sono unici, dicendo che anche la funzione polinomiale di grado “s” a tratti è *unica* essendo unici gli interpolatori locali e:

![Image on page 61, not described yet](images/0e5cdae9e3d6.webp)

![Image on page 61, not described yet](images/65d7d0c51680.webp)

Quindi l’interpolazione polinomiale garantisce la convergenza uniforme, quindi la distanza tra f e gli interpolatori locali tendente a 0, per *h* tendente anch’esso a 0.

Enunciamo poi:

![Image on page 61, not described yet](images/c2314846336f.webp)

Dimostrazione (eseguita per s=1, come interpolazione lineare a tratti):

Prendiamo il max. errore che dovrebbe andare a 0:

![Image on page 61, not described yet](images/7cd233662178.webp)

definito come:

![Image on page 62, not described yet](images/37a9d1c698a6.webp)

![Image on page 62, not described yet](images/784b620e0fee.webp)

Parliamo poi della

![Image on page 62, not described yet](images/21f444b25de0.webp)

stabilità dell’interpolazione polinomiale a tratti, dove sappiamo che risulta essere instabile ma, per la costante di

Lebesgue, quando questa risulta piccola l’interpolazione a tratti risulterà sostanzialmente *stabile*, per il coefficiente di amplificazione che dipende da “s” ma non da “n”.

L’interpolazione polinomiale a tratti risulta essere molto utile nella ricostruzione di funzioni di dati discreti, avendo garanzia di convergenza partendo da un campionamento, nell’approssimazione di integrali, della funzione integranda. In generale le derivate risultano essere diverse e quindi poco adatte alle applicazioni grafiche, dato che Πsc è solo continua, vedendo infatti le int. lineare/quadratica a tratti:

![Image on page 62, not described yet](images/392db6e0fad3.webp)

Nella grafica vogliamo interpolazioni possibilmente senza spigoli e, da questo, si diffonde l’interpolazione *spline*, descrivendo precisamente il metodo.

![Image on page 63, not described yet](images/0f543892c459.webp)

Le *spline* in generale non sono polinomi ma *funzioni polinomiali a tratti*, con la differenza rispetto all’interpolazione standard che i nodi non sono raggruppati a pacchetti, dato che la spline è localmente un polinomio fra due nodi consecutivi, “incollando” tra di loro i vari polinomi locali con raccordi “lisci”, quindi con le derivate nei punti di raccordo vincolate ad essere continue fino ad un certo ordine. Nel caso di k=3, definite come *spline cubiche*:

![Image on page 63, not described yet](images/5b231b6b5523.webp)

![Image on page 63, not described yet](images/475aa680a243.webp)

![Image on page 63, not described yet](images/cc7065787328.webp)

In generale quindi avremo come vincoli, che diventano poi equazioni:

![Image on page 63, not described yet](images/69de7b2f7d4f.webp)

Le incognite sono i coefficienti degli “n” polinomi cubici, che entrano linearmente nelle corrispondenti equazioni, dovuto ai polinomi e loro derivate definite come combinazioni lineari dei monomi xj e loro derivate, anch’esse spazi di funzioni derivabili. I vincoli diventano dunque *sistema lineare* di 4n − 2 equazioni in 4n incognite.

Il sistema quindi non è determinato e, per trovare la soluzione, si impongono 2 vincoli aggiuntivi, facendo in modo il sistema diventi quadrato (4n x 4n).

![Image on page 64, not described yet](images/59095fc2851b.webp)

L’ultima coppia di vincoli costruisce le *spline naturali*, implementate matematicamente dando come input una coppia di vettori (in Matlab funzione *spline*). Noi vogliamo quindi capire la convergenza di questa costruzione algebrica. Enunciamo:

![Image on page 64, not described yet](images/66bfd18ac155.webp)

![Image on page 64, not described yet](images/9576af349795.webp)

Localmente si deriva un polinomio di grado 3 e mentre S3 approssima *f* interpolandola, le sue derivate approssimano le fj, con *j* compreso tra 1 e 3, ma non le interpolano (costruita per essere “liscia”, non per interpolare). In merito alla stabilità abbiamo che:

![Image on page 64, not described yet](images/4fab3a0c41e7.webp)

Le derivate di S3 non sono stabili, data l’instabilità che si eredita dalle derivazioni e quindi l’interpolazione a tratti standard/spline risolve il problema della convergenza su distribuzioni arbitrarie, purché h tenda a 0 e resti limitato il rapporto tra la differenza dei nodi non equispaziati.

In generale quindi una volta scelto il grado k-esimo dell’interpolazione a tratti, l’errore resta generalmente di ordine *n+1*.

#### Lezione 15 – Approssimazione polinomiale ai minimi quadrati

Vediamo l’idea di rappresentare in modo discreto una funzione con la tecnica dei *minimi quadrati*, che ha forti connessioni con la statistica nel campo dei metodi di regressione. Ecco l’esempio grafico non regolare:

![Image on page 65, not described yet](images/5f2c0cd9c800.webp)

tale poi da avere normalmente una richiesta di *regolarizzare* il grafico cercando una media/trend dei dati:

![Image on page 65, not described yet](images/e708cc20ca26.webp)

dove in realtà il segnale è sempre disturbato da rumore con un passo molto piccolo e quindi, normalmente, ci potrebbe essere una richiesta di *filtrare* il rumore. Supponiamo il rumore sia funzione derivabile, quindi la immaginiamo come somma della derivata del segnale con la derivata del rumore, quindi:

![Image on page 65, not described yet](images/e3ca4f355ca8.webp)

Vogliamo quindi filtrare il rumore per far emergere il segnale sottostante e così regolarizzare il segnale misurato, con la tecnica dello *smoothing* (regolarizzazione).

Immaginiamo quindi di avere un gran numero di dati, formato da coppie di dati {(xi , yi)}, yi = f(xi), 1\<=i\<=N:

![Image on page 65, not described yet](images/d92413ab26c2.webp)

![Image on page 65, not described yet](images/98b0e12b1430.webp)

![Image on page 65, not described yet](images/3b7c2dc36621.webp)

![Image on page 66, not described yet](images/26ba8cfde548.webp)

L’interpretazione geometrica è quindi cercare il punto del piano (a0 , a1), corrispondente al vertice di un paraboloide convesso.

![Image on page 66, not described yet](images/eb2c0cb7d7c7.webp)

Definiamo quindi una matrice di Vandermonde rettangolare:

![Image on page 66, not described yet](images/c8845741e9f3.webp)

![Image on page 66, not described yet](images/bb1fe2116d50.webp)

intendendo quest’ultimo come quadrato della lunghezza del vettore *u* e si pensa a minimizzare la lunghezza del vettore *y – Va*.

![Image on page 67, not described yet](images/cea291df343c.webp)

intendendo il sistema come *sistema delle equazioni normali*, con dimensione (m+1) x (m+1), infatti:

![Image on page 67, not described yet](images/515f2dd5e0ae.webp)

*Dimostrazione*

![Image on page 67, not described yet](images/90b1ec068d84.webp)

usando le seguenti proprietà del prodotto scalare (indicato come (u,v)n ,con utv che indica i vettori colonna):

![Image on page 67, not described yet](images/fdce57aed864.webp)

Vediamo prima la dimostrazione dell’implicazione “”, assumendo che VtVa=Vty con:

![Image on page 67, not described yet](images/8d9c749da3e1.webp)

e poi la dimostrazione dell’implicazione “→”, assumendo che:

![Image on page 67, not described yet](images/32f32a454711.webp)

![Image on page 68, not described yet](images/4b7c1146646a.webp)

![Image on page 68, not described yet](images/dc693231575b.webp)

Ricordiamo le proprietà della matrice quadrata VtV.

![Image on page 68, not described yet](images/c761c8c1542d.webp)

![Image on page 68, not described yet](images/755a7f4cc601.webp)

Per garantire che rango(V) = m+1, basta avere m+1 punti distinti tra i nodi di campionamento.

![Image on page 68, not described yet](images/a010d35047ec.webp)

dunque è non singolare e il rango della sottomatrice sarà *m+1*, quindi le *m+1* colonne sono linearmente indipendenti. Se fossero linearmente dipendenti, la proprietà sarebbe valida per le sottocolonne formate dai primi *m+1* elementi, infatti se:

![Image on page 68, not described yet](images/923b39d2c018.webp)

Dunque possiamo calcolare esplicitamente gli elementi della matrice VtV, dipendenti solo dagli {xi} e dal vettore termine noto Vty, dipendente anche dagli {yi}.

![Image on page 69, not described yet](images/cd049c0dd9c2.webp)

Vediamo quindi il sistema delle equazioni normali:

- con m=1 (retta dei minimi quadrati)

![Image on page 69, not described yet](images/7208a68b31c3.webp)

- con m=2 (parabola dei minimi quadrati)

![Image on page 69, not described yet](images/6075c21982fc.webp)

Per la scelta del grado “m” del polinomio Lm dei minimi quadrati, come detto, si prende m \<\< N, con scelta suggerita qualitativamente, dal grafico e dalla grandezza di min φ(a) al variare di m o sull’errore di approssimazione dei dati campionati. Tornando all’esempio iniziale del segnale con rumore, le approssimazioni con m=1 ed m=2 sono inadeguate alla ricostruzione del segnale, aspettandosi sia efficace solo un grado m \> 6.

![Image on page 69, not described yet](images/44fc80771b3d.webp)

### Capitolo 4: Integrazione numerica e derivazione numerica

#### Lezione 16 - Integrazione numerica (formula quadratura): stabilità dell’operatore di integrazione, formule di quadratura algebriche e composte, convergenza e stabilità, formule a pesi positivi

Ci occupiamo ora di studiare le funzioni partendo da un campionamento finito parlando di derivazione e di integrazione. Discutiamo quindi la *stabilità dell’integrazione numerica*.

Osserviamo infatti che l’operatore di integrazione:

![Image on page 70, not described yet](images/eda91b5cd19c.webp)

risulta essere stabile, dato che controllando gli errori sulla funzione si controllano anche sull’integrale.

![Image on page 70, not described yet](images/f5f4d3e64ae9.webp)

avendo usato la linearità dell’operatore di integrazione:

![Image on page 70, not described yet](images/02159721f2a7.webp)

e la disuguaglianza fondamentale:

![Image on page 70, not described yet](images/5c7442748808.webp)

ragionando quindi che il *problema è stabile*, infatti errori piccoli sulla funzione portano ad errori piccoli nell’integrale, diversamente dalla derivazione, dove anche valori vicini danno risultati ben distanti.

Graficamente possiamo notare che *l’integrale è stabile* mentre *la derivata è instabile*.

![Image on page 70, not described yet](images/098d831c97d1.webp)

![Image on page 71, not described yet](images/b07dd34b839a.webp)

Possiamo introdurre il tema delle formule di quadratura, per il calcolo approssimato degli integrali, dato che “f” non è nota se non tramite un campionamento discreto oppure non si sa se si possa calcolare un integrale analiticamente usando il teorema fondamentale del calcolo, che citiamo:

![Image on page 71, not described yet](images/e1e1828bf359.webp)

Non tutte le funzioni hanno primitive esprimibili tramite funzioni elementari (esempio, la funzione f(x) = e-x^2, la “error function”). Un’idea semplice per il calcolo approssimato di integrali è di sostituire alla funzione integranda “f” in C\[a,b\] una funzione interpolante fn su n+1 nodi distinti {xi} in \[a,b\].

![Image on page 71, not described yet](images/fac49bd0f059.webp)

Utilizzando i due tipi di interpolazione visti in precedenza, si ottengono 2 famiglie di formule definite come *formule di* *quadratura*, o *formule algebriche/interpolatorie* con

![Image on page 71, not described yet](images/be9713188ea0.webp)

e con la funzione polinomiale composta a tratti di grado locale “s” abbiamo le *formule composte*.

Vediamo quindi che entrambi i tipi di formule:

![Image on page 71, not described yet](images/6424dd9b8429.webp)

Per quanto riguarda le *formule algebriche sotto forma di somma pesata*, ricordando la forma di Lagrange dell’interpolatore per le formule I(fn) = I(Πn):

![Image on page 72, not described yet](images/341793c8304b.webp)

con i pesi che sono gli integrali dei polinomi elementari di Lagrange, dipendenti solo dai nodi.

Andiamo poi con le *formule composte sotto forma di somma pesata*, con i nodi n = k\*s a pacchetti di s+1 con nodo di raccordo:

![Image on page 72, not described yet](images/c86b6116722d.webp)

![Image on page 72, not described yet](images/b734a390dfe8.webp)

Ciascun valore compare una volta tranne per i nodi di raccordo, dato che lì compare 2 volte e dunque i 2 pesi corrispondenti vanno sommati.

![Image on page 73, not described yet](images/94fe2078bc76.webp)

Facciamo quindi due esempi per il caso dei nodi equispaziati:

![Image on page 73, not described yet](images/dfc4263f63fb.webp)

![Image on page 73, not described yet](images/4bea50ab43dd.webp)

![Image on page 73, not described yet](images/9e4463988dec.webp)

Per s=1, l’integrale (area sotto la curva di grafico di “f”) viene approssimato dalla somma delle aree dei trapezi lineari corrispondenti all’interpolante lineare a tratti.

![Image on page 74, not described yet](images/f8cb097757ca.webp)

Per s=2 integrando la funzione quadratica a tratti Π2c si ottiene la *formula delle parabole/di Simpson*.

![Image on page 74, not described yet](images/77b1b61696d9.webp)

![Image on page 74, not described yet](images/1e3206f5c10f.webp)

osservando che per entrambe le formule di approssimazione si hanno *pesi positivi*, dato che sono *somme pesate*. Analizziamo poi la *convergenza delle formule di quadratura*, chiedendosi per quali distribuzioni di nodi ed integrande “f” si ha:

![Image on page 74, not described yet](images/34110130dbe3.webp)

![Image on page 75, not described yet](images/8d269523ed24.webp)

Per le *formule algebriche*:

![Image on page 75, not described yet](images/9ec4458d98af.webp)

aspettandoci problemi per funzioni su nodi equispaziati in quanto potrebbero essere non regolari (es. Runge). Possono però convergere per particolari funzioni, ad esempio le *formule di Newton-Cotes*, algebriche su nodi equispaziati non convergenti. Usando però le formule interpretando il polinomio su nodi di tipo Chebyshev abbiamo che:

![Image on page 75, not described yet](images/1918858a18b6.webp)

Per quanto riguarda invece le *formule composte*:

![Image on page 75, not described yet](images/f80cf9185fe1.webp)

Dunque per qualsiasi distribuzione di nodi per cui h → 0 (anche nodi non equispaziati), l’errore di interpolazione a tratti va anch’esso a 0 e le formule sono sempre convergenti, tuttavia l’errore rimane comunque dipendente dalla linearità dell’interpolatore. Avremo comunque altre formule, tipo quella *dei trapezi* con ordine h2 oppure la formula *della parabola* con ordine h4.

Discutiamo la *stabilità delle formule di quadratura*.

Sapendo che i valori campionati non sono mai noti esattamente, immaginiamo di avere a disposizione dei valori 75

![Image on page 76, not described yet](images/1a58eee90150.webp)

perturbati

![Image on page 76, not described yet](images/294853485b85.webp)

assumendo di avere una stima:

Dunque ci chiediamo: qual è la risposta della formula di quadratura agli errori sui dati?

Quindi come si stima in funzione di ε:

![Image on page 76, not described yet](images/32484054bd9c.webp)

La stima è semplice:

![Image on page 76, not described yet](images/a1d619250374.webp)

![Image on page 76, not described yet](images/375b15c9003a.webp)

e il ruolo della costante di Lebesgue nelle formule di quadratura è giocato da: modulante la risposta agli errori.

Le formule di quadratura sono *stabili* se Sn è *limitata*, cioè:

![Image on page 76, not described yet](images/e6c4bcaf574b.webp)

avendo che Sn non è la somma parziale di una serie, dato che i nodi cambiano.

Le formule di quadratura algebriche e composte con *pesi positivi* sono *stabili*, infatti:

![Image on page 76, not described yet](images/b09c428647d4.webp)

cioè Sn = b – a, dunque è limitata e anche costante.

![Image on page 76, not described yet](images/06430b1d302d.webp)

![Image on page 76, not described yet](images/9defa595ebb2.webp)

In particolare, i pesi delle formule di *Newton-*

*Cotes* sono positivi per n \<= 7, mentre per n \> 7 cominciano ad apparire pesi negativi ed il modulo dei pesi cresce tale che Sn diverga esponenzialmente (rendendo le formule molto instabili). Notiamo però che le formule composte di grado s \<= 7 a pesi positivi sono stabili (in particolare quelle per s=1 (trapezi), s=2 (parabole), s=3 (cubiche)).

Per le *formule algebriche*, con i nodi di tipo Chebyshev hanno *pesi positivi e sono stabili e convergenti*.

La costruzione di quadratura si può estendere ad integrali generalizzati del tipo:

![Image on page 77, not described yet](images/2bded2081993.webp)

ad esempio le citate formule gaussiane, formule algebriche a pesi positivi, costruibili per qualsiasi funzione peso “w” e convergenti per ogni f in C{a,b\]. In conclusione, la teoria di convergenza è molto più fine di quella tracciata con la stima fondamentale e le formule a pesi positivi non sono solo stabili ma anche convergenti all’integrale di qualsiasi funzione continua.

#### Lezione 17 - Derivazione numerica: instabilità dell’operatore derivata, formule di derivazione approssimata, instabilità e minimizzazione dell’errore e cenni all’estrapolazione (inizio lezione 18)

Parliamo della *derivazione numerica*, intesa come operatore funzionale:

![Image on page 77, not described yet](images/84ae63775846.webp)

mandando una funzione “f” derivabile con derivata continua in \[a,b\] nella sua derivata f’. Sappiamo inoltre si tratta di operazione lineare, quindi:

![Image on page 77, not described yet](images/fc6bdcd7d887.webp)

*La derivazione risulta essere instabile*; notiamo infatti che per quanto riguarda l’operazione di integrazione:

![Image on page 77, not described yet](images/42d5a44f036a.webp)

![Image on page 77, not described yet](images/20348fa2eafa.webp)

in cui funzioni arbitrariamente vicine *possono* avere derivate arbitrariamente distanti, dato che come si vede la distanza tra le funzioni è oscillante.

Altro disegno utile a vedere l’instabilità è quello a fianco in cui, in un intorno di funzione costante, compaiono varie funzioni con derivate via via crescenti. Dunque le derivate hanno contemporaneamente distanza tendente a 0 oppure ad infinito.

Ci aspettiamo quindi che anche gli algoritmi ereditino questa instabilità, partendo proprio dalla stessa derivata. Cominciamo quindi a considerare il problema del calcolo di f’ in un singolo punto tramite valori campionati in un 77 intorno:

![Image on page 78, not described yet](images/652c3d3616d5.webp)

![Image on page 78, not described yet](images/06e70e5a9a45.webp)

Ricordiamo inoltre i *simboli asintotici* di variabile “u” continua o discreta:

![Image on page 78, not described yet](images/648a0eaf764c.webp)

La convergenza del rapporto incrementale è *lenta*, dato che l’errore è infinitesimo di ordine 1 in *h* e, a causa della presenza di errori sia nelle misure che nel calcolo, avremo solo dei valori approssimati di ciò che vogliamo stimare per l’errore:

![Image on page 78, not described yet](images/eca8c07fae00.webp)

Qui sotto poi lo studio dell’analisi di stabilità:

![Image on page 79, not described yet](images/4d816c06c17e.webp)

Per ε (errore massimo di calcolo/campionamento di f) ci sono 2 esigenze contrastanti, in quanto si deve cercare di prendere h piccolo per rendere piccolo l’errore di convergenza ma, d’altro canto, per ε fissato prendere h → 0 implica che il secondo addendo va ad infinito, dunque *l’errore sulla funzione viene amplificato*. Questa quindi l’instabilità che si eredita dalla derivazione.

Vediamo cosa succede da questo grafico dell’errore E+(h):

![Image on page 79, not described yet](images/b498015e20db.webp)

notando che la funzione E+ è convessa e non si può prendere h grande (per far dominare il termine *ch*) ma neanche piccolo (perché dominerebbe (2ε)/h tendente ad infinito per h → 0).

Si può quindi cercare di prendere il passo h=h\* come punto di minimo.

Vediamo poi il calcolo del passo ottimale e dell’errore minimo, andando a cercare i punti stazionari di E+(h):

![Image on page 79, not described yet](images/114dd6398bf0.webp)

Stiamo quindi limitando la perdita, passando da un errore O(ε) ad un errore stimato O(sqrt(ε)), con perdita di precisione notevole ma non illimitata.

Un modo di aumentare l’ordine di infinitesimo è cambiare la formula di approssimazione della derivata.

![Image on page 80, not described yet](images/72177a4909d2.webp)

Si ha quindi che l’errore commesso nell’approssimazione della derivata col rapporto incrementale simmetrico è O(h2); ora però dobbiamo occuparci della risposta dell’algoritmo agli errori su f, assumendo come prima

![Image on page 80, not described yet](images/91740c4e8791.webp)

sono i valori di f affetti da errore.

![Image on page 80, not described yet](images/5e4a5e011f4f.webp)

![Image on page 80, not described yet](images/fc34137ca6d9.webp)

La stima è simile a prima ma ora

![Image on page 80, not described yet](images/a81839c39d68.webp)

l’esponente di *h* nella stima teorica di convergenza è 2 invece di 1 e ci aspettiamo che per rendere dh2 piccolo basti un passo più grande di quello che serve per *ch*.

![Image on page 81, not described yet](images/7a99815574c9.webp)

È chiaro dunque il miglioramento rispetto all’errore minimale del rapporto incrementale standard. L’instabilità ha un effetto ridotto confrontato all’errore ε su f.

Possiamo confrontare le due stime di errore in un esempio con f’(0) = cos(0) = 1 e f(x) = sin(x). In questo caso avremo \|f’’(t)\| = \|sin(t)\| \<= 1 ed \|f’’’(t)\| = \|cos(t)\| \<= 1 e possiamo prendere

![Formula, read automatically: c= 1/2 e d= 1/6, avendo:](images/61c1f4006ced.webp)

![Image on page 81, not described yet](images/9476fa3caa13.webp)

Nel calcolo approssimato della derivata, dunque, non conviene campionare con passo troppo piccolo in quanto l’errore di approssimazione potrebbe ampliare in modo inaccettabile l’errore di misura/calcolo.

Per evitare di usare passi troppo piccoli, convengono formule di approssimazione della derivata del tipo:

![Image on page 81, not described yet](images/ad25dd97992b.webp)

con un “p” grande. Citiamo la lezione dopo in merito *all’estrapolazione*, cioè il processo di calcolo di informazioni esterne rispetto ad un insieme discreto di dati noti. Dato un piano cartesiano, a ciascun valore di yw si vuole trovare un valore di xw maggiore di xi

Usiamo una delle formule usate nel calcolo approssimato della derivata tramite derivazione numerica:

![Image on page 81, not described yet](images/94217eb7694e.webp)

Citiamo la funzione ϕ(h) con il calcolo visto sopra, che ci permette di enunciare *la stima a posteriori* dell’errore e *l’aumento a costo computazionale basso dell’ordine di infinitesimo “p” dell’errore*.

![Image on page 82, not described yet](images/cfbb1762ea08.webp)

In merito alla *stima a posteriori dell’errore* cerchiamo di stimare la parte principale dell’errore, quindi il termine *ch*, sapendo che non conosciamo f’’(x), quindi neanche il termine *c* e non possiamo avere informazioni quantitative su derivate successive; tuttavia affermiamo che per f ∈ C3 esiste la struttura asintotica indicata appena sopra.

![Image on page 82, not described yet](images/36f0b0aab311.webp)

![Image on page 82, not described yet](images/cbd9c84fece0.webp)

Per quanto riguarda invece *l’aumento dell’ordine di infinitesimo dell’errore*:

![Image on page 82, not described yet](images/5a6a09de32a5.webp)

![Image on page 83, not described yet](images/4989dc42beda.webp)

Grazie a questa struttura asintotica si ha la tecnica della *estrapolazione*, poco generalizzabile a tutte le formule in cui l’errore è dotato di struttura asintotica.

![Image on page 83, not described yet](images/d9f798e28240.webp)

risulti essere molto accurata.

*Nota: a quanto pare l’estrapolazione non la chiede allo scritto (ma fa parte di cultura generale)*

#### Lezione 19 – Norme vettoriali e matriciali e Lezione 20 – Condizionamento di matrici e sistemi lineari

I metodi dell’algebra lineare numerica sono pervasivi e trovano moltissime applicazioni, per esempio negli approcci di linearizzazione, in particolare per sistemi di vettori e matrici. Ci occuperemo solamente della soluzioni di sistemi lineari, in particolare per il *metodo di eliminazione di Gauss* ed il *metodo dei minimi quadrati*, agendo sulle successioni di vettori.

Citiamo il concetto di norma vettoriale:

![Image on page 83, not described yet](images/8497ed5700fb.webp)

![Image on page 84, not described yet](images/52c103374c70.webp)

Qualche esempio di norma:

![Image on page 84, not described yet](images/e5d67e467ed0.webp)

- norma 1

![Image on page 84, not described yet](images/165d469bd9ec.webp)

- norma 2, euclidea

![Image on page 84, not described yet](images/6a10f956d3f8.webp)

- norma infinito, norma del massimo modulo:

Citiamo questi per capire, nel caso di una classica norma \|\|.\|\|, la distanza e gli errori tra un vettore vicino ad un altro, capendo l’errore su ciascuno di questi:

![Image on page 84, not described yet](images/e8cffb06e666.webp)

Possiamo quindi definire un intorno chiuso e poi con successiva forma geometrica:

![Image on page 84, not described yet](images/e3768a73f48f.webp)

in particolare dicendo che

![Image on page 84, not described yet](images/1926fc990801.webp)

questo intorno per ogni dimensione forma un cerchio (caso norma 2), una ipersfera (quadrato di lato 2ε), ecc.

Una proprietà importante è che nei reali Rn le norme sono “*equivalenti*” e date:

La nozione di convergenza tra coppie di norme, quindi, non dipende dalla norma.

Vediamo la *norma matriciale*:

![Image on page 85, not described yet](images/22f09c1826ac.webp)

con questa che rappresenta operatore lineare di trasformazione dei vettori, con trasformazione anch’essa lineare usando la successiva regola:

![Image on page 85, not described yet](images/a53a967ee0e6.webp)

Fissata una norma vettoriale possiamo definire:

![Image on page 85, not described yet](images/0f9101ca826a.webp)

Questo tipo di norma matriciale è definito *norma indotta* della norma vettoriale \|\|.\|\|

Utile enunciare 3 proprietà caratteristiche delle norme:

![Image on page 85, not described yet](images/1a85199cc821.webp)

Dunque le *disuguaglianze fondamentali* *per le norme matriciali indotte*:

![Image on page 85, not described yet](images/392a2ebe2dee.webp)

Per la dimostrazione:

![Image on page 85, not described yet](images/a3a151edc0c1.webp)

1) 2)

![Image on page 86, not described yet](images/8e8976ee5f12.webp)

La seconda permette di dire che ogni norma matriciale rispetta il prodotto (dato che esso non gode di proprietà commutativa). Ad esempio:

![Image on page 86, not described yet](images/ac1533b00eca.webp)

Vediamo ora le *norme indotte notevoli*:

![Image on page 86, not described yet](images/399ef83bc43c.webp)

![Image on page 86, not described yet](images/6c43034ea8d8.webp)

infatti:

Per \|\|.\|\|2 in **R** si ottiene quella chiamata \|\|A\|\|2 e vale:

![Image on page 86, not described yet](images/528a90e358e9.webp)

![Image on page 87, not described yet](images/c18b49f59f14.webp)

Enunciamo due risultati importanti:

![Image on page 87, not described yet](images/d15d108f8164.webp)

Ricordando che un autovalore si riferisce alle matrici quadrate e:

![Image on page 87, not described yet](images/ed1d2ad1f5c2.webp)

Graficamente rappresentato come:

![Image on page 87, not described yet](images/ec390b019000.webp)

Per la dimostrazione:

![Image on page 87, not described yet](images/c91777b677b9.webp)

Un teorema utile (*ma non richiesto a quanto sembra, utile sapere l’enunciato cit. prof*):

![Image on page 88, not described yet](images/148852d0cd8f.webp)

Ora per la lezione 20 usiamo le due disuguaglianze fondamentali per le norme matriciali indotte:

![Image on page 88, not described yet](images/318c7869255d.webp)

vedendo come viene stimata la risposta agli errori di un sistema lineare non singolare:

![Image on page 88, not described yet](images/4c6902d2873d.webp)

In merito alle *perturbazioni in un sistema lineare*, sapendo che il vettore termine noto e la matrice stessa possono essere affetti da errori, risolviamo un sistema “perturbato”, indicato con la tilda:

![Image on page 88, not described yet](images/5a6e750b40a1.webp)

Stimare δx in funzione di δA e δb è detto problema di “condizionamento” del sistema lineare.

![Image on page 89, not described yet](images/39047efe78e4.webp)

![Image on page 89, not described yet](images/59b42035db75.webp)

Per la dimostrazione:

![Image on page 89, not described yet](images/acdc5c592412.webp)

Osserviamo due cose:

![Image on page 89, not described yet](images/66ecc00f2727.webp)

Per k(A) \>\> 1 si dice che il sistema è *mal condizionato*, quindi piccole perturbazioni dei dati possono portare ad errori molto grandi sulla soluzione. Può succedere inoltre che per alcuni valori di k(A) si abbia un sistema “estremamente” mal condizionato a causa dell’arrotondamento delle componenti di *b*:

![Image on page 89, not described yet](images/fd817759945f.webp)

Nonostante situazioni estreme, non ha molto senso calcolare la soluzione del sistema con algoritmi classici ma vanno costruiti con metodi che limitano la perdita di precisione, ad esempio la minimizzazione dell’errore. In ogni caso, è comunque importante stimare k(A) in qualche norma per avere idea di quanta precisione poter perdere rispetto alla precisione con cui sono noti i dati, poiché k(A) dipende dalla norma indotta che si usa.

Vediamo un esempio:

![Image on page 90, not described yet](images/78ce85a99731.webp)

![Image on page 90, not described yet](images/d0374ca8170f.webp)

Dove l’indice di condizionamento è piccolo e conta il prodotto:

![Image on page 90, not described yet](images/15537c380133.webp)

Usiamo poi la proprietà 2 della stima da sotto:

![Image on page 91, not described yet](images/5fd1b3b99667.webp)

osservando che A è invertibile e non ha autovalori nulli. Vale la stima:

![Image on page 91, not described yet](images/2203c5c1ceb2.webp)

vedendo che gli A-1 sono *reciproci* degli autovalori di A.

Applicando la stima di localizzazione:

![Image on page 91, not described yet](images/00d69ad587d7.webp)

![Image on page 91, not described yet](images/7e249bae06e4.webp)

![Image on page 91, not described yet](images/fa9b94628d44.webp)

Per la dimostrazione:

![Image on page 92, not described yet](images/95cc75ede724.webp)

Citiamo solo questo teorema (con dimostrazione facoltativa che di certo non inserisco):

![Image on page 92, not described yet](images/673ba4fb06a9.webp)

La soluzione numerica di sistemi fortemente mal condizionati viene compensate da un indice di condizionamento enorme con limitati campi applicativi (ambito medico). Se non si usano tecniche particolare di soluzione, piccoli errori di misura possono portare ad errori inaccettabili sulla ricostruzione dell’immagine. Ad esempio per famigle di sistemi con matrici dipendenti da un parametro *h* tale che:

![Image on page 92, not described yet](images/8625b36438ee.webp)

![Image on page 92, not described yet](images/53f41447e7f4.webp)

con tale grafico:

![Image on page 93, not described yet](images/3416172e7ac3.webp)

#### 11/05/2022: Lezione 21 e 22 Riduzione a forma triangolare col metodo di eliminazione gaussiana (MEG), calcolo del determinante, Fattorizzazione LU

Siamo interessati a calcolare il determinante attraverso la riduzione di una matrice quadrata non singolare a forma triangolare. Avendo A ∈ Rnxn, il determinante di A permette di capire le proprietà di una matrice quadrata, infatti se det(A) ≠ 0 allora *Ax = b* ha soluzione unica per ogni *b*, dunque *A è invertibile*.

Esso può avere una definizione ricorsiva, quindi (n – 1) x (n – 1).

Usiamo la formula di Laplace, così descritta:

![Image on page 93, not described yet](images/2b0689d1966a.webp)

Da tale definizione, con i conti espliciti, così i determinanti di matrici piccole (2 x 2 o massimo 3 x 3):

![Image on page 93, not described yet](images/7fcfc1c84df3.webp)

Vediamo una tabella che descrive il calcolo corrispondente ad 1Gflops (109 operazioni aritmetiche al secondo, velocità attuale di un PC) ed 1Pflops (1015 operazioni aritmetiche al secondo):

![Image on page 93, not described yet](images/b10ebb52f15b.webp)

Queste sono operazioni su matrici, ma il tempo effettivo di calcolo diventa davvero gigantesco.

Stimiamo il \# di moltiplicazioni, chiamandolo cnmolt.

![Image on page 94, not described yet](images/b490445e7123.webp)

Quindi il costo computazionale della formula di Laplace è cnlapl \> n!

Usiamo quindi il *metodo di eliminazione gaussiana (meg)*, basato su 2 proprietà fondamentali del determinante che riguardano trasformazioni della matrice, basandoci sul lavoro per righe.

Le proprietà sono:

![Image on page 94, not described yet](images/b741757780ae.webp)

Queste 2 trasformazioni elementari sono alla base del meg (per righe), permettendo di ridurre una matrice quadrata non singolare in forma triangolare. Prendendo un esempio di matrice 3 x 3:

![Image on page 94, not described yet](images/14e081b37e6d.webp)

L’idea, come noto, è l’uso ripetuto della prima regola per mettere zeri in ogni colonna sotto la diagonale principale, arrivando a questa matrice sotto, che sarebbe triangolare superiore, con stesso determinante:

![Image on page 94, not described yet](images/cc8d5768b51d.webp)

Si vede quindi che (usando di nuovo la formula di Laplace, che ricordiamo calcolare la somma dei prodotti degli elementi di una riga o di una colonna per i rispettivi complementi algebrici, sviluppata sull’ultima riga):

![Image on page 94, not described yet](images/39b3853f14f6.webp)

avendo poi che, non essendoci stati scambi di righe: det(A) = det(U) = -1

Quindi il *meg* consiste in una sequenza di n – 1 trasformazioni:

dunque al passo i-esimo la struttura schematica di Ai è:

![Image on page 95, not described yet](images/53f1426c824b.webp)

![Image on page 95, not described yet](images/6742fdf3632c.webp)

Il passo i-esimo per matrici non singolari è:

![Image on page 95, not described yet](images/96431a394264.webp)

Si cita a questo punto un algoritmo scritto in

![Image on page 95, not described yet](images/949aaf755244.webp)

pseudocodice del MEG (qui a destra).

Un paio di osservazioni sul *pivoting* (che sarebbe l’operazione che sceglie una serie di elementi come il primo e fa determinate operazioni (es. Gauss-

Jordan), rendendo questi elementi tutti uguali a zero/tutti diversi da zero):

- mettere qualcosa di diverso da zero sulla diagonale, senza alterare la struttura di zeri a sinistra e cercando sotto la diagonale per l’eventuale scambio.

Sappiamo che se bii = 0 e bki = 0 per ogni k allora det(B) = 0.

- si ha poi un motivo di stabilità numerica dato che, usando elementi diagonali piccoli che compaiono nel denominatore nel coefficiente (bki / bii), si ha la creazione di numeri grandi ed arrotondati, che portano ad una forte perdita di precisione.

Si pone quindi un’operazione utile per generare una *stabilizzazione* del meg.

Il costo computazionale viene così calcolato:

![Image on page 96, not described yet](images/72f833449ca5.webp)

Esso quindi ha costo pari a (n x N)3; tuttavia non ha molto senso fare operazioni vettoriali su tutti i vettori riga perché all’iterazione i-esima i primi elementi delle righe sono nulli e tali restano nella combinazione lineare. Similmente anche l’operazione di annullamento non va fatta dato che, per effetto di successivi arrotondamenti, conviene assegnare direttamente il valore 0.

L’operazione vettoriale va fatta qui:

![Image on page 96, not described yet](images/c2b8e0dc2c86.webp)

![Image on page 96, not described yet](images/9531cf5877bd.webp)

Il meg ha costo computazionale di tipo potenza (o meglio *polinomiale*) in “n”, rendendolo adatto a calcolare determinanti di matrici “grandi”. Riassumendo si vede che cnmeg è asintoticamente proporzionale ad n3 :

![Image on page 96, not described yet](images/0c99790e5250.webp)

Fino ad ora quindi si è visto che con il pivoting superiamo il problema della comparsa di un elemento nullo sulla diagonale ed ha un effetto stabilizzante sull’algoritmo (evitando quindi la generazione di numeri arrotondati troppo grandi e quindi limitando la perdita di precisione nella sottrazione).

Le operazioni di annullamento e scambio si possono in realtà scrivere in forma matriciale, adoperando matrici elementari di trasformazione.

Cominciamo con lo *scambio di 2 righe*, in particolare operando lo scambio della riga *k* con la riga *i* di una generica matrice B ottenuta moltiplicando a sinistra B per la matrice identità in cui sono state scambiate le righe *k* ed *i.*

Prendiamo un esempio 3 x 3:

![Image on page 97, not described yet](images/570ffbf1eecb.webp)

Questa ultima uguaglianza spiega in forma matriciale perché scambiare 2 righe cambia segno al determinante, ricordando che il determinante del prodotto di due matrici è il prodotto dei determinanti:

In merito invece alla *moltiplicazione tra due righe*, l’altra operazione vettoriale chiave del *meg* al passo i-esimo è:

![Image on page 97, not described yet](images/9b21a05e1f08.webp)

![Image on page 97, not described yet](images/3a90e3daa246.webp)

In generale l’operazione tra righe di una matrice B:

corrisponde a moltiplicare a sinistra per la matrice elementare, ottenuta dalla matrice identità mettendo α al punto di 0 come elemento k, i.

![Image on page 97, not described yet](images/130eff2f75e1.webp)

In un esempio 3 x 3:

![Image on page 98, not described yet](images/4da2f5afd901.webp)

Si osservi poi che è una matrice triangolare inferiore con 1 sulla diagonale principale e dunque det(Tk,i(α))=1 e Tk,i(−α)Tk,i (α) = I cioè (Tk,i (α))-1 = Tk,i (−α). Abbiamo poi applicando il pivoting:

![Image on page 98, not described yet](images/845ad05ef401.webp)

cioè:

![Image on page 98, not described yet](images/48e1ff29fdb0.webp)

avendo che det(U) = det(A) = -1, dato che è avvenuto un numero pari di scambi.

In generale il passo i-esimo del meg diventa:

![Image on page 98, not described yet](images/6a1f0aaabf74.webp)

mentre la sequenza completa di trasformazioni è:

![Image on page 98, not described yet](images/8766e23bb5a1.webp)

A questo punto vediamo che il *meg* permette di ottenere una fattorizzazione della matrice di partenza nel prodotto di due matrici triangolari, una superiore ed una inferiore.

Per semplicità ci limitiamo al caso “senza scambi”, quindi in cui il pivoting trova l’elemento di max modulo già sulla diagonale.

Ci sono quindi classi di matrici per cui si può dimostrare, quindi:

![Image on page 98, not described yet](images/73723a8afad3.webp)

![Image on page 98, not described yet](images/e147b292a626.webp)

ricordando che L è una matrice triangolare inferiore:

![Image on page 99, not described yet](images/112af6bc4fb6.webp)

Ciò è vero anche nel caso generale in cui il triangolo sotto la diagonale principale contenga i moltiplicatori del meg. È comunque possibile ottenere una fattorizzazione del tipo:

![Image on page 99, not described yet](images/9bb0439c5983.webp)

avendo che

- U è matrice triangolare superiore ottenuta alla fine del meg
- P matrice di permutazione, dunque invertibile contenente solo 0/1 ed ottenuta come prodotto di matrici di scambio
- L matrice triangolare inferiore con lii = 1 e con i moltiplicatori opportunamente rimescolati nel triangolo inferiore sotto la diagonale e graficamente:

![Image on page 99, not described yet](images/5d5e14be1938.webp)

Concludendo, le fattorizzazioni permettono di decomporre una matrice senza struttura nel prodotto di matrici strutturate ed il costo computazionale della fattorizzazione PA = LU ottenuta con il *meg* coincide con il costo del *meg* stesso, dato che P ed L sono costruite con gli scambi e con i moltiplicatori utilizzati durante il processo di eliminazione.

Dunque:

![Image on page 99, not described yet](images/088f5c031765.webp)

#### 16/05/2022: Lezione 23 - MEG e soluzione di sistemi lineari: sistemi triangolari, uso della fattorizzazione LU, inversione di matrici, MEG e condizionamento

Si parte dal riconsiderare *PA=LU*, come metodo di riduzione di una matrice triangolare superiore come metodo per la *fattorizzazione LU* (Lower Upper, prodotto di una triangolare inferiore per una triangolare superiore).

L’approccio standard è la risoluzione di un sistema lineare *Ax = b* con A non singolare aggiungendo ad *A* una colonna uguale al vettore termine noto *b* applicando le trasformazioni che portano alla forma cosiddetta *orlata* (perché aggiungiamo una colonna alla matrice):

![Image on page 99, not described yet](images/ae4868441f8b.webp)

Le trasformazioni vengono applicate anche al vettore termine noto, ottenendo un sistema triangolare superiore *Ux = β*, equivalente all’esistenza del sistema lineare di partenza *Ax = b* (dato che hanno la stessa soluzione) e a moltiplicare un sistema per una matrice invertibile.

Una volta che si ha il sistema *Ux = β* (immagine sotto), si applica il metodo della *sostituzione* *all’indietro/backward substitution* (consistente nella risoluzione di equazioni lineari algebriche su *Ux = β*)*:*

![Image on page 100, not described yet](images/10472cb89cd8.webp)

avendo una strutturazione progressiva così data per le incognite; l’ultima equazione ne ha una sola:

![Image on page 100, not described yet](images/ae1c2b4575f3.webp)

![Image on page 100, not described yet](images/d5c6fd2709ab.webp)

sostituendola nella penultima equazione, tale che diventi nella sola incognita xn-1

![Image on page 100, not described yet](images/f7fddfdc0365.webp)

ripetendo il procedimento a tutte le righe calcolandone le incognite:

![Image on page 100, not described yet](images/2fbc12a342a6.webp)

avendo il costo computazionale della sostituzione all’indietro dato dalle *n* divisioni, *n – i* moltiplicazioni e *n – i* somme algebriche:

![Image on page 100, not described yet](images/eaabd5912f1f.webp)

avendo che il costo computazione della soluzione di un sistema col MEG:

![Image on page 100, not described yet](images/4b4c04bd4dd8.webp)

Possiamo usare il MEG per risolvere sistemi lineari, passando per la fattorizzazione LU, considerando sempre un sistema *Ax = b* con det ≠ 0 e applicando il MEG con il pivoting ottengo:

![Image on page 101, not described yet](images/c0ce8e2095ff.webp)

![Image on page 101, not described yet](images/64f5278b6fc9.webp)

Per poter risolvere *LUx = Pb* si risolve in cascata la coppia di sistemi, che sono triangolari:

Analogamente un sistema triangolare inferiore si può risolvere con la *sostituzione in* *avanti/forward substitution,* partendo dalla forma estesa di *Ly = c*:

![Image on page 102, not described yet](images/c8ff4f2a36a6.webp)

![Image on page 102, not described yet](images/1c725f63b854.webp)

Al passo i-esimo in formule:

![Image on page 102, not described yet](images/d9388d12d592.webp)

con un costo che per la sostituzione in avanti è n2 flops, ma per una soluzione di un sistema via MEG ed LU:

![Image on page 102, not described yet](images/2eafb3e0c526.webp)

che coincide con il costo della soluzione standard via MEG, dato che il risultato concorda con le trasformazioni del metodo all’ultima colonna della matrice orlata; nella pratica è un modo di calcolare β a posteriori dopo aver ridotto A con forma triangolare e aver calcolato i moltiplicatori.

Situazione utile nella pratica è il calcolo e risoluzione di diversi sistemi con la stessa matrice non singolare A, con termine noto variabile e con M grande:

Applicare il metodo standard M volte avrebbe un costo 2/3n3M flops.

È molto più efficiente calcolare una volta per tutte la fattorizzazione PA = LU per risolvere la sequenza di M sistemi triangolari accoppiati:

![Image on page 102, not described yet](images/f882d3ffec20.webp)

Ora parliamo dell’*inversione di matrici*, usando una proprietà del prodotto matrice-vettore, interpretabile come combinazione lineare delle colonne di *B* tramite i coefficienti di *c*, quindi:

![Image on page 102, not described yet](images/9dc5fc73a7a8.webp)

![Image on page 103, not described yet](images/8bbd99e91822.webp)

È possibile calcolare l’inversa “per colonne” risolvendo *M = n* sistemi lineari, ognuno con una matrice A, in cui il termine noto varia tra gli n vettori coordinati della base canonica.

Usando n volte in calcolo del metodo standard avremmo un costo 2/3n4.

![Image on page 103, not described yet](images/8c8151534c47.webp)

Il MEG discute alcuni aspetti: la generazione di numeri arrotondati sempre più grandi genera una potenziale instabilità, in assenza di controllo sull’elemento diagonale. Il problema viene risolto dal *pivoting, con effetto* *stabilizzante,* avendo che PA è vicinissima ad LU in termini relativi:

![Image on page 103, not described yet](images/3fc06ce94f37.webp)

Tuttavia, quando si va a risolvere un sistema, l’instabilità è problematica se A è mal condizionata, prendendo ad esempio la *matrice di Hilbert* (matrice scarsamente condizionata che ha come termine generale 1/i+j-1):

![Image on page 103, not described yet](images/74ef7865402e.webp)

con HM simmetrica e

![Image on page 103, not described yet](images/051601a691a2.webp)

definita positiva; per questa ultima caratteristica, il pivoting del MEG non agisce nel processo di eliminazione.

Per esempio con *lu* in

Matlab per n=13:

L’errore è dovuto alla crescita esponenziale del condizionamento di Hn in *n*, dato dal fatto che il MEG corrisponde alla risoluzione del sistema:

e prendendo la stima (lezione 20):

![Image on page 104, not described yet](images/6b8d43717454.webp)

aspettandosi quindi una amplificazione che spieghi bene la perdita di tutta la

![Image on page 104, not described yet](images/5d631d1475c6.webp)

precisione, come: Dunque con matrici molto mal condizionate:

- si lavora in precisione estesa, specie se presenti altre fonti di errore oltre gli arrotondamenti - si rinuncia ad usare metodi come il MEG, ricorrendo ad algoritmi speciali per sistemi mal condizionati

#### 16/05/2022: Lezione 24 - Sistemi lineari sovradeterminati, minimi quadrati, sistema delle equazioni normali, fattorizzazione QR

Parliamo di sistemi sovradeterminati, con più righe che colonne, in particolare un sistema Rm x n si ha m \> n.

![Image on page 105, not described yet](images/ddc09ed7c44d.webp)

Generalmente questi sistemi non hanno soluzione in senso classico, dato che non è detto esista una x ∈ Rn \| Ax = b, in particolare:

![Image on page 105, not described yet](images/2839718e5b4b.webp)

Dato che in generale non esiste una soluzione tale che dist2 (b, Ax) = \|\|b – Ax\|\|2 = 0, possiamo cercare *x* in modo tale da minimizzare la distanza e risolvere il problema di minimo in Rn:

![Image on page 105, not described yet](images/a2682f6c0acc.webp)

In questa situazione, l’approssimazione polinomiale ai minimi quadrati realizza:

![Image on page 105, not described yet](images/cdfb63f106b0.webp)

Il problema che affrontiamo è quello ai *minimi quadrati* per un sistema sovradeterminato. Citiamo il *teorema per il sistema delle equazioni “normali” per la soluzione ai minimi quadrati di* *un sistema lineare sovradeterminato*:

![Image on page 105, not described yet](images/8bc12c2faadb.webp)

In merito alla dimostrazione:

![Image on page 105, not described yet](images/5881f15f2816.webp)

Successivamente:

![Image on page 106, not described yet](images/cadc49334fdc.webp)

![Image on page 106, not described yet](images/4715e40cf00c.webp)

![Image on page 106, not described yet](images/0c11c12b063e.webp)

Possiamo quindi dire che la matrice AtA sia quadrata, simmetrica e semidefinita positiva, infatti:

Conseguentemente A ha rango max = n e la soluzione ai minimi quadrati del sistema sovradeterminato è unica. AtA tende ad essere mal condizionata, osservando che:

![Image on page 106, not described yet](images/c3e32de43815.webp)

Consideriamo poi il caso di A quadrata e simmetrica:

![Image on page 106, not described yet](images/17d2426dca38.webp)

Per la soluzione di AtAx = Atb evita di usare direttamente la matrice mal condizionata AtA ed è

![Image on page 106, not described yet](images/240d30792e9c.webp)

basata sulla fattorizzazione QR che scrive una matrice come prodotto di una matrice ortogonale per una matrice triangolare superiore non singolare.

Q è ortogonale, quindi QtQ= I ed

![Image on page 107, not described yet](images/4ceabd5d870b.webp)

Per l’interpretazione del prodotto matrice vettore, cioè il prodotto di A per le colonne di R-1:

![Image on page 107, not described yet](images/93fccd070969.webp)

dunque la colonna j-esima di AR-1 = Q si ottiene come combinazione lineare delle prime j colonne di A ed avendo Q ortogonale, la combinazione lineare ha l’effetto di ortonormalizzare le colonne.

L’algoritmo non è stabile in aritmetica floating-point al crescere del numero di vettori; inoltre, i interessa far vedere come usare la fattorizzazione QR per risolvere il sistema delle equazioni normali per i minimi quadrati.

![Image on page 108, not described yet](images/f8a9fcb53d91.webp)

Non si hanno molti vantaggi da un punto di vista computazionale, tuttavia si ha un grosso vantaggio dal punto di vista della stabilità, perché:

Andremo quindi sempre a risolvere un sistema perturbato con R molto meglio condizionata di AtA.

Si ha che k2(R) = k2(A).

![Image on page 108, not described yet](images/410ca9eb4c4e.webp)
