---
title: "Elementi di Programmazione 1"
lang: it
pages: 67
---

# Elementi di Programmazione 1

![Image on page 1, not described yet](images/c2850142a586.webp)

## Elementi di

## Programmazione 1

### Gabriel Rovesti

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Introduzione

Viene definito algoritmo un insieme di istruzioni ordinato e finito di istruzioni elementari, chiare e non ambigue, per risolvere un problema. Il concetto di algoritmo è generale (non ci sono riferimenti al calcolatore). Di fatto, si hanno:

- 3 elementi
- Un problema da risolvere
- Una sequenza di istruzioni
- Un esecutore di istruzioni
- 2 attori
- Chi crea le istruzioni
- Chi esegue le istruzioni

La risoluzione di un problema spesso implica la risoluzione di una serie di sottoproblemi e spesso significa seguire le istruzioni in modo chiaro, preciso ed ordinato.

*Programmare* significa scrivere algoritmi per il calcolatore

Data la descrizione di un problema da risolvere

1. Si descrive l’algoritmo di risoluzione

2. Si traduce l’algoritmo nel linguaggio di programmazione

- più adatto oppure in quello imposto dal problema

3. Si fornisce prova che il nostro programma fa quello richiesto

- Il tipo di prova dipende dal contesto
- unit tests
- prove di correttezza

A parità di correttezza, come si può migliorare un programma?

1. Efficienza (tempo e spazio), sia a livello algoritmico che implementativo a. Il secondo aspetto è preponderante nel corso, ma tratteremo entrambi b. Cenni di complessità

2. Organizzazione: si codifica (per bene) una volta, poi si riusa il codice a. Si divide il problema in sottoproblemi e si cerca di riusare le soluzioni già implementate in passato

3. Stile a. Il codice deve essere comprensibile ai tuoi colleghi e a te stesso tra 3 mesi.

Notiamo in particolare le specifiche del Linguaggio Macchina.

![Image on page 4, not described yet](images/ed63b8d0926b.webp)

Il linguaggio della macchina è un linguaggio di basso livello (il livello di dettaglio tende a far perdere la visione d’insieme), poiché dipendente dall’architettura.

- Se cambia architettura, dobbiamo aggiornare il programma.
- Difficile da ricordare (sequenze di 0 e 1)
- Soluzione: Il linguaggio assembler è una versione mnemonica del linguaggio macchina, es.

ADD invece della sequenza di bit dell’addizione

- l’assemblatore sostituisce le istruzioni con i corrispondenti codici macchina

Ecco quindi che si fornisce uno strumento che traduca i nostri programmi nel linguaggio della macchina ospite: il traduttore. Distinguiamo le due seguenti nozioni:

- *Interprete*: traduce una istruzione di alto livello e la esegue immediatamente
- più lenta l’esecuzione del programma
- necessita del traduttore per eseguire il programma
- se si ha il traduttore ed il codice sorgente, può essere eseguito su ogni computer - *Compilatore*: traduce tutte le istruzioni assieme che vengono poi eseguite tutte assieme direttamente in linguaggio macchina (C, C++)
- più lenta l’esecuzione del programma
- necessita del traduttore per eseguire il programma
- se si ha il traduttore ed il codice sorgente, può essere eseguito su ogni computer

Possono tuttavia esistere soluzioni intermedie: compilazione in bytecode ed interpretazione (Java). Nel corso viene usato un linguaggio semplice: il C. Esso è linguaggio compilato; insieme ristretto di comandi di base (ci si affida a librerie di funzioni), il compilatore è “facile” da scrivere, quindi portabilità.

La fase di traduzione avviene graficamente come segue:

![Image on page 5, not described yet](images/d2ecf666dacd.webp)

![Image on page 5, not described yet](images/3ad031a49469.webp)

![Image on page 6, not described yet](images/acdbc32f4a48.webp)

![Image on page 6, not described yet](images/e6fd42989ad8.webp)

Esiste comunque un ampio insieme di compilatori di C, basati su ANSI C, una serie di specifiche che standardizzano il comportamento del compilatore.

### Comandi di base

Il C supporta una serie di operatori, principalmente tutti quelli aritmetici, ma anche quelli condizionali e quelli logici.

![Image on page 6, not described yet](images/c1623cb26a7d.webp)

![Image on page 6, not described yet](images/80ac92984f25.webp)

Si noti che:

- ! ha precedenza su &&,\|\|, che si applicano da sinistra a destra (come per le espressioni si usano le parentesi per indicare ordini di precedenza diversi)

Come in matematica, le espressioni e le condizioni possono essere generalizzate utilizzando simboli (variabili) al posto di alcuni valori.

Una variabile ha i seguenti attributi:

- il nome (che definiamo noi)
- l’area di memoria in cui è mantenuto il suo valore (non assegnata dall’utente)
- il tipo: le variabili vengono usate per rappresentare numeri interi, reali, caratteri (in C è definito dall’utente)
- Il tipo è un modo coinciso per dire quanta memoria occupa (dipende dall’architettura della macchina), come leggere o scrivere la sequenza di bit e quali operazioni posso fare con quella variabile.

Le variabili posseggono due vie di assegnamento (cioè, valore corrente che hanno, distinguendo così):

![Image on page 7, not described yet](images/bbef674a21e8.webp)

![Image on page 7, not described yet](images/bab936261aa3.webp)

![Image on page 7, not described yet](images/21b63601669d.webp)

Le variabili, per poter essere usate, vanno *dichiarate*.

![Image on page 7, not described yet](images/b238c4bfa4a3.webp)

Un legame tra una variabile ed un suo attributo si dice statico se è stabilito prima dell’esecuzione e non può essere cambiato in seguito, dinamico altrimenti:

- il valore è un legame dinamico
- In C il tipo è un legame statico (questo implica che il compilatore può identificare i seguenti tipi di

```
errore: int x; x = “Ciao Mondo!”;
```

In C è possibile definire “variabili il cui valore è un legame statico”, quelle che comunemente chiamiamo costanti (es. pi greco)

```
-  const int x = 3; // poiché non possiamo cambiare x, dobbiamo definirne il valore quando
```

dichiariamo la variabile

Le variabili possono avere qualsiasi nome; noi usiamo caratteri alfanumerici, ma il nome non deve iniziare con 0-9 e \_ (underscore). Il C è case sensitive (cioè, distingue tra maiuscolo e minuscolo), ma evitiamo di avere variabili di nome VAR e var oppure variabili che assomigliano ad un comando o ad un elemento del linguaggio: IF, INT. I nomi dovrebbero indicare la loro funzione ed il loro contesto (evitando nomi troppo lunghi).

Scrivere il seguente codice C: */\** *\* Trasformare il valore in gradi fahrenheit della variabile fahr (X) nel* *\* corrispondente valore celsius (Y) arrotondato all'intero inferiore e stampare* *\* "X gradi fahrenheit corrispondono a Y gradi celsius"* *\** *\* Ad esempio se fahr=78 stampa* *\* 78 gradi fahrenheit corrispondono a 25 gradi celsius* *\** *\* Si ricorda che C = (5/9)(F-32)* *\*/*

![Image on page 8, not described yet](images/96c2ba9579c0.webp)

Si noti l’utilizzo della funzione *floor*, che fondamentalmente arrotonda all’interno più basso per difetto. La struttura è composta dalla funzione *main* (oppure, funzione principale) e uno *scanf* che acquisisce un numero (%d).

In C, la funzione main è la funzione di partenza del programma, che viene eseguita al momento del lancio del programma. Il valore di ritorno di main indica lo stato di uscita del programma: un valore di 0 significa che il programma è terminato correttamente, mentre un valore non zero indica un errore o una condizione di uscita anomala.

L'uso di return 0; alla fine del main è una convenzione standard che indica che il programma è terminato correttamente.

Gli *include*, invece, descrivono le librerie incluse → *stdio.h* per l’input/output standard e *math.h*, libreria (collezione di variabili, funzioni, etc.) per le funzioni matematiche.

Proseguiamo con la presenza di condizionali attraverso il meccanismo *if-else (se-altrimenti*).

![Image on page 8, not described yet](images/9c1888cb945e.webp)

![Image on page 8, not described yet](images/60ed3ade48cc.webp)

Possiamo avere anche varianti:

```
-  int x = -2, y;
```

- In questa riga di codice viene dichiarata una variabile intera x con il valore iniziale di -2. In C, un numero intero preceduto da un segno meno (-) è un numero negativo.
- La dichiarazione int x = -2 dichiara una variabile x di tipo intero e la inizializza con il valore - 2. La dichiarazione int y; dichiara una variabile y di tipo intero, ma non la inizializza a un valore specifico. Questo valore verrà assegnato più avanti nel codice.

```
-  y = 3+(x>0?x:-x); // y=5
```

- Il codice assegna il valore “y” utilizzando l'operatore ternario “? :”
- L'operatore ternario “? :” è un modo compatto di scrivere una semplice espressione if-else.

La sintassi generale è la seguente:

- *espressione\_condizionale ? espressione\_vera : espressione\_falsa*
- Nel caso specifico, x\>0 è l'espressione condizionale, che verifica se x è maggiore di 0. Se la condizione è vera (x è effettivamente maggiore di 0), l'espressione vera x viene valutata e utilizzata come valore di y. Se la condizione è falsa (x non è maggiore di 0), l'espressione falsa -x viene valutata e utilizzata come valore di y.
- Dato che x è uguale a -2, la condizione x\>0 è falsa e l'espressione -x viene valutata. Poiché - x è uguale a 2, y viene assegnato con il valore 3 + 2 = 5.

Successivamente, abbiamo l’*iterazione*, che continua ad eseguire comandi finché permane una condizione. Questa normalmente si realizza con il ciclo *while* (finchè):

![Image on page 9, not described yet](images/00ee0680e08a.webp)

Le parentesi graffe racchiudono una sequenza (blocco) di comandi. Sono tipicamente utilizzati in combinazione con altri comandi (if e while), ma possono anche apparire da soli.

Le variabili dichiarate all’interno di un blocco sono dette *locali*:

![Image on page 9, not described yet](images/0a6f0ed7c864.webp)

![Image on page 10, not described yet](images/6201fb963b49.webp)

![Image on page 10, not described yet](images/b3e8683b4a93.webp)

![Image on page 10, not described yet](images/cb472ad1b289.webp)

*/\** *\* Calcolare la somma dei primi n numeri naturali e stamparla a video* *\* Ad es. se n=4 stampa* *\* 10* *\*/*

Un modo efficiente per calcolare la somma dei primi n numeri naturali è utilizzare la formula matematica per calcolare la somma di una progressione aritmetica. La somma dei primi n numeri naturali è data da n \* (n + 1) / 2.

Ecco un esempio di codice che implementa questa formula:

![Image on page 10, not described yet](images/7fad5866dd38.webp)

Questo codice legge n dall’input dell’utente e calcola la somma utilizzando la formula e la stampa a video. L'operazione di divisione intera (/) produce un risultato intero, anche se i due operandi sono numeri a virgola mobile. In questo caso, la divisione intera è sufficiente, poiché la somma dei primi n numeri naturali è sempre un numero intero.

### Correttezza

Nella programmazione ci possono essere varie fonti di errore, dovute alla sintassi (come è scritto il codice, sbagliando a scrivere le parole chiave, istruzioni, etc.) oppure la semantica (significato delle parti di codice). Abbiamo vari strumenti utili:

- Debug: permette di trovare gli errori di implementazione
- Unit testing : può aiutare per individuare errori logici
- Correttezza: aiuta per dimostrare che il nostro programma fa sempre quello che vogliamo

Definiamo quindi:

- Sintassi: insieme di regole che descrive come si possano costruire “frasi” (programmi) validi - Errore di sintassi: il compilatore riesce a tradurre il nostro codice se e solo se rispetta la sintassi del linguaggio

Se non ci riesce la compilazione fallisce e il file eseguibile non viene generato.

- Il compilatore prova a darci informazioni sull’errore (dove si è bloccato e che tipo di problema ha riscontrato)
- Di solito sono molto precise ed utili, ma a volte (per esempio in casi particolari quando ci si dimentica una parentesi, non indicano dove sia esattamente l’errore)

In aggiunta il compilatore analizza il codice per trovare sequenze di istruzioni possibilmente problematiche anche se corrette sintatticamente, i cosiddetti *warning*.

- Es. una variabile utilizzata prima di essere assegnata

```
•  int x, y; y=x+2; // non si sa quanto valga x!
```

- Es. *int x=3; if (x=2) {printf(“x=5”);}* // un assegnamento ha valore di verità vero!
- Es. *for(i=0; i\<10; i=i+1); { printf("%d\\n",i); }*
- Il blocco viene eseguito una volta stampando 10

Per visualizzare tutti i warning usare:

- *gcc –Wall –o file\_eseguibile file\_sorgente.c*

Un programma può quindi avere errori semantici (ossia di logica: il programma non fa quello che si voleva) che si evidenziano a run-time (ossia quando si esegue il programma). Il problema può derivare:

- dalla non correttezza dell’algoritmo
- dall’errata implementazione dello stesso

L’analisi di un programma può essere effettuata tramite

1. l’aggiunta di istruzioni printf in opportuni punti del codice che danno informazioni sulle variabili 2. l’uso di un debugger, ossia un programma che

- esegue il codice in modo controllato e permette di:
- eseguire le istruzioni fermandosi dopo ciascuna
- verificare e cambiare il contenuto delle variabili
- fermarsi automa6camente quando si verificano certe condizioni

Come possiamo verificare che il nostro programma calcola ciò che ci aspettiamo?

- Unit tests: calcoliamo a mano una serie di input/output e poi verifichiamo che il calcolatore restituisca, per ogni input, lo stesso output.
- Un test fallito dimostra che un programma non è corretto
- Una serie di test passati non significa che il programma sia corretto per ogni input, ma soltanto per quelli testati
- In certi casi potremmo dover fornire evidenza che, per un certo insieme di input, l’output sia corretto. In questo caso si procede quasi come se fosse una dimostrazione matematica.

### Funzioni

Per semplificare la struttura di un programma complesso è possibile suddividerlo in moduli, sottoprogrammi o, nel gergo del C, funzioni. Una funzione è una serie di istruzioni che assolvono a un compito preciso (ad es. calcolare se un numero è primo) e a cui è stato dato un nome.

La sintassi è come segue:

![Image on page 12, not described yet](images/64797d23833c.webp)

Ogni funzione può essere considerata un piccolo programma isolato dalle altre funzioni.

Una funzione viene invocata scrivendo il suo nome seguito dalle parentesi ()

- nome\_funzione()

Definire una funzione è come definire un nuovo comando: dopo che il corpo della funzione è stato eseguito, si torna ad eseguire il comando successivo a nome\_funzione().

Una funzione può restituire un valore (per esempio di tipo int), che può essere utilizzato all’interno del codice come se fosse una variabile di quel tipo. Se una funzione non restituisce niente, si usa il tipo void.

![Image on page 12, not described yet](images/f59a4803f37c.webp)

![Image on page 12, not described yet](images/ff19f3deb462.webp)

Vantaggi della programmazione modulare:

- il programma complessivo ha un maggior livello di astrazione perché i moduli “nascondono” al loro interno i dettagli implementativi delle funzionalità realizzate
- il codice per ottenere una certa funzionalità viene scritto una volta sola e viene richiamato ogni volta che è necessario
- il codice complessivo è più corto
- essendo più piccoli, i moduli sono più semplici da implementare e da verificare
- il codice di un modulo correttamente funzionante può essere riutilizzato in altri programmi

Per rendere le funzioni più flessibili ed interessanti, si ha la possibilità di passare, all’interno delle parentesi tonde, dei parametri sui quali la funzione possa operare. Nella definizione della funzione, per ogni parametro bisogna indicare il tipo:

![Image on page 13, not described yet](images/8f407f8c728f.webp)

Gli argomenti che la funzione riceve dal chiamante devono essere memorizzati in opportune variabili locali alla funzione stessa dette *parametri*. I parametri sono automaticamente inizializzati con i valori degli argomenti.

![Image on page 13, not described yet](images/6a89e6ac13af.webp)

Possiamo distinguere i due tipi di parametri:

- I parametri formali sono i parametri dichiarati nella dichiarazione di una funzione o di una procedura. Questi parametri rappresentano le variabili che verranno utilizzate all'interno della funzione per elaborare i dati.
- I parametri attuali sono i valori effettivamente passati alla funzione quando viene chiamata. Questi valori vengono assegnati ai parametri formali all'interno della funzione, che quindi può elaborare i dati.

Ad esempio, consideriamo la seguente funzione:

![Image on page 13, not described yet](images/1aeb80d9ff73.webp)

In questo caso, i parametri formali sono x e y, che rappresentano le variabili utilizzate all'interno della funzione per scambiare i valori. Se la funzione viene chiamata con i valori 1 e 2, i parametri attuali sono 1 e 2. Questi valori verranno assegnati ai parametri formali x e y, e la funzione effettuerà lo scambio dei valori. Argomenti e parametri devono corrispondere in base alla posizione e al numero (almeno per le funzioni che definiremo noi). I nomi dei parametri sono indipendenti dai nomi delle variabili del

Chiamante. Se la funzione non richiede parametri è preferibile indicare void tra le parentesi. In memoria i parametri sono del tutto distinti e indipendenti dagli argomenti, quindi cambiare il valore di un parametro non modifica l’argomento corrispondente.

In merito alla *chiamata di funzione*:

![Image on page 14, not described yet](images/5c372a31069d.webp)

![Image on page 14, not described yet](images/e46f5ab9a59c.webp)

![Image on page 14, not described yet](images/0ed422048440.webp)

![Image on page 14, not described yet](images/ff0e75ac760d.webp)

### Tipi

Il calcolatore è in grado di elaborare differenti tipi di informazione e le procedure di codifica/decodifica vengono eseguite dal calcolatore, quindi devono essere pensate in modo che i dati siano facilmente manipolabili dall’elaboratore (più che facilmente comprensibili dall’uomo).

Segue la *rappresentazione di interi positivi*:

![Image on page 15, not described yet](images/2b441df7c17e.webp)

![Image on page 15, not described yet](images/91056847c0e7.webp)

Per quanto riguarda la *rappresentazione di interi con segno*:

![Image on page 15, not described yet](images/ef4ed83a8d46.webp)

Segue la rappresentazione dei numeri *in complemento a 2*:

![Image on page 15, not described yet](images/161ef1423f3e.webp)

![Image on page 16, not described yet](images/afe6af2a7e09.webp)

I numeri interi positivi sono rappresentati all’interno dell’elaboratore utilizzando un multiplo del byte (generalmente 4 o 8 byte).

Se si vuole verificare la dimensione di un int, il comando sizeof(int) restituisce il numero di byte (celle di memoria) occupati da un int. Il file limits.h (\#include ) riporta una serie di costanti numeriche, tra cui il massimo numero rappresentabile sul computer che si sta usando: INT\_MAX = 2147483647.

![Image on page 16, not described yet](images/41816db5da74.webp)

Per quanto riguarda i *numeri reali*, essi utilizzano la rappresentazione in virgola mobile.

![Image on page 16, not described yet](images/949bc84e2900.webp)

![Image on page 16, not described yet](images/6eeea931c5e5.webp)

![Image on page 16, not described yet](images/00f4d4b34c4c.webp)

In merito ai *caratteri*, Lo standard di codifica più diffuso è il

![Image on page 17, not described yet](images/dc58c8b7f0d6.webp)

codice ASCII, per American Standard Code for Information

Interchange. Esso definisce una tabella di corrispondenza fra ciascun simbolo (carattere minuscolo, maiuscolo, cifre) e un codice a 7 bit (128 caratteri).

Vi è poi UNICODE (UTF-8 e UTF-16): standard proposto a 8 e 16 bit (65.536 caratteri).

Il tipo carattere viene definito con *char* e normalmente si assegna un carattere con degli apici.

```
-  Esempio: char x=’c’;
```

Gli operatori aritmetici ed i comandi sono definiti tra termini dello stesso tipo • Ma il C effettua automaticamente alcune conversioni tra tipi, le *promozioni*:

- il tipo con meno capacità espressiva viene promosso al tipo con maggiore capacità espressiva (ovvero presi due elementi nella tabella a fianco, la conversione avviene a quello più in alto - quando si cambia il tipo di un’espressione (non di una variabile), viene fatta una copia del valore temporanea per effettuare il calcolo

![Image on page 17, not described yet](images/c426f8ddee92.webp)

Si rischia di perdere informazione, ovvero il C non è type-safe.

### Array

Un array è un gruppo di locazioni di memoria contigue che hanno tutte lo stesso tipo.

![Image on page 17, not described yet](images/24ae9e0a8918.webp)

![Image on page 17, not described yet](images/54445f7341c5.webp)

Ad esempio:

![Image on page 18, not described yet](images/c61de949f9f3.webp)

Il C non ha meccanismi di controllo dei confini di un array. Un programma può fare riferimento a un elemento che non esiste e non ricevere un errore!

![Image on page 18, not described yet](images/97770b8b1f12.webp)

Una sequenza di caratteri viene anche chiamata stringa.

![Image on page 18, not described yet](images/2a869c800e7b.webp)

Ora definiamo nel dettaglio le due funzioni citate per acquisizione input e stampa, parte della libreria standard *stdio.h*:

- scanf è utilizzato per leggere dati da un flusso di input, come il tastierino o un file. La sintassi di base di scanf è la seguente:

```
•  scanf("%formato", &variabile);
```

- dove %formato è una stringa di formato che specifica il tipo di dati che verranno letti (ad esempio, %d per un intero, %f per un numero a virgola mobile, %s per una stringa), e &variabile è un puntatore alla variabile in cui verranno memorizzati i dati letti.
- printf è utilizzato per scrivere dati su un flusso di output, come lo schermo o un file. La sintassi di base di printf è la seguente:

```
•  printf("formato", variabile);
```

- dove formato è una stringa di formato che specifica come verranno stampati i dati (ad esempio, %d per un intero, %f per un numero a virgola mobile, %s per una stringa), e variabile è la variabile che contiene i dati da stampare.

Entrambe le funzioni restituiscono un valore intero che indica il numero di elementi elaborati correttamente. Questo può essere utilizzato per verificare se l'elaborazione è stata completata correttamente o se ci sono stati errori.

### Puntatori

![Image on page 19, not described yet](images/07eebd81e2e7.webp)

I puntatori sono uno strumento di basso livello: ci permettono di manipolare altre variabili (altre celle di memoria. Gli indirizzi di memoria (l-valori) sono interi positivi.

Un puntatore è una variabile il cui r-valore è un l-valore.

- Es. int x = 3; //l-valore = 1021, r-valore = 3 la variabile con l-valore 1025 potrebbe essere un puntatore (vedi figura)

Dichiarazione: tipo \*nome;

- Es. int \*ptr = NULL; // l-valore = 1026
- ptr è una variabile di tipo puntatore ad una variabile di tipo intero.

![Image on page 19, not described yet](images/90e1962a397a.webp)

Per ogni Tipo di variabile, esiste il corrispondente tipo “puntatore a Tipo”

- float \*x; char \*c; long \*l, ...
- Esistono pure puntatori a funzioni
- &x (dove x è necessariamente una variabile) restituisce l’l-valore di x
- \*p restituisce la variabile indicata dal r-valore del puntatore p
- & e \*
- hanno precedenza minore di () \[\], ma maggiore degli operatori aritmetici
- sono associativi da destra a sinistra

```
-  int *xptr = &x; // l-valore di xptr = 1025
-  printf(“%p,%d,%p”, xptr, *xptr, &x);  // stampa 1021, 3, 1021
```

![Image on page 19, not described yet](images/4af93e4a324c.webp)

![Image on page 19, not described yet](images/24c76bdb6531.webp)

Attenzione:

- Non usare una variabile non inizializzata (occorre controllare che il puntatore non sia nullo)

![Image on page 19, not described yet](images/7cc08c768254.webp)

- Controllare che il tipo della variabile sia corretto per l’operazione dove si sta per usare.
- &\* sono associativi da destra &\*p = &(\*(p)).
- Memorizzare alla perfezione il significato degli operatori: per esempio \* restituisce la variabile (un oggetto che ha un nome, tipo, l-valore, r-valore) non il suo r-valore.
- \* è usato con due significati diversi 1) nella dichiarazione e 2) nel corpo di una funzione.

Se un puntatore è stato dichiarato ed inizializzato, può essere utilizzato in un’espressione.

![Image on page 20, not described yet](images/a267d8fb16b4.webp)

Si può definire un puntatore ad una variabile puntatore utilizzando più volte il simbolo \* nella dichiarazione

![Image on page 20, not described yet](images/806df72d9d42.webp)

![Image on page 20, not described yet](images/560b612bf6e1.webp)

Distinguiamo i passaggi di parametri in due tipi: *per valore* e *per riferimento*.

![Image on page 20, not described yet](images/4dbbe56aaf69.webp)

![Image on page 20, not described yet](images/e84408bfec82.webp)

![Image on page 21, not described yet](images/610d8faaa4aa.webp)

Notiamo inoltre le seguenti cose:

![Image on page 21, not described yet](images/4f2062ede2a6.webp)

Riferendoci, invece, all’*aritmetica dei puntatori*:

![Image on page 21, not described yet](images/6cf349c4ef3c.webp)

![Image on page 21, not described yet](images/f4074610b2b3.webp)

![Image on page 22, not described yet](images/9d9a65edad7e.webp)

![Image on page 22, not described yet](images/8b1fc6ba871b.webp)

Un esempio visivo di passaggio di parametri con la classica funzione di scambio:

![Image on page 22, not described yet](images/ff0e5368896b.webp)

![Image on page 22, not described yet](images/1066c8d1ca77.webp)

![Image on page 22, not described yet](images/86b176a72da5.webp)

![Image on page 23, not described yet](images/cab2e5739f08.webp)

![Image on page 23, not described yet](images/074d9a0f5458.webp)

![Image on page 23, not described yet](images/15a6bf37a898.webp)

![Image on page 23, not described yet](images/2a9024032557.webp)

Una funzione può restituire un puntatore. Bisogna stare però attenti: le variabili create all’interno della funzione vengono deallocate (distrutte) al termine dell’esecuzione. Qui si ha a che fare con una *dangling* *reference*, cioè un collegamento o un puntatore a un'istruzione, a un elemento di tabella, a un elemento di indice e così via che non contiene più lo stesso contenuto. Se il riferimento non è un indirizzo attualmente valido, o se è valido ma non c'è contenuto in quella posizione, può causare il blocco del computer se il software non è programmato con attenzione.

![Image on page 24, not described yet](images/a892b4edd3b8.webp)

![Image on page 24, not described yet](images/74af19532da0.webp)

Tornando a parlare di stringhe,

![Image on page 24, not described yet](images/53ad52d8952d.webp)

```
consideriamo char string1[] = ”ciao";
```

In memoria viene memorizzato come “ciao\\0”, per cui serve un array con n+1 elementi, dove n è la lunghezza della stringa (5 nell’esempio)

- il carattere \\0 indica la fine della stringa
- il primo elemento di string1 è un char

La prima fase della traduzione da codice C a linguaggio macchine è eseguita dal preprocessore che elimina i commenti e

- crea costanti simboliche che sono *direttive al preprocessore*
- *\#define identificatore testo\_di\_sostituzione*

![Image on page 24, not described yet](images/977123b1816c.webp)

In merito agli *operatori logici*:

![Image on page 24, not described yet](images/bc33ee01ae73.webp)

Gli array possono avere più di una dimensione (es. per rappresentare tabelle, matrici, od oggetti multidimensionali).

![Image on page 24, not described yet](images/75ddf40e4d8c.webp)

![Image on page 25, not described yet](images/9ae36096a571.webp)

![Image on page 25, not described yet](images/99391c27aec1.webp)

I puntatori sono più generali, permettono di avere righe di dimensione diversa:

![Image on page 25, not described yet](images/fcdb9590f38b.webp)

![Image on page 25, not described yet](images/c3004ff4942a.webp)

### Correttezza: PRE e POST Condizioni

Fino ad ora abbiamo detto che un programma è corretto se realizza la consegna. Cerchiamo di essere più formali. Anche se si può dimostrare la correttezza di frammenti di codice o interi programmi, generalmente di dimostra la correttezza di una funzione.

- La Precondizione (PRE) indica ciò che si assume vero prima della chiamata della funzione
- Siamo liberi di scegliere la PRE come vogliamo, ma dovrebbe essere più generale possibile, affinché la nostra funzione sia utilizzabile in più scenari possibili.
- Chi usa la funzione deve rispettare la PRE; chi la crea la assume vera
- La Postcondizione (POST) indica ciò che sarà vero dopo che la funzione sarà eseguita. La POST deve essere utile per dimostrare la consegna

![Image on page 26, not described yet](images/6d852c0a160c.webp)

Se il programma non è corretto, basta fornire un esempio di input/output che non sia corretto.

![Image on page 26, not described yet](images/e92746b6357c.webp)

Al posto dell’if possiamo usare la funzione *assert*, che genera un errore se la condizione al suo interno è falsa e termina il programma:

![Image on page 26, not described yet](images/dc424c4cb210.webp)

![Image on page 26, not described yet](images/67cf0f8f7da2.webp)

Abbiamo inoltre l’invariante di un ciclo è una proprietà che è vera • prima, • durante e • dopo un ciclo. Si usa per dimostrare la POST quando il codice ha un ciclo.

C’è una relazione diretta tra l’invariante e la post:

- all’ iterazione i-esima del ciclo si è risolto il problema fino all’i-esimo elemento della lista (invariante)
- la POST si osserva applicando l’invariante a tutta la lista

![Image on page 27, not described yet](images/9dc0145171b8.webp)

![Image on page 27, not described yet](images/2e90bdbf1323.webp)

![Image on page 27, not described yet](images/b99f30615fc2.webp)

*\* Implementare un'applicazione per cifrare/decifrare messaggi.* *\** *\* - Cifratura -* *\** *\* La cifratura avviene modificando solamente i caratteri* *\* alfanumerici (ovvero le cifre 0-9, le lettere minuscole* *\* a-z, le lettere maiuscole A-Z) del messaggio nel* *\* modo seguente: dato il valore numerico* *\* corrispondente ad un carattere (es. a=97, A=65), e dato un* *\* intero k!=0, la cifratura di un carattere avviene sommando k* *\* al valore numerico del carattere.* *\* Ad esempio se k=2 'a' viene trasformata in 'c', 'B' in 'D', '1'* *\* in '3', '!' in '!' (perché non è un carattere alfanumerico).* *\* Inoltre si deve assicurare che ogni cifra* *\* sia trasformata in una cifra, ogni lettera minuscola in* *\* una lettera minuscola, ogni lettera maiuscola in una* *\* lettera maiuscola. Ciò si ottiene considerando 'a' il* *\* carattere seguente di 'z', 'A' quello di 'Z', '0' quello di '9'.* *\* Ad esempio se k=3 'y' viene trasformata in 'b', 'Z' in 'C',* *\* '7' in '0*

```
#include <stdio.h>
#include <ctype.h>
```

*\#define MAX\_LEN 100*

```
void encrypt(char message[], int k) {
  for (int i = 0; message[i]; i++) {
    if (isdigit(message[i])) {
      message[i] = (message[i] - '0' + k) % 10 + '0';
    } else if (islower(message[i])) {
      message[i] = (message[i] - 'a' + k) % 26 + 'a';
    } else if (isupper(message[i])) {
      message[i] = (message[i] - 'A' + k) % 26 + 'A';
    }
  }
}
void decrypt(char message[], int k) {
  for (int i = 0; message[i]; i++) {
    if (isdigit(message[i])) {
      message[i] = (message[i] - '0' - k + 10) % 10 + '0';
    } else if (islower(message[i])) {
      message[i] = (message[i] - 'a' - k + 26) % 26 + 'a';
    } else if (isupper(message[i])) {
      message[i] = (message[i] - 'A' - k + 26) % 26 + 'A';
    }
  }
}
int main() {
  char message[MAX_LEN];
  int k;
  printf("Enter the message: ");
  scanf("%s", message);
  printf("Enter the key: ");
  scanf("%d", &k);
  encrypt(message, k);
  printf("Encrypted message: %s\n", message);
  decrypt(message, k);
  printf("Decrypted message: %s\n", message);
  return 0;
}
```

In C89 la dimensione di un array deve essere una costante intera positiva (no const), nota a tempo di compilazione (non una variabile, letta da tastiera o meno). Di norma la costante si indica tramite \#define - \#define DIM\_ARRAY 3

```
-  int x[DIM_ARRAY] = {1,2,3} //OK
```

Dal C99 è possibile dichiarare array la cui dimensione non è fissata a tempo di compilazione • Tali array sono implementati internamente in modo diverso dal C. Una delle differenze è che non possono essere

```
inizializzati • int n = 3; int x[n] = {1,2,3}; //NO • x[0]=1; x[1]=2; x[2]=3; //OK
```

### Ricorsione: tipi di ricorsione, correttezza ed induzione

Una funzione è detta ricorsiva se chiama sé stessa.

- Se due funzioni si chiamano l’un l’altra, sono dette mutuamente ricorsive
- La funzione ricorsiva sa risolvere direttamente solo casi particolari di un problema detti casi di base:
- se viene invocata passandole dei dati che costituiscono uno dei casi di base, allora restituisce un risultato
- se invece viene chiamata passandole dei dati che NON costituiscono uno dei casi di base, allora chiama sé stessa (passo ricorsivo) passando dei DATI semplificati/ridotti

![Image on page 29, not described yet](images/da652b8df890.webp)

Un esempio di funzione ricorsiva è il calcolo del fattoriale, che normalmente si indica con n! ed è uguale al prodotto di tutti i numeri interi positivi minori o uguali a n.

![Image on page 29, not described yet](images/be6309353c59.webp)

Spesso la ricorsione permette di risolvere un problema anche molto complesso con poche linee di codice. La ricorsione è poco efficiente perché richiama molte volte una funzione e questo:

- richiede tempo per la gestione dello stack
- consuma molta memoria (alloca un nuovo stack frame a ogni chiamata, definendo una nuova ulteriore istanza delle variabili locali e dei parametri ogni volta)

Qualsiasi problema ricorsivo può essere risolto in modo non ricorsivo (ossia iterativo), ma la soluzione iterativa potrebbe non essere facile da individuare oppure essere (molto) più complessa

L’approccio ricorsivo è in genere da preferire se:

- non ci sono particolari problemi di efficienza e/o di memoria
- è più intuitivo di quello iterativo
- la soluzione iterativa non è evidente o agevole

![Image on page 29, not described yet](images/acd913078fc9.webp)

![Image on page 29, not described yet](images/275355ad54a0.webp)

Per le funzioni ricorsive:

- si modella un problema per casi
- dal più semplice (caso base)
- al più complesso (caso ricorsivo), nel quale si esprime il problema in termini di un caso più semplice
- si esprime la “complessità” mappandola sui numeri naturali
- maggiore il numero n, maggiore la complessità
- i casi base sono collegati ai valori minori minimi che n può assumere nel nostro problema (casi base)

```
-  Fattoriale(0) = 1; Fattoriale(n) = n*Fattoriale(n-1);
```

Nel caso ricorsivo si esprime il problema per il caso n in funzione di un valore minore di n; si continua fino a 29 raggiungere i casi base:

1. Identificare la variabile n da cui dipende la complessità del problema

2. Riconoscere tutti i casi base (se ne perdiamo uno, il programma potrebbe non terminare mai, usare Ctrl-c per interrompere l’esecuzione da terminale)

3. Esprimere il problema per il caso n in funzione di un caso n1\<n

Una funzione ricorsiva può essere utilizzata quando la soluzione di un problema può essere espressa in termini della soluzione di un’istanza più semplice dello stesso problema.

Se vogliamo applicare una soluzione ricorsiva dobbiamo:

- chiarire cosa rende un’istanza di un problema più semplice di un’altra. È possibile associare un numero naturale a tale complessità;
- identificare i casi base, ovvero le istanze più semplici del problema, e come calcolare le loro

```
soluzioni (caso base);
```

- chiarire come, una volta calcolata la soluzione di complessità n, calcolare da essa la soluzione del caso n+1 (caso ricorsivo/induttivo.

![Image on page 30, not described yet](images/c430cd8db761.webp)

![Image on page 30, not described yet](images/adf70d0f6d68.webp)

![Image on page 30, not described yet](images/8a1e5ca44e3d.webp)

![Image on page 30, not described yet](images/3925f52cc898.webp)

![Image on page 31, not described yet](images/4b92f51b2c17.webp)

Per dimostrare la correttezza della ricorsione, si usa il principio di induzione.

![Image on page 31, not described yet](images/90eb40b83d2f.webp)

Vediamo l’esempio nel calcolo del valore minore di array:

![Image on page 31, not described yet](images/32f252718233.webp)

![Image on page 31, not described yet](images/598c42a70965.webp)

![Image on page 31, not described yet](images/9f85fa72dd0f.webp)

Si possono avere vari tipi di ricorsione; ad esempio, si ha una *ricorsione in coda* (tail recursion) quando ogni chiamata ricorsiva esegue il calcolo di valori intermedi e li passa all’invocazione successiva per un’ulteriore elaborazione. In questo modo è l’ultima chiamata quella che calcola il risultato finale. Questo deve poi solo essere passato indietro al chiamante con una semplice return alla terminazione di ciascuna delle chiamate.

![Image on page 32, not described yet](images/8c08edd925ee.webp)

![Image on page 32, not described yet](images/4066ba2d974d.webp)

Nella ricorsione in coda, i dati automatici della chiamata a funzione, salvati sullo stack nei vari stack frame, non servono più alla funzione quando questa torna in esecuzione e alla chiusura vengono solo scartati: di ciascun stack frame serve solo l’indirizzo di ritorno (e il risultato finale).

Una funzione che realizza la ricorsione in coda è facilmente riscrivibile come funzione iterativa con il vantaggio di consumare meno memoria e di essere più veloce (non ci sono chiamate a funzione). Esempio di trasformazione da Ricorsione a Iterazione:

![Image on page 32, not described yet](images/4350570264c5.webp)

![Image on page 32, not described yet](images/6efa700377e4.webp)

![Image on page 32, not described yet](images/3659869e0425.webp)

Cosa stampa il seguente codice?

```
int x; int y=2; int *p, *q = &y; int **qq = &p; **qq = 3; printf("%d\n", **qq);
```

Risultato: 3

Cosa stampa il seguente codice?

```
int y=2; int **qq = &&y; printf("%d\n", **qq)
```

Risultato: 2

Scrivere un programma che dato un numero in input verifichi con una funzione ricorsiva se è primo (restituire 1) oppure no (restituire 0).

```
#include <stdio.h>
int is_prime(int n, int i) {
    if (i == 1)
        return 1;
    if (n % i == 0)
        return 0;
    return is_prime(n, i - 1);
}
int main() {
    int n;
    printf("Inserisci un numero: ");
    scanf("%d", &n);
    if (is_prime(n, n / 2) == 1)
        printf("%d è primo.\n", n);
    else
        printf("%d non è primo.\n", n);
    return 0;
}
```

![Image on page 33, not described yet](images/4e07ea0ea3cc.webp)

Progettare e implementare una delle seguenti funzioni ricorsive (a seconda dove siete) e dimostrate la sua correttezza

- int trova\_elemento(int X\[\], int dim, int elem) (SIETE A CASA) /\* POST restituisce 1 se elem è in X; 0 altrimenti\*
- int array\_pari(int X\[\], int dim) (SEDETE ALLA MIA SINISTRA) /\* POST restituisce 1 se tutti gli elementi di X sono pari; 0 altrimenti
- int conta\_occorrenze(int X\[\], int dim, int x) (SEDETE ALLA MIA DESTRA) /\* POST restituisce il numero di occorrenze di x in X \*/

```
#include <stdio.h>
// Trova l'elemento elem nell'array X di dimensione dim
int trova_elemento(int X[], int dim, int elem) {
    if (dim == 0)
    if (X[dim - 1] == elem)
    return trova_elemento(X, dim - 1, elem);
}
// Verifica che tutti gli elementi di X siano pari
int array_pari(int X[], int dim) {
    if (dim == 0)
        return 1;
    if (X[dim - 1] % 2 != 0)
        return 0;
    return array_pari(X, dim - 1);
}
// Conta il numero di occorrenze di x in X
int conta_occorrenze(int X[], int dim, int x) {
    if (dim == 0)
        return 0;
    if (X[dim - 1] == x)
        return 1 + conta_occorrenze(X, dim - 1, x);
    return conta_occorrenze(X, dim - 1, x);
}
int main() {
    int X[] = {2, 4, 6, 8};
    int dim = sizeof(X) / sizeof(X[0]);
    printf("Array: ");
    for (int i = 0; i < dim; i++)
        printf("%d ", X[i]);
    printf("\n");
    int elem = 6;
    int result = trova_elemento(X, dim, elem);
    if (result == 1)
        printf("%d è presente nell'array.\n", elem);
    else
        printf("%d non è presente nell'array.\n", elem);
    result = array_pari(X, dim);
    if (result == 1)
        printf("Tutti gli elementi dell'array sono pari.\n");
    else
        printf("Non tutti gli elementi dell'array sono pari.\n");
    elem = 8;
    result = conta_occorrenze(X, dim, elem);
    printf("%d compare %d volte nell'array.\n", elem, result);
```

Per dimostrare la correttezza delle tre funzioni, possiamo utilizzare le pre-e post-condizioni.

- La pre-condizione di trova\_elemento è che l'array X sia di dimensione dim, e che l'elemento elem sia di un tipo compatibile con gli elementi di X.
- La post-condizione di trova\_elemento è che, se elem è presente in X, la funzione restituisce 1; altrimenti, restituisce 0.
- La pre-condizione di array\_pari è che l'array X sia di dimensione dim.
- La post-condizione di array\_pari è che, se tutti gli elementi di X sono pari, la funzione restituisce 1; altrimenti, restituisce 0.
- La pre-condizione di conta\_occorrenze è che l'array X sia di dimensione dim, e che x sia di un tipo compatibile con gli elementi di X.
- La post-condizione di conta\_occorrenze è che la funzione restituisce il numero di occorrenze di x in X.

### File multipli, inclusione, variabili globali, variabili statiche ed esercizi

Quando i nostri programmi diventano di grandi dimensioni, o per riutilizzare agevolmente funzioni già realizzate, è possibile implementare queste ultime in un file separato, che poi andremo a “collegare” al nostro file principale.

In realtà si creano due file

- .c con l’implementazione delle funzioni
- .h con le intestazioni (i prototipi) delle funzioni
- Abbiamo già visto alcuni esempi: stdio.h, assert.h

Nel programma principale, per poter utilizzare le funzioni aggiuntive, basta utilizzare la direttiva \#include - \#include (\<\> fanno sì che si cerca tra i file forniti dal sistema operativo)

- \#include “stringhe.h” (“” cerca stringhe.h prima nella cartella corrente)

Se il file header.h contiene

```
• char *test (void);
```

- E nel nostro file principale \#include “header.h”

```
int main (void) {
printf(“%s\n”, test);
}
```

- Allora il preprocessore trasformerà il file principale in

```
char *test (void);
int main (void) {
printf(“%s\n”, test);
}
```

Notare che non abbiamo ancora a disposizione l’implementazione di test. Questo è accettabile nella fase di compilazione, ma l’implementazione della funzione test deve essere raggiungibile nella fase finale di linking. Questo permette la compilazione separata (ma non l’esecuzione!) dei vari file che costituiscono un progetto.

Includere un file header più volte corrisponde ad un errore di compilazione (si dichiara due volte la stessa funzione). Il C mette a disposizione delle direttive del preprocessore per evitarlo. *\#ifndef HEADER\_FILE* *\#define HEADER\_FILE*

```
//contenuto del file header.h: prototipi di funzioni e #define
```

*\#endif*

- le istruzioni tra ifndef ed endif vengono copiate solo se la variabile HEADER\_FILE non è definita

In pratica:

- Se si vuole creare un file con una serie di funzioni, per esempio che operano su stringhe, si deve
- creare il file .h con i prototipi delle funzioni e le \#define (proteggere il file dall’inclusione multipla)
- creare un file .c (con lo stesso nome) che includa il file .h (così il compilatore controlla che le dichiarazioni di funzione sono coerenti)
- Nella fase di compilazione è sufficiente elencare i file .c che vogliamo compilare (non è necessario includere i .h)
- gcc –o programma main.c stringhe.c
- Se i file da compilare sono molti, conviene utilizzare l’utility make per sveltire il processo di compilazione (richiede un file di configurazione, Makefile, nel quale in pratica si specifica il comando gcc )

Le *variabili globali* sono definite fuori da ogni funzione sono dette globali, sono visibili in tutto il file da dove sono definite in poi (a meno che non si definisca una variabile con lo stesso nome in una funzione – in questo caso la variabile globale non è visibile nella funzione).

Le variabili globali sono da in generale da evitare (ogni funzione dovrebbe modificare solamente variabili locali e parametri). Si usano nel caso una variabile debba essere usata in molte funzioni e si debba mantenerne il valore tra ogni chiamata.

![Image on page 36, not described yet](images/de211f1e7d67.webp)

Se vogliamo utilizzare una variabile globale definita in un altro file, dobbiamo ridichiarare la variabile con la parola chiave *extern* davanti alla dichiarazione:

![Image on page 36, not described yet](images/65acddd7406b.webp)

Parliamo ora di *variabili statiche*, le quali:

- sono create all’inizio dell’esecuzione
- mantengono il loro valore per tutta l’esecuzione
- sono accessibili all’interno del blocco dove sono definite

![Image on page 37, not described yet](images/e704efa3cd46.webp)

La visibilità di una variabile static è limitata al file dove è definita.

- Se il qualificatore static viene usato per una variabile globale, questa non potrà essere riferita in un altro file (tramite extern)
- se si usa extern, verrà creata una variabile
- si può utilizzare static con una funzione per renderla visibile solamente nel file dove è definita

Vediamo il passaggio di parametri con le matrici, con alcuni esempi di codice:

![Image on page 37, not described yet](images/d70439e41683.webp)

![Image on page 37, not described yet](images/0d44ef8ac1f6.webp)

![Image on page 38, not described yet](images/aee37ef3460c.webp)

Cosa stampa questo codice?

```
#include <stdio.h>
int c = 2;
int main(void) {
int a = 3;
{
a += 1;
int c;
printf("%d\n", c);
}
}
```

Il codice stamperà "0".

In questo codice, la variabile globale c viene inizializzata a 2. All'interno della funzione main, la variabile locale a viene inizializzata a 3 e poi viene incrementata di 1.

All'interno del blocco delimitato da parentesi graffe, una nuova variabile locale c viene dichiarata e non inizializzata. Quando viene richiamata la funzione printf, viene stampato il valore di questa nuova variabile locale c, che è 0 perché non è stata inizializzata.

La variabile globale c non viene mai utilizzata in questo codice.

Cosa stampa questo codice?

```
#include <stdio.h>
int c = 2;
int main(void) {
int a = 3;
{
a += 1;
int c;
}
printf("%d,%d\n", a, c);
}
```

Il codice stamperà "4,2".

In questo codice, la variabile globale c viene inizializzata a 2. All'interno della funzione main, la variabile locale a viene inizializzata a 3 e poi viene incrementata di 1.

All'interno del blocco delimitato da parentesi graffe, una nuova variabile locale c viene dichiarata e non inizializzata. Questa variabile locale c viene distrutta alla fine del blocco, quindi non influisce sul valore di c che viene stampato dalla funzione printf.

La funzione printf stampa il valore di a e di c, ovvero 4 e 2, rispettivamente.

![Image on page 39, not described yet](images/360dc0d26f65.webp)

![Image on page 39, not described yet](images/9de7e3b506ec.webp)

Dato un array di 6 interi ed un intero x, stampare l’indice nell’array dell’ultima occorrenza di x, oppure “non trovato” se non c’è. int x\[6\] = {2,6,1,5,1,5};

```
#include <stdio.h>
int main(void) {
  int x[] = {2, 6, 1, 5, 1, 5};
  int elem = 5;
  int dim = 6;
  int index = -1;
  for (int i = dim - 1; i >= 0; i--) {
    if (x[i] == elem) {
      index = i;
      break;
  if (index == -1) {
    printf("non trovato\n");
  } else {
    printf("L'ultima occorrenza di %d si trova all'indice %d\n", elem, index);
  }
  return 0;
}
```

L’esercizio su campo fiorito, sarebbe stato possibile risolverlo con una funzione ricorsiva se le mosse possibili fossero state 3: muovi di una casella a sinistra, muovi di una casella in alto, muovi di una casella a

```
destra? Perché? {0,0,0,1,0}, {0,1,0,1,0}, {1,0,0,1,0}, {1,0,1,1,1}, {1,0,1,0,0}
```

- Sì, sarebbe stato possibile risolvere il problema con una funzione ricorsiva se le mosse possibili fossero state 3 (sinistra, alto e destra). La soluzione sarebbe stata simile all'attuale, ma avrebbe incluso anche la possibilità di muoversi a sinistra. Questo avrebbe reso la soluzione più completa e flessibile, poiché avrebbe permesso di considerare un maggior numero di percorsi possibili.

È possibile passare argomenti ad un programma C direttamente da linea di comando al momento dell’esecuzione (invece di leggerli da tastiera).

![Image on page 40, not described yet](images/381e40eac11f.webp)

![Image on page 40, not described yet](images/db4361043e72.webp)

Se volessimo passare dei numeri da linea di comando come argomenti, possiamo convertire le stringhe in numeri:

![Image on page 40, not described yet](images/538f1619c248.webp)

![Image on page 41, not described yet](images/c3519c7d6ede.webp)

![Image on page 41, not described yet](images/a4d2767d9ced.webp)

![Image on page 41, not described yet](images/1a48c7cfabeb.webp)

Scrivere un frammento di codice che stampi la lista dei parametri passati da linea di comando, escluso il nome del programma

```
int main (int argc, char *argv[]) {
   int i;
   for (i = 1; i < argc; i++) {
      printf("Parametro %d: %s\n", i, argv[i]);
   }
   return 0;
}
```

Completare la seguente funzione ricorsiva e mostrarne la correttezza

```
// date n persone in una stanza che stanno salutandosi, calcolare il numero
```

totale di strette di mano

```
unsigned int handshake(unsigned int n) {
//POST Restituisce il numero totale di strette di mano tra n persone
unsigned int handshake(unsigned int n) {
  if (n == 0 || n == 1) {
    return 0;
  } else {
    return (n - 1) + handshake(n - 1);
  }
}
```

La correttezza della funzione può essere dimostrata analizzando il problema alla base della funzione. La formula per calcolare il numero totale di strette di mano tra n persone è data da n choose 2, ovvero n! / (2! \* (n-2)!).

La funzione implementa questa formula utilizzando la ricorsione. Ad ogni chiamata ricorsiva, il numero di persone viene ridotto di 1 e la funzione restituisce n-1 strette di mano più la somma del numero di strette di mano tra le rimanenti n-1 persone.

La condizione di terminazione della ricorsione è quando il numero di persone è minore o uguale a 1, in questo caso la funzione restituisce 0.

Questa implementazione mostra la corretta applicazione della formula per il calcolo del numero di strette di mano e dimostra la corretta implementazione della funzione.

Vediamo qualche esempio di *divide and conquer*, dunque algoritmi che tendono a risolvere sottoproblemi sempre più piccoli e risolvibili.

Ad esempio, la *ricerca binaria* è un algoritmo di ricerca che utilizza un approccio divide-et-impera per trovare un elemento specifico in una struttura di dati ordinata. La funzione di ricerca binaria divide continuamente il set di dati in sotto-insiemi più piccoli finché l'elemento cercato non viene identificato o il sotto-insieme è vuoto.

La ricerca binaria è importante perché è molto più efficiente rispetto alla ricerca sequenziale per grandi set di dati.

![Image on page 42, not described yet](images/2f52e3b8fa56.webp)

![Image on page 43, not described yet](images/6f60232debde.webp)

![Image on page 43, not described yet](images/983994e4e9ab.webp)

- Divide and Conquer consiste in

1. Dividere il problema in sottoproblemi più piccoli.

2. Risolvere ricorsivamente i sottoproblemi

3. Combinare le soluzioni dei sottoproblemi per ottenere la soluzione del problema originale

Notare che la ricorsione è parte integrante della strategia di risoluzione del problema.

Esempio notevole: Mergesort

![Image on page 43, not described yet](images/5ddd45493bcd.webp)

Possiamo inoltre dettagliare gli operatori di Incremento/Decremento, che Forniscono un modo compatto di esprimere espressioni di incremento: x=x+1.

![Image on page 43, not described yet](images/0c2594c817a4.webp)

![Image on page 43, not described yet](images/9b6a5a4b9825.webp)

Gli operatori di incremento e decremento

- si applicano solamente a nomi di variabili: non si può scrivere ++(x + 1)
- hanno priorità rispetto agli altri operatori aritmetici
- permettono di scrivere codice compatto:

![Image on page 44, not described yet](images/e5b0d659ea65.webp)

- ma, a volte, meno leggibile

```
int i=1; printf("%d\n", 3*i+++3+i); //stampa 8
```

### Cenni di complessità computazionale

La complessità computazionale è la misura del tempo e delle risorse computazionali richiesti da un algoritmo per risolvere un problema in base alla dimensione dell'input. Questa disciplina studia le proprietà dei problemi algoritmici e delle soluzioni ad essi associate, classificandole in categorie come facile, difficile o impossibile da risolvere in un tempo ragionevole. La complessità computazionale è importante perché ci aiuta a comprendere i limiti delle tecnologie informatiche e a progettare sistemi efficienti per affrontare problemi complessi. Inoltre, la comprensione della complessità computazionale è fondamentale per la progettazione di algoritmi e sistemi sicuri e affidabili.

Un algoritmo è significativamente più efficiente di un altro se la sua complessità è minore.

Problema: creare una funzione che, dato un array in input, verifichi se il primo elemento di un array è uguale al secondo

- Misuriamo il tempi di esecuzione in termini del numero di istruzioni che vengono eseguite
- Il tempo di esecuzione è indipendente dalla dimensione dell’array
- Il tempo di esecuzione è costante, si scrive O(1)
- O(1) non significa che viene eseguita esa3amente una istruzione,
- O(1) significa che il tempo di esecuzione è costante, ovvero che esiste una funzione costante che è un limite superiore al tempo di esecuzione
- Problema 2: creare una funzione che, dato un array in input, verifichi se il primo elemento di un array è uguale al secondo, terzo e quarto
- Tempo di esecuzione: O(1)

![Image on page 44, not described yet](images/ad12dfcaac83.webp)

![Image on page 45, not described yet](images/d82ef4830399.webp)

Come detto, è possibile realizzare *puntatori a funzione*; il nome di un array è in realtà l’indirizzo in memoria del primo elemento dell’array, ma il nome di una funzione è in realtà l’indirizzo in memoria di partenza del codice della funzione stessa.

Possiamo assegnare ad un puntatore una funzione, passarle come parametro.

Come indichiamo un puntatore a funzione?

- *tipo\_restituito (\* nome\_funzione)(parametri)*
- *int (\*compare)(int a, int b)*

![Image on page 45, not described yet](images/2a31f810b332.webp)

![Image on page 45, not described yet](images/4311dc834e12.webp)

Un modo compatto per creare un menu nel quale l’utente indica con un numero la funzionalità desiderata è quello di creare un array di puntatori a funzioni e poi richiamare la funzione dell’indice nell’array corrispondente alla scelta dell’utente:

```
void function1(int a);
void function2(int b);
void function3(int c);
void (*f[3])(int) = { function1, function2, function3 };
```

*scanf(“%d”, &choice); (\*f\[choice\])(choice); void function1(int a) { printf("You entered %d so function1 was*

```
called\n\n", a); }
```

Il calcolatore non è in grado di generare una sequenza casuale di numeri. È però in grado di generare in modo deterministico una sequenza di numeri pseudocasuale, ovvero deterministica ma che abbia le stesse 45 proprietà di numeri casuali (es. distribuzione uniforme)

Le funzioni per generare numeri casuali sono definite in \<stdlib.h\>, quali:

- rand() restituisce un intero x. 0 \<= x \<= RAND\_MAX (generalmente almeno 2^8)
- la sequenza di numeri casuali dipende dal valore passato alla funzione srand()

```
• unsigned int seed; srand(seed);
```

- se utilizziamo lo stesso valore di seed, otterremo la stessa sequenza di valori casuali

Simulare il tiro di un dado 100 volte e stampare le frequenze dei valori ottenuti in C

```
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
```

*\#define NUM\_ROLLS 100* *\#define NUM\_SIDES 6*

```
int main(void) {
  int i, result, frequency[NUM_SIDES + 1] = {0};
  srand(time(NULL));
  for (i = 0; i < NUM_ROLLS; i++) {
    result = rand() % NUM_SIDES + 1;
    ++frequency[result];
  }
  printf("Side\tFrequency\n");
  for (i = 1; i <= NUM_SIDES; i++) {
    printf("%d\t%d\n", i, frequency[i]);
  }
  return 0;
}
```

Il codice utilizza la funzione rand per generare un numero casuale che rappresenta il risultato del lancio di un dado. La funzione srand viene utilizzata per inizializzare il generatore di numeri casuali con un valore univoco basato sul tempo corrente. La variabile frequency viene utilizzata per tenere traccia delle frequenze dei risultati dei lanci. Alla fine, il codice stampa i risultati sotto forma di una tabella.

### Struct ed union, enum, file in C, operazioni sui file/file binari, allocazione  46 della memoria

Le strutture (o “aggregati”) in C sono collezioni di variabili collegate sotto un unico nome

- ︎ Possono contenere variabili di tipi differenti (contrariamente agli array che contengono solo elementi dello stesso tipo)
- ︎ Le strutture sono comunemente usate per definire record di dati da memorizzare in file
- ︎ I puntatori e le strutture facilitano la creazione di strutture dati complesse (come as es. liste, code, pile, alberi…)

Esse sono tipi di dati derivati, costituite usando elementi (membri) di altri tipi, normalmente definite con la parola chiave *struct*.

![Image on page 47, not described yet](images/b34fc2bcc66b.webp)

Il tipo dei membri di una struct può essere qualsiasi:

- ︎ Scalare (int, float, char, …)
- ︎ Aggregato (vettori, stringhe, altre struct, union, …)

![Image on page 47, not described yet](images/acbfca5948e9.webp)

Le definizioni di strutture non riservano alcuno spazio di memoria ma creano un nuovo tipo di dati. Le variabili di tipo struttura si dichiarano come tutte le altre variabili di tipo “standard” (i.e. int, float, char, etc.)

![Image on page 47, not described yet](images/d609fe09aa9e.webp)

![Image on page 48, not described yet](images/0835d23c98cc.webp)

Le strutture possono essere inizializzate usando liste di inizializzatori (espressioni costanti), così come gli array.

![Image on page 49, not described yet](images/87c32143bab9.webp)

Si usano due operatori per accedere ai singoli membri:

- L’operatore di membro di struttura: .
- L’operatore di puntatore a struttura: -\>

![Image on page 49, not described yet](images/db500ba2cee1.webp)

- Nota: l’espressioni studPtr-\>cognome è del tutto equivalente a (\*studPtr).cognome
- L’operatore . ha infatti precedenza rispetto all’operatore \* 14
- Questo significa che \*studPtr.cognome equivarrebbe a \*(studPtr.cognome), ossia la variabile puntata dal membro cognome che dovrebbe essere quindi un puntatore

Una variabile struct può essere assegnata ad un’altra (dello stesso tipo) usando l’operatore =

- L’assegnazione avviene mediante copia del contenuto (i.e. non del puntatore)
- Questo vale anche per le stringhe (se uno dei membri della struttura è una stringa, viene copiata l’intera stringa e non il suo puntatore), per gli array, etc.

È buona regola combinare la definizione di strutture con typedef per maggiore leggibilità.

![Image on page 49, not described yet](images/7d8530eaf471.webp)

In sostanza typedef viene usato per assegnare nomi simbolici (alias) a tipi di dato.

Solitamente struct e typedef vengono usati assieme, ma un esempio classico di utilizzo di typedef è anche il seguente:

![Image on page 50, not described yet](images/bcfcbb5359a8.webp)

- Vi è una certa somiglianza tra typedef e \#define (entrambi permettono di definire alias / nomi simbolici), tuttavia:
- typedef è limitato alla definizione di alias per tipi
- \#define è “più generale” (ad es. possiamo definire alias per valori) ed è processato dal preprocessore, mentre le istruzioni typedef sono processate dal compilatore

I membri di una struttura sono allocati contiguamente in memoria, seguendo lo stesso ordine di definizione - Tra un membro ed il successivo possono esserci spazi intermedi di “allineamento” della memoria

- Tali spazi non sono indirizzabili e hanno contenuto indefinito
- La presenza di spazi intermedi dipende dal microprocessore (molti richiedono che le variabili siano allocate a indirizzi multipli di un certo valore, ad esempio 4 byte, 8 byte, …)

In tipi possono occupare un numero diverso di byte a seconda dell’architettura / compilatore.

Un operatore molto utile (ed usato) in C è *sizeof*.

Si tratta di un operatore unario che restituisce il numero di bytes necessario ad allocare un tipo o una variabile.

![Image on page 50, not described yet](images/209bb4e2f8bd.webp)

Essendo a tutti gli effetti nuovi tipi, possiamo usare le strutture come parametri di funzione, perciò il passaggio delle variabili avviene per valore (a meno che non si effettui il passaggio di un puntatore). Una funzione può anche restituire una variabile di tipo struct.

Nota: se i parametri / valore restituito sono struct, può esserci un overhead significativo a run time (può essere molto pesante).

Perché chiamante e funzione chiamata “riconoscano” la stessa struct, la definizione deve esse unica.

- Nel caso (frequente) di progetti con file multipli, la definizione della struttura deve essere ripetuta in tutti i file
- Tipicamente questa viene inserita in un file di header
- Più precisamente le definizioni della struttura devono essere tra loro compatibili
- Ciò significa che devono avere stesso numero di membri, con lo stesso nome, nello stesso ordine e con tipi tra loro compatibili

Come le strutture, un’unione è un tipo di dati derivato.

- Una unione viene definita con la parola chiave: *union*
- Contrariamente a quanto avviene nelle strutture, tutti i membri di una unione condividono la stessa memoria
- I membri di una unione possono essere di qualunque tipo, ed il numero di byte utilizzati per memorizzare una unione è pari a quello dell’elemento più grande

Strutture e unioni sono quindi molto simili tra loro, ma le unioni hanno lo scopo di evitare l’eventuale spreco di memoria causato da membri non utilizzati.

![Image on page 51, not described yet](images/4066623b8fb4.webp)

Il C consente di specificare il numero di bit con cui memorizzare un membro int o unsigned int.

- Questo costrutto viene chiamato campo di bit
- Può essere definito sia per strutture che per unioni
- L’obiettivo dei campi di bit è quello di ottimizzare / minimizzare il numero di bit necessari per rappresentare il dato

I campi di bit si specificano all’interno della definizione della struttura col simbolo : seguito da \<num\_bit\>

![Image on page 51, not described yet](images/5aa53ae4c4a7.webp)

I campi di bit sono accorpati in modo da costituire gruppi di byte chiami *storage unit*:

- Ciascuna storage unit è pari alla dimensione di un int
- L’ordine di memorizzazione dei campi nelle storage unit dipende dal particolare compilatore / implementazione
- In generale non è quindi possibile determinare con esattezza la posizione di un campo di bit: pertanto non è possibile definire un puntatore diretto a campo di bit
- Si possono definire campi anonimi (senza assegnare un nome al campo) che possono essere utilizzati per “riempire” i bit di una storage unit e forzare la memorizzazione del membro seguente all’inizio della successiva storage unit

![Image on page 51, not described yet](images/cae7ba75260a.webp)

Finora abbiamo visto come accedere a file di testo in modalità sequenziale. L’accesso ai dati però è inefficiente, e in molti casi vorremmo trattare dati grezzi e non solo testo

- I file di testo sono formati da righe/stringhe di caratteri (ad es. con codifica ASCII) terminate dal simbolo ‘\\n’
- Un’alternativa è quindi quella dei file binari: un file binario è, in pratica, una generica sequenza di byte “grezzi”

Nei file binari si dovrebbe parlare più propriamente di byte, anche se spesso viene usato il termine carattere. Generalmente i byte vengono raggruppati in blocchi di byte chiamati record, in cui ognuno viene letto/scritto in un’unica operazione. Quando i record hanno la stessa dimensione, l’accesso al record nesimo è molto veloce perché (se il record occupa L byte) la sua posizione sarà n\*L ; in questo caso si parla di file ad accesso diretto (o casuale).

I file binari si aprono con fopen() ma indicando i modi binari (simili ai file di testo ma con lettera ‘b’) - "rb", "wb", "ab", "r+b" o "rb+", "w+b" o “wb+", "a+b" o “ab+"

- La differenza tra “r+b” e “w+b” è solo nell’apertura (come nel caso dei file di testo)

Anche i file binari si chiudono con fclose().

Parliamo ora delle enumerazioni, che sono un insieme di costanti intere rappresentate da identificatori. Vengono definite con la parola chiave *enum* e si definiscono in modo simile a strutture/unioni.

Fondamentalmente, avere una *enum* equivale a usare delle *\#define* multiple.

![Image on page 52, not described yet](images/59febed7c4eb.webp)

![Image on page 52, not described yet](images/32aa679ded15.webp)

In merito ai valori:

- ︎ Se non assegnati esplicitamente, i valori corrispondenti alle costanti elencate nella enumerazione partono da 0
- ︎ In generale una costante non assegnata in posizione i+1 assume il valore della costante i-esima + 1

![Image on page 52, not described yet](images/61fd211e228b.webp)

Ora parliamo dei file, visti in C come uno stream (flusso) sequenziale di byte:

- I file non terminano con un carattere “speciale” ma alcune funzioni restituiscono il valore EOF (endof-file)
- Un file può essere “paragonato” ad una lunga stringa; il file viene prima aperto, associato ad uno stream, e infine chiuso

Tre stream standard vengono aperti automaticamente quando inizia l’esecuzione di un programma:

- Lo standard input (che riceve input dalla tastiera)
- Lo standard output (che stampa output a schermo)
- Lo standard error (che stampa messaggi di errore a schermo)

Gli stream forniscono un “canale di comunicazione” tra programmi e file:

- ad esempio, lo stream standard input permette ad un programma di leggere dati dalla tastiera - lo stream standard output permette ad un programma di stampare dati sullo schermo

Possiamo quindi dire che il sistema di I/O del C crea un livello di astrazione fra programma e dispositivo - Lo stream è questa astrazione e il dispositivo su cui avvengono le operazioni è chiamato file

Per accedere ad un dato specifico occorre posizionarsi al byte esatto in cui inizia il dato stesso.

- File ad accesso sequenziale
- Hanno blocchi di informazione (record) di lunghezza variabile
- Per accedere al record n, occorre leggere tutti i precedenti n-1
- File ad accesso diretto (o casuale)
- Hanno record di lunghezza fissa
- La lunghezza L del record viene fissata dal programmatore
- Per accedere al record n, il byte d’inizio corrisponderà a n\*L
- File di testo
- Sono sequenze di caratteri organizzare in righe
- Ogni riga è terminata da un carattere speciale di ritorno a capo (in C le funzioni I/O per stringhe e caratteri usano ‘\\n’)
- File binari
- Sono sequenze “grezze” di byte

L’apertura di un file restituisce un puntatore a struttura FILE (definita in stdio.h), in cui vengono salvate le informazioni e caratteristiche.

- Standard input, output ed error, sono manipolati usando stdin, stdout e stderr

La libreria standard fornisce varie funzioni di lettura e scrittura su file:

- fgetc e fputc (simili a getchar e putchar)
- fgets e fputs (per leggere/scrivere una riga da file)
- fscanf e fprintf (analoghi a scanf e printf)
- fread e fwrite

Ogni accesso a un file avviene attraverso una variabile di tipo FILE che si riferisce a tale struttura.

- Concretamente occorre quindi dichiarare un puntatore a FILE (ad es. FILE \*fp;)
- La struttura FILE contiene varie informazioni “di sistema”; tra queste è molto importante il file position pointer che memorizza il punto (offset) del prossimo byte da leggere o da scrivere

Una volta dichiarata una variabile puntatore a FILE occorre creare una “linea di comunicazione” col file - La funzione fopen permette di aprire il file associandolo ad un puntatore a struttura FILE

- La funzione fopen ha due argomenti:
- una stringa contenente il nome (indirizzo) del file
- una stringa che indica la modalità di apertura del file stesso
- Terminata l’elaborazione il file verrà chiuso con fclose

![Image on page 53, not described yet](images/4ae867fe69c5.webp)

- Se il file non può essere aperto il puntatore sarà uguale a NULL
- Nella pratica è quindi buona regola verificare sempre che l’apertura del file sia andata a termine nel modo corretto

![Image on page 54, not described yet](images/60db5bc1a338.webp)

![Image on page 54, not described yet](images/ed719140e166.webp)

Nota: l’apertura di un file in modalità aggiornamento permette sia la lettura che scrittura dello stesso. Ci sono diverse modalità in aggiornamento:

- ︎ “r+”: lettura/scrittura; il file deve esistere
- ︎ “w+”: lettura/scrittura; crea il file vuoto
- ︎ “a+”: lettura/scrittura al fondo; se il file non esiste lo crea, e aggiunge alla fine se invece già esiste La differenza tra “r+” e “w+” è solo nell’apertura.

Ogni accesso (lettura o scrittura) avviene in modo sequenziale a partire dalla posizione di offset corrente. Nei file di testo le funzioni di I/O sono analoghe a quelle per le stringhe (salvo indicazione del puntatore a FILE):

![Image on page 54, not described yet](images/2a3faff20888.webp)

Le operazioni su file (cioè su disco) sono lente. I dati diretti a file di output sono perciò accumulati temporaneamente in memoria (in uno spazio di buffer).

- Quando il buffer è pieno, o si esegue una fclose, il buffer viene svuotato ed i dati sono inviati tutti assieme (flush)
- Possiamo anche forzare una operazione di flush del buffer associato al file puntato da fp con:

```
fflush(fp);
```

Listiamo altre funzioni su file:

![Image on page 55, not described yet](images/274b715e545e.webp)

![Image on page 55, not described yet](images/09f05982492a.webp)

![Image on page 55, not described yet](images/1871e8cbdbea.webp)

Finora abbiamo visto come accedere a file di testo in modalità sequenziale. L’accesso ai dati però è inefficiente, e in molti casi vorremmo trattare dati grezzi e non solo testo

- I file di testo sono formati da righe/stringhe di caratteri (ad es. con codifica ASCII) terminate dal simbolo ‘\\n’
- Un’alternativa è quindi quella dei file binari: un file binario è, in pratica, una generica sequenza di byte “grezzi”

Nei file binari si dovrebbe parlare più propriamente di byte, anche se spesso viene usato il termine carattere

- Generalmente i byte vengono raggruppati in blocchi di byte chiamati record
- Ogni record viene letto/scritto in un’unica operazione

Quando i record hanno la stessa dimensione, l’accesso al record n-esimo è molto veloce perché (se il record occupa L byte) la sua posizione sarà n\*L

- In questo caso si parla di file ad accesso diretto (o casuale)

Similmente ai file di testo, anche i file binari si aprono con fopen() e chiudono con fclose(), solo che abbiamo le stesse direttive ma con la lettera “b” (binary).

![Image on page 55, not described yet](images/42622ae76e90.webp)

I file binari possono avere problemi di portabilità tra architetture (causati da diverse strategie di memorizzazione).

![Image on page 56, not described yet](images/612f7c907f22.webp)

Per le operazioni di lettura, dettagliamo funzione ed esempi.

![Image on page 56, not described yet](images/610bb83803eb.webp)

![Image on page 56, not described yet](images/9554d4c45f72.webp)

Dettagliamo ora, con la stessa struttura, le operazioni di scrittura.

![Image on page 56, not described yet](images/8dff021e0f8c.webp)

![Image on page 56, not described yet](images/ddc296fbe74f.webp)

![Image on page 56, not described yet](images/7b08ba4ff537.webp)

Ricapitolando quanto detto:

- ︎ Le funzioni fread e fwrite leggono e scrivono un numero di byte pari a \*
- ︎ Le funzioni ricevono un semplice puntatore al blocco e non hanno alcuna informazione sul contenuto del blocco stesso
- ︎ Solo quando il blocco viene letto da fread e viene fatto un cast (anche implicito) assegnandolo ad una variabile, esso assume un significato specifico

![Image on page 57, not described yet](images/28ca5203b6a5.webp)

Parliamo invece del posizionamento nei file binari.

![Image on page 57, not described yet](images/a9a1380d8ea6.webp)

![Image on page 57, not described yet](images/86fe9ab325e4.webp)

Come detto più volte, le operazioni di I/O su file sono estremamente lente. I file infatti sono un classico esempio di memoria di storage (archivio) e non di lavoro.

- Conviene quindi limitare il più possibile l’accesso a file effettuando le operazioni di I/O strettamente necessarie
- Solitamente si caricano i dati in memoria (in opportune strutture dati) e si aggiorna il file solo alla fine dell’elaborazione dei dati

Il termine allocazione della memoria viene utilizzato per indicare l’assegnazione di un blocco di memoria RAM. La memoria RAM può essere allocata:

- Staticamente
- Si ha principalmente per le variabili di tipo globale (e per le variabili definite static)
- Il blocco di memoria viene definito al momento della compilazione del codice
- La memoria (nel segmento DATA) viene allocata prima dell’avvio del programma
- Nota bene: a run-time la dimensione del blocco non è più modificabile ed il blocco di memoria non viene mai rilasciato

![Image on page 58, not described yet](images/853dd523c732.webp)

- Automaticamente
- Si ha quando in una funzione (anche il main) viene definita una variabile locale o un parametro
- Anche in questo caso il blocco di memoria viene definito al momento della compilazione del codice
- La memoria viene allocata nello STACK a run-time
- Nota bene: a run-time la dimensione del blocco non è più modificabile ed il blocco viene rilasciato automaticamente al termine dell’esecuzione della funzione

![Image on page 58, not described yet](images/a5285c20c36a.webp)

L’allocazione automatica della memoria può avvenire con una struttura apposita definita come *stack*, oppure pila, struttura dati LIFO (Last In First Out). Esso è costituito da blocchi contigui di memoria allocati in modo lineare a partire da indirizzi di memoria alti. Ha una dimensione pre-fissata e (relativamente) limitata che può causare errori di stack overflow.

- Dinamicamente
- L’allocazione dinamica della memoria è sotto il controllo del programmatore ed avviene 58 mediante funzioni apposite
- Il blocco di memoria in questo caso viene sia definito che allocato a run-time; l’allocazione di memoria è nello HEAP
- La dimensione del blocco è in buona sostanza un argomento della funzione di allocazione
- Attenzione: a run-time la dimensione è modificabile e il blocco è rilasciato solo esplicitamente mediante la chiamata di una funzione apposita

Riguardo all’allocazione dinamica, il nucleo centrale del sistema di allocazione dinamica della memoria in C è costituito dalle funzioni:

- malloc(): alloca un blocco di memoria libera

![Image on page 59, not described yet](images/0ea6911ff0e6.webp)

![Image on page 59, not described yet](images/f112309b3302.webp)

![Image on page 59, not described yet](images/5224e3ae5435.webp)

- free(): libera la memoria precedentemente allocata
- Tali funzioni sono definite nella libreria \<stdlib.h\>

L’allocazione dinamica è fondamentale nella pratica (spesso le necessità di memoria non sono note a priori) - Questo vale innanzitutto per le variabili / strutture dati “semplici”

- Ma è sostanzialmente inevitabile per le strutture dati più avanzate (liste, alberi, grafi, …)

Oltre a malloc(), ci sono altre funzioni di allocazione dinamica della memoria:

- calloc: ha prototipo void \*calloc(size\_t , size\_t ) ed alloca una quantità di memorai pari a num\*size (ossia tali da contenere un array di elementi, ciascuno di bytes)
- realloc: ha prototipo void \*realloc(void\* , size\_t ) e ridimensiona a byte il blocco di memoria puntato da ptr (creato con una malloc/calloc), preservandone il contenuto

### Liste collegate con puntatori (linked lists), alberi, alberi binari di ricerca  59

Una lista è una successione finita di elementi di un tipo.

L’informazione codificata dalla lista riguarda:

- La successione di elementi (valori)
- La relazione di ordine tra gli elementi stessi 20

La lista è qualificata non solo dai valori che rappresenta ma anche dalle operazioni che ci si eseguono:

- Inserimento e cancellazione (in testa, coda, intermedia)
- Visita / ricerca
- Inizializzazione

Possiamo ottenere diverse tipologie di lista definendo diverse modalità di inserimento/cancellazione elementi:

- pila (stack): è una struttura di tipo LIFO, i.e. “last in first out”
- coda (queue): è una struttura di tipo FIFO, i.e. “first in first out”

Una lista può essere rappresentata:

- In forma sequenziale: gli elementi sono rappresentati in un array e il loro ordine è codificato in modo implicito dalla posizione
- In forma collegata: in questo caso la relazione è resa esplicita e ogni elemento è associato all’informazione che identifica il successore (questa può essere un indice o un puntatore

Una lista collegata con puntatori è una successione di elementi (nodi) connessi da puntatori.

Le liste collegate sono strutture dinamiche e la loro dimensione può aumentare/diminuire a run time. Gli array invece hanno dimensione pre-fissata e possono riempirsi.

- Gli elementi di un array sono memorizzati in modo contiguo;
- questo permette l’accesso immediato ad un elemento
- ma le inserzioni o cancellazioni di un elemento sono lente
- Gli elementi di una lista collegata, seppur “logicamente” in sequenza, occuperanno indirizzi di memoria non contigui

Le liste collegate non offrono un accesso immediato ai loro elementi, ma inserimento/cancellazione di elementi possono seguire diverse strategie.

![Image on page 60, not described yet](images/912728d47e9a.webp)

Esempio / rappresentazione grafica di una lista collegata:

![Image on page 60, not described yet](images/4263f081515d.webp)

L’utilizzo di liste collegate richiede la definizione di alcune funzioni di base:

- inizializzazione
- visita (solitamente stamperà i valori dei nodi)
- ricerca di un elemento
- inserimento
- cancellazione

Vediamo un insieme di funzioni:

```
#include <stdio.h>
#include <stdlib.h>
struct nodoLista {
    int valore;
    struct nodoLista *nextPtr;
};
typedef struct nodoLista Lista;
void init(Lista **ptrPtr);
int isempty(Lista *ptr);
void print_list(Lista *ptr);
void print_list_rec(Lista *ptr);
void pre_insert(Lista **ptrPtr, int val);
void suf_insert(Lista **ptrPtr, int val);
void suf_insert_rec(Lista **ptrPtr, int val);
void ord_insert(Lista **ptrPtr, int val);
int main(void) {
    //Lista *pila = NULL;
    Lista *pila;
    init(&pila);
    printf("Lista vuota? %d\n", isempty(pila));
    suf_insert_rec(&pila, 17);
    printf("Lista vuota? %d\n", isempty(pila));
    suf_insert_rec(&pila, 29);
    suf_insert_rec(&pila, 5);
    //suf_insert(&pila, 32);
    //suf_insert(&pila, 93);
    print_list(pila);
    print_list_rec(pila);
    return 0;
}
void init(Lista **ptrPtr) {
    *ptrPtr = NULL;
}
// restituisce 1 se la lista è vuota, 0 altrimenti
int isempty(Lista *ptr) {
    return ptr == NULL;
}
void print_list(Lista *ptr) {
    while(ptr != NULL) {
        printf("%d ", ptr->valore);
        ptr = ptr->nextPtr;
    }
    printf("\n");
}
void print_list_rec(Lista *ptr) {
    if(ptr != NULL) {
        printf("%d ", ptr->valore);
        //ptr = ptr->nextPtr;
        print_list_rec(ptr->nextPtr);
    }
    printf("\n");
}
// inserimento in testa
void pre_insert(Lista **ptrPtr, int val) {
    Lista *tmpPtr;
    tmpPtr = *ptrPtr;
    *ptrPtr = malloc(sizeof(Lista));
    (*ptrPtr)->valore = val;
    (*ptrPtr)->nextPtr = tmpPtr;
}
// inserimento in coda
void suf_insert(Lista **ptrPtr, int val) {
    while(*ptrPtr != NULL) {
        ptrPtr = &((*ptrPtr)->nextPtr);
    }
    pre_insert(ptrPtr, val);
}
// inserimento in coda con ricorsione
void suf_insert_rec(Lista **ptrPtr, int val) {
    if(*ptrPtr != NULL) {
        suf_insert_rec(&((*ptrPtr)->nextPtr), val);
    }
    else {
        pre_insert(ptrPtr, val);
    }
}
// inserimento in coda
void ord_insert(Lista **ptrPtr, int val) {
    while(*ptrPtr != NULL && (*ptrPtr)->valore < val) {
        ptrPtr = &((*ptrPtr)->nextPtr);
    pre_insert(ptrPtr, val);
}
```

Ora, definiamo l’albero, che è un insieme di elementi (nodi) su cui è definita una relazione di “discendenza” con due proprietà:

- Esiste un unico nodo, detto radice, che non ha predecessori
- Ogni altro nodo ha un unico predecessore

I nodi che non hanno successori sono detti *foglie*.

L’albero è ripartito a livelli e i nodi che non sono né la radice, né una foglia, sono detti nodi *intermedi*.

![Image on page 63, not described yet](images/0e0e0b4e05a7.webp)

Nella caratterizzazione di un albero hanno rilevanza:

- Grado di uscita di un nodo = numero dei suoi successori diretti
- Profondità = distanza di un nodo dalla radice (che ha per definizione profondità 0)

Per “estensione”, la profondità di un albero è data dal max delle profondità dei nodi che lo compongono. L’insieme dei nodi a stessa profondità forma un livello. Un albero si dice bilanciato quando su qualsiasi nodo la profondità dei sottoalberi differisce al massimo di 1.

Su un albero si eseguono le stesse operazioni che si applicano ad una lista (con un paio di differenze).

- Su un albero non esiste un unico nodo terminale, ma più foglie.
- Per cui l’inserimento in coda deve essere qualificato con un criterio di selezione quale foglia è il target dell’operazione
- L’inserimento in testa (o in posizione intermedia) tende a far degenerare l’albero verso una forma sequenziale; per cui gli inserimenti sono tipicamente eseguiti sulle foglie

![Image on page 63, not described yet](images/a911fc2dd09d.webp)

Un albero *binario* è un albero sul quale ciascun nodo ha grado di uscita minore o uguale a 2.

Un albero binario si dice *di ricerca* quando:

- Il valore codificato da ciascun nodo è maggiore o uguale del valore sul figlio sinistro del nodo stesso, e minore stretto del valore codificato sul figlio destro

![Image on page 64, not described yet](images/7c5884e6e485.webp)

La visita di un albero binario di ricerca (ad esempio per funzioni di stampa) può avvenire in tre modi:

- In forma simmetrica (ordinata)
- In forma anticipata (pre-ordine)
- In forma posticipata (post-ordine); in questo caso il nodo viene visitato dopo la sua discendenza (per cui viene comunemente indica come visita in profondità / “depth-first”)

![Image on page 64, not described yet](images/b31e44ee2a3a.webp)

![Image on page 64, not described yet](images/f7e1064ca769.webp)

![Image on page 65, not described yet](images/acf6ddc5f495.webp)

Vediamo quindi alcune funzioni utili:

```
#include <stdio.h>
#include <stdlib.h>
struct btree {
    int valore;
    struct btree *leftPtr;
    struct btree *rightPtr;
};
typedef struct btree BTree;
void init(BTree **ptrPtr);
int isempty(BTree *ptr);
int search_rec(BTree *ptr, int val);
void print_rec(BTree *ptr);
void ordinsert_rec(BTree **ptrPtr, int val);
int main(void) {
    BTree *albero;
    init(&albero);
    printf("Albero vuoto? %d\n", isempty(albero));
    ordinsert_rec(&albero, 2);
    printf("Albero vuoto? %d\n", isempty(albero));
    ordinsert_rec(&albero, 1);
    ordinsert_rec(&albero, 0);
    ordinsert_rec(&albero, 2);
    ordinsert_rec(&albero, 6);
    ordinsert_rec(&albero, 6);
    ordinsert_rec(&albero, 9);
    ordinsert_rec(&albero, 5);
    print_rec(albero);
    int target = 7;
    printf("\nL'albero contiene %d? %d\n", target, search_rec(albero, target));
```

*return 0;*

```
}
void init(BTree **ptrPtr) {
    *ptrPtr = NULL;
}
// restituisce 1 se l'albero è vuoto, 0 altrimenti
int isempty(BTree *ptr) {
    return ptr == NULL;
}
// restituisce 1 se l'albero contie l'elemento val, 0 altrimenti
int search_rec(BTree *ptr, int val) {
    if(ptr != NULL) {
        if(ptr->valore == val) {
            return 1;
        }
        else {
            if(ptr->valore > val)
                search_rec(ptr->leftPtr, val);
            else
                search_rec(ptr->rightPtr, val);
        }
    }
    else {
        return 0;
    }
}
// visita ricorsiva
void print_rec(BTree *ptr) {
    if(ptr!=NULL) {
        //printf("%d ", ptr->valore); // visita in pre-ordine
        print_rec(ptr->leftPtr);
        printf("%d ", ptr->valore); // visita simmetrica (in ordine)
        print_rec(ptr->rightPtr);
        //printf("%d ", ptr->valore); // visita in post-ordine (in profondità / "depth-first")
    }
}
// inserimento in ordine (con ricorsione)
void ordinsert_rec(BTree **ptrPtr, int val) {
    if((*ptrPtr) != NULL) {
        if(val<=(*ptrPtr)->valore)
            ordinsert_rec(&((*ptrPtr)->leftPtr), val);
        else
            ordinsert_rec(&((*ptrPtr)->rightPtr), val);
    }
    else {
        (*ptrPtr) = (BTree*)malloc(sizeof(BTree));
        (*ptrPtr)->valore = val;
        (*ptrPtr)->leftPtr = NULL;
        (*ptrPtr)->rightPtr = NULL;
    }
}
```
