---
title: "Automi semplici (per davvero)"
lang: it
pages: 312
---

# Automi semplici (per davvero)

## Automi semplici

## (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Introduzione: automi a stati finiti deterministici e concetti base

La domanda fondamentale di inizio corso è determinare cosa effettivamente possa o non possa fare un calcolatore, un automa o altro, capendo la struttura di un certo problema e quindi risolverlo possibilmente. Per descrivere un *problema* noi dobbiamo descrivere i possibili input, i possibili output o risultati che coi aspettiamo e la relazione tra di essi.

A tale scopo sappiamo di avere un certo *algoritmo*, quindi una procedura tale a risolvere un dato problema, sulla base di un certo tipo di calcoli e computazioni.

Analogamente, importante valutare correttamente la *complessità* dell’algoritmo, quindi che l’algoritmo risolva effettivamente il problema presente, valutandone poi la *complessità spaziale/temporale.*

Allo stesso modo, poter risolvere un problema riguarda l’astrazione del problema esprimendolo sotto forma di *linguaggio*, visto come *insieme di stringhe*. Le soluzioni trasformano quindi le linee di input con linee di output. L’esempio di problema può essere l’insieme dei numeri primi.

Tutti i processi computazionali possono essere ridotti ad uno tra la determinazione di *appartenenza* ad un insieme, eseguendo una *mappatura* tra insiemi di stringhe.

A questo punto introduciamo il concetto di *automa*, dispositivo matematico astratto in grado di determinare l’appartenenza di una stringa ad un insieme di stringhe e in grado di trasformare una stringa in un’altra stringa. Esso ha tutti gli aspetti di un computer, avendo I/O, una memoria, è in grado di prendere decisioni e può trasformare l’input in output.

Descriviamo in particolare l’aspetto della *memoria*, distinguendo tra *memoria finita ed infinita* e, naturalmente, anche il tipo di accesso alla memoria, distinguendo tra *limitato e illimitato*.

Parliamo ora di *automi a stati finiti*, che sono il modello computazionale più semplice e dispongono di una quantità di memoria *finita*. Gli automi sono usati come *modello* per ricerche di parole chiave, analizzatori lessicali, progettazione di circuiti digitali e scopi similari.

Un esempio semplice è la porta automatica, capendo tramite un sensore se ci sia o meno una persona rilevando la presenza di una persona. In questo caso gli stati sono: *chiusa* o *aperta*.

Quattro possibili input: *fronte/retro/ambo/nessuna.*

In maniera più precisa, possiamo definire alcuni concetti, come il concetto di *alfabeto*, che è un insieme finito e non vuoto di simboli. Il simbolo che lo identifica è il *∑*, quello di serie/sommatoria (ad esempio *∑ =*

```
{0,1}, alfabeto binario, oppure ∑ = {a, b, c, d…. z} insieme delle lettere minuscole, insieme dei caratteri
```

ASCII, ecc.).

Definiamo anche una *stringa (o parola)*, cioè una sequenza finita di simboli da un alfabeto. La *stringa vuota* sarà definita con *ε,* contenuto in *∑0.* La stringa è composta da un certo numero di simboli e questa è la *lunghezza di una stringa*, definita come*\|w\|*.

Vi sono poi le *potenze di un alfabeto*, Σk = insieme delle stringhe di lunghezza k con simboli da Σ.

```
Ad esempio: Σ = {0, 1}
 Σ 0 = {ε} Σ 1 = {0, 1} Σ 2 = {00, 01, 10, 11}
```

L’insieme di tutte le stringhe su Σ è denotato da Σ\* (unione di tutte le stringhe matematicamente parlando) e più in generale, dato un alfabeto, un *linguaggio* è ogni sottoinsieme L ⊆ Σ∗.

Il *linguaggio vuoto* non contiene nessuna parola ed è definito dal simbolo ∅; si ricordi che il linguaggio vuoto è diverso da una parola vuota.

Un *Automa a Stati Finiti Deterministico (DFA)* è una quintupla *A = (Q, Σ, δ, q0, F),* dove:

- Q è un insieme finito di *stati*
- Σ è un *alfabeto finito* (= simboli in input)
- δ è una *funzione di transizione* (q, a) → q’
- q0 ∈ Q è lo *stato iniziale*
- F ⊆ Q è un insieme di *stati finali*

In un automa deterministico ogni relazione di transizione ha uno stato di destinazione per ogni simbolo (evento). Non possono esserci relazioni di transizione nello stesso stato che usano lo stesso simbolo. Una *funzione di transizione* è una funzione con dominio finito, prendendo come finiti l’alfabeto di input e l’insieme degli stati che l’automa può assumere viene rappresentato in forma tabellare come *tabella di* *transizione* oppure sotto forma di grafo orientato, i cui archi rappresentano le transizioni tra uno stato e l’altro; qui si parla di *diagramma di transizione*.

Possiamo quindi rappresentare gli automi sia come diagramma di transizione che come tabella di transizione.

Esempio pratico:

![Image on page 5, not described yet](images/08e0f47fc511.webp)

Data una parola w = w1w2 . . .wn, la computazione dell’automa *A* con input *w* è una sequenza di stati r0,r1 ..r*n* che rispetta due condizioni:

1) r0 = q0 (inizia dallo stato iniziale)

2) δ(ri ,wi+1) = ri+1 per ogni i = 0, … , n − 1 (rispetta la funzione di transizione)

Diciamo che la computazione accetta la parola w se: rn ∈ F (la computazione termina in uno stato finale). Un DFA *A* accetta la parola *w* se la computazione accetta *w*. Formalmente, il linguaggio accettato da A è L(A) = {w ∈ Σ∗ \| A accetta w}.

*Domande Wooclap*

- Quali sono gli input della funzione di transizione di un DFA? → Uno stato e un simbolo
- Un DFA deve avere un solo stato finale? → Falso
- Qual è l’input del problema “È un numero primo?” → {0,1,2,3,4,5...}
- Quale insieme di stringhe rappresenta il problema nel caso “È un numero primo?” →

```
{2,3,5,7,11,13…}
```

- Per ogni elemento, stabilire se è carattere, parola, linguaggio:

1) a → carattere

2) abracadabra → parola

3) {abracadabra, apostrofo, a} → linguaggio di tre parole

4) {abracadabra} → linguaggio composto da una parola

- Dato l’alfabeto ∑ = {0,1} quante sono le stringhe appartenenti al linguaggio? → 16
- Quale dei seguenti linguaggi sull’alfabeto {0,1} contiene un numero infinito di stringhe? → Tutte le stringhe che iniziano con 1
- Dato l’alfabeto ∑ = {0,1} quante sono le stringhe contenute in Σ 0? → ε
- Quante stringhe ci sono nel linguaggio sull’alfabeto {0,1} di tutte le stringhe di lunghezza *n*? → 2n - Un DFA possiede una quantità di memoria molto limitata → Vero
- L’insieme di tutti gli stati di un automa si indica con → Q
- Quali sono gli input della funzione di transizione di un DFA? → Uno stato e un simbolo
- Un DFA deve avere un solo stato finale → Falso

### Automi non deterministici/utilizzo di JFLAP/NFA

Una volta costruita tutta la computazione è nello stato finale e la parola è *corretta*, essa viene *accettata*, altrimenti se non è uno stato finale l’automa *rifiuta* questa parola.

I linguaggi accettati da automi a stati finiti sono detti *linguaggi regolari.*

Seguono esempi di automi DFA costruibili con il software *JFLAP* (nota: nel menù iniziale, quindi quello con la lista Finite Automaton e seguenti, è possibile impostare il carattere stringa vuota come epsilon; basta cliccare su *Preferences* e poi su *Set the Empty String Character*. Di default è impostato come lambda).

![Image on page 6, not described yet](images/2c6c5ada0a13.webp)

A tale scopo *piccolo tutorial sul software* disponibile in formato jar (descrizione icone da sx verso dx) 1) icona della freccia, che permette di spostarsi liberamente. Cliccando in questo stato con il tasto dx su uno stato è possibile impostarlo come *Initial* o *Final* o eventualmente cambiarne l’etichetta. In questa modalità, inoltre, facendo doppio clic sul valore di una freccia, esso può essere modificato graficamente (viene evidenziato in rosso) e si può immettere un valore senza doverlo eliminare.

2) icona degli stati, messi ad ogni clic del mouse.

3) icona di vettore. Cliccando sull’icona freccia e subito dopo su uno stato senza trascinare la freccia su altri stati, la freccia verrà rivolta verso lo stato attuale (quindi verso lo stato stesso). Altrimenti se si trascina verso un altro stato si imposta la freccia verso quello. Una volta inserito il valore, la freccia viene disegnata. È quindi possibile disegnare sia frecce che vanno avanti ma anche frecce che vanno indietro da uno stato ad un altro in maniera facile.

4) icona del teschio, che elimina frecce e/o stati. Passando la freccia, una volta selezionata questa icona su un valore, nel caso in cui uno stato abbia valori multipli, ne viene eliminato uno singolo, in qualunque posizione esso si trovi.

5) torna indietro

6) torna avanti

Attenzione anche ad *Automation Size* che funziona da zoom e si può selezionare tutto l’automa con il tasto sinistro e spostarlo poi per l’area di lavoro con il tasto destro.

![Image on page 6, not described yet](images/f17eda303aa2.webp)

Sulla barra del menù, cliccando *Input* e poi su *Step by state* è possibile, dando un certo input come stringa, verificare il comportamento effettivo dell’automa. Ciò avviene se è stato impostato almeno uno stato iniziale. Si entra quindi nello stato Simulate e si avanza step by step.

Se il comportamento finale del testo è verde significa che l’automa impostato è corretto; se è rosso, ci sta qualche problema o l’automa è non deterministico (si veda sotto). Per uscire dalla scheda di simulazione attuale e tornare nell’editor si preme la freccia X in alto a dx.

In conclusione, si può salvare l’automa nel formato compatibile con JFLAP oppure in immagine JPG o altro (cliccando su *Convert* per convertirlo, naturalmente, e su File per salvarlo).

- *Insieme di tutte e sole le stringhe con un numero pari di zeri e un numero pari di uni*

![Image on page 7, not described yet](images/d879d53055fe.webp)

- *Insieme di tutte le stringhe che finiscono con 00*

![Image on page 7, not described yet](images/9508f062e839.webp)

Un’idea non corretta su questo esempio sarebbe:

![Image on page 7, not described yet](images/e91bced59c61.webp)

Di fatto è sbagliata come idea perché non c’è una fine vera e propria agli input esistenti (caso rosso su JFLAP come spiegato sopra; l’automa non accetta la stringa fornita); si nota che i due zeri ci sono, ma nel caso avessi un 1 e poi uno 0, ecco che si potrebbe generare un loop per cui la situazione non si sblocca mai.

- *Insieme di tutte le stringhe che contengono esattamente tre zeri (anche non consecutivi)*

![Image on page 7, not described yet](images/4d18925e5265.webp)

- *Insieme delle stringhe che cominciano o finiscono (o entrambe le cose) con 01 (assegnato dal prof)*

![Image on page 8, not described yet](images/8235c1ceab75.webp)

*Altra soluzione:*

![Image on page 8, not described yet](images/b8e1ef6814f7.webp)

- *Quale linguaggio accetta il seguente automa? (c’è un numero nascosto dalla X di chiusura ed è un 1)*

![Image on page 8, not described yet](images/acc9fa71f414.webp)

Risposta: Tutte le stringhe composte da 0 e 1 che terminano con 1

*Quale linguaggio accetta il seguente automa?*

![Image on page 9, not described yet](images/ab06b2f5a9a9.webp)

Risposta (estesa, soluzione più in basso nella pagina):

È un automa non deterministico, perché *la relazione di transizione può avere uno o più stati di destinazione* *con lo stesso simbolo (evento).*

Se avessi come input 01101, un ramo avrebbe un ramo finale corrispondente, mentre l’altro no.

Gli automi non deterministici o NFA possono essere rappresentati come albero, come si vede qui sotto:

![Image on page 9, not described yet](images/4d5019edab78.webp)

0 1 1

Strada che si blocca 0

![Image on page 9, not described yet](images/04b06e537aad.webp)

1

Terminazione finale

Un *Automa a Stati Finiti Non Deterministico (NFA)* è una quintupla *A = (Q, Σ, δ, q0, F),* dove:

- Q è un insieme finito di *stati*
- Σ è un *alfabeto finito* (= simboli in input)
- δ è una *funzione di transizione* che prende in input (q, a) e restituisce *un sottoinsieme di Q* - q0 ∈ Q è lo *stato iniziale*
- F ⊆ Q è un insieme di *stati finali*

Una parola viene accettata se c’è un ramo che arriva ad uno stato finale, altrimenti viene rifiutata; questo avviene se arriva in uno stato che non è finale.

*Conclusione*: accetta parole che terminano esattamente con 01.

![Image on page 9, not described yet](images/96c0f22d1e2c.webp)

![Image on page 10, not described yet](images/9acbcdd41174.webp)

Data una parola w = w1w2 . . .wn, una computazione di un NFA *A* con input *w* è una sequenza di stati r0, r1 ...rn che rispetta due condizioni:

1) r0 = q0 (inizia dallo stato iniziale)

2) δ(ri ,wi+1) = ri+1 per ogni i = 0, . . . , n − 1 (rispetta la funzione di transizione)

Diciamo che una computazione accetta la parola w se: rn ∈ F (la computazione *termina in uno stato finale*) A causa del nondeterminismo, ci può essere più di una computazione per ogni parola.

```
Un NFA accetta la parola se esiste una computazione che accetta w (quindi arrivo alla fine correttamente);
```

un NFA *rifiuta* la parola se tutte le computazioni la rifiutano. Le computazioni sono rappresentabili come albero, sulla base dell’esempio di prima, definendo una particolare parola.

A tale scopo, vediamo in dettaglio esempi fatti dal prof e presenti sulle slide come esercizio.

**Differenza riassuntiva tra NFA e DFA:**

![Image on page 10, not described yet](images/d70e9fe0051e.webp)

*Primo esercizio:* *(L’insieme delle parole sull’alfabeto {0, 1, . . . , 9} tali che la cifra finale sia comparsa in precedenza)*

![Image on page 11, not described yet](images/0a598b3ddc21.webp)

*Secondo esercizio:* *(L’insieme delle parole sull’alfabeto {0, 1, . . . , 9} tali che la cifra finale non sia comparsa in precedenza)*

![Image on page 11, not described yet](images/e1c8fe1fef27.webp)

*Terzo esercizio:* *(L’insieme delle parole di 0 e 1 tali che esistono due 0 separati da un numero di posizioni multiplo di 4 (si* 11 *considera che 0 sia multiplo di 4) )*

![Image on page 12, not described yet](images/087c6bfb7f77.webp)

### Equivalenza di DFA e NFA

NFA e DFA sono in grado di riconoscere gli stessi linguaggi in quanto, per ogni NFA *N* c’è un DFA *D* tale che L(D) = L(N) e viceversa. Un esempio schematico:

![Image on page 12, not described yet](images/8bac35e75dde.webp)

Rappresentato ad albero:

![Image on page 12, not described yet](images/8c82912b7c00.webp)

1

```
{q0}
```

\| 1

```
{q0}
```

0 \| 0

```
{q0, q1}
```

\| 0

```
{q0, q1}
```

\| 1 0

```
*{q0, q2}
```

1

La costruzione è definita equivalentemente come *costruzione a sottoinsiemi*.

Dunque, dato un NFA *N* = (QN, Σ, q0, δN, FN) costruiremo un DFA *D* = (QD, Σ, S0, δD, FD) tale che L(D) = L(N)

![Image on page 13, not described yet](images/2ab38e81da26.webp)

Prende quindi in input un simbolo e ritorna come output uno stato del DFA, costruendo una funzione di transizione che dimostri che posso percorrere tutte le possibili strade.

Matematicamente, si rappresenta l’unione dei singoli stati scorrendo tutti gli stati che stanno in S e mettendo almeno uno di questi come stato destinazione.

![Image on page 13, not described yet](images/b31b07bfb4fd.webp)

Sotto riportato gradualmente come costruire la tabella corretta di transizione.

Si segnala che nella quinta riga ci sarebbe l’unione di q0 e q1 con l’insieme vuoto, che viene trascurato. Nelle righe dove ci sono due stati si considerano gli stato da entrambe le parti per 0 e 1, piccola sintesi di come ragionarla.

Note utili:

- *L’asterisco indica gli stati finali e negli stati possibili rientra anche lo stato vuoto. Questo perché, al* *contrario dei DFA, dove deve sempre esserci una transizione, non è obbligatorio negli NFA e per* *questo potrebbe non esistere una transizione verso altri stati.*
- *Inoltre, posso intuire i risultati delle transizioni composte da più stati (per es. {q0, q1}), essendo degli* *insiemi, partendo da quelli precedenti.*
- *Infine, nella scrittura degli stati di transizione degli stati composti, si fa l’unione degli stati visti* *singolarmente sull’insieme degli stati composti*

![Image on page 13, not described yet](images/d2afc446e739.webp)

Si nota che l’insieme degli stati, insieme di tutti i possibili sottoinsiemi, cresce esponenzialmente ed il prezzo che si paga nella trasformazione da NFA a DFA è un costo notevole.

![Image on page 14, not described yet](images/b0bcad0f27cb.webp)

Si nota che alcuni stati possono essere inutili, quindi non raggiungibili dallo stato iniziale.

In questo caso vi sono solo tre stati non raggiungibili e gli altri possono essere omessi.

![Image on page 14, not described yet](images/e884b079620b.webp)

![Image on page 14, not described yet](images/badb7b649b5c.webp)

1) Qui sopra a destra ho rappresentato l’automa DFA, segue la sua tabella di riferimento (in questo caso completa di tutti i possibili stati, di solito si rappresentano solo gli stati collegati dallo stato iniziale):

| Q d | 0 | 1 |
| --- | --- | --- |
| Insieme vuoto | Insieme vuoto | Insieme vuoto |
| {q0} | {q0} | {q0, q1} |
| {q1} | {q1} | {q0, q2} |
| \*{q2} | {q1, q2} | {q0, q1, q2} |
| {q0, q1} | {q0, q1} | {q0, q1, q2} |
| {q0, q1} | {q0, q1, q2} | {q0, q1, q2} |
| {q0, q1} | {q0, q1} | {q0, q1, q2} |
| \*{q0, q2} | {q0, q1, q2} | {q0, q1, q2} |
| \*{q1, q2} | {q1, q2} | {q0, q1, q2} |
| \*{q0, q1, q2} | {q0, q1, q2} | {q0, q1, q2} |

2) Accetta come linguaggio tutte le stringhe che contengono almeno due 1

*Nota*: l’automa si ottiene, guardando la tabella, per unione delle precedenti. Parto da q0 e interpreto la prima riga. Sono in {q0,q1} e da lì faccio l’unione dei risultati di q0 e q1 (q0 va a 0, q1 va a 0, quindi unisco e q0,q1 andrà a 0 su sé stesso). Poi vado verso q0,q1,q2: questo perché q0 va ad 1 verso q0,q1 mentre q1 va ad 1 con q0,q2. Unisco i due risultati ed ottengo esattamente q0,q1,q2. A questo punto, unisco q0,q1,q2 (avendo q0 che va a q0 per 0, q1 che va a q1 per 0 e q1 che va a 0 per q1,q2) e i loro risultati portano proprio a q0,q1,q2. Ad 1 si nota che ci sta già una transizione verso q0,q1,q2 quindi non serve metterne altre e sarà quella finale.

![Image on page 15, not described yet](images/1e04f0929f50.webp)

Questo automa fa parte della domanda presente anche sotto che riassumo: *“Prova a costruire un DFA partendo dall’NFA (foto, ndr) che riconosce il linguaggio di tutte le stringhe con* *un 1 nella terza posizione dalla fine”*

![Image on page 15, not described yet](images/7ec3c3817c59.webp)

Ecco quindi il DFA di riferimento costruito (per unione degli stati precedenti, partendo dallo stato iniziale):

![Image on page 15, not described yet](images/2be21db2275d.webp)

![Image on page 15, not described yet](images/fdddf554c9c8.webp)

Si può anche usare JFLAP per convertire un NFA ad un DFA e verificare in autonomia se è corretta l’implementazione con tutti gli stati come descritto sopra.

Rappresentiamo su JFLAP l’automa NFA qui a sinistra:

Clicchiamo poi nel menù *Convert* e successivamente *Convert to DFA.*

Nella schermata che si apre *NFA to DFA* avremo un menù di questo tipo in alto, assieme a *Complete* e *Done.*

![Image on page 15, not described yet](images/fc32a9773f10.webp)

A parte la selezione si ha:

- il secondo pulsante, *Expand Group on Terminal*, da cui si apre una finestra di contesto che chiede di immettere dei valori all’automa specifici per espanderne gli stati e formare tutte le transizioni. A questo punto clicco su un automa trascinando fuori con il cursore e sarà chiesto il valore con cui espandere stati/transizioni e l’elenco degli stati su cui operare (scritti senza spazi tra le virgole). Se immetto stati errati, JFLAP dirà *The list of states is incorrect.*
- il terzo pulsante, *State Expander*, che permette, cliccando su uno stato, la creazione automatica di transizioni verso gli altri stati esistenti. Fa tutto lui in questo caso.

Cliccando sul pulsante *Done* si verifica se l’NFA corrispondente è stato costruito con tutti gli stati possibili. JFLAP lo segnala aprendo l’automa in un’altra finestra e dicendo *The NFA is fully built*. Segnalerà altrimenti il numero di transizioni mancanti.

In questo esempio ecco quindi il DFA corrispondente al precedente NFA:

![Image on page 16, not described yet](images/560470b3bde7.webp)

*Domande Wooclap*

1) L'NFA mostrato nella figura riconosce il linguaggio di tutte le stringhe con un 1 nella terza posizione dalla fine. Prova a costruire un DFA che riconosce lo stesso linguaggio: quanti stati possiede?

![Image on page 16, not described yet](images/5a08d9554cb4.webp)

*Risposta:* Si risponde costruendo tutte le transizioni da tutte le combinazioni stati quindi *2^4 = 16*

*Per capire gli stati effettivamente utili non si fa la tabella di transizione (con cui si trovano tutti gli stati,* *quindi al completo), ma il diagramma di transizione. Qui gli stati utili sono 8.*

2) Qual è l'OUTPUT della funzione di transizione di un NFA?

*Risposta*: Un insieme di stati

3) In un NFA, quante transizioni con lo stesso simbolo possiamo avere in uno stato?

*Risposta*: Un numero a piacere, zero compreso.

4) Come si rappresenta la computazione di un NFA?

*Risposta*: Con un albero di possibili transizioni

5) Un NFA accetta una stringa quando…?

*Risposta*: Esiste una computazione che termina in uno stato finale

6) Un NFA rifiuta una stringa quando…?

*Risposta*: Nessuna computazione termina in uno stato finale

### Automi a stati finiti con epsilon-transizioni

Abbiamo quindi automi a stati finiti non deterministici, che sono appunto gli automi ad ε-transizioni. Iniziamo con un esempio:

![Image on page 17, not described yet](images/38a38472e0b7.webp)

Finora tutti gli automi visti eseguivano una transizione per ogni singolo input; altrimenti possiamo indicare più simboli per non consumare tutto l’input, combinandone vari per una singola transizione.

Nota: se avessi messo nell’immagine sopra q3 come stato finale, poteva andare bene lo stesso.

La computazione che indica che potrebbe non avvenire una transizione viene data da ε.

*Qui la rappresentazione ad albero*

![Image on page 18, not described yet](images/e66b1d707b13.webp)

*0* *.* *2* *3*

L’automa chiesto dall’immagine della slide mostrata è il seguente (si noti che nelle frecce da {q0,q1} verso q2 e da {q3,q5} verso lo stato vuoto 0 si ha il punto (.) come simbolo).

![Image on page 18, not described yet](images/e746d5815963.webp)

In pratica le ε-transizioni permettono di andare oltre i possibili valori presenti non consumando ulteriori transizioni ed eventualmente proseguendo oltre la fine.

![Image on page 19, not described yet](images/4dff25d14e73.webp)

![Image on page 19, not described yet](images/e3fe2ebbec7b.webp)

È possibile eliminare le transizioni, ma noi non lo vedremo adesso; modificheremo invece la conversione da NFA ad un DFA per poi realizzare una trasformazione da ε-NFA a ε-DFA.

L’eliminazione all’interno del DFA degli stati raggiungibili/possibili rappresenta l’insieme degli stati ottenibili con le operazioni date. Calcoliamo quindi l’insieme delle ε-transizioni, per poi effettuarne l’eliminazione induttivamente. Questa operazione viene definita come *ε-chiusura*.

![Image on page 19, not described yet](images/e04b88d48092.webp)

Calcoliamo quindi induttivamente la ε-chiusura partendo da:

![Image on page 20, not described yet](images/600236d17869.webp)

Ad esempio, partendo da q0, avremo:

![Image on page 20, not described yet](images/570c06db5dca.webp)

Seguono poi le altre possibili:

![Image on page 20, not described yet](images/5e4fcbcfe0fa.webp)

Verifico poi se posso applicare il caso induttivo su q5 e q2; quindi proseguo solo su q2, perché dalla tabella di transizione sopra si vede che su q5 muore (dead state):

![Image on page 20, not described yet](images/690004c2f200.webp)

E così via quindi, inoltre concludendo:

![Image on page 21, not described yet](images/0aec39148fef.webp)

![Image on page 21, not described yet](images/b8a3cdbee0d6.webp)

![Image on page 21, not described yet](images/3921063b5467.webp)

Definiamo poi come sempre i membri matematicamente, prendendo quindi in sintesi ogni singola εtransizione, realizzandone poi la chiusura e rappresentando gli stati finali, qualora ci sia almeno uno stato finale, realizzando quindi ogni singolo stato e anche quelli raggiungibili.

Anche in questo caso l’insieme degli stati possibili risulta essere esponenziale.

![Image on page 22, not described yet](images/3fecba2f7b90.webp)

Andiamo quindi ad un esempio pratico:

![Image on page 22, not described yet](images/90b788ab8597.webp)

Si applicano le regole delle ε-chiusure, descrivendo quali sono gli stati iniziali, considerando anche lo stato stesso q0 nel primo caso e poi prendendo più stati nel caso in cui si abbia ε tra questi.

![Image on page 22, not described yet](images/7d32a79108f6.webp)

![Image on page 22, not described yet](images/8df33f4b9384.webp)

Per arrivare a questo automa usamo la tabella presente a pagina

15. La ε-chiusura mi permette di stabilire lo stato iniziale utile (quindi q0,q1) e poi da quello sviluppare tutti gli altri stati per mezzo della tabella citata (generalmente si prende come stato iniziale la chiusura più grande e che comprende anche lo stato iniziale). Gli stati unione anche di stati precedenti sono dati dalle ε, dove si può notare che q0 è ε di q1, da cui sono uniti nello stato iniziale, similmente anche q3 con q5. q1,q4,q5 si forma dal fatto di avere q5 come stato finale unico. Consegue poi dalla costruzione a sottoinsiemi tutto l’automa (usando come al solito gli stati utili).

Si noti che negli esercizi, *tutti gli stati che con una ε-transizione fanno parte di una ε-chiusura, vanno* *necessariamente considerati nella costruzione dell’automa*. Questo è un passaggio chiaro facendo esercizio (in fondo al file).

![Image on page 23, not described yet](images/d403193010c7.webp)

![Image on page 23, not described yet](images/478f227775df.webp)

Le espressioni sui linguaggi regolari prevedono una serie di operazioni insiemistiche, descritte di fianco:

*Nota importante:*

L’unione viene scritta anche come “pipe”, cioè con il segno “\|”, quindi: (A\|B) è equivalente a (A+B), che rappresentano appunto l’unione dei due stati A e B.

Per esempio, su Automata Tutor viene usato “\|”.

*Domande Wooclap*

1) Una epsilon-transizione è:

![Image on page 23, not described yet](images/fbc6ac2c2853.webp)

*Risposta*: Una transizione che non consuma l’input

2) NFA ed ε-NFA riconoscono la stessa classe di linguaggi?

*Risposta*: Vero

3) Siano *L* e *M* linguaggi regolari. Per ognuna delle operazioni seguenti, indica se puoi costruire un automa che riconosce il linguaggio. Puoi scegliere più di una risposta.

Risposte (qui a destra listate):

Ecco esempi possibili di automi (risposta quindi anche al file di esercizi “*03-esercizi*”).

![Image on page 24, not described yet](images/29590d8bada0.webp)

### Linguaggi regolari

Partiamo dall’insieme dalle 5 operazioni dell’altra volta.

Con esse, sono definite anche le proprietà di *chiusura* di questi linguaggi:

![Image on page 24, not described yet](images/0c71bda7eaec.webp)

Ciò è dimostrabile per ogni singola operazione, ad esempio nel caso dell’intersezione:

![Image on page 24, not described yet](images/2394e280a923.webp)

In questo caso specifico ammettiamo che entrambi siano DFA e quindi entrambi accettino l’intersezione (in questo caso quindi appartiene sia al linguaggio L che al linguaggio M), eseguendo in parallelo i due automi. Si sfrutta il determinismo per dire che la coppia esiste ed è unica e il risultato dell’intersezione corrisponde allo stato della coppia dopo aver letto la parola, mettendo insieme entrambi i pezzi:

![Image on page 25, not described yet](images/042872f21f84.webp)

Costruiamo per esempio l’automa che rappresenta l’intersezione dei seguenti:

![Image on page 25, not described yet](images/4d637ec7e0a8.webp)

Questo sotto è il DFA risultante; di fatto basta letteralmente considerare tutti i casi.

Ad esempio, con {r0,s0}, avremo che r0 va ad r1 per 0, mentre s0 va a sé stesso con 0, quindi lo stato risultante sarà {r1.s0} per questi motivi. Seguono poi tutti gli altri stati:

![Image on page 25, not described yet](images/39a797920adb.webp)

Parliamo ora di *espressioni regolari*, quindi dei modi dichiarativi per scrivere un linguaggio regolare, in particolare riconoscendo tutti i linguaggi dotati di operazioni di chiusura, che hanno un insieme finito di stringhe (*teorema di Kleene*).

Queste possono essere scritte tramite editor di testo, comandi UNIX, strumenti di analisi lessicale.

Si può usare un FA (NFA/DFA) per costruire una macchina che riconosce linguaggi regolari.

Esempio di linguaggio regolare: 01\* + 10\*

Esse vengono costruite utilizzando:

![Image on page 25, not described yet](images/9c92ba4828ef.webp)

![Image on page 25, not described yet](images/007ba86c1245.webp)

Induttivamente, il linguaggio L(E) viene rappresentato con un caso base:

Il caso induttivo poi individua i possibili linguaggi rappresentati avendo un

![Image on page 26, not described yet](images/e2163b01f693.webp)

operatore: (con la \* che rappresenta la chiusura di Kleene e le parentesi che rappresentano l’unione).

Primo esempio:

![Image on page 26, not described yet](images/5df4c84c7a24.webp)

Fanno parte del linguaggio parole come: 0101, 101, 101010….

In questo caso quindi ragioniamo su tutti gli input di parole possibili, quindi nell’ordine: caso in cui ripete solo 01, caso in cui si ripete 10, caso in cui si ripete solo 01 preceduto da 1 e caso in cui si ripete solo 10 preceduto da 0.

*Soluzione*: (01)\* + (10)\* + 1(01)\* + 0(10)\* *oppure in maniera compatta:* (ε+1)(01)\*(ε+0)

Similmente alle operazioni aritmetiche, anche qui dobbiamo adoperare delle *regole di precedenza* nel caso degli operatori, denotando linguaggi diversi.

![Image on page 26, not described yet](images/3fb57703c7fa.webp)

*Piccola nota*:

Noi non abbiamo detto questa cosa, tuttavia: quando noi usiamo l’operatore (\*) allora abbiamo tutte le combinazioni possibili di un certo carattere o di una sottostringa, includendo anche la stringa vuota.

Quando esplicitamente si ha una (\*) che non include la stringa vuota, eleviamo a (+) invece che a (\*). Ad esempio:

```
{ε, 0, 00, 000, …) in questo caso è chiusura su 0, e quindi scrivo 0*
```

Ma se io avessi {0,00,000…} qui non si ha la stringa vuota e scriverò 0+

*Domande Wooclap:*

![Image on page 26, not described yet](images/27c4ebbaad43.webp)

In queste risposte sono nell’ordine: concatenazione (sx), unione (dx) e chiusura di Kleene/star (sotto).

![Image on page 27, not described yet](images/ba0acc13503b.webp)

![Image on page 27, not described yet](images/8d57a71fec2d.webp)

![Image on page 27, not described yet](images/86f922695247.webp)

![Image on page 27, not described yet](images/bcf6a393e5b7.webp)

*Risposta*: Unione L ꓴ M

![Image on page 27, not described yet](images/f46faf62d75d.webp)

*Risposta*:

L’automa è nondeterministico, rappresentabile da un albero di computazione.

In questo caso, scambiare stati finali con non finali funziona lo stesso; l’osservazione funziona solo se abbiamo un DFA con una sola computazione (rappresentabile una lista linkata).

Infatti un DFA sceglie una sola strada per finire; NFA ha il nondeterminismo, quindi può scegliere più strade e non è più verificata la proprietà di univocità. Ragionevolmente quindi se la domanda fosse stata rivolta ad un DFA, la risposta sarebbe stata SI per questo motivo.

Risposta corretta: NO, non è corretta

*Quali espressioni regolari possono generare la stringa "ababout"? Puoi scegliere più di una risposta.* *Risposte*:

- (ab)\*out
- (a + b)\*out

*Quali espressioni regolari possono generare la stringa "abbbout"? Puoi scegliere più di una risposta.* *Risposte:*

- (ab)\*out
- (a + b)\*out

*Quali espressioni regolari possono generare la stringa "bbbbbbout"? Puoi scegliere più di una risposta.* *Risposta*:

- (a+b)\*out

*Quali espressioni regolari possono generare la stringa "out"? Puoi scegliere più di una risposta.*

*Risposte*:

- (ab)\*out
- (ab)\* + out
- (a + b)\*out

![Image on page 28, not described yet](images/a6de77bc8def.webp)

*Risposte*:

- (0+1)\*101(0+1)\*
- (0+1)\*(101)(0+1)\*

![Image on page 28, not described yet](images/8a2e4fefa893.webp)

*Risposta*:

- ((A+B+C)(A+B+C)(A+B+C))\*

### Equivalenza tra FA e RE e conversione per eliminazione di stati

![Image on page 28, not described yet](images/7bed1ba2c853.webp)

Similmente, possiamo costruire un ε-NFA A tale che L(A) = L(R).

Le restrizioni imposte semplificano la costruzione finale, spezzando tutto nelle sottoespressioni induttivamente:

![Image on page 29, not described yet](images/6c18484d1a5f.webp)

Come caso base si pone l’automa che va in uno stato finale partendo da ε, in cui non può fare nulla, rifiutando la parola.

![Image on page 29, not described yet](images/2c83f5ee76b3.webp)

Similmente per il linguaggio vuoto che non contiene nessuna parola, rifiuta tutte le parole, compresa quella vuota:

![Image on page 29, not described yet](images/f0e0acb97030.webp)

Così, anche nel caso di una lettera, abbiamo un’espressione regolare che termina subito, come nel caso:

![Image on page 29, not described yet](images/d0abcf3ffbf5.webp)

Induttivamente, possiamo costruire varie combinazioni di automa, come quello della somma, facendo l’unione:

![Image on page 29, not described yet](images/f547cc6abe2e.webp)

Similmente aggiungiamo sia l’automa di concatenazione (RS) che quello della chiusura di Kleene (R\*).

![Image on page 29, not described yet](images/bf7502d2dd58.webp)

Vediamo quindi un esempio:

*Trasformazione dell’espressione (0 + 1)*∗ *1(0 + 1) in ε-NFA*

![Image on page 30, not described yet](images/2f8952a3a5ac.webp)

![Image on page 30, not described yet](images/471dabf70778.webp)

Inoltre è possibile operare una conversione di un qualsiasi automa in una espressione regolare equivalente, procedendo per *eliminazione degli* *stati*.

I cammini quindi scompaiono, aggiungendo nuove transizioni etichettate con espressioni regolari.

Elimina quindi gli stati sostituendo tutto con altre espressioni, una volta eliminate tutte le transizioni.

Induttivamente ottiene sempre un’espressione regolare (per chiusura).

![Image on page 30, not described yet](images/9cfd40e2266c.webp)

Quindi vogliamo lavorare di eliminazione dello stato (utile è capire tutte le dipendenze e tutti i percorsi che passano o raggiungono lo stato che vogliamo eliminare in quel momento):

![Image on page 30, not described yet](images/725a78263aeb.webp)

Occorre quindi ricreare la transizione per ogni coppia predecessore/successore ad esempio così:

![Image on page 31, not described yet](images/1fe07da83455.webp)

Se non ci sta transizione diretta, l’etichetta è Qi S∗Pj (concatenazione)

Se invece c’è una transizione diretta si ha l’unione (Rij + QiS ∗Pj), come nel caso sottostante:

![Image on page 31, not described yet](images/4b84cfc270d9.webp)

Attenzione che:

- se lo stato iniziale presenta più stati entranti verso lo stato iniziale occorre crearne uno nuovo iniziale che non ha archi entranti, aggiungendo una ε-transizione verso il nuovo stato iniziale da parte del vecchio stato iniziale;
- se l’automa presenta più stati finali oppure presenta più transizioni uscenti dallo stato finale, si convertono tutti gli stati finali in stati non-finali, creando un nuovo stato finale e aggiungendo una ε-transizione verso il nuovo stato finale da parte dei vecchio stati finali.

La strategia completa immagina che:

1) l’automa di partenza abbia un unico stato finale (avendone più di uno ne crea uno nuovo con εtransizioni provenienti da vecchi stati)

2) collassa le transizioni, in cui una serie di transizioni può essere etichettata come una singola (es. a + b) mettendo insieme tutte le possibilità tra la stessa coppia di stati

3) elimina tutti gli stati tranne lo stato iniziale e lo stato finale (in qualsiasi ordine)

![Image on page 31, not described yet](images/9f9d0557f615.webp)

Altro caso, più banale (caso iniziale che coincide con lo stato finale):

![Image on page 31, not described yet](images/4c4d62e80349.webp)

![Image on page 32, not described yet](images/530f3f058212.webp)

Alcune note pratiche (segue l’espressione equivalente sotto):

- L’unione, da quello che ho capito, è rappresentata dal fatto di avere uno stato che può avere più transizioni uscenti, verso sé stesso, oppure verso altre transizioni.
- Un ciclo è rappresentato da almeno uno stato di ritorno (quindi un’espressione complessa cicla su sé stessa avendo delle frecce di ritorno precedenti)
- Una concatenazione è rappresentata da frecce uscenti consecutive
- Il ciclo sullo stato iniziale non si conta come ciclo all’inizio delle transizioni quando scrivo la ER (quando sto esaminando lo stato iniziale) ma si conta come ciclo quando lo vedo come stato intermedio (se non si capisce cosa intendo, si faccia un esercizio e si capisce bene così come è scritta).
- Una transizione che va avanti e una che va indietro tra due stati si considera concatenazione

La costruzione equivalente è:

![Image on page 32, not described yet](images/597c256357e8.webp)

![Image on page 33, not described yet](images/316401e0644e.webp)

L’espressione finale è: (0+1)\*(1(0+1)+1(0+1)(0+1))

![Image on page 33, not described yet](images/7e193530fd38.webp)

PRE SUCC

Elimino q1 q0 q0 1+01 q0 q2 00 q2 q2 0+10 q2 q0 11

Segue:

![Image on page 33, not described yet](images/1655cf0db977.webp)

ER Finale: ((1+01)+00(0+10)\*11)\*00(0+10)\*

Ultimo esercizio della slide *03-regexp* (tra l’altro nella pag. seguente è una delle domande interattive, comunque):

![Image on page 33, not described yet](images/59f2bd0cbff3.webp)

Qui è un macello; comincio con togliere q1

Pre Post q0 q3 0(10\*1+0) q0 q2 01(10\*1+0) q2 q3 1(10\*1+0)

Quindi avremmo:

![Image on page 34, not described yet](images/9dc913d231bf.webp)

A questo punto, togliamo q3 e avremmo: 1+0(10\*1+0) e se togliamo q2 avremmo l’altro pezzo, quindi (1(10\*1+0))\*0 dove abbiamo lo star ulteriore vedendo che prima in q1 c’è il doppio ciclo e gli 0/1 che vanno nella stessa direzione in self-loop.

L’espressione finale è: (1+0(10\*1+0)(1(10\*1+0))\*0)\*

*Domande Wooclap*

*1) Costruisci un automa equivalente all'espressione regolare ((a+b+c)(a+b+c)(a+b+c))\* (puoi caricare* *un'immagine con la soluzione)*

![Image on page 34, not described yet](images/54b85e1c4525.webp)

*2) Costruisci un’espressione regolare equivalente all’automa in figura:*

![Image on page 34, not described yet](images/d7b869c8d7c7.webp)

0\*+1\*

*3) Costruisci un’espressione regolare equivalente all’automa in figura:*

![Image on page 35, not described yet](images/76b210cad849.webp)

10(1\*00\*)\*

*4) Costruisci un’espressione regolare equivalente all’automa in figura:*

![Image on page 35, not described yet](images/76625cb52bd8.webp)

(1+0(10\*1+0)(1(10\*1+0))\*0)\*

### Linguaggi non regolari

Per dimostrare che non è vero che L01 = {0n1n : n ≥ 0} non sia regolare, usiamo la dimostrazione per assurdo. Allora esiste un DFA A che riconosce L01. A è composto da K stati. Diamo in input 0i con i \> k. 0 0 q0 -\> q1 -\> qc -\> qm -\> qk qc= qm

Il numero di 0 non è limitato, la macchina dovrà tenere traccia di un numero illimitato di possibilità, dato che un DFA ha bisogno di memorizzarsi tutti i passaggi, ma con stati finiti, ovviamente, non è possibile. 0l1l ∈ L01 q0… -\> ql -\>P ∈ F 0m1l ∈ L01 q0… -\> ql -\> qm -\> P ∈ F

L’automa quindi si ritrova costretto ad accettare qualsiasi stato possibile, perché una delle parti che consuma uno dei pezzi si trova nello stesso stato anche dopo aver ricevuto la nuova transizione (si ha un ciclo quindi). Ciò rappresenta una contraddizione. Pertanto il linguaggio non è regolare. Questa data a parole dal prof è seguita da una più chiara spiegazione dalle slide.

![Image on page 36, not described yet](images/c34024c4dfb6.webp)

![Image on page 36, not described yet](images/4fb15ec39f00.webp)

Prendendo per esempio una parola \|w\| \>= k, dove “k” è il numero di stati. \|w\|=h w1 wh q0 -\> wi -\> qh x (loop) z y

Partendo da questo, posso costruire un numero infinito di parole simili a quella di partenza.

Ad esempio: xz ∈ L(A) xyyz ∈ L(A) xyyyz ∈ L(A) xyiz ∈L(A) ∀i \>= 0

Introduciamo quindi il *pumping lemma*, che afferma che una parola possa essere spezzata in tre parti valendo generalmente nel seguente modo:

![Image on page 36, not described yet](images/cc8cc8f76114.webp)

In generale, il pumping lemma afferma che tutti i linguaggi debbano contenere almeno la lunghezza di tutte le stringhe entro un certo valore speciale, chiamato *pumping length*. Se un linguaggio non rispetta questa proprietà, allora, non è regolare.

Questa proprietà vale perché, considerando tutti gli stati della computazione, almeno uno stato si ripete. Supponendo un linguaggio regolare L, riconosciuto da un DFA con circa *k* stati, consideriamo poi una parola 36 w=a1,a2…an di lunghezza n \>= k.

Definendo così gli stati di tutta la computazione in A, in essi ne esisterà uno che si ripete, per esempio pl p0 -\> p1 -\> pl pm -\> pn

Esistono quindi: l \< m tali che pl = pm e m ≤ k

Iterando nel loop ogni parola xyiz ∈L(A) , ∀i \>= 0

![Image on page 37, not described yet](images/e821c2bf9bcb.webp)

![Image on page 37, not described yet](images/4e2d90f909bf.webp)

![Image on page 37, not described yet](images/006057eca403.webp)

![Image on page 38, not described yet](images/91b029fb5fbd.webp)

Il Pumping Lemma quindi considera non regolare i linguaggi che non rispettano le condizioni di stringa pompata. Un linguaggio può essere non regolare, ma rispettare le condizioni di PL.

Vediamo quindi l’idea del *gioco del pumping* *lemma* (giocatore 2 deve dimostrare che il linguaggio non è regolare (noi), mentre il giocatore 1 deve dimostrare che il linguaggio è regolare):

È possibile fare la stessa cosa sul mitico JFLAP.

Si può scegliere se lasciare il computer o se lasciare il controllo al giocatore.

Si seleziona “*Regular Pumping Lemma”*

Per esempio sulla espressione di prima, selezionando “*Computer goes first*”, dimostriamo che una stringa pompata non fa parte del linguaggio (quindi non rispetta la condizione di prima):

![Image on page 38, not described yet](images/b73a0c76adf6.webp)

![Image on page 38, not described yet](images/53eab102afd2.webp)

Selezionando invece “*You go first*”, dove il computer dimostra che l’espressione data non è regolare fornendo una contraddizione come appena descritto:

![Image on page 39, not described yet](images/4a131c8cc89e.webp)

*Domande Wooclap*

![Image on page 39, not described yet](images/8b0a133d878a.webp)

La rappresentazione condurrebbe ad un numero infinito di stati e non sarebbe più un automa a stati finiti. *Risposta corretta*: Infiniti

![Image on page 39, not described yet](images/443176b4b481.webp)

Si intende per “regolare” un linguaggio riconoscibile da un automa a stati finiti che lo riconosce.

Questo non è il caso.

*Risposta corretta: NO*

Attenzione: l’elevazione a potenza ad “n” non è infatti permessa nei linguaggi regolari.

![Image on page 39, not described yet](images/1165189bcf71.webp)

*Risposta*: 3

![Image on page 39, not described yet](images/7b4156f6dd7a.webp)

*Risposta*: *y*

![Image on page 39, not described yet](images/65636d439559.webp)

*Risposta*: *k*

![Image on page 40, not described yet](images/56dbf06ab145.webp)

*Risposta*: i \>= 0

![Image on page 40, not described yet](images/3faf57cb559a.webp)

![Image on page 40, not described yet](images/8d85bf7b86de.webp)

*Risposta*:

![Image on page 40, not described yet](images/b823d546d5e3.webp)

![Image on page 40, not described yet](images/852afe55e86b.webp)

*Risposte*:

- Se un linguaggio è regolare, allora rispetta le condizioni del Pumping Lemma
- Se un linguaggio NON rispetta le condizioni del Pumping Lemma, allora NON è regolare

![Image on page 40, not described yet](images/731be55195f7.webp)

*Risposte*:

Se dimostro L non rispetta P.L. (pumping lemma) → L non è regolare

Se dimostro che L rispetta P.L. → Non posso dire niente

Per dimostrare che è regolare → Trovo un automa o un’espressione regolare

![Image on page 40, not described yet](images/12a5fce3d41b.webp)

*Risposta*: NO

***Utile per esame:*** *Provare che un linguaggio sia regolare*

Dal link https://cs.stackexchange.com/questions/1331/how-to-prove-a-language-is-regular

![Image on page 40, not described yet](images/3bac7941a1e5.webp)

![Image on page 41, not described yet](images/e1ded5857f20.webp)

![Image on page 41, not described yet](images/ea06740387b3.webp)

### Pumping lemma: esercizi e dimostrazioni

All’interno del gioco, quindi, uno dei due giocatori possiede la corretta strategia vincente, facendo in modo che qualsiasi combinazione possa tentare l’avversario, abbia la vittoria.

![Image on page 41, not described yet](images/224e5d76b5d8.webp)

![Image on page 42, not described yet](images/b55964aeec77.webp)

In questo esempio basterebbe anche qualsiasi valore diverso da 1 per la dimostrazione della non regolarità.

![Image on page 42, not described yet](images/71c64f17f5e6.webp)

Alcuni esempi di parole sono: abaaaaba babbbbab aabbaa (mancherebbero le palindrome di lunghezza dispari, ma sarebbero comprese le palindrome di lunghezza pari)

Il linguaggio non è regolare.

DIM: Per assurdo assumo che Lrev sia regolare

1) Sia “k” la lunghezza che mi fa rispettare il Pumping Lemma

2) Consideriamo la parola w=akak

3) Siano x, y, z tale che w=xyz, y ≠ε, \|xy\|\<=k

Considero l’esponente i=4 x=ap, y=aq, z=ak-p-qak xy3z= ap a4q ak-p-qak = ak+3qak =a2k+3q ∉ Lrev

La parola qui scelta non andrebbe bene, perché non rispetta come al solito \|xy\| ≤ k

![Image on page 42, not described yet](images/3f4646a96236.webp)

Dim: Suppongo per assurdo Lnm regolare.

1) Sia k la lunghezza del P.L.

2) Considero come parola w= a2k+1b2k

3) Siano x, y, z tale che w=xyz, y ≠ε, \|xy\|\<=k

4) x=ap, y=aq, z=a2k-1-p-qb2k i=2xy2z= a2k-1-p+qb2k ∈ L

La parola sta invece nel linguaggio; infatti tutto si può costruire con un automa, come nel caso seguente: 42

![Image on page 43, not described yet](images/4752759a0b3e.webp)

![Image on page 43, not described yet](images/af687e6c7351.webp)

Qui il ragionamento è interessante, dato che ragiona solo sugli esponenti, quindi:

![Image on page 43, not described yet](images/6f399f259ace.webp)

L’esercizio non è semplice; infatti si può ragionare ponendo come esponente il numero primo subito maggiore di quello attuale, per esempio “r” \> p + 2, dove forziamo l’inserimento del numero del linguaggio. Mettiamo 2 perché abbiamo bisogno di almeno 2 numeri tali da ottenere la condizione di numero primo (il numero per sé stesso ed 1, nella pratica). Per esempio prendiamo or e ci interessa fondamentalmente solo la lunghezza, non la stringa per se (composta infatti di soli 0). Quindi prendiamo xyiz = xz + i\|y\| (perché dobbiamo buttarci dentro almeno un numero primo.

La stringa, abbiamo detto prima, deve avere almeno 2 caratteri oltre alla stringa stessa per essere “p” stessa. Ponendo i=\|xz\| nell’espressione precedente, otteniamo \|xz\|(1+\|y\|). Componendo in questo modo la stringa, riusciamo a dimostrare che la stringa non è prima, in quanto entrambi i fattori sono maggiori di 1.

Tecnicamente si vede da qui:

![Image on page 43, not described yet](images/9d52ae0b3354.webp)

*Domande Wooclap*

*Ordina le mosse del gioco del Pumping Lemma*

1) Giocatore 1 sceglie una lunghezza

2) Giocatore 2 sceglie la parola

3) Giocatore 1 spezza la parola

4) Giocatore 2 sceglie un esponente

![Image on page 44, not described yet](images/7bfb9cb637e8.webp)

*Risposta:* SI

Dim: Supponiamo L sia non regolare

1) Sia k la lunghezza del P.L.

2) Consideriamo w=albkck l+m \< k

3) Siano x, y, z tale che w=xyz, y ≠ε, \|xy\|\<=k

4) Se y contiene almeno una b → i=z xy2z ∉ L x=ε, y=a, z=bkck

Quando l’esponente è diverso da 1, allora è regolare

Di fatto rispetta le condizione del PL, ma non è regolare xyz= aibkck ∈ L

Dim: L rispetta le condizioni del P.L.

1) La lunghezza k=1

2) sia w=albmcn∈ L

3) considero che x=ε, y=a, se l \> 0 z=al-1bmcn se l=0 y=b e m \> 0 se m=0 y=c

4) ∀ i, xyiz ∈ L se y=b → xyiz = bibm-1cn∈ L se y=ε → aclcn-1b∈ L y=a se l=1 → xyiz= albmcn∈ L se l diverso da 1 xyl= aial-1bncm ∈ L

### Grammatiche Context-Free

![Image on page 45, not described yet](images/d2b9dcbca945.webp)

a) Per assurdo suppongo L1 sia regolare. Quindi esiste un DFA A che riconosce L1 A possiede K stati.

Su input abk

![Image on page 45, not described yet](images/72158a1cb3be.webp)

con uno stato Pi = Pj per qualche i ≠ j

Su input abici ri ∈ F

![Image on page 45, not described yet](images/d2ae199690e1.webp)

Su input abjci ma abjc ∉ L1 -\> Contraddizione

![Image on page 45, not described yet](images/65e3d722c839.webp)

A, B sono regolari -\> A ∩ B è regolare

A ∩ B non è regolare → A, B non possono essere entrambi regolari

L1 ∩ {ab\*c\*}={abncn\|n ≥ 0} → Esercizio: usare il PL per dimostrare che non è regolare

P.L. Se L è regolare allora:

2) ∃ k ≥ 0 \|∀ w ∈ L, \|w\| ≥ k w=xyz t.c. y≠ ε \|xy\|\<=k ∀ xyiz ∈ L con i \>= 0

Dim: che L1 rispetta condizioni P.L.

Poniamo come K=2

Data una qualsiasi parola w=albmcn ∈ L, con \|w\| \>= 2, abbiamo 4 casi:

- w = abmcm x = ε, y=a, z=bmcm, aibicm ∈ L1, ∀i \>= 0
- w = aabncn x = ε, y=aa, z=bmcn, (aa)ibmcn ∈ L1, ∀i \>= 0
- w = al bm cn con l \>= 3 x = ε, y=a, z=bmcm, al-1 bm cn → ai al-1bmcn ∈ L1 ∀i \>= 0
- w = bmcn x = ε y= primo carattere (b oppure c) c=bn-1cn oppure z=cn-1 → xyiz ∈ L1 ∀i \>= 0

Abbiamo visto linguaggi non regolari; abbiamo invece linguaggi liberi da contesto, chiamati *context-free* *languages*, vedendo due modi per descriverli:

- grammatiche context-free (CFG)
- automi a pila (pushdown automata)

Vediamo subito un esempio di grammatica context-free:

![Image on page 46, not described yet](images/ee2820f0a253.webp)

Una grammatica genera stringhe attraverso

![Image on page 46, not described yet](images/b91fbb5b58c2.webp)

la *derivazione*:

- si scrive la variabile iniziale
- si trova una variabile che è stata scritta e una regola che inizia con quella variabile. Si sostituisce la variabile con il lato destro della regola
- si ripete (fino a quando non ci sono più variabili)

In pratica si sostituisce tra 0A1 e 00A11 l’espressione “0A1” al posto di A

Poi arrivo ad A e la sostituirò con B

![Image on page 46, not described yet](images/910f74398299.webp)

B sarà sostituita da \# lasciando tre 1

A partire dalla parola, posso usare *l’albero sintattico* (*parse tree*), avendo come radice il simbolo iniziale e avendo come figli l’applicazione delle regole sulle variabili nella derivazione.

Essi danno tutta la struttura della parola. Infatti:

È possibile comporre attraverso le grammatiche delle frasi e delle parole simili al linguaggio naturale. \<SENTENCE\> → \<NOUN\_PHRASE\>\<VERB\_PHRASE\> (quindi si spezza la frase in sostantivo e verbo) → \<CMPL\_NOUN\>\<VERB\_PHRASE\> → \<CMPL\_NOUN\>\<CMPLX\_VERB\> → \<ARTICLE\>\<NOUN\>\<CMPLX\_VERB\> → \<ARTICLE\>\<NOUN\>\<VERB\> → a\<NOUN\>\<VERB\> → a \<NOUN\> touches → a boy touches

Con la grammatica riportata:

![Image on page 46, not described yet](images/9ce289ed4325.webp)

![Image on page 46, not described yet](images/04743cf9d7f5.webp)

seguendo poi con esempi di derivazione:

Ecco quindi le regole formali di una grammatica context-free:

![Image on page 47, not described yet](images/a6ada4365472.webp)

Le parole che stanno nel linguaggio sono quelle per cui possiamo trovare una derivazione:

![Image on page 47, not described yet](images/781eb8480926.webp)

u A v → u w v w, u, v ∈ (V ∪ E)\* A -\> W u →\* v u = v u → u1 → u2 → ….. → uk → v

L(G) = {v ∈ Ʃ\* \| S →\* v

*Attenzione*

L’idea intuitiva, per capire che il linguaggio è corretto, è di attuare delle derivazioni partendo dalla leftmost fino alle rightmost, a quel punto si verifica se la propria CFG è corretta.

*Domande Wooclap:*

![Image on page 47, not described yet](images/f61fdc0266d9.webp)

Risposta:

![Image on page 47, not described yet](images/5770e173ce02.webp)

Associa la notazione con la definizione:

![Image on page 48, not described yet](images/3b7e500e431a.webp)

![Image on page 48, not described yet](images/b2fe197e2e16.webp)

Si intende:

S → (S)

S → SS

S → ε

La regola dice che per ogni parentesi aperta ci sta una parentesi chiusa:

S → (S) → ((S)) → (((S))) → ((()))

S → SS → (S)S → (SS)S → ((S)S)S) → (()S)S → (()(S))S → (()())S → (()())(S) → (()())((S)) → (()())(())

![Image on page 48, not described yet](images/7eb332c371bd.webp)

\<EXPR\> → \<EXPR\> + \<TERM\> \<EXPR\> → \<TERM\> \<TERM\> → \<TERM\> X \<FACTOR\> \<TERM\> → \<FACTOR\> \<FACTOR\> → (\<EXPR\>) \<FACTOR\>→ a

*Risposta: Insieme di somme e moltiplicazioni* a + a x a (a + a) x a (a + a + a) x (a x a) + (a+a)n

### Progettare grammatiche context-free

La progettazione di una grammatica è un processo creativo, non meccanico; esistono tuttavia delle tecniche utili che si possono usare per questo scopo. Molti linguaggi sono *unione di linguaggi più semplici*, costruendo grammatiche per ogni componente e poi unendo le grammatiche con nuova regola iniziale.

```
L={0n1n | n >= 0} U  {1n0n | n >=0}
```

S1 → 0S11 \| ε

S2 → 1S20 \| ε

S → S1 \| S2 (dove “S” sta per variabile iniziale)

Suddividiamo quindi in linguaggio per vari casi e progettiamo la grammatica per ognuno di questi.

![Image on page 49, not described yet](images/d3116e75e0d4.webp)

Se il linguaggio è regolare, possiamo trovare un DFA che lo riconosce.

L’idea è quindi di trasformare il DFA in grammatica:

![Image on page 49, not described yet](images/867038f855b1.webp)

Vediamo quindi:

![Image on page 49, not described yet](images/aef5a1be4e2d.webp)

![Image on page 49, not described yet](images/6d9d3ccb7d93.webp)

```
V = {R0, R1}
Ʃ = {0,1}
```

R0 → 0R1 \| 1R0

R1 → 0R0 \| 1R1 \| ε

Applico le varie produzioni secondo le regole e:

R0 → 0R1 \| 00R0 → 001R0 → 0010R1 → 0010

*L’idea è che ogni linguaggio regolare è anche un linguaggio context-free.*

Alla fine:

![Image on page 49, not described yet](images/fd6508308776.webp)

Ad esempio: riconoscere {0n1n \| n \>=0} richiede di contare gli 0 e il loro numero deve essere uguale agli 1. L’idea è:

- avere regole nella forma R → uRv generando stringhe dove “u” corrisponde a “v”
- ad esempio la grammatica S = 0S1 \| ε dice letteralmente “ripetizione ricorsiva della stringa S con num. di 0 uguale al numero di 1

Quindi basta avere una variabile che si ripete in mezzo a due altre cose e strutture, riconoscendo il linguaggio. Le stringhe possono quindi contenere strutture che appaiono in modo ricorsivo.

L’idea è quindi di porre nelle regole la variabile che genera la struttura nei punti in cui questa può apparire ricorsivamente.

Esempio delle operazioni aritmetiche (sostituzione di a con un’intera espressione aritmetica parentesizzata, o anche la regola \<FACTOR\> → (\<EXPR\>) \| a ci dice che possiamo effettuare questa sostituzione.

Qui abbiamo: somma, moltiplicazione, fattorizzazione con parentesi come descritto. \<E\> → \<E\> + \<T\> \| \<T\> \<T\> → \<T\> X \<F\> \| \<F\> \<F\> a \| (\<E\>)

Quindi potremmo sostituire “a” con qualsiasi espressione rimpiazzandola ricorsivamente. a + a a x a (a x a) + a (a + a) x a) + a

![Image on page 50, not described yet](images/c8df3f4f65c6.webp)

T → aTb\|ε anbn

U → cU \| ε ck

S → VZ

V → aV\|ε

Z → bZc\|ε

![Image on page 50, not described yet](images/4baea2f75c82.webp)

*Risposta: Convertendo il DFA per il linguaggio in grammatica*

![Image on page 50, not described yet](images/f9a32e833380.webp)

*Nota: sono tutte corrette*

![Image on page 51, not described yet](images/b498204355e7.webp)

(0 + 1)\*

E → T → P → F\* → (E)\* → (E+E)\* →\> (T+E)\* → (P+E)\* → (F+E)\* → (0+E)\* → (0+T)\* → (0+F)\* → (0+1)\*

![Image on page 51, not described yet](images/d4c1e67cf230.webp)

La frase è appositamente ambigua, infatti la grammatica può generare una parola ambiguamente, avendo alberi sintattici diversi che permettono di ottenere quella stringa.

Infatti la grammatica che useremmo sarebbe quella vista nella scorsa lezione (sentence, noun\_phrase, verb\_phrase, ecc). Si potrebbe quindi avere interpretazione diversa per la stessa stringa.

![Image on page 51, not described yet](images/7e7d44ae71b4.webp)

![Image on page 51, not described yet](images/8e4d11e03169.webp)

generando il seguente albero sintattico (parse tree) per la grammatica G1, dando quindi informazioni in merito alla sintassi e alla generazione di ogni simbolo della parola:

![Image on page 52, not described yet](images/bad58e7858f3.webp)

L’esempio di albero sintattico infatti precedente può essere generato in due modi diversi (infatti potrebbe non avere una precisa preferenza di esecuzione delle operazioni, ragion per cui nasce l’ambiguità).

![Image on page 52, not described yet](images/1825e211d900.webp)

![Image on page 52, not described yet](images/31b9c77f1d44.webp)

In pratica quindi una stringa si genera ambiguamente a causa delle possibili doppie derivazioni ed una grammatica si considera ambigua se contiene almeno una stringa generata ambiguamente.

Esistono anche linguaggi context-free generati solamente da grammatiche ambigue sono *linguaggi* *inerentemente ambigui.*

![Image on page 52, not described yet](images/dca8c3af6818.webp)

![Image on page 53, not described yet](images/fa6b0b67c8cf.webp)

Risposta:

S → SS → SSS → TSS → abSS → abTS→ ababS → ababT → ababab

Per essere ambiguo:

- avere alberi sintattici diversi
- usare la tecnica della *leftmost derivation* e concludere che si arriva allo stesso linguaggio pur seguendo sostituzioni diverse

Infatti:

S → SS → TS → abS → abSS → abTS →ababS → ababab

Quindi: *si, è ambiguo*, come spiegato.

### Grammatiche context-free/Forme Normali

Andiamo più nel dettaglio partendo dalla grammatica seguente, che ha un problema, avendo infatti le stringhe che portano a due derivazioni diverse (ambiguità):

![Image on page 53, not described yet](images/8bc4595fc449.webp)

partendo dall’albero sintattico che considera prima il prodotto poi la somma e viceversa, da un punto di vista operazionale:

![Image on page 53, not described yet](images/25d8fdc60e38.webp)

partendo dalle espressioni: (a + a) x a e a + (a x a) calcolando quindi un valore sbagliato ed essere considerate *ambigue*, generabile quindi attraverso molteplici alberi sintattici, non avendo regole sull’ordine di derivazione (si può arrivare allo stesso risultato, *cambiando l’ordine dei fattori il risultato non cambia*).

Il primo caso considerabile ad esempio è la derivazione a sinistra, risultando una grammatica ambigua se risulta una stringa generata almeno ambiguamente.

Una stringa è *equivalente* se dalla grammatica G esistono più derivazioni a sinistra che la generano. In alcuni casi esistono dei linguaggi context-free ma generati solo da grammatiche ambigue, quindi *linguaggi inerentemente ambigui*, ad esempio:

![Image on page 53, not described yet](images/03a75ef8b89f.webp)

Nota: questo linguaggio rimane sempre ambiguo.

S → UT \| VZ

U → aUb \| ε anbn

T → cT \| ε cn

V → aV \| ε am

Z → bZc \| ε bncn

Diamo quindi l’esempio della derivazione con anbncn con esempio di stringa: *aabbcc* ed esempio di derivazione a sinistra:

S → UT → aUbT → aa∪bbT → aabbT →aabbcT →aabbccT → aabbcc per poi derivare facendo un altro esempio:

S → VZ → aVz → aaVZ → aaZ → aabZc → aabbZcc → aabbcc

Parliamo poi della *forma normale di Chomsky*, considerata forma semplice ma potente.

Nota importante: questa viene utilizzata in tutti gli esercizi che dicono (*se il linguaggio X è context free* *allora Y è context free*). Bisogna infatti trasformare il linguaggio in questa forma e allora è considerabile normalmente context free. Segue quindi la definizione:

![Image on page 54, not described yet](images/4dc0dbcc8576.webp)

dove “a” è l’esempio di uno simbolo generico, con la regola che sia effettivamente unico, mentre per la prima regola è obbligatoriamente formato da due stringhe.

Possiamo dunque cercare di dimostrare il teorema:

![Image on page 54, not described yet](images/5e18517d5d60.webp)

Vediamo quindi un esempio:

![Image on page 54, not described yet](images/cf01d509d4c5.webp)

In questo caso si vede che ci sono regole unitarie, ε-simboli e altro.

Per cominciare a trasformarla consideriamo (il testo barrato è quello eliminato):

![Image on page 55, not described yet](images/0d1e1ae159cf.webp)

G’=(V’, Ʃ , R’, S0) dove si nota che S appare a destra e si introduce un nuovo stato iniziale.

S’ → S

S → ASA \|aB

A → B\|S\|ε

B→ b\|ε dove metto ε anche in A perché la regola successiva va in B che va a sua volta in ε.

Successivamente:

![Image on page 55, not described yet](images/ad3ca4ed671a.webp)

rimuovo le ε-regole, quindi B → ε ed A → ε:

Rimuovendo B → ε (quindi vuol dire che considero tutte le stringhe dove B è nullo)

S’ → S

S → ASA\|aB\|a

A → B\|S\|ε

B→b e poi rimuovo A → ε (tutti i casi con ASA dove a è nullo e tolgo la ε):

S’ → S

S → ASA\|aB\|a\|AS\|SA\|S

A →B\|S

B→b applicando poi la terza parte:

![Image on page 56, not described yet](images/3d135f7a9ff0.webp)

avendo come regole unitarie (regola che va verso un’altra regola non terminale), quindi:

S→S S’→S A→B A→S

Partiamo rimuovendo S → S, che non fa nulla in pratica:

S’ → S

S → ASA\|aB\|a\|AS\|SA

A →B\|S

B→b quindi eliminiamo S’ → S (quindi sostituisco S con ASA\|aB\|a\|AS\|SA)

S’ → ASA\|aB\|a\|AS\|SA

S → ASA\|aB\|a\|AS\|SA

A →B\|S

B→b poi eliminiamo A → B (quindi sostituisco B con b):

S’ → ASA\|aB\|a\|AS\|SA

S → ASA\|aB\|a\|AS\|SA

A →b\|S

B→b ed infine eliminiamo A → S (quindi sostituisco S con ASA\|aB\|a\|AS\|SA):

S’ → ASA\|aB\|a\|AS\|SA

S → ASA\|aB\|a\|AS\|SA

A →b\| ASA\|aB\|a\|AS\|SA

B→b

![Image on page 56, not described yet](images/ca5bfc2d44ba.webp)

Ora dobbiamo trovare le produzioni che hanno più di 2 variabili a destra:

S’ → ASA S → ASA A → ASA

In pratica, vedendo che tutte hanno AS oppure SA come variabile rimpiazzabile, posso creare una nuova regola che le sostituisce, ottenendo:

S’ → AX\|aB\|a\|AS\|SA

S → AX\|aB\|a\|AS\|SA

A → b\|AX\|aB\|a\|AS\|SA

B→ b

X → SA

Adesso “a” è stato terminale e quindi dobbiamo cambiare tutte le produzioni che contengono “a” con una nuova regola (le espressioni sono S’ → aB, S → ab, A → aB), aggiungendo come regola y → a:

S’ → AX\|YB\|a\|AS\|SA

S → AX\|YB\|a\|AS\|SA

A → b\|AX\|YB\|a\|AS\|SA

B→ b

X → SA

Y → a

Quindi in generale: 1)

![Image on page 57, not described yet](images/72c27503fe24.webp)

2)

![Image on page 57, not described yet](images/d8d38920562d.webp)

3)

![Image on page 57, not described yet](images/3afc54b3a9ed.webp)

4)

![Image on page 57, not described yet](images/669adf2e4097.webp)

![Image on page 57, not described yet](images/71cd21441713.webp)

### Automi a pila/pushdown automata/PDA

Finora tutti gli automi visti avevano queste caratteristiche, essendo a stati finiti:

![Image on page 58, not described yet](images/bee29bb80cb7.webp)

passando poi a quelli a pila:

![Image on page 58, not described yet](images/bc087e463a82.webp)

![Image on page 58, not described yet](images/5319270a5f73.webp)

L’automa dispone di una quantità di memoria potenzialmente infinita, con accesso limitato al suo contenuto, eseguito tramite operazioni di *push* (metti nella coda nell’ultima posizione) e *pop* (metti in prima posizione):

![Image on page 58, not described yet](images/cc9fb30578d6.webp)

Una parola che dovrebbe essere accettata (perché fa parte del linguaggio): 000111

Parole che vengono rifiutate: 001 0110 0100

Vediamo la definizione formale di *automa a pila/pushdown automata:*

![Image on page 59, not described yet](images/4832a534ce2f.webp)

![Image on page 59, not described yet](images/75c2454a4449.webp)

La sostanza è la seguente: la pila legge un simbolo (input symbol), toglie un simbolo (pop), tale che il successivo simbolo immesso sulla cima della pila segua l’ordine inverso (LIFO), quindi eseguendo sempre un pop prima di un push.

![Image on page 59, not described yet](images/599a1a9e5659.webp)

Vediamo poi un esempio:

```
Q={q0, q1, q2, q3}  Ʃ={0,1}
Γ={0, $}
```

\$ è simbolo speciale che serve per capire che la pila è vuota (in alcuni casi si usa Z0) e questo rappresenta l’ultimo simbolo che dovrà essere rimosso dallo stack per essere considerabile corretto.

Descriviamo quindi la relativa tabella di transizione:

![Image on page 60, not described yet](images/6dff2d43d694.webp)

e poi in forma di diagramma di transizione, convertito ad automa. Qui non si fa altro che immettere 011 come simboli di input, facendo push nell’ordine di \$, 0 e poi pop di 0, 0, \$:

![Image on page 60, not described yet](images/fede470b827b.webp)

La sostanza è descritta sopra, poi segue tutta la tabella. Si consideri che uno stack accetta una stringa che si esegue pop sullo stato iniziale e se lo stato finale viene raggiunto. Inoltre viene considerato q0 stato finale perché il linguaggio potrebbe dover accettare *n=0* sull’alfabeto precedente.

Si vede seguendo le regole sopra che \$ viene buttato nello stack. Per le stesse regole di prima, non si poppa nulla dallo stack ma si pushano i due zeri consecutivamente. Successivamente non dobbiamo più pushare nulla, occorre solo fare il pop dei due zeri e successivamente dello stato iniziale \$.

Ecco quindi in maniera svolta tabellare quello che fa lo stack nel modo appena descritto (con una parola accettata, ad esempio 0011):

![Image on page 60, not described yet](images/849fdd6c5a46.webp)

| Stato | Pila |
| --- | --- |
| q 0 | ε |
| q 1 | \$ |
| q 1 | 0\$ |
| q 1 | 00\$ |
| q 2 | 0\$ |
| q 2 | \$ |
| q 3 | ε |

Poi diamo l’esempio della parola 011 (parola rifiutata):

![Image on page 60, not described yet](images/271b7c490544.webp)

| Stato | Pila |
| --- | --- |
| q 0 | ε |
| q 1 | \$ |
| q 1 | 0\$ |
| q 2 | \$ |
| q 3 | ε |

e successivamente la parola 001 (sempre parola rifiutata):

![Image on page 60, not described yet](images/02186fadea0d.webp)

| Stato | Pila |
| --- | --- |
| q 0 | ε |
| q 1 | \$ |
| q 1 | 0\$ |
| q 1 | 00\$ |
| q 2 | 0\$ |

Altro esempio con la parola w=ε0011ε (al di là di ε, la stringa viene accettata come si vede): (r1, \$) ∈ (r0, ε, a=ε)

| Stato | Pila |
| --- | --- |
| r q 0= 0 | ε |
| r q 1= 1 | \$ |
| r q 2= 1 | 0\$ |
| r q 3 1 | 00\$ |
| r q 4= 2 | 0\$ |
| r q 5= 2 | \$ |
| r q 6= 3 | ε |

=s0=at= ε\*e =s1=bt=\$\*ε =s2 =s3 =s4 =s5 =s6

Un PDA accetta un linguaggio se:

![Image on page 61, not described yet](images/759d692882d4.webp)

oppure più in generale si arriva alla rimozione dello stato iniziale (si svuota tutta la pila o consuma tutto l’input):

![Image on page 61, not described yet](images/f12dbc5beb59.webp)

Vediamo gli esempi pratici:

![Image on page 62, not described yet](images/8f8c5a881c79.webp)

![Image on page 62, not described yet](images/2f5233446620.webp)

![Image on page 62, not described yet](images/4743049f6cba.webp)

L’osservazione è che, essendo la stringa palindroma, il primo passaggio butta lo stato iniziale che sarà l’ultimo ad essere rimosso, lo stato successivo andrà in se stesso con entrambi 0/1 (permesso perché è un automa non deterministico). A questo punto l’automa controlla idealmente se quello che c’era nello stack è uguale al resto della stringa, poppando a/b se sono

![Image on page 62, not described yet](images/f23ab81d3768.webp)

nella cima dello stack e poi togliamo lo stato iniziale, accettando la stringa.

Un esempio di stringa accettata: *abba*, in quanto subito *b* è cima dello stack e viene tolto, assieme ad *a*.

Per lo stesso motivo, non viene accettata *abab*, in quanto non si rispetta l’ordine di pop.

Segue il PDA qui a lato:

*Domande Wooclap:*

![Image on page 62, not described yet](images/eaaab4db3892.webp)

Una pila è una memoria di tipo:

![Image on page 62, not described yet](images/eb087a856f48.webp)

Quali tipi di simboli si possono trovare nella pila di un PDA?

1) Terminali 2) Variabili 3) Sia (1) che (2)

La risposta giusta è:

*Nessuna delle precedenti*

L’automa a pila si distingue per: *la presenza di una pila*

![Image on page 63, not described yet](images/b7a76867139c.webp)

L'INPUT della funzione di transizione è costituito da (puoi scegliere più di una risposta):

L'OUTPUT della funzione di transizione è: *un'insieme di coppie stato/simbolo della pila*

### Da CFG a PDA/Da PDA a CFG

Dal punto di vista dei linguaggi rappresentabili si ha l’uguaglianza tra grammatiche CF e PDA.

![Image on page 63, not described yet](images/f09872377eae.webp)

Partiamo dal dimostrare la *conversione da CFG a PDA* (partendo dal teorema di prima):

![Image on page 63, not described yet](images/929e843ab12c.webp)

Si parte quindi da una stringa, scegliendo variabili, regole da applicare e sostituiamo nella stringa in costruzione, fintanto che rimangono variabili.

Similmente, ogni derivazione si compone di stringhe intermedie memorizzabili da una pila P, la quale trova le variabili nella stringa intermedia e fa le sostituzioni seguendo la regole della grammatica G.

![Image on page 63, not described yet](images/a5d4ef58189d.webp)

Considerando il simbolo iniziale \$ e la variabile iniziale S sulla pila, l’automa sceglie non deterministicamente una regola, capendo se il simbolo in cima è variabile o terminale, rispetto ai prossimi 63 simboli di input.

![Image on page 64, not described yet](images/e21a5d698a02.webp)

Quindi vuol dire che se vedo dei terminali creo un loop che ha il simbolo stesso come input ed una serie di transizioni uscenti che ritornano nel loop per rappresentare le altre regole.

Per esempio, nel caso seguente completo:

- prima si fa il push di \$ e di S
- successivamente si ha il loop dei simboli di input nell’ordine inverso (prima 0, essendo LIFO abbiamo che lo 0 andrà inserito per ultimo), questo nel caso in cui non ci sia nessuna stringa - si creano poi transizioni che ritornano sullo stato corrente non annullando il lavoro fatto (per esempio, nel caso dell’1, semplicemente aggiungiamo uno stato esterno a cui segue una transizione in push di 1, un push del simbolo iniziale (quindi 0S1).

Esempio di PDA costruito dalla CFG (S → 0S1 \| ε):

![Image on page 64, not described yet](images/07eb66ca63e5.webp)

Supponiamo quindi che nella costruzione del PDA si vada da uno stato “q” ad uno stato “r”, leggendo i simboli uno alla volta, inserendo la stringa u = xyz

L’accesso è sempre dall’alto e vogliamo ottenere:

![Image on page 64, not described yet](images/e6639d9c0148.webp)

Nell’automa che costruiamo, avremo una struttura di questo tipo:

![Image on page 65, not described yet](images/c06f4b1c9c4f.webp)

avendo una sequenza di transizioni che descrivere raggruppando l’insieme di stati di un automa.

Formalmente:

![Image on page 65, not described yet](images/cb1f13f55f75.webp)

con Γ che rappresenta l’insieme degli stati finali, raggruppandoli tutti, una stringa e il simbolo iniziale. Il loop è la fase in cui l’automa sceglie lo stato applicabile.

Prendiamo il seguente esempio:

![Image on page 65, not described yet](images/39345dce642e.webp)

Dobbiamo metterci 3 stati: qstart, qloop, qend e successivamente diciamo “se c’è simbolo di input nella pila, poi lo rimuovo”:

![Image on page 65, not described yet](images/509b6b245c7e.webp)

L’idea quindi è di seguire la leftmost derivation, quindi avremmo:

- ε, S → aTb (prima cosa fatta) - l’altra transizione possibile di S - le due transizione possibili di T - a e b (in pop) perché simboli terminali

Per esempio scegliamo di attuare una derivazione

S → aTb → aTab → aab

![Image on page 66, not described yet](images/5b7e9405d2e0.webp)

![Image on page 66, not described yet](images/eea2abc208dd.webp)

S \$

La rappresentazione estesa di come funzionerebbe esattamente questa pila è:

![Image on page 66, not described yet](images/698640e3c257.webp)

Qui andremmo a inserire il dollaro, S (quindi stati iniziali), avremmo in loop i terminali e verso altri stati delle transizioni che inseriscono le regole nell’ordine contrario (stack, quindi metto bTa per la regola S → aTb), per tutte le non terminali

In questo caso, quindi, seguiamo la leftmost derivation, buttiamo dentro (push) tutti i simboli nell’ordine detto dopodiché, sapendo che rimarranno nella pila solo “a” e “b”, andremo ad eseguirlo il pop se presenti. In sintesi abbiamo una roba del tipo:

![Image on page 66, not described yet](images/a4f2be2fbccc.webp)

Quindi vogliamo partire sempre da sinistra con le derivazioni, facendo in modo di avere almeno una regola di quel tipo sulla cima dello stack.

Se abbiamo regole composte da più elementi, le spezzettiamo e facciamo *push* in maniera ordinata:

![Image on page 67, not described yet](images/87a2bc3ca28c.webp)

Successivamente, con questa logica, l’elemento che ho buttato dentro per ultimo sarà il primo ad essere tolto (pop), facendo avanzare l’input finché non raggiungiamo la fine dell’input:

![Image on page 67, not described yet](images/4392b4e7e286.webp)

Vediamo un altro esempio concreto (sempre trovato su YouTube, convertendo la CFG seguente in PDA). *S* → *aBc \| ab*

*B* → *SB \| ε*

In pratica bisogna introdurre nell’ordine inverso le regole.

Quindi, notiamo che le uniche regole di lettura sono “a,b,c”, messe nell’ordine inverso, quindi di rimozione che sarà fattibile dallo stack.

In tutti gli altri casi ragioniamo in questo modo. Prendiamo ad esempio S → aBc.

Prendiamo prima c, quindi ε, S → c, poi mettiamo B, quindi ε, ε → B, dunque mettiamo a, quindi ε, ε → a. Per tutte le altre regole si procede nella maniera similare.

Similmente per S → ab, avremo prima ε, S → b e successivamente il push di A senza pop, quindi ε, ε → a. Così per tutte le altre.

![Image on page 67, not described yet](images/6fffee9cba62.webp)

A questo punto vogliamo operare la *conversione da PDA a CFG*:

![Image on page 68, not described yet](images/b76f18ab2c99.webp)

Similmente se una stringa w è accettata dalla pila P, andiamo dallo stato iniziale a quello finale.

Progetteremo quindi una grammatica che fa un po’ di più:

![Image on page 68, not described yet](images/cbfaa77decc7.webp)

Dobbiamo semplificare la pila P tale che rispetti 3 condizioni:

![Image on page 68, not described yet](images/be2d7433c393.webp)

Se valgono queste condizioni, andando da *p* con pila vuota a *q* con pila vuota, dobbiamo avere:

- la prima mossa deve essere un push
- l’ultima mossa deve essere un pop

Apq → cArsd push(a) pop(b) p -----------\> r ……………...........-\> s -----------\> q c, ε→a d, a → ε p -----------\> r ……………...........-\> s -----------\> q

![Image on page 68, not described yet](images/5a23515d6d04.webp)

Concretamente quindi si va da *r* ad *s* mantenendo *a* nella parola.

![Image on page 69, not described yet](images/1f83c18fe7a5.webp)

- il simbolo inserito all’inizio può non essere eliminato (significa che facciamo *pop* di un simbolo non terminale):

![Image on page 69, not described yet](images/41f7727d94c5.webp)

c, ε→a d, b → ε pop(a) pop(e) p -----------\> -------\>p -----------\> --------------\>

![Image on page 69, not described yet](images/2ae0a6778be0.webp)

Formalmente:

![Image on page 69, not described yet](images/7fb1cdc27555.webp)

Ecco quindi che avremo una roba del tipo:

Apq → cArsd \| AprArq a, ε→u b, u → ε p -----------\> r s -----------\> q

Apq → aArsb

Apq → AprArq

App → ε

Diamo quindi due dimostrazioni induttive, partendo da:

![Image on page 70, not described yet](images/bd628ce47c90.webp)

Apq ----\>\* x in k passi

*Caso base*: k=1

App → ε regola applicata → p=q OK

*Caso induttivo*: suppongo per induzione che il Lemma valga per tutti i valori \<= k,

Apq →\* x in k+q passi

1) Apq → aArsb →\* x = a y b per ip. induttiva y r - pila vuota → s - pila vuota a, ε → u b, u→ε u p -------------------\>r ---------------------\>s -----------------------\>q

1) Apq → AprArq →\* x = yz Apr →\* y con \<= k passi

Arq →\* z con \<= k passi

Abbiamo la seconda che ragiona in modo contrario:

![Image on page 70, not described yet](images/e597c22d0e0e.webp)

P va da p - pila vuota a q - pila vuota con *x* in *k* transizioni

*Caso base*: k=0 p=q x=ε App → ε

*Caso induttivo*: suppongo ipotesi vera per tutte le computazioni con \<= *k* transizioni 1) a,ε→u b,u→ε x=ayb Ars →\* y per hp.ind p-------------------------\>r …………………… s---------------------------\>q

Apq → aArsb →\* ayb → x 2) p …………………. r ………………… q x=yz Apr →\*y, Arq →\* z, Apq → AprArq →\* y, Arq →\* yz=x

Dunque abbiamo correttamente dimostrato il teorema:

![Image on page 71, not described yet](images/179036180ef1.webp)

Trasformiamo il PDA per il linguaggio {0n1n \| n\>=0} in grammatica:

![Image on page 71, not described yet](images/4fe12115ce13.webp)

In poche parole mette la transizione che da q2 va a q4 inserendo ε, \$ → ε perché potrebbe non esserci nessun simbolo:

![Image on page 71, not described yet](images/f1c51a407ead.webp)

Quindi potremmo avere concretamente una situazione di questo tipo:

![Image on page 71, not described yet](images/73686587cff7.webp)

La grammatica prodotta è (riporto l’automa identico al nostro, ma comunque per chiarire col discorso lettere a fianco della CFG):

- si parte considerando i 4 stati che vanno ad ε
- si inseriscono poi tutti gli stati che vanno, per combinazione, tutti gli uni con gli altri (letteralmente è una proprietà commutativa, l’immagine sotto chiarisce)
- nel caso di A23 abbiamo l’unione degli stati uscenti
- come ultimo abbiamo la regola dello stato finale

![Image on page 72, not described yet](images/a35c291b200a.webp)

![Image on page 72, not described yet](images/8b1ffca9cdb7.webp)

Altro esempio utile (dei pochi che ho trovato in giro su questa cosa):

![Image on page 72, not described yet](images/3ed53cf088b7.webp)

![Image on page 72, not described yet](images/cae1bd69ba2d.webp)

In sintesi quindi:

![Image on page 72, not described yet](images/9de8c5100fcd.webp)

Cominciamo con la semplificazione del PDA, facendo in modo di avere un solo stato finale:

![Image on page 73, not described yet](images/4feed2623371.webp)

Successivamente prima di accettare il PDA deve svuotare il suo stack:

![Image on page 73, not described yet](images/a014be6d0244.webp)

Attenzione che le transizioni o fanno push oppure pop, ma non devono fare entrambe le cose. Come si vede, non possiamo avere un caso in cui non ci sia pop/push, quindi piazziamo un nuovo simbolo che permetta di fare questa operazione:

![Image on page 73, not described yet](images/463ededde348.webp)

*Domande Wooclap*

![Image on page 73, not described yet](images/b47f59d648ad.webp)

ε, ε → T ε, ε → E + T ε, T → T x F ε, T → F ε, F → (E) ε, F → a considerando i 5 simboli terminali +, + → ε x, x –\> ε (, ( → ε ), ) –\> ε a, a → ε avremo 6+5=11 simboli.

Quindi se rappresentato sarebbe:

![Image on page 74, not described yet](images/94c6577220fe.webp)

![Image on page 74, not described yet](images/4f3775175041.webp)

*Risposta*: Deve svuotare la pila prima di accettare

![Image on page 74, not described yet](images/c82f4f2e8e68.webp)

*Risposta:* x porta il PDA da “p” con pila vuota a “q” con pila vuota

![Image on page 74, not described yet](images/a930b1b13641.webp)

*Risposta*: Il simbolo inserito nella pila all’inizio viene rimosso alla fine di *x*.

![Image on page 74, not described yet](images/847e8d24158c.webp)

*Risposta*: Il simbolo inserito nella pila all’inizio viene rimosso prima della fine di *x*.

### Linguaggi non context-free

Il pumping lemma dimostra che esistono linguaggi non regolari; vedremo anche per i linguaggi CF esiste una pumping length per cui tutte le stringhe più lunghe possono essere iterate, dimostrando che alcuni linguaggi non sono context-free.

L’enunciato è molto simile ma diverso:

![Image on page 74, not described yet](images/c27616ab4aa3.webp)

L’idea è di considerare una grammatica G che genera il linguaggio L. Cominciamo prendendo una stringa w “molto lunga” in L, con un albero sintattico “molto alto”, quindi esiste un cammino nell’albero che ripete 74 una variabile, replicando il sottoalbero replicando una stringa:

![Image on page 75, not described yet](images/5e9d477a26a4.webp)

Si ottengono ricorsivamente degli alberi, tali da considerare le ripetizioni dei caratteri, come si vede dividendo la parola in 5 pezzi ripetibili:

![Image on page 75, not described yet](images/e8546f00dfe4.webp)

avendo il loop che in questo caso non ripete solo il simbolo ma direttamente tutto l’albero sintattico:

![Image on page 75, not described yet](images/e4b22df2712b.webp)

*(caso uvixyiz*) conseguentemente:

![Image on page 75, not described yet](images/f1e686a8fd58.webp)

Utilizziamo dunque il PL per dimostrare che il linguaggio *non* sia regolare.

Dunque:

![Image on page 76, not described yet](images/54b994ea5aac.webp)

Anche qui lo vediamo come *gioco del PL* con le seguenti regole:

![Image on page 76, not described yet](images/f10bc08f882e.webp)

Prendiamo per esempio JFLAP, cliccando “*Computer Goes First”*:

![Image on page 76, not described yet](images/b64e3c4fd9a7.webp)

Similmente cerchiamo di vincere prendendo una lunghezza maggiore per ogni suddivisione possibile scelta dal PC:

![Image on page 76, not described yet](images/86c6f14f04d9.webp)

Voglio mettermi in una situazione simile a quella che conosciamo: w = uvxyz \|vy\| \> 0 \|vxy\| \<= k

Scelta la parola:

![Image on page 77, not described yet](images/7e6e0f9b40c6.webp)

mettiamo un valore che faccia uscire dal linguaggio:

![Image on page 77, not described yet](images/c8a6bd8b3137.webp)

Supponiamo che L sia CFL.

Esiste una lunghezza del pumping “k”

Considero la parola w = akbkck ∈ L \|w\| \> k

Data una qualsiasi suddivisione w=uvxyz tale che \|vy\| \> 0 e \|vxy\| \<= k.

Non dicendo nulla su “u” significa che possiamo sceglierla ovunque nella parola, essendo a cavallo tra le “a” e le “b”, oppure all’inizio, se non alla fine. Non possiamo avere contemporaneamente “a”, “b”, “c”. aaa……………..abb………………..bcc…………….c k uv2xy2z ∉ L perché solo due lettere su tre aumentano di numero.

Andiamo quindi a JFLAP stavolta con “*You go first*”.

![Image on page 77, not described yet](images/ee0e933638c5.webp)

Proviamo a prendere: n=1 w=ab u=ε, z= ε, x=ε \|vy\| \> 0 ✔ v=a y=b \|vxy\| \<= 2 uvixyiz = aibi

Noi scegliamo 4:

![Image on page 78, not described yet](images/c3a2d732c7a9.webp)

L’idea di fondo quindi è pompare la stringa tale da essere sempre rappresentabile come albero, ricorsivamente radicato in se stesso, diventando potenzialmente molto alto.

![Image on page 78, not described yet](images/5790e4911f85.webp)

Ragioniamo quindi sulla proprietà generica degli alberi, tali da rispettare un numero di nodi logaritmico per livello (classica proprietà degli alberi binari):

![Image on page 78, not described yet](images/2b5b9a9142bb.webp)

Similmente andremo a prendere una pumping length simile al numero di nodi, prendendo il più piccolo albero sintattico ed il cammino più lungo, ripetendo una variabile andando verso il basso (ricorsivamente), 78 per equiparare il numero di variabili della grammatica:

![Image on page 79, not described yet](images/ea11ffab5be0.webp)

Operiamo quindi la suddivisione di R in w=uvxyz:

![Image on page 79, not described yet](images/c80f2f29f9fd.webp)

Operiamo quindi il pumping su “w”:

![Image on page 79, not described yet](images/dcb4a7fce3cf.webp)

Se esiste, con classica dimostrazione per assurdo, un albero più piccolo nella costruzione ricorsiva verso il basso, non può esisterne uno più piccolo.

![Image on page 79, not described yet](images/0905ff59442c.webp)

![Image on page 80, not described yet](images/27015ef5140c.webp)

*Domande Wooclap*

![Image on page 80, not described yet](images/43c1fba0b1dc.webp)

![Image on page 80, not described yet](images/cfe272cf6bf3.webp)

1) Si

2) No

3) No

4) No

5) No

6) Si

*Si discutono soluzioni di esercizi:*

```
suffix(L) = {v | uv ∈ L}
```

Sia G la grammatica che genera L.

Assumiamo che G sia in forma normale di Chomsky.

Avremo quindi regole del tipo:

A → BC

D → d

Siccome c’è una concatenazione, un pezzo della parola sarà generato da “b” e un altro da “C” w1w2 ………… \| ………… wn b \| c \|\_\_\_\|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_

A’ suffissi delle parole generate da A

A’ → A\|B’C\|C\|C’\|ε

Quindi quello che viene adesso è la variabile iniziale

D’ → d\|ε

S’ è la variabile iniziale sse S è variabile iniziale di G

L’esercizio dei *prefix* inverte la stessa cosa.

![Image on page 81, not described yet](images/cd11fb8fe70d.webp)

Quindi:

```
{xz | xyz ∈ A, x, z ∈ Z*, y ∈ Ʃ}
```

Sia M=(Q, Ʃ ,δ, qo, F) un DFA che riconosce A.

M’=(Q’, Ʃ , δ’, qo, F’)

In pratica si saltano a random tutti gli elementi, andando in uno, un altro o un altro ancora, senza un ordine definito. Per ognuno deve ricordarsi che ha saltato quel carattere (non ne salta più di uno): w1w2 ……….wr q0q1………….qn

Q’=Q x {0,1} (q, 0) “non ho saltato” q’ = (q0, 0) (q,1) “ho saltato”

```
δ’ ((q,0)a)={(δ(q0,a),0)}
```

δ((q,0)ε)={(p,1)\| δ(q,a)=p per qualche a ∈ Ʃ

```
δ’ ((q,1)a)={(δ(q,a),1)}
```

![Image on page 81, not described yet](images/9a5d3c37bf32.webp)

```
F’={(q1,1)|q0 ∈ F}
```

### Macchine di Turing

La *macchina di Turing* si pone come modello creato da Turing per creare una macchina illimitata e senza restrizioni; non tutti i problemi sono da esse risolvibili, in quanto alcuni di questi vanno oltre a capacità di una macchina. Essa di fatto è un automa a stati finiti, ma dotata di una memoria illimitata fatta a nastro, con una testina che legge/scrive simboli sul nastro, *scrivendo* sul nastro per memorizzare informazioni, *leggendo* i dati muovendo la testina ovunque sul nastro.

Essa dispone di stati speciali per *accettare* e *rifiutare*.

![Image on page 82, not described yet](images/b3582cb93310.webp)

Vediamo un primo esempio di macchina di Turing per rappresentare come linguaggio:

![Image on page 82, not described yet](images/8a77f4a79ccb.webp)

Immaginiamo che la stringa sia molto lunga (es. un milione di simboli); ovviamente non sarà mai memorizzabile completamente. Controlliamo quindi se le stringhe sono uguali, andando un carattere uno alla volta, fino al cancelletto. Se il carattere successivo carattere al cancelletto va bene, si salta avanti/indietro al cancelletto. A questo punto, se combaciano tutti i caratteri, si procede continuativamente a zigzag. Di fatto controllo che il carattere sia marcato o meno; se l’ho controllato vado avanti.

L’esempio di macchina è:

![Image on page 82, not described yet](images/980728b26f3c.webp)

La descrizione ad alto livello è la seguente:

![Image on page 83, not described yet](images/ab6c2cc2830a.webp)

Se a destra ci sono simboli ancora non barrati, da quella parte la stringa è più lunga della metà precedente. Rifiuto fin quando tutti i simboli non sono stati barrati e controllati.

Vediamo l’esempio completo da https://turingmachine.io/ nell’esempio “equal strings”

Semplicemente prende un simbolo (0 oppure 1) dalla parte prima del \# e poi se lo trovo nella parte dopo il \# lo segna come barrato, torna all’inizio e ripaerte eseguendo la stessa operazione.

Le macchine di Turing (le chiamerò TM da ora in poi):

- possono leggere/scrivere sul nastro
- possono muoversi sia a dx/sx
- il nastro è infinito
- gli stati di rifiuto/accettazione hanno effetto immediato

Segue la definizione formale:

![Image on page 83, not described yet](images/407f18e92ac7.webp)

Per descrivere nel dettaglio le macchine di Turing dobbiamo sapere la *configurazione* (tramite stato corrente, posizione della testina e contenuto del nastro). Da questa possiamo sapere *la prossima mossa*. Esse sono rappresentate da una tripla *uqv*:

![Image on page 83, not described yet](images/2e78b62de046.webp)

Rappresentiamo dunque in figura 1011q701111:

![Image on page 83, not described yet](images/5c2dcb3f257c.webp)

![Image on page 84, not described yet](images/f1948eb251dc.webp)

Questa descritta, anche seguendo il libro, è la configurazione legale della TM.

![Image on page 84, not described yet](images/41f46a952ae8.webp)

Volendo dare una definizione induttiva:

![Image on page 84, not described yet](images/768175468e97.webp)

Diamo quindi la seguente definizione di linguaggio *Turing-riconoscibile* (chiamato anche *linguaggio* *ricorsivamente enumerabile*):

![Image on page 84, not described yet](images/dccd24d0dc4a.webp)

![Image on page 84, not described yet](images/f086f51288eb.webp)

Diciamo quindi che una TM che termina sempre si chiama *decisore* ed un decisore *decide* se un linguaggio se lo riconosce.

![Image on page 84, not described yet](images/584bd64f6f13.webp)

Se un linguaggio è Turing-decidibile, è anche Turing-riconoscibile; non vale viceversa.

Vediamo quindi una serie di esempi di macchine di Turing (oggi descritte nel dettaglio dal prof, le prossime volte no altrimenti sarebbe lunga).

![Image on page 84, not described yet](images/efa15180e911.webp)

Il funzionamento è il seguente:

![Image on page 85, not described yet](images/a1f88e4e77b5.webp)

L’esempio della macchina è:

![Image on page 85, not described yet](images/6f3fc7a77da5.webp)

Andiamo poi all’esempio discusso all’inizio

![Image on page 85, not described yet](images/c0ffa02ca63f.webp)

![Image on page 85, not described yet](images/3e93a28309d5.webp)

Segue poi l’esempio di una TM che esegue alcune operazioni aritmetiche:

![Image on page 86, not described yet](images/7114e10db771.webp)

![Image on page 86, not described yet](images/c8423758dd9f.webp)

Il ragionamento è di vedere la moltiplicazione con un insieme di somme e per ogni “a” elimino un numero di “c” pari al numero di “b”, facendo zig-zag tra “b” e “c”, fino alla fine delle “b”.

Se rimangono ancora “b” non barrate rifiuto, altrimenti devo ripristinare le “b” barrate e ripeto finché ci sono ancora “a” da barrare.

Più sinteticamente (qui a destra):

L’esempio di turingmachine.io è il seguente:

![Image on page 86, not described yet](images/ab89d1f2e30a.webp)

Un esempio di una parola che non accetta (si blocca su *markC*) sarebbe: aabbbccccc

Le TM possono anche scorrere elementi e capire se essi siano uguali/diversi tra di loro.

![Image on page 86, not described yet](images/5e7862278508.webp)

Possiamo ricordarci dove erano 0/1 usando simboli speciali, per poter capire la diversità (ad esempio marcare gli elementi con una barra), andando avanti/indietro finché i simboli sono uguali. Quando le stringhe sono diverse, torniamo indietro del tutto smarcando tutti i simboli e avanziamo (ad esempio, dopo x1/x2, vado ad x1/x3).

La descrizione completa è:

![Image on page 87, not described yet](images/a61d9433d033.webp)

Concludendo:

- i 4 linguaggi visti cono decidibili
- tutti i linguaggi Turing-decidibili sono anche Turing-riconoscibili
- i linguaggi A,B,C,D sono anche Turing-riconoscibili

Altri esercizi su questo disponibili a: https://elearning.unipd.it/math/mod/url/view.php?id=46301

### Varianti delle macchine di Turing

Esistono definizioni alternative delle macchine di Turing e sono definite varianti.

Le varianti *ragionevoli* riconoscono la stessa classe di linguaggio e rappresentano un modello *robusto*, aggiungendo o meno funzionalità alla macchina.

Un esempio di variante semplice è la *macchina a nastro semi-infinito*, nell’esempio solo verso destra:

![Image on page 87, not described yet](images/34713371c944.webp)

L’input si trova sulla prima posizione del nastro, partendo da quella più a sinistra. Se M tenta di spostare la testina a sinistra se si trova sulla prima cella, allora rimane ferma.

Diamo quindi il seguente teorema:

![Image on page 87, not described yet](images/e6863a871175.webp)

Posso quindi, una volta che ho finito il contenuto a sinistra, aggiungere un simbolo che indica “ho finito” e continuo a destra, che non ha una fine. Questa è la condizione di *TM a nastro semi-infinito*. È chiaro quindi come finché non si arrivi ad uno stato accettante, la computazione continui sempre all’infinito, spiegando l’equivalenza.

Similmente, per la seconda casistica, l’operazione svolta è una sorta di shift; immaginando di avere due nastri infiniti, uno a sinistra ed uno a destra, si marca sempre la fine di uno dei due con un simbolo speciale. 87 Assumendo controllo finito, vi saranno due stati finiti rappresentanti. Si scambiano continuativamente le transizioni tra destra e sinistra, fondendo di volta in volta le transizioni e scambiandole in maniera speculare. Per ogni stato esistente si aggiunge un set di transizioni, affinché una volta raggiunto un certo simbolo finale, gli stati vengono riscambiati con la controparte speculare. Questo avviene in maniera continuativa e possibilmente infinita. La differenza finale è appunto la presenza di uno stato accettante in una delle due parti. Quando esso viene raggiunto, si considera semi-infinita, completando la prova.

![Image on page 88, not described yet](images/fbdb9b1fa8a4.webp)

Abbiamo anche le macchine di Turing con più nastri, definite come *macchine multinastro*, con una TM con “k” nastri semi-finiti, con tutti gli altri nastri vuoti all’inizio della computazione. Con le *k* testine di lettura e scrittura, input sul simbolo 1, ad ogni passo scrive e si muove simultaneamente su tutti i nastri.

Formalmente la funzione di transizione è così formata:

![Image on page 88, not described yet](images/c341ad073272.webp)

che semplicemente dice questo; ho tra i tre nastri dei simboli separatori e la funzione di transizione indica come muoversi su ciascuno di questi nastri.

Esempio completo:

![Image on page 88, not described yet](images/c9e73a849b79.webp)

La funzione di transizione mi dice che io vado da “q” a “p” con stati possibili “a” e “b” con simbolo 1. Poi ho:

- primo nastro con 0/L
- secondo nastro con a/R
- terzo nastro con a/R

Nel primo caso, con M in queste condizioni:

![Image on page 88, not described yet](images/d2051a4e0602.webp)

avrò i 3 nastri in questo stato:

- primo nastro con 0\*1010 (quindi mi sposto con 0 a sx)
- secondo nastro con aaa\_\* (quindi mi sposto a dx dove non ci sono simboli)
- terzo nastro con a/R (perché il nastro non finisce a destra e dalla descrizione del linguaggio avrò della “a” a destra e dunque diventa aa\*)

Da qui poi si ha l’*equivalenza tra le macchine multinastro a singolo nastro*:

![Image on page 89, not described yet](images/369fdff43670.webp)

L’idea è di fornire una *simulazione dell’avanzamento degli stati* affinché essi siano separati da simboli e si indichi quando un certo simbolo è stato precedentemente trovato.

![Image on page 89, not described yet](images/6293ea65707b.webp)

In generale S accetta la parola “w” se accetta tutti i suoi input.

1) Si vuole scrivere la configurazione iniziale sul nastro

![Image on page 89, not described yet](images/40d9ec6ef084.webp)

2) Poi inizio a simulare la computazione, dove M cerca di capire qual è la transizione e quali sono i simboli puntati dalla stessa

![Image on page 89, not described yet](images/da6c3f7e2c43.webp)

3) Si fa poi un secondo passaggio del nastro per aggiornare le posizioni

![Image on page 89, not described yet](images/9901917b3dd2.webp)

![Image on page 89, not described yet](images/739033957d97.webp)

Diciamo quindi anche che:

![Image on page 89, not described yet](images/d2d54e62bdfe.webp)

concludendo sulla base della costruzione precedente:

![Image on page 89, not described yet](images/26db88f6829d.webp)

Passiamo quindi alle *macchine di Turing non deterministiche:*

![Image on page 90, not described yet](images/aec79fb1465c.webp)

![Image on page 90, not described yet](images/1436a2d93a6f.webp)

Ogni nodo dell’albero rappresenta un’idea di computazione ed ognuno dei nodi dipende da un certo numero di possibilità. Quando almeno uno dei rami trova uno stato di accettazione, allora la macchina accetta una certa parola. Dunque, vogliamo capire come esaminare l’albero, se *in* *ampiezza* oppure *in profondità*.

La strategia in profondità ha problemi perché potrebbe rimanere incastrata nel ramo infinito, senza accorgersi che potrebbe andare in un ramo accettante. Usa quindi la visita *in ampiezza (breadth-first)*, trovando in uno dei livelli l’accettazione.

![Image on page 90, not described yet](images/d05a88c8b618.webp)

L’idea è di semplificare la computazione creandola su più nastri, con il primo nastro a sola lettura, il secondo nastro che indica che la macchina può costruire N nel ramo corrente, il terzo nastro che tiene traccia delle scelte sulla base dell’indirizzo del nodo corrente.

![Image on page 90, not described yet](images/fe819ce8c408.webp)

Nel terzo nastro per ogni nodo si assegna un *indirizzo*, corrispondente alla stringa dell’alfabeto della parte che considera il maggior numero di figli dei nodi dell’albero.

![Image on page 91, not described yet](images/48250c14e564.webp)

In questo modo possiamo rappresentare tutti i nodi dell’albero, considerando tutti gli indirizzi composti da un certo numero di simboli (prima 1, poi 2, poi 3, così via per profondità).

![Image on page 91, not described yet](images/14d8907e05a7.webp)

![Image on page 91, not described yet](images/2aeb8a5d4578.webp)

Come funziona quindi:

1) il nastro 1 contiene l’input w ed i nastri 2/3 sono vuoti

2) copia il nastro 1 sul nastro 2, inizializzando il nastro 3 a ε

3) usa il nastro 2 per simulare N con input “w” su un ramo di computazione. Prima di ogni passo di N, consulta il successivo sul nastro 3 e determina quale scelta fare. Se non rimangono simboli validi sul nastro 3 o la scelta non è valida si va al successivo passo anche se si rifiuta. Se si trova una configurazione accettante, accetta.

4) sostituire la stringa del nastro 3 con la stringa successiva nell’ordine delle stringhe. Simula il ramo successivo di N andando alla fase (2)

E dunque in conclusione:

![Image on page 91, not described yet](images/a1613622a6d3.webp)

Una variante possibile (che citiamo e basta), sono gli *enumeratori*.

![Image on page 92, not described yet](images/0107b040d1b9.webp)

In un linguaggio L decidibile, si può costruire un enumeratore E (a prescindere dal suo input). Vengono date in input delle stringhe (con alfabeto finito e soprattutto tale che Ʃ\* sia un insieme numerabile) in ordine crescente (lessicografico in questo caso) al decisore D e:

- se D accetta L, allora viene stampato l’input da E
- se D rifiuta L, allora non stampa nulla.

Anche da questa spiegazione, si può intuire che gli enumeratori sono Turing-equivalenti:

![Image on page 92, not described yet](images/44bed174e27b.webp)

Risposte Wooclap:

![Image on page 92, not described yet](images/bfa07b01df44.webp)

*Risposta:* No

![Image on page 92, not described yet](images/3fd9df6aefb4.webp)

![Image on page 92, not described yet](images/d2051a4e0602.webp)

*Risposta*:

![Image on page 92, not described yet](images/6b0144454c0b.webp)

Cosa succede sul secondo nastro virtuale?

*Risposta*

![Image on page 93, not described yet](images/3f5956dad52c.webp)

![Image on page 93, not described yet](images/f35a932ed10d.webp)

![Image on page 93, not described yet](images/f8d3dd0c126b.webp)

*Risposta*:

![Image on page 93, not described yet](images/4221437fa05d.webp)

ε – a 123 – i 12 – f 111-non esiste 3 - d

La TM deterministica che simula una TM non deterministica visita l'albero di computazione:

*Risposta*: In ampiezza

Quale dei nastri della TM deterministica D che simula una TM non deterministica N non viene mai scritto: *Risposta:* Il primo, che tiene una copia nell’input

Cosa fa la TM deterministica D che simula una TM non deterministica N dopo aver sostituito la stringa sul nastro 3 con la stringa successiva rispetto alla vista in ampiezza dell'albero?

*Risposta:* Ricopia il nastro 1 sul nastro 2 e ricomincia la simulazione di N dall'inizio della computazione In quale caso la TM deterministica D che simula una TM non deterministica N termina la computazione accettando l'input?

Risposta: appena si incontra una configurazione di rifiuto per N

In quale caso la TM deterministica D che simula una TM non deterministica N termina la computazione rifiutando l'input?

*Risposta*: se l'albero di computazione di N è infinito e non contiene configurazioni di accettazione

In quale caso la TM deterministica D che simula una TM non deterministica N non termina la computazione?

*Risposte*:

![Image on page 94, not described yet](images/0cafbe74367b.webp)

![Image on page 94, not described yet](images/a82c0b75325d.webp)

*Risposta:*

I linguaggi regolari

### Algoritmi per macchine di Turing

Citiamo quindi David Hilbert, che l’8 agosto 1900 al Congresso Internazionale cita un “algoritmo” per determinare se un polinomio ha radice intera. Il presupposto era che l’algoritmo dovesse esistere ed era un problema non risolvibile algoritmicamente. La nozione di algoritmo esiste da sempre, ma l’idea è che senza una definizione formale, è impossibile provare che un algoritmo non esista.

Church pubblica un formalismo nel 1936 chiamato *λ-calcolo* per definire algoritmi; successivamente Turing pubblica le specifiche per una “macchina astratta” di definizione di algoritmi, dimostrando che certi modelli di computazione sono equivalenti. Il problema dell’algoritmo che stabilisce se un polinomio ha radici intere si è risolto nel 1970, stabilendo che non esiste.

Si parti quindi dal decimo problema di Hilbert, così descritto:

![Image on page 94, not described yet](images/dc498fe07ba1.webp)

E vogliamo capire quindi se *“D è un insieme decidibile?”*, mostrando che D sia Turing-riconoscibile, ma partiamo da un problema più semplice:

![Image on page 94, not described yet](images/b9a0eaad56f7.webp)

![Image on page 94, not described yet](images/6de42b7e0e5a.webp)

Esempio di polinomio: 3x2 + 2x−1 = 0

*Risposta*:

Se il polinomio fosse a radici intere, accetta.

Se come in questo caso non fosse a radici intere, la macchina andrà avanti per sempre cercando di trovare un valore intero senza mai trovarlo, dunque andrà in loop e la macchina sarà un riconoscitore, non un decisore. Quindi:

![Image on page 95, not described yet](images/6f5f153516f6.webp)

Possiamo convertire questa macchina in un decisore perché possiamo calcolare i limiti entro i quali le radici di una singola variabile polinomiale devono stare e restringiamo la ricerca all’interno di questi limiti. L’idea è di farlo stare tra questi valori:

![Image on page 95, not described yet](images/989e1f657a83.webp)

scritta dal prof come \[-k \* cmax/c1 , +k \* cmax/c1\] \[-3 +3\] dove k è il numero di termini della polinomiale, cmax è il coefficiente con il valore più grande e c1 è il coefficiente con il termine di ordine più alto. Se la radice non si trova entro questi limiti, la macchina rifiuta. In ogni casi abbiamo a che fare con un problema *indecidibile*; potenzialmente, andando verso infinito, il problema potrebbe non avere mai alcuna soluzione come intuibile; è solamente riconoscibile (in termini di una TM).

Vogliamo quindi *descrivere una Turing Machine:*

- dando una *descrizione formale*, che dichiara esplicitamente tutto, dettagliatamente (esempio fatto nella prima lezione, ma diventa complicato farlo in casi meno banali ed è sconsigliato)
- dettagliando una *descrizione implementativa* del movimento delle testine e della scrittura su nastro a parole, senza dare il dettaglio sugli stati
- fornendo una *descrizione ad alto livello* fatta a parole dell’algoritmo senza dettagli implementativi (strada indicata da utilizzare sempre)

L’input è *sempre una stringa*; se avessimo degli oggetti diversi da una stringa, comunque deve essere rappresentabile come tale (es. polinomi, grammatiche, automi, ecc., avendo quindi l’input che può essere una combinazione diversa dei vari tipi di oggetti). In particolare:

![Image on page 95, not described yet](images/51ad3a92153f.webp)

Immaginiamo di applicare l’idea al polinomio 3x2 + 2x−1 = 0.

Descritto come stringa sarebbe: 3\*x^2 + 2\*x – 1

Ʃ = {0, …. , 9, + , - , \* , ^}

In questo caso, con questa stringa enunciata, la macchina sarebbe nel formato corretto.

Se tuttavia avessimo una stringa come: 3 3xxy--\* e vedendo quest’ultima rifiuta subito.

Una stringa come: 3\*x\*x + 2\*x-1\*x10 per rappresentare la stessa cosa andrebbe bene per un’altra macchina di Turing ma per questa che esaminavamo no.

Riprendiamo quindi i *grafi*, usati estensivamente in informatica per migliaia di problemi computazionali, a noi utili per studiare alcuni problemi e dunque esaminarne la *classe di complessità*.

Formalmente, un *grafo* viene definito un insieme di *nodi* (o *vertici*) e da un’insieme di archi che collegano i nodi. A noi interessano in particolare i grafi *non orientati*, che semplicemente individuano una coppia di vertici indipendentemente dal loro ordine.

![Image on page 96, not described yet](images/f317f670aa6f.webp)

Un esempio di problema risolvibile tramite le TM per i grafi può essere:

![Image on page 96, not described yet](images/906ac094012d.webp)

Ad esempio, il grafo sopra è connesso. Possiamo descrivere questo problema come linguaggio, tale da crearci un decisore che accetta le stringhe che sono codifica di un grafo connesso.

Riportiamo una semplice descrizione ad alto livello:

![Image on page 96, not described yet](images/76c158374679.webp)

Si parte dal primo nodo che viene marcato e ciascuno viene identificato come numero decimale, connesso successivamente:

![Image on page 96, not described yet](images/230ca467a774.webp)

Questo esempio verifica che la macchina identifichi una lista partendo dagli archi, visti come coppie (liste di 2 elementi). Si controlla quindi per ogni operazione che tutti gli elementi siano distinti tra di loro (simile alla 96 macchina di Turing vista settimana

![Image on page 97, not described yet](images/15ae01931c5f.webp)

scorsa), verificando che anche gli archi siano tutti distinti tra loro rispetto ai vertici presenti nel grafo.

Esaminiamo passo per passo il problema.

Il nastro all’inizio quindi è:

![Image on page 97, not described yet](images/9f7121cc06a7.webp)

La fase 1 dice:

![Image on page 97, not described yet](images/72e811216930.webp)

Dunque, diventa (per marcare al posto del puntino metto \*, e sottolineo dove sono ora nel nastro): (1\*,2,3,4,5)((1,2),(1,3),(2,3),(3,4),(3,5))

La macchina avanza ad 1 (che sarà uguale al primo simbolo sottolineato) e poi su 2 (uguale al secondo simbolo sottolineato) nella parte destra dopo 1,2,3,4,5 quindi: (1\*,2\*,3,4,5)((1,2),(1,3),(2,3),(3,4),(3,5))

Successivamente verifico anche (1,3) connessi, dunque: (1\*,2\*,3,4,5)((1,2),(1,3),(2,3),(3,4),(3,5))

Vado dunque avanti con il terzo (2,3) e sottolineerò il quarto: (1\*,2\*,3\*,4,5)((1,2),(1,3),(2,3),(3,4),(3,5))

Poi abbiamo (3,4), dunque ho finito di esaminare anche 3 e 4 e li marco: (1\*,2\*,3\*,4\*,5)((1,2),(1,3),(2,3),(3,4),(3,5))

Riparto dal primo e verifico (1,5), (2,5), ecc. fino a quando non trovo l’ultimo match con (3,5). Lo trovo rispetto a 3 appunto assieme al 5 tuttora sottolineato. Dunque, il nastro accettante è: (1\*,2\*,3\*,4\*,5\*)((1,2),(1,3),(2,3),(3,4),(3,5))

Concludiamo quindi dicendo che il problema in questo caso è chiaramente *decidibile*.

*Domande Wooclap*

Cosa è successo l’8 Agosto 1900?

*Problemi di Hilbert: https://it.wikipedia.org/wiki/Problemi\_di\_Hilbert*

![Image on page 97, not described yet](images/d8d26f93729b.webp)

*Risposta:* Riconosce

![Image on page 97, not described yet](images/8a80f734ece8.webp)

*Risposta*:

Questa macchina va sempre in loop in quanto continuerà a valutare il polinomio su tutte le possibili infinite 97 combinazioni di input, memorizzandosi che ha trovato un certo valore e rimanendo lì finché non trova ciò che cerca. Questa TM è solo un riconoscitore, in quanto per come è scritta non accetterà mai.

![Image on page 98, not described yet](images/363d3294e5b9.webp)

- (1,2,3,4)((1,2),(1,3),(1,4),(2,3))

![Image on page 98, not described yet](images/71d41dd13a49.webp)

*Risposta: NO*

### Linguaggi decidibili

Vogliamo studiare una serie di problemi capendo se sono risolvibili o meno da parte di un algoritmo, dunque se siano o meno *decidibili*. Per questi linguaggi (sia per i regolari che per i CFL) vedremo:

- il problema dell’accettazione
- il test del vuoto
- il test sull’equivalenza

Cominciamo dal *problema dell’accettazione*:

![Image on page 98, not described yet](images/177ff2f8e5c6.webp)

In questo caso il problema viene posto al livello di un DFA (quindi capire se ADFA è decidibile), interpretato come se fosse una TM. La descrizione ad alto livello segue:

![Image on page 98, not described yet](images/0d314a07e6ab.webp)

La dimostrazione quindi considera una possibile codifica della stringa Q ed una per l’alfabeto di input: \<Q, Σ, δ, q0, F\> rappresentante la codifica della macchina M w1,w2, … wk rappresentante la codifica della TM

Completamente: \<Q, Σ, δ, q0, F, w1\*,w2\*, ... wk\* \> \[stato corrente\] → q0 (\*) = mark

Intendo inoltre memorizzare lo stato corrente in qualche modo, mettendo il pallino (mark) sul primo simbolo (q0), scorrendo la funzione di transizione e trovando la coppia stato-simbolo sulla codifica, aggiornando lo stato corrente e spostando il pallino in avanti.

All’ultima transizione della simulazione:

- se lo stato è finale, accetta
- se lo stato non è finale, rifiuta

Passiamo poi all’idea di avere un NFA (quindi si vuole capire se ANFA sia decidibile o meno). L’idea è di prendere l’ε-NFA, trasformarlo in un DFA tramite la costruzione a sottoinsiemi e fare in modo accetti la stringa “w”. Poi, se essa accetta, il linguaggio è decidibile, altrimenti no.

![Image on page 99, not described yet](images/a072ffee7244.webp)

Più formalmente:

![Image on page 99, not described yet](images/59471e762a9a.webp)

Vediamo lo stesso problema per una ER rappresentante un linguaggio:

![Image on page 99, not described yet](images/2580a5eb44ea.webp)

Molto similmente a prima, usiamo una TM che decide ANFA, costruendo un ε-NFA equivalente e poi verificando che la TM sia un decisore.

![Image on page 99, not described yet](images/82ce2699a851.webp)

Ai fini della decidibilità, risulta equivalente dare in input alla TM in base ad un DFA, ε-NFA, ER, ecc. La TM si pone come astrazione tale da poter convertire una codifica nell’altra.

Conseguentemente: *mostrare che un linguaggio sia decidibile equivale a mostrare che il problema stesso,* *computazionalmente, sia decidibile.*

Ora si ha un problema di diversa natura, dunque se un linguaggio di un certo automa sia vuoto oppure no (che significa sia ∅ ed E, nella definizione del linguaggio, rappresenta la parola *emptiness*).

Tale problema è definito come *test del vuoto* e si vuole esaminarlo partendo da un DFA:

![Image on page 100, not described yet](images/707f8aa57395.webp)

La dimostrazione formale è verificare se esiste uno stato finale che può essere raggiunto da quello iniziale.

![Image on page 100, not described yet](images/0c78433d756f.webp)

Un altro classico problema è *il test di equivalenza*:

![Image on page 100, not described yet](images/5696f423de8d.webp)

L’idea è:

![Image on page 100, not described yet](images/8148ed16e8e2.webp)

Quindi a livello dimostrativo/formale:

![Image on page 100, not described yet](images/cd987f036e79.webp)

![Image on page 100, not described yet](images/45bd41d169f8.webp)

A livello insiemistico è visibile in questo modo:

Ora vediamo i *problemi per linguaggi Context-Free*.

Quindi abbiamo il *problema dell’accettazione*, costruendo anche qui un decisore:

![Image on page 100, not described yet](images/9bd0724de22e.webp)

La *strategia non funziona*, infatti si va avanti all’infinito (grammatica con infinite derivazioni, dato che si può letteralmente mettere qualsiasi stringa); come tale non si può costruire un decisore.

Se la CFG è in FNC/Forma Normale di Chomsky, allora ogni derivazione ha esattamente *2\|W\|-1 passi (es. 14* *nella parte 1 del file di preparazione all’esame, soluzione presente su Mega)*. Ciò è utile perché permette di riconoscere esattamente un linguaggio regolare da uno che non lo è.

La dimostrazione per ACFG segue questa idea:

![Image on page 101, not described yet](images/e7442a053b21.webp)

Esaminiamo ora di nuovo il *test del vuoto*, nel caso ora del linguaggio CF:

![Image on page 101, not described yet](images/61f557db65fa.webp)

Bisogna quindi procedere in un altro modo (non usando la S di prima), ma per esempio capendo se ogni variabile sia in grado di generare una stringa di terminali.

In maniera estesa:

![Image on page 101, not described yet](images/b884a7011498.webp)

Per esempio vediamo la grammatica:

La variabile iniziale non è stata marcata e quindi accetta; se invece venisse marcata allora

S → SB rifiuta correttamente (questo perché marco una variabile e poi va in loop).

B → Ba\*

Concretamente:

S → SB → S → SB → ……..

B\*→ ε\*

Da qui poi prendiamo il caso della *differenza simmetrica*. Questo è un caso interessante, in quanto è appunto una operazione di differenza. Essendo dei CFG saranno uguali fintanto che accettano le stesse stringhe; quindi, sono definibili da un unico automa, ad esempio. L’idea quindi è di utilizzare la stessa tecnica di EQDFA (quindi costruire un DFA che accetta solo le stringhe di A o di B; se sono uguali non accetta nulla).

![Image on page 101, not described yet](images/e622f9137152.webp)

A queste condizioni si calcola la differenza simmetrica tra G ed H per provare l’equivalenza.

L’unico problema è che l’idea funziona, ma non nel contesto delle grammatiche context-free.

Esse infatti non sono chiuse per complementazione/intersezione e semplicemente non accetteranno un’operazione come la differenza. Si conclude che EQCFG non sia decidibile.

In aggiunta a questo si deve fare una considerazione: la CFG potrebbe avere dei rami di computazione infinita, ricorsivamente, pertanto potrebbe non terminare mai.

Quindi, ad alto livello, l’idea è di usare una TM M che simula \<G, H\> e le rispettive derivazioni sul nastro. Dato che l’intersezione è un’operazione non possibile, potenzialmente, la macchina andrà in loop cercando di marcare, partendo da una delle due CFG o su entrambe, i simboli terminali. In alcuni casi può anche essere decidibile, ma formalmente è solo Turing-riconoscibile.

Con una pila è facile simulare una TM, inoltre sappiamo che le TM nondeterministiche possono essere simulate, anche passando per mezzo di automi, da TM deterministiche. In merito alle pile si deve sempre 101 considerare l’equivalenza che sussiste tra le stesse e le CFG. Ciò permette di risolvere questi esercizi (quindi: una pila che accetta/rifiuta lo stato X nello stack corrisponde ad una grammatica che attua una particolare derivazione).

Dunque, ogni CFL è decidibile; basterà costruire una TM decisore che decide ACFG per il linguaggio L. Semplicemente esegue la TM S con input \<G, w\> e se S accetta, allora *accetta*, altrimenti *rifiuta*.

Queste dunque le relazioni tra i linguaggi, intese anche come *classi di capacità computazionale.*

![Image on page 102, not described yet](images/8b98d8cd4042.webp)

*Risposte Wooclap*

![Image on page 102, not described yet](images/5e9b85154f37.webp)

*Risposte*: \<M , 0100\> \<M, 000\>

![Image on page 102, not described yet](images/907a00e7d113.webp)

*Risposta:* Essendo una macchina che va in loop quando dovrebbe accettare e accetta quando dovrebbe fermarsi. Dunque, non può essere certo un decisore, ma neanche un riconoscitore.

*Riconosce quindi un linguaggio diverso*.

![Image on page 102, not described yet](images/629d2c53bc5b.webp)

E quindi:

![Image on page 103, not described yet](images/975e246b9bed.webp)

*Risposta:* L’insieme vuoto - ∅

![Image on page 103, not described yet](images/159eeae8862e.webp)

*Risposta*: anbncn , n \>= 0

![Image on page 103, not described yet](images/e791abc0ec63.webp)

*Risposta:*

V = Su input \<G\>, dove G è una CFG:

1) Esegue la TM che decide A\_CFG su input \<G, ε\>

2) Se questa macchina accetta, *accetta* altrimenti *rifiuta*

### Indecidibilità

Esiste un problema specifico che è algoritmicamente irrisolvibile, dunque problemi di interesse pratico e non solo teorico. Un esempio concreto è la *verifica del software*, dunque il processo che considera un generico programma e verifica che, per lo scopo implementativo del suo algoritmo, si può definire corretto. Nessun algoritmo potrà mai fornire un esempio di correttezza universale per un software.

Prendiamo un primo esempio di problema indecidibile, prendendo il seguente problema:

![Image on page 103, not described yet](images/94f404be1fc3.webp)

Questo linguaggio è Turing-riconoscibile (si può dimostrare operando per simulazione). Si vede quindi che i riconoscitori sono più potenti dei decisori. Semplicemente:

![Image on page 103, not described yet](images/fe7602595d1f.webp)

Per dimostrare che il linguaggio non è decidibile (e dunque U non è riconoscitore), dobbiamo fare alcune osservazioni. La macchina *U* è un esempio di *Macchina Universale di Turing*, dato che è in grado di simulare qualsiasi macchina di Turing partendo dalla sua descrizione.

La dimostrazione che afferma ATM usa la *diagonalizzazione*, metodo che serve a confrontare dimensioni di insiemi infiniti, non potendo contare gli insiemi in forma finita (es. diagrammi di Venn).

L’idea è di avere due insiemi finiti con stessa dimensione e gli elementi di uno possono essere accoppiati con gli elementi dell’altro.

Formalmente voglio trovare una funzione *f* tale da far corrispondere elementi diversi di A ad elementi diversi di B (*iniettiva*) toccando tutti gli elementi diversi (*suriettiva*).

![Image on page 104, not described yet](images/d31c0a419725.webp)

Partendo quindi da due insiemi A e B ed una funzione f : A → B (considerando che hanno la stessa cardinalità se esiste una funzione biettiva, quindi sia suriettiva/iniettiva):

![Image on page 104, not described yet](images/198496b23079.webp)

Passiamo ad alcuni esempi concreti, discutendo in particolare il problema degli insiemi numerabili, sapendo che un insieme viene definito come tale se è finito oppure ha la stessa cardinalità (cioè numero di elementi) di **N**. (le domande sono duplicate anche in Wooclap, per questo presenti due volte):

- Qual è il più grande tra l’insieme dei numeri naturali **N** e l’insieme dei numeri pari?

*Risposta*: Hanno la stessa dimensione

Per poterlo dimostrare, l’idea è di prendere k moltiplicandolo per 2, ottenendo una funzione biiettiva (ogni numero pari ha un’associazione e riguarda tutti i numeri pari).

Matematicamente:

![Formula, read automatically: f(x) = 2K](images/5a649e6608a5.webp)

0 0 1 2 2 4 … …

Infatti, la cardinalità non considera il tipo di elementi o il loro ordine; ciò considera, inoltre, che se c’è un’iniezione da un insieme A ad un insieme B, non vale il contrario. Questa è la chiave per capire, almeno a livello di cardinalità, come ragionare capendo chi è il più grande o il più piccolo. A livello concreto, hanno stessa dimensione perché un tipo di funzione suriettiva associa esattamente lo stesso numero di elementi.

- L’insieme dei razionali **Q** è numerabile?

Definiamo **Q** = {m/n \| m,n ∈ **N**). L’idea iniziale potrebbe essere quella di listare gli elementi fino ad N, accoppiando idealmente ogni elemento di **Q** all’elemento corrispondente in **N**. Il problema è uno: gli elementi sono infinito, pertanto non è un approccio buono da seguire.

Invece di listare ogni singolo elemento per righe, listiamo gli elementi della diagonale, sovrapposto nel diagramma, iniziando dall’angolo. I primi elementi della diagonale contengono solo l’elemento 1/1, la seconda 2/1, 1/2. Nella terza diagonale, si ha una complicazione, poiché contiene 3/1, 2/2, 1/3. Aggiungendoli alla lista ripeteremmo 1/1=2/2, pertanto saltiamo elementi come questo dato 104 che possono essere ripetuti. Seguendo questo principio, listiamo ogni elemento di **Q**.

Concludendo, essendo comunque insiemi infiniti, non ci sarà mai corrispondenza per ogni elemento di **N**; pertanto, il sistema non può dirsi numerabile.

![Image on page 105, not described yet](images/9be49ef790b8.webp)

- L’insieme dei numeri reali **R** è numerabile?

![Image on page 105, not described yet](images/78a531e2a66b.webp)

Dobbiamo dimostrare che non ci sono corrispondenze tra i reali ed i naturali e la prova è per assurdo. Creiamo una funzione *f* che faccia corrispondere tutti gli elementi di **N** con tutti gli elementi di **R**. Si cerca quindi di costruire concretamente facendo esempi numerici, affinché ad un punto corrisponda un valore come segue:

Ogni numero è rappresentato in forma decimale, tenendo le cifre significative oltre il punto decimale. L’idea che vorremmo è che x ≠ f(n) per ogni n. Per assicurare ad esempio che x ≠ f(1), facciamo in modo la prima cifra di x sia qualsiasi cifra diversa dal primo decimale di frazione, similmente per avere x ≠ f(2), facciamo in modo la seconda cifra di x sia qualsiasi cifra diversa dal secondo decimale di frazione, così via. In questo modo, si procede in diagonale.

Così capiamo che *x* non sarà f(n) per ogni n, in quanto diversa nella n-esima cifra frazionaria. L’idea grafica comunque è:

![Image on page 105, not described yet](images/5163c6c96a9d.webp)

Questo esempio dimostra che alcuni linguaggi non sono decidibili oppure Turing-riconoscibili, perché ci sono un numero infinito di linguaggi ma solo un insieme contabile di macchine di Turing. Pertanto, *alcuni linguaggi possono non essere Turing-riconoscibili.*

- Dato un alfabeto finito Σ, Σ\* è numerabile?

L’insieme di stringhe è contabile per ogni alfabeto, dato che avendo solo un certo numero di stringhe finite per ciascuna lunghezza, potremmo semplicemente scrivere tutte le stringhe. Osserviamo prima di tutto che l’insieme di tutte le sequenze binarie finite non è contabile. Una *sequenza binaria infinita* è tale per tutti gli 0 ed 1. Avendo B insieme di tutte le sequenze binarie infinite, usiamo anche qui una prova di diagonalizzazione.

Partendo da L insieme di tutti i linguaggi sull’alfabeto Σ, cerchiamo di dimostrare non sia numerabile dando una corrispondenza a B, facendo in modo siano della stessa dimensione. Ciascun 105 linguaggio A ha un’unica sequenza in B. L’i-esimo bit della sequenza è un 1 se s1 ∈ A ed uno 0 se s1 ∉ A, definita come *sequenza caratteristica* di A.

Per esempio, se A fosse il linguaggio di tutte le stringhe che iniziano con 0 sull’alfabeto {0,1}, la sequenza caratteristica XA sarebbe:

![Image on page 106, not described yet](images/ebdefa53b190.webp)

Dato che non ci sarebbe corrispondenza con tutti gli elementi, allora L è non numerabile.

- L’insieme di tutte le macchine di Turing è numerabile?

Esso è numerabile, in quanto nonostante esistano infinite stringhe, almeno una di questa ha lunghezza finita. Inoltre, c’è un numero finito di stringhe per quella lunghezza. Perciò questo insieme contiene un infinito numero di elementi di lunghezza finita.

- L’insieme di tutte le sequenze binarie infinite è numerabile?

L’idea è di procedere per assurdo. Supponendo S sia numerabile e non un insieme finito, naturalmente, dato che esiste una infinita sequenza di simboli che contiene ogni elemento di S almeno una volta. Otterremo una contraddizione esibendo un elemento dell’insieme tale che, come visto prima, non appartenga a fn. Per ogni intero positivo *i*, diamo una fi definita su tutti i valori. Per ogni intero positivo, l’ennesimo elemento è diverso da bn,n, n-esimo elemento di fn. Questo giustifica la contraddizione e l’insieme è non numerabile.

- Dato un alfabeto finito Σ, l’insieme di tutti i linguaggi su Σ\* è numerabile?

Vediamo l’esempio su Σ = {a,b}. Possiamo associare ad ogni simbolo una corrispondente stringa. Ad ogni stringa aggiungiamo un 1 di fronte ad ogni stringa e interpretiamo tutti questi numeri come binari ed L è numerabile, avendo poi che l’idea si estende a Li. Dato che ogni i-esimo insieme è numerabile, possiamo costruire una tabella con gli indici di colonna che sono gli indici del linguaggio attuale e quelli di riga che indicano se contiene la stringa sj, quindi nel nostro esempio:

| aa 0 | ε 0 | a 0 | b 0 | aa 0 | ab 0 | ba 0 | bb 0 | aaa 0 | … |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L 1 | 0 | 1 | 0 | 1 | 1 | 0 | 0 | 1 |  |
| … | …. | …. | …. | …. | …. | …. | …. | …. |  |
| … | …. | …. | …. | …. | …. | …. | …. | …. |  |

Ora invertiamo il valore di ogni elemento nelle celle della diagonale, collezionando poi tutte le stringhe sj affinché la cella diagonale della colonna sj abbia un 1 dopo:

![Image on page 106, not described yet](images/23669ee99f3e.webp)

Chiamandola Ldiag = s2, s3, ….

Ldiag è diverso per ogni linguaggio Li. Questo implica che Ldiag ≠ Li per ogni Li e pertanto non è numerabile.

L’insieme di tutte le macchine di Turing è numerabile, mentre l’insieme di tutti i linguaggi è non numerabile. Sappiamo che *devono* esistere linguaggi non riconoscibili da una macchina di Turing.

Tornando al problema iniziale:

![Image on page 107, not described yet](images/6ee6782068bf.webp)

Ragioniamo per contraddizione. Supponendo ATM decidibile immaginiamo ci sia un H decisore.

Cosa fa H sull’input \<M, w\>?

![Image on page 107, not described yet](images/242bbf115364.webp)

Immaginiamo di definire D come subroutine e, come tale:

- esegue H sull’input \<M, \<M\>\>
- da in output l’opposto di quanto mandi H. Perciò, se H accetta, *rifiuta*. Se H rifiuta, allora *accetta*.

Definito come appunto programma, l’idea in compilazione sarebbe la seguente:

![Image on page 107, not described yet](images/bb78131baa53.webp)

Dato che D sarebbe forzato ad eseguire l’opposto, pertanto sarebbe evidentemente una contraddizione. Graficamente:

![Image on page 107, not described yet](images/6336f2082bb2.webp)

rifiuta accetta

Riassumendo e commentando i principi della dimostrazione:

![Image on page 107, not described yet](images/78860cb94370.webp)

Dove si usa quindi la diagonalizzazione? Diventa evidente quando si esaminano le tabelle di comportamento per le TM H e D. In queste tabelle listiamo tutte le TM lungo le righe (quindi M1, M2, ecc.) e le loro descrizioni (quindi stringhe che accettano lungo le colonne (\<M1\>, \<M2\>, … \<Mn\>) lungo le colonne.

Questi dati determinano se la macchina in una certa riga accetta l’input di una certa colonna. La entry sarà *accept* se la macchina accetta l’input ma è *blank* se rifiuta o va in loop su un certo input.

Graficamente:

![Image on page 108, not described yet](images/95603832444b.webp)

Continuando, le entry sarebbero il risultato di esecuzione di H sugli input corrispondenti alla precedente. Aggiungendo D alla figura, per nostro assunto, H è una TM e altrettanto è D. Perciò deve essere presente nella lista M1, M2, … di tutte le TM. Si noti che D computa l’opposto delle entry diagonali. La contraddizione si ha nella casella con il punto interrogativo, dato che la entry deve essere l’opposto in realtà:

![Image on page 108, not described yet](images/2c1a8fa869fe.webp)

Domande Wooclap

![Image on page 108, not described yet](images/7a0f66a2716e.webp)

*Risposta:* Hanno la stessa dimensione

![Image on page 108, not described yet](images/73eff534a499.webp)

*Risposta:* Non è numerabile

![Image on page 108, not described yet](images/d93e9be0e15a.webp)

*Risposta:* Non è numerabile

![Image on page 108, not described yet](images/4c673423141d.webp)

*Risposta:* Non è numerabile

![Image on page 108, not described yet](images/2482fa6789af.webp)

*Risposta:* É numerabile

![Image on page 108, not described yet](images/ce89b15ddf64.webp)

*Risposta:* Non è numerabile

![Image on page 108, not described yet](images/2a0d625c1546.webp)

*Risposta:* Non è numerabile

### Non decidibilità e Riducibilità

Abbiamo quindi visto che ATM è Turing-riconoscibile e, sapendo che l’insieme di tutte le TM è numerabile, l’insieme di tutti i linguaggi è non numerabile. Conseguentemente, deve esistere un linguaggio non Turingriconoscibile. Prima di poter mostrare un linguaggio non Turing-riconoscibile, vogliamo mostrare che se un linguaggio ed il suo complementare sono Turing-riconoscibili, allora il linguaggio è *decidibile*.

Il linguaggio è *co-Turing riconoscibile* se il complementare di un linguaggio è Turing-riconoscibile (e quindi è un complemento di un linguaggio anch’esso Turing-riconoscibile).

Graficamente abbiamo questa situazione (diagrammi di Venn, cioè diagrammi insiemistici):

![Image on page 109, not described yet](images/ae9a87cd2fbd.webp)

Il teorema che lo completa è:

![Image on page 109, not described yet](images/844ad37481c9.webp)

Vogliamo dimostrare sia la direzione di A che di A e quindi:

![Image on page 109, not described yet](images/94aea4afd84b.webp)

L’idea è di avere una macchina M decisore, ma diciamo che M1 è riconoscitore per A ed M2 è riconoscitore per A. Vogliamo creare quindi M tale che sia un decisore e:

M1 riconoscitore per A

M2 riconoscitore per A

Si avvia la simulazione con M su input w

1) Eseguo M1 con input w, se accetta allora *accetta*

2) Eseguo M2 con input w, se accetta allora *rifiuta*

Il problema è che M1, potenzialmente, potrebbe andare in loop (non riuscirebbe ad accettare tutte le stringhe e si pianta), non ottenendo un decisore.

Al posto di eseguirne prima una e poi l’altra, provo ad eseguirle in parallelo.

Ripeti quanto segue:

1) esegue un passo di computazione di M1 su W. Se accetta, *accetta*

2) esegue un passo di computazione di M2 su W. Se accetta, *rifiuta*

Ripeti da (1). Eseguendo le due macchine in parallelo, significa che M ha due nastri (uno per M1 ed un altro per M2). Dato che ogni stringa w sta in A oppure A, allora, ad un certo punto, una delle due macchine accetterà. Siccome M si ferma in qualsiasi caso si fermi M1 oppure M2, allora si ferma sempre e la macchina M sarà un decisore. Se esiste un loop in M1 vuol dire che sarà nel complementare e, se ci accorgiamo che una delle due rifiuta, mi fermo e so che esiste un decisore.

![Image on page 109, not described yet](images/c92b0253e004.webp)

Concludendo, graficamente:

![Image on page 110, not described yet](images/0ee364544877.webp)

Affrontiamo il *problema della fermata* (*halting problem*):

![Image on page 110, not described yet](images/fc543cd816a2.webp)

Non possiamo dimostrarne l’indecidibilità tramite diagonalizzazione, ma ATM è indecidibile; vogliamo sfruttare questo fatto per operare la dimostrazione.

La prova è per assurdo, assumendo che HALTTM sia decidibile e usando l’assunzione che ATM sia decidibile. A questo punto si discute la *riduzione*, per poter trasformare un problema in un altro, tale che *la soluzione* *del secondo problema serva a risolvere il primo*.

L’esempio della riduzione di A in B:

![Image on page 110, not described yet](images/8423317d5a3b.webp)

Diciamo anche che:

- se A è riducibile a B e B è decidibile, allora A è decidibile
- se A è riducibile a B e A è indecidibile, allora B è indecidibile

Quindi, costruendo una TM R che risolve ATM si usa una TM che prende HALTTM come subroutine.

![Image on page 110, not described yet](images/da55159d46b8.webp)

Usiamo R per costruire una macchina decisore S, che accetta sulla base dell’input \<M, w\> se M accetta e rifiuta se M va in loop oppure rifiuta w. In questo caso, però, non sempre si potrebbe determinare la fine del loop e la simulazione non terminerà e l’idea così descritta non funziona.

Invece, si usa il presupposto di avere la TM R che decide HALTTM. Con R si può verificare se M si ferma su w. Se R indica che M non si ferma su w, rifiuta perché \<M, w\> non è in ATM. Tuttavia, se R indica che M si ferma su w, si può fare la simulazione senza alcun pericolo di looping.

Quindi, se la TM R esiste, possiamo decidere ATM, ma sappiamo che ATM è indecidibile. In virtù di questa contraddizione, possiamo concludere che R non esiste. Pertanto, HALTTM è indecidibile.

Per completare la dimostrazione, assumiamo allo scopo di ottenere una contraddizione che la TM R decida HALTTM. Costruiamo una TM S che decide ATM ed opera come segue:

S = "Sull’input \<M, w\> una codifica con una TM M e una stringa w:

1) Si esegue la TM R sull’input \<M,w\>

2) Se R rifiuta, *rifiuta*.

3) Se R accetta, si simula M su w fino a quando non si ferma.

4) Se M ha accettato, *accetta*; se M ha rifiutato, *rifiuta*."

L’idea è che l’input si fermi sempre e verifica attraverso un “trucco” che la macchina di riferimento abbia l’input a lei appartenente; se lo fa, esegue M su w e accetta quando lei lo fa, altrimenti rifiuta.

La macchina idealmente si ferma su ogni singolo input, perché:

- se la stringa appartiene al linguaggio, allora viene eseguita la TM su w e accetta.

Quindi f\<\<M,w\> = \<Mw\> ∈ HALTTM

- se la stringa non appartiene al linguaggio, allora viene eseguita la TM su w ma la computazione va in loop o rifiuta.

Quindi f\<\<M,w\> = \<Mw\> ∈ HALTTM

Formalmente, la macchina comunque si ferma a prescindere, sia dando un input che il suo opposto. Lei non prende in input una stringa, ma il problema. La riduzione ha senso, si ferma in ogni caso e la macchina M fa quello che le viene chiesto. Abbiamo dimostrato che ATM ≤m HALTTM, ma ATM è indecidibile e allora anche HALTTM è indecidibile.

Normalmente per capire se un problema è indecidibile, si usa questa traccia, per le *dimostrazioni per* *riduzione*:

![Image on page 111, not described yet](images/f0f8eeef561d.webp)

Vediamo l’esempio del *problema del vuoto:*

![Image on page 111, not described yet](images/8d942450504c.webp)

Seguiamo lo stesso pattern visto adesso. Assumiamo che ETM sia decidibile e poi mostriamo che lo sia, ragionando per contraddizione. Poniamo R una TM che decide ETM. Usiamo R per costruire una TM S che decide ATM. Un’idea sarebbe quelle di eseguire R sull’input \<M\> in S e vedere se accetta.

Se R rifiuta \<M\>, sappiamo solo che L\<M\> non è vuoto, perciò che M accetta qualche stringa, ma non abbiamo alcuna informazione in merito alla stringa “w”.

Invece di eseguire R su \<M\>, eseguiamo R su una modifica di \<M\>, cioè garantiamo che M rifiuti tutte le stringhe eccetto “w”, ma sull’input di “w” lavora come al solito. Poi usiamo R per determinare se la macchina modificata riconosce il linguaggio vuoto. L’unica stringa che la macchina può ora accettare è “w”; perciò, il suo linguaggio sarà non vuoto se accetta “w”. Se R accetta la descrizione della macchina modificata, sappiamo che la macchina modificata non accetta nulla e che M non accetta “w”.

Per completare la prova, descriviamo la macchina modificata come M1. La descrizione ad alto livello è: M1 = Sull’input x:

1) se x ≠ w, *rifiuta*

2) se x = w, esegui M sull’input “w” e *accetta* se M lo fa.

Questa macchina ha la stringa “w” come parte della sua descrizione. Conduce il test su *x = w* nel modo classico, scansionando l'input e confrontandolo carattere per carattere con “w” per determinare se sono uguali. Mettendo insieme tutto questo, assumiamo che la TM R decida ETM e costruiamo la TM S che decide ATM come segue.

S = Sull’input \<M, w\>, una codifica della TM M ed una stringa w:

1) Si usa la descrizione di M e w per costruire la TM M1 appena descritta

2) Si esegue R sull’input \<M1\>

3) Se R accetta, *rifiuta*; se R rifiuta, *accetta*.

Si noti che S deve effettivamente essere in grado di calcolare una descrizione di M1 da una descrizione di M e w. È in grado di farlo perché ha solo bisogno di aggiungere stati extra a M che eseguono il test x = w. Se R fosse un decisore per ETM, S sarebbe un decisore per ATM. Un decisore per ATM non può esistere, quindi sappiamo che ETM deve essere indecidibile.

Procediamo con l’esempio dello *stabilire se un linguaggio è regolare*:

![Image on page 112, not described yet](images/bb8f4931cd5b.webp)

Come visto prima, la prova è per riduzione di ATM. Si assuma che REGULARTM è decidibile da una TM R e si usi l’assunzione per costruire una TM S che decide ATM. L’idea è di usare S sull’input \<M, w\> e modificare M affinché la TM risultante riconosca un linguaggio regolare se e solo se M accetta w. Chiamiamo la macchina modificata M2. Disegniamo M2 per riconoscere il linguaggio non regolare {0n1n \| n ≥ 0} se M non accetta “w” e per riconoscere il linguaggio regolare Σ\* se M accetta “w”. Dobbiamo specificare come S possa costruire una tale M2 partendo da M e “w”. Qui, M2 funziona accettando automaticamente tutte le stringhe in {0n1n \| n ≥ 0} e se M accetta “w”, accetta tutte le altre stringhe.

Si noti che M2 non è costruita per essere eseguita su qualche input, ma solamente per dare una descrizione per il decisore di REGULARTM che abbiamo assunto esistere. Una volta che il decisore ritorna il suo risultato, possiamo usarlo per ottenere il risultato se M accetti “w”. Perciò, possiamo decidere ATM, che è contraddizione.

La dimostrazione si ha con R una TM che decide REGULARTM e costruisca la TM S che decide ATM. Allora S funziona nel seguente modo:

S = Sull’input \<M, w\>, dove M è una TM e w è una stringa:

1) Costruiamo la seguente TM M2

M2 = “Sull’input x:

1) Se x ha forma 0n1n, *accetta*

2) Se x non ha questa forma, eseguire M sull’input w e *accetta* se M accetta w

2) Si esegue R sull’input \<M2\>

3) Se R accetta, *accetta*; se R rifiuta, *rifiuta*

Allo stesso modo, i problemi di verificare se il linguaggio di una macchina di Turing è un linguaggio contextfree, un linguaggio decidibile o anche un linguaggio finito possono essere dimostrati come indecidibili sulla base di dimostrazioni similari. Infatti, un risultato generale, chiamato *teorema di Rice*, afferma che determinare *qualsiasi proprietà* dei linguaggi riconosciuti dalle macchine di Turing è *indecidibile*.

![Image on page 112, not described yet](images/9a243ed73ed2.webp)

L’idea è di usare ETM come Test del Vuoto e usare R che decida il linguaggio e la dimostrazione si struttura in questo modo.

D = “Su input \<M\>, dove M è una TM”:

1) Esegue D su \<M,M1\> e M1 rifiuta tutte le stringhe

2) Similmente può scegliere di eseguire \<M, M2\> su tutte le stringhe

3) Se R arriva ad uno stato di accettazione, allora *accetta*, altrimenti *rifiuta*

Dato che rifiutiamo tutte le stringhe che non fanno parte del linguaggio, allora correttamente la macchina si ferma accettando tutti gli input vuoti. Abbiamo dimostrato che esiste un decisore; tuttavia ETM è indecidibile e allora ETM ≤m EQTM, ma ETM è indecidibile e di conseguenze EQTM è indecidibile.

Domande Wooclap

![Image on page 113, not described yet](images/6a63e1e71d8c.webp)

*Risposta:* Deriva da una congettura del matematico Collatz.

Maggiori al link: https://it.wikipedia.org/wiki/Congettura\_di\_Collatz

Risposta giusta quindi: *Non so*

Di fatto è un *halting problem* e si dimostra che in determinate condizioni, il calcolo di questa particolare successione può effettivamente fermarsi. D’altro canto, essa è un ciclo infinito descritto da una funzione e da un albero caratteristico.

![Image on page 113, not described yet](images/7d6ad1972f99.webp)

![Image on page 113, not described yet](images/2194f02eb938.webp)

*Risposta*: A è decidibile

![Image on page 113, not described yet](images/e76d86272a51.webp)

![Image on page 113, not described yet](images/901d1febe5fc.webp)

*Risposta*: A è indecidibile

![Image on page 113, not described yet](images/14047942b7c8.webp)

*Risposta*: Non possiamo dire nulla su B

![Image on page 114, not described yet](images/74abf4956229.webp)

*Risposta*: B è indecidibile

![Image on page 114, not described yet](images/951fb8e50b33.webp)

*Risposta*:

![Image on page 114, not described yet](images/03b1dde0855e.webp)

![Image on page 114, not described yet](images/c06e59849722.webp)

*Risposta*:

L(M1) = {w} se M accetta w

L(M1) = ∅ se M non accetta w

![Image on page 114, not described yet](images/984d21ddeb6a.webp)

*Risposte*:

L(M2) = {0,1}\* se M accetta W

L(M2) = 0n1n se M non accetta W

![Image on page 114, not described yet](images/3e85a91471ab.webp)

### Riducibilità

Per cercare di risolvere e quantificare un problema, trasformando istanze del problema A in istanze del problema B mediante una *funzione calcolabile*, che ne chiarisce e formalizza la riducibilità.

![Image on page 115, not described yet](images/5d97efc90771.webp)

Tramite queste funzioni, operazioni come quelle aritmetiche eseguite sugli interi o anche le trasformazioni delle macchine di Turing possono essere funzioni calcolabili.

Viene così definita la *riducibilità mediante funzione*:

![Image on page 115, not described yet](images/0eb0c9ce8319.webp)

![Image on page 115, not described yet](images/aaec70149158.webp)

Enunciamo due teoremi:

*1) Se A ≤m B e B è decidibile, allora A è decidibile.*

Poniamo M decisore per B ed f la funzione di riduzione. Descriviamo un decisore per A nel modo seguente:

MA = su input w

1. calcola f(w)

2. esegue MB su f(w) e ritorna lo stesso risultato di MB

Chiaramente se w ∈ A, f(w) ∈ B perché f è una riduzione da A B. Perciò N lavora come voluto.

Similmente:

*2) Se A ≤m B e A è indecidibile, allora B è indecidibile.*

Descriviamo il problema della fermata (*halting problem*), dimostrando che è indecidibile :

![Image on page 115, not described yet](images/88b1a829972c.webp)

La funzione deve trasformare una macchina ed una stringa in una codifica di una macchina ed una stringa.

Di conseguenza, in fin dei conti, si ha una stringa generica: \<M, w\> → \<M’, w’\>

Per poter essere una funzione di riduzione:

- si deve avere corrispondenza tra input ed output (diamo corrispondenza al problema della fermata → ATM ≤m HALTTM

Formalmente: \<M, w\> ∈ ATM se e solo se \<M’, w’\> ∈ HALTTM

- f è calcolabile

Passiamo quindi alla descrizione ad alto livello di una riduzione f e la macchina TM F.

F : Su input \<M, w\>

1) Costruisci la TM seguente M’:

M’ : Su input x: a. Simula M su input x b. Se M accetta, *accetta* c. Se M rifiuta, va in loop

2) Ritorna \<M’, w\>

Se F ha nel suo input qualcosa che non appartiene alle sue stringhe, dà in output una stringa che non sta in HALTTM; pertanto quando si descrive una Turing machine che calcola una riduzione da A verso B, input non corretti sono stringhe mappate al di fuori di B.

![Image on page 116, not described yet](images/dc807864a96d.webp)

Discutiamo similmente in merito al problema del vuoto:

![Image on page 116, not described yet](images/98c4dc117922.webp)

In output ci sarà una TM M’ in quanto il problema del vuoto prende \<M, w\> → \<M’\>

1) M accetta w sse L(M’) = ∅

2) P è calcolabile

F : Su input \<M, w\> dove M è una TM e w è una stringa:

1) Costruisco la TM M’ su input x:

- se x ≠ w, *rifiuta*
- se x = w, simula M su w
- se M accetta, *rifiuta* altrimenti *accetta*

Output \<M’\>

Quindi la macchina non accetta nulla in queste condizioni, nel senso che il problema del vuoto attesta che sia la stringa stessa sia altre vengano tutte rifiutate. Tuttavia:

G: su input \<M, w\> M è TM e w è stringa:

1. Costruisci la TM:

M’ su input x:

1. se x ≠ w, *rifiuta*

2. se x = w, simula M su w

3. se M accetta, *accetta* altrimenti *rifiuta*

Rappresenta l’opposto di ciò che volevamo dimostrare; questo perché: \<M, w\> ∈ ATM sse L(M’) ≠ Ø \<M, w\> ∉ ATM sse L(M’) = Ø \<M, w\> ∈ ATM sse L(M’) = Ø

Il complementare si può quindi ridurre, mediante funzione, al problema del vuoto.

Dato che anche il complementare del problema dell’accettazione è indecidibile, allora anche il problema è indecidibile.

![Image on page 117, not described yet](images/b772879486ee.webp)

Enunciamo altri due teoremi:

- Se A ≤m B e B è Turing-riconoscibile, allora A è Turing-riconoscibile
- Se A ≤m B ed A non è Turing-riconoscibile, allora B non è Turing-riconoscibile

Esaminiamo ora il *problema dell’equivalenza*:

![Image on page 117, not described yet](images/b27f7b573429.webp)

In questo caso potremmo dimostrare che EQTM non sia né Turing-riconoscibile né co-Turing-riconoscibile. Vogliamo trovare un problema che si può ridurre tramite funzione al problema dell’equivalenza.

In particolare, si vuole un problema non Turing-riconoscibile, che sarebbe in questo caso il complementare dell’accettazione.

Quindi: ATM ≤m EQTM

E in particolare: ATM ≤m EQTM

Andremo ad applicare quindi: ATM ≤m EQTM

Prendiamo quindi una funzione H che rispetta come proprietà: \<M, w\> ∈ ATM sse \<M1 , M2\> ∈ EQTM

La descrizione segue, partendo da una funzione di riduzione *f*:

H: su input \<M, w\> con M che è una TM e w che è una stringa:

1) si costruisce M1 che su input x:

1. *rifiuta*

2) si costruisce M2 che su input x:

1. Simula M su w

2. Se M accetta, *accetta*

3) ritorna \<M1, M2\>

Qui, M1 non accetta nulla. Se M accetta w, M2 accetta tutto e le due macchine non sono equivalenti. Al contrario, se M non accetta w, M2 non accetta nulla e sono equivalenti. Pertanto, f riduce ATM ad EQTM come desiderato.

Di conseguenza vale che: \<M, w\> ∈ ATM L(M1) = Ø L(M2) = Ʃ\* \<M1, M2\> ∈ EQTM Per dimostrare che EQTM non è Turing-riconoscibile, diamo una riduzione da ATM al complemento di EQTM. Perciò mostriamo che: \<M, w\> ∉ ATM L(M1) = Ø L(M2) = Ø \<M1, M2\> ∉ EQTM e più concretamente:

ATM ≤m EQTM. La successiva TM H computa la funzione di riduzione *h*.

H: su input \<M, w\>, dove M è una TM e w è una stringa:

1) si costruisce M1 che su input *x*:

1. *accetta*

2) si costruisce M2 che su input x:

1. Simula M su w

2. Ritorna lo stesso risultato di M’

3) ritorna \<M1, M2\>

L’unica differenza tra *f* e *g* è nella macchina M1. In *f*, la macchina M1 rifiuta sempre, mentre in *h* accetta sempre. In entrambe le funzioni, M accetta w se M2 accetta sempre. In *h*, M accetta w se e solo se M1 ed M2 sono equivalenti. Pertanto, ecco perché *h* è riduzione di ATM in EQTM.

*Risposte Wooclap*

![Image on page 118, not described yet](images/8f34a5c4d163.webp)

*Risposte:*

![Image on page 118, not described yet](images/26c193452d59.webp)

![Image on page 118, not described yet](images/1ff8b7e11358.webp)

*Risposta:* Una TM e una stringa \<M, w\>

Sarebbe l’OUTPUT nella domanda:

![Image on page 118, not described yet](images/3a7b5559294d.webp)

*Risposta:* Una TM e una stringa \<M, w\>

![Image on page 118, not described yet](images/b70cf9ba3d6a.webp)

*Risposta*: Una TM e una stringa \<M, w\>

![Image on page 118, not described yet](images/105211897a1b.webp)

*Risposta*: Una TM \<M’\>

![Image on page 118, not described yet](images/00c4a687477a.webp)

*Risposta*: M accetta w se e solo se L(M’) = ∅

![Image on page 118, not described yet](images/02de917b942a.webp)

*Risposte:*

![Image on page 119, not described yet](images/4df2530aa4ff.webp)

![Image on page 119, not described yet](images/2f1668cac805.webp)

![Image on page 119, not described yet](images/cee1191fd8f8.webp)

*Risposta*:

![Image on page 119, not described yet](images/f530941720d6.webp)

*Risposta:*

ATM ≤m EQTM

### Complessità di tempo/Classe P

```
Consideriamo come linguaggio A = {0 k 1 k | k ≥ 0}
```

Vogliamo capire che tipo di linguaggio sia, se sia decidibile e quanto tempo serve per una TM a nastro singolo per decidere il linguaggio. Definiamo quindi:

![Image on page 119, not described yet](images/b3f6b6182396.webp)

Usiamo la notazione *O-grande* che valuta il tempo di esecuzione su input grandi e considera solo il termine di ordine maggiore e ignora i coefficienti.

![Image on page 119, not described yet](images/ce9c5cda0ed0.webp)

```
Analizziamo questa TM per A = {0 k 1 k | k ≥ 0}
```

M1 = “Su input w:

![Image on page 119, not described yet](images/3403059af3d7.webp)

Per analizzare M1 consideriamo le quattro fasi separatamente.

- Nella prima fase la TM scansione se l’input è nella forma 0\*1\*, mettendoci *n* passi (n = lunghezza dell’input). Similmente, per riposizionare la testina occorrono altri *n* passi. Quindi siamo con un numero di passi = 2n
- Nelle fasi due e tre la TM scansiona il nastro attraversandolo e capendo se si tratta di uno 0 o di un q, mettendoci al più n/2 passi (perché il nastro scorre linearmente per 2, dunque ci mette la metà dei passi). Pertanto (n/2)O(n) = O(n2)
- Nella fase quattro, la macchina impiega un singolo scan per capire se decide o meno il linguaggio. Dunque, il tempo che ci impiega è lineare e sarà O(n). In totale, comunque, si decide tutto in tempo O(n) \* O(n/2) = O(n2)

![Image on page 120, not described yet](images/6e664aac4de4.webp)

Dall’analisi fatta, sappiamo che A = {0 k 1 k \| k ≥ 0} ed appartiene a TIME(n2) perché M1 decide A in tempo O(n2). Possiamo fare di meglio?

Si può costruire una TM multinastro simile al funzionamento della pila.

L’idea è di cancellare metà degli 0 e metà degli 1 ad ogni scansione.

In particolare, abbiamo:

M2 = “Su input *w*, dove *w* è una stringa:”

![Image on page 120, not described yet](images/eee564e00fe4.webp)

Prima di analizzare M2, verifichiamo che decida effettivamente A. In ogni scansione eseguita nella fase 4, il numero totale di 0 rimanenti viene dimezzato e qualsiasi resto viene scartato. Quindi, se abbiamo iniziato con 13 zeri, dopo che la fase 4 è stata eseguita una sola volta, rimangono solo 6 zeri. Dopo le successive esecuzioni di questa fase, ne rimangono 3, poi 1 e poi 0. Questa fase ha lo stesso effetto sul numero di 1. Ora esaminiamo la parità pari/dispari del numero di 0 e il numero di 1 ad ogni esecuzione della fase 3. Considera di nuovo di iniziare con 13 zeri e 13 uni. La prima esecuzione della fase 3 trova un numero dispari di 0 (perché 13 è un numero dispari) e un numero dispari di 1. Nelle esecuzioni successive, si verifica un numero pari (6), quindi un numero dispari (3) e un numero dispari (1). Non eseguiamo questa fase su 0 zeri o 0 uni a causa della condizione sul ciclo di ripetizione specificata nella fase 2. Per la sequenza di parità trovate (dispari, pari, dispari, dispari), se sostituiamo i pari con 0 e le quote con 1 e poi invertiamo la sequenza, otteniamo 1101, la rappresentazione binaria di 13, o il numero di 0 e 1 all'inizio. La sequenza di parità dà sempre il contrario della rappresentazione binaria.

Per analizzare il tempo di esecuzione, ci mette anche qui *n* passi a scansionare l’input e tutte le fasi, scorrendo linearmente il nastro, impiegato un tempo O(n). La fase 4, tuttavia, attraversa almeno metà degli 0 ed 1 ogni volta che viene eseguito, in totale per un tempo 1 + log2(n), immaginando che ne esista almeno 1 (da cui l’uno) ed eseguendo una scansione a metà per ogni iterazione lineare (da cui il log).

Perciò il tempo totale di esecuzione sarà O(n) + (1 + log2(n)) = O(n) + O(n log(n) = O (n log(n)) Possiamo quindi trovare una TM che decide A in O(n)?

Non esiste una TM a nastro singolo in grado di decidere A in tempo O(n); possiamo farlo se la TM ha un secondo nastro. La complessità di tempo dipende dal modello di calcolo.

La tesi di Church-Turing implica che tutti i modelli di calcolo siano ragionevolmente equivalenti.

In merito alla differenza tra TM a singolo nastro e TM multinastro (determinando la simulazione della macchina singola con la macchina multinastro):

![Image on page 121, not described yet](images/1ed4d62f5b42.webp)

avendo le TM a nastro singolo che risolvono lo stesso problema in tempo quadratico.

Ci ricordiamo l’equivalenza tra le TM a nastro singolo e le TM multinastro (che va fatta dalle multinastro a quelle a nastro singolo aggiungendo un simbolo delimitatore e poi fisicamente operando sul nastro, il contrario invece si prende un delimitatore e si estende la computazione della TM a nastro singolo eseguendo *k* operazioni sui vari nastri multipli).

Possiamo quindi decidere A in un tempo lineare se la TM ha un secondo nastro.

S: su input w

1) scrive \#w1\* w2... wn \# \|\_\|\*\#...... \# \|\_\|\*\#

O(n) *k+n*

2) Simula un passo di M t(n) volte:

a. Scorri il nastro per determinare il simbolo sotto le testine virtuali k\*t(n) b. Aggiorna il nastro spostando le testine virtuali come dettato dalla funzione di k\*t(n) transizione di M

O(1) c. se M accetta, *accetta*, se M rifiuta, *rifiuta*. Altrimenti ripeto da 2.

O(n) *k+n* per t(n) volte per vedere dove si trovano le testine virtuali. t(n) è il tempo di calcolo per la TM multinastro per decidere il linguaggio.

La seguente macchina M3 decide A e opera in modo diverso, in quanto semplicemente copia gli 0 sul secondo nastro e cerca di farli corrispondere al numero di uni.

M3: su input w

- 1. Esegue la scansione sul nastro 1 e rifiuta se viene trovato uno 0 a destra di un 1.
- 2. Scansiona gli 0 sul nastro 1 fino al primo 1. Allo stesso tempo, copia gli 0 sul nastro 2.
- 3. Esegue la scansione degli 1 su nastro 1 fino alla fine dell’input. Per ogni 1 lettura sul nastro 1, cancellare uno 0 sul nastro 2. Se tutti gli 0 vengono cancellati prima che tutti gli 1 vengano letti, rifiuta.
- 4. Se tutti gli 0 sono stati cancellati, *accetta*. Se rimangono degli 0, *rifiuta*.

Nel caso di *TM non deterministiche*:

![Image on page 121, not described yet](images/93a13997b000.webp)

La definizione di tempo di esecuzione per le TM non deterministiche non è destinata corrispondere ad un qualche dispositivo di calcolo reale. È uno strumento teorico che utilizziamo per comprendere i problemi computazionali.

![Image on page 122, not described yet](images/20cb67f764af.webp)

Pensiamo che una TM non deterministica sia in grado di capire quale sia il percorso da prendere e, randomicamente può avere un tempo di esecuzione lineare.

Prendiamo ora un confronto tra determinismo e non determinismo:

Seguendo il libro, dice che la definizione è per t(n) ≥ n.

![Image on page 122, not described yet](images/54d6c2d4e319.webp)

*Dimostrazione*:

Sia N una TM non deterministica che esegue in tempo lineare. Costruiamo una TM D deterministica che simula N cercando l'albero di calcolo non deterministico di N. Ora analizziamo quella simulazione. Su un input di lunghezza n, ogni ramo dell'albero di calcolo non deterministico di N ha una lunghezza di al massimo t(n). Ogni nodo dell'albero può avere al massimo b figli, dove b è il numero massimo di scelte legali date dalla funzione di transizione di N. Pertanto, il numero totale di foglie nell'albero è al massimo bt (n). La simulazione procede esplorando prima l’albero in modo breadth first. In altre parole, visita tutti i nodi a profondità *d* prima di passare a uno qualsiasi dei nodi a profondità *d + 1*. L'algoritmo inizia in modo inefficiente dalla radice e viaggia verso un nodo ogni volta che visita quel nodo. Il numero totale di nodi nell'albero è meno del doppio del numero massimo di foglie, quindi è limitato da O(bt(n)).

Il tempo necessario per iniziare dalla radice e viaggiare fino a un nodo è O(t(n)).

Pertanto, il tempo di esecuzione di D è O(t(n)bt(n)) = 2O(t(n)).

Se abbiamo una TM non deterministica N in tempo T(n), si agisce per livelli spostandosi in profondità verso ciascuno, arrivando ai nodi di profondità massima.

Dato un albero binario si ha 2n – 1 = 2t(n) – 1

E: 3t(n) – 1 ≈ 2O(t(n))

Quindi:

![Image on page 122, not described yet](images/a6d8466e5fb3.webp)

Una differenza *polinomiale* è considerata piccola e tutti i modelli di calcolo ragionevoli (molto somiglianti ai computer reali) sono *polinomialmente equivalenti*.

Una differenza *esponenziale* è considerata grande, simile alla complessità brute force/a forza bruta.

Ciò che possiamo dire è che:

![Image on page 124, not described yet](images/d9e993ac8534.webp)

P è invariante per i modelli di calcolo polinomialmente equivalenti ad una TM deterministica e corrisponde approssimativamente ai problemi che sono realisticamente risolvibili da un computer.

Per dimostrare che un problema/algoritmo è in P:

![Image on page 124, not described yet](images/9c13c4cbc4eb.webp)

Affrontiamo questi due problemi:

![Image on page 124, not described yet](images/523722153134.webp)

*Per il problema PATH:*

![Image on page 124, not described yet](images/05ee628bfb55.webp)

Prima di descrivere questo algoritmo, osserviamo che un algoritmo brute force per questo problema non è abbastanza veloce. Un algoritmo di forza bruta per PATH procede esaminando tutti i potenziali percorsi in G e determinando se uno di essi sia un percorso diretto da s a t. Un potenziale percorso è una sequenza di nodi in G di lunghezza al massimo pari a m, dove m è il numero di nodi in G. (Se esiste un percorso diretto da s a t, ne esiste uno di lunghezza al massimo m, perché la ripetizione di un nodo non è mai necessaria). Ma il numero di tali percorsi potenziali è circa mm, che è esponenziale rispetto al numero di nodi in G. Pertanto, questo algoritmo di forza bruta richiede un tempo esponenziale.

Per ottenere un algoritmo in tempo polinomiale per PATH, dobbiamo fare qualcosa che eviti la brute force. Un modo è quello di utilizzare un metodo di ricerca su grafo come la ricerca breadthfirst. In questo caso, contrassegniamo successivamente tutti i nodi di G che sono raggiungibili da s con percorsi diretti di lunghezza 1, poi 2, poi 3, attraverso m. Il tempo di esecuzione con strategia polinomiale è semplice.

*Dimostrazione*: Su M che su input \<G, s, t\>, dove G è grado diretto di nodi *s* e *t*:

O(n)

P = su input \<G, s, t\>:

1) marca il nodo S

O(n3)

2) ripeti finché riesci a marcare nuovi nodi +

3) marca ogni vertice di G. Se un vertice (a, b) viene trovato spostandosi

O(n) da un nodo marcato *a* ad un nodo non marcato *b*, marca il nodo *b* =

4) se t è marcato, *accetta*, altrimenti *rifiuta*

O(n3)

Analizziamo ora questo algoritmo per dimostrare che funziona in tempo polinomiale.

Ovviamente, le fasi 1 e 4 vengono eseguite una sola volta. La fase 3 viene eseguita al massimo m volte perché ogni volta, tranne l'ultima, contrassegna un nodo aggiuntivo in G. Pertanto, il numero totale di stadi utilizzati è al massimo 1 + 1 + m, quindi un polinomio nella dimensione di G.

Gli stadi 1 e 4 di M sono facilmente implementabili in tempo polinomiale su qualsiasi modello deterministico ragionevole. La fase 3 comporta una scansione dell'input e un test per verificare se alcuni nodi sono se alcuni nodi sono marcati, anch'esso facilmente implementabile in tempo polinomiale. Quindi M è un algoritmo in tempo polinomiale per PATH.

Ho un insieme di operazioni eseguite per O(n) + O(n3) + O(n) = O(n3)

*Per il problema RELPRIME:*

*Idea*:

Un algoritmo che risolve questo problema cerca tutti i possibili divisori di entrambi i numeri e accetta se nessuno di essi è maggiore di 1. Tuttavia, la grandezza di un numero rappresentato in binario, o in qualsiasi altra notazione in base k per k ≥ 2, è esponenziale rispetto alla lunghezza della sua rappresentazione. Pertanto, questo algoritmo brute force ricerca un numero esponenziale di potenziali divisori e ha un tempo di esecuzione esponenziale.

Risolviamo invece questo problema con un'antica procedura numerica, chiamata *algoritmo di Euclide*, per calcolare *il divisore comune più grande* dei numeri naturali x e y, scritto gcd (x, y), è il più grande numero intero che divide equamente. Il massimo comun divisore dei numeri naturali x e y, scritto gcd(x, y), è il più grande numero intero che divide uniformemente x e y. Per esempio, gcd(18, 24) = 6.

Ovviamente x e y sono relativamente primi se gcd (x, y) = 1.

Nella dimostrazione, E è l’algoritmo di Euclide.

*Dimostrazione*:

E = Su input \<x, y\>:

1) ripeti finché x ≠ y e in particolare finché y = 0

O (log(x+y)

2) Assegna a *x* *x mod y*

O (log(2n)

3) Scambia x e y

O (n)

4) Manda in output *x*

L’algoritmo R risolve poi RELPRIME usando E come subroutine.

R = Su input \<x, y\>, dove x e y sono numeri naturali:

1) Esegue E su \<x, y\>

2) Se il risultato è 1, *accetta*, altrimenti *rifiuta*

Per analizzare la complessità temporale di E, dimostriamo innanzitutto che ogni esecuzione della fase 2 (tranne forse la prima) riduce il valore di x di almeno la metà.

Dopo l'esecuzione della fase 2, *x è minore di y (x \< y)* a causa della natura della funzione *mod*.

Dopo l'esecuzione della fase 2, *x è maggiore di y (x \> y)* perché i due valori sono stati scambiati.

Pertanto, quando la fase 2 viene successivamente eseguita, x \> y.

Se x/2 ≥ y, allora x mod y \< y ≤ x/2 e x diminuisce di almeno la metà.

Se x/2 \< y, allora x mod y = x - y \< x/2 e x si riduce di almeno la metà.

I valori di x e y vengono scambiati ogni volta che viene eseguita la fase 3, quindi ciascuno dei valori originali 125 di x e y si riduce di almeno la metà ogni volta che viene eseguito il ciclo. Pertanto, il numero massimo di volte in cui vengono eseguiti gli stadi 2 e 3 è il minore tra 2log2(x) e 2log2(y).

Questi logaritmi sono proporzionali alle lunghezze delle rappresentazioni, per cui il numero di stadi eseguiti è O(n). Ciascuna fase di E impiega solo un tempo polinomiale, quindi il tempo di esecuzione totale è polinomiale. La complessità è logaritmica rispetto alla somma di x + y.

Un’altra nota:

![Image on page 126, not described yet](images/7838a77519b6.webp)

Risposte Wooclap

![Image on page 126, not described yet](images/9ca5a3ec9187.webp)

![Image on page 126, not described yet](images/c332b44c5395.webp)

![Image on page 126, not described yet](images/65aae5ed8a03.webp)

Per la terza risposta

![Image on page 126, not described yet](images/57c1c839a7e1.webp)

![Image on page 126, not described yet](images/003223a73f19.webp)

*Risposta*: 264 – 1

![Image on page 127, not described yet](images/c605b9790355.webp)

Partendo da n 1 \* (n – 1) \* (n – 2) \* (n – 3) ……… 2 \* 1

È un algoritmo più che polinomiale

### Classe NP

Si parte dal gioco del domino, disponendole in file tale che si possano usare tutte le tessere.

Vogliamo capire se questo problema può essere facile o difficile.

Un problema è *trattabile* se esiste un *algoritmo efficiente* in grado di risolverlo, in particolare in tempo polinomiale O(nk) con un certo algoritmo per qualche costante *k* e risolvibile tramite una TM.

L’obiettivo quindi è di:

- Trovare un algoritmo polinomiale per Domino\[1\]

Possiamo definire il problema come un linguaggio e tale che sia risolvibile attraverso una riduzione.

![Image on page 127, not described yet](images/3c7df5dab5da.webp)

Come già detto, definiamo un grafo non orientato G tale che sia formato da una coppia (V,E) descrivendo così le tessere:

![Image on page 127, not described yet](images/9a1d4e32cb50.webp)

Con i vertici colleghiamo i numeri descritti dalle tessere:

![Image on page 127, not described yet](images/162891236763.webp)

Vogliamo quindi ridurre questo problema ad uno di tipo euleriano, problema noto in teoria dei grafi, tale da poterlo risolvere in tempo polinomiale trovandone un cammino.

![Image on page 128, not described yet](images/1f25e09c16fb.webp)

L’algoritmo che lo risolve è il cosiddetto *algoritmo di Fleury* così descritto:

![Image on page 128, not described yet](images/4bac8ea28a0f.webp)

Ammettiamo di ragionare sul grafo precedente:

![Image on page 128, not described yet](images/7d5b7ee097b6.webp)

(2)

D1 2, 4, 3, 2, 1, 4 (2,4) (4,3) (3,2) (2,1) (1,4)

Quindi D1 ≤M EULER tramite la riduzione dell’algoritmo di Fleury in tempo polinomiale.

Il tempo di trasformazione è lineare e quindi la somma permane in una complessità lineare e anche polinomiale.

Disponiamo per Domino\[2\], leggera variante con la seguente caratteristica e vogliamo sapere se può essere un problema facile o difficile da risolvere:

![Image on page 128, not described yet](images/9dbc2695b225.webp)

Questa volta operiamo una riduzione ma in senso opposto, usando il grafo hamiltoniano, tale che ogni vertice compaia esattamente due volte:

![Image on page 129, not described yet](images/0d0ad6a7cd68.webp)

Per dimostrare che HAMILTON ≤m D2, possiamo prendere un qualsiasi grafo e ridurlo in una serie di tessere tali che, se in queste ogni numero compare due volte, allora esiste un circuito hamiltoniano.

Prendiamo il grafo precedente e per ogni arco costruisco una tessera: 1) (2)

Tessere:

![Image on page 129, not described yet](images/7d8021b7a843.webp)

\[1\|2\] \[2\|4\] \[4\|3\] \[3\|2\] \[4\|1\]

- Soluzione (4) \[1\|4\] \[2\|3\] \[3\|4\] \[4\|1\]

Il problema del circuito Hamiltoniano è un problema classico di teoria dei grafi.

Un algoritmo polinomiale per risolverlo non è mai stato trovato; se qualcuno mi dà una possibile soluzione, è facile verificare se è corretta. Anche se esistesse un algoritmo polinomiale, essendo comunque trattando in tempo lineare, si avrebbe un algoritmo lineare per il circuito hamiltoniano.

Non sappiamo se esista questo algoritmo; tuttavia per questi problemi, *avendo una soluzione*, è facile *controllare se sia corretta* (tipo il caso tessere, vedere se sono allineate correttamente).

Come detto:

- i problemi per i quali esiste un algoritmo polinomiale vengono considerati *trattabili*
- quelli che richiedono un algoritmo più che polinomiale sono detti *intrattabili*

Sappiamo che ci sono problemi che non possono essere risolti da nessun algoritmo:

- “Halting Problem” di Turing

Sappiamo che ci sono problemi che possono essere risolti in tempo esponenziale:

- il gioco della Torre di Hanoi

![Image on page 129, not described yet](images/eefaf4504fcd.webp)

Classi di problemi:

P – Esiste decisore in tempo polinomiale → Facili da risolvere e da verificare (Esempi: Domino\[1\], Euler, Relprime…)

NP – Esiste decisore in tempo polinomiale → Non facili da risolvere, potenzialmente mai risolvibili in poco tempo, ma facili da verificare (Esempi: Hamilton, Sudoku, Protein folding, Crittografia…)

Posso quindi trovare nel caso di Domino\[1\]:

![Image on page 129, not described yet](images/99d90c59d79e.webp)

In merito invece a Domino\[2\], aggiungo un input al problema (*certificato*), semplificando il problema e sperando di ottenere un algoritmo polinomiale:

![Image on page 130, not described yet](images/6b9574ac97d7.webp)

Possiamo quindi trovare un *verificatore*, quindi un algoritmo che:

![Image on page 130, not described yet](images/aa8e0a7db197.webp)

Quindi: un verificatore usa in input il problema stesso e un’informazione (*certificato*), tale da capire se *w* appartiene o meno ad un linguaggio.

In particolare:

- P è la classe dei linguaggi che possono essere decisi da una macchina di Turing deterministica che impiega tempo polinomiale.
- NP è la classe dei linguaggi che ammettono un verificatore che impiega tempo polinomiale. *Definizione equivalente di NP*: La classe dei linguaggi che possono essere decisi da una macchina di Turing non deterministica che impiega tempo polinomiale.

La macchina non deterministica prova, non deterministicamente, tutti i possibili certificati, indovinando la soluzione del problema e verificando se sia corretta. Non sappiamo se possa essere non polinomiale. Vediamo un paio di esempi che sappiamo essere in NP:

![Image on page 130, not described yet](images/8d1fb9f7e907.webp)

Dal Sipser:

N1 = "Su input \<G, s, t\>, dove G è un grafo diretto con nodi s e t:

1. Scrive una lista di m numeri, p1, . . . pm, dove m è il numero di nodi in G. di nodi in G. Ciascun numero della lista è scelto in modo non deterministicamente selezionato per

```
Considero HAMILTON = {<G> | G è un grafo con un circuito Hamiltoniano}
```

essere compreso tra 1 e m.

(tale da capire se \<G\> → SI/NO

2. Verifica la presenza di ripetizioni nell'elenco. Se ne vengono trovate,

Su input \<G, c\> con *G* che è un grafo e *c* è una sequenza di vertici:

rifiuta.

1) Si verifica che tutti i vertici in *c* sono vertici del grafo

3. Verifica se s = p1 e t = pm. Se entrambi 2) Controlla che ogni vertice di G compaia una sola volta falliscono, rifiuta.

3) Controlla che *c* sia un cammino in G, C = C1, C2, … , Cn (Ci , Ci+1) ∈ E

4. Per ogni i compreso tra 1 e m - 1, verificare se (pi , pi+1) è un bordo di G.

4) Controlla che sia un ciclo, cioè che (Cn, C1) ∈ E

Se non lo è, rifiuta. Altrimenti, tutti i test sono stati superati, quindi accetta.

5) Se tutti i controlli sono positivi, *accetta*, altrimenti *rifiuta*

G= (scorrendo tutto il verificatore per il grafo) \[1\]

![Image on page 131, not described yet](images/b8c73ebf202f.webp)

\[5\] \[3\]

![Image on page 131, not described yet](images/7dc33035505a.webp)

Ora esaminiamo COMPOSITES = {\<x\> \| x

```
= pq, per gli interi p, q > 1}
```

1) verifica che p \> 1

2) verifica che p \< x

3) verifica che x sia divisibile per p

4) se è tutto OK, *accetta*, altrimenti *rifiuta*

Passo quindi dal decisore che dà in output SI oppure NO; in questo modo, il verificatore riuscirà a capire se trattasi di problema risolvibile o meno.

Quindi:

![Image on page 131, not described yet](images/2aaeb5fbfb2e.webp)

SI/NO

La relazione tra P ed NP è tuttora un grande problema non risolto; graficamente P sta in NP, ma questi ultimi non risolvono. Il potere della verificabilità polinomiale sembra essere molto maggiore di quello della decidibilità polinomiale. Ma, per quanto possa essere difficile da immaginare, P e NP potrebbero essere uguali. Non siamo in grado di dimostrare l'esistenza di una singola lingua in NP che non sia in P.

Capire se effettivamente P = NP è uno dei più grandi problemi irrisolti nell'informatica teorica e nella matematica contemporanea. Se queste classi fossero uguali, qualsiasi problema polinomialmente verificabile sarebbe polinomialmente decidibile. La maggior parte dei ricercatori ritiene che le due classi non siano uguali, visti gli sforzi senza successo nel trovare algoritmi utili e decisori.

![Image on page 131, not described yet](images/ae5f94b20e6c.webp)

Risposte Wooclap

![Image on page 131, not described yet](images/7159611b6a40.webp)

Risposta: Si

![Image on page 131, not described yet](images/0fb47cd2df4c.webp)

Risposta: No

### NP-Completezza

Pensiamo di prendere, vista la relazione di P e NP, se tramite riduzione, per esempio il circuito hamiltoniano, risolvere tutti i problemi che sono in NP.

Ad esempio:

![Image on page 132, not described yet](images/82d3bb19d460.webp)

*Al confine si pone NP-Hard*

Si descrivono problemi molto difficili da risolvere, chiamati NP-Hard, al confine tra i problemi facili e quelli difficili da risolvere; questi problemi possono essere risolti tramite approssimazione oppure dando dei casi particolari per cui il problema si risolve. In particolare, se esistesse un algoritmo in tempo polinomiale in grado di risolvere tutta una particolare classe di problemi, tutti quelli in NP sarebbero polinomialmente risolvibili. Questi problemi sono definiti come *NP-completi*.

Tutti i formalismi di calcolo ragionevoli sono equivalenti a meno di fattori polinomiali nei tempi di calcolo. *Esempi*: Macchine di Turing Deterministiche, Linguaggi di programmazione concreti: (Java, C++, Python) *Eccezioni*: Computer quantistici, DNA Computing, Bio Computing

Riassumendo:

![Image on page 132, not described yet](images/29c4385302e6.webp)

Descriviamo la *riducibilità in tempo polinomiale*, similmente alle funzioni di riduzione già affrontate:

![Image on page 133, not described yet](images/83f4adf1ba5a.webp)

In tempo polinomiale, avremo quindi una risposta, mettendo insieme soluzioni ottenute in tempo polinomiale e dunque rimane in PTIME.

![Image on page 133, not described yet](images/128ae0031151.webp)

Discutiamo il Re dei Problemi NP (proveniente dal pdf *NP Hardness* presente su Moodle), prendendo l’esempio delle porte logiche.

![Image on page 133, not described yet](images/9d34c83988f6.webp)

Il problema è la soddisfacibilità del circuito, con queste caratteristiche:

![Image on page 133, not described yet](images/01ae653259b6.webp)

Il certificato di appartenenza è dato dall’insieme dei valori di input x1, x2, ...

L’operazione di verifica viene fatta in tempo polinomiale per le *n* porte logiche, calcolando l’output livello 133

```
per livello, partendo dall’assegnazione del certificato (ad esempio x1 = 1, x2 = 0, x3 = 0, x4 = 1, x5 = 0);
```

calcola gli output delle porte di primo livello, poi quelle di secondo livello, poi quelle di terzo livello… infine, calcola l’output dell’interno circuito; se è uguale ad 1, allora *SI* altrimenti *NO*.

*CircuitSAT è il RE dei problemi in NP:*

- Ogni problema che sta in NP può essere trasformato in una istanza di CircuitSAT in tempo polinomiale
- CircuitSAT può essere usato per risolvere tutti i problemi che stanno in NP.
- Chi scopre un algoritmo polinomiale per CircuitSAT sa risolvere tutti i problemi NP in tempo polinomiale.

*L’esistenza di una macchina di Turing polinomiale per risolvere CircuitSAT implica che P = NP (Teorema di* *Cook e Levin, 1973).*

Definiamo i problemi NP-hard:

![Image on page 134, not described yet](images/1d41609017d7.webp)

A noi interessano i problemi NP-completi:

![Image on page 134, not described yet](images/9cf998860c55.webp)

La NP-Completezza permette di capire se il problema è intrattabile e capire se, in determinati casi, può essere trattabile. Progettare ed implementare algoritmi in questo modo richiede una conoscenza dei principi della complessità.

Spesso per risolvere un problema si adotta un approccio diverso al cercare un algoritmo efficiente per il caso generale, infatti:

- si identifica un caso particolare trattabile
- si cerca una soluzione approssimata

Le *dimostrazioni di NP-completezza* sono composte da:

![Image on page 135, not described yet](images/92029e8d34ae.webp)

Per dimostrare che un certo problema è NP-hard si procede con *dimostrazione per riduzione polinomiale*. *Per dimostrare che B è NP-hard dobbiamo ridurre un problema NP-hard a B.*

Consideriamo come partenza il problema CircuitSAT, cercando una riduzione partendo da un problema NP-Hard andando ad un problema risolvibile con riduzione.

A NP-Hard → B è NP-Hard equivalente a X ≤p A ≤p B (indicando con ≤p una riduzione polinomiale)

Lo schema di riduzione polinomiale è così descritto:

![Image on page 135, not described yet](images/494f38e76ffb.webp)

Prendiamo quindi il *problema della soddisfacibilità booleana*, chiamato anche *SAT*:

![Image on page 135, not described yet](images/ce29805b4eda.webp)

Esso è il problema di partenza per lo studio dei problemi NP-Completi.

![Image on page 136, not described yet](images/7c0869cb42dc.webp)

Questa riduzione deve trasformare il circuito in una formula booleana:

1) Dare un nome agli output delle porte logiche

2) Scrivere le espressioni booleane per ogni porta logica e metterle in AND logico, aggiungendo “AND Z alla fine”

![Image on page 136, not described yet](images/cbb21a2ea2af.webp)

Ora dobbiamo mostrare che il circuito originale K è soddisfacibile *se e solo se* la formula risultante Φ è soddisfacibile. Dimostriamo questa affermazione in due passaggi:

![Image on page 136, not described yet](images/f13f6f2c4363.webp)

L’intera trasformazione da circuito a formula può essere eseguita in *tempo lineare*.

Inoltre, la dimensione della formula risultante cresce *di un fattore costante* rispetto a qualsiasi ragionevole rappresentazione del circuito. Per ottenere un assegnamento delle variabili che sono nell’input si ha: K → Φ \<K\> ∈ C.SAT

X1, … , XN, Y1, …, YN, Z 1 (solo per Z vale 1)

![Image on page 136, not described yet](images/3a685f3fe628.webp)

Discutiamo poi il problema 3SAT, booleana in 3-CNF (CNF - Conjunctive Normal Form):

![Image on page 137, not described yet](images/3b51d4207a61.webp)

La riduzione opera con:

![Image on page 137, not described yet](images/2986aa991850.webp)

Passare da 3SAT a 2SAT si ottiene un problema polinomiale (cosa comune che, passando da 3 a 2, spesso si risolve in tempo polinomiale) (slide 62 del set di slide *20 – npcomplete.pdf*)

![Image on page 137, not described yet](images/d1ba91bfbf59.webp)

L’algoritmo assegna qui valori alle variabili finché non succede una di tre cose:

1) una contraddizione: una variabile è forzata ad essere sia vera che falsa

2) tutte le variabili con valore forzato sono state assegnate, ma ancora ci sono clausole non soddisfatte

3) si ottiene un assegnamento che dà valore vero alla formula

Di conseguenza:

1) Ci può essere un assegnamento che dà valore vero solo valore falso per la variabile x. Ricominciamo 137 assegnando x a 0 (falso).

2) Ci sono ancora variabili e clausole che non sono assegnate. Eliminiamo le clausole soddisfatte, e ripartiamo.

3) La risposta è Si (ho trovato un assegnamento che soddisfa la formula).

Domande Wooclap

![Image on page 138, not described yet](images/8a8a72f4b73d.webp)

![Image on page 138, not described yet](images/e83f0c523025.webp)

![Image on page 138, not described yet](images/4e67c6f9e930.webp)

*Risposta*: NP

![Image on page 138, not described yet](images/75a79533585c.webp)

*Risposte*:

- in NP
- in NP-Hard

![Image on page 138, not described yet](images/872f6183db5e.webp)

Risposte:

1) Istanza di A

2) TM per A

3) Riduzione polinomiale

4) Istanza di B

5) TM per B

![Image on page 139, not described yet](images/f58b4b05b486.webp)

1) Scelgo CircuitSAT come problema che so essere NP-Hard

2) Descrivo una funzione di riduzione polinomiale da CircuitSAT a SAT

3) Dimostro che la funzione di riduzione è corretta

4) Dimostro che la funzione di riduzione impiega tempo polinomiale

5) Siccome CircuitSAT ≤P SAT e CircuitSAT è NP-Hard, allora SAT è NP-Hard

*Tutorato 7*

```
ATM = {<M, w> | M è una TM e M accetta w}
HALTTM = {<M, w> | M è una TM, M si blocca su input w }
```

R è decisore HALTTM

![Image on page 139, not described yet](images/5748c60074cf.webp)

\<M, w\>

La riduzione è una funzione che prende in input la funzione di partenza e, applicata si A e B

F : ∑\* →∑\* w \|→∑\*

Per ogni w che appartiene ad A → f(w) appartiene a B sse

Se A è riducibile a B

B è decidibile e dunque A è decidibile

Se chiedono di dimostrare che qualcosa è indecidibile

Avendo A che è riducibile a B

A è indecidibile allora B è indecidibile

Se esiste una f che è riduzione:

F in input \<M, w\> e vado a costruire M’ sull’input x

Se M accetta, *accetta*

Se M rifiuta, *rifiuta*

Avendo una condizione A → B, si può trasformare in:

A → B w in A → f(w) in B

F(w) in B → w in A

A → B w in A → F(w) in B w not in A → F(w) not in B

Dimostriamo che F è effettivamente una riduzione da ATM ad HALTTM. \<M, w\> appartiene a ATM → \<M, w’\> appartiene a HALTTM \<M, w\> non appartiene a ATM → \<M, w’\> non appartiene a HALTTM

```
ATM ={<M, w> | M TM M accetta w}
HALTTM = {<M, w> | M è una TM e M si ferma}
```

A noi che accetti o meno non interessa, basta che *si fermi*.

La seguente è la definizione di riduzione: \<M, w\> appartiene a ATM → F(\<M, w\>) appartiene a HALTTM

In particolare, diciamo che su F in input \<M, w\>, costruisco M’

M’ sull’input x:

- x gira su M
- se M accetta M’, *accetta*
- se M rifiuta M’, *loop*

Sulle simbologie, quando si ha il loop, anche M’ andrà in loop e non ci saranno problemi.

Se avessimo una cosa che si ferma sempre, eviteremmo facilmente il loop.

La riduzione è già di per sé una dimostrazione per assurdo.

Infatti, immaginiamo per assurdo che R sia decisore HALTTM; essa ci semplifica la vita dato che possiamo fare una dimostrazione più meccanica e comunque ottenere una risposta.

F: Input \<M, w\>

Mw = Su input x

1. se x ≠ 1010, rifiuta

2. se x = 1010, esegue

3. se M accetta (quindi è l’output), *accetta*

4. se M rifiuta, *rifiuta*

OUTPUT: \<M, w\>

GOAL

1) \<M, w\> appartiene a ATM → F(M, w) = Mw appartiene a A1010

2) \<M, w\> non appartiene ad ATM → F(M,w) = Mw non appartiene a A1010

Caso (1): Mw appartiene ad ATM → Accetta

Caso (2): Mw non appartiene ad ATM → Rifiuta o va in loop

*Tutorato 8*

```
L2 = { <M, w>|M è una TM e accetta wwr }
```

La prima strategia è di dimostrare che esiste, per contraddizione, una TM R che è un decisore di L2

La strategia è più complicata rispetto invece ad avere:

ATM \<=m L2

La funzione di riduzione F prende in input un’istanza del mio problema nel seguente modo.

F \<M, w\> = \<M\*, w\*\>

Partendo quindi da un’istanza \<M, w\> che appartiene ad ATM → F \<M, w\> appartiene a L2 (1) \<M, w\> appartiene a ATM → F \<M, w\> appartiene a L2 (2) \<M, w\> non appartiene a ATM → F \<M, w\> non appartiene a L2

L’obiettivo è di verificare cosa la fa la TM sull’input x e fare in modo accetti per certo le condizioni del linguaggio; se accetta la stringa, la macchina esegue e se non accetta la stringa che gli do in input l’automa rifiuta. Se va in loop in automatico M va in loop, altrimenti accetta.

Noi lo facciamo non tanto per costruire una TM che rispetti il linguaggio ma devono valere le condizioni (1) e (2). In questo modo dimostriamo che anche L è indecidibile

F su input \<M, w\>

1) Costruire MR

MR = su input x:

1. x = wwR , *accetta*

2. Se w = wR’:

3. Se M accetta w, *accetta*

4. Se M rifiuta w, *rifiuta*

2) Output \<MR, w\>

Se la stringa non appartiene, date le condizioni precedenti, se rifiuta MR rifiuta, allora la stringa non appartiene. La logica è la stessa per qualsiasi stringa; se diamo un input diverso da quello che ho in ingresso, allora la riduzione rifiuta sempre.

Pertanto, la riduzione è potente.

Le condizioni più importanti sono 2/3/4, in funzione della 1.

Quindi esegue *alternativamente* i punti 2/3/4.

*Discussione di NP-Hard*

NP-Complete si pone in mezzo a NP ed NP-Hard.

I problemi NP-Hard si risolvono per riduzione, partendo dal problema che si sa sia NP-Hard dal problema che si ha e si dimostra che sia NP-Completo.

Il certificato del problema deve essere valido in tempo polinomiale.

Idea: A è NP-Completo

1) Dato un certificato il controllo è polinomiale

2) Dato x NP-Hard noto X \<=p A

1) Riduzione Polinomiale di una generica istanza X in una specifica di A

Non ci interessa ridurre le istanze da A ad x, voglio ridurli solo in senso che va da x ad A.

Buona istanza === Certificato

Ora noi logicamente ragioniamo che B → A

2) Dato un certificato valido di X ottengo un certificato valido di A

3) Dato un certificato valido di A ottengo un certificato valido di X

La (2) e la (3) non sono uguali e tutto ciò è legato al punto 3.

Nel punto 2 prendo un generico certificato per X e dimostro che è valido per A.

Per 3 si ha una riduzione da A ad X.

Noi prendiamo per A un certificato che prima è stato ridotto

*PebbleDestruction*

Noi sappiamo che abbiamo un grafo in cui si ha un certificato che è composto da un cammino Hamiltoniano su un grafo; dato il certificato, il cammino è presente.

Tolgo due ciottoli da un nodo e li inserisco in quello adiacente. Il gioco termina quando mi ritrovo un solo nodo che termina con un singolo ciottolo.

Ricorsivamente applico le regole:

- Tolgo 2 e ne metto 1 ad uno adiacente
- Ad un certo punto arrivo con un vertice ad un sassolino solo

Io so per ipotesi che il percorso hamiltoniano esiste; se “torno indietro” rimetto i sassolini come prima. Prendo un vertice, gli assegno 2, proseguo nel cammino associando a tutti il valore 1 e all’ultimo associo valore 0. Tutto è eseguito in tempo lineare e dunque è polinomiale.

Facciamo il ragionamento sbagliato:

- Ipotizziamo che noi partiamo da un’istanza di Pebble che considera. Applichiamo la mossa e arrivo ad un certo punto in cui non ho percorso tutti i vertici e rimango con un sassolino. L’ordine delle mosse è indicato dagli archi.

L’istanza che dobbiamo considerare è l’istanza del problema di partenza che viene trasformata in un certificato valido. Nel momento in cui ho un circuito hamiltoniano e lo trasformo (prendendo un vertice con 2, e altri due vertici con 1 solo sassolino).

Tramite l’istanza valida, noi torniamo indietro avendo un circuito hamiltoniano.

La trasformazione è data da:

*Dato un certificato valido di X ottengo un certificato valido di A*

La dimostrazione è realizzata solo sulle istanze valide.

L’obiettivo è che dato un certificato il contratto è polinomiale e dato X un numero noto, si opera una riduzione polinomiale attraverso A.

### Esercizi NFA/ε-NFA a DFA/NFA a DFA

*Primo set di esercizi Automata Tutor*

*1) Automa NFA con alfabeto {0,1,2} che ha come linguaggio:* *la cifra finale sia comparsa in precedenza*

![Image on page 143, not described yet](images/7bcb11964f7d.webp)

*2) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte e sole le stringhe che contengono esattamente tre zeri (anche non consecutivi)*

![Image on page 143, not described yet](images/798f8eb16ca2.webp)

*3) Automa NFA con alfabeto {0,1,2} che ha come linguaggio le stringhe in cui:* *la cifra finale non sia comparsa in precedenza*

![Image on page 143, not described yet](images/13a3a729e49b.webp)

*4) Automa NFA con alfabeto {a, b, c, d} che ha come linguaggio le stringhe in cui:* *uno dei simboli dell’alfabeto non compare mai*

![Image on page 144, not described yet](images/8f698495f0a0.webp)

*5) Automa NFA con alfabeto {0, 1} che ha come linguaggio le stringhe in cui:* *esistono due 0 separati da un numero di posizioni multiplo di 4*

![Image on page 144, not described yet](images/fdd095bff96f.webp)

*6) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte e sole le stringhe che terminano con 00*

![Image on page 144, not described yet](images/008ce16c9eaf.webp)

*7) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte e sole le stringhe che cominciano o finiscono con 01 (o entrambe le cose)*

![Image on page 145, not described yet](images/9062de81096c.webp)

*8) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte le stringhe che rappresentano la codifica binaria di un numero multiplo di 3. La stringa vuota* *non rappresenta nessun numero.*

![Image on page 145, not described yet](images/cce642b0b4cb.webp)

*9) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte e sole le stringhe che un numero di 1 multiplo di 3*

![Image on page 145, not described yet](images/ef4d08209589.webp)

*10) Automa DFA con alfabeto {0, 1} che ha come linguaggio:* *tutte e sole le stringhe con un numero pari di “a” e di “b”*

![Image on page 146, not described yet](images/8fc4f805e483.webp)

*Dal file – Esercizi01 (uno dei due del file è stato fatto qui sopra)*

![Image on page 146, not described yet](images/56506257abb0.webp)

![Image on page 146, not described yet](images/f9124ccf5ccb.webp)

*Conversioni da NFA a DFA (esercizi delle slide)*

![Image on page 146, not described yet](images/7ccb9502aa32.webp)

Per poterlo fare:

5) prima si costruisce la tabella di transizione

6) successivamente si costruisce l’automa. Si parte dallo stato iniziale (q0) e poi si va avanti ragionando per unione. Descrivo esattamente cosa si fa:

1) parti da q0 (stato iniziale); per 0 vai verso (q0,q1) mentre per 1 vai verso (q0,q1).

2) Ora dobbiamo guardare la tabella. Siamo in (qo,q1); ciò implica che dovremo andare avanti guardando l’unione delle celle corrispondenti nella tabella (quindi farò l’unione di q0 e q1). Questo significa che per 0 andrò verso (q0,q1,q2) mentre per 1 andrò verso (q0,q3).

3) In questo modo si procede per ogni singolo stato. Guardo dove sono e unisco (come si vede dai colori) ciò che ci sta nella tabella e converto correttamente.

Una considerazione; si procede per unione come detto e ogni singolo stato sia indicato come finale, anche l’unione sarà disegnata come finale (ad esempio (q0,q1,q2) oppure (q0,q2,q3) sono stati finali).

![Image on page 147, not described yet](images/b1a3699e1a8b.webp)

![Image on page 147, not described yet](images/d2ff13cb3e01.webp)

Per ricavarsi tutti gli altri stati si consideri il ragionamento scritto. Poi si ricava (con pazienza e andando con calma) tutto il resto in maniera abbastanza facile.

![Image on page 147, not described yet](images/8d2d935ae26c.webp)

1) L’automa riconosce come linguaggio:

Un alfabeto che comprende delle stringhe che terminano con 001 oppure con 110. 2)

| Q d | 0 | 1 |
| --- | --- | --- |
| ∅ | ∅ | ∅ |
| {q0} | {q0, q1} | {q0,q4} |
| {q1} | {q2} | ∅ |
| {q2} | ∅ | {q3} |
| \*{q3} | ∅ | ∅ |
| {q4} | ∅ | {q5} |
| {q5} | {q6} | ∅ |
| \*{q6} | ∅ | ∅ |

Si procede nello stesso modo descritto brevemente sopra:

![Image on page 148, not described yet](images/a9fd00972909.webp)

*Tratto dal file 03-esercizi e visto in classe:*

![Image on page 148, not described yet](images/2db27fc14fd5.webp)

![Image on page 149, not described yet](images/c5bdf901cfd7.webp)

1) Sì a tutte e 3 le domande

2) Intuitivamente (poi seguono gli automi di riferimento):

3) per l’unione basta avere uno stato iniziale comune ed una biforcazione verso due stati

4) per la concatenazione si avrà uno stato iniziale seguito da uno stato finale oppure uno non finale

5) per lo star, basta avere tutte le combinazioni da e verso altri stati

*Esercizio con ε-chiusure (da slide 02-nfa)*

![Image on page 149, not described yet](images/2abffebe6a45.webp)

1)

![Image on page 149, not described yet](images/a77521a8db76.webp)

2)

![Image on page 149, not described yet](images/8a2e3d3cfc4e.webp)

![Image on page 149, not described yet](images/628ee961575e.webp)

3) Si ottiene l’automa anche qui applicando le regole viste per conversione NFA/DFA, considerando che le epsilon sono transizioni vuote (quindi si vede che (q0,q1,q2) può essere rappresentata come unione per ε e si ragiona anche qui appunto per unione.

Ad esempio (caso stato iniziale dal calcolo delle chiusure, quindi (q0,q1,q2) confrontando con l’automa e ragionando per unione alla NFA/DFA):

6) per (a) si vede che l’unione tra q0,q1,q2 porta (q0,q1,q2), sempre perché ε è vuoto e permette di andare verso q1,q2 senza consumare nulla.

7) per (b) si vede da sopra che, va verso q1. Essendo poi tra q1 e q2 una ε è transizione vuota, quindi comprende anche q2. Da cui l’unione q1,q2.

8) per (c) si vede che va solo verso q2

Ora però si ragiona come qui, ma appunto considerando solo gli stati dati dalle ε-chiusure (quindi (q1,q2) e (q2), oltre allo stato vuoto, qui considerato).

***Tutorato 1***

![Image on page 150, not described yet](images/1e6aeb59e32f.webp)

![Image on page 150, not described yet](images/8143bcfbc1d7.webp)

1)

![Image on page 150, not described yet](images/c95f679b73ac.webp)

2)

![Image on page 150, not described yet](images/92cecace7e02.webp)

3) 4)

![Image on page 150, not described yet](images/eb5416a8b281.webp)

![Image on page 151, not described yet](images/24417cc350f8.webp)

5) 6)

![Image on page 151, not described yet](images/3a9f87183bd2.webp)

![Image on page 151, not described yet](images/d0412809d156.webp)

7)

![Image on page 151, not described yet](images/e4b4c2f8ce9c.webp)

![Image on page 151, not described yet](images/6d1256d2c4c7.webp)

1)

![Image on page 152, not described yet](images/873184d825bf.webp)

2)

![Image on page 152, not described yet](images/3814a5d23b78.webp)

3)

Questa sopra è la strada migliore; altrimenti l’idea può essere più lunga e una roba di questo tipo (nota: non è del tutto completa):

![Image on page 152, not described yet](images/bd8c8fe42791.webp)

![Image on page 152, not described yet](images/258698b57dec.webp)

1) Primo step: calcolare le ε-chiusure

In questo caso avremmo (q0,q1) e (q0,q3). Lo stato iniziale sarà quindi (q0,q1,q3).

```
ENCLOSE (q0) = {q0,q1,q3}
```

2) Si calcola poi come sempre la tabella di transizione; sempre per unione e osservazione dello stato attuale e stati precedenti, in maniera complementare a quanto visto sopra.

Consiglio: mettere subito lo stato vuoto, perché come si vede servirà nel caso ci siano altri stati vuoti che lo raggiungono.

| Column 1 | 0 | 1 |
| --- | --- | --- |
| ∅ | ∅ | ∅ |
| -\> {q0,q1,q3} | {q0,q1,q3} | {q2,q4} |
| {q1,q3} | {q1,q3} | {q2,q4} |
| \*{q2,q4} | {q2,q5} | ∅ |
| \*{q2,q5} | {q2} | {q4} |
| {q2} | {q2} | ∅ |
| {q4} | {q5} | ∅ |
| {q5} | ∅ | {q4} |

![Image on page 153, not described yet](images/4b34a5f1cc4d.webp)

![Image on page 153, not described yet](images/264eb9d846f5.webp)

1) ε-chiusure:

```
ECLOSE (q0) = {q3,q0,q1}
ECLOSE (q3) = {q3,q0,q1,q4}
ECLOSE (q7) = {q3,q0,q1,q4}
```

| Column 1 | 0 | 1 |
| --- | --- | --- |
| ∅ | ∅ | ∅ |
| -\> \*{q3,q0,q1,q4} | {q2, q5} | ∅ |
| {q2,q5} | {q6} | {q3} |
| q6 | ∅ | {q7} |
| q7 | {q2, q5} | ∅ |
| \*{q0,q1,q4} | {q2, q5} | ∅ |

**NFA/DFA Extra**

![Image on page 154, not described yet](images/21a164540e0b.webp)

![Image on page 154, not described yet](images/38f6ed52354a.webp)

![Image on page 154, not described yet](images/f3cc0e4f5b68.webp)

![Image on page 154, not described yet](images/38a01777224c.webp)

Nello screen sotto:

a) The language {w\| w ends with 00} with three states f) The language 1∗ (001+ )∗ with three states

![Image on page 154, not described yet](images/3a2fd2f6160a.webp)

*DFA Extra*

![Image on page 155, not described yet](images/dba3ca1b46ee.webp)

![Image on page 155, not described yet](images/8bac72ab2873.webp)

![Image on page 155, not described yet](images/1a8a37405277.webp)

Qui a sinistra significa che accetta come linguaggio uno 0 e finisce ma accetta anche la stringa vuota:

![Image on page 155, not described yet](images/030a0d1aa2d2.webp)

![Image on page 156, not described yet](images/59f14fe2346b.webp)

![Image on page 156, not described yet](images/8cabc3079c04.webp)

*NFA Extra:*

![Image on page 156, not described yet](images/e8d873073bca.webp)

![Image on page 156, not described yet](images/d595fe63dab1.webp)

![Image on page 157, not described yet](images/f85ca97e6aca.webp)

![Image on page 157, not described yet](images/da65b775fe67.webp)

![Image on page 157, not described yet](images/873b870febdb.webp)

![Image on page 157, not described yet](images/457189629477.webp)

![Image on page 157, not described yet](images/c0ea256dfb50.webp)

![Image on page 157, not described yet](images/8ecbb585a572.webp)

![Image on page 157, not described yet](images/02d5af1b1767.webp)

![Image on page 158, not described yet](images/dce07d0b8953.webp)

![Image on page 158, not described yet](images/a56ca0f6612f.webp)

Converti poi quest’ultimo in DFA:

![Image on page 158, not described yet](images/bd37dc145244.webp)

*01 – Progettare DFA*

![Image on page 158, not described yet](images/72e6c8326c0c.webp)

![Image on page 158, not described yet](images/c731030e3594.webp)

![Image on page 158, not described yet](images/45cc8f7ef415.webp)

![Image on page 159, not described yet](images/25f87e7b3023.webp)

### Esercizi Espressioni regolari/ER a NFA/Da NFA ad ER (minimizzazione degli stati)

*Secondo set di esercizi di Automata Tutor*

```
1) Set di 0/1 alternati {alfabeto 0,1}
```

![Image on page 159, not described yet](images/bd95f1981cbf.webp)

*Ragionamento*:

Chiede 0/1 alternati e si nota che la terza e quarta espressione *unite* (segno di unione per Automata è \| ) sono sinonime della prima, da cui il risultato.

2) Tutte le stringhe che contengono un numero pari di “a” (alfabeto {a,b,c})

![Image on page 159, not described yet](images/037cf1d6db22.webp)

*Ragionamento*:

Posso scegliere “a” concatenato a b oppure c in tutte le combinazioni. A questo punto, posso concatenare un altro a oppure b oppure c, in tutte le combinazioni.

3) Tutte le stringhe che NON contengono la sottostringa 101 (alfabeto {0,1})

![Image on page 159, not described yet](images/037e0fe85dd9.webp)

*Ragionamento*:

In poche parole, copre tutti i casi. Avendo la stringa 0 come iniziale, allora può essere seguita da un 1 e una serie di 0 (almeno uno se non di più).

Se la stringa è vuota (non è 0), passa al pezzo dopo, dove 1 può essere seguito da 0 oppure da 11. Anche i casi in cui una stringa cominci e finisca per 0 sono coperti dai casi esterni alle parentesi.

La parte tra parentesi ha bisogno di 3 zeri per separare tutti gli 1 (1\*) dal fatto di avere tutti 0 (0\*), quindi avendo anche 100 (con 1\*, 0\* e 0). Se fosse vuota, non avendo 1000 tra parentesi, accetterebbe anche 101 e non andrebbe più bene.

4) Tutte le stringhe che rappresentano una codifica binaria di un numero multiplo di 3 (alfabeto 0,1)

![Image on page 160, not described yet](images/95553df4a22b.webp)

*Ragionamento*:

Dà 8/10, perché dice che non dovrebbe accettare anche la stringa vuota ma dopo numerose prove è l’unica soluzione che ho trovato. Si parta dall’automa, secondo me chiarisce piuttosto che provare alla cieca. Si nota quindi l’unione iniziale di 0 ed 1. A questo punto si passa con un altro zero e successivamente con ciclo di 1 (1\*) alla fine, avendo un altro 0 che torna indietro. Tutto questo è ripetuto più volte. Oltre a questo abbiamo un altro 1 che riconduce all’inizio, che è stato finale.

Da cui tutta sta roba.

5) Tutte le stringhe che contengono 4k + 1 occorrenze di “b” per “k” \>= 0

Soluzione: ((a\|c)\*b(a\|c)\*b(a\|c)\*b(a\|c)\*b(a\|c)\*)\* (a\|c)\*b(a\|c)\*

*Ragionamento:*

Provandole tutte, perché deve avere al minimo un solo b e al più almeno 1+4, la ripetizione di Kleene degli altri simboli è sensata tenerla ripetuta come si vede qui, quindi una per le 4 che sono ripetute di volta in volta. A quel punto, fuori vi sarà la b in più e due volte le espressioni a\|c; per qualche ragione, il prof vuole entrambe le possibilità.

6) Tutte le stringhe w che contengono la sottostringa 101 (alfabeto 0,1)

![Image on page 160, not described yet](images/a632edd18ca1.webp)

*Ragionamento*:

Questo è il più easy; basta proprio avere 101 e poi qualsiasi cifra prima e dopo e va bene.

7) Tutte le stringhe la cui lunghezza è multiplo di 3 (alfabeto a,b,c)

![Image on page 160, not described yet](images/d17ef753c635.webp)

*Ragionamento*:

Qui pure è abbastanza easy, di fatto il multiplo di 3 presuppone che tutto appaia tre volte, in termini appunto di a,b,c. Questo conduce alla soluzione.

![Image on page 160, not described yet](images/20411ded8953.webp)

In questo tipo di esercizi bisogna fare le cose a singoli pezzi: si parte dall’unione ε\|0 dopodiché attenzione alla concatenazione 10 e poi lo \*.

Bisogna mettere una ε prima di 1, una ε dopo 1, si mette 0, dopodiché lo stato dopo va ad ε, quello stato torna ad 1 per fare lo \* e lo stato prima di 1 (ε) va direttamente allo stato dopo lo 0.

Segue poi l’unione 1\| ε realizzata come prima.

Parole buttate così ma la sostanza è: scomporre in stati e sapere esattamente come sono fatti gli automi di unione/concatenazione e star.

L’automa che lo rappresenta è:

![Image on page 161, not described yet](images/3a6fce4d0739.webp)

(0 + 1)∗1(0 + 1) in ε-NFA (da slide)

![Image on page 161, not described yet](images/b1c057a05117.webp)

Scrivere un’espressione regolare per rappresentare il linguaggio sull’alfabeto {a, b, c} che contiene:

```
9) tutte le stringhe che iniziano con a e sono composte solo di a oppure b;
```

10) la stringa c

1) a(a+b)\*+c

2) a\*(a+b)\*+c

Altre espressioni regolari varie:

*ER che mostra che tutte le stringhe contengano ciascun simbolo almeno una volta*

![Image on page 161, not described yet](images/5b78c9a727e3.webp)

*ER per stringhe binarie che contengono almeno tre 1:* (0+1)\*1(0+1)\*1(0+1)\*1(0+1)\*

*ER per stringhe di testo che descriva le date in formato GG/MM/AAAA* 0(1+2…+9)+(1+2)/(1+2+…9)+3(0+1)/(0+1)(1+2)/(0+1+…9)(0+1+…9)(0+1+…9)(0+1+…9)

*The set of string over {0,1…9} such that the final digit has appeared before*

![Image on page 162, not described yet](images/8a630301049b.webp)

*The set of string over {0,1…9} such that the final digit has not appeared before:*

![Image on page 162, not described yet](images/568df47bf3fc.webp)

![Image on page 162, not described yet](images/9981bb380121.webp)

![Image on page 162, not described yet](images/c69389c81e7a.webp)

![Image on page 162, not described yet](images/180c2828382c.webp)

![Image on page 162, not described yet](images/fddfc3c6c99d.webp)

*ER che accetta tutte le stringhe su {a,b} che contengono esattamente 2 oppure 3 lettere “b”* a\*ba\*ba\*b(a\*b+a\*)

*ER che accetta stringhe con numero di 0 multiplo di 5.* (1+(01\*01\*01\*01\*0))\*

*ER per tutte stringhe binarie che cominciano e finiscono per 1* 1(0+1)\*1

*ER per le stringhe binarie che contengono almeno tre 1 consecutivi* (0+1)\*111(0+1)\*

*ER per le stringhe binarie che contengono almeno tre 1 (anche non consecutivi)* (0+1)\*1(0+1)\*1(0+1)\*1(0+1)\* oppure (0+1)\*10\*10\*1(0+1)\*

*ER per le stringhe di lunghezza dispari* (0+1)((0+1)(0+1))\*

*Find a regular expression which represents the set of strings over {a, b} which contains the two substrings aa* *and bb.* (a+b)\*((aa(a+b)\*bb)+(bb(a+b)\*aa))(a+b)\*

*Find a regular expression over the language L over the alphabet Σ = {a, b} consisting of strings where the* *number of b’s can be evenly divided by 3.* (a\*ba\*ba\*ba\*)a\*

![Image on page 163, not described yet](images/ee57845b725b.webp)

(i) Set of strings over {0,1} containing the substring 01 (ii) Set of strings over {0,1} containing at least one 0 and at least two 1s (iii) Strings consisting only of ones and which lengths are even (iv) Set of strings over {0,1} containing an even number of 1 and an odd number of 0s (v) Set of strings over {0,1} containing all the strings and the substring 01

*Conversioni di RE in NFA extra:* a(abb)\*+ b

![Image on page 163, not described yet](images/61d3d85e579f.webp)

![Image on page 163, not described yet](images/7483f1aaa6eb.webp)

a(a+b)\*+c

![Image on page 164, not described yet](images/e1f3d9e019e7.webp)

a(a\*+b\*)+c

![Image on page 164, not described yet](images/98a2ed79c575.webp)

![Image on page 164, not described yet](images/e912a46c2050.webp)

*Conversioni di NFA in RE extra (eliminazione degli stati)*

![Image on page 165, not described yet](images/62c86d594d4b.webp)

![Image on page 165, not described yet](images/18212ba5c00a.webp)

ER risultante: a\*ba\*b(a+b)\*

Passaggi (scritti per non disegnare tutte le volte gli automi e per ricordarmi):

Secondo p: Self loop iniziale con a , freccia seguente con ba\*b, self loop con a,b

Terzo p: freccia intermedia con a\*ba\*b(a+b)\*

Poi ER finale.

Nota: la virgola tra a e b viene interpretata come unione, quindi rappresentante a+b

![Image on page 165, not described yet](images/be49a1c415d3.webp)

ER risultante: (R+SU\*T)\*SU\*

Passaggi:

Secondo p: con stato iniziale con self loop di R e SU\*T, freccia intermedia con S e self loop sul finale con U\* Terzo p: self loop iniziale con R + SU\*T, freccia intermedia con S e self loop con U

Poi ER finale.

![Image on page 165, not described yet](images/9bc8291b3522.webp)

Stati

Percorsi q1/q1 ∅+01=01 q1/q2/q1 q1/q0 1+00 q1/q2/q0 q0/q1 ∅+(0+1)1 q0/q2/q1 q0/q0 ∅+0(0+1)0 q0/q2/q1

Fatta così la tabella letteralmente scrive tutto e basta ricopiarla in automa:

![Image on page 166, not described yet](images/15e889056b93.webp)

Da cui l’espressione regolare è: (01+(1+00) (0(0+1))\* (0+1)1)\*(1+00) (0(0+1)\*

***Tutorato 2***

Se avessi come alfabeto {0,1}, 0 da sola è un’espressione regolare.

In questo caso riconosce solo lo 0.

L’ordine di applicazione è:

11) le parentesi

12) unione, Kleene

13) 0, insieme vuoto, stringa vuota

Piccola nota: se avendo un alfabeto mettessi ∑\* sarebbe come scrivere tutto come star.

Esempio: avendo alfabeto 0,1 scrivendo ∑\* sarebbe come scrivere (0+1)\*

*Esercizio 1*

1. Stringhe binarie che iniziano e finiscono con 1 1(0+1)\*1 (sarebbe equivalente 1(01)\*(11)\*(00)\*(10)\*

2. Stringhe binarie di lunghezza pari \[(0+1)(0+1)\]\*

3. Stringhe binarie di lunghezza dispari (0+1)\[(0+1)(0+1)\]\*

4. Stringhe binarie che terminano con 00 (1+0)\*00

5. Stringhe binarie in cui il quarto simbolo e’ uno zero (0+1)(0+1)(0+1)0(0+1)

6. Stringhe binarie in cui ciascuna coppia di zeri è seguita da una coppia di uno (1+01+0011)\*(0+ε)

7. Stringhe binarie divisibili per quattro

Si riflette avendo la stringa con almeno 00 alla fine per essere divisibile per 4.

Tipo: 100 10100

L’aggiunta dello 0 permette di avere, intesa come stringa, la rappresentazione anche del caso “ho uno 0 finale” negli elementi dell’insieme. (0+1)\*00+0

8. Le rappresentazioni di interni binari compresi fra 0 e 4 (0+1)(0+1)

9. Le rappresentazioni di interni binari compresi fra uno e quattro 01+10+11

*Esercizio 2*

1. L(∅\*) = ∅

FALSO → L’epsilon conta come elemento, nonostante l’insieme vuoto

Per convincerci possiamo fare l’automa:

![Image on page 167, not described yet](images/5d1c69b822b3.webp)

2. La stringa ’baa’ appartiene al linguaggio L(a\*b\*a\*b\*)

VERO → a\* accetta la stringa vuota, poi b\* ha “b”, a\* ha “aa” e b\* è vuoto

3. L((a+b)\*) = L((a\*b\*)\*)

Giulio diceva di dover controllare l’ordine di applicazione delle parentesi. Direi comunque falso, verso l’ordine citato poco sopra. Viene applicato lo stare della parentesi, poi vengono applicate le singole stare sulla seconda espressione, risultando diverso dall’idea originale.

*Conversione da RE a FA*

1. a(a\* + b\*) + c

![Image on page 167, not described yet](images/da4246512a99.webp)

2. (ab + a)\*

![Image on page 168, not described yet](images/33236d87ff47.webp)

![Image on page 168, not described yet](images/faea4cc285fe.webp)

![Image on page 168, not described yet](images/f2afd1118617.webp)

1)

*Si segnala q0 come stato iniziale qui in 1) e q2 come stato finale qui in 2)*

![Image on page 168, not described yet](images/7a5c1b63f839.webp)

2) *3)*

![Image on page 168, not described yet](images/33c4586bf93d.webp)

*Conversione da FA a RE*

*Fornire un FA per i seguenti linguaggi e convertire l’automa in una espressione regolare:*

1. Stringhe binarie di lunghezza pari

```
∑={0,1}
```

![Image on page 169, not described yet](images/3808599a1182.webp)

Passaggi: q1 q0 -\> q0 (0+1)(0+1)

![Image on page 169, not described yet](images/4c85e1f9d1e6.webp)

Quindi per renderla corretta: \[(0+1)(0+1)\]\*

2) Automa che riconosce le stringhe con al più il carattere 1 ripetuto una volta sola:

![Image on page 169, not described yet](images/657b71b37586.webp)

1)

2) RE

![Image on page 169, not described yet](images/16df882c789d.webp)

Passaggi: q1 q0-\>q2 10\*1 q0-\>q3 10\*ε + ε

![Image on page 169, not described yet](images/bfc01f7885e4.webp)

q2 rappresenta uno stato non accettante e possono semplicemente ignorarlo nell’eliminazione. Quindi:

![Image on page 170, not described yet](images/c52a2135ac12.webp)

2. Stringhe binarie che non comprendono la stringa 101

L’idea è di definire un DFA che accetta la stringa 101, lo invertiamo quindi facciamo il complemento, quindi: Caso del “contiene 101”:

![Image on page 170, not described yet](images/e857501dcb4f.webp)

Rispettando le regole, sta formando il complemento (mettendo tutti gli stati non finali come finali) e poi regolarizzando l’automa, facendo in modo la computazione finisca in uno stato accettante, avendo un solo stato iniziale e finale. L’operazione di complemento è chiusa e fattibile quindi. Poi andiamo ad eliminare incrementalmente i vari stati, notando che q2 viene eliminato “senza colpo ferire” essendo uno stato cestino, infatti non è stato accettante ed ogni combinazione di caratteri ottenuta su di esso non sarebbe utile. Si prosegue quindi:

![Image on page 170, not described yet](images/96d6452f0f6e.webp)

![Image on page 170, not described yet](images/3e8979950309.webp)

Passaggi:

Elimino q2 q0-q3 10+ε

![Image on page 170, not described yet](images/e06f46619602.webp)

Elimino q1: q0-q3-q4 (10+ε)

![Image on page 171, not described yet](images/935dd8a04c86.webp)

Elimino q3: q0-q4 (0\*(10+ε))\*1

![Image on page 171, not described yet](images/5344e8bd643d.webp)

Elimino q4: (0\*(10+ε))\*1+(0+1)\*

ER: 0\*(ε+(10+ε))1(0+1)\*

3. Stringhe binarie in cui 0 è seguito da 11 (esercizio originalmente presente e da me lasciato):

![Image on page 171, not described yet](images/0fc6e7858907.webp)

Passaggi (eliminazione degli stati):

Elimino q1 Prec Succ q0 q2 10(01)\* e 1(01)\*

Abbiamo inoltre il selfloop su (01)\* e concatenando il tutto diventa: (0+1)\*(01(01)\*)\*1(01)\*

Converti l’automa dato in RE:

![Image on page 171, not described yet](images/14f889860cd7.webp)

Passaggi:

Tolgo q1 e: q0-q3-q2-q0 1+(0(10\*1+0)1)\* q2-q0

![Image on page 172, not described yet](images/f3606118b875.webp)

Tolgo q3 e avrò similmente i due percorsi (0)\* ed 1, trattati come unione:

![Image on page 172, not described yet](images/17ca8c41aa5f.webp)

Tolgo infine q2 che non disegno ed otterrò dunque:

![Image on page 172, not described yet](images/a400b5a8ece7.webp)

![Image on page 172, not described yet](images/ad92f56db2f7.webp)

Eliminiamo q1 e avremo da considerare l’unione di “a” con la “epsilon” e aa (poi ripetuto per concatenazione).

Mettendo tutto insieme andremo a comporre: (a+(ε+a)aa(aa)\*)\*

![Image on page 172, not described yet](images/4480b571a8da.webp)

Eliminando q3 perché stato non finale, elimineremo anche q2 e avremo una situazione simile a prima, concatenando in questo caso ((ε+aa(aa)\*)ab)

ER finale infatti:

![Image on page 172, not described yet](images/aa68b0e28740.webp)

![Image on page 173, not described yet](images/fa1d51870b42.webp)

Quello presentato da Giulio è un altro automa! Le regole dicono di avere un solo stato finale ed un solo stato iniziale, aggiungendo una ε-transizione verso il nuovo stato iniziale e/o finale.

In questo caso si ha un solo stato finale convertendo tutti gli stati non finali., così:

![Image on page 173, not described yet](images/649c12625bc0.webp)

A questo punto procediamo come sempre, provando ad esempio ad eliminare q1 e successivamente q2 Con q1 il percorso è: 01\*0

Con q2 il percorso è: 1 (self-loop 0,1 su q2 ripetibile, quindi (0+1)\*.

Diventerà quindi l’espressione 1+01\*0(0+1)\*

Il risultato è identico a quello di Giulio, leggermente diverso:

![Image on page 173, not described yet](images/4dd3ff50a13f.webp)

![Image on page 174, not described yet](images/d6f50f4d8def.webp)

![Image on page 174, not described yet](images/ab08381d17d6.webp)

A quest’ultimo automa invece, andiamo a fare le eliminazioni di stati.

Eliminiamo q1 e si vede che esso presente 1 come stato entrante, 1 che va verso sé stesso e 0 in uscita. Quindi andremo a mettere 01\*

![Image on page 174, not described yet](images/8de5dc2131a2.webp)

A questo punto si nota chiaramente che abbiamo 01\*0 concatenato al precedente.

Se eliminiamo q2 abbiamo:

14) la parte che esce con 0 (01\*0)ù

15) la parte che esce con 1 (0+1)\*, unita alla precedente perché q2 ha più stati uscenti

Quindi avremo:

![Image on page 174, not described yet](images/31032ba05f6e.webp)

Da cui poi si ha l’espressione: 1+01\*0(0+1)\*

![Image on page 175, not described yet](images/73a7491ee8a4.webp)

1) 0000 + 0001 + 0010 + 0011 + 0100 + 0101 + 0110 + 0111 + 1000

2) 0001 + 0010 + 0011 + 0100 + 0101 + 0110 + 0111 + 1000

*Altri esercizi vari:*

![Image on page 175, not described yet](images/42efd112ae9a.webp)

Come al solito, andiamo ad operare togliendo il doppio stato finale (questo si chiama GNFA):

![Image on page 175, not described yet](images/026f791d661d.webp)

Eliminiamo per esempio q6 q5 bb q4 ba

![Image on page 175, not described yet](images/dd8bc6c8a26e.webp)

Cerchiamo quindi di eliminare q4 q3-q4-q5-q7 ε(a,b) q3-q4-q7 ε q5-q4-q5 (a,b)ab q5-q4-q7 ab

![Image on page 176, not described yet](images/9e03f91de090.webp)

Andremo quindi ad eliminare q5

Quindi avremo (a,b)(a,bb,(a,b)ab))\*(b(ab))

![Image on page 176, not described yet](images/f0ad35defc00.webp)

![Image on page 176, not described yet](images/a6d5040f958e.webp)

Riduciamo di nuovo mettendo un solo stato finale (in pratica si toglie 3 idealmente come stato finale e poi ne si aggiunge uno nuovo a cui i vecchi stati accettanti vanno con delle ε-transizioni.

Oltre a ciò, visto che lo stato iniziale ha transizioni entranti, si aggiunge un nuovo stato iniziale buttandogli poi la ε-transizione.

![Image on page 176, not described yet](images/dd2bdf16c4f5.webp)

Voglio quindi eliminare q0. q1 aa q2 b

Si ha inoltre una sorta di ciclo tra q0,q1,q2, quindi ab+ε

![Image on page 177, not described yet](images/1563ec7c375d.webp)

Una volta fissato un unico stato finale 5, andando con ε verso di esso, ho proceduto eliminando: 4 – b+a(b+ab\*a))\* (due percorsi entranti ed uscenti) 2 – ab\*+(ε+ab\*) (due percorsi entranti) 3 – b+a (unito a prima sempre con il ciclo su sé stesso e poi con la transizione uscente)

Ottenendo infine:

![Image on page 177, not described yet](images/b8abd050fa5d.webp)

![Image on page 177, not described yet](images/098959f1a552.webp)

Considerando lo stato 4 come stato non accettante, si fa solo attenzione al self-loop a,b utile per quello che stiamo facendo.

![Image on page 177, not described yet](images/3bdc150eebb4.webp)

![Image on page 177, not described yet](images/b8bbf03fd0a3.webp)

![Image on page 178, not described yet](images/3291e3d27ae2.webp)

![Image on page 178, not described yet](images/96c5ec2fb457.webp)

Conversione di ER in Automa:

![Image on page 178, not described yet](images/2319883e534e.webp)

![Image on page 178, not described yet](images/c1627d6d4a80.webp)

### Pumping lemma

*Dal file “gioco.pdf”* (adattando il file a richieste esplicite se siano espressioni regolari o meno) e dalla slide *“04-pumpinglemma.pdf”*

```
L = {w ∈ {a, b}∗ : il numero di a è uguale al numero di b}
```

*Il linguaggio è regolare?*

Supponiamo per assurdo sia regolare. Dunque, data k la lunghezza pumping, consideriamo la parola akbk, su cui scegliamo una suddivisione di w tale che: y ≠ ε e \|xy\| ≤ k:

Prendiamo ad esempio: w= aaaa a…..a a..aa..b…bb x y z

Si sa infatti che xyiz ∈ L(A), ma possiamo notare che il numero di a diventa più grande di quello di b per esempio con xy2z ∈ Lab e quindi non è più verificata la seconda delle due condizioni dette prima.

*Morale della favola: non è regolare.*

```
L = {w ∈ {a, b}∗ : il numero di a è maggiore del numero di b}
```

*Il linguaggio è regolare?*

Ripetendo lo stesso discorso di prima, valenti le tre condizioni, supponiamo l’espressione lo sia e consideriamo come parola: w=a(k+1)bk

Prendendo come prima una suddivisione generica della parola w, tipo xy0z, avremo che il numero di a è invece inferiore a quello di b.

*Morale della favola: non è regolare.*

```
L = {w ∈ {a, b}∗: numero di a è pari, il numero di b è dispari}
```

*Il linguaggio è regolare?*

Supponiamo per assurdo non sia regolare e consideriamo come parola: w= a(2k)b2k+1

Si nota però che è possibile costruire un automa equivalente del tipo:

![Image on page 179, not described yet](images/7543af57629e.webp)

Inoltre, si può rappresentare regolarmente con l’espressione: (a(a+b)\*a(a+b)\*b(a+b)\*)\*

*Morale della favola: l’espressione è regolare*

```
L2ab =  {w ∈ {a, b}∗ : numero di a è due volte il numero di b}
```

*Il linguaggio è regolare?*

Supponiamo per assurdo che lo sia e, data una generica *h* lunghezza del PL, consideriamo la parola *w =* a2kbk

Considerando poi un generico split: w= aa…aa a..a aa…. b x y z

Si nota che il numero di a è maggiore rispetto a quello di b e le stringhe x ed y sono fatte di sole “a” *Morale della favola: non è regolare*

```
L = {w ∈ {a, b}∗: numero di a è dispari, il numero di b è pari}
```

*Il linguaggio è regolare?*

Supponiamo per assurdo che lo sia e consideriamo come parola: w= a(2k+1)b2k

Il caso è paritetico a quello precedente, ma con i termini girati e:

![Image on page 180, not described yet](images/74606c3d8359.webp)

L’ER che può rappresentarlo è: (a(a+b)\*b(a+b)\*b(a+b)\*)\*

*Morale della favola: l’espressione è regolare*

*Slide:*

- Ln = {13n+2 : n \>=0} è regolare?

Consideriamo una pumping length *k* e consideriamo la parola w = 13k+2, tale che x ≠ ε e \|xy\| \<= k.

Poniamo una suddivisione, per due esponenti q,p \> 0 tali che: x = 1q y=1p z=13k+2

Eseguendo un pumping su xy0z avremo: w=13k+2-q-p che appartiene al linguaggio.

Qualora decidessimo di attuare un pumping, si vedrebbe che il numero di stringhe è sbilanciato.

Con pumping i=3: w=13k+2-3p-q che non appartiene al linguaggio, in quanto, per una scelta diversa del numero di 1 da x e da y non sarebbe nel linguaggio.

Tuttavia si rappresenta con un DFA e il linguaggio è regolare.

Se fallisse per tutte le decomposizioni, allora il linguaggio sarebbe non regolare.

- Lmn = {0n1m0n : m + n \> 0} è regolare?

Consideriamo una pumping length *k* tale che possiamo immaginare w=0k1p0k per un k \> 0.

A queste condizioni, applichiamo un pumping xy0z in maniera tale da avere 0(p-k)10p.

In tali condizioni, la somma m + n sarebbe sbilanciata nel numero di 0 e chiaramente non appartiene al linguaggio, rendendolo non regolare.

- Lmnp = {0n1m0p : m + n + p \> 0} è regolare?

Consideriamo una pumping length *k* tale che possiamo immaginare w=0k1p0q per un k, p, q\> 0.

A queste condizioni, si vede che gli 0 saranno tutti in *x* mentre la condizioni \|xy\| \<= p implica che xy consistono solamente di 0.

Eseguendo un generico pumping su xyiz, tale da avere 0k1p+i0q avendo quindi che j + k + i \< k. Ciò no accade per contraddizione, dato che i \>= 1 e le stringhe sarebbero chiaramente sbilanciate. Dunque il linguaggio non è regolare.

- L2ab = { w ∈ {a, b}\* : numero di a è due volte il numero di b} è regolare?

Assumiamo per assurdo L sia regolare e abbiamo k la pumping length. Scegliamo w=a2kbk.

Se w rispetta le condizioni \|xy\| \<= k e ed y non vuoto, allora deve esistere almeno una “a” dentro al linguaggio. Tuttavia eseguendo un pumping qualsiasi, come ad esempio, xy3z, avremmo che il numero delle a è decisamente spareggiato rispetto alle b, almeno il doppio se non di più, non rispettando quanto richiesto. Dunque il linguaggio non può essere regolare.

*Varie:*

![Image on page 181, not described yet](images/35a455e03d22.webp)

1) Supponiamo per assurdo sia regolare e data h la lunghezza pumping, ipotizziamo come parola, sapendo inoltre m\<=n: w=0213 inoltre avendo come possibile suddivisione: 0 0 111 x y z

Si nota già come il numero di 1 sia maggiore di quello degli 0

Dunque questa espressione non è regolare.

2) Supponiamo per assurdo sia regolare e data h la lunghezza pumping, ipotizziamo come parola, sapendo inoltre n diverso da m: w=0h1h+m

Si può notare che scegliendo una qualsiasi suddivisione xyz con le solite due condizioni, essendo che l’esponente di 0 è diverso da quello di 1, si avrà per forza uno sbilanciamento, avendo quindi più 0 oppure più 1.

Dunque anche questa non risulta essere regolare.

3) Supponiamo per assurdo sia regolare e data h la lunghezza pumping, ipotizziamo come parola, w=ahbi con h \< i

Con una generica suddivisione xyz tale che y diverso da vuoto e xy \<= k avremo che: w= a..aa a..b b…b x y z

Poiché xy \<= k, le stringhe x ed y hanno più b rispetto alle a

Quindi anche qui si ha una espressione non regolare.

![Image on page 181, not described yet](images/f849ac3019c2.webp)

1) Il linguaggio risulta essere regolare; se noi per ipotesi considerassimo k come 1 avremmo: 0^5

Se la considerassimo come espressione sotto potenza, dunque si tratterebbe di una semplice: (00000)\*, rappresentabile proprio con la precedente ER e quindi *l’espressione risulta a sua volta regolare* 2) Supponiamo per assurdo sia regolare e, avendo come al solito una parola w=02 13, quindi due esponenti generici, ci aspettiamo che nella parola w, scegliendo una generica suddivisione xyz, avremo una parola che non avrà la solita condizione \|xy\| \<= k come rispettata. Pertanto *l’espressione risulta non regolare*.

3) Supponiamo per assurdo l’espressione sia regolare, quindi supponendo h solita lunghezza pumping e la parola w, se prendiamo il caso base 0h^3 viene soddisfatta, perché il numero di 0 è sempre minore di k. Se avessimo quindi la classica suddivisione xyz, con \|xy\| \<= h, supponiamo che sia tutto composto di soli 0 e avremo per esempio, una suddivisione x=0n y=0m z=0h-n-m

Possiamo come sempre pompare y, quindi ad esempio w’=xy3z, quindi ad esempio 0n03m0h-n-m avendo poi w=02m+h. Di fatto questa roba serve a dire che 0h^3 è maggiorato a sua volta da una quantità che *non lo rende regolare*.

![Image on page 182, not described yet](images/c924c84d8231.webp)

1) Intuitivamente l’espressione non risulta essere rappresentabile da automi/espressioni. Proviamo a dimostrarlo per il PL, considerando una parola w, tale che w \>= h.

Sapendo che n deve essere 2^k, poniamo come parola base proprio w=a2^k.

Scegliendo poi xyz, con \|xy\|\<=h, avremo una suddivisione del tipo: x=an y=am e z come al solito formata dalla parte rimanente.

L’unica cosa che possiamo fare è trovare una parola pompata su y tale che non sia nel linguaggio.

Per esempio si può provare con la parola a2m quindi con xy2z; questa parola sta nel linguaggio perché è ancora valida la condizione iniziale (cioè an tale che m=2k).

Se invece provassimo con xy0z, otterremmo una parola senza y e solo con a^n che dovrebbe essere uguale a 2^k. Qua in effetti se appartenga o meno al linguaggio dipende dal valore di n all’interno di x.

A questo punto torna utile l’osservazione di confronto, basata su “x” \< h per proprietà, cioè: 0 \<= 2h - h \<= 2h - m \<= 2h+1

Si nota quindi che m è sovrastato da h e per confronto con esponenti successivi si dimostra asintoticamente che xy non è \<= z, per una scelta degli esponenti come descritto.

*Quindi il linguaggio non è regolare.*

2) Supponiamo per assurdo il linguaggio sia regolare e come al solito, considerando una parola w, tale che w \>= h, con la solita h come pumping length: w=0p0q0p+q

Proviamo a pomparla con i, con w=xy0z, per cui avremo 02p+q. Di fatto come sempre xy non sarà \<= k, perché avremo 2p+q che non è \<= ad n+m.

*Quindi il linguaggio non è regolare.*

3) Supponiamo per assurdo il linguaggio sia regolare e come al solito, considerando una parola w, tale che w \>= h, con la solita h come pumping length: w=0h02m=0h+2m vedendo che in effetti l’idea è che “n” sia equamente distribuito tra le parti e prendendo w=xy0z vediamo che falsifica sempre l’idea di \|xy\| \<= z, con w=1h0h-m non avendo più l’equa suddivisione descritta.

*Quindi il linguaggio non è regolare.*

4) Supponiamo per assurdo il linguaggio sia regolare e come al solito, considerando una parola w, tale che w \>= h, con la solita h come pumping length tipo w: 0h 10h

Avendo poi w=xyz descritto come: x=0n y=0m con n+m \<= h

Avendo poi z che è come sempre la parte rimanente (0h-m110h) si nota che non è equamente suddiviso, sempre per il magico \|xy\| \<= h, avendo come al solito un assurdo.

*Quindi il linguaggio non è regolare.*

5) Supponiamo per assurdo il linguaggio sia regolare e come al solito, considerando una parola w, tale che w \>= h, con la solita h come pumping length tipo w: ahbh

Avendo poi w=xyz descritto come:

x=0n y=0m, pompata con w=xy0z avremo che il linguaggio non è regolare, perché avremo un numero maggiore di 0 rispetto agli 1 e ciò contrasta come sempre \|xy\| \<= z, generando l’assurdo.

*Quindi il linguaggio non è regolare.*

![Image on page 183, not described yet](images/365b4959d083.webp)

Evitando di scriverlo ogni volta:

Assumendo una pumping length p \> 0, vogliamo una stringa \|w\| appartenente al linguaggio con condizioni:

![Image on page 183, not described yet](images/15b0552a6d7e.webp)

Anche xy0z deve appartenere al linguaggio, infatti: ak-jbkak^2 usando k perché j=0 considera che si usi per forza l’altro esponente. Come sempre si viola la proprietà di xy\<=z pertanto il linguaggio non è regolare.

![Image on page 183, not described yet](images/09f18de74f4b.webp)

Notando la parola diventerebbe facilmente an+3b2+m

In pratica si vede che, già così, potrebbe diventare facilmente espressione del tipo b2a\*b\*a3

Se invece prendessimo un esempio di applicazione concreto, considerabile induttivamente vero, con m=2, n=3: b4a6 si vede già che il numero di lettere di una parte può essere sbilanciato rispetto all’altra.

Il linguaggio è quindi regolare.

![Image on page 183, not described yet](images/5a0527d465b3.webp)

Supposte le solite condizioni, possiamo pensare ad una suddivisione della parola del tipo:

Ponendo n=k (invece considero p come pumping length): a=n^3 y=ay z=ak-p

Di solito, piccola nota, in questi casi si ragiona che y ha il suo esponente e z rappresenta sempre la sottrazione di k per lo stesso esponente di y.

Quindi avremmo: an^3+y(k-1)

Si vede quindi anche qui che il numero di esponenti possibili può oltrepassare k ed il linguaggio non è regolare.

![Image on page 183, not described yet](images/89f04206e2c3.webp)

La lunghezza minima è 3 per rispettare le condizioni del PL ed eventualmente pompare.

Infatti, potremmo avere vari scenari, avendo la stringa che inizia o con 0 o con 1 e si sceglieranno almeno due caratteri ripetuti (es. 11\*0, 00\*1, 01\*1, ecc.).

Date queste ipotesi, dunque, la stringa è pompabile e sbilanciabile solo partendo da 3 caratteri in poi.

![Image on page 183, not described yet](images/f4d95dbd5cd1.webp)

La lunghezza minima qui è 3, in quanto potremmo avere come stringa 11 che non è sbilanciabile e rimane sempre regolare. Invece se avessimo almeno 3 caratteri, è possibile cominciare a pompare ed eventualmente ottenere un linguaggio non regolare, sbilanciando le stringhe.

![Image on page 184, not described yet](images/919cdfa70d67.webp)

Dati i due precedenti (appena fatti) linguaggi regolari R1 ed R2, l’unione formata dai due linguaggi dovrà rispettare le condizioni di PL.

Similmente a prima, l’unione sarà formata dal numero massimo di stringhe di R1 ed R2 e, come tale, può considerare il caso in cui uno dei due linguaggi potrebbe essere nullo (quindi si eseguirebbe il pumping su uno dei due, avendo come lunghezza minima 3). Ciò sarebbe considerabile sufficiente in termini di risultato.

Più formalmente, avremmo ad esempio length(L1) \> length(LU), avendo un k \| per ogni parola pompata, sarà maggiore della lunghezza dell’altro.

Dunque la lunghezza minima è 3.

*Dal file “04-gioco2.pdf”*

![Image on page 184, not described yet](images/75e8e5011f05.webp)

![Image on page 184, not described yet](images/e1df1c646e07.webp)

![Image on page 184, not described yet](images/e7c4222b850d.webp)

![Image on page 184, not described yet](images/5ed6eb1db0d6.webp)

Ripetendo lo stesso discorso di prima, valenti le tre condizioni, supponiamo l’espressione lo sia e consideriamo come parola: w=02n13m (diventa 2n per proprietà alle potenze, somma di n+n)

Prendendo come prima un qualsiasi split w=xyz, y ≠ε, \|xy\|\<=k

Mettendo per esempio i = 3 nella formula xyiz avremo che il numero di 0 sarà sempre maggiore di quello di 1 e non è regolare.

*Morale della favola: non è regolare*

![Image on page 185, not described yet](images/906196386ebd.webp)

Supponiamo per assurdo sia regolare e diciamo che, data h la lunghezza del P.L. consideriamo la parola: w = 0n+p1m

Prendendo come al solito un qualsiasi split w=xyz , y ≠ε, \|xy\|\<=k

Mettendo per esempio i = 3 nella formula xyiz

Con un qualsiasi i, vedendo che nella xyz ci sarebbe di sicuro una possibile intersezione, il numero di 0 sarà sempre maggiore di quello degli 1.

*Morale della favola: non è regolare*

![Image on page 185, not described yet](images/76e4d275ea0e.webp)

Supponiamo per assurdo sia regolare e diciamo che, data h la lunghezza del P.L. consideriamo la parola: w = a2nbn

Prendendo come al solito un qualsiasi split w=xyz , y ≠ε, \|xy\|\<=k

Si può osservare che non si rispetta la condizione 3 (\|xy\|\<=k) in quanto il numero di a, dati gli esponenti di prima, con un qualsiasi i dentro xyiz sarebbe maggiore del numero di “b”

*Morale della favola: non è regolare*

***Tutorato 3***

1) Linguaggio regolare: w = w1… wn wn = wn….w1

```
A, AR ={wr|w ∈ A}
```

(0+1)\*01\|10(0+1)\*

Di conseguenza esiste almeno un DFA che lo rappresenta tutto.

Possiamo quindi invertire la rappresentazione, scambiando stato iniziale con stato finale:

![Image on page 186, not described yet](images/4dd04b2318a5.webp)

So però che posso convertire un DFA ad un NFA:

![Image on page 186, not described yet](images/a85015917b92.webp)

Il corrispondente NFA è:

![Image on page 186, not described yet](images/8798ffde27f1.webp)

Possono esistere quindi NFA con più stati accettanti come ultimo stato.

![Image on page 186, not described yet](images/7747c4a54430.webp)

Qui si parte dall’NFA; parto modificando la funzione di transizione e aggiungendo stati.

Il linguaggio è regolare perché lo trasformo in automa e poi aggiungo nuovi stati con transizioni:

![Image on page 186, not described yet](images/f3e22be3f0cd.webp)

Se il linguaggio è regolare, vale il PL.

Se invece vale il PL, non si può dire che il linguaggio regolare.

Esempio: Unione Europea ed euro. Non tutti i paesi hanno l’euro.

Posso però dire che:

A è un LR, quindi esiste un p tale che per ogni w in A, w\>=P.

W= xyz y \> 0 xy \<= p ∀ c \>= 0 xyiz ∈ A

Si dimostra poi che non è regolare

L’ipotesi: B è regolare ∀ i \>= 0 xyiz ∈ A

Basta questa per pompare e dimostrare non appartiene ad un linguaggio.

Due tipologie di esercizio:

16) togliere un “pezzo” e dimostrare l’esercizio

17) trovare particolare operatori matematici che dimostrino, perché può non valere per tutti i casi

![Image on page 187, not described yet](images/07bffe08dc5c.webp)

1) Considerando il linguaggio A come regolare, in quanto composto da una serie di stringhe del tipo w = w1, w2, …wn.

Scegliendo nell’ipotesi del PL, una pumping length generica *h* avremo: w=wk

È intuitivo capire che qualsiasi combinazione di caratteri andiamo ad utilizzare data una qualsiasi suddivisione scelta di xyz, rispetta le solite condizioni (y ≠ε, \|xy\| \<=k) ed il linguaggio rimane sempre regolare, per tutti gli esponenti “i” scelti per pompare la parola nella suddivisione xyiz.

Stiamo parlando quindi di un esempio del tipo: a….a a…a a…a x y z

L’inversa non fa altro che applicare lo stesso principio alla rovescia, avendo infatti: w = wn, wn-1, …w1.

Quindi data sempre una parola w=wk e una suddivisione a….a a…a a…a x y z

Non cambia assolutamente niente, entrambi i linguaggi sono considerabili regolari.

2) Assumiamo che L sia regolare e usiamo le solite y ≠ε, \|xy\| \<=k

Come si vede A è regolare, in quanto formato da w.

Considerando proprio come parola una generica w=xyz, consideriamo ad esempio x=ε, y=xi, z=ε e si vede subito che qualsiasi pumping è regolare.

A queste condizioni, avremo che A/b è regolare, dato che anche b è formato letteralmente da parole del tipo w=bxi. Si vede infatti che pompando i a piacere, rimane sempre verificata la proprietà \|xy\| \<= z, con una sola b e x pompato, z sarà sempre formato da un numero da un esponente “n-i”, rispettando la regolarità.

Quindi entrambi sono regolari.

![Image on page 188, not described yet](images/59adc976bc46.webp)

1)

1) Lo scopo: dimostrare che non è regolare

A è regolare → ∃ k costante di pumping

2) Scelta parola w, \|w\| \>= k n = k w = 0n 1m 0k

La parola deve essere almeno k, per regola, ma può essere anche oltre.

3) Suddivisione in xyz w = xyz = 0……0\|1n0k xy z \|y\| \> 0 0b0z, a \> 0

4) Scelta di i xyiz ∃A ∀i

Caso di esempio: i=0 xz=0b1m0k 000 1111000 xy z

Quindi posso scegliere in xy, la y, dato che so che blocco è, ad esempio quello evidenziato.

OCCHIO: Non scrivere xyz, cioè xyiz all’esame 2)

1) Per assurdo, esiste l

2) scelta w w=0k1k0k

3) scelte xyz w = 0…. 0 1k0k xy z \|y\| = p, p \> 0 \|x\| = k - p w=0k-p1h0k xyiz i=0 0k-p1h0k 3)

Ragioniamo con il complementare (indicato da me per praticità ~A)

Quindi

L(~A) -\> L(A)

L(A) reg -\> L(~A) reg

Non è regolare quindi, dato che il complemento è anch’esso non regolare 4)

Per assurdo ammettiamo che esista L.

Scegliamo w, \|w\| \>= k, q=k, \|xy\|\< k, z=0k-p w = 0k-p0k xyiz i=0, 02k-p

Di fatto come al solito \|xy\| non è \<= k e quindi non è regolare

5) 0n0m0m+n

Per assurdo ammettiamo che esista L.

Scegliamo w, \|w\| \>= k, n=k w=0k0m0m+k xyiz i=2, 0k02m0m+k x=0k y=02m z=0m+k

Basterà intuitivamente dare un qualsiasi valore ad i diverso da 1, quindi 0 o maggiore di 1 come banalmente 2 per dimostrare che la stringa pompata non è regolare.

6) 0n02^n

Per assurdo ammettiamo che esista L.

Scegliamo w, \|w\| \>= k, n=k w=0k02^k

Un esempio banale; con i=0 si dimostra che il linguaggio non è regolare.

Infatti, assumendo: xy=0k z=02^k avremo w=102^k che chiaramente non rispetta xy \<= k

![Image on page 189, not described yet](images/7ad090e3f985.webp)

Quindi noi, scegliendo un opportuno valore di y, scegliamo uno “i” che permette di rispettare il PL.

![Formula, read automatically: 1) ∃ K](images/ea3163933b19.webp)

00011\|1 0001\|1

Necessariamente per condizione devo avere almeno: 0001

Devo quindi prendere y e poterla pompare, per realizzare le condizioni del PL

2) ∃ K

Tale che partendo idealmente da k=2 avremo 01

Dunque, già la stringa risulta pompabile

3) ∃ K

La lunghezza di k deve essere 5, in quanto con 4 assumeremmo che 1011 sia pompabile, quando essendo l’unica parola del linguaggio così non è

4) ∃ K

La lunghezza di k deve essere 5 anche qui, per poter avere almeno tutti caratteri diversi e sbilanciati da poter pompare

5) 0\[01\] 00101 non fanno parte della richiesta, in quanto violo tutta la condizione

Intuitivamente basta avere una lunghezza 2, a seguito di questa condizione risulta certamente pompabile.

Vediamo alcuni casi di esempio della minimum pumping length come:

18) il linguaggio vuoto

Dovrà essere 1 in quanto il numero di stringhe deve essere sempre maggiore di 0.

19) (01)\*

Qua parliamo di 2, quindi partendo da 01.

20) 10(11\*0)\*0

Si direbbe 4, in quanto con meno cifre potenzialmente sarebbe sempre regolare il linguaggio, dato che nelle combinazioni dei numeri si potrebbe avere un eventuale ripetizione dei numeri che manterrebbero quindi bilanciata la parola.

21) 001 U 0\*1\*

La lunghezza minima può essere 1, considerando di avere la stringa vuota da una parte e 0 oppure 1 dall’altra.

L={anbn+1\]

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y diverso da 0, xy \<= p e xyiz ∈ L

Se poniamo come lunghezza di pumping h, poniamo poi h=n e avremo: apap+1

Quindi la lunghezza 2p+1 \>= p ed il linguaggio non è regolare.

L={anbl \| n \<= l)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y diverso da 0, xy \<= p e xyiz ∈ L

Se avessimo quindi per ipotesi n=p w=apbl, con p\<=l

Sapendo che p può essere anche uguale ad l, ciò riporta nelle condizioni di un noto linguaggio non regolare.

Potremmo infatti trovarci nella situazione 2p \>= p, dimostrando che in effetti non è regolare.

L={akw \| w ∈ {a, b}\*, \|w\| = k)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y diverso da 0 , xy \<= p e xyiz ∈ L sapendo che w=k e dando un generico k, come ad esempio 2: w=a22, riportandosi nella generica situazione: w=akk

Di fatto si vede che con qualsiasi k pompando non è regolare.

![Image on page 190, not described yet](images/85c6d1ba07f5.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y diverso da 0 , xy \<= p e xyiz ∈ L

Dando una rappresentazione della stringa come xy0z avremo: x = ε, y=1j z=z

In questo singolo caso avremmo proprio z come stringa e il linguaggio rimarrebbe regolare, essendo comunque \< k, ma contenendo infatti j=0 uni.

Se invece avessimo ad esempio w=xy2z in questo caso per esempio sarebbe w=1jzk-j in quanto consideriamo il caso in cui z sia composto da un esponente che considera le stringhe rimanenti. 190 Da qui si può già notare che in effetti pompando 1j, otterremmo un numero di 1 che andrebbe bene (z che ha al più n uni) ma allo stesso tempo otterremmo un possibile sbilanciamento della stringa e come sempre \|xy\| \<= k non è valida e il linguaggio non è regolare.

![Image on page 191, not described yet](images/6ec7c8c23817.webp)

a) Il linguaggio, immaginando di rispettare le solite condizioni di PL, può essere facilmente considerato non regolare. Questo perché si nota che possiamo pompare finché vogliamo il numero di 1, sbilanciando il resto della stringa. Mentre 0 e 2 rimangono sempre con un numero n-esimo di cifre, gli 1 vanno per conto proprio ed otterremmo una cifra diversa da quella di partenza.

Si ha anche il caso interessante per cui y può essere composto da più numeri (es. 0011).

A quel punto sempre, pompando come prima per una generica xyiz, si avrebbe una parola sbilanciata.

Dunque il linguaggio non è regolare. b) Vogliamo dimostrare che il linguaggio sia non regolare. Presupponendo infatti una generica ripartizione di stringhe tra a e b, si nota che noi possiamo scegliere nel pattern due stringhe che si ripetono tra le 3 w, dimostrando ad esempio una suddivisione del tipo xyiz in cui si ha: x=ajaib si potrebbero avere parole come aaaaaaaabbbbb oppure x=ajbia si potrebbero avere parole come aaaabbaabbbaabbb chiaramente combinazione sbilanciate.

Pertanto il linguaggio non è regolare.

![Image on page 191, not described yet](images/c1c4040e88db.webp)

c)

![Image on page 191, not described yet](images/8d5fd73163e1.webp)

22) Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Si nota subito che dando come stringa xy0z abbiamo subito 0k0k, tale da avere già una stringa regolare. Anche negli altri casi, pompando genericamente la stringa con un indice i, notiamo che il numero di zero rimane uguale e il linguaggio rimane regolare.

23) Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Diversamente da prima, potrebbe benissimo esserci il caso in cui: x=0k y=1u z=0k tale per cui rimane regolare

Tutta via può esserci il caso in cui si abbia una diversa suddivisione, tipo: x=0k1 y=u z=0k per cui la stringa può essere sbilanciata e il linguaggio non sarà regolare.

![Image on page 192, not described yet](images/c63c3f215359.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Consideriamo come parola w=(01)n(10)n

Sappiamo quindi che esisteranno due esponenti, k \> 0, j \> 0 tale che (01)k(10)j entrambi minori di k, con x=ε. Chiaro è, a queste condizioni, che per qualsiasi i tale da pompare y, avremo (01)k+i(10)n-j-k tale che il numero di occorrenze di 01 ed 10 si pareggia per ogni possibile pumping length.

Quindi il linguaggio è sempre regolare.

![Image on page 192, not described yet](images/f498982fd30c.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Scegliamo come possibile parola w=0k12k

Si può vedere quindi che i pumping su 1 portano il linguaggio ad essere sbilanciato, infatti già da qui avremmo un numero di esponenti 2p+1 \> p. Infatti seguendo la classica scia di dimostrazione, si noterebbe che una possibile stringa z avrebbe ad esempio 2p-(2n+1) che a seguito di pumping sarebbe chiaramente sbilanciata. Pertanto il linguaggio non è regolare.

![Image on page 192, not described yet](images/9be36f919b16.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Scegliamo come possibile parola w=0n10n

Il numero di 0 è chiaramente sbilanciato rispetto agli 1, avendo una lunghezza 2n \> p e si ragiona ugualmente a prima (z che ragiona per sottrazione di “p” dal resto degli esponenti).

A seguito di pumping si avrebbe chiaro sbilanciamento; pertanto il linguaggio non è regolare.

![Image on page 192, not described yet](images/fff997cf36d9.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L w=apbp. Eseguendo il pumping su uno dei due pezzi, ad esempio su ap per p=2 avremmo tipo: a2pbp che dimostra che abbiamo un numero diverso di a rispetto alle p nella parola e il linguaggio non può essere regolare.

![Image on page 192, not described yet](images/4bca632841e1.webp)

![Image on page 192, not described yet](images/99910f8bcc8b.webp)

![Image on page 193, not described yet](images/415cd0e7e331.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Assumiamo quindi di avere ai! per i \> 0

In queste condizioni, avremo una possibile suddivisione che considera una stringa ripetuta con potenza “k” \>= 1, quindi avremo ai!-k

In questo caso quindi p = i! – k.

Nel momento in cui abbiamo un pumping della stringa, tipo con k \> 2, risulta che i! – k \> (m – 1)! che dimostra la non regolarità.

![Image on page 193, not described yet](images/1669a02262e5.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Ipotizziamo una parola w=bkak+1 tale che sia nel linguaggio

Se immaginiamo un pumping qualsiasi, ad esempio per “i” avremo la situazione di avere una cosa del tipo w=bi+kak+1 che dovrebbe rimanere nel linguaggio.

In questo caso però non viene rispettata \|xy\| \<= k e infatti avremmo che ad esempio con b3+kak+1 non troveremmo posto nel pattern.

Infatti 3+k \> k per qualsiasi pumping eseguito e il numero di “b” sbilancia quello delle “a”.

![Image on page 193, not described yet](images/93f633403d48.webp)

Per assurdo come sempre assumiamo L sia regolare.

Quindi dovremmo avere sempre: y ≠ 0 , xy \<= p e xyiz ∈ L

Prendiamo quindi una parola bpa2k con p \> 0

Quindi se eseguiamo un generico pumping “i” su b potremmo avere ad esempio: bp+ia2k ad esempio quindi b3pa2k

Se sappiamo che bkap è nel linguaggio, anche bk+iap dovrebbe essere nel linguaggio, ma abbiamo anche che v=k quindi avremmo: bka2k con un numero doppio alla k di a rispetto a b.

Basta appunto eseguire il pumping ed il linguaggio è sbilanciato.

![Image on page 193, not described yet](images/a5647b7adca1.webp)

![Image on page 193, not described yet](images/1ce5276667ce.webp)

![Image on page 194, not described yet](images/fcab67b21099.webp)

![Image on page 194, not described yet](images/0b8ebf0f35ba.webp)

![Image on page 194, not described yet](images/8e2f59345850.webp)

Se un linguaggio non è context-free allora non è regolare e, per non essere regolare, bisogna applicare il solito pumping lemma. Si può subito notare come il numero di a sia almeno “2n” con il numero di b che è “m”. Tuttavia, la proprietà asserisce che m \>=n e dunque dovremmo avere, per le solite condizioni: y ≠ 0 , xy \<= p e xyiz ∈ L una parola w=a2kbm tale che sia w=a2kbp-m-2k. Sapendo che m \> 2k, necessariamente la parola contiene più a che b nella sottostringa “xy” e dunque il linguaggio non è regolare e dunque non potrà essere CF

### Esercizi Grammatiche context-free

*Dal file “05-esercizi.pdf”*

![Image on page 195, not described yet](images/0115f5273a02.webp)

In pratica si ragiona che, avendo “a” e “b” che si incrementano per lo stesso indice, avendo poi c, di fatto l’idea è di garantire l’alternanza tra “a” e “b”, poi unendo l’altro caso dell’oppure, dove si ha lo stesso discorso ma tra “b” e “c”.

*Per il caso i=j*

*Per il caso j=k*

S1 → aS2bS3\|ε

S1 → bS2cS3 \|ε

S2 → aS2b\|ε

S2 → cS2\|ε

S3 → bS3c\|ε

S3 → bS3c\|ε

![Image on page 195, not described yet](images/f88e75a692bf.webp)

Automa corrispondente:

Oppure:

![Image on page 195, not described yet](images/6c64d8864ba1.webp)

![Image on page 195, not described yet](images/614b80955a01.webp)

S1 → 1S1 \| S11 \| ε

S2 → 0S2 \| S20

S3 → 1S3 \| S31

S4 → 0S4 \| S40 \| ε

![Image on page 195, not described yet](images/5b255e6abb99.webp)

FACTOR → (EXPR) \| Ø \| ε \| 0 \| 1 (EXPR) → \<FACTOR\>

SUM → SUM + SUM \| PRODUCT

PRODUCT → PRODUCT \* PRODUCT \| STAR

STAR → FACTOR\* \| FACTOR

![Image on page 196, not described yet](images/29e61ad7f8ea.webp)

Si ragiona che si può ripetere “a” oppure “c”, conseguentemente cambia l’intermezzo:

S1 → aS1c\|S2

S2 → aS2b\|ε

![Image on page 196, not described yet](images/6c6adc08a96c.webp)

Simile ma diverso da prima, nel senso che ora è l’indice intermedio a cambiare. Si devono quindi considerare tutti i casi di shift e ripetizione tra le parti.

S1 → aS1bS2\|S1bS2c\|ε

S2 → aS2b\|ε

S3 → bS3c\|ε

![Image on page 196, not described yet](images/e969b6f5eaa7.webp)

La stringa contiene almeno tre 1 e ricorsivamente potrà avere 0/1/stringa vuota.

S1 → S11S11S11S1

S2 → 0S1\|1S1\| ε

![Image on page 196, not described yet](images/44056fef155d.webp)

S1 → 0S10 \| 1S11 \| ε

![Image on page 196, not described yet](images/94b1d0a29c81.webp)

S → ABC

A → aAb \| ε

B → bB \| b

C → bCc \| ε

![Image on page 196, not described yet](images/a9c497685ccd.webp)

S → ABC

A → 0\|1

B → 0B\|ε

C → 11C \| ε

![Image on page 196, not described yet](images/328b4f4802ee.webp)

Essendo dispari potrà avere il caso pari più almeno un simbolo diverso per essere dispari, essere già dispari oppure avere appunto 0 come simbolo di mezzo nella stessa stringa.

S1 → 0S10 \| 1S11 \| 0 \| 0S11 \| 1S10

![Image on page 196, not described yet](images/f46dd9c0f2a2.webp)

bSb – bbSbb – bbTbb – bbaTbb – bbaεbb (esempio di stringa generabile)

Quindi il linguaggio potrebbe essere b\*ab\*

![Image on page 197, not described yet](images/9357990bd3d9.webp)

AB = aR1\|bR1\|abR1\|cR2\|dR2\|cdR2

A\* = ε\|a\|b\|ab

```
{a,b}* = ε|a|b|ab
```

![Image on page 197, not described yet](images/338e10c5259d.webp)

S → 0A0 \| 1S1 \| ε

A → 0B0 \| 1A1

B → 1B1 \| 0S0 \| ε

![Image on page 197, not described yet](images/6c7c7f1dbe75.webp)

Definiamo la grammatica nel seguente modo:

S → SaSbSb \| SbSaSb \| SbSbSb

![Image on page 197, not described yet](images/7e535c09d29d.webp)

Induttivamente, consideriamo che la grammatica appena descritta porti ad una serie di derivazioni successivi del tipo S → aS → aaS → aaaSbS e così via. Nel caso facessi S → aSbS → aaSbSbaSbS partendo come una non leftmost derivation, si può vedere che il numero degli b è al più \<= al numero di a e, infatti, ogni pezzo/prefisso della derivazione attuata porta a questo tipo di derivazione.

![Image on page 197, not described yet](images/2f2f88a19da4.webp)

In questa grammatica considero che le stringhe siano del tipo → aabbc oppure abbcc

Quindi avremo un linguaggio del tipo:

S → AB \| BD

A → aAb \| ε

C → cC \| ε

B → aB \| ε

D → bDc \| ε

![Image on page 197, not described yet](images/5a89f6c13b09.webp)

S → aB \| bA \| ε

A → aS \| bAA

B → aBB \| bS oppure

S → TbT

T → aTb \| bTa \| TT \| ε

***Tutorato 4***

![Image on page 198, not described yet](images/a58a3eb62e9d.webp)

A → AB\|C

Le regole si applicano solo a variabili e quindi si ha la conclusione.

![Image on page 198, not described yet](images/5874c3c620d0.webp)

```
Ʃ={0,1}
```

w= 001 100 x xR

R → 0R0\|1R1\|1\|0\|ε

R → 0R0 → 01R10 → 0110

L’ordine delle variabili nell’automa, ma nelle grmamatiche è molto libero, richiamando senza neessariamente un ordine.

E.g. S → ABC

A → BA

C → d

B → x

![Image on page 198, not described yet](images/1833e9d3e9f4.webp)

First try (non va bene, dato che non rispettiamo i vincoli sulla lunghezza della stringa. w = (0+1)\*0(0+1)\* produrrebbe 1101 che non va bene w = sx 0 dx \|w\| = \|sx\| + 0 + \|dx\| -pari + pari = pari -dispari + dispari = pari -pari + dispari = dispari

S → P0P\|D0D

P → 00P\|01P\|10P\|11\|ε

D → 0\|1\|0P\|1P\|ε

![Image on page 198, not described yet](images/e94a2fe59835.webp)

L’idea è di produrre “ad alto livello” tutte le rappresentazioni di 0/1.

Cerchiamo di formare dei blocchi elementari, ricombinati insieme. w=100 x=(0+1)\*001(0+1)\* w\#(0+1)\*wR(0+1)

X → 0X\|1X\|ε

Un’idea può essere di avere una rappresentazione riflessa, in modo simmentrico:

X → 0X\|1X\|ε

T→0T0\|1T1\|ε

Se io decidessi di rappresentare le altre stringhe avrei richiamdno tutto:

T → 0T0\|1T1\|\#X

T → 0T0 → 01T10 → 01\#X10

Qui si interpretano le regole in modo non lineare, con la X chiamata 2 volte:

S → TX

T → 0T0\|1T1\|\#X

X → 0X\|1X\|ε

![Image on page 199, not described yet](images/89b24f524ebd.webp)

Ragionando che tutti i simboli devono essere diversi, stando ovviamente tra 0/1, abbiamo che ciascuno di questi alterna gli uni con gli in maniera regolare. Lo stato iniziale pone \# tra l’alternanza delle due stringhe, avendo poi A che decide di alternare A con 0 e 1 oppure può essere 1 semplicemente, garantendo alternanza con B che si comporta in maniera totalmente duale. Segue poi tutto il resto.

S → A\#B\|B\#A\|ε

A → TAT\|0

B → TBT\|1

T → 0\|1

![Image on page 199, not described yet](images/a8fd164eaf57.webp)

![Image on page 199, not described yet](images/2c71b3bcf8ce.webp)

Esempio di grammatica ambigua (posso disambiguare semplicemente cambiando l’ordine di derivazione, chiamando prima “c”):

A → BC A → BC → bC → bc

B → b A → BC → Bc → bc

C → c

Possibili esempi:

S → If-then → If-cond-then-S → If-cond-then-If-then-else→If-cond-then-IF-cond-S-else-S

S → If-then-else → If-cond-then-S-else-S → If-cond-then→ If-cond-then-If-cond-else-S

Non è una parola in quanto dovrebbe essere terminale per essere considerata tale.

L’idea sintattica sarebbe:

```
IF(cond A){
```

*if(cond B) statement else* *statement*

```
}
IF(cond A){
```

*if(cond B) statement A*

```
}
else statement B
```

Quindi avere un classico blocco if-then oppure avere due blocchi if-else con degli if appaiati (quindi innestati) al primo.

Per rimuovere l’ambiguità dobbiamo modificare le regole e quindi ne aggiungiamo due nuove:

*Open, Closed*

Open può essere con IF singolo, Closed non ha If oppure ogni If ha il suo else

L’idea è di avere degli “if” ambigui, che potrebbero collegarsi prima/dopo con altri if oppure con altri blocchi.

If If → else

If then S else S

If then If then else S (qui posso aggiungere altri if, dato che questo if sarebbe interno e dunque non più ambiguo)

S → Open \|Closed

Open → If-Cond-then-S\|If-Cond-Then-Closed\|else-Open (qui sarebbe ambiguo perché non si saprebbe come interpretarlo)

Closed → A\|If-Cond-Closed-else-Closed

Qui potrebbe rinascere l’ambiguità:

A → a:=1

S → Open→If-cond-then-S→If-cond-then-Closed (l’idea è che Closed in sé contribuisce alla chiusura di tutti i costrutti).

![Image on page 200, not described yet](images/522dbca4c1ca.webp)

Sappiamo che la regola è:

S → A

A → BC

A → B

S → ε

L’obiettivo è di convertire la seguente grammatica:

![Image on page 200, not described yet](images/28eff0fdde54.webp)

La variabile iniziale appare a dx e quindi introduciamo la variabile iniziale

*Passo 1: nuovo stato iniziale*

S→A

A→BAB\|B\|ε

B→00\|ε

*Passo 2: rimuovere ε*

Rimuovo A→ε

S→A\|ε

A→BAB\|B\|BB

B→00\|ε

Rimuovo B→ε

S→A\|ε

A→BAB\|B

B→00\|ε

BAB, AB, BA, A

S→A\|ε

A→BAB\|B\|BA\|A\|AB\|BB

B→00

Passo 3: elimino regole unitarie

Quindi si avrà da togliere A → A, S → A, A → B

Ovviamente posso togliere senza problemi A→A:

S→A\|ε

A→BAB\|B\|BA\|AB\|BB

B→00

Poi si toglie S → A

S→BAB\|B\|BA\|AB\|BB\|ε

A→BAB\|B\|BA\|AB\|BB

B→00

E infine si toglie A → B

S→BAB\|B\|BA\|AB\|BB\|ε

A→BAB\|00\|BA\|AB\|BB

B→00

Ora dobbiamo togliere le transizioni eccedenti che producono almeno 2 simboli non terminali.

Vediamo ad esempio S → BAB, A → BAB

Possiamo inserire ad esempio come regola Q → AB

S→BQ\|B\|BA\|Q\|BB\|ε

A→BQ\|00\|BA\|Q\|BB

B→00

Q →AB

Notiamo ora che BA risulterebbe terminale e lo sostuiamo con regola apposita R → BA

S→BQ\|B\|R\|Q\|BB\|ε

A→BQ\|00\|R\|Q\|BB

B→00

Q →AB

R → BA

Non essendo più rimaste cose terminali, togliamo la ε ed otterremmo:

S→BQ\|B\|R\|Q\|BB

A→BQ\|00\|R\|Q\|BB

B→00

Q →AB

R → BA

![Image on page 202, not described yet](images/63c7d3168afe.webp)

4.1)

Non occorre aggiungere un nuovo stato iniziale dato che non compare a dx.

Dobbiamo però rimuovere le ε-transizioni, nello specifico

- togliamo X → ε (tra bY ed ε occorrerebbe \| nella scrittura)

S→ab\|aXbX

X→aY\|bY

Y→X\|c

Ora dobbiamo rimuovere le regole unitarie, nello specifico:

Y → X Y→c nel primo caso sarà:

S→ab\|aXbX

X→aY\|bY

Y→ aY\|bY\|c

Per la regola terminale unitaria Y→c occorrerà aggiungere una nuova regola terminale (anche perché servono solo due variabili, notando che siano diverse per forma tipo BA/AB sono la stessa variabile in pratica, a destra), tipo:

S→ab\|aXbX

X→aY\|bY

Y→ aY\|bY\|C

C → c 4.2) Anche in questo caso non occorre introdurre un nuovo stato iniziale.

Occorre prima di tutto eliminare la ε***,*** quindi A → ε

S→Ab\|bA\|b\|AbA

A→Aa\|a

Occorre quindi rimuovere le due regole unitarie presenti S→b e A→a

Essendo entrambe regole terminali, dobbiamo introdurre due nuove regole.

Inoltre notiamo che in S compare due volte bA; si può direttamente sostituire con una nuova regola. S→Ab\|C\|D\|AC

A→AE\|E

C→bA

D→b

E→a

In questo modo abbiamo concluso la normalizzazione.

![Image on page 203, not described yet](images/ab97d7a51409.webp)

Sappiamo che il numero di 1 è doppio al numero di 0, inoltre nel secondo passaggio si ragiona che a parità di 0 avrò lo stesso numero di 1 per la disuguaglianza, oppure semplicemente non avere nessun numero. Quindi:

S→0S11\|A

A→0A1\|ε

![Image on page 203, not described yet](images/2aa18256029c.webp)

Esempio interessante, in cui si argomenta che il linguaggio accetta delle stringhe in cui non esistono delle “i” e “j” per poter dire che x presenta un numero di 0 e di 1 elevati alla i tutto elevato alla j.

Quindi un esempio di stringhe non accettabili è (rispettando l’ordine di ideazione):

- stringhe che iniziano con 0
- stringhe che finiscono con 1
- numero uguale di 0/1 nelle sequenze 0n1n oppure 1n0n

A queste condizioni proviamo a definire la grammatica step by step, partendo da A che accetta tutto: A → 1A0\|0A1\|ε

Ora definiamo il simbolo iniziale tale da violare i discorsi “iniziano con 0” oppure “finiscono con 1”:

S → A0\|1A

Dobbiamo quindi gradualmente aggiungere regole per fare in modo mi generi solo le negazioni di quello che mi serve, quindi:

B→ 0B1 \| 0C1 \|0D1

C→ 0C\|0

D→1D\|1 a questo punto mi interesso della terza condizione, generabile nel caso in cui abbia una regola tipo: E→0E1\|1E0\|ε volendo spezzettabile in una serie di parti, come

S → EBF

E → 0E\|0

F → F1\|1 oppure analogamente per il caso inverso

G → 1G0 \| 1H0 \| 1J0

H →1H\|1

J → 0J\|0

Riunendo tutto insieme, si vede quindi che A dovrà avere un numero contrapposto di produzioni in un senso e nell’altro e per violarle tutte useremo G e B (con G che già incorpora B in se stessa):

S → A0G1A

![Image on page 204, not described yet](images/ff8e186e3eb0.webp)

L’idea di grammatica è questa con la leftmost; dà sbagliato semplicemente perché manca una regola S → s, a quel punto sarebbe certamente giusta. Per come è formattato l’esercizio, darà sempre sbagliata, perché la sostituzione di E ha tutte e due le S maiuscole, ma l’esercizio richiede la “s” minuscola per passare, di cui non c’è nessuna regola.

![Image on page 204, not described yet](images/39595cd44e88.webp)

![Image on page 204, not described yet](images/52e7bee1ecfb.webp)

![Image on page 204, not described yet](images/facc9a3f597f.webp)

![Image on page 204, not described yet](images/bfaa3245cfff.webp)

![Image on page 204, not described yet](images/7cd78741b725.webp)

![Image on page 205, not described yet](images/47ffcd89dd7a.webp)

![Image on page 205, not described yet](images/b455642cde49.webp)

S → aSb \| B

B → b \| bbB *06b-esercizi – Grammatiche context-free*

![Image on page 205, not described yet](images/5000c9f55c23.webp)

![Image on page 205, not described yet](images/62e32990d5b5.webp)

![Image on page 205, not described yet](images/ff3659ee6412.webp)

1) S → X1X1X1X

X → 0X \| 1X \| ε

2) S ⇒ 0S0 \| 1S1\| 0S1 \| 1S0 \|ε

3) S → 0S0

S → 1S1

S → ε

S → 0

S → 1

4) S → TS\|0T\|0S

T → TT\|1T0\|0T1\|ε 5)

S→1A\|A0\|0S1

A→0A\|1A\|ϵ

![Image on page 206, not described yet](images/3454230e55cf.webp)

6)

### Esercizi Forme normali di Chomsky/PDA

*Dal file “06-formenormali.pdf”*

![Image on page 206, not described yet](images/c3c61c5966ec.webp)

Aggiungiamo la nuova variabile iniziale:

S0 → A

A → BAB\|B\|ε

B → 00\|ε

Rimuoviamo le ε-regole, quindi B → ε ed A → ε, partendo proprio da B → ε:

S0 → A

A → AB\|BA\|B\|BAB\|ε

B → 00 e poi A → ε (che più di tanto non ha effetto).

S0 → A

A → AB\|BA\|B\|BAB\|A

B → 00

Ora vogliamo togliere le regole unitarie, quindi A→B, A→A, S0→A, partendo da A→A che semplicemente:

S0 → A

A → BAB\|B\|AB\|BA

B → 00 poi vogliamo togliere A→B (sostituendo B con 00):

S0 → A

A → BAB\|00\|AB\|BA

B → 00 quindi togliamo S0→A (sostituendo BAB\|00\|AB\|BA ad A):

S0 → BAB\|00\|AB\|BA

A → BAB\|00\|AB\|BA

B → 00

Seguendo troviamo le produzioni che hanno più di 2 variabili a destra:

S0 → BAB A → BAB introducendo una variabile generica X che sostituisce ad esempio BA:

S0 → XB\|00\|AB\|BA

A → XB\|00\|AB\|BA

B → 00

X → BA

Notiamo inoltre 00 come simbolo terminale e gli andrà aggiunta una regola:

S0 → XB\|Y\|AB\|BA

A → XB\|Y\|AB\|BA

B → 00

X → BA

Y → 00

![Image on page 207, not described yet](images/0e05f6d38735.webp)

Assumendo che il linguaggio sia definito secondo la seguente grammatica:

S → u u → v \| uv dobbiamo ricondurci ad avere una cosa del tipo:

A → BC

A → a

A questo punto si nota che c’è una forma unitaria del tipo u → v, ma anche S → u. Una eventuale sostituzione del primo caso porterebbe a:

S → v \| uv u → v \| uv e dunque meglio tenersi:

S → u u → v \| uv

Meglio quindi introdurre una nuova regola, essendo “u” stato terminale, tale da sostituirlo:

S → X u → v \| uv

X → u

Tale linguaggio rientra nella forma normale definita da Chomsky.

A tale scopo si vede che la stringa è uniformemente ripartita tra u e v, nelle tre parti possibili.

Possiamo ipotizzare seguendo il PL una stringa del tipo w=upvp vedendo come è scritto il linguaggio. Si nota subito che avendo ad esempio: x=ε, y=uk, z=vj per qualche j, k \> 0 si avrà una presenza normale di 0 ed 1 ed equamente distribuita. Inoltre, per la stringa di uk sarà sempre previsto un numero di 0 che rientra nella condizione \|xy\| \<= k, quindi del tipo w=upvk-p, tale che qualsiasi pumping rientri nel linguaggio. Essendo regolare, il linguaggio è context-free.

![Image on page 208, not described yet](images/5c47f796c3df.webp)

![Image on page 208, not described yet](images/2fd8e8a7a559.webp)

![Image on page 208, not described yet](images/8c70390b7105.webp)

Sapendo che G è in forma normale di Chomsky, quindi nella forma

A→ BC

A → a

Prendiamo l’esempio di una grammatica di un es. fatto in questo file:

S’ → AX\|YB\|a\|AS\|SA

S → AX\|YB\|a\|AS\|SA

A → b\|AX\|YB\|a\|AS\|SA

B→ b

X → SA

Y → a

Consideriamo una stringa di lunghezza 1, possibilmente composta da una situazione del tipo

A → BC

Sono tutti simboli terminali e quindi, ciascuno è in forma normale di Chomsky, non avendo regole unitarie/transizioni vuote/più di tre transizioni per regola.

Induttivamente, nel caso di n \> 1, avremo una situazione in cui, per poter applicare Chomsky abbiamo bisogno di almeno 2 regole, una terminale e non terminale ed eventuali altre regole.

Quindi:

A → BC

B → b

C → b\|c\|d

Ogni singola derivazione, per Chomsky, richiede esattamente l’applicazione di una sostituzione in altra regola e ogni regola può essere composta fino ad un massimo di 2 regole.

Essendoci almeno una regola terminale, per ipotesi, il numero di stringhe necessarie a comporre tale situazione sarà 2n.

Data appunto la presenza di almeno una regola terminale, il numero di stringhe necessarie a mostrare tale situazione in una derivazione si compone di 2n−1 passi.

In una situazione reale come la grammatica ottenuta sopra, si nota che per ogni simbolo di partenza ne corrispondono almeno 2 derivati, con l’aggiunta della regola terminale.

Consideriamo quindi S’ → AB ed S → XY. Tale situazione comporta due regole non terminali ed un’altra possibilmente terminale. Dunque generalmente Chomsky richiede questo tipo di derivazione.

*Convertire nella forma normale di Chomsky la seguente grammatica:*

S → a\|aA\|B

A → aBB\|ε

B → Aa\|b

Il simbolo iniziale non appare a destra, possiamo quindi andare a togliere le ε-regole.

Esse sono A → ε

S → a\|aA\|B

A → aBB

B → a\|Aa\|b

Rimuoviamo la regole unitarie quindi S→ B

S → a\|aA\|Aa\|b

A → aBB

B → a\|Aa\|b

Notiamo regole terminali come B→Aa, S→Aa, ecc. Si nota che “a” è simbolo terminale, dunque va sostituito con una regola apposita nelle regole che lo compongono

S → a\|XA\|AX\|b

A → XBB

B → AX\|b\|a

X → a

Similmente ora avremo A → XBB, quindi basterà rimpiazzare XB con una regola, che chiamo Y:

S → a\|XA\|AX\|b

A → CB

B → AX\|b\|a

X → a

Y→XB

*Convertire nella forma normale di Chomsky la seguente grammatica:*

S → AbA

A → Aa\|ε

Eliminiamo la ε, quindi A → ε

S → AbA\|bA\|Ab\|b

A → Aa\|a

Ci sono regole unitarie, ma sono tutte terminali.

Notiamo però che Ab è terminale e va sostituito con una regola apposita.

S →XA\|bA\|Ab\|b

A → Aa\|a

X → Ab

Andiamo quindi a togliere b da bA e a da Aa con regole apposite:

S →XA\|YA\|AZ\|b

A → AY\|a

X → Ab

Y → a

Z → b

![Image on page 210, not described yet](images/b1c4ad598c54.webp)

a)

![Image on page 210, not described yet](images/4f37eccb2b7e.webp)

b)

![Image on page 210, not described yet](images/6dbf3935a230.webp)

![Image on page 210, not described yet](images/cd08d28f5522.webp)

![Image on page 210, not described yet](images/2c9d5bff6c7e.webp)

![Image on page 210, not described yet](images/5e15fe1d7e4b.webp)

![Image on page 210, not described yet](images/a950f9c10bd7.webp)

![Image on page 211, not described yet](images/4ba0db6f8897.webp)

![Image on page 211, not described yet](images/3f0043d3971e.webp)

![Image on page 211, not described yet](images/41bfdda9ccb6.webp)

![Image on page 211, not described yet](images/750ed25ddd4b.webp)

### Esercizi Pumping lemma per linguaggi context-free

![Image on page 212, not described yet](images/135822406689.webp)

1) Assumiamo che il linguaggio L sia context-free per assurdo.

Pertanto L dovrà avere una pumping length, che chiamiamo “p”

Le condizioni da rispettare sono:

24) uvixyiz vero per ogni i \>= 0

25) \|vy\| \> 0

26) \|vxy\| \<= p

Prendiamo poi una stringa w=apbp

La dividiamo in 5 parti tali da avere uvxyz

Prendiamo p=3 e avremo quindi: aaabbb

27) u = a

28) v = aa

29) x = b

30) y = b

31) z = b

Pompiamo con i=3 su uv2xy2z ottenendo aaaaabbbb

Si nota quindi che il numero di a è diverso da quello delle b.

Quindi il linguaggio non è CF.

2) Assumiamo che il linguaggio L sia context-free per assurdo.

Pertanto, L dovrà avere una pumping length, che chiamiamo “p”

Le condizioni da rispettare sono:

32) uvixyiz vero per ogni i \>= 0

33) \|vy\| \> 0

34) \|vxy\| \<= p

Prendiamo poi una stringa w=apbpcp

La dividiamo in 5 parti tali da avere uvxyz

Prendendo ad esempio p=5 avremo: aaaaabbbbbccccc -- --- ------ -- -- u v x y z

A queste condizioni applicando ad esempio uv2xy2z aaaaaaaabbbbbccccccc

Come si può vedere a seguito del pumping, il numero di a, b e c risulta essere sbilanciato. Dunque

Dunque, il linguaggio non è CF.

3) Assumiamo che il linguaggio L sia context-free per assurdo.

Pertanto, L dovrà avere una pumping length, che chiamiamo “p”

Le condizioni da rispettare sono:

1) uvixyiz vero per ogni i \>= 0

2) \|vy\| \> 0

3) \|vxy\| \<= p

Prendiamo poi una stringa w=aqbrcs

Assumendo per l’appunto tutti gli esponenti \>= 0, prendiamo una stringa w costituita come: aaabbbbccccc q=3; r=4; s=5

1) u = a

2) v = aa

3) x = bb

4) y = bb

5) z = ccccc

Pompiamo tipo con p=2, avendo quindi uv2xy2z e: aaaaabbbbbbccccc

Il numero di b non è \<= k e quindi il linguaggio non è CF.

4) Assumiamo che il linguaggio L sia context-free per assurdo.

Pertanto, L dovrà avere una pumping length, che chiamiamo “p”

Le condizioni da rispettare sono:

1) uvixyiz vero per ogni i \>= 0

2) \|vy\| \> 0

3) \|vxy\| \<= p

Prendiamo poi una stringa w=0p1k0p

Assumendo per l’appunto tutti gli esponenti \>= 0, prendiamo una stringa w costituita come: 0000011100000

```
q=5; r=3;
```

1) u = 00

2) v = 000

3) x = 1110

4) y = 00

5) z = 00

Prendiamo un pumping del tipo uv2xy2z avendo ad esempio: 000000001110000000

Si vede quindi che il numero di 0 non è pareggiato da entrambe le parti come invece dovrebbe essendo stringa palindroma, dunque il linguaggio non è CF.

5) Assumiamo che il linguaggio L sia context-free per assurdo.

Pertanto, L dovrà avere una pumping length, che chiamiamo “p”

Le condizioni da rispettare sono:

1) uvixyiz vero per ogni i \>= 0

2) \|vy\| \> 0

3) \|vxy\| \<= p

Prendiamo poi una stringa w=0p1k

Assumendo per l’appunto tutti gli esponenti \>= 0, prendiamo una stringa w costituita come: 0000111111

```
p=4; k=6;
```

4) u = 00

5) v = 00

6) x = 111

7) y = 11

8) z = 00

Come pumping prendiamo uv3xy3z, avendo quindi:

Come si vede il linguaggio ha un numero di 0 diverso dal numero di 1 e dunque il linguaggio non può essere CF.

![Image on page 214, not described yet](images/48debdc1aef9.webp)

L’operazione di intersezione è definita liberamente per i linguaggi regolari; significa quindi che se eseguiamo l’intersezione di due linguaggi context-free, in questo caso A e B, anch’essa deve essere CF. Considerando ad esempio due generiche parole del linguaggio w=apbqcp e w=aqbpcq

9) caso base, con p=q=0 sono: abc & abc, dunque l’intersezione è fattibile

10) caso induttivo, con generici esponenti p, q entrambi \> 0 possiamo avere: (es. p=2, q=3) a2b3c2 & a3b2c3 avremo che l’intersezione genererà numero diverso di a, di b, e di c.

Quindi ad esempio potremmo avere stringhe del tipo: a2b5c3 , a5b3c3, ecc.

Eseguendo l’intersezione si nota che otterremmo stringhe diverse e, se volessimo dimostrarlo con il PL per linguaggi CF, otterremmo sempre stringhe sbilanciate. Dunque, l’operazione di intersezione non può essere chiusa per il linguaggi CF.

![Image on page 214, not described yet](images/0c612197ab09.webp)

Per dimostrare che i linguaggi *sono* context-free dobbiamo necessariamente fare delle derivazioni.

Se dovessimo dimostrare che *non* sono context-free allora dovremmo usare il PL per CFL. a) S → 1X1X1X1X

X → 0X\|1X\|ε b) S → 0A\|1A

A → 0S\|1S\|ε c) S → 0A\|1B

A → 0\|ε

B → 1\|ε d) S → 0S0\|1S1\|0\|0S1\|1S0 e) S → 0\|1\|1S1\|0S0\|ε f) S → T0T

T → 1T0\|0T1\|0T0\|ε g) S → 1A\|0A

A → A0\| h) S → A

A → \#B\|0A0\|1A1

B → 0B\|1B\|ε i) S → A\#B\|B\#A\|ε

A → TAT\|0

B → TBT\|1

T → 0\|1 j) S → AB\|BA

A → 0\|0A0\|0A1\|1A0\|1A1

B → 1\|0B0\|0B1\|1B0\|1B1 k) S → S1\|S2

S1 → aA

A → bAb\|aA\|ε

S2 → Bb!aBb

B → Bb\|aaBb\|aBb\|ε

![Image on page 215, not described yet](images/c967abf9aff9.webp)

Se A e B sono linguaggi regolari, allora sono descrivibili mediante le medesime operazioni dei linguaggi regolari e successivamente almeno da un automa DFA/NFA.

Sia M=(Q, Ʃ ,δ, qo, F) un DFA che riconosce A.

M’=(Q’, Ʃ , δ’, qo, F’)

Descriviamo quindi A, composto evidentemente da stringhe “x”, poi B, composto da stringhe di tipo “y” Significa quindi che per questi dettagliamo: (rA, L) → (sA,M) se δL(rA, x)=sA (rB, L) → (sB,M) se δL(rB, y)=sA

Similmente è definita (rA, L, M) → (sb,M, L) se δL(rA, x)=δL(rB, y).

A queste condizioni notiamo che il linguaggio context-free necessariamente richiede che gli stati finali corrispondano tra i due linguaggi.

### Articoliamo quindi come idea di stato finale F (δ0, x), F(δ1, y) = F(X . Y)

Necessariamente l’idea è che, nel caso non esista uno dei due stati, lo stato finale deve essere:

### F(X . Y) = F (δ0, x)

oppure

### F(X . Y) = F(δ1, y)

per la caratterizzazione di termini di cui sopra. Dunque, il linguaggio è CF.

***Tutorato 5***

```
A = {0R | r = 2k, k in N}
```

PL

Per ogni w → w = xyz , \|y\| \> 0, \|xy\| \<= k

Per ogni i \>= 0, xyiz per ogni L

Quindi per ognuno esiste un i tale che xyiz non appartiene ad L.

```
Esempio: {0n1n, n > 0}
```

0k1k ,

Obiettivo: Esiste i \> 0. i ≠ 0, y = 0a a \> 0 i=0 0k-z1k non appartiene ad L -k -w=02^k n=2k 2k \> k -y=0p p\<k 210 \> 10 -x=ε -z = tutto il resto i=0 xyiz = 0(2^k – P)

Devo dimostrare che il valore non è una potenza di 2.

- 26 – 32 = 64 \| \| 2K p
- 26 - 17

L’idea è di parametrizzare tutta la dimostrazione basata sul singolo valore, tale che sia funzionale al valore di k ignoto, in maniera tale che la parola pompata non appartenga al linguaggio sfruttando il fatto sia un generico “k”. 22, 23, 24….2K, 2K+1

- 24, 25, 24+1 = 24 \* 2 = 24 + 24 16 32 = 16 + 16 2K+1 = 2K + 2K

Diciamo quindi che al passo k-esimo ci sia almeno un 2k come distanza, in seguito soprattutto al pumping. Usando un “i” positivo, produco una parola di lunghezza 2K + x, tale che x \< 2K y=0P x=ε z=0(2^K – p)

Questo porta a dire che w = 0P02^k-P i=2 xy2k = (0P)2 0(2^K-p) = 02p02^K-p = 02^K – p

Dunque diciamo che p \< k, in quanto per il PL deve essere \|xy\| \<= k e quindi p \< 2.

Usciamo dal linguaggio in quanto non otteniamo esattamente l’esponente 2K e quindi come al solito si ha la stringa sbilanciata.

La dimostrazione è a prova di “k”, sappiamo solo che esiste ma non facciamo nulla con quel valore. Non si può dire quindi una roba del genere:

![Image on page 216, not described yet](images/9f209cd0ad49.webp)

Cioè che vale sempre (ad esempio il numero primo, tale che non tutti gli esponenti risolvono il discorso del PL e si richiede un ragionamento tramite dimostrazione).

L={0m1n \| n/m è un numero intero} (ragionando sul fatto che il numero possa non essere intero)

Importante che quando si applica il PL non si applichi automaticamente.

- A, B shuffle perfetto

```
{w | w = a1b\ …..akbk con a1, ….. ak ∈ A, b1, ….. bk ∈ B ai, bi  ∈ ∑}
```

A,B sono regolari → Shuffle è regolare a=\|1\|0\|1\| b=\|0\|0\|1\| w=\|10\|00\|11 ∑\* = (0+1)\* indica tutte le stringhe (compresa la vuota) ottenibili da linguaggio

Sappiamo quindi che esistono due automi del tipo:

```
DA = {QA, ∑, δA, qA, FA}
DB = {QB, ∑, δB, qB, FB}
```

Vogliamo produrre quindi:

```
DS = {QS, ∑, δS, qS, FS}
```

L’automa quindi sa l’ordine e che gli elementi sono invertiti, conseguentemente si va comunque almeno ad uno stato accettante.

L’idea informale è di costruire un automa che prende la posizione generica, richiama la procedura e poi non vedendo il funzionamento interno, richiamo i simboli avendo una dimostrazione generica:

![Image on page 217, not described yet](images/6770bba7b04e.webp)

Dim. formale

```
DS = {QS, ∑, δS, qS, FS}
```

Generica δ(qX, a) → q

Ad esempio metto come input il simbolo “a”: δ( (x,y,A), a) → (δA(X,a),y, B)

L’idea quindi è che gli input si alternano e mi resta da aggiornare lo stato in cui si trova A, usando le sue funzioni di transizione. x stato corrente DA y stato corrente DB

A flag δ((x, y, B), b) → (x, δB(y,b), A) δ(q,x) → q

L’idea è che la tupla rappresenti gli stati dell’automa, ottenendo gli stati nuovamente e riorganizzandoli, costruendo automaticamente la funzione di transizione di δS.

Quindi l’idea è di avere un aggiornamento degli stati tali da avere le transizioni ricombinate, rimanendo con gli input uguali

- QS

```
QA x QB x {A, B}
```

Usiamo quindi “x” come prodotto cartesiano, tipo avendo

```
{a,b} x {c,d}   eseguo il prodotto tra insiemi (prodotto cartesiano)
={(a,c), (a,d), (a,c), (b,d), (b,c)}
{qx, qy} x {qZ} x {A, B}
{(qX, qZ), (qY, qZ)} x {A, B}
```

(qX, qZ, A)…..

La risposta è: creare gli stati come prodotto (producendo tutto “brutalmente” con tutte le possibili combinazioni).

Stato iniziale qS qS = (qA,qB,A) δ\[(qA,qB,A), a1\] → (δ(qA, q1))

FA x FB x bK δ((qX, qy, B), bK)

```
L’={w | dehash(w), w ∈ L}
```

L regolare → L’ regolare

![Image on page 218, not described yet](images/4b85b6ea478b.webp)

L linguaggio regolare su ∑

```
L’ = {y | xy ∈ L per x ∈ ∑*}
```

w=1011, w ∈ L ε (Q, δ, q, F, ∑)

![Image on page 219, not described yet](images/23af1ee6d97d.webp)

Partiamo con la considerazione del fatto che gli automi condividono lo stesso alfabeto ∑.

Diamo quindi due linguaggi regolari A e B formati come:

![Image on page 219, not described yet](images/3d6e3e76f1fd.webp)

Consideriamo la funzione di transizione formata dai simboli: δ((q0, ,\#0\#),1) = δ(δ(q0, ,0),1) δ((q0, ,\#1\#),1) = δ(δ(q0, ,1),1) δ((q0, ,\#1\#),0) = δ(δ(q0, ,0),1) δ((q0, ,\#1\#),0) = δ(δ(q0, ,1),0)

Consideriamo quindi che tutti i simboli di partenza vadano allo stato successivo perdendo le stringhe hash. Per completare l’automa definiamo l’insieme degli stati finali, che sarà dato dal prodotto di tutti gli stati raggiunti senza le stringhe hash

```
QS = QA x QB x {(A, B)/#}
```

definendo quindi la mancanza dello hash.

Lo stato iniziale sarò sempre definito da q=(qA, qB, A) e lo stato accettante è dato dai simboli F = FA x FB x {A\], dunque l’input era quello precedemente letto da B.

![Image on page 219, not described yet](images/2dc29638690b.webp)

Sia G la grammatica che genera L.

Assumiamo che G sia in forma normale di Chomsky.

Avremo quindi regole del tipo:

A → BC

D → d

Siccome c’è una concatenazione, un pezzo della parola sarà generato da “b” e un altro da “C” w1w2 ………… \| ………… wn b \| c \|\_\_\_\|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_

A’ suffissi delle parole generate da A

A’ → A\|B’C\|C\|C’\|ε

Quindi quello che viene adesso è la variabile iniziale

D’ → d\|ε

S’ è la variabile iniziale sse S è variabile iniziale di G

![Image on page 220, not described yet](images/3f91949f10fe.webp)

![Image on page 220, not described yet](images/39ff16fd1747.webp)

![Image on page 220, not described yet](images/0e64d7659cc2.webp)

Partiamo con la considerazione del fatto che gli automi condividono lo stesso alfabeto ∑-

Diamo quindi due linguaggi regolari A e B formati come:

![Image on page 220, not described yet](images/4bcdcdbdadcd.webp)

Consideriamo la funzione di transizione formata dai simboli: δ((x, y, A), a) = (δA(xy), B)) se x=y δ((x, y, A), a) = (δA(x), B)) V (δA(y), B)) se x≠y

Essendo AND logico bit a bit dei due linguaggi precedenti, con la notazione usata ragioniamo sul fatto che dal simbolo iniziale andremo al successivo B avendo l’effettivo AND logico dei bit presentati. Segue l’insieme degli stati definito come:

```
QS = QA x QB x {(A, B)}
```

Essendo prodotto cartesiano in particolare, sappiamo già da questo che gli effettivi stati ottenibili, per proprietà commutativa, saranno i bit definibili come prodotto l’uno dell’altro.

Lo stato iniziale sarò sempre definito da q=(qA, qB, A) e lo stato accettante è composto da FAB=FA X FB

![Image on page 220, not described yet](images/dc052f7891c8.webp)

Partiamo con la considerazione del fatto che gli automi condividono lo stesso alfabeto ∑-

Diamo quindi due linguaggi regolari A e B formati come:

![Image on page 220, not described yet](images/4bcdcdbdadcd.webp)

Consideriamo la funzione di transizione formata dai simboli: δ((x, y, A), a) = (δA(xy), B)) se x≠y δ((x, x, A), a) = (δA(x), B)) oppure se x=y δ((y, y, A), a) = (δA(y), B))

Essendo uno XOR è operazione disgiuntiva come operazione e dunque avremo “1 se uguali, 0 se sono diversi”, almeno idealmente provando a rappresentarlo in maniera concreta.

```
QS = QA x QB x {(A, B)}
```

con tutte le combinazioni di A e B con stato iniziale q={qA, qB, A) e stato accettante definibile come F=FA x FB x {A}, definendo per continuità lo stato finale con i precedenti. ***Esercizi vari (appelli/compitini)***

*Primo compitino del 12 Aprile 2019*

![Image on page 221, not described yet](images/15e9ed24655b.webp)

![Image on page 221, not described yet](images/8b5767112ec7.webp)

![Image on page 221, not described yet](images/672ff31a51b8.webp)

![Image on page 221, not described yet](images/3bc1260809d6.webp)

Si trova la ε-chiusura, che sarebbe q0,q2,q4.

Utile perché come si vede anche dall’automa, ogni stato che comprende singolarmente q1, q2, q4 dovrà per forza comprendere tutta la chiusura, quindi (q0,q2,q4).

![Image on page 221, not described yet](images/d8fc7b463cf6.webp)

*Completare lo schema con il Gioco del Pumping Lemma per far vincere il giocatore 2 (quindi si dimostra che* 221 *non è regolare).*

Giocatore 1: Sceglie 4 come valore di h

Giocatore 2: Sceglie la parola w = bbbb=bbbb

Giocatore 1: Suddivide la stringa xyz in: x=b, y=bb z=b=bbbb

Giocatore 2: Sceglie un i tale che xyiz, per esempio con i=3 ed avremo bbbbbbbb=bbbb

Vedendo che la stringa non è uguale da entrambe le parti *l’espressione non può essere considerata* *regolare.*

*Dai un’espressione regolare per il seguente automa:*

![Image on page 222, not described yet](images/a8bd975989af.webp)

Elimino direttamente q3, non porta a nessuno stato accettante.

![Image on page 222, not described yet](images/a5b0705073b4.webp)

Successivamente elimino q2, essendo stato non finale.

Si nota che q1 ha due stati uscenti e sarà unione di a con tutto il ciclo (bb\*a), unito con l’a esterno e tutto ripetuto.

Conseguentemente si ha: a(a+bb\*a)\* e unito con l’a fuori da tutto.

![Image on page 222, not described yet](images/b9a51e00ab87.webp)

ER finale: a(a+(bb\*a))\*

Dal file “esercizi-preparazione-esame”

![Image on page 222, not described yet](images/0a4b46284b7b.webp)

La classe dei linguaggi regolari è chiusa rispetto al linguaggio dello shuffle perfetto in quanto il linguaggio presentato è fondamentalmente un’elaborata concatenazione, operazione chiusa per sua stessa definizione. Ipotizzando infatti nel caso base un linguaggio formato da due stati iniziali (a1b1) notiamo subito che si può banalmente rappresentare per entrambi.

Induttivamente quindi si può definire per qualsiasi quantità compresa da 1 a k, in quanto sappiamo essere valida la proprietà di chiusura di Kleene, pertanto valida anche in caso di esponente k-esimo.

Alla luce di queste considerazioni, possiamo affermare il linguaggio sia regolare in quanto rappresentato da un automa a stati finiti. Infatti le operazioni sui singoli pezzi sono regolari. Su a1b1 e le singole parti, infatti, la presenza alternata di stati regolari contribuisce ad essere tutta concatenazione regolare.

Anche nel caso di una ipotetica applicazione del Pumping Lemma, si vede subito che in effetti qualsiasi esponente k non cambia quali siano le stringhe rappresentate, pur “pompando” la possibile parola. Dunque il linguaggio è chiaramente regolare.

![Image on page 223, not described yet](images/86d244b4d7ea.webp)

Ipotizzando il linguaggio sia regolare, valenti dunque le classiche condizioni: y≠ε, w=xyz, \|xy\|\<=z considerando ad esempio: x=ε y=(01)\* z=(10)\* l’unica possibile suddivisione che soddisfi la consegna è questa, conseguentemente si vede che il linguaggio rimane regolare, avendo contemporaneamente la concatenazione dei due linguaggi comn l’inserimento forzato delle due stringhe.

![Image on page 223, not described yet](images/f1907950f95a.webp)

(a) 3: si necessita di avere almeno tre caratteri per poter cominciare ad eseguire il pumping. Infatti parole come 00, 11 o similari non sono acettate. (b) 3: parole come 11 (cioè xy0z) non sono accettate per costruzione, prendendo ad esempio 101 come xyz si nota che devono esserci entrambi per poter cominciare a pompare. (c) 3: L’unione c’è ma non ci interessa, la proprietà vale comunque. Inoltre si nota che devo avere almeno due 1 ma l’idea è la stessa dell’esercizio precedente. (d) 1: l’insieme vuoto deve avere almeno una stringa con cui operare e quindi pompare all’infinito una parola. (e) 2: abbiamo bisogno di entrambi i caratteri per pompare. (f) 3: le parole devono essere divise e definite in 3 pezzi anche qui per formare una parola valida e pompare. (g) 4: in pratica la lunghezza deve essere 4 in quanto potrebbe esserci una suddivisione che non sbilancia la stringa avendo soli tre caratteri, avendo stringhe che pompate non sarebbero nel linguaggio. Sapendo che (11\*0)\* è l’espressione minima, avremo quantomeno bisogno di 0 oppure 1 per cominciare a pompare. (h) 4: si vede infatti che ipotizzando 3 come lunghezza minima, potremmo avere una stringa del tipo 111 che rimane sempre regolare. (i) 3: se sappiamo (penso io) che la stringa precedente non fa parte del linguaggio, significa considerando l’alfabeto precedente che necessitiamo di almeno tre caratteri per poter avere una stringa pompabile, considerando il caso complementare a quello descritto sopra. (j) 4: potremmo banalmente avere la stringa 000 che non sarebbe pompabile. (k) 2: anche qui, scegliendo 1 non sarebbe pompabile; con 2 almeno avremmo il possibile caso 01, regolarmente pompabile. (l) 3: lasciando stare il caso dell’unione, comunque si nota che la stringa 001 non può avere 2 come lunghezza minima pompabile. (m) 1: la stringa vuota deve necessitare di almeno un carattere qualsiasi. (n) 3: si considera infatti che la minima stringa effettivamente pompabile sia 001 (o) 5: di fatto 1011 potrebbe non essere accettata dal linguaggio come pompata, perché già integralmente parte del linguaggio stesso. (p) 2: considerando che la stringa vuota necessita di almeno un carattere e l’alfabeto la comprende di sicuro essendo star, potrebbe bastare per un generico alfabeto avere un solo altro carattere.

MPL (Minimum Pumping Length) Extra: aab U a\*b\* → 1: siccome la parte di sinistra può essere ugualmente generata dalla parte di destra, la lunghezza minima deve essere per forza 1.

*Prime parti dei due appelli 2021:*

![Image on page 224, not described yet](images/84d7dc7b018c.webp)

Essendo regolari entrambi i linguaggi, posso costruire un automa con l’unione chiusa del linguaggio che ha come stato iniziale qi, come insieme di stati tutte le coppie tutte le coppie di stati finali.

L’insieme delle transizioni:

![Image on page 224, not described yet](images/60f2debf82fa.webp)

Tanto ci basta per confermarne intuitivamente la regolarità.

![Image on page 224, not described yet](images/a8b44c7096ce.webp)

Consideriamo come sempre k la lunghezza del PL, considerando come sempre una parola tale che: y ≠ ε e \|xy\| ≤ k, una parola w=0k1k.

Consideriamo quindi due esponenti p, q entrambi maggiori di 0 per cui avremo: x=0p y=0q z conterrà sempre la parte rimanente della stringa, espressa come 0k-q-p1k

Pertanto elevando a xy0z avremo 0p0k-q-p1k avendo poi 0k-p1k, come sempre sbilanciata.

![Image on page 224, not described yet](images/12dc15773150.webp)

Come ormai sappiamo, un linguaggio L è context-free sse esiste una grammatica G che lo genera tale che 224 essa sia in forma normale di Chomsky.

Quindi l’idea della grammatica è:

A → BC (questi simboli non terminali)

A → b (simbolo terminale)

Nel caso di LR avremo:

A → CB (in maniera contrapposta)

A → b (simbolo terminale)

*Prime parti Appelli 1-2 del 2019*

![Image on page 225, not described yet](images/e28d55181eff.webp)

![Image on page 225, not described yet](images/8934c6bc837a.webp)

![Image on page 225, not described yet](images/a3760f6ed82c.webp)

Partiamo dalle ε-chiusure, per esempio considerando: q0,q1,q4 e q3,q6,q7

Poi scriviamo la tabella di transizione:

| q i | 0 | 1 |
| --- | --- | --- |
| -\>{q0, q1, q4} | {q0,q1,q2,q4,q5} | {q0,q1,q4} |
| {q0,q1,q2,q4,q5} | {q0,q1,q2,q3,q4,q5,q6,q7} | Ø |
| {q0,q1,q2,q3,q4,q5,q6,q7} | {q0,q1,q2,q3,q4,q5,q6,q7} | {q0,q1,q4,q7} |
| {q0,q1,q4,q7} | {q0,q1,q2,q4,q5,q7} | {q0,q1,q4,q7} |

da cui poi si ha:

![Image on page 226, not described yet](images/a8c84e9c323e.webp)

![Image on page 226, not described yet](images/f2eb9f41f1f4.webp)

Quando gioca il giocatore 2 significa che il linguaggio *non è regolare*.

Quindi:

11) giocatore 1 sceglie una pumping length h=3

12) giocatore 2 sceglie la parola w=0000111

13) giocatore 1 sceglie una suddivisione della parola x=00 y=00 z=111

14) giocatore 2 sceglie una potenza i tale che xyiz diventi non regolare.

Per esempio consideriamo y=2 avendo quindi 000000111 che non appartiene al linguaggio e dunque *non può essere regolare*.

![Image on page 226, not described yet](images/2a01c8c3ca4d.webp)

Dimostrare che questo vale significa partire da una parola w=03h1h, dove h è la pumping length, con le solite: y ≠ ε e \|xy\| ≤ k.

Per esempio quindi pompando sull’esponente avremo un numero di x e di y composto solo da 0, inoltre considerando anche y non vuota e sempre formata da zeri, qualsiasi pumping porta ad avere una cosa del tipo 03h+k dove k può essere un qualsiasi esponente pump che sbilancia la suddivisione. Dunque tanto basta per dire che non è regolare.

![Image on page 226, not described yet](images/e9958426230b.webp)

Prima di tutto come al solito devo trasformare tutti gli stati finali in stati non finali, successivamente aggiungere una ε-transizione al nuovo stato finale:

![Image on page 226, not described yet](images/45e2d474b054.webp)

Procediamo ad esempio eliminando q1, in cui si nota il percorso (1+01)\*0 e successivamente:

![Image on page 227, not described yet](images/7ce3ff8a60af.webp)

Si vede quindi che ha due possibili percorsi in uscita, concatenando il precedente percorso con ε da una parte mentre 0 dall’altra, avendo in forma compatta (1+01)\*(0+ε).

Questa infatti è l’espressione finale, estesa sarebbe come si vede anche da qui (1+01)\* + (1+01)\*0.

![Image on page 227, not described yet](images/e7d273c3635b.webp)

```
Partendo dalla precedente significa che comincio a considerare (1+01)* come prima combo;
```

successivamente potrò avere 00 e dunque eseguo la cosa opposta, quindi (0+10)\*. Avanzando ancora, potrò avere la stringa vuota ma potrei ancora avere una occorrenza di 0 oppure 1. Abbiamo considerato il caso in cui c’era 0 oppure 1; se non ci sta nessuno dei due, posso avere la stringa vuota e poi avere anche 1. Quindi posso avere in forma estesa (0+10)\*(1+ε) e analogamente (1+01)\*(0+ε), quindi (0+10)\*(1+ε) (1+01)\*(0+ε) e in forma più compatta, considerando che non c’è zero posso avere direttamente uno, la considerazione è avere: (1+01)\* (0+10)\*(1+ε).

![Image on page 227, not described yet](images/480ed9fdf1d5.webp)

Quindi:

15) giocatore 1 sceglie una pumping length h=5

16) giocatore 2 sceglie la parola w=0011100000 che ha lunghezza l \> k

17) giocatore 1 sceglie una suddivisione della parola x=001 y=110 z=0000 rispettando le solite condizioni

18) giocatore 2 sceglie una potenza i tale che xyiz diventi non regolare.

Per esempio consideriamo y=2 avendo quindi 0011101100000 che non appartiene al linguaggio e dunque non può essere regolare, avendo infatti un numero sbilanciato di 0 e di 1.

![Image on page 227, not described yet](images/a2630f19c77e.webp)

Supponiamo per assurdo la parola sia regolare.

Dando quindi una generica parola con una pumping length “h” e sapendo che y≠ε, w=xyz, \|xy\|\<=k prendiamo ad esempio w=0h1k0h+k appartenente al linguaggio (xyz sono qui 0,1,0 singolarmente presi). Notiamo già che per un generico k 1 permane e gli 1 possono potenzialmente sbilanciarsi.

Quando i=0 nella seconda stringa, si ha un uguale numero di 0 tra x e z e non sarebbe regolare.

Notiamo infatti che normalmente qui, la stringa sarebbe composta da un numero di 0 maggiore del numero presente di 1. Dunque concludiamo che non sia regolare.

*Terzo appello 2021 – Prima parte*

![Image on page 228, not described yet](images/90b810c5f5d7.webp)

Supponiamo per assurdo che L sia regolare, pertanto avremo la solita *k* come pumping length e consideriamo come parola w=0k1k+1.

Scegliendo poi come al solito y≠ε , \|xy\| \<= k e una suddivisione w=xyz, sappiamo che 0m ed 1n sono sicuramente regolari per qualche esponente k\>0 e p\>0. Dunque z conterrà la rimanente parte della stringa, circa 0k+1-q-p1k+1. Per i=0 come pumping, avremo 0k+1-p 1k+1. In tali condizioni la stringa si sbilancia ed il linguaggio non è più regolare.

*Conferma voto secondo appello 2021*

![Image on page 229, not described yet](images/7fe7902e046f.webp)

![Image on page 229, not described yet](images/57995de232a6.webp)

![Image on page 229, not described yet](images/b4349c52e6fe.webp)

Grammatica: 0\*0n oppure 0\*1n (lo rappresenterei come unione delle due)

S1 → 0S10\|ε

S2 → 0S21\|ε

*Quarto appello 2017/2018*

![Image on page 229, not described yet](images/1b4e57913791.webp)

Basta sapere le solite regole e la soluzione (tra le possibili) è:

![Image on page 229, not described yet](images/90f7ba8b1e18.webp)

![Image on page 229, not described yet](images/aa724b8d0b7b.webp)

Considerando la ε-chiusura come stato iniziale: q0, q1, q4, q8, q12 qi

```
→*{q0,q1,q4,q8,q12}
                                          {q2,q5,q9}
```

```
           {q2,q5,q9}
                                                      {q6}
                                                                         {q0,q1,q3,q4,q8,q10,q12}
                {q6}
   *{q0,q1,q3,q4,q8,q10,q12}  {q0,q1,q2,q4,q5,q8,q9,q11,q12}
     *{q0,q1,q4,q7,q8,q12}
                                                {q2,q5,q9}
*{q0,q1,q2,q4,q5,q8,q9,q11,q12}
                                             {q2,q5,q6,q9}
                                                                                             {q6}
          {q2,q5,q6,q9}
                                     {q0,q1,q3,q4,q7,q8,q10,q12}
                                                                                             {q6}
 *{q0,q1,q3,q4,q7,q8,q10,q12}  {q0,q1,q2,q4,q5,q8,q9,q11,q12}
```

![Image on page 230, not described yet](images/12b05ca34dc2.webp)

Come sempre si ha l’inclusione della closure nel caso degli stati q3,q7,q11 e con pazienza si ricava tutto.

![Image on page 230, not described yet](images/f0db5e9da5d6.webp)

Un esempio di grammatica accettante è:

S → iS\| iSeS \| e *(si salta il secondo punto perché è banale, è più una risposta logica)*

![Image on page 230, not described yet](images/b8759083819a.webp)

La grammatica è sicuramente ambigua in quanto sono possibili più derivazioni, ad esempio:

19) S → iS → iiS → iiS → iiSeS (per ogni due i basta mettere “e” e vengono chiusi, due if corrispondono a due else) oppure

20) S → iSeS → iiSeS (e anche qui si giunge alla stessa chiusura degli if)

Un esempio di grammatica non ambigua è:

S → iS \| iS’eS S’ → e \| iS’eS’

![Image on page 231, not described yet](images/87dcec670a88.webp)

![Image on page 231, not described yet](images/8293446e3a6a.webp)

![Image on page 231, not described yet](images/52e9314aef89.webp)

![Image on page 231, not described yet](images/b8a9eaadf874.webp)

Si vede anche dal disegno; l’automa è a tutti gli effetti deterministico.

*Terzo appello 2018*

![Image on page 231, not described yet](images/b884eec9ada0.webp)

![Image on page 231, not described yet](images/42433010bb4a.webp)

| q i | 0 | 1 |
| --- | --- | --- |
| →\*{q0,q1,q2,q5,q9} | q6 | q3 |
| q3 | q3 | {q1,q2,q4,q5,q8,q9} |
| q6 | {q1,q2,q5,q7,q8,q9} | q6 |
| \*{q1,q2,q4,q5,q8,q9} | q6 | q3 |
| \*{q1,q2,q5,q7,q8,q9} | q6 | q3 |

![Image on page 231, not described yet](images/022979395779.webp)

![Image on page 232, not described yet](images/e9e46f1cb0bb.webp)

La grammatica precedente può essere descritta da:

S → aSc \| B

B → bB \| ε

Come si vede, risulta essere regolarmente context-free.

![Image on page 232, not described yet](images/7f73e880b161.webp)

Supponiamo per assurdo che L sia regolare, pertanto avremo la solita *k* come pumping length e consideriamo come parola w=02n1m0.

Scegliendo poi come al solito y≠ε , \|xy\| \<= k e una suddivisione w=xyz.

Come si vede anche dalla stringa stessa, il numero di 0 di z è determinato da k – 2n – (n) se (n) \> 0 \|xy\| si può intendere tutto contenuto dentro 03n e quindi basta un pumping del tipo xy3z per avere, partendo da un generico p \> 0, 03n+p1m dove già si può notare lo sbilanciamento degli 0 rispetto al numero di 1. Pertanto il linguaggio non può essere regolare.

*Prima parte luglio 2019*

![Image on page 232, not described yet](images/2661acf7d165.webp)

Siccome si può notare che lo stato iniziale ha più transizioni entranti e ci sono anche due stati finali, si seguono le solite regole, nello specifico: stati finali diventano stati non finali con ε-transizione verso il nuovo stato finale.

![Image on page 233, not described yet](images/93d013adf534.webp)

A questo punto cominciamo ad esempio eliminando q2.

Pre: q0 Succ: q3 (1+01)\*0

Pre: q0 Succ: q4 (1+01)\*+ ε

![Image on page 233, not described yet](images/bf2898ed6ef4.webp)

Come poi si vede eliminando q3, stato non finale:

Pre: q0 (1+01)\*0

Per unione delle due combinazioni precedenti otteniamo come ER finale: (1 + 01)\* + (1 + 01)\* 0

![Image on page 233, not described yet](images/f0ee083fdc41.webp)

ER: (1+01)\*(0+ε)(0+10)\*(1+ε)

In pratica ragiono che rispetto prima l’inserimento di 11, poi stringa generica in mezzo, 00 e stringa generica in mezzo. Compattamente può essere scritta come: (1+01)\*(0+10)\*(1+ε)

![Image on page 233, not described yet](images/61d124f26a4e.webp)

| q i | 0 | 1 |
| --- | --- | --- |
| →{q0,q1,q4} | {q0,q1,q4,q5} | {q0,q1,q2,q4} |
| {q0,q1,q2,q4} | {q0,q1,q4,q5} | {q0,q1,q2,q3,q4,q6,q7} |
| {q0,q1,q4,q5} | {q0,q1,q4,q5,q6,q7} | {q0,q1,q2,q4} |
| \*{q0,q1,q2,q3,q4,q6,q7} | {q0,q1,q4,q5,q7} | {q0,q1,q2,q3,q4,q6,q7} |

```
*{q0,q1,q4,q5,q6,q7}
                                                                         {q0,q1,q2,q4,q7}
  *{q0,q1,q4,q5,q7}
                                    {q0,q1,q4,q5,q6,q7}
                                                                         {q0,q1,q2,q4,q7}
  *{q0,q1,q2,q4,q7}
                                      {q0,q1,q4,q5,q7}
                                                                     {q0,q1,q2,q3,q4,q6,q7}
```

![Image on page 234, not described yet](images/c81828496ceb.webp)

![Image on page 234, not described yet](images/4e33a25fa99d.webp)

Giocatore 1: sceglie il valore di h=7

Giocatore 2: sceglie la parola w = 000011111000000

Giocatore 1: suddivide la parola in x=000 y=011 z=111000000 quindi con \|xy\| \<= z Giocatore 2: esegue il pumping i=3 con w=000011011011111000000 che non appartiene al linguaggio originale. Dunque il linguaggio non è regolare.

![Image on page 234, not described yet](images/b3e566c3a2bd.webp)

Considerata “h” la solita pumping length, consideriamo come parola w=0k1p0k+1.

Operiamo la solita suddivisione della stringa w=xyz con: x=ε y=0k1p z=0k+1 e avremo successivamente: xy2z con w=02k12p0k+1 avendo il resto della parola composto da 0 e per “p” parti della parola dagli 1.

Si nota però che con un pumping di questo tipo, il numero degli 0 della prima parte sbilancia quelli della seconda parte ed il linguaggio non è regolare.

![Image on page 234, not described yet](images/0aa588b72075.webp)

a) La soluzione cita il linguaggio delle parentesi bilanciate, ma oltre a questo, per quello che ne sappiamo noi, possiamo definire il linguaggio come quello delle a/b alternate, più formalmente definibile come a(w’)b = a(w’’)b notando quindi come la stringa a sia sempre prefisso, possibilmente anche definita come prefisso “ab”.

![Image on page 234, not described yet](images/9a615352a3e9.webp)

b) Induttivamente, seguiamo sempre la strada delle ab alternate/prefisso, tale che se le stringhe sono vuote chiaramente il linguaggio è L. Al passo induttivo, quindi ad i+1, avremo che il linguaggio ha prefisso “a” e successivamente il linguaggio può essere composto da derivazioni del tipo “ab” oppure “bb” tali che avremo ben definita la grammatica che stiamo derivando, quindi w’. w’’ similmente è ben definita sulle stringhe alternate, in quanto composta ricorsivamente da un’alternanza stessa della precedente ed entrambe le stringhe, per successiva proprietà di concatenazione definita chiusa, è induttivamente corretta e quindi sono nel linguaggio.

*Prima parte 19 Settembre 2019*

![Image on page 235, not described yet](images/87d720d636a7.webp)

Una grammatica per questo linguaggio può essere:

S → AB \| BC

A → aAb \| ε

B → aB \| bCb \| ε

C → cC \| ε

Per la grammatica ottenuta si ha che il linguaggio è valido e regolare. Induttivamente possiamo considerare che valgono due casi, nello specifico anbn oppure bncn, mettendo per comodità un unico esponente per meglio rappresentare le condizioni date dall’esercizio. In tali condizioni, il caso base n=0 porta ad una chiara regolarità (ab oppure bc), mentre per il caso induttivo considera che abbiano entrambi lo stesso numero di lettere. Per concatenazione quindi anbmck risulta bilanciato sulla base degli b, avendo quindi il numero di a pari al numero di b e similmente il numero di c pari al numero di b. Il linguaggio permane regolare ed è anche CF quindi date le citate considerazioni.

![Image on page 235, not described yet](images/287f7a26ea7f.webp)

a) Si nota che il primo linguaggio è composta dalla possibile ripetizione della sottostringa 01, come tale può essere ad occhio riconoscibile come ER/automa (abbiamo visto tanti casi simili, non saprei come altro spiegarlo, si vede). Nel caso L2 invece si nota sempre ad occhio che il numero degli 1 è sempre maggiore rispetto al numero degli 0 e quindi non è regolare. b) Il primo linguaggio, banalmente, è rappresentabile come: (01)\*0 c) Dando le solite condizioni del PL, y ≠ 0 , xy \<= p e xyiz ∈ L

Prendendo come parola 1p01n

Avremo sicuramente un esponente “p” \> 0 \| saremo nelle condizioni w=1n+p01p notando quindi lo sbilanciamento degli 1 rispetto agli zeri nella sottostringa xy.

Il linguaggio quindi non è regolare.

![Image on page 235, not described yet](images/0c32ea09986c.webp)

L’osservazione da fare è, avendo il caso dell’automa che accetta tutto *tranne* 0110, di crearsi l’automa che accetta solo la stringa 0110 e farne il complementare.

Per non appesantire la rappresentazione sintetizzo facilmente i passaggi:

21) si prende l’automa e si costruisce quello che accetta solo 0110

22) si complementa l’automa (passando a 4 stati finali e quello non finale)

23) si costruisce l’automa finale, con 5 stati non finali ed un unico stato finale in cui, da ogni stato, si avanza verso lo stato finale con lo stato che non sta usando in quel momento (avanzo con 1, necessariamente andrò a 0 verso lo stato finale e viceversa).

Lo spiego a parole per completezza, se non è chiaro basta farselo e convincersi.

Risultato:

![Image on page 236, not described yet](images/d482896238ba.webp)

![Image on page 236, not described yet](images/2c0f7e9214d2.webp)

Quindi:

![Image on page 236, not described yet](images/82f91688b9fe.webp)

![Image on page 236, not described yet](images/84814651b3ef.webp)

Nota: nella soluzione del prof non considera q7 nelle transizioni, ma direi che non è corretto visto che le εtransizioni ragionando induttivamente e bisogna mettere tutti gli stati raggiunti.

Tipo per lo stato iniziale mette q8,q9,q11, per lo stesso motivo dovrò considerare q4,q6,q7 per chiusura, visto che il simbolo 0 l’ho già consumato prima.

| q i | 0 | 1 |
| --- | --- | --- |
| →\*{q0,q1,q2,q3,q5,q15} | {q4,q6,q7,q8,q9,q11} | {q4,q6,q7,q8,q9,q11} |
| {q4,q6,q7,q8,q9,q11} | {q1,q2,q3,q5,q10,q13,q14,q15} | {q1,q2,q3,q5,q12,q13,q14,q15} |
| \*{q1,q2,q3,q5,q10,q13,q14,q15} | {q4,q6,q7,q8,q9,q11} | {q4,q6,q7,q8,q9,q11} |
| \*{q1,q2,q3,q5,q12,q13,q14,q15} | {q4,q6,q7,q8,q9,q11} | {q4,q6,q7,q8,q9,q11} |

Siccome è un DFA, va rappresentato con una sola transizione che va da ogni stato ad un altro, ragion per cui uno di questi si ripete.

![Image on page 236, not described yet](images/f45fe2a61c9e.webp)

*Primo compitino 2017/2018*

![Image on page 237, not described yet](images/34f8ab3775d2.webp)

![Image on page 237, not described yet](images/e175f9ba585d.webp)

![Image on page 237, not described yet](images/6b040f228581.webp)

![Image on page 237, not described yet](images/141ebeefb021.webp)

*Prima prova intermedia worskhop 2020-2021*

![Image on page 237, not described yet](images/57cb656c6d63.webp)

Abbiamo che il linguaggio ricorsivamente dice:

1) se x è vuota, avrò “z” come stringa

2) se x è uguale a due pezzi della parola, allora ci sarà una concatenazione tra a e la funzione stessa richiamata ricorsivamente su “z”

3) A quel punto possiamo avere x=ε come caso 1

4) altrimenti x=ay e richiamo ricorsivo.

A queste condizioni sappiamo che se “x” è più corta di “z”, “x” alterna simboli con “z” finché possibile e poi continua con la parte rimanente di “z”, altrimenti avremo l’alternanza degli stessi simboli ma al contrario. L’automa quindi pone delle triple di transizione in cui avremo come stati, oltre ad L linguaggio stesso, almeno due stati (fasi ricorsive appena vista) tali da rappresentare come triple gli stati dell’automa. Quindi lo stato A può essere definito come (rL, rM, L) e le transizioni sono definite in questo modo (ci sono due stati potenzialmente, come visto prima dalla descrizione e quindi):

1) (rL, rM, L) → (sL, rM, M) se δL(rL, a)=sL, dunque si usa la prima delle transizioni, cambiando il turno per la successiva

2) (rL, rM, M) → (rL, sM, L) se δL(rM, a)=sM, dunque si usa la seconda delle transizioni, invertendo le carte in tavola

A questo punto occorre stabilire chi sono gli stati finali; dunque, possiamo avere dei casi in cui abbiamo l’alternanza di L, M e la possibilità che entrambi siano non finali nella computazione.

Dunque, avremo due situazioni similari a prima in cui si alternano L ed M e altri due risultati che rappresentano l’altra possibile computazione sulla parola in L o in M nel caso terminasse prima.

![Image on page 238, not described yet](images/9d78dae407ea.webp)

A questo punto, si può descrivere come possibile stato iniziale la tripla (qL0, qM0, L) e abbiamo che il linguaggio è effettivamente regolare.

![Image on page 238, not described yet](images/932ed7d9617c.webp)

Come sempre, supponiamo per assurdo il linguaggio sia regolare e avremo un generico “k” come pumping length. Stanti queste condizioni (il cancelletto \# è un simbolo alternato tra gli 1 presenti, ciascuno con un indice diverso come si può leggere dalla richiesta del linguaggio) definiamo come parola: w=1p\#1p+1\#1p+2…. \#1p+k

Sapendo che le condizioni sono:

3) y ≠ ε

4) \|xy\| \<= k ad esempio, con un pumping p=0, che nella parte cosiddetta finale (z) della parola avremo un numero di maggiore, in quanto presente almeno una serie di 1 del tipo 1p+k-q, intendendo per q la potenza usata per avere un pumping nella parte iniziale. La parola xy0z non apparterrà al linguaggio e dunque questi non può dirsi regolare.

![Image on page 238, not described yet](images/121957f5785b.webp)

Per dire senza perdita di generalità che una grammatica context-free generalizzata sia effettivamente linguaggio context-free, stiamo fondamentalmente dicendo che le espressioni regolari presenti nelle regole e poi ottenute per derivazione siano date dall’unione delle precedenti.

Questo descrive una grammatica generalizzata, la quale deve essere context-free.

Per poterla considerare context-free, deve innanzitutto essere sempre verificata che esiste una sola regola terminale, tutte le altre sono del tipo A → u, intendo per “u” un generica stringa espressiva dove finisce il linguaggio. Ad esempio qui:

![Image on page 238, not described yet](images/333cb265b9a4.webp)

si vede che dovremo rimpiazzare

1) l’operazione di unione (+) del tipo A → B + C con A → B ed A → C (in questo caso quindi ne avremmo diverse, ad esempio con S → T, S → T\*, T →F\*F, ecc.)

2) l’insieme vuoto, che significa non stiamo facendo nessun avanzamento, quindi sarà un semplice S → S

3) le ε-regole, le quali saranno sostituite dalle corrispettive espressioni (tipo T → ε, quindi rimpiazzeremo nelle altre F\*F)

4) la \* di Kleene, formato da tutte le possibili espressioni della stringa, precisamente A → ε, AS → S, A→ASA

5) la concatenazione, quindi come prima per l’unione partiamo da A → R.S che dunque è formata da A→ARAS, splittando poi in A→R ed A→S

Facendo tutte queste operazioni sapremo che il linguaggio sia ricostruibile in maniera standard (usando quindi regole di Chomsky e dei CF in sè per sè).

*Terzo appello 2021*

![Image on page 239, not described yet](images/c9bf4d3bc33c.webp)

Supponiamo che per assurdo L sia regolare e, considerando “k” come Pumping Length, considerando la parola w=0k+11k+1 tale che il rapporto dia come minimo 1.

Scegliendo poi una suddivisione w = xyz, tale che y≠ε, w=xyz e \|xy\| \<= k, avremo che per p, q \> 0, avremo con pumping del tipo xy0z delle stringhe del tipo w=0q0k+1-q-p0k+1 tale che il numero di 0 sia sbilanciato, quindi maggiore rispetto al numero possibile di 1. Quindi il linguaggio non è regolare.

![Image on page 239, not described yet](images/33275f9acff8.webp)

Se L è un linguaggio CF, esiste una grammatica in forma normale di Chomsky che la genera.

Siccome dobbiamo generare la grammatica dei prefissi, necessariamente ad una variabile V corrisponderà una successiva variabile V’ dove V rappresenta il prefisso di tale parola del linguaggio.

Come tale la forma normale di Chomsky deve avere regole del tipo:

A→BC

A→a ove esisteranno delle regole necessariamente strutturabili come:

S’ → S

S → ASA

A→ASB

B → b dove si può notare una strutturazione tale da garantire l’alternanza di almeno due simboli, ricorsivamente, fino ad un terminale.

Per ogni singola regola, ognuna di queste appartiene anche alla grammatica generata G’ e similmente anche le variabili S’ → S ed S’ → ε.

Ad esso apparterranno anche le regole unitarie, quindi regole del tipo V’ → AB’ con V → A’ e anche la stessa variabile iniziale S che sarà S’ per G da G’.

Date tutte queste caratteristiche (l’idea di derivazione di grammatica che ho suggerito è indicativa), il linguaggio risulta CF.

*Terzo appello 2019 – 5 Settembre 2019*

![Image on page 240, not described yet](images/18bc474ce431.webp)

Tutte queste caratterizzazioni sono composte da linguaggi che accettano un insieme comune di operazioni chiuse, descrivendo principalmente unione, concatenazione, chiusura di Kleene, ecc.

Le varie operazioni sono definite induttivamente, tali che:

1) nei linguaggi regolari danno luogo ad un automa, tale che esista almeno un ciclo (PL)

2) nei linguaggi CF, analogamente, esiste una sottoderivazione ricorsiva (PL per i CF)

3) nei linguaggi per PDA, essi avranno necessariamente uno stato iniziale, svuotato alla fine della pila ed un insieme di stati finali, tali che le transizioni regolari siano composte da push/pop degli stati tolti alla fine (pila vuota).

Tutti quindi presentano stati ripetuti, sceglibili deterministicamente/indeterministicamente, tali da poter avere ripetizione di stringhe e scelta possibile a seconda delle proprietà del linguaggio.

![Image on page 240, not described yet](images/a25276526138.webp)

Il linguaggio è costituito da un numero diverso di “a” e “b”, avendo in particolare un numero doppio come massimale di “a” rispetto a quello delle “b”.

L’ordine di queste stringhe deve essere mantenuto, avendo idealmente un numero di “a” uguale a quelle delle “b” facendo pop di un singolo per volta, oppure eseguendo il pop di due “b” e ottenendo m=2n oppure alternando le cose, avendo quindi un numero doppio di “a” rispetto alle “b” nelle normali condizioni.

Partiamo dalla descrizione di una grammatica che descrive questo linguaggio:

S → aA \| ε

A → aAbB \| ε

B → aB \| ε

In questo modo posso avere già almeno un numero doppio di “a” rispetto alle “b” e la CFG genera effettivamente questo linguaggio, avendo ad esempio come derivazione:

S → aA → aAbB → aAbaB → aAbBaB → aab

Segue il possibile PDA di questa grammatica: (seguendo l’idea numero di “a”=numero di “b” oppure per l’idea di prima numero doppio di “a” rispetto al numero di “b”)

![Image on page 241, not described yet](images/7f54ed4695ad.webp)

![Image on page 241, not described yet](images/30d3e0022642.webp)

La forma normale di Chomsky si pone l’idea di avere regole formate da derivazioni con al massimo 2 transizioni, di cui ve ne è almeno una terminale. Essendo che ogni linguaggio context-free è dimostrabile essere generato da una formale normale di Chomsky, ci si pone l’obiettivo di trasformarlo:

4) aggiungendo una nuova variabile iniziale

5) eliminazione delle ε-regole

6) eliminazione regole unitarie A → B

7) trasformazione delle regole rimaste per avere solo 2 transizioni finali

Similmente, il pumping lemma si propone, nel caso dei linguaggi CF, di avere una parola di lunghezza \|w\| \>= k con una suddivisione w=uvxyz tali che possiamo pompare uvixyiz per un i \>=0

Si nota quindi che il PL sia dimostrato a causa del fatto che, essendo una grammatica ricorsiva, stanti le condizioni di prima abbiamo bisogno di almeno 2 simboli ripetuti ed 1 terminale, avremo almeno una singola ripetizione delle parole (seguendo l’idea del B=2V +1 del pumping lemma, nel caso in cui almeno uno dei due simboli sia terminale, pur avendo regole vuote, da cui il +1)

Ecco quindi la stretta correlazione tra i due. ***05/07/2021: Prima parte 2 Appello 2021***

![Image on page 241, not described yet](images/fac08fdf9bd7.webp)

Se L è un linguaggio regolare esiste un DFA che riconosca L.

Avremo quindi una grammatica G (Q, ∑, δ, q0, S} per cui dall’automa sarà riconosciuta similmente

```
G {Q’, ∑, δ,’ q0, S’}
```

Se applicassimo stutter su (0110) avremmo la parola 00111100, letteralmente invertito

Si nota che il linguaggio può essere composto da:

1) ε nel caso in cui w = ε

2) ricorsivamente aa.stutter, nel caso in cui w = ax nell’alfabeto {0,1}\*

L’automa quindi procede ripetendosi solamente se lo stato attuale è uguale a quello precedente, in particolare concatenando la parte ricorsiva (aa), la parola (x) e w (stringa attuale).

Ragioniamo quindi creando degli stati A formati da triple (aa, rX, rw).

Avremmo quindi due possibili casi:

1) (aa, rX, rw) → (aa, rx) nel caso in cui w= ε (rimane inalterato)

2) (aa, rX, rw) → (aa, sX, sw) con sw=ax nel caso in cui invece si abbia w = ax, in questo modo (x) potrà essere parola generica, ci sarà (aa) ripetuto ricorsivamente e l’altro simbolo rappresenta un simbolo nell’alfabeto {0,1}\*.

Stabilite le possibili transizioni, definiamo gli stati finali dell’automa.

L’idea del linguaggio è avere alternanza di “a” ed “x” in maniera discontinua; quindi, gli stati finali saranno idealmente costituiti da alternanza di entrambi i simboli.

Al di là del caso di w=ε, avremmo una situazione in cui avremo:

1) FA=aa.(sw, sx, w) in cui appunto si ha la ripetizione di aa concatenato all’alternanza di “w”, di “x” e della stessa parola w scelta nell’alfabeto

2) FA=aa.(sx sw, w) in cui si hanno gli stessi stati letteralmente alternati gli uni con gli altri nell’ordine inverso.

L’idea del linguaggio è letteralmente di duplicare stringhe, alternandole. Con questa dimostrazione si nota la regolarità del linguaggio.

2) Assumiamo per assurdo il linguaggio sia regolare.

Per completezza assumo entrambi i casi (a noi serve \|w\| = n)

1) se n ≠ w → 0k0p per k, p \> 0.

Assumiamo quindi w=xyz → 0k0p

Con pumping xy0z → x=0p y=0q z=0k-p-q

Quindi avremo uno sbilanciamento degli 0 nelle parti della parola, infatti: 0p0k-p-q → 0k-q che sarebbe assurdo

Dunque, il linguaggio non è regolare.

2) se n=w, 1k0p per k, p \> 0.

A questo punto assumiamo (date le solite condizioni y ≠ ε, \|xy\| \<= k): w=xyz → 1k0p

Con pumping xy0z, il rimanente numero di 0 sarà compensato dagli 1 del resto della parola, quindi: x=1p y=1q z=1k-p-0k

Quindi avremo più 1 che 0, infatti: 1p1k-p-q0k → 1k-q0k che sarebbe assurdo

Dunque, il linguaggio non è regolare.

3) (fatto così dal prof)

Sia G la grammatica che genera L.

Assumiamo che G sia in forma normale di Chomsky.

Avremo quindi regole del tipo:

A → BC

D → d

Siccome c’è una concatenazione, un pezzo della parola sarà generato da “b” e un altro da “C” w1w2 ………… \| ………… wn b \| c \|\_\_\_\|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_\_ \|\_\_\_\_\_\_\_\_\_\_\_\_\_

A’ suffissi delle parole generate da A

A’ → A\|B’C\|C\|C’\|ε

Quindi quello che viene adesso è la variabile iniziale

D’ → d\|ε

S’ è la variabile iniziale sse S è variabile iniziale di G

L’esercizio dei *prefix* inverte la stessa cosa.

*IV Appello 2021*

![Image on page 243, not described yet](images/2da3d5cabfdb.webp)

1) Assumiamo per assurdo il linguaggio sia regolare e immaginiamo “h” come possibile pumping length. Immaginiamo, date le condizioni y≠ε, w=xyz, \|xy\| \<= k, una suddivisione k=03p+11p con p \> 0

Consideriamo quindi un pumping w=xyiz dove i=0 e la parola sarebbe w=03p+11p1k-p → 03p+11k che non appartiene al linguaggio e quindi il linguaggio non è regolare.

2) Se L è linguaggio CF, allora esiste una grammatica che lo genera. Possiamo assumere che G sia in forma normale di Chomsky e, come tale, ammetterà sempre regole del tipo A → BC con A,B,C simboli non terminali ed A → b simbolo non terminale.

Quindi nella normale grammatica fatta ad esempio:

A → BC

A → b essendo la proprietà da mantenere la sottostringa (quindi “u” e “w” due stringhe prima e dopo di “v”): A → BC

B → aBb \| D

D → c

C → b

Infatti, un esempio di derivazione sarebbe (leftmost):

A → BC → aBbC → aaBbbC → aaDbbC → aacbbb

*V Appello 2021*

![Image on page 244, not described yet](images/bb721aee6631.webp)

1) Assumiamo per assurdo il linguaggio sia regolare e immaginiamo “h” come possibile pumping length. Immaginiamo, date le condizioni y≠ε, w=xyz, \|xy\| \<= k, una suddivisione k=03p1p con p \> 0

Consideriamo quindi un pumping w=xyiz fatto per una generica potenza k \> 0, dove avremmo una stringa del tipo s’=03p+\|y\|1p. In queste condizione, un qualsiasi pumping non sarebbe chiaramente nel linguaggio. Anche nel caso di i=0, dove avremmo invece w=03p1p1k-p → 03p1k sempre non appartenente ad L e quindi il linguaggio non è regolare.

2) Se L è linguaggio CF, allora esiste una grammatica che lo genera. Possiamo assumere che G sia in forma normale di Chomsky e, come tale, ammetterà sempre regole del tipo A → BC con A,B,C simboli non terminali ed A → b simbolo non terminale.

Quindi nella normale grammatica fatta ad esempio:

A → BC

A → b essendo la proprietà da mantenere la superstringa (quindi avremo “u” simbolo ed “x”, “y” due simboli qualsiasi facenti parte del linguaggio):

A → BC

B → aBc \| D

C → cC \| E

D → b

E → c

Infatti, un esempio di derivazione sarebbe (leftmost):

A → BC → aBcC → aDcC → abcC → abcE → abcc

#### Esercizi Macchine di Turing e Varianti di Macchine di Turing

Dal link di esercizi https://app.wooclap.com/MRRPGH/questionnaires/6268fb75de638d1394d4317b Per le prime 5 risposte ci si riferisce a : https://turingmachine.io/?importgist=4b36a1dc3fbff6e3a5509fe8867f8ca7

*Cosa fa questa macchina di Turing con input 000111?*

*Risposta*: Termina la computazione nello stato accept.

Cosa succede con input 000000?

*Risposta*: Va in loop

Qual è il linguaggio riconosciuto dalla Turing Machine?

*Risposta*: Tutte le parole che contengono almeno un 1

Questa Turing Machine è un decisore?

*Risposta*: No

Trasforma la Turing Machine in un decisore che riconosce lo stesso linguaggio.

Inserisci il codice della nuova macchina nella risposta.

*Risposta:* *input: '000111'* *blank: ' '* *start state: right* *table:* *right:* *0: R*

```
    1: {R: accept}
    ' ': {L: left}
```

*left:* *0: L*

```
    1: {L: reject}
    ' ': {R: right}
```

*accept:* *reject:*

Modifica la Turing Machine in modo che decida il linguaggio delle sequenze di 0 che sono potenze di 3:

```
{03^n | n >= 0}
```

TM di riferimento: https://turingmachine.io/?import-gist=56dcb0347f17a48392f670c5c5009cd7

*Risposta*: *input: '000000'* *blank: ‘ ‘* *start state: start* *table:* *start:*

```
      0: (write: ‘ ‘, R: one}
      ‘ ‘: {R: reject}
```

*one:* *x: R*

```
      0: {write: x, R: two}
      ‘ ‘: {R: accept}
```

*two:* *x: R*

```
      0: (write: x, R: three}
      ‘ ‘: {R: reject}
```

*three:* *x: R*

```
      0: {R: jump}
      ‘ ‘: {L: back}
```

*jump:* *x: R*

```
      0: {write: x, R: two}
      ‘ ‘: {R: reject}
```

*back:* *\[0, x\]: L*

```
      ‘ ‘: {R: one}
```

*accept:* *reject:*

Modifica la Turing Machine in modo che decida il linguaggio delle coppie di parole dove la seconda stringa è il complemento a 1 della prima (0 e 1 scambiati), per esempio '1101\#0010'

TM di riferimento: https://turingmachine.io/?import-gist=1c8d8998e5fe85b20f17fb4fb55b935e

*Risposta*: *input: '1101\#0010'* *blank: ‘ ‘* *start state: start* *table:* *start:* *\[0,1\]: R*

```
      ‘#’: {L:  rollback}
      ‘ ‘: {R: reject}
```

*rollback:* *\[0,1\]: L*

```
      ‘ ‘: {R: check}
```

*check:*

```
      0: (write: 'x', R: zero}
      1: {write: ‘x', R: one}
      ‘#': {R: continue}
```

*zero:* *\[0,1\]: R*

```
      '#': (R: is_one}
```

*one:* *\[0,1\]: R*

```
      ‘#': (R: is_zero}
```

*is\_zero:* *‘x': R*

```
      0: {write: 'x', L: back1}
```

*is\_one:* *‘x’: R*

```
      1: {write: 'x', L: back1}
```

*back1:* *‘x': L*

```
      ‘#’: {L: back2}
```

*back2:* *\[0,1\]: L*

```
      ‘x': {R: check}
```

*continue:* *‘x': R*

```
      ‘ ‘: {R: accept}
      [0,1]: {R: reject}
```

*accept:* *reject:*

Modifica la Turing Machine in modo che decida il linguaggio delle parole con lo stesso numero di 0 e di 1. Per esempio, accetta '001110' ma rifiuta '10010'.

TM di riferimento: https://turingmachine.io/?import-gist=1c8d8998e5fe85b20f17fb4fb55b935e

*Risposta:* *input: '001110'* *blank: ' '* *start state: start* *table:* *start:* *\#inizio con 0 oppure con 1*

```
    0: {write: x, R: caso0}
    1: {write: y, R: caso1}
```

*\#caso base = stringa vuota*

```
    '': {R: accept}
```

*x: R* *y: R* *caso0:* *0: R*

```
    1: {write: y, L: match}
    [y, ' ']: {R: reject}
```

*caso1:*

```
    0: {write: x, L: match}
```

*1: R*

```
    [x, ' ']: {R: reject}
```

*match:*

```
    0: {write: x, L: start}
    1: {write: y, L: start}
    ' ': {R: reject}
```

*accept:* *reject:*

![Image on page 247, not described yet](images/a272aa680e0c.webp)

Mostriamo come una TM a sola scrittura B sia simulabile con una TM deterministica a nastro singolo S. S memorizza il contenuto di B all’interno di un singolo nastro memorizzando con un simbolo extra la singola scrittura che va a realizzare. Ciò realizza due scritture: la prima per registrare il simbolo da scrivere a la seconda per indicare che è stato copiato, magari con un simbolo con un pallino.

La TM a nastro singolo S funziona come segue:

1) Sostituisce w con la configurazione iniziale del nastro

2) Copia secondo la funzione di transizione di B tutto sul nastro e segue i movimenti a destra e a sinistra di questo

3) Una volta che individua il punto in cui scrivere, aggiorna il nastro scrivendo e, una volta scorso tutto, aggiunge il simbolo delimitatore per indicare di aver raggiunto la fine del nastro

4) Se la macchina raggiunge uno stato di accettazione allora *accetta*, altrimenti *rifiuta*

![Image on page 248, not described yet](images/9a69cb932d68.webp)

Per risolvere l’esercizio dobbiamo mostrare che:

a) Ogni linguaggio riconosciuto da una TM a doppio nastro infinito è Turing-riconoscibile b) Ogni linguaggio Turing-riconoscibile dell’alfabeto di TM I è riconosciuto dalla TM a doppio nastro infinito I a) Il linguaggio di I è Turing-riconoscibile: infatti, considerato un generico alfabeto dato in pasto alla macchina, essa continuerà a scorrere indefinitamente a destra o a sinistra fintanto che non esisterà un modo per farla accettare; essendoci solo una porzione di input, la TM lo scorre tutto andando poi all’estrema sinistra del nastro ad inserire un simbolo, dopo averlo letto tutto, che indica la porzione letta (e che indica la prima lettura); essendo infinito anche a destra, userà dei mark per indicare la fine della lettura e rimpiazza i blank qualora si tratti di fare una scrittura, potenzialmente andando anche in loop. Ad ogni modo, l’infinità del nastro assicura che l’input venga scansionato a prescindere dalla dimensione e di non “scivolare” fuori dalla sua dimensione. In qualsiasi caso, il linguaggio viene riconosciuto.

Quindi simuliamo M (normale) con I (doppio nastro infinito):

1) sostituisce la stringa di input con una codifica corrispondente alla macchina di riferimento 2) segue la funzione di transizione di I

3) dato che la macchina I ha un doppio nastro infinito, semplicemente, porremo scorrendo tutto l’input un simbolo delimitatore a sinistra, per fare in modo la parte destra del nastro sia come d’abitudine

4) se raggiunge uno stato d’accettazione, *accetta*, altrimenti riprova dal punto 2 b) Ora simuliamo I con M. Avremo bisogno di una macchina M a doppio nastro finito.

La simulazione esegue questi passi:

1) Contiene in un nastro tutta la porzione degli input, che viene copiato nel secondo nastro inizialmente contenente tutti blank

2) A seconda della lunghezza dell’input esegue la copia della sola stringa w in tutta la sua lunghezza lasciando i blank intorno alla stringa

3) Una volta coperto tutto l’input, se raggiunge uno stato di accettazione, *accetta*, altrimenti va in loop *oppure*

Per dimostrare che questa macchina a doppio nastro infinito sia simile ad una Turing Machine ordinaria, allora deve valere che la macchina ordinaria M sia simulabile dalla macchina I e viceversa.

*1) Simulazione di M per I*

Essendo questa macchina finita, allora basterà marcare la fine a sinistra per D e poi semplicemente continuare a muoversi a destra, prevenendo che la testina si muova a sinistra.

*2) Simulazione di I per M*

Qua dobbiamo simulare la situazione del nastro finito da una parte con la macchina infinita da entrambi i lati. Quindi immaginiamo una macchina a 2 nastri dove, partendo dalla stringa di input:

5) da una parte avremo la fine del nastro e ciò si simula con una serie di simboli blank

6) dall’altra avremo tutto l’input della macchina, ottenuto con i corrispettivi input presenti

Perciò la macchina è equivalente alla TM ordinaria.

![Image on page 249, not described yet](images/ed9369e694f6.webp)

![Image on page 249, not described yet](images/a4fdc4f941cc.webp)

![Image on page 249, not described yet](images/e478641ede79.webp)

Dobbiamo mostrare che per riconoscere la classe dei linguaggi Turing-riconoscibili, il linguaggio deve essere nella forma:

![Image on page 249, not described yet](images/49a50fafded1.webp)

cioè aggiungendo la transizione di *left-reset*, si riconosce lo stesso linguaggio.

In particolare, la macchina TM M è ordinaria, mentre M’ implementa left-reset; quando M si muove a destra, M’ farà lo stesso. Sappiamo invece che la macchina M’ qualora si muova a sinistra, sposta il contenuto del proprio nastro una posizione più a destra per ogni simbolo. Dato che deve essere riconoscibile da una TM normale, quando M si sposta a sinistra, M’ marca il simbolo con un mark, per ricordare di dove rispostare il nastro, facendo un nuovo reset per riportare tutti i simboli allo stesso stato di M, così entrambi hanno fatto la stessa cosa.

Idea completa:

![Image on page 249, not described yet](images/73ed3b27ff7f.webp)

Facendolo alla Breso:

1) Simuliamo il comportamento della TM con reset a sinistra R con una equivalente standard M. Essa ragiona in base alla mossa da eseguire, che può prevedere un eventuale reset, quindi la testina “salta” a sinistra. Quando ciò avviene, ha bisogno di un simbolo per ricordarsi dove saltare esattamente e deve essere un punto oltre la posizione iniziale dell’input, in particolare in un punto precisamente indicato.

La simulazione di M, dunque, è composta da:

- la scrittura di un particolare simbolo che faccia ricordare il punto prima dell’input
- dipende tutto dalla funzione di transizione, in quanto se ci dobbiamo muovere a destra, scriviamo 249 il simbolo sul nastro e si va verso lo stato r
- se ci dobbiamo muovere a sinistra, eseguiamo la transizione reset, scrivendo il simbolo sul nastro, muovendo la testina a sinistra e andando nello stato di reset. Quando ciò avviene, la testina si sposta ancora a sinistra di una cella e poi ritorna nel vecchio simbolo iniziale
- se arriva ad uno stato di accettazione o di rifiuto, allora esegue una delle due cose, altrimenti torna al secondo passaggio

2) Simuliamo il comportamento della TM standard M con una a reset a sinistra R.

In questo caso abbiamo la transizione di reset qualora ci si debba muovere a sinistra ma preservando il comportamento standard.

La simulazione si compone di:

1) Scrivere il simbolo iniziale sul nastro e porre, alla fine della ricopiatura dell’input, un particolare simbolo a scelta, mettiamo \*

2) A seconda della funzione di transizione, se mi devo muovere a sinistra, allora la macchina esegue la mossa di reset; dato però che siamo in una macchina con computazione finita, essa deve andare oltre l’ultimo reset, simulando l’andamento a sinistra. Nel qual caso, marca l’ultimo reset avvenuto una volta compiuto e ci spostiamo gradualmente a sinistra, scrivendo i simboli sul nastro e andando verso lo stato *reset* successivo; se non fossero stati marcati reset, avrebbe eseguito comunque la mossa e lo resetta nuovamente

3) Se ci muoviamo a destra, allora la macchina simula l’andamento a destra, scrivendo il simbolo sul nastro e spostandosi allo stato *r*

4) Se non si è nello stato di accettazione o rifiuto, si torna al secondo passo

![Image on page 250, not described yet](images/751daec73352.webp)

Il linguaggio è Turing-riconoscibile, perché ad un certo punto la computazione potrebbe andare in loop (dato che al posto di andare a sx si va in stay). Dobbiamo dunque mostrare che esiste una TM che riconosce questo linguaggio, ma potrebbe essere sottoposto a loop.

Semplicemente si usa una TM M che ha le stesse transizioni e continua la sua computazione leggendo a destra fino alla fine dell’input; nel qual caso accetta. Si muove solo a destra come un DFA e ogniqualvolta si ha una transizione *stay*, il nastro simula l’idea del blank, ma estende sempre un nuovo simbolo alla funzione di transizione, in maniera tale che continui a computare il linguaggio.

La funzione di transizione è descritta da:

![Image on page 250, not described yet](images/dba4e82cd583.webp)

Siccome potenzialmente potrebbe sempre andare in loop, non è come le altre macchine Turingriconoscibili; o va in loop e sta in fase stay oppure va avanti.

![Image on page 251, not described yet](images/49da0a112ee8.webp)

![Image on page 251, not described yet](images/927aba753294.webp)

Per mostrare che una eco-friendly TM riconosce la classe dei linguaggi Turing-riconoscibili, dobbiamo dimostrare:

1) Il linguaggio di una TM Eco-friendly è Turing-riconoscibile

2) Una TM a nastro singolo simula correttamente TM Eco-friendly

1) Descriviamo una TM S a nastro singolo che descrive il comportamento di una TM eco-friendly. Dato che la testina può spostarsi liberamente a sinistra, destra e da tutt’altro lato del nastro, deve tenere traccia delle due corrispondenti posizioni più a sinistra e più destra del nastro, marcando le due corrispondenti posizioni. Seguendo la funzione di transizione di M la macchina si sposta. S = “Su input w1, w2, … wn”:

a. Sostituisce la configurazione iniziale del nastro con i simboli corrispondenti della TM ecofriendly b. Scorre il nastro dall’inizio dell’input (individuando una cella blank prima di esso) e marca il simbolo più a sinistra e scorre tutto l’input arrivando alla parte più a destra, sempre marcando la cella più a destra c. A seconda della funzione di transizione, ragiona in questo modo:

1) Se δ(r, a) = (s, b, L), la macchina scrive b non marcato sulla cella corrente, si sposta a sinistra e va verso lo stato L

2) Se δ(r, a) = (s, b, R), la macchina scrive b non marcato sulla cella corrente, si sposta a sinistra e va verso lo stato R

3) Se δ(r, a) = (s, b, F), la macchina scrive b non marcato sulla cella corrente, poi la macchina si sposta a sinistra cercando il simbolo marcato. Essendo che si deve muovere a destra o a sinistra “saltandovi direttamente”, allora poco importa se in questa transizione, la macchina vada a destra o sinistra. La macchina, una volta trovato il simbolo più a sinistra marcato, va nello stato F spostando la testina dall’altra cella marcata dall’altra parte scorrendo tutto il nastro a destra.

4) Se non siamo nello stato di accettazione o rifiuto, riprendi dal passo 2

2) Ora convertiamo una TM standard in una TM Eco-friendly. Come prima, se devo spostarmi a sinistra o destra, poco cambia, la cosa importante è descrivere il funzionamento per eseguire lo shift dall’altra parte.

M = “Su input w: “ a. Prima dell’input, controlla che il nastro sia blank e pone sulla prima stringa dell’input un mark per ricordarsi della transizione. Scorre tutto l’input e pone il mark alla fine di questo. b. Simula il comportamento di S, infatti se la mossa da simulare è δ(r, a) = (s, b, L) si sposta a sinistra scrivendo b sul nastro e va allo stato s, se δ(r, a) = (s, b, R), si sposta a destra scrivendo b sul nastro e va allo stato s, mentre per la transizione F, scrive b sul nastro e si sposta a sinistra fino a trovare il primo simbolo più a sinistra con un mark. Una volta trovato, lo pone a blank e pone il mark sul simbolo a destra di quest’ultimo che dovrà essere non vuoto. Se ciò accade, l’input esiste ancora. A questo punto saltiamo alla parte destra del nastro e qui similmente, spostiamo il mark a sinistra e poniamo blank sulla cella attuale. La cosa continua ricorsivamente finché non esaurisce tutta la computazione. c. Se non siamo nello stato di accettazione o rifiuto, riprendi dal passo 2

#### Esercizi Linguaggi decidibili/Turing-riconoscibili/Linguaggi indecidibili  251

![Image on page 252, not described yet](images/5b9cee3af3eb.webp)

Assumendo di avere un DFA che accetta il linguaggio sull’input di A, a seconda del numero di stringhe “n” dello stesso, l’automa da costruire accetterà un numero stringhe almeno pari ad A e poi continuerà ad andare idealmente avanti nella computazione.

L’idea è che la macchina TM M:

1) abbia almeno un numero “n” di stati

2) costruisca un automa DFA B tale da accettare tutto l’insieme “n” delle stringhe

3) costruisca un automa DFA C tale che esso sia intersezione di A e di B (operazione chiusa), una volta scorso sul nastro tutto A, segni la sua fine e con B non fa altro che continua a scorrere il nastro indefinitamente

4) dato che deve essere infinito, se B accetta allora *rifiuta*, altrimenti *accetta*

Essendo un automa deterministico, si sa che ad un certo punto della computazione A ha una fine ottenuta in maniera deterministica; valenti le condizioni spiegate allora B continuerà a computare avanzando. Poste queste condizioni, il linguaggio può dirsi *decidibile.*

![Image on page 252, not described yet](images/35f4893af976.webp)

4.11)

In questo caso abbiamo un PDA per A quindi come tale deve accettare e scorrere nella pila fino idealmente a svuotarsi una CFG. Assumiamo che tale grammatica sia in forma normale di Chomsky; se questo avviene, andremo ad un certo punto incontro a regole terminali.

Quindi idealmente con una TM:

1) iniziamo dalla prima regola e marchiamo in successione ogni altra

2) essendo in formale normale di Chomsky, si può usare il pumping Lemma ed immaginare ci sia sempre una possibile derivazione aVb per una variabile V non vuota

3) per Chomsky esisterà sempre una derivazione che permette di ottenere V → \*aBb, avendo quindi una derivazione ciclica

Volendolo vedere con un grafo:

1) si genera un grafo tale che per ogni derivazione della grammatica vi siano almeno due vertici connessi

2) si continua procedendo sequenzialmente nel nastro per ogni pezzo connesso

3) se si verifica un ciclo prima della fine di ogni regola, rifiuta, altrimenti ha percorso tutte le regole3 ed accetta

Poste queste condizioni, il linguaggio può dirsi *decidibile.*

![Image on page 252, not described yet](images/016eef1d562f.webp)

Sono entrambe due espressioni regolari tali che una contenga l’altra come sottoinsieme.

A livello pratico significa che una porzione di linguaggio di R è contenuta in S; quindi, entrambe le espressioni hanno almeno una parte dello stesso linguaggio.

Si può quindi idealmente ragionare con una TM N che decide SREX in questo modo:

- trasforma R ed S in due ε-NFA equivalenti B e C
- si esegue N sugli input di R ed S
- se scorrendo tutto il linguaggio di R si arriva, marcando tutti i suoi stati, a coprire almeno una parte di stati di S, anche essi marcati allora *accetta*, altrimenti *rifiuta*

Conviene quindi avere N multinastro, tale da avere gli input da una parte, controllando R su un nastro e vedere sul risultante terzo nastro dove starebbe S se vi è un match del pattern precedente.

Poste queste condizioni, il linguaggio può dirsi *decidibile*.

![Image on page 253, not described yet](images/5e93edadcbf5.webp)

Sappiamo che l’NFA computa in maniera non deterministica i propri input; pertanto, dobbiamo dimostrare che accetti le tutte le computazioni. Sfruttiamo il suggerimento dell’esercizio e:

Si può quindi idealmente ragionare con una TM N che decide AMBIGNFA in questo modo:

- trasforma N da un NFA ad un DFA equivalente tramite riconversione
- si esegue N sull’input, ora in maniera deterministica, scorrendo tutte le stringhe del linguaggio sapendo che lo stato iniziale sarà lo stesso ma, essendo una grammatica ambigua, avrà più stati a destra e a sinistra. Tutto dipende dall’input accettato dall’NFA; per ogni stringa accettata, si avranno due possibili stringhe.
- si marcano tutte le possibili stringhe corrispondenti alle posizioni dell’NFA ed occorrono almeno due simboli per sapere se la computazione è nello stato attuale e quali stringhe siano state percorse. Per più stringhe accettiamo infatti lo stesso linguaggio.
- mettendo un simbolo sullo stato iniziale, marchiamo due colori per indicare se abbiamo fatto una mossa o un’operazione di inserimento/cancellazione, spostandoci in avanti. Gli stati d’accettazione avranno idealmente lo stesso simbolo oppure due simboli di accettazione diversi.
- Se abbiamo più simboli di accettazione una volta raggiunti, nel qual caso il DFA ha percorso deterministicamente le varie strade possibili di NFA, accettando
- se rimane un unico simbolo durante tutta la computazione, comunque accetta, avendo avuto un simbolo iniziale, un mark per i simboli raggiunti e il simbolo finale corrispondente, abbiamo percorso ritogliendo tutti i mark le posizioni dell’NFA e accettiamo come si vuole

![Image on page 253, not described yet](images/2b52e01a281f.webp)

Dobbiamo ragionare per contraddizione ed assumere TOTAL sia decidibile.

Affermiamo che esiste una TM che riconosce il linguaggio complementare A:

```
ATM = {<M, w> |  è una TM che accetta w}
```

La TM N su input \<M, w\> dove M è una TM:

1) Costruisce la TM 1M definita come:

M = Su input x a. Esegue M su x b. Se viene riconosciuto accetta, altrimenti rifiuta o va in loop

2) Usa l’output \<M, w\> per poter eseguire M su W

3) se M accetta, *accetta*

4) se M rifiuta o va in loop, rifiuta

Abbiamo appena dimostrato che esiste un decisore, prendendo \<M, w\>, sapendo che M accetta w e quindi la M complementare accetterà tutte le stringhe. Quindi N accetta \<M, w\>, avendo un decisore.

Contrariamente, siccome M rifiuta se non trova la stringa w, allora M rifiuterà tutte le altre stringhe. Pertanto, MTOTAL rifiuta M\* (tutte le stringhe) e accetta solo l’input \<M, w\>; tuttavia sappiamo che il linguaggio è indecidibile e non può esistere per questo motivo un decisore.

![Image on page 253, not described yet](images/a3384539c5a7.webp)

Partiamo da una funzione di riduzione, che ragioni come prima su una macchina TM M.

Questa è una variante del problema sotto.

Infatti, la TM M su input w:

- comincia a scorrere il nastro, cercando di marcare tutto *w*
- se ciò non accade *rifiuta*, altrimenti avanza la computazione
- a questo punto, alla fine del nastro ci sarà la stringa palindroma e, se completamente riconosciuta, *accetta*
- se a priori l’input è diverso rifiuta

La funzione di riduzione f su \<M, w\>:

- esegue M su w
- se M accetta, *accetta*, altrimenti *rifiuta*

Se avessimo un input del tipo {01, 10} accetta e M ∈ S; similmente se avessimo un input del tipo {01} allora M non appartiene ad S. La funzione è computabile e abbiamo dimostrato che esiste un decisore; tuttavia il linguaggio è indecidibile e ciò non ha senso.

![Image on page 255, not described yet](images/07b2482b4d69.webp)

L’idea è di sfruttare l’idea del linguaggio vuoto, dunque dicendo prima che:

1) date due grammatiche, se sono uguali accettiamo.

Per descrivere questo problema, usiamo l’idea del linguaggio vuoto, questa volta avendo M1 ed M2 che sono due TM costruite su una stringa w con la seguente funzione di riduzione *f*. f = Su input \<M, w\> dove M è una TM e w è una stringa:

1) Esegue M1 su w

- avanza sul nastro e se riconosce tutta *w*, *accetta*
- altrimenti rifiuta

2) Esegue M2 su w

- avanza sul nastro e se riconosce tutta *w*, *accetta*
- altrimenti rifiuta

3) Dà in output \<M1, M2\>

Le due macchine accettano solo se accettano entrambe; passando alla riduzione, avremmo che la funzione M1, M2 ragiona con il complemento del test del vuoto, il quale accetterà esattamente tutte le stringhe che *non* fanno parte della grammatica. Tuttavia, vogliamo mostrare che L sia indecidibile, dunque tale decisore non può esistere.

##### 2) date due grammatiche, se almeno una delle due riconosce tutte le stringhe in Σ\* e l’altra che si

ferma su tutti gli input. Ciò sarebbe la soluzione all’*halting problem*.

Infatti, avremmo una funzione f che esegue su \<M1, M2, w\>:

- simula M1 sul nastro fermandosi per ogni singolo simbolo che fa parte di *w*
- similmente, simuliamo M2 sul nastro, ma questa dovrà rifiutare tutte le stringhe, fermandosi. Siccome entrambe queste macchine accettano il rispettivo linguaggio, abbiamo ridotto al problema del vuoto, ma sappiamo che un decisore normalmente non esiste. Quindi il linguaggio è indecidibile.

![Image on page 255, not described yet](images/b91da0c3d960.webp)

Assumiamo che N sia decidibile e cerchiamo di costruire una funzione f di riduzione tale che \<M, w\> sia riconosciuto.

Partiamo proprio dalla macchina M:

- questa è una macchina a due nastri che semplicemente scorre *w* ed ogni volta che marca una stringa sul primo nastro, scrive un simbolo non blank sul secondo; il simbolo dovrà essere garantito nella funzione di transizione e correttamente anche mappare il caso dei simboli vuoti, che dovrà essere definito.
- se la macchina eseguendo scrive almeno un simbolo non blank sul nastro accetta, altrimenti rifiuta

A questo punto avremo: f \<M, w\> che su input M che è una TM e w che è una stringa:

- *accetta*, se M accetta w
- *rifiuta*, se M rifiuta *w*

Abbiamo dunque dimostrato che esiste un decisore, ma il linguaggio è indecidibile e il decisore non può 255 esistere.

*Da appello 05/07/2021*

![Image on page 256, not described yet](images/5b047ab010ba.webp)

Partiamo dal costruire una TM M che effettivamente riconosca la stringa wwR, quindi la stringa che abbiamo e similmente la stringa palindroma. Per fare ciò immaginiamo che:

M = Su input w:

- si ha il primo carattere della prima stringa, lo esaminiamo. Se appartiene alla stringa w, prosegue la computazione e si muove alla fine del nastro; altrimenti, rifiuta
- da questa parte si ha la stringa palindroma, dunque si esamina se tale carattere appartiene al palindromo, se così non fosse rifiuta.
- continuando a muoversi su e giù nella testina, la macchina *accetta* se esaurisce in questo modo tutta la computazione, *rifiuta* altrimenti.

Abbiamo quindi creato un decisore. Ora creiamo una funzione di riduzione f, che prende in input la TM M appena creata ed una stringa *w*, dimostrando quindi che ATM ≤m L2 e se e solo se f\<M, w\> = \<M\> ∈ L2 La funzione di decisione f

- esegue M sull’input w
- se M accetta, *accetta*
- se M rifiuta, allora *rifiuta*

Se l’input appartiene correttamente al linguaggio, la TM rifiuta. La funzione calcola correttamente tutti gli input e si ferma se avesse una cosa del tipo (01), rispetto ad una stringa accettabile come (0110). Siccome f è computabile in un numero finito di passi, si fermerà su tutti gli input ed f rappresenta una riduzione del linguaggio, rifiutando tutte le stringhe che non centrano.

Tuttavia, sappiamo che L2 è indecidibile ed è una contraddizione, dunque non può esistere un decisore.

![Image on page 256, not described yet](images/cc1bca20cb8e.webp)

a) Definiamo le due grammatiche con G costituita da un insieme di simboli ti ai fino a tm am

Similmente, definiamo H costituita da un insieme di simboli bj aj fino a bn an (questo perché ci deve stare un’intersezione).

Se entrambi sono non vuoti:

- la prima TM descrive la prima CFG, rifiuta se non è in quella forma
- la seconda TM descrive la seconda CFG, rifiutando se non è in quella forma.

Se la grammatica corrispondesse, otterremmo: ti ai …. tm am fino a bj aj … bn an

Usiamo una funzione di riduzione che prendendo le due TM precedenti:

- toglie tutte le regole terminali; se corrisponde alla stringa ottenuta alla fine della precedente, *accetta*, altrimenti *rifiuta*.

Abbiamo ragionato per assurdo, affermando l’esistenza del decisore, in realtà non esistente. Dunque, L non è decidibile. b) Definiamo prima G come una CFG, immaginando una grammatica che rispetti entrambe le condizioni:

- deve essere CFG (possibilmente in forma di Chomsky)
- deve essere prefix-free

Usiamo quindi una CFG che ha come regole sulle stringhe \<w, x\>

S → A \| B

A → wAx \| wx

B → xBw \| xw

Generalizzando in Chomsky, avremmo l’aggiunta delle regole terminali per wx e xw (aggiungendo ad esempio C e D appunto per wx e xw, ma poco cambia ai fini dell’esercizio), ma sappiamo che G è CFG. Ora, per discutere il discorso dell’essere liberi da prefissi, dobbiamo presupporre che le derivazioni con le stringhe vuote portino ad avere le stesse stringhe.

Idealmente quindi avendo un ε sulle singole regole, applicando il principio della leftmost derivation, tutti i simboli devono matchare. Sapendo che Chomsky elimina le regole vuote, ciò dovrà essere vero. Significa quindi che A → a’ \| ε e B’ → b’ \| ε allora avremo A → a’ e B → b’.

Se sono prefix-free, allora avremo due TM che banalmente scorrono tutte le derivazioni sul nastro e *accettano* se le due computazioni, togliendo le stringhe vuote, corrispondono.

La funzione di riduzione su \<M, w\> allora:

- M su input w scansione tutti i prefissi di y su x
- poi *rifiuta*
- esegue M su x
- se x è accettata da M, allora *accetta*
- se x è rifiutata da M, allora *rifiuta*

In questo modo, rifiutando tutte le stringhe prefisse, togliamo come descritto prima le regole terminali, Il decisore però non deve esistere, dato che L è indecidibile.

![Image on page 257, not described yet](images/9fd08922a978.webp)

Mostriamo come simulare una TM a testine multiple B con una TM deterministica a nastro singolo S. Essendo una macchina che riporta molteplici testine su un nastro singolo, ciascuna di queste testine deve essere memorizzata in qualche modo posizionalmente parlando, per esempio assumiamo di separarle per mezzo di un pallino •, capendo dove è stata l’ultima scrittura, si sposta in avanti marcando la scrittura scrivendo l’insieme di simboli di b e prosegue in questo modo.

Ciascuna sequenza di stringhe memorizzata è separata da un \# e tramite le marcature siamo in grado di capire dove e quando si sono avute scritture particolari.

La TM S a nastro singolo funziona come segue:

- si parte dalla prima cella e, avendo un certo numero di simboli da leggere, una delle testine si muove e non appena finisce la sua lettura, marca con un simbolo • la posizione
- le successive testine cominciano la lettura nello stesso modo, sapendo che le rispettive porzioni sono separate da \# e quindi si ha la scansione di ciascuna porzione. In particolare, ogni testina, comincerà a riscrivere partendo da •
- la scrittura del nastro avviene secondo la funzione di transizione di B:
- se δ(r,a) = (s,b,L), scrive *b* non marcato sulla cella corrente, dopodiché si sposta immediatamente a sinistra e sposta di una cella a sinistra tutte le marcature con il pallino, fino a che non raggiunge il \#, al posto del quale aggiungerà un blank marcato, indicando che ha compiuto la sua scrittura a sinistra.
- se δ(r,a) = (s,b,R) scrive *b* non marcato sulla cella corrente, dopodiché si sposta immediatamente a destra e sposta di una cella a destra tutte le marcature con il pallino, fino a che non raggiunge il \#, al posto del quale aggiungerà un blank marcato, indicando che ha compiuto la sua scrittura a destra.

Se questa simulazione raggiunge lo stato di accettazione di B allora accetta, altrimenti se raggiunge lo stato di rifiuto di B, allora rifiuta. Se non dovesse essere nessuno dei due, si ripeterebbe la simulazione partendo dallo scorrimento del nastro.

Una soluzione alternativa:

![Image on page 258, not described yet](images/3b1579eba4b9.webp)

![Image on page 258, not described yet](images/1f1ef4c2d581.webp)

![Image on page 259, not described yet](images/6512b1860b55.webp)

La macchina esegue questi passi:

- marca il simbolo più a sinistra del nastro e controlla che oltre ad esso ci sia solo un simbolo blank; se ciò non avviene rifiuta
- partendo da *u*, marca ogni pezzo di nastro che può contenere il match sul \# e verifica che una stringa faccia match; se *w* e *u* sono diverse allora marca il \#. Se non esistono \# marcati, vuol dire che tutte le stringhe della possibile computazione sono diverse e rifiuta
- continua a zig-zag tra le porzioni delimitate dai cancelletti; se ne trova una uguale *accetta*, altrimenti riprende dal punto 2

![Image on page 259, not described yet](images/c3092d07347d.webp)

- La macchina controlla che la stringa sia composta esattamente dagli stessi pezzi in due parti; pertanto a metà nastro pone un simbolo \# e sposta tutti i simboli a destra, avendo così un blank in più prima del primo simbolo
- Esamina la prima metà di nastro e marca il primo simbolo; procede oltre il primo simbolo non marcato dopo il \# e verifica che sia lo stesso simbolo; se non è uguale già rifiuta
- Continua esaminando tutte le stringhe fintanto che a sx non abbiamo un simbolo blank; se sono tutte uguali le stringhe fino a quel momento, *accetta*, altrimenti rifiuta

Oppure:

![Image on page 259, not described yet](images/70e51dfcc6f9.webp)

![Image on page 260, not described yet](images/3193ca811a4d.webp)

![Image on page 260, not described yet](images/85b94f611edf.webp)

![Image on page 260, not described yet](images/2f34889ed628.webp)

![Image on page 260, not described yet](images/92f7733cb210.webp)

![Image on page 261, not described yet](images/a7ad63c13a9d.webp)

Per risolvere l’esercizio dobbiamo dimostrare che a) ogni linguaggio riconosciuto da una Turing machine con alfabeto binario è Turing-riconoscibile b) ogni linguaggio Turing-riconoscibile sull’alfabeto {0, 1} è riconosciuto da una Turing machine con alfabeto binario

Quindi:

a) Questo caso è semplice: una Turing machine con alfabeto binario è un caso speciale di Turing machine deterministica a nastro singolo. Quindi ogni linguaggio riconosciuto da una Turing machine con alfabeto binario è anche Turing-riconoscibile. b) Per dimostrare questo caso, consideriamo un linguaggio L Turing-riconoscibile, e sia M una Turing machine deterministica a nastro singolo che lo riconosce. Questa TM potrebbe avere un alfabeto del nastro Γ che contiene altri simboli oltre a 0, 1 e blank. Per esempio, potrebbe contenere simboli marcati o separatori. Per costruire una TM con alfabeto binario B che simula il comportamento di M dobbiamo come prima cosa stabilire una codifica binaria dei simboli nell’alfabeto del nastro Γ di M. Questa codifica è una funzione C che assegna ad ogni simbolo a ∈ Γ una sequenza di k cifre binarie, dove k è un valore scelto in modo tale che ad ogni simbolo corrisponda una codifica diversa. Per esempio, se Γ contiene 4 simboli, allora k = 2, perché con 2 bit si rappresentano 4 valori diversi. Se Γ contiene 8 simboli, allora k = 3, e così via.

La TM con alfabeto binario B che simula Me definita in questo modo:

B = Su input w:

1) Sostituisce w = w1w2 . . . wn con la codifica binaria C(w1)C(w2). . . C(wn), e riporta la testina sul primo simbolo di C(w1).

2) Scorre il nastro verso destra per leggere k cifre binarie: in questo modo la macchina stabilisce qual è il simbolo a presente sul nastro di M. Va a sinistra di k celle.

3) Aggiorna il nastro in accordo con la funzione di transizione di M: a. Se δ(r, a) = (s, b, R), scrive la codifica binaria di b sul nastro. b. Se δ(r, a) = (s, b, L), scrive la codifica binaria di b sul nastro e sposta la testina a sinistra di 2k celle.

4) Se in qualsiasi momento la simulazione raggiunge lo stato di accettazione di M, allora accetta; se la simulazione raggiunge lo stato di rifiuto di M allora rifiuta; altrimenti prosegue con la simulazione dal punto 2.

![Image on page 261, not described yet](images/42d6366b62f5.webp)

Per risolvere l’esercizio dobbiamo dimostrare che a) ogni linguaggio riconosciuto da una Turing machine con alfabeto ternario è Turing-riconoscibile b) ogni linguaggio Turing-riconoscibile sull’alfabeto {0, 1, 2} è riconosciuto da una Turing machine con alfabeto binario c) Questo caso è semplice: una Turing machine con alfabeto ternario è un caso speciale di Turing machine deterministica a nastro singolo. Quindi ogni linguaggio riconosciuto da una Turing machine con alfabeto binario è anche Turing-riconoscibile. d) Per dimostrare questo caso, consideriamo un linguaggio L Turing-riconoscibile, e sia M una Turing machine deterministica a nastro singolo che lo riconosce. Questa TM potrebbe avere un alfabeto del nastro Γ che contiene altri simboli oltre a 0, 1, 2 e blank. Per esempio, potrebbe contenere simboli marcati o separatori. Per costruire una TM con alfabeto ternario B che simula il comportamento di M dobbiamo come prima cosa stabilire una codifica ternario dei simboli nell’alfabeto del nastro Γ di M. Questa codifica è una funzione C che assegna ad ogni simbolo a ∈ Γ una sequenza di k cifre binarie, dove k è un valore scelto in modo tale che ad ogni simbolo corrisponda una codifica diversa. Per esempio, se Γ contiene 9 simboli, allora k = 2, perché con 3 bit si rappresentano 9 valori diversi.

La TM con alfabeto ternario B che simula M è definita in questo modo:

B = Su input w:

- Sostituisce w = w1w2 . . . wn con la codifica ternaria C(w1)C(w2). . . C(wn), e riporta la testina sul primo simbolo di C(w1).
- Scorre il nastro verso destra per leggere k cifre binarie: in questo modo la macchina stabilisce qual è il simbolo a presente sul nastro di M. Va a sinistra di k celle.
- Aggiorna il nastro in accordo con la funzione di transizione di M:

a. Se δ(r, a) = (s, b, R), scrive la codifica ternaria di b sul nastro. b. Se δ(r, a) = (s, b, L), scrive la codifica ternaria di b sul nastro e sposta la testina a sinistra di 3k celle.

- Se in qualsiasi momento la simulazione raggiunge lo stato di accettazione di M, allora accetta; se la simulazione raggiunge lo stato di rifiuto di M allora rifiuta; altrimenti prosegue con la simulazione dal punto 2.

![Image on page 262, not described yet](images/1e47ec0eb702.webp)

Mostriamo che ATM è riducibile ad A1010. Quindi la funzione di riduzione si calcola su una macchina di Turing F che su input \<M,w\>:

- se x sua stringa è diversa da 1010, rifiuta
- se x sua stringa è uguale a 1010, esegue M su input w
- se M accetta, *accetta*
- se M rifiuta, *rifiuta*
- si restituisce \<Mw\>

Essendo funzione di riduzione:

- se \<M, w\> sta in ATM allora M accetta *w* e anche 1010. Quindi f (\<M,w\>) ∈A1010
- se \<M, w\> non sta in ATM la computazione di M su w non termina o rifiuta, dunque f (\<M,w\>) ∈ A1010

Siccome ATM ≤m A1010 allora ATM è indecidibile e similmente A1010.

![Image on page 262, not described yet](images/3514f4342c3b.webp)

a) Per mostrare che A è Turing-riconoscibile, deve esistere una macchina in grado di riconoscerlo.

Partiamo da una TM M che riconosce A per l’appunto; dato che deve esistere una funzione di riduzione, allora esiste una f(w) tale che sia \<M,w\> ∈ATM e accetta tute le stringhe appartenenti ad A, viceversa le rifiuta. In tale modo se ATM è Turing-riconoscibile, può essere mappato tramite una funzione anch’essa Turing-riconoscibile, correttamente. b) Se A è mappabile da una riduzione, allora necessariamente esisterà una f tale che f(w) sia composta da 01 per accettare e stringhe diverse, ad esempio 01 per rifiutare.

Dato che si ha una riduzione, ci sarà un decisore in grado di far sempre terminare la computazione e dunque una possibile TM D tale che, eseguendo M sull’input w restituisca 01 per aver accettato, 262 altrimenti ritorna 10. A tali condizione, allora f(w)

Viceversa, avendo la riduzione, sappiamo che 0\*1\* è decidibile e concludiamo che anche A lo sia.

![Image on page 263, not described yet](images/35fab807557d.webp)

![Image on page 263, not described yet](images/5fffa5240c5a.webp)

![Image on page 264, not described yet](images/0dad3f238c5f.webp)

![Image on page 264, not described yet](images/61ff7b1fbc6d.webp)

![Image on page 264, not described yet](images/0e3cfdaac838.webp)

L’idea è, partendo dalla specifica funzione, crearsi delle TM che riconoscano effettivamente tutto ciò e scrivano in output su un secondo nastro il risultato dell’operazione bit a bit.

Per descrivere la AND, usiamo MAND che sull’input \#w1\#w2\# ◼ si va al primo carattere dopo la \#. Qui seguono due casi (se 0/1); se si ha un blank, abbiamo raggiunto la fine della computazione ed accetta ◼ se si vede uno 0, si scrive uno 0 sul secondo nastro e il carattere viene rimpiazzato sul primo da uno \#, muovendosi a destra al primo carattere dopo un \#, per poi riportarsi alla cella più a sinistra ◼ se si vede un 1, l’operazione di AND normalmente non comporterebbe scrittura, ma pone un \# sul carattere 1 e si muove a destra al primo carattere dopo il \#. Se anche qui è uno 0, lo scrive e si sposta sul secondo nastro, altrimenti per un 1 eseguirà la stessa operazione, vedendo che si tratta sempre di un 1 e coerentemente con l’operazione di AND lo scrive sul nastro. Dopodiché si sposta alla cella più a sinistra. Si ripete poi dal primo passo.

Per descrivere la OR, usiamo MOR che sull’input \#w1\#w2\# ◼ si va al primo carattere dopo la \#. Qui seguono due casi (se 0/1); se si ha un blank, abbiamo raggiunto la fine della computazione ed accetta ◼ se si vede un 1, si scrive un 1 sul secondo nastro e sul primo viene rimpiazzato il carattere con un \#, spostandosi a destra al primo carattere dopo il \# e rimpiazzandolo proprio con un \# ◼ se si vede un 0, l’operazione di OR normalmente non comporterebbe modifiche, ma pone un \# sul carattere 0 e si muove a destra al primo carattere dopo il \#. Se anche qui è uno 0, lo scrive e si sposta a destra sul secondo nastro, altrimenti per un 1 eseguirà la stessa operazione, scrivendo un \# nel primo nastro. Si ripete poi dal primo passo.

Per descrivere la XOR, usiamo MXOR che sull’input \#w1\#w2\# ◼ si va al primo carattere dopo la \#. Qui seguono due casi (se 0/1); se si ha un blank, abbiamo raggiunto la fine della computazione ed accetta ◼ se si vede un 0, si rimpiazza il carattere con \# sul primo nastro e sul secondo, se è uno 0, scrive proprio 0 sul secondo nastro e si sposta a destra su di esso; altrimenti scrive 1 ed esegua la medesima cosa, rimpiazzando il carattere con un \# sul primo nastro ◼ se si vede un 1, rimpiazza il carattere con un \# e si sposta a destra al primo carattere dopo il \#. Se vede un 1, scrive 0 sul secondo nastro, si muove a destra su di esso; altrimenti vede 1 e scrive 0 a seconda del caso, rimpiazzando il carattere con \# sul primo nastro e spostandosi tutto a sinistra

![Image on page 265, not described yet](images/1c3b7ea9fd0c.webp)

1) L’operazione di complemento semplicemente viene descritta da una TM M che accetta il complemento di M; dunque se M rifiuta, M *accetta*, altrimenti M accetta ed M rifiuta

2) Ragioniamo per contraddizione. Sia L un linguaggio Turing-riconoscibile, allora anche L lo è. Possiamo usare le macchine di Turing che riconoscono L e L per decidere L: si eseguono entrambe le TM in parallelo (in pratica, alternandole ad ogni passo di computazione), se quella che riconosce L accetta allora *accetta*, e se quella che riconosce L accetta allora *rifiuta*.

Questa macchina di Turing è corretta poiché entrambi i linguaggi sono Turing-riconoscibili, ed è un decisore per L. Quindi, se la classe di lingua riconoscibile di Turing è chiusa sotto complemento, allora ogni linguaggio Turing-riconoscibile è decidibile. Questa è una contraddizione, dal momento che ATM è riconoscibile e indecidibile da Turing.

![Image on page 265, not described yet](images/2959a7368ca2.webp)

Assumiamo per contraddizione il linguaggio sia decidibile e che sia descritto da una funzione di riduzione f(x che si calcola su una macchina di Turing F su input \<M,w\> con questi passi:

- si esegue M su w
- se x sua stringa è diversa da w, rifiuta
- se x sua stringa è uguale a w, esegue M e se la trova, *accetta*
- se M rifiuta, *rifiuta*
- si restituisce \<Mw\>

Essendo funzione di riduzione:

- se \<M, w\> sta in ATM allora M accetta *w*. Quindi f (\<M,w\>) ∈ATM
- se \<M, w\> non sta in ATM la computazione di M su w non termina o rifiuta, dunque f (\<M,w\>) ∈ ATM

Siccome ATM ≤m AL allora ATM è indecidibile.

![Image on page 266, not described yet](images/ef711c845fcf.webp)

Assumiamo per contraddizione il linguaggio sia decidibile e che sia descritto da una funzione di riduzione f(x che si calcola su una macchina di Turing F su input \<M,w\> con questi passi:

- si esegue M1 ed M2 su w
- la stringa di M1 deve comparire in M2; dunque la TM deve rifiutare tutti gli input ad eccezione di \<M,w\>
- se M1 accetta, *accetta,* altrimenti *rifiuta*
- si restituisce \<Mw\>

Essendo funzione di riduzione:

- se \<M, w\> sta in ATM allora M accetta *w*. Quindi f (\<M,w\>) ∈ATM e in particolare L(M) ⊆ ∅
- se \<M, w\> non sta in ATM la computazione di M su w non termina o rifiuta, dunque f (\<M,w\>) ∉ ATM e L(M) /⊆ ∅

Siccome ATM ≤m AL allora ATM è indecidibile.

![Image on page 266, not described yet](images/e254dcd7eedc.webp)

Si forniscono soluzioni degli es. che centrano con noi:

![Image on page 266, not described yet](images/a2bccd6664db.webp)

![Image on page 267, not described yet](images/ee087db22cdf.webp)

Assumiamo per contraddizione che P sia un linguaggio decidibile che soddisfa le proprietà e che RP sia una TM che decide P. Mostriamo come decidere ATM usando RP costruendo una TM S.

Per prima cosa, si deve dire che P è un linguaggio non triviale; dunque, deve avere una possibile descrizione del linguaggio. Essendo regolare possiamo simularlo con un DFA tale che accetti avanzando regolarmente tutte le sue stringhe. P poi deve essere proprietà del linguaggio, dunque M2 deve decidere le stringhe di M1. Essendo non triviale, si crea S che su input w:

- Usa m per costruire Mw
- Mw avanza su w. Se si ferma, significa che il linguaggio non è regolare e dunque trivialmente segnala NO come output.
- Altrimenti sfrutta RP che in maniera non triviale cerca di decidere il linguaggio. Se accetta, regolarmente, accetta.

Mw accetta se e solo se P accetta, come proprietà del suo linguaggio.

![Image on page 267, not described yet](images/f5b8891b8782.webp)

![Image on page 267, not described yet](images/d7a98bddcf87.webp)

![Image on page 267, not described yet](images/54d30ee57d54.webp)

![Image on page 267, not described yet](images/a8c624092224.webp)

Definiamo una funzione di riduzione f(x) tale che:

- q0 se (T) ∈ LXTM
- qr se (T) ∉ LXTM

Dunque, osserviamo che se avremo:

- se f(x)X(TM) = q0 allora, dato che deve rifiutare, (T) ∉ LXTM
- se f(x)X(TM) = qr allora, dato che deve accettare, (T) ∈ LXTM

La definizione di LXTM avrà:

- T, descritta da un solo stato q0; non essendoci la riduzione, saremo in un assurdo, in quanto l’altra macchina accetterà e contemporaneamente non accetterà l’input, mentre T lo accetta sempre. In altre parole, riconoscono una il contrario dell’altra, ricadendo in un assurdo. Più specificamente:

![Image on page 268, not described yet](images/ea1b745fbf53.webp)

![Image on page 268, not described yet](images/cdebd34a1e5e.webp)

In questo esercizio è possibile dimostrare che il linguaggio non è decidibile, dunque, detto ciò, crearsi una macchina di Turing decisore e così dimostrare per assurdo che il linguaggio è indecidibile.

In particolare, si discute l’idea del partire da un qualsiasi input e terminare sempre in un particolare stato q0. L’idea di questo esercizio e che riporto, è la diagonalizzazione.

Immaginiamo infatti di avere una funzione riportata su una matrice; dunque, avremo bisogno di due indici “i” e “j”:

![Image on page 268, not described yet](images/a5dbacc8c409.webp)

arrivando poi ad una matrice del tipo:

![Image on page 269, not described yet](images/3941ebe29102.webp)

Prendendo la diagonale, avremo una sequenza di 0/1 invertiti casualmente (dato che la macchina dovrà accettare qualsiasi input) e si arriverà ad almeno una sequenza caratteristica che differisce da qualsiasi input della macchina e dalle righe stesse della matrice.

A queste condizioni, LXTM non è decidibile.

Dimostriamo per assurdo quanto detto, creandoci come accennato una macchina che decide TXTM.

Essa sarà descritta da una classica computazione su \<M,w\>. Essendo letteralmente l’opposto dell’halting problem, allora la simulazione su TATM con input \<\<P\>, \<P\>\>:

- se TATM accetta, allora *rifiuta*
- se TATM rifiuta, allora *accetta*

La macchina così ottenuta sarebbe un decisore, ma è di fatto un assurdo con quanto dimostrato prima. Il linguaggio, dunque, non è decidibile.

![Image on page 269, not described yet](images/2aef76d418b8.webp)

Proviamo a definire una TM T che descrive tale linguaggio; la chiave che noi sappiamo è che termina in \|x\| passi, informazione data come input; abbiamo bisogno di un modo per sapere quali sono questi input. Ciò è dato dalla TM multinastro che, in uno dei suoi nastri appunto, conserva tutti gli input presenti. Sul primo nastro si ha l’input, sul secondo avanza la computazione tramite simulazione di T sulla stringa x mentre sul terzo nastro potremo leggere e/o scrivere.

A seconda degli input che io leggo, l’unico modo che ho di capire se ho letto un particolare simbolo di input è di usare una sorta di mark, per esempio •. Ogni volta mi sposto dopo il simbolo appena messo e capisco se l’ho letto e quante volte l’ho letto. Prima o poi arriverò ad un blank; se un numero \|x\| di simboli sono stati posti, la macchina accetta, altrimenti rifiuta.

Di fatto così funziona:

![Image on page 269, not described yet](images/9160c6ec9b53.webp)

Se avessi voluto usare l’idea della riduzione, comunque, di fatto, si sarebbe arrivati ad una macchina che accetta esattamente lo stesso input e il problema sarebbe decidibile.

Essendo \|x\| una costante, non ho modo di crearmi una riduzione che risolva il problema opposto; avrei semplicemente un sottoinsieme (che significa semplicemente che se io dicessi di avere B che riduce A, B potrà al massimo fare quanto descritto per la TM precedente in \|x\| + k passi, rispetto ad \|x\| passi. Essendo entrambi decidibili, il linguaggio rimane decidibile).

![Image on page 270, not described yet](images/6895b998961b.webp)

![Image on page 270, not described yet](images/a142f5a077f5.webp)

![Image on page 270, not described yet](images/7d420906c572.webp)

![Image on page 270, not described yet](images/d0fa54687cc1.webp)

![Image on page 271, not described yet](images/ee44e78b8b96.webp)

![Image on page 271, not described yet](images/0afd884037eb.webp)

1) Supponiamo che esista un algoritmo che eseguendo una simulazione sull’input \<M, w\>:

- esegue M sul nastro
- se questa macchina trovasse la stringa ILLINI allora M’ come codifica, accetta, assumendo che si ferma sull’input w
- se supponiamo che la macchina non si fermi, allora M’ non accetta la stringa ILLINI e il particolare ogni stringa sarà diversa, rigettando l’input su M’

L’assurdo ricade in questo; ci saranno due casi opposti per il cui decisore sarebbe corretto (seguendo la logica dell’halting problem; se si ferma accetta il linguaggio giusto; se non si ferma rifiuta tutte le altre stringhe e comunque sarebbe decisore). Quindi in entrambi i casi il linguaggio è indecidibile.

Detto in tre parole per gli altri due:

2) Supponiamo che esista un algoritmo che eseguendo una simulazione sull’input \<M, w\>:

- esegue M sul nastro e sull’input w
- se questa macchina trovasse esattamente 3 stringhe, si ferma ed accetta la propria codifica, fermandosi
- se questa macchina non si ferma, troverà meno di 3 stringhe o più di 3 a seconda del caso, rifiutando.

In entrambi i casi si avrebbe un decisore, che è assurdo.

3) Supponiamo che esista un algoritmo che eseguendo una simulazione sull’input \<M, w\>:

- esegue M sul nastro e sull’input w
- se questa macchina trovasse esattamente il palindromo della stringa, si ferma ed accetta la propria codifica, fermandosi
- se questa macchina non si ferma, troverà almeno la stringa stessa e continuerà a computare non fermandosi o rifiutando

In entrambi i casi si avrebbe un decisore, che è assurdo.

![Image on page 272, not described yet](images/3551aaa8178f.webp)

a) Mostriamo l’idea per l’unione. L’idea è di considerare tutte le stringhe per esempio di due linguaggi e fare in modo siano riconosciuti da due macchine diverse. Nel caso dell’unione prendiamo su due linguaggi A e B, due TM MA ed MB. L’idea è di avere un input da entrambe le parti un insieme di input, con una computazione che avanza in parellelo.

- Le due macchine MA ed MB agiscono individualmente
- Se almeno una delle due accetta, l’altra lo farà entro un numero finito di passi, in quanto comprendono lo stesso linguaggio, altrimenti se una rifiuta l’altra o rifiuta o andrà in loop

Quindi la classi dei linguaggi decidibili è chiusa per unione. b) L’idea della concatenazione è avere sempre due macchine M1 ed M2 tali che avremo una TM M’ che sarà definita come concatenazione.

M’ su input w:

- divide *w* in una serie di parti affinché
- la prima parte sarà eseguita da parte della prima macchina; se accetta, *accetta sulla prima* *macchina*, altrimenti *rifiuta*
- la prima parte sarà eseguita da parte della prima macchina; se accetta, *accetta sulla* *seconda macchina*, altrimenti *rifiuta*
- l’accettazione totale si ha quando entrambe le macchine accettano

Quindi la classi dei linguaggi decidibili è chiusa per concatenazione. c) L’idea dello star è di considerare tutte le possibili stringhe e accettarle se tutte accettano.

M’ su input w:

- divide *w* in una serie di parti affinché
- se M accetta ciascuna stringa e, avendole marcate una per una, arriva a fine nastro, accetta, altrimenti rifiuta

Quindi la classi dei linguaggi decidibili è chiusa per l’operazione star. d) L’idea del complemento è letteralmente di accettare la stringa opposta e sappiamo essere vero e) L’idea dell’intersezione di avere due macchine, ciascuna sul suo linguaggio, in maniera tale da avere:

M’ = Su input w:

- Eseguo M1 su w; se M1 rifiuta, allora rifiuta
- Eseguo M2 su w; se M2 rifiuta, allora rifiuta

Se entrambi sono accettati, accetta, altrimenti rifiuta.

Quindi la classi dei linguaggi decidibili è chiusa per intersezione.

![Image on page 273, not described yet](images/d990118f9c85.webp)

Mostrati i decidibili, si descrivono rapidamente tutte le operazioni:

- unione, si hanno due macchine MA ed MB tali che le eseguiamo alternatamente passo per passo. Se entrambe accettano, si accetta, altrimenti basta averne una che rifiuta e l’altra rifiuta o va in loop - concatenazione, si hanno due macchine MA ed MB tali da operare su una stringa divisa in parti in maniera non deterministica, scorrendo il nastro. Se eseguendo s1 e s2 su MA ed MB una delle due si ferma, rifiuta, altrimenti accetta se entrambe accettano
- star, si hanno due macchine MA ed MB tali da operare su una stringa divisa in parti in maniera non deterministica, scorrendo il nastro. Se eseguendo s = s1, s2, … sn allora se accettate tutte, la macchina accetta, altrimenti no
- intersezione, si hanno due macchine MA ed MB tali da operare su una stringa divisa in parti in maniera non deterministica, scorrendo il nastro. Se eseguendo s1 e s2 su MA ed MB una delle due si ferma, rifiuta, altrimenti accetta se entrambe accettano. Se una delle due si interrompe nel mentre, si rifiuta tutta la stringa, essendo intersezione
- omomorfismo, quindi tutte le stringhe devono corrispondere all’esecuzione da parte della TM. Se ciò avviene, allora si accetta, altrimenti rifiuta. Si andrà quindi ad eseguire un merge di tutte le esecuzioni sull’input da parte della macchina stessa e la TM capisce se è andata a buon fine o meno.

![Image on page 273, not described yet](images/4cf87f858c70.webp)

![Image on page 273, not described yet](images/72b9d7be35bc.webp)

![Image on page 273, not described yet](images/f2610652cede.webp)

#### Esercizi Linguaggi riducibili tramite funzione ed indecidibili/Riducibilità  273

![Image on page 274, not described yet](images/b53d3da8bf3b.webp)

1) Supponiamo che ALLTM sia decidibile e che esista una TM M che decida questo linguaggio. A questo applicheremo una funzione di riduzione. Pertanto, decidiamo di strutturare:

M = Su input w, dove w è una stringa:

- se la stringa appartiene al linguaggio (quindi a Ʃ\*) *accetta*
- altrimenti *rifiuta*, che significa che L(M) = ∅

Per poter dimostrare che è indecidibile, abbiamo ora costruito un decisore. Dato che deve essere indecidibile, ora mostriamo una macchina ATM che accetta l’opposto; se ciò avviene, come capita, il linguaggio è indecidibile. Quindi per decidere ATM:

M’ = Su input \<M, w\>, dove w è una stringa ed M è una TM:

- esegue R su input \<M’\>
- se R accetta, allora *accetta*, altrimenti *rifiuta*

Dato che ATM è indecidibile, R non può esistere e dunque ALLTM è indecidibile.

2) Supponiamo che X sia decidibile e che esista una TM M che decida questo linguaggio. A questo applicheremo una funzione di riduzione. Pertanto, decidiamo di strutturare:

M = Su input w, dove w è una stringa:

- comincio a scorrere il nastro
- se trovo *w*, lo marco e torno all’inizio del nastro
- una volta esaurito tutto l’input, *accetta* se *w* è stato marcato
- altrimenti *rifiuta*

Abbiamo costruito un decisore; ora andiamo ad applicare la riduzione, usando il decisore appena creato per costruire una TM N che decide ATM.

Questa macchina N, su input \<M, w\>, dove M è una TM e w è una stringa:

- simula \<M, w\> sul nastro
- marca la fine destra dell’input con un simbolo
- lo copia sul nastro dopo il blank
- si simula M su w’
- se M accetta, si scrive qualsiasi carattere sulla prima parte del nastro ed *accetta* - altrimenti *rifiuta*

```
Dando in output <M, w>, avremo che l’ultima macchina accetta l’esatto opposto di quanto voluto;
```

abbiamo dimostrato che esiste un decisore tale da accettare non solo la stringa w ma anche tutte le altre stringhe e non modifica mai l’input; dunque ATM è deciso, ma è una contraddizione sulla base di quanto detto. ATM può quindi dirsi indecidibile.

3) Se A ≤m B e B è un linguaggio regolare, dobbiamo verificare se A possa essere anch’esso un linguaggio regolare. Però semplicemente si potrebbe avere il caso in cui B comprende già tutte le stringhe di A ed A sia non regolare.

A tale scopo facciamo l’esempio di avere A = {0n1n \| n \>=0} e B = {1}. Dato che sono entrambi decidibili, si ha semplicemente la costruzione per entrambi di una TM che simula sul nastro sulla 274 stringa w ed accetta qualora riconosca esattamente il linguaggio posto da A e da B. Notiamo inoltre che B riconosce tutte le stringhe di A e B è regolare; A invece non lo è.

Si dimostra quindi che B risolve tutti i problemi di A, ma ciò non implica che A sia necessariamente regolare.

4) Essendo A un linguaggio decidibile, anche ATM lo è e similmente ETM è indecidibile. Dobbiamo quindi dimostrare che non esiste una funzione che passando per il test del vuoto decide il linguaggio di A. Verificando il funzionamento di A, intesa con una TM M:

M = Su input w, dove w è una stringa:

- se w appartiene al linguaggio, quindi a Ʃ\*, accetta
- se w non appartiene al linguaggio, *rifiuta*

Convertiamo quindi ad una funzione di riduzione f che ragiona in questo modo:

M’ = Su input \<M, w\> dove M è una TM e w è una stringa:

- prendendo in input la macchina precedente, dovremmo accettarne almeno una stringa e quando M accetta, *accetta*
- altrimenti *rifiuta*

In output riceveremmo una macchina decisore M1 che decide se esiste almeno una stringa, rispetto alla macchina precedente. Siccome ETM misura il test del vuoto, ciò significa che il linguaggio deve essere vuoto e deve esistere una funzione di riduzione che accetta quando il linguaggio sia vuoto; noi tuttavia abbiamo dimostrato che il linguaggio non può essere vuoto, ma accetterebbe come visto a lezione ETM. Siccome la decidibilità non è affetta dal complemento, non esiste la riduzione e il linguaggio è indecidibile.

5) Qui dobbiamo mostrare due cose:

- A è Turing-riconoscibile
- A ≤m A

Partiamo col mostrare che A è ridotto da A; questo perché, se ciò accade, A è Turing-riconoscibile, allora anche A lo è. Essendo che sia il complementare che il normale linguaggio sono Turingriconoscibili, allora A è decidibile.

Verificando il funzionamento di A, intesa con una TM M:

M = Su input w, dove w è una stringa:

- Eseguiamo M su x. Se tale stringa appartiene ad A, *accetta*
- Se tale stringa non appartiene ad A, *rifiuta*

Abbiamo quindi un decisore per A; vogliamo quindi dimostrare che anche A ha un decisore e che quindi accetti le stringhe opposte.

Come tale, costruiamo una TM W su input \<M, w\>:

- esegue \<M, w\> sul nastro
- se trova un input w, *accetta*
- altrimenti *rifiuta*

Ora siccome evidentemente:

![Image on page 275, not described yet](images/f5648cf2f250.webp)

equivalentemente:

![Image on page 275, not described yet](images/c81caab9c846.webp)

Avendo dimostrato l’esistenza dei decisori per il complemento e anche per le stringhe normali, vediamo che se esiste una stringa appartenente ad A, equivalentemente la stringa non viene accettata da A e vale anche il contrario. Pertanto, per ogni n, A è decidibile.

![Image on page 276, not described yet](images/2bee98d17f2e.webp)

a) Si considera una TM M che su un input qualsiasi riconosca una CFG. Per fare ciò passiamo per mezzo della forma normale di Chomsky.

Se è tale, sappiamo che viene generata con una stringa di lunghezza k in (2k – 1) passi.

Avendo infatti una TM M:

M = Su input \<G, w\>, dove G è una CFG e w è una stringa (non terminale)

- Creare una grammatica equivalente H in una a forma normale di Chomsky da G
- Si considera n; se n=0, allora la derivazione sarà fatta con un solo passo, altrimenti si controllano tutte le derivazioni con 2n – 1 passi
- Si accettano tutte le derivazioni che contengono la stringa w, altrimenti si *rifiuta* b) In merito invece all’indecidibilità, prima mostriamo un decisore per questa grammatica, mostrando per contraddizione che MINCFG è decidibile quando sappiamo che non dovrebbe esserlo. Partiamo dalla macchina sopra descritta.

Similmente, costruiamo il complemento della macchina appena descritta, tale che:

Su input \<G\>:

- Si costruisce la stessa grammatica, aggiungendo al posto di G la grammatica G’ e si aggiunge una nuova regola terminale
- Si manda in output \<G’, A\>

Ciò significa che tutte le stringhe del complementare e della grammatica attuale fanno parte del linguaggio; a noi, tuttavia, interessa solo una porzione ridotta, in particolare quella della forma normale di Chomsky.

Pertanto, il linguaggio è indecidibile, sempre per contraddizione

*Tutorato 6*

1) Decidibilità

```
L = {a, b, abba}
```

L(A) = Derivato di A, ε, bba (Esempio dello shuffle)

L1 = a1 a2 a3

L2 = b1 b2 b3 a1 b1 a2 b2 a3 b3 a b a (caso XOR) w TM → Algoritmo (Capire in anticipo cosa un PC può o non può fare)

Tre possibili comportamenti:

1) accetta

2) rifiuta

3) loop

Si fa l’esempio di un grafo della matematica discreta:

(partendo da un vertice e mettendo due nodi, 2/5 e 7/11 come archi)

Discutiamo la *decidibilità* e tutte le proprietà, sapendo di avere una risposta:

1) \<B, w\>

2) \<B\> ε-NFA

3) \<B\> RE

4) L(A) = ∅

5) L(A) = L(B)

1) ALLDFA {\<A\>\|A è un DFA tale che L(A) = sigma\*}.

Mostrare che ALLDFA è un linguaggio decidibile.

ALLDFA = {A1, A2, A3, ...}

```
Ai = {Qi, qi, δi, Fi, ∑i}
```

Goal: TM, Ai

Opzione 1): Ai, ∑i

```
∑i = {a, b, c, …}
```

Possiamo prendere una parola da dare in input all’automa: abc → Ai (*accetta* oppure *rifiuta* (perché non accetta la parola nel linguaggio))

Esiste un wi che non appartiene L(Ai) e quindi Ai appartiene ad ALLDFA, quindi costruendo costruendo un automa che accetta tutto.

*Esercizio 1*

1) A, L(A) = ∅ è decidibile

```
2) ALLDFA = {<A>, L(A) = ∅}
```

3) I linguaggi regolari sono chiusi rispetto all’operazione di complementare.

AI → Ai

Basta prendere tutti gli stati accettanti e diventano non accettanti, invertendo il tutto. Questo si può fare in un tempo finito.

Infatti, alla macchina di Turing si danno in pasto tutti gli stati accettanti.

```
Partendo da Q = {Q0, Q1, Q2}
```

E si scorre F = Q2 in un tempo finito

Partendo dal complementare, verifichiamo se il linguaggio accetta o meno il vuoto.

Informalmente:

Ai → Ai → L(Ai) = ∅

AL è un DFA (perché ha tutte le stringhe)

*Esercizio 2*

```
SREX = {<R, S> | R, S sono espressioni regolari tali che L(R) è sottoinsieme L(S)}
```

L(R) ⊆ L(S) tale che tutte le stringhe di L(R) stiano in L(S).

*Goal*: Dimostrare che SREX è decidibile.

*Opzione 1*:

RE → ε-NFA → DFA

Converto R → DFA *R* → L (DFA R)

Converto S → DFA *S* → L (DFA S)

![Formula, read automatically: ∃ wi ∃ L(R) tale che wi ∉ L(S)](images/bc03790b7950.webp)

```
N = {1, 2, 3, 4, 5 …}
```

Se un numero sta nei pari, non è detto sia finito.

Se L(R) ⊆ L(S) ogni stringa ∈ L(R), wi ∈ L(S).

Avendo due insiemi A e B (tutto regolare cit.)

1) se A ⊆ B → A ∩ B = A (perché prendiamo solo gli elementi in comune)

2) RE → ε-NFA → DFA (è finito, prima o poi termina)

3) L(A) = L(B) è decidibile

4) L(A) ∩ L(B) è decidibile

TM Informale

1) R, S (due ER in input)

R, S → A, B (posso farlo in un tempo finito)

2) DFA A ∩ B (per ogni linguaggio regolare sta un DFA e viceversa) = C

3) L(A ∩ B) = L(A)

Tutto permette di risolvere il problema in tempo finito

*Esercizio 3*

```
A εCFG = {G | G è CFG che genera la parola vuota}
```

Mostrare che CFG è decidibile. 1)

G → CNF

Il problema è decidibile perché applicando le derivazioni di Chomsky, prima o poi finisce e si arriva alle regole terminale.

Se il linguaggio genera la parola vuota, allora avremo almeno una produzione.

2)

S → ε

Si converte la CFG in Chomsky e, facendolo riconoscere ad un automa, dopo un certo numero di passi finisce. Se la regola S → ε è presente, accetta, altrimenti rifiuta.

*Se la grammatica non è in CNF, va in loop?*

*Esercizio 4*

```
E TM = {M | M è una TM tale che LM = ∅}
```

Mostrare che ETMC è Turing-riconoscibile

TM\* una TM che prende in input altre TM

In realtà sono tutte stringhe che accettano altre stringhe,

ETM = L TM1, TM1, …

TMi, ∑i non accetta nessuna stringa

Se noi diamo una qualsiasi stringa i-esima, ogni suo risultato va in R (Reject) oppure va in loop. ETMC = {TM1’, TM2’

TMi’, ∑i’ ed esiste almeno una wi appartenente a ∑i’

L(TMi’) ≠ vuoto

Esiste almeno una stringa appartenente all’alfabeto tale che TMi’ accetta wi’

1) TM

2) TMC

La macchina può andare in loop perché è Turing-riconoscibile; non sappiamo se sarà il vuoto o meno, ma potrebbe non esserlo

Prendiamo quindi la TM, definiamo il complementare e si inizia a provare.

Basta quindi mi esista almeno una procedura.

Se va in loop comunque va bene perché accetta almeno una parola vuota, ma a noi va bene perché è Turing-riconoscibile.

*Turing Machine con alfabeto binario*

```
∑ = {0, 1}
M = {0, 1, |_|}
```

Dobbiamo quindi avere altri linguaggi Turing-riconoscibili su ∑ = {0, 1} che possono avere un simbolo di nastro maggiore.

```
Per esempio M {0, 1, |_|, *, z, …}
```

Si citano le TM multinastro che per spostare la testina aumenta il numero di simboli.

```
∑ = {a, b}  M = {a, b, a*, b*}
```

Possiamo quindi prendere una TM ordinaria e trasformarla in una che riconosce più simboli, diciamo.

Quindi una TM che ha meno capacità viene per forza rispettata da quella che ha più capacità in termini computazionali.

Prendiamo ad esempio:

```
P = {0, 1, |_|, *, @, …}
```

\|P\| = K

Serviranno 2K codifiche binarie.

Quindi decidiamo noi come si dispongono i simboli e cosa accettano di volta in volta.

Se infatti prendiamo una TM con input: w1w2w3

La codifica binaria aggiunge dei simboli e:

C(w1) C(w2) C(w3)

Sul nastro quindi, avendo un blocco di simboli sull’input e ammettiamo, su una generica posizione i-esima, di essere nella precedente. Ammettiamo che per riconoscere noi scorriamo; se ciò accade per *k* posizioni, l’elemento che noi conosciamo, possiamo riconoscere la codifica binaria del simbolo che ci interessa, scorrendo *k* volte e abbiamo letto quindi la parola. Ci spostiamo a sinistra di *k* posizioni, torniamo indietro e rimodifichiamo le parole una alla volta riscorrendo tutto il nastro, delle corrispettive *k* posizioni.

Partendo da una certa, partendo da un punto, saremo di nuovo nella posizione precedente, ma avanti di uno, per l’introduzione di tutti i simboli.

Quindi su un nastro noi ci scorriamo tutte le posizioni e ammettiamo, con l’introduzione del nuovo simbolo, di essere un simbolo più avanti.

Ritornando indietro rispetto alla scrittura, si sarà sull’ultima cella della parola corretta. Quindi l’idea è che accettando le k computazioni, shiftiamo di un simbolo e scorrendo accettiamo anche il nuovo simbolo. 2\*k è quando si muove alla testina, 2K è il numero di simboli

![Image on page 280, not described yet](images/506a08f0c074.webp)

a) Immaginando di avere un DFA che agisce in modo finito con due testine, allora prendendo il problema in questione, immaginiamo di avere appunto in input su TM M:

M = Su input \<M, x\> dove M è una TM e x è una stringa:

1) Essendoci due testine indipendenti, certamente lavoriamo sullo stesso input ma ha senso lavorare con due nastri, di cui uno di input e uno vero e proprio su cui si scorre, quindi binastro.

2) La testina del primo muove sul nastro di input e, così facendo, verifica l’input in sé, tale da capire se possa essere codificato ed interpretato correttamente; se non viene riconosciuto *rifiuta*

3) Sul secondo nastro scorriamo e copiamo tutto l’input del primo, tale che se il primo si blocca similmente succede anche al secondo.

4) Se il primo arriva alla fine della computazione senza errori, similmente, anche il secondo lo sarà. Se ciò avviene, *accetta* la computazione in un numero finito di passi. b) Ragioniamo per contraddizione e ammettiamo possa esistere un decisore. Come prima, occorre ragionare con due nastri e verificare se in almeno uno di questi esiste una stringa; nel qual caso rifiuta (dato che deve essere il linguaggio vuoto), altrimenti accetta.

Dunque, immaginando di avere

T = Su input \<M\>

- Esegue M su input w
- Controlla se esiste almeno una stringa non vuota sul nastro, se ciò avviene *rifiuta*
- Scorre fino alla fine il nastro di input copiando sull’altro nastro la configurazione; se ciò avviene fino alla fine senza interruzioni, *accetta*.

Tuttavia, il linguaggio di partenza è indecidibile e non può esistere un decisore.

![Image on page 280, not described yet](images/a649f92bea4e.webp)

Per mostrare che il problema è indecidibile, dimostriamo che esiste un decisore per questo linguaggio. Dunque, devono essere uguali e avere entrambe stringhe non vuote.

Nel caso di uno dei due, prendiamo la configurazione e in base al linguaggio, A si muove considerando tutti e 4 simboli di input, presi dalla stringa *w*. Se arriva effettivamente ad uno degli stati accettanti, normalmente accetterà; usando una funzione di riduzione su \<M, w\>:

- Esegue la macchina M su w
- Controlla che ogni input sia nelle quattro transizioni accettate
- Si sposta fino alla fine, dato che la stringa deve essere sempre non vuota e non può fermarsi - Se effettivamente si ferma in uno degli stati d’arresto indicati, allora *accetta*
- Se non arrivasse ad un’accettazione, similmente, la macchina continua a computare, possibilmente andando in loop; se la stringa è vuota non esiste una forma di accettazione da M a w. Ciò significa 280 che il linguaggio è uguale al vuoto e arriva ugualmente all’accettazione

Già da qui si avrebbe una contraddizione; in entrambi i casi, sapendo che il linguaggio è indecidibile, non può esistere un decisore. Dunque, EQ2DIM-DFA è indecidibile.

![Image on page 281, not described yet](images/6ba6db12e58f.webp)

Immaginiamo di costruire una TM che descrive questo problema. Dunque, la macchina M su input x:

- Se x = 1, è caso base e accetta
- Se x è pari allora x = 3x + 1
- Se x è dispari, allora x = x/2
- Si continua ripartendo dal controllo iniziale

L’idea è che potenzialmente la macchina si fermerà, trovando la computazione corretta; in uno scenario più realistico, andrà spesso in loop. Infatti, per poter garantire se esista o meno una risposta al problema, si può ipotizzare di utilizzare una riduzione che, in un certo momento, capisca se il problema computazionalmente ha senso e capire se rappresenta una contraddizione.

Infatti, una funzione f su input \<M, w\>:

- Prende l’input iniziale su M
- Esegue M su w sulle condizioni dette prima
- Se M non accetta, continua ad eseguire sulle condizioni di prima e la macchina andrà sempre in loop

Dando in output M, la macchina andrà in loop e il decisore arriverà, in un tempo non-deterministico, eventualmente ad una soluzione. Quindi, o si trova una stringa che non sta nel linguaggio o non si trova nulla.

*Sia C = {\<M\>\| M è una TM a due nastri che scrive un simbolo non vuoto sul suo secondo nastro quando* *viene eseguito su un input}. Mostra che ATM si riduce a C. Assumi per motivi di contraddizione che TM R* *decida C. Costruisci un TM S che usa R per decidere ATM.*

S = "Su input \<M, w\>:

1. Utilizzare M e w per costruire il seguente TM Tw a due nastri.

Tw = "Su qualsiasi input:

1. Simulare M su w usando il primo nastro.

2. Se la simulazione mostra che M accetta, scrivi un simbolo non vuoto sul secondo nastro.

2. Eseguire R su \< Tw\>per determinare se Tw scrive mai un simbolo non vuoto sul suo secondo nastro.

3. Se R accetta, M accetta w, quindi accetta. Altrimenti, rifiuta".

![Image on page 281, not described yet](images/5ec4dfa5fe07.webp)

Immaginiamo di eseguire una TM M sulla CFG indicata, allora:

- Scorre il nastro seguendo le derivazioni della CFG
- Se abbiamo una derivazione con k passi, accetta regolarmente, altrimenti rifiuta

Se l’input è effettivamente ∞, allora:

- Se M scorre su L\<G\> e trova che k = ∞, allora accetta, altrimenti rifiuta

Per fare ciò, essendo una grammatica context-free, deve essere progettata in modo tale che le derivazioni siano ricorsive e dunque si generi un loop di k volte, corrispondente ad infinito.

Se effettivamente k sarà uguale al numero di volte indicato, allora *accetta*, altrimenti *rifiuta*

Nel caso di un linguaggio decidibile, siamo in presenza di un loop finito e quindi di un linguaggio non regolare, tale che il loop sia visto come un pumping su *k*.

![Image on page 282, not described yet](images/96247154c391.webp)

Essendoci più 1 che 0, allora in presenza di un linguaggio CF sarà accettato da un DFA in condizioni di una grammatica che accetta un linguaggio. Tale DFA scorre tutti gli stati usando i simboli presenti; immaginandolo attraverso il PL per CFL allora esisterà sempre un pumping tale che le due parti non vuote rimangano tali e le computazioni siano finite.

Dunque, essendo una TM T che esegue su input \<M, w\> e se accetta per computazioni finite quella particolare stringa, allora *accetta*, altrimenti *rifiuta*.

![Image on page 282, not described yet](images/840ad57e100d.webp)

![Image on page 282, not described yet](images/908f3e438592.webp)

![Image on page 282, not described yet](images/6e8860431a65.webp)

![Image on page 282, not described yet](images/36cf8f2bfe67.webp)

![Image on page 282, not described yet](images/1275d6917854.webp)

![Image on page 283, not described yet](images/da83a3839d43.webp)

![Image on page 283, not described yet](images/9af4c8453129.webp)

![Image on page 283, not described yet](images/1b75c90145d2.webp)

a) Dobbiamo partire da una CFG che usa A in ogni derivazione. Quindi semplicemente, su una CFG che comprende la forma G/A, cioè tale che ogni regola contiene A:

M = Su input \<G, A\> dove G è una CFG ed A è una regola non terminale:

1) Crea una CFG G/A dove sappiamo che appare ad ogni regola

2) Verifica che ogni regola la contenga e la toglie, lasciando l’input w alla fine con tutte le stringhe tranne che

3) Se abbiamo tolto tutte le A e la grammatica non contiene stringhe (dato che devono comprendere per forza A tutte le derivazioni), allora *accetta*, altrimenti rifiuta.

L’idea è quindi che A sia non terminale, in questo modo la macchina continuerà a cercare ed “eventualmente” arriva ad una soluzione. In altri casi, se la grammatica G non comprendesse A perché non necessaria, continuerà ad avere derivazione e togliendo regole, potremmo non terminare mai il controllo. Pertanto, NECESSARYCFG è Turing-riconoscibile b) Per dimostrare che NECESSARYCFG è indecidibile, ammettiamo esista una funzione di riduzione *f* che prende in input una TM M sulla grammatica G

Quindi f:

1) Comincia a creare delle regole del tipo:

S → A

A → ε

Poi, incrementalmente, creerà regole del tipo

A → Aa

Ad un certo punto, per il principio della leftmost derivation, arriverà ad una derivazione che comprende una A tante quante sono le derivazioni

2) Se ciò avviene la macchina M esegue su questa e se accetta, *accetta*, altrimenti *rifiuta*

È evidente che A è inutile per ogni regola; semplicemente riotterremmo le stesse derivazioni, ma senza la A. Inoltre, abbiamo trovato un decisore, in contrasto con l’indecidibilità presente.

Pertanto, NECESSARYCFG è indecidibile.

![Image on page 283, not described yet](images/df57aa68df59.webp)

a) Se ammettiamo tali condizioni, ci aspettiamo di essere in CNF; pertanto, si compirà una derivazione in 2n – 1 passi partendo da n = \|w\|.

Infatti, immaginando una TM M che su input *G* una grammatica in CNF e sulla stringa *w*:

- Converto la grammatica presente in CNF
- Se n = \|w\| diventa n = 0 per ogni derivazione singola, allora tutte le regole singole sono necessarie e composte esclusivamente da elementi unitari; altrimenti si controllano le derivazioni con 2n – 1 283 passi.
- Se si accettano tutte le derivazioni, la grammatica è corretta e si *accetta*, altrimenti si *rifiuta*

Dato che potenzialmente nella ricerca delle derivazioni si potrebbe andare in loop, allora il linguaggio è Turing-riconoscibile. b) Supponendo che il linguaggio sia indecidibile, immaginiamo di comporre una funzione di riduzione che prende in input la CFG G e la costruisce con una funzione di riduzione:

1) Sull’input della grammatica G, costruiamo una nuova regola terminale per ogni produzione di G’

2) Eseguiamo la TM M su G e se alle derivazioni di M si ha una w, *accetta*

3) Se M rifiuta, *rifiuta*

4) Se G aggiunge correttamente ogni regola terminale, allora *accetta* raggiungendo uno stato di accettazione, altrimenti rifiuta

Siccome possiamo accettare qualsiasi stringa che sia presente nel linguaggio, ciò dimostra che la macchina si ferma anche per tutte le regole che possono non essere derivate da G, perché a noi basta aggiungere i simboli terminali; per queste considerazione e dato che ATM ≤m MINCFG e ATM è indecidibile, allora MINCFG è indecidibile.

#### Esercizi Problemi P/NP

*Dal file 19-esercizi* *“Colorare” i vertici di un grafo significa assegnare etichette, tradizionalmente chiamate “colori”, ai vertici* *del grafo in modo tale che nessuna coppia di vertici collegati da un arco condivida lo stesso colore. La figura* *seguente mostra un esempio di colorazione di un grafo con 10 vertici che usa 3 colori (rosso, verde, blu).*

![Image on page 285, not described yet](images/17f75aabb10c.webp)

*Chiamiamo 3-COLOR il problema di trovare, se esiste, una colorazione di un grafo che usa 3 colori diversi.* *Dimostrate che 3-Color è un problema in NP nel modo seguente:*

1) *definite com’è fatto un certificato per 3-COLOR*

2) *definite un verificatore polinomiale per 3-COLOR*

1) L’idea della dimostrazione è di avere un’informazione che capisca se i nodi vicini siano connessi e siano di un colore diverso rispetto al nodo attuale; tanto basterebbe, dato che letteralmente ad ogni nodo sono connessi almeno tre nodi e ciascuno di questi ha un colore diverso rispetto al nodo attuale (tra loro possono anche avere valore uguale).

Ciò rappresenta il concetto di certificato per questo particolare problema.

2) Consideriamo poi il verificatore V

V = Su input \<G, c\>

1) Controlla se il nodo attuale appartiene al vettore dei nodi, tale che sia connesso ai vicini 2) Controlla se G contiene tutti i nodi di C

3) Se il nodo appartiene a G ed è di diverso colore, allora continua ciclicamente a testare

4) Se tutti accettano, *accetta*, altrimenti *rifiuta*

*Considerate il seguente problema, che chiameremo SubsetSum: dato un insieme di numeri interi S ed un* *valore obiettivo t, stabilire se esiste un sottoinsieme S’* ⊆ *S tale che la somma dei numeri in S’ è uguale a t.* *Esempio: se S = {4, 11, 16, 21, 27} e t = 25, allora il sottoinsieme S’ = {4, 21} \`e una soluzione di SubsetSum* *perché 4 + 21 = 25.*

*Dimostrate che SubsetSum è un problema in NP nel modo seguente:*

*1) definite com’è fatto un certificato per SubsetSum*

*2) definite un verificatore polinomiale per SubsetSum*

1) Il certificato è il sottoinsieme stesso, dato che abbiamo un insieme di numeri e dobbiamo poi capire se appartengono all’insieme dei numeri completo.

2) L’idea di verificatore in tempo polinomiale è la seguente per V:

V = Su input \<\<S, t\>, c\>:

a. Controlla se c è una collezione di numeri la cui somma è t b. Controlla se la somma S contenga tutti i numeri c. Se entrambi passano, *accetta*, altrimenti *rifiuta*

![Image on page 286, not described yet](images/56842fee88d9.webp)

Un algoritmo in tempo polinomiale A che risolve il problema è così composto:

M = “Su input \<a, b, c, p\> dove a, b, c, p sono 4 interi binari:

1) Si calcola x = a mod p inizializzando y ad 1 ed i a 0.

2) Per b = bn bn-1 … b1 b0 si esegue per n + 1 volte

3) Se bi = 1, allora y = y \* x mod p; x = x2 mod p; i = i + 1

4) Se y ≡ c(mod p), *accetta*, altrimenti *rifiuta*

L’esecuzione dell’algoritmo ha tempo O(n), pertanto esegue linearmente.

![Image on page 286, not described yet](images/758c18c717dd.webp)

Siccome dobbiamo realizzare delle permutazioni tali che p e q siano delle permutazioni fino a *k* per un certo numero di iterazioni *t*, allora sappiamo che eseguiremo rappresentazione binarie.

Pertanto, qt può essere scritto come: qt = qx\_0 2^0 … qx\_n 2^n

Da questo si calcola q2\*j dove j = 1, 2, … log(t), essendo una cosa esponenziale.

Pertanto, la sostituzione dei valori impiega un’iterazione almeno logaritmica, moltiplicata per un fattore di scala, quindi almeno O(k\*log(t)). In conclusione, anche qui, siamo in un problema polinomiale

![Image on page 286, not described yet](images/a7ca574ff42f.webp)

Una clique/cricca indica che per ogni coppia di vertici, esiste un arco che li collega.

L’dea è che per mostrare che il grafo sia di questo tipo, certamente abbiamo bisogno di triple di vertici riconosciute da una TM, la quale si adopera capendo per ogni arco, se ne esistono almeno 3 a lui connessi. Quindi, abbiamo:

A = Su input G\<V, E\>, indicando V un set di vertici e con E una serie di archi:

1) Per ogni tripla di vertici, si controlla se esistono tre archi a lui accoppiati

2) Se per una esiste, si continua per ciascuna di queste.

Il tempo di esecuzione è almeno E per il numero di archi e v3 avendo almeno una quantità cubica di vertici da controllare; pertanto, il tempo totale è O(\|V\|3\|E\|).

Dal file 20-esercizi NP-Completi:

![Image on page 287, not described yet](images/74f7a9881d39.webp)

1) Abbiamo dimostrato in precedenza che il circuito Hamiltoniano è in NP. Dato che in uno quasi-

Hamiltoniano è la stessa cosa meno un vertice, riscriviamo estensivamente la dimostrazione articolando: N = Su input \<G, s, t\> dove G è un grafo quasi-hamiltoniano, “s” è un insieme di nodi e t è il certificato:

- prendiamo una lista di numeri, che rappresenta i nodi del grafo
- si controlla per le ripetizioni nella lista, se ne viene trovata una si rifiuta
- si considera che s parta dal primo numero p1 e t vada fino a pm – 1, dato che non considero l’ultimo vertice nell’attraversamento degli archi
- per ciascun arco tra 1 ed m – 2 si controlla se \<pi, pi+1\> induttivamente sia un arco di G. Se ciò accade, tutti i test sono passati

Il ciclo che si genera non include nessun nuovo vertice, infatti ognuno avrà almeno grado 1.

Non sappiamo per certo in quanto tempo polinomiale accada; alcuni sono confonti lineari e sappiamo viene verificato in un tempo al più polinomiale; la selezione stessa potenzialmente è un problema non deterministico.

2) Per rappresentare la struttura del circuito quasi Hamiltoniano come problema NP-Hard, dobbiamo provare che tutti i linguaggi in NP sono riducibili in tempo polinomiale con il problema del circuito quasi Hamiltoniano. L’idea quindi del circuito hamiltoniano è di costruire un grafo G sulla base degli n vertici, per una certa costante k; ne aggiungerà almeno k – 1, ciascuno connesso a tutti gli altri. Dato che il circuito hamiltoniano comprende tutti gli archi, rimarrà sempre almeno un vertice di grado 1 ad ogni computazione polinomiale, considerabile per il circuito Hamiltoniano completo come ciclo a sé stante, continuando a computare.

In particolare, data questa ultima considerazione, matematicamente descriviamo:

```
G’ = ({v1 , … , vn} ∪ {v1’ , … , vn’}    e  E ∪ {(vi, vi’ | 1 ≤ i ≤ n}
```

ogni vertice visiterà tutti gli altri con un ciclo vi – vi’ – vi (perché almeno un vertice fa ciclo con sé stesso). Pertanto, il grafo è quasi-hamiltoniano se e solo se G è Hamiltoniano, togliendo il vertice in più.

Se ciò avviene, da in output SI altrimenti manderà in output NO. *oppure*

Per completare la prova, dobbiamo dimostrare che è NP-Hard, usando la riduzione di un altro problema NP-completo, in questo caso, sfruttando la riduzione per mezzo del problema del circuito Hamiltoniano. Dobbiamo, come per il caso precedente, partire da un grafo che chiamiamo G.

Per ogni insieme di vertici, si aggiunge almeno un vertice per ogni iterazione in G

Voglio dimostrare che G ha un circuito hamiltoniano se e solo se H ha un circuito quasi-hamiltoniano.

- Supponiamo che G abbia un circuito hamiltoniano. Aggiungo un vertice senza collegargli nessun arco. Il sottografo certamente contiene un circuito hamiltoniano e raggiungiamo tutti i vertici meno uno. Questo vertice verrà aggiunto successivamente in un ciclo da H, tale che esso colleghi tutti i vertici e sia considerabile sottoinsieme del precedente (quindi H contiene un ciclo con tutti i vertici considerando anche il vertice tralasciato da G).
- A queste condizioni, G contiene per forza tutti i vertici ed H contiene a sua volta tutta una serie di vertici più quello che non fa parte del ciclo di G. Le due condizioni, come richiesto, vanno di pari passo, affinché G sia hamiltoniano se e solo se H è quasi hamiltoniano.

Dato inoltre che H è praticamente una copia di G, ma solo dei vertici utili (compreso il vertice mancante per G), si ha la correttezza della prova. Inoltre, affermiamo che dato l’insieme di vertici di partenza, la riduzione è corretta, avendo che l’assegnazione di vertici e archi cresce di un fattore costante, nonostante la loro ricerca sia impiegata in tempo lineare. Quindi, anche la riduzione è corretta, dato che il vertice è isolato. Alla luce di tutti questi fatti, anche il problema del circuito quasi-Hamiltoniano è NP-Completo.

![Image on page 288, not described yet](images/bc568ec459fc.webp)

1) La dimostrazione di un verificatore V per SUBSET-SUM è articolata in questo modo:

Il certificato è il sottoinsieme stesso, dato che abbiamo un insieme di numeri e dobbiamo poi capire se appartengono all’insieme dei numeri completo.

L’idea di verificatore in tempo polinomiale è la seguente per V:

V = Su input \<\<S, t\>, c\>, tale che c è una collezione di numeri (certificato), S è l’insieme di tutti i numeri, c è il certificato: a. Controlla se c è una collezione di numeri la cui somma è t b. Controlla se la somma S contenga tutti i numeri c. Se entrambi passano, *accetta*, altrimenti *rifiuta*

Non sappiamo per certo in quanto tempo polinomiale accada; la selezione stessa sugli insiemi e la determinazione dei due sottoinsiemi verificatori potenzialmente è un problema non deterministico. Quindi SUBSET-SUM è un problema in NP.

2) Per rappresentare la struttura di SUBSET-SUM/SS come problema NP-Hard, dobbiamo provare che tutti i linguaggi in NP sono riducibili in tempo polinomiale con SETPARTITIONING/SP.

Quindi, abbiamo a che fare:

- per SS un unico insieme tale che la somma sia t
- per SP due insiemi tali che la somma complessiva del primo sia uguale a quella del secondo

Per rappresentare SS prendiamo quindi due insiemi e affermiamo che per entrambi, la somma deve essere uguale a t. Definiamo quindi per l’insieme S1 un insieme Snew a 2t – s, dove s rappresenta la somma degli elementi di S1. In questo modo, S1 e Snew rappresentano due partizioni che sommano a *t*.

Usando la riduzione, se Snew può essere di volta in volta partizionato in una serie di insiemi che contengono 2t – s, significa che avremo sempre che Snew è la somma di tutti i numeri interi delle due partizioni che contiene tutti i numeri delle due sottopartizioni.

Quindi, le istanze buone, intese come somme delle sottopartizioni, vengono sommate ad una sola (SS), ma è tale anche che la somma delle due sia spezzabile in due partizioni separate (SS), che è quello che vogliamo realizzare in tempo P.

II/Secondo/2 Appello 2021 – Seconda Parte

![Image on page 289, not described yet](images/506a5f5b7c20.webp)

Per dimostrare che 4DESTRUCTION/PB è NP-Hard, dobbiamo dimostrare che è NP e che è riducibile attraverso l’idea del circuito hamiltoniano.

Descriviamo il certificato per questo problema, tale che si abbia SI in tempo polinomiale.

Esso deve verificare le seguenti condizioni:

- l’insieme dei ciottoli p deve essere collegato ad ogni vertice v
- per ogni vertice, verifica se esiste un arco collegato
- esiste almeno un ciottolo che contiene un sassolino, mentre tutti gli altri non ne contengono nessuno

Dovendo esaminare a coppie i vertici del grafo in PB si ha che la verifica viene eseguita in tempo polinomiale. Per dimostrare che PB è NP-Hard si deve descrivere un algoritmo per risolvere PB attraverso l’uso del Circuito Hamiltoniano/HAMPATH/HM e dimostrare che la riduzione è corretta, tale da trasformare istanze buone di HM in istanze buone di PB e dimostrare che l’istanza è corretta.

Partendo dal circuito hamiltoniano H, sappiamo che esso deve avere tutti i vertici collegati in un ciclo esattamente una volta. Supponiamo quindi che per ogni vertice si abbia almeno un sassolino, tranne un vertice che ne presenta 2, cioè p(v) = 2.

Se abbiamo una riduzione, quindi, l’istanza buona S deve verificare che ogni singolo vertice sia connesso agli altri e che presenti almeno un sassolino; se ciò accade siamo all’interno di un circuito hamiltoniano. Detto ciò, è possibile che, aggiungendo all’ultimo vertice percorso un sassolino, siamo in un’istanza buona di HM.

Se invece vogliamo verificare se l’istanza S’ sia buona per PB, allora prendiamo l’ultimo vertice, che presenta un grado di pebbles/sassolini uguale a 2. Allora è possibile, verificare, togliendo dall’ultimo vertice il sassolino in più e verificando che tutti gli altri vertici contengano un solo sassolino; nel qual caso, abbiamo percorso tutto il ciclo e correttamente abbiamo che si ha un circuito hamiltoniano.

Per verificare la correttezza dell’algoritmo rispetto all’idea iniziale, si ripercorre tutto il circuito, lasciando un solo sassolino all’ultimo vertice e togliendo tutti gli altri con la verifica hamiltoniana.

Se abbiamo che il vertice utilizzato era lo stesso di partenza (indichiamo il vertice u che discutevo prima e v quello attuale dopo l’ultimo ciclo), tale che u = v, allora abbiamo un circuito hamiltoniano che arriva nello stesso punto in cui iniziava il pebble.

Quindi, tutto viene eseguito in tempo polinomiale. Se avessimo anche solo un vertice di troppo o rimanesse un sassolino, correttamente non si avrebbe più un circuito hamiltoniano e neanche il pebble sarebbe risolto. Dunque, PB è un problema NP-Completo e può essere correttamente ridotto ad H.

IV/4/Quarto V/5/Quinto Appello 2021 – Seconda Parte

![Image on page 290, not described yet](images/9a824e1f93e5.webp)

a) Per dimostrare che CONSTRAINED-4-COLOR/C4C è in NP deve esistere un verificatore in tempo polinomiale. Tale verificatore, prendendo in input il grafo G, l’insieme dei colori proibiti *f* e l’insieme di tutti i colori *c* verifica che:

- ogni vertice contenga un colore tra i 4 *f*
- verifica che ogni vertice sia collegato ad un vertice con un colore che non sia proibito per lui (come si vede, ai 4 colori accettati, corrispondo 4 colori proibiti), quindi controllando non stia in *c*
- controlla che tutti i vertici siano adiacenti ai colori permessi *(f)* e che le coppie di vertici adiacenti non contengano lo stesso colore (dunque a due a due non stiano in *c*); se tutti i test sono superati accetta, altrimenti rifiuta. Essendo una verifica fatta in tempo polinomiale, C4C sta in NP. b) Per dimostrare che C4C è NP-Hard, dimostriamo che si può usare C4C come istanza per risolvere k- Color/KC.

La riduzione deve prendere l’insieme dei colori buoni *f* che sta in C4C ed usarli per risolvere KC.

Dimostriamo quindi che:

- sia S un’istanza buona di KC. Allora è possibile associare ad ogni vertice un colore compreso in *f* in tempo polinomiale (in quanto i colori *f* fanno parte di *k*). Per fare ciò consideriamo un grafo G che duplica ogni singolo vertice e forziamo tutti i vertici duplicati ad un colore fisso (che sono i 4 colori di *f,* quindi per k=4). Aggiungendo ogni colore tra i 4 di *f* ad un vertice, otteniamo per certo un grafo in KC e con colori che vanno bene a C4C.
- sia S’ un’istanza buon di C4C. Tra tutti i colori di k, sappiamo che esiste il sottoinsieme che va bene (C1, … Cn) e l’insieme che non va bene (f1, … , fm). Dobbiamo verificare a coppie che i vertici adiacenti siano diversi dall’insieme *f*. Dato che ogni coppia di vertici ha colore diverso, verifichiamo che ogni coppia abbia un colore *c* diverso dal corrispondente colore proibito in *f*; siccome abbiamo usato 4 colori, alla fine si riduce ad un controllo polinomiale facendo in modo di verificare che ogni singolo vertice contenga esattamente 4 colori; se ciò avviene, abbiamo un’istanza corretta di C4C.

Il se e solo se si ha dato che, usando 4 colori, di sicuro fanno parte dei k e similmente, partendo da k colori, verifico che siano tutti diversi e ciò avviene avendo usato effettivamente 4 colori diversi in partenza. Pertanto, la riduzione è corretta ed è stata eseguita correttamente in tempo polinomiale.

![Image on page 291, not described yet](images/6331d719f871.webp)

![Image on page 291, not described yet](images/c35102b68db8.webp)

![Image on page 291, not described yet](images/54a83b6eca5f.webp)

![Image on page 291, not described yet](images/dfe77afcddb9.webp)

![Image on page 292, not described yet](images/8506f2bdee72.webp)

![Image on page 292, not described yet](images/caab753960cb.webp)

![Image on page 292, not described yet](images/f74228d0edef.webp)

![Image on page 293, not described yet](images/cdeef3123e27.webp)

a) 5COLOR è in NP in quanto esiste un certificato in tempo polinomiale. In pratica:

- per ogni vertice controllo di avere una coppia adiacente
- per ogni coppia di vertici controlla se hanno lo stesso colore

Se accetta entrambe le condizioni, esiste un certificato in tempo polinomiale. b) Usiamo il problema 3COLOR usando 5COLOR:

Questo è un problema risolvibile in tempo polinomiale, tale che:

- sia S un’istanza buona di 5C. Se abbiamo almeno, per il verificatore, ogni coppia di vertici conterrà un colore tra i possibili 5 esistenti, allora usando 5Color riusciamo a dire che esistono almeno 3 colori contenuti nell’insieme dei 5 possibili. Banalmente, mentre si assegnano i vertici p possibile verificare in tempo lineare che ciascuna coppia si a diversa e conterrà almeno 3 colori diversi - sia S’ un’istanza buon di 3C. Allora questi 3 colori per ciascuna coppia di vertici sono almeno contenuti in un’istanza buona di 5C. Certificando che le coppie sono tutte diverse tra di loro, risolviamo correttamente il problema.

![Image on page 293, not described yet](images/e1d0afbb1f3c.webp)

Immaginiamo esista un verificatore in tempo polinomiale. Esso controlla:

- che esista una serie di sottoinsiemi S
- che esista una serie di colori C
- che ciascun elemento di C sia colorato con colori diversi

Ciascuna verifica può essere eseguita in tempo polinomiale.

Descriviamo ora una riduzione polinomiale, trasformando SET-SPLITTING/SS in una subroutine di 3SAT. Abbiamo infatti in questo caso a disposizione un set di almeno 3 colori, simili ai valori di verità di SAT, nello specifico s1, s2, s3. Per trasformarla in CNF, almeno uno di questi valori dei colori deve essere diverso dagli altri due; pertanto, uno è a *false* e gli altri a *true*.

Dimostriamo la correttezza della riduzione:

- definiamo una istanza buona del problema, prendendo due sottoinsiemi disgiunti con un corrispondente set di valori di verità; esistendo almeno due set, gli elementi differiscono di tutti gli elementi in merito al colore, nello specifico descrivendo valori tutti veri o tutti falsi. Se il partizionamento riguarda correttamente due insiemi tali che ci siano dei valori disgiunti (veri e falsi, come detto, perché i colori devono essere diversi), allora la riduzione è corretta.

Essendo operazioni eseguite in tempo polinomiale, allora SET-SPLITTING è NP-Completo ed NP-Hard.

![Image on page 294, not described yet](images/960725adf58c.webp)

Proviamo SOLITAIRE è NP-Completo.

Dimostriamo che esiste un verificatore

- per ogni riga esiste una pietra specifica
- per ogni colonna esiste una pietra di un singolo colore

Se sono verificate entrambe le condizioni accetta, altrimenti rifiuta.

Per provare che SOLITAIRE è NP-Completo; provo a fare una riduzione con 3SAT.

Per ogni assegnamento delle pietre in riga colonna, quindi (i, j), esiste almeno una riga e colonna che possiede delle pietre e di un singolo colore. Una mossa porta a rimuovere la pietra di un colore almeno di una colonna, che sappiamo essere solo blu o rosse; se rimuoviamo una pietra, almeno un istanza di 3SAT possiede un letterale a vero, quindi vuol dire che rimangono, come altre due condizioni, almeno la pietra di un colore in una riga e dello stesso nella colonna.

Per ogni colonna, si ragiona prendendo *vero* e *falso*; se abbiamo un risultato *vero*, allora vuol dire che in riga e colonna esiste almeno una pietra di un colore e che a sinistra e a destra nella riga ci sono pietre o rosse o blu; se ciò avviene, allora, anche il risultato sarà vero se per una riga esiste una pietra a fianco di un altro colore. Similmente, se controllando un colore (ad esempio blu), mi accorgo che le assegnazioni vicine portano allo stesso colore, allora la condizione di diversità di colore ed unicità della pietra è falsa.

Pertanto, in entrambi versi, la cosa è soddisfatta.

Le istanze cattive del problema sono dato dal non rispetto delle due condizioni di pietra, unicità e colore; le istanze buone portano a *true* e assumono che il problema sia risolvibile.

Essendo due condizioni false e una vera, allora il problema è ridotto correttamente.

![Image on page 294, not described yet](images/5805555dd4f5.webp)

Immaginiamo di avere un verificatore che opera in tempo polinomiale. Esso dovrà far rispettare al problema alcune condizioni:

Il verificatore V su input \<c, d\>, dove “c” è l’insieme delle carte e “d” è l’insieme delle direzioni:

1) piazza le carte in tutte le direzioni

2) controlla per ogni carta se almeno una posizione è bloccata da un buco, verificando quindi che tutta la parte bassa sia completamente coperta

Entrambe le operazioni sono svolte in tempo polinomiale, pertanto il problema è in NP.

Per dimostrare che PUZZLE è NP-Completo, dobbiamo trovare una riduzione polinomiale tale che PUZZLE sia utilizzabile come istanza del problema.

Si può immaginare PUZZLE come sottoproblema di 3-SAT e vogliamo descrivere una riduzione: sapendo che i pezzi del puzzle possono essere combinati in due modi diversi, sappiamo anche che rispettando queste condizioni a due a due, le colonne sono anche vuote e alcune di queste non contengono buchi tali da coprire e riempire correttamente ogni singolo pezzo.

Quindi, avremo un’istanza ϕ che riguarda 3 variabili in maniera tale che una possibile disgiunzione restituisca xi oppure xi affinché ogni istanza riguardi un accoppiamento a due a due dei buchi tali da coprire tutti i buchi; infatti, dato che possiamo infilare i pezzi in due modi su due colonne di buchi, riempire tutto il fondo riguarda avere in output almeno 3 valori, di cui uno in più descrive lo stato di incastro nel blocco. La riduzione è corretta dato che:

- sia S un’istanza buona di PUZZLE. Allora, idealmente, ottenendo xi se stiamo coprendo i buchi nel fondo e altrimenti otterremo xi. Dato che possiamo incastrare i pezzi in due modi diversi, il terzo valore (che determina se sia stato incastrato oppure no) garantisce che ci sarà *sempre* almeno un risultato, sia che sia incastrato che no. Infatti, in tempo polinomiale e a forza bruta, possiamo prendere i pezzi e gradualmente incastrarli tutti nelle due colonne. Dunque, avremo un’istanza buona di 3-SAT perché produrremo sempre un valore di verità tale che:
- avremo *true* se il pezzo si incastra
- se non riusciamo ad incastrare un pezzo avremo *false*
- avremo un elemento che contribuisce alla disgiunzione se in una pila di valori, non riusciamo a completare tutti i pezzi di una colonna, dando alternativamente *true* e *false* - se S invece è un’istanza cattiva, allora non riusciremmo ad incastrare tutti i pezzi; prima o poi, però, si conta in tempo polinomiale di avere un valore *true* che contribuisce all’inizio del processo di incastro di ogni singolo pezzo

La riduzione *f* opera in tempo polinomiale correttamente come subroutine di 3-SAT. Dunque,

PUZZLE è NP-Completo.

![Image on page 295, not described yet](images/e3542f0e95f7.webp)

a) Se SPATH è in P, esisterà un verificatore polinomiale in grado di descriverlo.

Il verificatore V su input \<G, a, b, k\>:

- controlla che esista un cammino da a verso b di lunghezza k come massima, se ciò non accade rifiuta. Per fare ciò, usa un segno per ogni arco e connette tutto dall’arco i-esimo verso l’arco i+1-esimo
- se tutti i punti sono marcati, allora accetta se ha un valore al più k, avendo contato tutti i mark

Date queste condizioni, verificabili entrambe in tempo polinomiale, allora SPATH è in P b) Se LPATH è in P, esisterà un verificatore polinomiale in grado di descriverlo.

Il verificatore V su input \<G, a, b, k\>:

- controlla che esista un cammino non ripetuto nella sequenza di nodi che porta da a verso c - dato che la lunghezza deve essere al minimo k, allora controlla termine per termine

Date queste condizioni, verificabili entrambe in tempo polinomiale, allora LPATH è in P e, non sapendo per certo se il problema è risolvibile, ma solo verificabile in P, siamo in NP.

Ora vogliamo trovare un problema per ridurre LPATH ad esso, tale che sia NP-Hard.

Un’idea utile viene da HAMPATH, che sarebbe il circuito hamiltoniano.

- Prendiamo l’istanza buona di LPATH e sappiamo che per HAMPATH deve esserci esattamente un solo cammino che collega ogni nodo; pertanto per le proprietà di HAMPATH avremmo che la lunghezza di tutti i vertici meno il primo su cui torniamo è k.

Dato che percorriamo tutti gli archi con un certo cammino di lunghezza k, tornando sul primo vertice avremo almeno k + 1 nodi, in quanto siamo passati su tutti i vertici almeno una volta. Risolviamo quindi HAMPATH

- Similmente, prendiamo una istanza buona di HAMPATH. Se ciò accade, tutti gli archi sono collegati esattamente una volta con tutti i vertici e, facendo ciò, ripercorriamo tutti gli archi tenendo nota della lunghezza di ciascun cammino; è chiaro come avendo un circuito hamiltoniano, la lunghezza dei cammini sarà generalmente data dal numero di vertici meno il primo. Se ciò accade, siamo partiti da un circuito hamiltoniano e si ha che la riduzione è corretta, risolvendo anche LPATH.

La riduzione è quindi corretta, in quanto svolta in tempo polinomiale e vale in entrambi i sensi.

Per questi motivi, LPATH è NP-Completo.

![Image on page 296, not described yet](images/560bac4c8fdd.webp)

a) Per mostrare che siamo in P allora dobbiamo mostrare che siamo in CNF; quindi, un letterale è una variabile booleana normale o negata ed ogni frase sia composta da proposizioni di tipo OR e sia composta esattamente da due letterali).

Il verificatore agisce su φ in questo modo:

- Verifica che ogni clausola sia composta esattamente da due letterali, siano essi nella forma negata o normale
- Calcola il risultato di ogni clausola e verifica che in ognuna di queste, per il risultato, si abbia un risultato opposto tra una clausola che contiene la negazione di un letterale ed il letterale stesso - Aggiunge il risultato corretto in questa forma (indica che siamo partiti da OR) e ripete il controllo

Procedendo in questo modo, allora, eseguiamo una scansione lineare e in particolare polinomiale. b) Per risolvere questo problema, abbiamo bisogno di dimostrare sia NP-Completo e che esista una riduzione accettabile in tempo polinomiale. Decisamente in questo problema di riferimento utilizziamo 3-SAT. E quindi strutturiamo:

- Φ istanza buona di 3-SAT. In questo caso, cerchiamo a due a due la composizione di clausole che contengono x e il suo complementare nelle formule del tipo (x1 V A1) … (xn V An)
- Seleziono ciascuna variabile S tale che se abbiamo (x1 V A1) rimuoviamo dalla formula
- In generale avremmo risultati nella forma:

![Image on page 296, not described yet](images/7da390b53915.webp)

Se abbiamo tutto questo, sappiamo che il controllo di CNFK, in questo caso CNF3 è andato a buon fine e la riduzione è corretta.

Partendo invece da una istanza buona di CNF3, abbiamo che se la formula darà 1 partirà da un letterale e il suo negato per ogni singolo OR, ritornando a clausole della stessa forma iniziale.

Anche qui la riduzione è corretta ed operabile in tempo polinomiale. Per entrambi i motivi, ammettiamo CNF3 sia NP-Completo e anche CNFK.

![Image on page 297, not described yet](images/c3234cacf484.webp)

Vogliamo mostrare che CNFH sia in P e quindi vogliamo capire se siamo partiti da una serie di proposizioni utili e che con verificatore V su input φ:

- Vuole avere una formula soddisfacibile tale che dia 1 se effettivamente non esiste una negazione di un letterale; se dà 0, allora ce ne sta almeno uno
- Controlla quindi che per ogni clausole, non ci sia più di una ripetizione di un letterale negato; in questo modo si avrà almeno un letterale ed il suo negato ed il calcolo parziale darà 1. Se non succede, si hanno clausole vuote e rifiuta, altrimenti continua a ripetere finché non abbiamo più clausole solitarie del tipo letterale negato
- Dunque, rifiutiamo se in una singola clausola troviamo un solo letterale negato o se appaiono più letterali negati, continuando a verificare in tempo polinomiale

![Image on page 297, not described yet](images/c9571cb92d2a.webp)

![Image on page 297, not described yet](images/33b2b26593cc.webp)

a) Per dimostrare che vale la prima cosa, vogliamo essere in una formula booleana e come tale dovrà contenere solo clausole nella forma “v S” oppure “^ S” e, se ciascuna ha un letterale diverso, vale la condizione del valore di verità diverso. Pertanto, anche la negazione letteralmente avrà almeno un letterale ed il suo negato. b) Partiamo considerando 3SAT, tale da partire da una formula costituita da 2 OR. Per ottenere un input in quella forma, sappiamo che dovremo introdurre, partendo dalle clausole esistenti, delle variabili “b” e di tipo zi . Semplicemente consideriamo che per ottenere un risultato soddisfacibile 1, il problema parta dal considerare un letterale negato ed un’altra serie di clausole.

Qualora abbiamo un letterale ad 1, poniamo zi come 0 e, in questo modo, assegniamo 0 anche a b

Così facendo, sappiamo per certo di avere almeno un valore a 0 e la doppia negazione mi assicura, anche 297 grazie alla disgiunzione, di arrivare possibilmente ad un problema soddisfacibile.

Supponendo di essere arrivati ad 1, quindi istanza buona di 3CNF, allora dato che abbiamo una disgiunzione si deve assegnare uno 0 forzando il vincolo dell’ φ-assegnamento, sulla formula

![Image on page 298, not described yet](images/e79e9af8d4e9.webp)

si deve forzare almeno uno 0 per ottenere una doppia disgiunzione ed avere 1. c) Dato che abbiamo il problema in P, abbiamo una descrizione verificabile in P e la riduzione commentata è valida, allora abbiamo che ≠-SAT è NP-Completo.

![Image on page 298, not described yet](images/fbea5c1ea59a.webp)

I*dea*:

Per dimostrare che VERTEX-COVER è NP-completo, dobbiamo dimostrare che è in NP e che tutti i problemi NP sono riducibili in tempo polinomiale ad esso. La prima parte è facile; un certificato è semplicemente una copertura di vertice di dimensione k. Per dimostrare la seconda parte, mostriamo che 3SAT è il tempo polinomiale riducibile a VERTEX-COVER. La riduzione converte una formula 3cnf φ in un grafo G e un numero k, in modo che φ sia soddisfacente ogni volta che G ha una copertura di vertice con nodi k. La conversione avviene senza sapere se φ è soddisfacente. In effetti, G simula φ. Il grafico contiene gadget che imitano le variabili e le clausole della formula. Progettare questi gadget richiede un po’ di ingegno. Per il gadget variabile, cerchiamo una struttura in G che possa partecipare alla copertura del vertice in uno dei due modi possibili, corrispondente alle due possibili assegnazioni di verità alla variabile. Il gadget variabile contiene due nodi collegati da un bordo. Questa struttura funziona perché uno di questi nodi deve apparire nella copertura del vertice. Associamo arbitrariamente TRUE e FALSE a questi due nodi. Per il gadget della clausola, cerchiamo una struttura che induce la copertura del vertice a includere nodi nei gadget variabili corrispondenti ad almeno un valore letterale vero nella clausola. Il gadget contiene tre nodi e spigoli aggiuntivi in modo che qualsiasi copertura di vertice debba includere almeno due dei nodi, o eventualmente tutti e tre. Sarebbero necessari solo due nodi se uno dei nodi gadget variabili aiuta coprendo un bordo, come accadrebbe se il valore letterale associato soddisfacesse tale clausola. In caso contrario, sarebbero necessari tre nodi. Infine, abbiamo scelto k in modo che la copertura del vertice ricercata abbia un nodo per gadget variabile e due nodi per gadget clausola.

*Prova*

Ecco i dettagli di una riduzione da 3SAT a VERTEX-COVER che opera in tempo polinomiale. La riduzione mappa una formula booleana φ a un grafico G e un valore k. Per ogni variabile x in φ, produciamo un bordo che collega due nodi. Etichettiamo i due nodi in questo gadget x e x. L'impostazione x su TRUE corrisponde alla selezione del nodo etichettato x per la copertura del vertice, mentre FALSE corrisponde al nodo etichettato x.

I gadget per le clausole sono un po' più complessi. Ogni gadget clausola è un triplo di nodi etichettati con i tre valori letterali della clausola. Questi tre nodi sono collegati tra loro e ai nodi nei gadget variabili che hanno le stesse etichette. Pertanto, il numero totale di nodi che appaiono in G è 2m + 3l, dove φ ha m variabili e l clausole. Sia k m + 2l. Ad esempio, se φ = (x1 ∨ x1 ∨ x2) ∧ (x1 ∨ x2 ∨ x2) ∧ (x1 ∨ x2 ∨ x2), la riduzione produce \<G, k\> da φ, dove k = 8 e G assume la forma mostrata nella figura seguente.

Per dimostrare che questa riduzione funziona, dobbiamo dimostrare che φ è soddisfacente se e solo se G ha una copertura di vertice con nodi k. Iniziamo con un incarico soddisfacente. Per prima cosa inseriamo i 298 nodi dei gadget variabili che corrispondono ai veri valori letterali nell'assegnazione nella copertina del vertice. Quindi, selezioniamo un vero letterale in ogni clausola e inseriamo i restanti due nodi di ogni gadget della clausola nella copertura del vertice. Ora abbiamo un totale di nodi k. Coprono tutti i bordi perché ogni bordo del gadget variabile è chiaramente coperto, tutti e tre i bordi all'interno di ogni gadget della clausola sono coperti e tutti i bordi tra i gadget variabile e clausola sono coperti. Quindi G ha una copertura di vertice con nodi k. In secondo luogo, se G ha una copertura di vertici con k nodi, mostriamo che φ è soddisfacente costruendo l'assegnazione soddisfacente. La copertura del vertice deve contenere un nodo in ogni gadget variabile e due in ogni gadget clausola per coprire i bordi dei gadget variabili e i tre bordi all'interno dei gadget clausola. Questo rappresenta tutti i nodi, quindi nessuno è rimasto. Prendiamo i nodi dei gadget variabili che si trovano nella copertina del vertice e assegniamo TRUE ai valori letterali corrispondenti. Tale assegnazione soddisfa φ perché ciascuno dei tre bordi che collegano i gadget variabili con ogni gadget clausola è coperto e solo due nodi del gadget clausola sono nella copertura del vertice. Pertanto, uno degli spigoli deve essere coperto da un nodo da un gadget variabile e in modo che l'assegnazione soddisfi la clausola corrispondente.

![Image on page 299, not described yet](images/55b41ec6bd1a.webp)

Idea del prof:

![Image on page 299, not described yet](images/292fefa70e5d.webp)

Dimostriamo che RectangleTiling/RT è NP-Hard per riduzione polinomiale da SetPartitioning/SP.

L’idea è di usare una funzione di riduzione che prenda in input un insieme di interi positivi

S = {s1, … , sn} e costruisce un’istanza di RectangleTiling seguendo un ragionamento.

Piuttosto che ragionare con la base moltiplicata per 3 per fare in modo di far entrare i rettangoli piccoli senza spazi e sovrapposizioni in quelli grandi, si può ragionare ammettendo che, a prescindere dalla disposizione dei rettangoli, si possa avere: (la moltiplicazione considera base per altezza)

1) Una partizione che dispone i blocchi in orizzontale, che sono idealmente dei blocchi che faremo entrare all’interno di quelli verticali. Ragioniamo per semplicità con multipli di 2, tale che: 1 x (4\*x)\|x ∈ S, dunque abbiamo un sottoinsieme di 4 rettangoli che mettiamo in orizzontale. L’idea è che poi almeno la metà di questi sia contenuti in due di quelli verticali, moltiplicando i pezzi per due (così uniamo i singoli pezzi senza spazi e assicuriamo che siano divisi equamente).

La “x” indica un prodotto per tutti i blocchi

2) Una partizione che dispone i blocchi in verticale, tale che: 2 x ∑x∈S 2x in maniera tale che 4 rettangoli posti in orizzontale siano disposti a due a due in rettangoli verticali.

La logica è simile intuitivamente al ragionamento del prof:

- lui dice che abbiamo dei blocchi che in un sottoinsieme sono di altezza 1 e corrispondono ai numeri moltiplicati per 3 e nell’altro abbiamo blocchi di altezza doppia (2) con una base che è la metà di 2. Ciò assicura che noi incastriamo blocchi orizzontali e verticali ragionando su due metà:
- nel primo abbiamo altezza a metà del secondo
- nel secondo abbiamo base a metà del primo

L’idea di incastro segue una logica di “compensazione” possiamo dire, anche nell’esempio a 2:

- il primo ha base dimezzata rispetto al secondo, ma altezza doppia rispetto al secondo
- il secondo ha base doppia rispetto al primo, ma altezza dimezzata rispetto al primo

Quindi, dato che la somma di un sottoinsieme S1 deve corrispondere in S2, con questa logica, riusciamo correttamente ad “incastrare” i pezzi non assicurando spazi.

I rettangoli piccoli vengono incastrati correttamente a due a due secondo il mio ragionamento e la somma dei numeri di entrambe le partizioni comunque equivale ad N/2, che è una soluzione giusta per SP. Se ciò avviene, avevamo una istanza buona di RT;

- partendo quindi da due sottoinsiemi di SP, uno ha base doppia ed uno ha altezza doppia. Entrambi convergono ad n/2, incastrando ogni pezzo.

Detto questo, RT è NP-Hard e viene descritto in tempo polinomiale.

![Image on page 300, not described yet](images/5957287bb478.webp)

Il problema BinPacking/BP richiede che il numero di contenitori imballati non vuoti sia minimo.

Partiamo del SetPartitioning/SP come problema e dimostriamo che esiste per questo una riduzione. Il problema è simile a quello dei rettangoli, infatti vogliamo idealmente costruire un insieme che abbiamo esattamente il doppio di imballaggi dell’altro.

In questo modo, sappiamo che la somma dei due sottoinsiemi raggiunge N/2 che è una soluzione per SP. In particolare, sapendo che la somma del primo è uguale alla somma del secondo, essi dovranno quantomeno raggiungere la capacità B, di cui il primo viene dato dalla sottrazione di B – N/4 = N/2. Due imballaggi soddisfano la condizione se:

![Image on page 300, not described yet](images/b0d151f48876.webp)

![Image on page 300, not described yet](images/91f05a4b11b1.webp)

½\*

Se ciò avviene siamo partiti da un’istanza buona del problema ed esaminata in tempo polinomiale (assegnazione degli imballaggi in tempo lineare) e BP è NP-Completo.

![Image on page 301, not described yet](images/399afa7e85ce.webp)

MAXSAT è NP-Hard e per dimostrarlo usiamo SAT.

Avendo come certificato del problema un assegnamento di verità delle variabili possibili, se per ogni circuito esiste un’assegnazione, si ha una verifica di ciascuna porta logica in tempo polinomiale e il problema è in NP.

Attuiamo una riduzione soddisfacibile il problema:

- sia S istanza buona di SAT. Sapendo che MAX SAT usa un assegnamento delle variabili che considera ogni singola porta logica, l’idea è di usare con un AND logico tutte le singole porte logiche che vanno ad 1, in maniera tale da prendere tutte le clausole che il problema di partenza possiede, arrivando già ad un numero *k* di clausole ad 1. In questo modo, prendiamo tutte le clausole utili a SAT, garantendo ce ne siano almeno *k*.
- Avendo S’ istanza buona di MAXSAT, sappiamo che prenderemo almeno un numero di clausole *k* tali da soddisfare il problema precedente.

L’analisi intercorre in tempo polinomiale. Per queste considerazioni, MAXSAT è NP-Completo.

![Image on page 301, not described yet](images/16a93832b023.webp)

Per formulare il problema come NP-Completo, immaginiamo esista un verificatore in tempo polinomiale V che prende in input un insieme di esami F {F1 , … , Fn} e un insieme di studenti S {S1 , … , Sn} tale che:

- Verifica che ogni studente sia associato ad un solo esame; se vede che uno studente appartiene a due time slot, rifiuta
- Verifica che uno schedule abbia esattamente *h* slot, per fare ciò deve essere verificato il primo punto e sappiamo che se esistono assegnazione univoca, similmente varrà anche questo.

Se non è di *h* slot, rifiuta

Valenti entrambe le condizioni, verificabili in tempo polinomiale, il linguaggio è correttamente in NP. Si può usare il circuito Hamiltoniano per ridurre il problema ad un’assegnazione univoca di vertici, tale che per ogni vertice esista esattamente un arco che lo collega agli altri, formando un ciclo; ad ogni coppia di vertici adiacenti corrisponde l’assegnazione studente-esame e, una volta percorso tutto, sappiamo che sarà di lunghezza *h* e quindi siamo in presenza di un problema ridotto correttamente da HAMILTON.

Similmente, è facile vedere che se abbiamo un’occorrenza giusto di StudentScheduling, allora siamo partiti da un grafo hamiltoniano. A queste condizioni, il problema è NP-Completo.

![Image on page 302, not described yet](images/f7a315e95014.webp)

![Image on page 302, not described yet](images/e03c4c229651.webp)

L’idea è di mostrare che 3COLOR sia in NP.

Per mostrare che un grafo sia colorabile con 3 colori, allora deve esistere un verificatore V che con input G - Controlla che per ogni coppia di vertici adiacenti vi sia una palette (quindi almeno altri 3 nodi) collegati ad ogni coppia, se ciò non accade rifiuta

- Controlla che l’assegnazione abbia come predicato di verità Vero/Falso e una base comune; se ciò non accade, il grafo presenta almeno un colore doppio e rifiuta
- Controlla che per ogni vertice vi sia almeno un arco che lo collega ad altri due vertici a triangolo; se ciò non accade, rifiuta

L’idea è quindi di creare un grafo tale che per ogni variabile x, siano collegate due nodi vi e vi tale che se hanno lo stesso colore si abbia Vero; pertanto si deve avere un’istanza di SAT falsa a coppie.

Usiamo quindi 3COLOR come istanza di 3-SAT:

- Per ogni nodo, lo consideriamo e ne marchiamo altri due, quindi assegnando tre etichette A,B,C - Per ogni clausola composta da queste tre etichette, avranno una base comune se abbiamo *false*; quindi, siamo partiti da due vertici collegati con un colore diverso. In particolare, avremo un triangolo formato da tre valori, *True, False, Base* per A,B,C e aggiungendo un gadget con un OR (quindi un gadget conterrà altre 3 etichette)
- Siccome abbiamo 3 vertici, si ha che almeno uno di questi deve essere a vero e gli altri possono essere a vero e a falso, perché consideriamo che partiamo già da un vertice che ha colore diverso da tutti gli altri. Siccome l’istanza deve essere soddisfacibile, allora, è possibile certamente collegarsi con una clausola che ha *True* come output, in quanto 3-Color assicura questa condizione.

Se abbiamo un’istanza buona di 3-SAT, si può dire che il vertice di partenza sia *True* e dunque siamo partiti da un’istanza buona che ha assegnato tramite gadget 3 colori diversi. Non possiamo avere 3 colori a false, perché altrimenti il gadget sarebbe False; il gadget deve essere True perché viene sempre collegato ad una base, che di per sé *deve* essere false, tale da collegare almeno altri due vertici True. Quindi 3-COLOR è NP- Completo ed NP-Hard perché correttamente ridotto da 3-SAT.

Concludiamo risolvendo i vari problemi NP-Completi presenti nelle slide:

*MaxIndSet =* Sia G = (V, E) un grafo non orientato. Un insieme indipendente in G è un sottoinsieme I dei vertici tali che per ogni coppia di vertici in I, non c’è nessun arco che li collega.

*Input*: un grafo non orientato G = (V, E)

*Output*: la dimensione k dell’insieme indipendente più grande in G.

L’idea è di usare una riduzione con SAT, in particolare sapendo che nessun arco collega una coppia di vertici. In particolare, avendo 3 vertici, si usa 3-SAT.

![Image on page 303, not described yet](images/20de3a931df6.webp)

Il verificatore opera in questo modo:

- Prende un grafo G e controlla che ogni coppia di vertici non sia collegata da un arco; se ciò accade rifiuta
- Controlla che per ogni vertice sia collegato almeno 1 un vertice adiacente e a questo ne siano collegati 2, per un totale di 3; se ciò non accade *rifiuta*

Le operazioni sono svolgibili in tempo polinomiale. MaxIndSet è in NP.

Il verificatore dà già in qualche modo l’idea che va seguita. Dobbiamo risolvere 3-SAT usando MaxIndSet come subroutine. In particolare, riduciamo 3-SAT a MaxIndSet.

Quindi partiamo da una formula in 3CNF, in cui costruiamo un grafo con 3k vertici, uno per ogni letterale. I due vertici sono connessi da un arco se e solo se fanno parte della stessa clausola. In questo caso, se fanno parte della stessa clausola, dovranno dare *true*, altrimenti esistono archi di consistenza, che collegano un letterale alla sua negazione.

![Image on page 303, not described yet](images/f89430db8522.webp)

Un esempio di formula è:

![Image on page 303, not described yet](images/0079d00d0d2b.webp)

Attraverso 3CNF usiamo 4 clausole perché il set indipendente ha un set con *al più* k nodi indipendenti.

Ogni insieme indipendente in G contiene al massimo un vertice da ogni clausola triangolare, perché due vertici qualsiasi in ogni triangolo sono collegati.

Quindi appunto, il più grande insieme indipendente in G ha dimensioni al massimo k.

Questo discorso è utile perché noi *consideriamo già che quello che ammettiamo sia soddisfacibile*, basta porre i termini giusti del problema. In questo senso, il massimo insieme indipendente è formato certamente da una clausola con tutti i nodi = *true*, pertanto due vertici collegati da un arco non possono esistere. Essendo un “se e solo se” si dimostra in due sensi:

- Supponendo che 3-SAT sia soddisfacibile, allora tutte le clausole restituiscono *true* in virtù del fatto che ci sono i vertici a due a due collegati e con al più un solo vertice in mezzo.

Per definizione, ogni clausola contiene almeno un valore letterale a *true*. Quindi, possiamo scegliere un sottoinsieme S di k vertici in G che contiene esattamente un vertice per triangolo di proposizione, tale che i corrispondenti k letterali sono tutti *true*. Poiché ogni triangolo contiene al massimo un vertice in S, non ci sono due vertici in S collegati da uno arco triangolare (quindi una clausola di tre a false). Poiché ogni valore letterale corrispondente a un vertice in S è *vero*, non ci sono due vertici in S collegati da uno arco tale da formare un triangolo. Dao che ogni letterale è corrispondente a un vertice in S, non ci sono due vertici in S collegati da un arco con una negazione. Quindi, S in un insieme indipendente di dimensione *k* in G.

- Supponendo invece di avere un’istanza buona di MaxIndSet, sappiamo essere valida in quanto ogni clausola triangolare è formata da *true* se e solo se sussiste la condizione del problema. Ad ogni letterale possono essere assegnate variabili di ogni tipo. Siccome S contiene un vertice in ogni clausola triangolare, ciascuna clausola nella formula, contiene almeno un letterale a *true*

La trasformazione è in tempo polinomiale in modalità *brute-force*. Concludiamo che MaxIndSet è NP-Hard.

![Image on page 304, not described yet](images/6b43b772e52b.webp)

La correttezza della riduzione:

![Image on page 304, not described yet](images/38c0bab40cd5.webp)

Un problema apparentemente simile è *MaxMatch*.

![Image on page 305, not described yet](images/08c10a697512.webp)

L’algoritmo funziona ricorsivamente e considera un grafo

![Image on page 305, not described yet](images/0fbf02be5db0.webp)

completamente connesso.

*Passo zero:*

Dato il grafico mostrato sopra, il primo passo è decidere il punto di partenza, cioè la radice dell'albero. Può essere predefinito dall'utente, altrimenti la radice è il nodo con la più alta somma di bordi in uscita,

![Image on page 305, not described yet](images/3668fb9099d0.webp)

Dato che la radice può avere solo i bordi in uscita, rimuoviamo tutti i bordi in entrata della radice.

In questo caso, la radice è il nodo 1 e dopo aver rimosso i bordi non necessari, il grafico risultante viene mostrato come:

![Image on page 305, not described yet](images/e7bd503ee2f1.webp)

*Passo uno*

![Image on page 305, not described yet](images/b7ad45af2c3f.webp)

Innanzitutto, partiamo dal grafico MG con il bordo massimo in entrata per ogni nodo (diverso dalla radice), cioè per ogni nodo vi c'è un solo bordo in entrata dal nodo π(vi) che denota eπ(vi) , ed è il bordo con il peso massimo. Se il grafico è un albero, allora è l'albero di copertura massima (maximum spanning/maximum match), altrimenti il grafico contiene almeno un ciclo, quindi dobbiamo rompere i ciclo sostituendo determinati archi con archi al di fuori del grafico MG.

Tornando all'esempio, i bordi verdi nel grafico seguente formano il grafico MG e possiamo trovare un cerchio tra il nodo 2 e il nodo 3.

*Passo due (ricorsivo)*

Scegliendo casualmente un ciclo Cnode={vc 1,v c2,... vck} in MG, il ciclo stesso è ottimale e dobbiamo solo rompere il ciclo con il costo minimo. Per raggiungere questo obiettivo, costruiamo prima un nuovo grafico G′ trattando il cerchio come un nuovo nodo vC; quindi, troviamo l'albero di spanning massimo A nel nuovo grafico G′ (eseguire ricorsivamente l'algoritmo su G′).

![Image on page 306, not described yet](images/9fa58cd0ade0.webp)

![Image on page 306, not described yet](images/7fbcf8d9d714.webp)

![Image on page 306, not described yet](images/badfd4d1936c.webp)

L’idea di massima quindi è: partire dalla radice e avere la stessa che possiede tutti i nodi. Se ciò avviene, correttamente dato che siamo partiti da lì, non ci sono vertici comuni se non nella radice.

Quindi si può usare SAT inteso come valore di verità.

Altro problema: *MinVertexCover*.

![Image on page 307, not described yet](images/70144bfadde8.webp)

![Image on page 307, not described yet](images/1fb3655c5b3f.webp)

La dimostrazione che *MinVertexCover* è ancora più semplice, perché si basa sulla seguente facile osservazione: I è un insieme indipendente in un grafo G = (V, E) se e solo se il suo complemento V \\ I è una copertura di vertice dello stesso grafico G. Quindi, il più grande insieme indipendente in qualsiasi grafico è il complemento della *più piccola* copertura di vertice t dello stesso grafico! Quindi, se la più piccola copertura di vertice in un grafo n-vertice ha dimensione k, allora il più grande insieme indipendente ha dimensione n – k.

![Image on page 307, not described yet](images/bfbbaba9be9e.webp)

Ora abbiamo un problema più grafico: *DirectedHamCycle*.

![Image on page 308, not described yet](images/9b358d81b1d6.webp)

Per ogni spigolo non diretto uv in G, il grafo diretto H contiene un gadget spigolo costituito da quattro vertici (u, v, in), (u, v, out), (v, u, in), (v, u, out) e sei spigoli diretti (u, v, in)

![Image on page 308, not described yet](images/1957f1ab032f.webp)

Ogni vertice "in" ha uno spigolo in entrata aggiuntivo e ogni vertice "out" ha uno spigolo in uscita aggiuntivo. Qualsiasi ciclo hamiltoniano in H deve passare attraverso un gadget bordo in uno dei tre modi: dritto su entrambi i lati o con una deviazione da un lato all'altro e viceversa. Alla fine, queste opzioni corrisponderanno sia a u che a v, solo u o solo v appartenenti a qualche copertura di vertice.

Per ogni vertice u in G, tutti i gadget di spigolo per gli spigoli incidenti uv sono collegati in H in un unico percorso diretto, che chiamiamo catena di vertici. In particolare, supponiamo che il vertice u abbia d vicini v1, v2,..., vd . Allora H ha d – 1 spigoli aggiuntivi (u, vi, out) → (u, vi+1, in) per ogni i da 1 a d – 1.

![Image on page 308, not described yet](images/4e11f509fbd3.webp)

Infine, H contiene anche k vertici di copertura x1, x2,..., xk. Ogni vertice di copertura ha uno spigolo diretto al primo vertice in ogni catena di vertici e uno spigolo diretto dall'ultimo vertice in ogni catena di vertici

![Image on page 309, not described yet](images/7b4b13ebbca9.webp)

Innanzitutto, supponiamo che C = {u1, u2,..., uk} sia una copertura di vertice di G di dimensione k. Possiamo costruire un ciclo hamiltoniano in H che "codifica" C come segue. Per ogni indice i da 1 a k, attraversiamo un percorso dal vertice di copertura xi, attraverso la catena di vertici per ui, per coprire il vertice xi + 1 (o coprire il vertice x1 se i = k). Mentre attraversiamo la catena per ogni vertice ui, determiniamo come procedere da ciascun nodo (ui, v, in) come segue: –

1. Se v appartiene a C, seguire il bordo (ui, v, in)→ (ui, v, out)

2. Se v non appartiene a C, deviare attraverso (ui, v,in)→ (ui, v, out) → (v, ui, out) → (ui, v, out) Quindi, per ogni spigolo uv di G, il ciclo hamiltoniano visita (u, v,in) e (u, v, out) come parte della catena dei vertici di ui se si 2 C e come parte della catena dei vertici di v altrimenti.

D'altra parte, supponiamo che H contenga un ciclo hamiltoniano C. Questo ciclo deve contenere uno spigolo da ogni vertice di copertura all'inizio di una catena di vertici. La nostra analisi del caso dei gadget di spigolo implica induttivamente che dopo che C entra nella catena dei vertici per un certo vertice u, deve attraversare tutta la catena di vertici. In particolare, ad ogni vertice (u, v,in), il ciclo deve contenere il singolo spigolo (ui, v, in) (ui, v, out)→ il percorso di deviazione. (ui, v,in) → (ui, v, out) → (v, ui, out) → (ui, v, out) , seguito da un gadget edge al bordo successivo nella catena di vertici di u o a un vertice di copertura se questo è l'ultimo gadget di spigolo nella catena di vertici di u. In particolare, se C contiene lo spigolo di deviazione (u, v, in) → (v, u, in) non può contenere spigoli tra qualsiasi vertice di copertura e la catena di vertici di v. Ne consegue che C attraversa esattamente k catene di vertici. Inoltre, queste catene di vertici descrivono una copertura di vertice del grafo originale G, perché C visita il vertice (u, v,in) per ogni spigolo uv in G. *0-1 Integer Programming*

![Image on page 309, not described yet](images/b228d65513f7.webp)

![Image on page 310, not described yet](images/f89f8a522821.webp)

![Image on page 310, not described yet](images/0b5b621f5868.webp)

*Traveling Salesman Problem*

![Image on page 311, not described yet](images/4231e6d6f3e8.webp)

![Image on page 311, not described yet](images/5f368eba64dc.webp)

L’idea portante è una riduzione tramite il circuito hamiltoniano. Dato che operiamo una riduzione con esso, attraversiamo tutti i vertici solo una volta e la somma di ciascuno è minima.

![Image on page 311, not described yet](images/3d078ec8b345.webp)

Esercizi 19/20 Preparazione esame; soluzione alternativa

![Image on page 312, not described yet](images/3ed81e423264.webp)
