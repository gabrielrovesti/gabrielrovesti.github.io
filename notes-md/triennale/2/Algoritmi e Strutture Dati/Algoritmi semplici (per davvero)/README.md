---
title: "Algoritmi semplici (per davvero)"
lang: it
pages: 118
---

# Algoritmi semplici (per davvero)

## Algoritmi semplici

## (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Lezione 1: Algoritmi: definizione e ordinamenti

Algoritmo → Procedura che descrive tramite passi elementari come risolvere un problema (tramite un modello di computazione).

Uno stesso problema può essere risolto da diversi algoritmi.

Di ogni algoritmo siamo interessati a conoscere:

- la correttezza
- la stabilità
- la complessità (quanto tempo ci mette ad eseguire/quanto spazio occupa)

Iniziamo analizzando gli algoritmi di ordinamento, in particolare analizzeremo:

- insertion sort (algoritmo incrementale, complessità n2)
- merge sort (divide-et-impera, complessità nlogn)

Consideriamo prima di tutto l’*insertion sort*.

Esso è un semplice algoritmo di ordinamento che funziona in modo simile a quello delle carte da gioco. L'array viene virtualmente diviso in una parte ordinata e una non ordinata. I valori della parte non ordinata vengono prelevati e collocati nella posizione corretta della parte ordinata.

Caratteristiche dell'ordinamento per inserzione:

- Questo algoritmo è uno dei più semplici e di semplice implementazione.
- Fondamentalmente, l'ordinamento per inserzione è efficiente per piccoli valori di dati
- L'ordinamento per inserzione è di natura adattativa, cioè è adatto a insiemi di dati già parzialmente ordinati.

Quello che sostanzialmente fa è esaminare gli elementi a coppie e ordinarli gradualmente per come si presentano.

![Image on page 4, not described yet](images/d001512eaa79.webp)

![Image on page 4, not described yet](images/5288b6c55efc.webp)

![Image on page 4, not described yet](images/65832bb9756a.webp)

Per delineare l’algoritmo, useremo una struttura definita *pseudocodice*, che permette di implementare facilmente in maniera visiva il codice per poi essere genericamente implementato in un qualsiasi linguaggio di programmazione.

![Image on page 5, not described yet](images/b6b0adc1bb7c.webp)

Per esaminare la correttezza di un algoritmo, dobbiamo definire quello che viene chiamato invariante, pertanto una condizione che rimane vera per tutta la durata del ciclo, dall’inizio fino alla fine e anche durante l’esecuzione stessa del codice.

In particolare, possiamo definire i seguenti passi, valenti per A da indice 1 ad indice “j-1”:

![Formula, read automatically: - Inizializzazione: j= 2, A\[1,1\] ordinato - Mantenimento: “Inserisce A\[j\] in A\[1 … . j−1\] ordinato”](images/5b885e0893aa.webp)

- Cancellazione: j = n+ 1

Animazione del funzionamento: https://upload.wikimedia.org/wikipedia/commons/9/9c/Insertion-sort-example.gif

![Image on page 5, not described yet](images/fdec6cf4f07b.webp)

![Image on page 5, not described yet](images/559e79994057.webp)

Ora ci chiediamo: quanto costa l’esecuzione? Ciò dipende:

- dal tipo di operazioni fatte
- dalla dimensione del problema di analisi

Nel caso in oggetto:

- tutte le operazioni elementari (assegnazione/operazioni arimetiche) hanno

![Image on page 6, not described yet](images/fdf30902ee39.webp)

costo costante

- i cicli hanno un costo pari ad una serie/sommatoria, dato che si ha un possibile numero massimo di iterazioni

In particolare (solo qui faremo un analisi completa):

![Image on page 6, not described yet](images/e0a8ca4c754f.webp)

![Image on page 6, not described yet](images/7220d25b9f6d.webp)

Casi di interesse:

- Caso migliore
- Caso peggiore
- Caso medio

1) Caso migliore → A è già ordinato.

Non è di molto interesse analizzare il caso migliore in quanto improbabile.

![Image on page 6, not described yet](images/7eec7b7fee91.webp)

2) Caso peggiore → Limite superiore al tempo di esecuzione, es. array ordinato in modo decrescente. La complessità diventa:

![Image on page 6, not described yet](images/b35fda493b50.webp)

Essendo due somme (j) e (j-1), la loro somma è data dalla somma di Gauss come segue (utile perché ci sarà utile nella prog. dinamica)

![Image on page 6, not described yet](images/601790ad86e6.webp)

![Image on page 6, not described yet](images/bd5788760d24.webp)

3) Caso medio → Difficile da calcolare e coincide nella maggior parte dei casi con il caso peggiore. In questo caso, letteralmente si considera il costo medio, ma sostituendo l’indice *j*. 4)

![Image on page 6, not described yet](images/f7d298ada62c.webp)

A questo livello, la complessità è data quindi:

![Image on page 7, not described yet](images/4e5361d54aef.webp)

Comunque, grazie alla presenza di due soli cicli, si può già capirlo da sé. Ogni ciclo ha complessità *n* (lineare, per tutte le iterazioni; avendone 2, ecco che abbiamo complessità n2).

### Lezione 2: Merge sort: analisi e complessità

![Image on page 7, not described yet](images/7d04f775bc08.webp)

Ora, analizziamo l’algoritmo merge sort.

Esso adotta l’approccio *divide et impera*, quindi:

- divide (prende il problema originale e lo divide in problemi più piccoli)
- impera (ricorsivamente, risolve i sottoproblemi; se abbastanza piccolo, si risolve subito)
- combina (le soluzioni di P1, … . Pk si combinano in una soluzione di P.

Quindi, mergesort adotta i seguenti passi:

- dividere l’array in due parti
- ordina i sottoarray
- fonde i sottoarray ordinati

Sostanzialmente, divide del tutto e poi riordina a mano a mano, come si vede estesamente sotto.

Link animazioni: https://commons.wikimedia.org/wiki/File:Merge-sort-example-300px.gif

![Image on page 7, not described yet](images/dd9ba294e92d.webp)

![Image on page 8, not described yet](images/db4b12055b25.webp)

Lo pseudocodice è articolato in due parti:

- un codice che chiama la procedura

![Formula, read automatically: MERGE−SORT in](images/97ca1e59cdfd.webp)

grado di eseguire quanto descritto sopra.

In pratica:

![Image on page 8, not described yet](images/6437ea0a319c.webp)

- prende la metà dell’array
- passa a MERGE−SORT la prima metà
- passa a MERGE−SORT la seconda metà
- esegue il merge dei due sotto-array
- un codice MERGE che prende i singoli pezzi dell’array e li ordina

In pratica:

- inizializza due indici n1 ed n2 per tenere conto dei due array
- crea copie duplicate dei sottoarray che devono essere ordinate, cioè L ed R
- mantiene gli indici *i, j, k* dei sottoarray e all’array principale
- Finché non si raggiunge la fine di L o di

R, si sceglie il più grande tra gli elementi L e M e lo si colloca nella posizione corretta in A\[p..r\].

- Quando si esauriscono gli elementi in L o in M, si raccolgono gli elementi rimanenti e li si colloca in A\[p..r\].

In merito alla correttezza:

![Formula, read automatically: - A\[p… k−1\] contiene L\[1, … i−1\] e R\[i… j−1\] - A\[p… k−1\] ≤ L\[1, … n1 −1\]e R\[i… n2 −1\] è ordinato](images/1072617a3aff.webp)

Inizializzazione:

![Formula, read automatically: - k= p A\[p… k−1\] = A\[p, p−1\]](images/237826998792.webp)

Mantenimento

- Divisione in due metà progressive dell’array

Conclusione:

![Formula, read automatically: - K= r+ 1 A\[p… r\]è ordinato e contiene i più piccoli elmenti L\[1 … n1 + 1\] e R\[1 … n2 + 1\]](images/a164984278db.webp)

La dimostrazione del perché sia corretto viene fatta per *induzione*: se vale per il primo elemento, vale per tutti i casi successivi.

![Image on page 9, not described yet](images/7ebd4bd08b22.webp)

![Image on page 9, not described yet](images/e59906138bbf.webp)

Lezione 3: Principio di induzione e notazioni asintotiche

Normalmente, l’induzione si struttura con:

- Un caso base (vale all’inizio, P(0))
- Un’ipotesi induttiva (se vale per P(n) allora vale anche per P(n+1))

Matematicamente parlando significa che:

```
-  Normalmente ho una formula, ci butto ad esempio n=1;
```

- Se vale per n=1, provo con n=2
- Se funziona anche con n=2, vuol dire che per P(n) varrà anche P(n+1) e tutti i successivi

Si ha anche un’ulteriore variante, l’*induzione forte*.

- U contiene 1 oppure 0
- Se U contiene tutti i numeri minori di *n* allora contiene anche *n*

La parola "forte" è legata al fatto che questa formulazione richiede delle ipotesi apparentemente più forti e stringenti per inferire che l'insieme **U** coincida con **N** per ammettere un numero nell'insieme è richiesto infatti che tutti i precedenti ne facciano già parte (e non solo il numero precedente).

Contorno teorico che lascia il tempo che trova.

Per analizzare la correttezza di merge-sort, occorre partire dagli *alberi binari*, struttura che approfondiremo in seguito. A noi interessa sapere ora che:

- è composto da una radice
- l’*altezza* rappresenta il cammino più lungo da un *nodo* (elemento) cosiddetto *radice* (il primo elemento, quello che sta in cima) fino alle *foglie* (che sono i nodi che stanno *più in basso* e non hanno *figli*, dunque altri nodi sotto di loro)

In particolare, questi hanno come proprietà:

![Image on page 10, not described yet](images/5985cb33b450.webp)

Analizziamo tutti i casi per la correttezza, che sintetizzo qui di seguito:

- per il caso base, albero con un solo nodo (20 = 1)
- per il caso induttivo, albero di altezza n+1 ho due casi:
- l’albero è composto da un numero bilanciato di foglie (quindi di sicuro va bene, riusciamo a iterare su tutte)
- l’albero è composto da almeno un sottoalbero sbilanciato (sappiamo che uno sarà minore dell’altro, ma potenzialmente non sappiamo se la somma del numero di foglie di entrambi rispetti il “limite” N che le contiene tutte

![Image on page 10, not described yet](images/74d546bf0873.webp)

![Image on page 11, not described yet](images/854d234d7184.webp)

Ora, perché parlare di alberi? Dato che abbiamo a che fare con un problema divide et impera, dobbiamo proprio trattare una struttura ad albero, dato che come si può aver già notato, agisce proprio ad albero come procedura.

In particolare, un albero ha di per sé, non essendo normalmente bilanciato, una complessità logaritmica (primo passaggio dell’algoritmo); linearmente, poi, si ricompone tutto l’array (secondo passaggio dell’algoritmo).

La correttezza e la complessità di Mergesort sono così delineate:

![Image on page 11, not described yet](images/47fd933716b9.webp)

![Image on page 12, not described yet](images/c7f46b6f1030.webp)

![Image on page 12, not described yet](images/ea8f82689add.webp)

![Image on page 12, not described yet](images/0abb2b57819d.webp)

![Image on page 13, not described yet](images/2c9ec77f5c56.webp)

Quello che si sta facendo è quanto descritto; si consideri inoltre che, dato che abbiamo un albero diviso in due parti, le quadre “sopra” e “sotto” ad n/2 indicano, per chiarezza matematica, limite inferiore e limite superiore.

![Image on page 13, not described yet](images/2da5d22023ac.webp)

Si struttura quindi l’albero di ricorsione, in quanto le due metà portano ad una scansione logaritmica, dato che a livelli eseguiamo una scansione per ogni pezzo dell’array:

![Image on page 13, not described yet](images/3467db9bff4a.webp)

![Formula, read automatically: Per n= 2(ℎ)](images/060c86ce74a8.webp)

![Image on page 13, not described yet](images/1423ba7cbe62.webp)

![Image on page 14, not described yet](images/0cffb943bdd7.webp)

Andando a confrontare Insertion Sort e Merge Sort, vedremmo che si avrebbe una struttura di limite di 1/∞, quindi significa che IS è molto peggio di MS.

![Image on page 14, not described yet](images/293739352739.webp)

Il tempo di esecuzione non va calcolato a mano ogni volta; sarebbe difficile, pesante e in tanti casi inutile. Conviene approssimarlo a qualche ordine di grandezza, notando le caratteristiche principali dell’algoritmo eseguito.

![Image on page 14, not described yet](images/be8e6ea74eed.webp)

![Image on page 14, not described yet](images/f8c0bf127d2b.webp)

Abbiamo due tipi di limiti:

1) il limite asintotico superiore (O), per cui

Date due funzioni

![Formula, read automatically: f(n) e g(n), si dice che f(n) = O(g(n))](images/81f7f3773fe7.webp)

se esiste un valore c\> 0 tale che 0 ≤

![Formula, read automatically: f(n) ≤c· g(n) per](images/41f484c427ef.webp)

ogni n≥n0

![Image on page 14, not described yet](images/424e7740204b.webp)

Per questa ragione la notazione asintotica O è detta limite asintotico superiore. In tali circostanze la f(n) è una delle funzioni dell'insieme O(g(n)). La notazione f(n)=O(g(n)) si legge f(n) è "O grande" di g(n).

2) Il limite asintotico inferiore, detto anche Omega (Ω), per cui

Date due funzioni f(n) e g(n), si dice che f(n) = Ω(g(n)) se esiste un valore c\> 0 tale che

![Formula, read automatically: 0 ≤c· g(n) ≤f(n) per ogni n≥n0](images/43859ad1e230.webp)

![Image on page 15, not described yet](images/b33de9dd0523.webp)

![Image on page 15, not described yet](images/2c6e510312bc.webp)

Per questo motivo la notazione asintotica omega (Ω) è detta limite asintotico inferiore. Quindi la f(n) è una delle funzioni dell'insieme Ω(g(n)). La notazione f(n)=Ω(g(n)) si legge f(n) è "omega" di g(n).

3) Il limite asintotico stretto, detto anche Theta (θ)

Date due funzioni f(n) e g(n), si dice che f(n) = θ(g(n)) se esistono due valori c1 \> 0 e c2 \> 0 tali

![Formula, read automatically: che 0 ≤c1 · g(n) ≤f(n) ≤c2 · g(n) per ogni n≥n0](images/de33f648ddc9.webp)

![Image on page 15, not described yet](images/f58fe1f53baa.webp)

![Image on page 15, not described yet](images/be89297d0776.webp)

Esempi per i 3 casi:

1) Limite asintotico superiore

![Image on page 16, not described yet](images/f4ffde3139a0.webp)

![Image on page 16, not described yet](images/b18a6841bc2c.webp)

![Image on page 16, not described yet](images/a2c8a88f3688.webp)

2) Limite asintotico inferiore

![Image on page 16, not described yet](images/bc0dbaec640e.webp)

![Image on page 16, not described yet](images/ea7bfba173cb.webp)

3) Limite asintotico stretto

Prima, intuitivamente, abbiamo descritto cosa succede a livello di limite; si basa semplicemente sull’osservazione le funzioni ed applicare un semplice principio dell’analisi: il metodo del limite, basato su confronto asintotico.

![Image on page 17, not described yet](images/e80de60d32ff.webp)

Dimostrazioni (*messe perché richieste in qualche esercizio, ma letteralmente applico le definizioni*):

![Image on page 17, not described yet](images/07fd5b4d525d.webp)

Per gli ordini di grandezza normalmente:

- non vale il confronto tra potenze (O(n2) e O(n3) non sono uguali)
- non vale il confronto tra basi (basi diverse/complessità diversa)

### Lezione 4: Ricorrenze e master theorem

Abbiamo già avuto a che fare prima con mergesort con una ricorrenza, ma l’abbiamo risolta in un modo specifico e non generalizzato.

Prima di tutto, chiariamo cosa sarebbe una *ricorrenza*. Una relazione di ricorrenza è una formula ricorsiva che esprime il termine n-esimo di una successione (in generale a valori complessi) in relazione ai precedenti. La relazione si dice di ordine r se il termine n-esimo è espresso in funzione al più dei termini (n − 1)-esimo, ..., (n − r)-esimo.

Parliamo prima del *master theorem*.

Normalmente, dato un problema con size *n* lo dividiamo in *a* sottoproblemi con *dimensione* n/b ed *f(n)* costo della “combina” di entrambe le cose.

Otteniamo come ricorrenza (con a \>=1, b \> 1):

![Image on page 18, not described yet](images/5a4326ba43be.webp)

Esso stabilisce che, avendo a che fare con le ricorrenze di questo tipo, avremmo tre casi per confronto tra

![Formula, read automatically: - f(n) - n(logb(a))](images/1f7d9c352140.webp)

![Image on page 18, not described yet](images/1dfaa664e43c.webp)

Ciascuna delle condizioni di cui sopra può essere interpretata come:

1. Se il costo della risoluzione dei sotto-problemi ad ogni livello aumenta di un certo fattore, il valore di f(n) diventerà polinomialmente più piccolo di nlogb a. Pertanto, la complessità temporale è oppressa dal costo dell'ultimo livello, vale a dire. nlogb a

2. Se il costo per risolvere il sotto-problema ad ogni livello è quasi uguale, allora il valore di f(n) sarà nlogb a. Pertanto, la complessità temporale sarà f(n) volte il numero totale di livelli, ad esempio. nlogb a \* log(n)

3. Se il costo della risoluzione dei sottoproblemi ad ogni livello diminuisce di un certo fattore, il valore di f(n) diventerà polinomialmente più grande di nlogb a. Pertanto, la complessità temporale è oppressa dal costo di f(n).

L’idea è che la funzione si ripeta come rapporto ricorsivamente; questo corrisponde alla divisione in due parti e ancora in due parti, ecc.

L’idea alla base riporta ad un albero di ricorsione (mostrato solo per capire come si visualizza questo ragionamento). A mano a mano che si ricorre, si ha che i rapporti e vari termini hanno varie divisioni e la potenza aumenta sempre più:

![Image on page 19, not described yet](images/0fab9b9dd979.webp)

![Image on page 19, not described yet](images/560f4f336e0b.webp)

![Image on page 19, not described yet](images/d0560337561d.webp)

Quello che si va a fare è quindi andare ogni volta a confrontare tra di loro (confronto tra limiti, banalmente):

![Formula, read automatically: - f(n) - n(logb(a))](images/cef952327338.webp)

![Image on page 19, not described yet](images/a961db1aeadd.webp)

![Image on page 20, not described yet](images/a38ffaed0520.webp)

![Image on page 20, not described yet](images/75f704297b06.webp)

![Image on page 21, not described yet](images/95d298c75ebf.webp)

Qui si usano solo una serie di trucchi algebrici per dimostrare la validità di tutta l’affermazione; bene o male, negli esercizi basta solo fare i calcoli.

![Image on page 21, not described yet](images/159e08222e99.webp)

Ora descriviamo il *metodo di sostituzione*. Questo può venire in aiuto quando non riusciamo bene a risolvere con il Master Theorem, ipotizzando di conoscere la soluzione (quindi, dico che la ricorrenza avrà soluzione T(n) 21 uguale a qualcosa e provo a risolvere). Alternativamente a questa idea, si può usare l’albero delle ricorrenze. Alcuni esempi (con entrambe le modalità):

![Image on page 22, not described yet](images/40d0a0230e35.webp)

![Image on page 22, not described yet](images/404ab391c776.webp)

![Image on page 23, not described yet](images/38440f2e3bc9.webp)

![Image on page 23, not described yet](images/2abd7bff9648.webp)

Se invece usassi l’albero delle ricorrenze, si cerca di capire “come ricorsivamente si sviluppa la ricorrenza e si cerca di quantificarne l’ordine di complessità” (es. la risolvo e vedo che “assomiglia” a

MergeSort, quindi avrà complessità nlogn, oppure vedo che assomiglia ad InsertionSort e avrà complessità n2, ecc.)

![Image on page 24, not described yet](images/a0f5ea5043d6.webp)

![Image on page 24, not described yet](images/ef44b7b35e3c.webp)

![Image on page 24, not described yet](images/f971d23b9d0d.webp)

![Image on page 25, not described yet](images/54cb6ac65598.webp)

![Image on page 25, not described yet](images/03cd7e6bffc2.webp)

![Image on page 25, not described yet](images/27119c579a03.webp)

![Image on page 26, not described yet](images/7b515c76bf5b.webp)

![Image on page 26, not described yet](images/9d68eda0a8ef.webp)

Ora, abbiamo introdotto anche questa perché ora abbiamo un esempio dove il MT (Master Theorem) è inapplicabile e possiamo provare per sostituzione.

![Image on page 27, not described yet](images/2c52a503589a.webp)

![Image on page 27, not described yet](images/b1c4dff32244.webp)

![Image on page 28, not described yet](images/8085763b8fbd.webp)

### Lezione 5: Heap sort: analisi e complessità. Code con priorità e metodi di  28 utilità. Heap e tipi (alberi e procedure)

L’algoritmo *heapsort* è un algoritmo di ordinamento basato su una struttura dati chiamata *heap.*

Prima di poter introdurre effettivamente cos’è uno heap, dobbiamo dare alcune definizioni.

Partiamo proprio dal concetto di *albero* accennato in precedenza, identificando per esso una serie di caratteristiche:

![Image on page 29, not described yet](images/5482a30d06f2.webp)

- binario (ogni nodo ha max 2 figli)
- altezza (distanza dalla radice alla foglia più distante)
- ordinato (ogni nodo ha figlio dx e figlio sx, se binario)
- albero binario completo (ogni nodo non foglia ha due figli e ogni cammino radice-foglia ha la stessa lunghezza). Esso, infatti:

![Image on page 29, not described yet](images/e9f969f2fecc.webp)

![Image on page 29, not described yet](images/11e90820e74f.webp)

- albero quasi completo, ogni livello è completo, tranne eventualmente l’ultimo con foglie tutte a sx

![Image on page 29, not described yet](images/78ff6fad1d27.webp)

Noi partiamo da questa nozione; infatti, lo heap è un albero binario ordinato quasi completo, ma implementato come se fosse un array.

![Image on page 29, not described yet](images/9f787bd5e312.webp)

![Image on page 29, not described yet](images/e756ac3fad87.webp)

Caratteristiche:

- A\[1\] è radice
- Un generico nodo sta in posizione A\[i\].
- Un nodo A\[2i\] è il figlio sinistro del nodo A\[i\]
- Un nodo definito come nodo *parent/genitore* sta in posizione A\[i/2\]
- Lo spazio occupato effettivamente è A. size, la lunghezza dell’array (intesa come capacità massima/potenziale spazio)è A. lengtℎ

![Image on page 30, not described yet](images/be12be533c92.webp)

Ora veniamo al concetto di *max heap*, cioè un heap dove

- per ogni nodo A\[i\], A\[i\] \>= nodi discendenti (quindi, A\[Left(i)\], A\[Rigℎt(i)\])
- per ogni nodo A\[i\], A\[i\] \<= nodi antenati (quindi, A\[i\] \<= A\[Parenti(i)\])

![Image on page 30, not described yet](images/e7988a149c1e.webp)

Osservazioni

- Uno heap con un solo elemento è un Max Heap.
- Dati due Max Heap T1 e T2 e un nodo N, possiamo “combinarli” in uno heap con N come radice, T1 come left e T2 come right.

Un Max Heap è ottenuto da una procedura Max−Heapify che, dato un nodo *i*, trasforma in un Max Heap il sottoalbero in esso (con radice *i*).

![Image on page 31, not described yet](images/e8330b954560.webp)

Prendiamo come input un array A e un indice di un nodo i. Le variabili left e right indicano il nodo figlio sinistro e destro del nodo iniziale s.

Organizziamo quindi il nodo i e i suoi sottoalberi dall'array A di input in modo tale da soddisfare la proprietà max-heap.

Utilizzando Max−Heapify costruiamo un max-heap. Iniziamo il nostro algoritmo con un nodo che si trova al livello più basso dell'albero e che ha dei nodi figli. Quindi disponiamo il nodo corrente e i suoi nodi figli in base alla proprietà max-heap.

![Image on page 31, not described yet](images/28bee256d9e6.webp)

Correttezza:

![Image on page 31, not described yet](images/0efeb790e8e9.webp)

![Image on page 31, not described yet](images/5b0119b6e900.webp)

In merito alla complessità, tutto dipende dall’albero, il quale avrà *n* elementi possibili.

Infatti, la complessità O(ℎ), con *h* altezza del sottoalbero, alternativamente O(log(n)).

Se invece fosse visto come ricorrenza, si può dimostrare con il Master Theorem:

![Image on page 31, not described yet](images/80618d6052c0.webp)

![Image on page 31, not described yet](images/877c0083626b.webp)

![Image on page 31, not described yet](images/c7a932c54e2c.webp)

Per costruire un Max Heap, ci vuole una procedura apposita, chiamata Build−Max−Heap, dato A array le foglie sono radici di Max Heap e, ricorsivamente, si controlla ogni singolo elemento, come si vede di seguito: 31

![Image on page 32, not described yet](images/0f91fea12b58.webp)

Dato quindi A array visto come heap (A. size = n), i nodi foglia sono A\[i\], con i \>= \|\_n/2\_\| + 1.

Infatti:

![Image on page 32, not described yet](images/e29752814a7f.webp)

Andiamo quindi alla procedura di costruzione Build−Max−Heap.

Animazione di costruzione di heap: https://www.tutorialspoint.com/data\_structures\_algorithms/images/max\_heap\_deletion\_animation.gif

![Image on page 32, not described yet](images/4bd41f93b106.webp)

La proprietà è data dal fatto che, ∀j\> i, A\[j\] è radice di max heap.

- Inizio → I = \|\_A. size/2\_\|, ∀j\> i, A\[j\] foglia è radice di max heap.
- Mantenimento → Left e Rigℎt sono \> i e quindi sono radice di max heap. La procedura

![Formula, read automatically: MaxHeapify(A,i)](images/fe428c8b6356.webp)

- Conclusione → i= 0, ∀j\> 0, A\[j\] radice di max heap

Ora, vedendo un limite superiore semplificato, avremmo che, per n/2 iterazioni, con:

![Image on page 33, not described yet](images/542d192766e3.webp)

Ottenendo quindi che il costo totale è O(nlogn).

Volendo fare un calcolo più preciso (inserito solo per completezza):

![Image on page 33, not described yet](images/c6f31c39b603.webp)

Ora, passiamo finalmente ad

![Image on page 33, not described yet](images/2f74422154bc.webp)

Heapsort, per cui la radice di un

Max Heap contiene il valore massimo. Quindi, la prima operazione, e quella su cui si basa Heapsort, consiste nel mettere la radice in ultima posizione.

![Image on page 33, not described yet](images/aaa0ab5fe7cb.webp)

Poi chiama MaxHeapify sul resto dell’array per renderlo un Max Heap, e itera il procedimento sul nuovo array.

![Image on page 33, not described yet](images/ab788a3f3591.webp)

Correttezza:

- Invariante → A\[1, … i\] max heap e A\[i+ 1, … n\] ordinato e A\[1, … i\] ≤A\[i+ 1, … n\]
- Conclusione → i= 1, A\[1\] max heap, A\[2, … n\] (A\[1\] ≤ A\[2, … n\] → A\[1, … n\] ordinato

Uso di Max Heap → Le code con priorità.

Esse sono strutture dinamiche con un insieme *S* di elementi. Su di esse definiamo varie operazioni, quali

![Formula, read automatically: Insert, Max, ExtractMax, ecc.](images/c64d409f2497.webp)

L’idea è usare un Max Heap A per una serie di procedure.

Ad esempio, voglio trovare il massimo di una coda con la procedura Max; esso, avendo un Max Heap, corrisponderà alla radice.

![Image on page 34, not described yet](images/4f332df0cf2b.webp)

Ulteriore procedure l’estrazione del massimo con la procedura Extract−Max, la quale salva il primo elemento (più grande, radice), scambia primo ed ultimo elemento e ripristina le proprietà di Max Heap attraverso MaxHeapify.

![Image on page 34, not described yet](images/0d9f8582030c.webp)

In merito all’inserimento, le cose diventano più delicate. L’idea è quella di inserire in coda ad A: in questo modo, l’unico elemento che potrebbe compromettere la proprietà di Max Heap è la cella di indice i (nel nostro caso, l’ultima).

Deve quindi valere che ∀j≠i A\[j\] ≤antenati

![Image on page 34, not described yet](images/fc57d2a3560b.webp)

Ogni volta, bisogna sempre ristabilire le proprietà di Max Heap e quindi usiamo la procedura MaxHeapifyUp, per la quale si trasforma A in un max heap.

![Image on page 34, not described yet](images/4736f6a0883c.webp)

Correttezza:

![Image on page 34, not described yet](images/20dcce4d1762.webp)

![Image on page 34, not described yet](images/76e0746af455.webp)

![Image on page 35, not described yet](images/84e0c8044b7f.webp)

![Image on page 35, not described yet](images/767a78a70b94.webp)

![Image on page 35, not described yet](images/0f41cea86eff.webp)

![Image on page 35, not described yet](images/2bafc428b285.webp)

Complessità → O(logn)

La funzione *Insert*, dunque, ha il seguente pseudocodice:

![Image on page 35, not described yet](images/71fefa004ad2.webp)

![Image on page 35, not described yet](images/d4639073a0fb.webp)

L’aumento della chiave con IncreaeKey permette quindi di introdurre un valore e ristabilire di volta in volta le proprietà di max heap.

![Image on page 35, not described yet](images/40ce28b8e6c8.webp)

Similmente, anche CℎangeKey permette di trovare il nodo della chiave, cambiare la chiave del nodo con la nuova chiave, ristabilire la proprietà di heap per il nodo e aggiornare correttamente.

![Image on page 36, not described yet](images/5bdaaff68afb.webp)

Può usare valori qualsiasi, ma è corretto per la seguente proprietà

![Formula, read automatically: Se∀j≠i A\[j\] ≥discendenti ⇒ dopo MaxHeapify ho un Max Heap.](images/9e3c6d0a814f.webp)

Altre operazioni (citate per completezza) → Delete e Decrease−Key

![Image on page 36, not described yet](images/0252c0c52342.webp)

![Image on page 36, not described yet](images/c851a968af6a.webp)

### Lezione 6: Quicksort

L’algoritmo di ordinamento più utilizzato e generalmente più efficiente con O(n2) come caso pessimo ed O(nlogn) come caso medio e migliore è proprio quicksort. Viene definito “algoritmo in-place/in loco”, cioè un algoritmo che non ha bisogno di spazio extra e produce un output nella stessa memoria che contiene i dati trasformando l'input "in-place". Tuttavia, è consentito un piccolo spazio aggiuntivo costante per le variabili. Fu inventato del 1961. Prevede delle costanti additive e moltiplicative basse.

Anche questo algoritmo è basato sul paradigma divide-et-impera, infatti, per ordinare A\[p, … r\]:

![Image on page 36, not described yet](images/29fcb274f066.webp)

![Image on page 36, not described yet](images/8a9f1ecf5ac0.webp)

![Image on page 36, not described yet](images/9b37c28dfd3e.webp)

![Image on page 36, not described yet](images/8dd88aec7ba8.webp)

![Image on page 36, not described yet](images/5a8ac25a47c9.webp)

Per ordinare un array, seguite i passaggi seguenti:

- Si sceglie come perno/pivot un qualsiasi valore di indice dell'array.
- Quindi si partiziona l'array in base al pivot.
- Quindi si esegue un quicksort ricorsivo della partizione di sinistra.
- Successivamente, si esegue un quicksort ricorsivo della partizione corretta.

Diamo un'occhiata più da vicino alla partizione di questo algoritmo:

- Si sceglie un pivot qualsiasi, ad esempio il valore più alto dell'indice.
- Si prenderanno due variabili per puntare a sinistra e a destra dell'elenco, escludendo il pivot.
- La sinistra punterà all'indice più basso e la destra all'indice più alto.
- Ora si spostano a destra tutti gli elementi maggiori del pivot.
- Quindi si sposteranno tutti gli elementi più piccoli del perno nella partizione di sinistra.

![Image on page 37, not described yet](images/07bd37322ecc.webp)

![Image on page 37, not described yet](images/0dedb9a0eda2.webp)

Per l’algoritmo di partizione Partition un approfondimento:

Innanzitutto, concettualmente la funzione di partizione è in realtà una funzione che produce tre valori: gli elenchi di tutto ciò che è minore e maggiore del perno e il perno stesso. Questo è un po' oscurato dal fatto che il valore che restituisce è un indice dell'array; questo perché i due elenchi vengono "passati" al chiamante nell'array stesso e l'indice comunica tutto ciò che serve:

1. L'indice punta alla cella che contiene il pivot.

2. Tutti gli indici minori puntano a celle con valori minori del pivot.

3. Tutti gli indici maggiori puntano a celle con valori maggiori.

Ora, con queste conoscenze, lo scopo della partizione dovrebbe essere chiaro: data una porzione non ordinata dell'array (designata da *low* e *high*), essa sceglie un pivot e riordina quella porzione dell'array in modo che le affermazioni (1), (2) e (3) di cui sopra siano valide.

L'ultima domanda riguarda il modo in cui la partizione svolge il suo lavoro. Il ciclo for lo fa mantenendo la regola che, alla fine di ogni iterazione, ogni cella compresa tra lo (incluso) e i (esclusivo) contiene un elemento non superiore al pivot. (L'elemento i e tutti quelli che seguono possono essere o meno maggiori del perno). Chiameremo questi elementi minori - da A\[low\] ad A\[i−1\] - "il fronte".

Nel blocco if del ciclo, scambiando A\[i\] con A\[j\] e incrementando i si ha l'effetto di spostare un numero inferiore al perno nella parte anteriore.

Al termine del ciclo, tutti i numeri inferiori o uguali al perno sono stati spostati in avanti. Scambiando A\[i\] con A\[ℎigℎ\] - ricordandosi che A\[ℎigℎ\] era il pivot - si sposta il perno nel primo slot dopo il fronte. A quel punto, i tre criteri (1, 2 e 3) sono validi.

![Image on page 37, not described yet](images/be6bc98eb5be.webp)

![Image on page 37, not described yet](images/5749c1c58284.webp)

Correttezza

![Image on page 38, not described yet](images/0619b471cbd6.webp)

![Image on page 38, not described yet](images/1ac6be65d455.webp)

![Image on page 38, not described yet](images/f9469b7f7947.webp)

![Image on page 38, not described yet](images/654462fddde6.webp)

![Image on page 39, not described yet](images/a2124ca398a5.webp)

![Image on page 39, not described yet](images/c14d4e38d2cc.webp)

![Image on page 40, not described yet](images/d459bd7a6d49.webp)

Per quanto riguarda la complessità di Quicksort:

![Image on page 40, not described yet](images/4b93e9ff1854.webp)

Caso peggiore → Massimo sbilanciamento e occorre controllare tutto l’array, controllando partizione per partizione.

![Image on page 40, not described yet](images/8e285e96a488.webp)

![Image on page 40, not described yet](images/aeef4c45ee1e.webp)

Infatti, si considera da un punto di vista matematico l’esame di tutta la partizione, considerando un esame in due parti (lineare per due volte), di entrambe le partizioni e sintetizzando il tutto con una sommatoria di Gauss:

![Image on page 40, not described yet](images/1e2b781050e8.webp)

In modo concreto, si può invece vedere che esso è visibile come una ricorrenza con termine (an + b) lineare per esaminare tutte le partizioni ed (n-1) ipotizzando l’ordinamento successivo di ogni elemento, risolvibile (volendo) per sostituzione.

![Image on page 40, not described yet](images/cc608579c631.webp)

Da un punto di vista di complessità:

![Image on page 41, not described yet](images/4d3db9a0b023.webp)

![Image on page 41, not described yet](images/170b88ecbcbf.webp)

Caso migliore → Partizione perfettamente bilanciata

![Image on page 41, not described yet](images/3905d6c2cccf.webp)

Analizzare il caso medio è un po' più complicato. Assumiamo che l'array sia in ordine casuale, in modo che ogni elemento abbia la stessa probabilità di essere selezionato come perno. In alternativa, possiamo selezionare il perno in modo casuale, in modo che l'ordine originale dell'array non abbia importanza; in entrambi i casi si giunge alla stessa conclusione.

Se i numeri dell'array sono \[1, 2, 3, 4, 5\], ad esempio, ogni numero ha una probabilità di 1/5 di essere scelto come perno.

- Se viene scelto 1 come perno, allora le chiamate ricorsive sono su array di dimensioni 0 e 4. Se 2 è il perno, allora le chiamate ricorsive sono su array di dimensioni 0 e 4.
- Se il perno è il 2, le chiamate ricorsive sono su array di dimensione 1 e 3.
- Se il perno è 3, le chiamate ricorsive saranno effettuate su array di dimensione 2 e 2. Se il perno è 4, le chiamate ricorsive saranno effettuate su array di dimensione 0 e 4.
- Se il perno è 4, le chiamate ricorsive verranno effettuate su array di dimensione 3 e 1.
- Se il perno è 5, le chiamate ricorsive saranno effettuate su matrici di dimensione 4 e 0. La ricorsività è quindi che T è il risultato di una serie di chiamate ricorsive.

Quindi la ricorrenza è che T(5) è 1/5 di T(4) + T(0), T(3) + T(1), T(2) + T(2), T(1) + T(3) e T(0) + T(4), più un termine O(n) per il costo del partizionamento. La forma generale di questa relazione di ricorrenza è una somma su ogni possibile pivot, divisa per il numero di pivot possibili:

![Image on page 42, not described yet](images/083c0d4a46a0.webp)

La soluzione a questa relazione di ricorrenza è che T(n) è in O(n log n).

Quanto appena presentata è la situazione più tipica: alternanza di partizionamenti “ottimi” e “pessimi”. Come mostrato dall’esempio, l’idea è che si abbia un partizionamento proporzionale p nel caso in cui si ipotizzi, partendo da un partizionamento

![Image on page 42, not described yet](images/71ac9bdec704.webp)

casuale, una situazione del tipo:

![Image on page 42, not described yet](images/796429f508ee.webp)

Normalmente, al di là di questi due casi, l’input non ha una distribuzione uniforme, ma è quasi ordinato. Si usa una versione di Partition in grado di rendere impossibile il partizionamento costante.

![Image on page 42, not described yet](images/d0c0380d059e.webp)

Esiste una variante di QuickSort a Tre Partizioni.

Quicksort con RandomizedPartition funziona bene ed evita, quasi in ogni circostanza, di imbattersi nel caso 42 pessimo, ad eccezione di un caso particolare: se in

![Image on page 43, not described yet](images/54bc08e777f3.webp)

input viene dato un array con tutti gli elementi uguali, si ottiene il temuto caso pessimo O(n2).

Per ovviare al problema, è sufficiente partizionare

Quicksort in tre partizioni invece di due.

Dato un pivot *x*, si partiziona *A* come a lato:

In 3 Way QuickSort/Tripartition, un array A\[l. . r\] viene diviso in 3 parti: a) A\[l. . i\] elementi inferiori al pivot. b) A\[i+ 1. . j−1\] elementi uguali al perno. c) A\[j. . r\] elementi maggiori del perno.

![Image on page 43, not described yet](images/4c314c7fa09b.webp)

In merito all’ordinamento, consideriamo una *permutazione* (insieme di elementi casuali) ordinata di a1, … an. L’ordinamento è basato comunque su confronti e, immaginando ciascun elemento sia distinto, anche contando solo *alcune* operazioni, viene garantito un bilanciamento qualora gli elementi siano disposti casualmente.

Similmente, un algoritmo può essere rappresentato attraverso un albero di decisione. Esso è una rappresentazione astratta dell’esecuzione di un algoritmo su input di dimensione prefissata.

Semplicemente, un nodo rappresenta un valore e ogni ramo a sx rappresenta un valore \<= (generalmente anche un valore di scelta *S*ì) e ogni a ramo a dx rappresenta un valore \> (generalmente anche un valore di scelta No). L’altezza in un albero di decisione dà *il numero di confronti necessari*.

![Image on page 44, not described yet](images/ec68e1f36454.webp)

Per esempio, su InsertionSort, con un array A\[1,2,3\] con n= 3:

![Image on page 44, not described yet](images/6a6f7fa7eeea.webp)

![Image on page 44, not described yet](images/aabc47ce7a54.webp)

Dato che ogni foglia corrisponde ad una decisione, allora:

- ogni permutazione deve comparire in almeno una foglia (tutte hanno valori diversi)
- ogni foglia contiene una sola permutazione

Normalmente, la complessità è di ordine O(nlogn).

![Image on page 44, not described yet](images/f9a6de83856c.webp)

### Lezione 7: Counting Sort

Il counting sort è una tecnica di ordinamento stabile, utilizzata per ordinare gli oggetti in base alle chiavi che sono piccoli numeri. Conta il numero di chiavi i cui valori sono uguali. Questa tecnica di ordinamento è efficiente quando la differenza tra le diverse chiavi non è così grande, altrimenti può aumentare la complessità dello spazio.

*Come funziona:*

#### 1. Scopri l'elemento massimo (sia max) dall'array specificato.

![Image on page 45, not described yet](images/ff4c7aef546f.webp)

#### 2. Inizializzare una matrice di lunghezza max+1 con tutti gli elementi 0. Questa matrice viene utilizzata per memorizzare il conteggio degli elementi nella matrice.

![Image on page 45, not described yet](images/d27bc44236ff.webp)

#### 3. Memorizza il conteggio di ciascun elemento nel rispettivo indice nell’array count.

#### Ad esempio: se il conteggio dell'elemento 3 è 2, 2 viene memorizzato nella terza posizione dell’array count. Se l'elemento "5" non è presente nell'array, 0 viene memorizzato nella quinta posizione.

![Image on page 45, not described yet](images/31bd5832e8f6.webp)

#### 4. Memorizzare la somma cumulativa degli elementi dell’array count. Aiuta a posizionare gli elementi nell'indice corretto dell'array ordinato.

![Image on page 45, not described yet](images/ac7c7d5355c3.webp)

#### 5. Individuare l'indice di ogni elemento della matrice originale nell’array count.

#### Questo dà il conteggio cumulativo. Posizionate l'elemento in corrispondenza dell'indice calcolato come mostrato nella figura seguente.

![Image on page 46, not described yet](images/65ebab9c7cd5.webp)

#### 6. Dopo aver posizionato ogni elemento nella sua posizione corretta, diminuisci il suo conteggio di uno.

![Image on page 46, not described yet](images/32ca56a9ebe4.webp)

Cerchiamo di capirlo con l'aiuto di un esempio.

1. Per semplicità, considerare i dati nell'intervallo da 0 a 9.

2. Dati di input: {1, 4, 1, 2, 7, 5, 2}

3. Prendere un array di conteggio per memorizzare il conteggio di ogni oggetto univoco.

![Image on page 47, not described yet](images/ad9c0d24a54b.webp)

1. Ora memorizza il conteggio di ogni elemento univoco nell’array count

2. Se un elemento si ripete, è sufficiente aumentarne il numero.

![Image on page 47, not described yet](images/5f0d9dd1410a.webp)

Qui, il conteggio di ogni elemento univoco nella matrice di conteggio è come mostrato di seguito:

![Formula, read automatically: Index: 0 1 2 3 4 5 6 7 8 9 Count: 0 2 2 0 1 1 0 1 0 0](images/58cc703c150e.webp)

![Image on page 47, not described yet](images/da83147e4ba6.webp)

Modificare l’array count in modo che ogni elemento in ogni indice memorizzi la somma dei conteggi precedenti.

![Formula, read automatically: Index: 0 1 2 3 4 5 6 7 8 9 Count: 0 2 4 4 5 6 6 7 7 7](images/40f17c556ec1.webp)

L’array di count modificato indica la posizione di ciascun oggetto nella sequenza di output.

#### Individuare l'indice di ogni elemento dell’array originale nell’array count. Questo dà il co cumulativo

![Image on page 48, not described yet](images/34a7fe01d89f.webp)

![Image on page 48, not described yet](images/8e354eebfd49.webp)

Ruotare l'array in senso orario per una volta.

![Formula, read automatically: Index: 0 1 2 3 4 5 6 7 8 9 Count: 0 0 2 4 4 5 6 6 7 7](images/cb377a23c263.webp)

![Image on page 48, not described yet](images/6f3108c4532f.webp)

1. Output di ogni oggetto dalla sequenza di input seguito dall'aumento del conteggio di 1.

2. Elaborare i dati di input: 1, 4, 1, 2, 7, 5, 2. La posizione di 1 è 0.

3. Metti i dati 1 all'indice 0 in output. Aumentare il conteggio di 1 per posizionare il dato successivo 1 in un indice 1 maggiore di questo indice.

![Image on page 49, not described yet](images/0a419e7f5541.webp)

Dopo aver posizionato ogni elemento nella sua posizione corretta, diminuisci il suo conteggio di uno. La complessità è lineare, tecnicamente O(n+ k), dove *n* è il numero di elemento e *k* è il range (tra minimo e massimo). Il problema di CountingSort è proprio la memoria. Infatti, al crescere di k, la memoria richiesta per allocare C cresce esponenzialmente.

![Image on page 49, not described yet](images/7153dacecd00.webp)

Per capire perché l'ordinamento per conteggio è stabile, è necessario comprendere che l'ordinamento per conteggio non può essere utilizzato solo per ordinare un elenco di numeri interi, ma anche per ordinare un elenco di elementi la cui chiave è un numero intero, e questi elementi saranno ordinati in base alle loro chiavi con informazioni aggiuntive associate a ciascuno di essi.

Poiché ogni elemento non contiene solo un intero come chiave, ma anche alcune informazioni aggiuntive, anche se la loro chiave è la stessa, si può dire che ogni elemento è diverso utilizzando le informazioni aggiuntive, in modo da poter dire se si tratta di un algoritmo di ordinamento stabile (sì, è un algoritmo di ordinamento stabile se implementato in modo appropriato).

Per realizzare la stabilità, si scorre A dal fondo nell’ultimo ciclo. Questo *preserva gli elementi nel loro ordine* *originale*. Altri algoritmi stabili sono Insertion Sort e MergeSort mentre QuickSort ed Heapsort non sono stabili. Tecnicamente:

![Image on page 49, not described yet](images/39ec22bce861.webp)

Esiste una possibile semplificazione dell’algoritmo:

![Image on page 50, not described yet](images/9997acac820c.webp)

essa conta sempre gli elementi e li riorganizza riordinandoli come visto.

La differenza sta nel fatto che *se ci sono elementi che* *compaiono poche volte o anche una sola, l’algoritmo* *le posiziona direttamente sapendo che è ordinato*.

Esso ragiona sulla chiave e non sul valore; invece, la versione generalizzata usa gli oggetti e, anche se gli oggetti compaiono più volte, non effettua alcuna ottimizzazione.

Questo è possibile grazie al salvataggio direttamente in C con A interno; permette quindi di risparmiare un ciclo di analisi, lavorando direttamente sul conteggio degli elementi e accorgendosi quando li deve ordinare. Funziona solo se non ci sono dati satellite (quindi, in sola presenza di un array lineare).

### Lezione 8: Radix Sort

Il Radix sort è un algoritmo di ordinamento che ordina gli elementi raggruppando prima le singole cifre tutte nella stessa attuale posizione. Quindi, ordina gli elementi in base al loro ordine crescente/decrescente. L’idea è quella di ordinare cifra per cifra con un algoritmo stabile e risolvere i problemi di memoria di Counting Sort. Ci sono due idee per farlo:

1) partire dalla cifra più significativa

2) ordinare dalla cifra meno significativa a quella più significativa

![Image on page 50, not described yet](images/bb8dab57803c.webp)

![Image on page 50, not described yet](images/221e9e24f5fc.webp)

Correttezza → Invariante Aj-1 ordinato

- Inizio: j = 1, Aj-1 = A0
- Mantenimento: Aj-1 ordinato e ordino rispetto alla j-esima cifra con un algoritmo stabile

![Formula, read automatically: Aj ordinato ∀i, i′ i≤i′ A(j−1)\[i\] ≤A(j−1)\[i′\]](images/23986778e554.webp)

2 Possibilità:

![Formula, read automatically: 1) aj≠aj′ ⇒aj\< aj′ 2) aj= aj](images/20f05fda78c9.webp)

′ ⇒ dato che abbiamo usato un algoritmo stabile ⇒A(j−1)\[i\] ≤A(j−1)\[i′\]

![Image on page 51, not described yet](images/2a5bb1fb1685.webp)

Complessità → (*d cifre* *b base*

![Image on page 51, not described yet](images/f21024ee01d0.webp)

*n* elementi dell’array)

Lezione 9: Tabelle Hash

La tabella hash è una struttura di dati che memorizza i dati in modo associativo. In una tabella hash, i dati sono memorizzati in un formato array, dove ogni valore di dati ha un proprio valore di indice univoco. L'accesso ai dati diventa molto veloce se si conosce l'indice del dato desiderato.

In questo modo, diventa una struttura di dati in cui le operazioni di inserimento e ricerca sono molto veloci, indipendentemente dalla dimensione dei dati. La tabella Hash utilizza un array come supporto di memorizzazione e usa la tecnica dell'hash per generare un indice in cui un elemento deve essere inserito o da cui deve essere individuato.

In particolare, si considera *U* come insieme (universo) della chiavi, visto come U= 0,1, … , \|U\| −1

La tabella hash T viene vista come array T \[0, . . . \|U\| − 1 \], in cui un elemento *x* è inserito in T\[x. key\]

![Image on page 51, not described yet](images/91d776338a4f.webp)

![Formula, read automatically: T\[j\] = tale che key= j(se c′è) l′elemento x della collezion nil altrimenti](images/2fb913ce2fb4.webp)

Problemi:

1) Non è possibile avere oggetti con la stessa chiave

2) OK se il numero \|U\| è piccolo

Consideriamo 3 operazioni:

![Image on page 52, not described yet](images/946015986010.webp)

Problema e.g. consideriamo che la key sia di 8 caratteri (e 8 bit per rappresentare un carattere). Risulta molto costosa in termini di memoria la tabella hash. 1 carattere → 8 bit → 28 caratteri 28 x … 28 stringhe = 264 stringhe ≃16 ∗108

Obiettivo: Usare quantità di memoria proporzionale al numero di elementi da memorizzare

Idea: Creazione di una tabella T di dimensione m \<\< \|U\|

![Image on page 52, not described yet](images/926ebeac0727.webp)

![Image on page 52, not described yet](images/bc17a66cc1b8.webp)

La collisione/conflitto si verifica con n = numero di elementi memorizzati se m≪\|U\| se n\> m.

Il principio è il *pigeonhole principle,* quindi nella tabella hash, ogni valore trova una corrispondenza.

Il pigeonhole principle è una delle idee più semplici ma più utili della matematica e può aiutarci in questo caso. Una versione di base dice che se (N+1) piccioni occupano N buche, allora in qualche buca devono esserci almeno 2 piccioni. Quindi, se 5 piccioni occupano 4 buche, deve esserci una buca con almeno 2 piccioni. Ci sono due soluzioni possibili:

1) Chaining

2) Open Addressing

Il Chaining propone come soluzione quella di mettere sulla tabella liste dinamiche di elementi, invece che singoli elementi, in modo che in caso si incorra in una cella già occupata dopo un hashing, l’elemento venga inserito in coda (o in testa) alla lista.

Nell'approccio di concatenamento, la tabella hash è una matrice di elenchi collegati, cioè ogni indice ha un proprio elenco collegato. Tutte le coppie chiave-valore mappate allo stesso indice saranno memorizzate nell'elenco collegato di quell'indice.

L’assunzione è che ℎ (funzione di ℎasℎ) si calcola in O(1).

![Image on page 53, not described yet](images/89052038a411.webp)

![Image on page 53, not described yet](images/b93e1ee6fb4d.webp)

Ci sono come operazioni:

![Image on page 53, not described yet](images/971bfaae9ab1.webp)

L’operazione peggiore è quella di ricerca, dove alla peggio la complessità è lineare.

Il caso medio, invece, partendo da:

- m = \# celle tabella
- n = \# elementi inseriti
- α = n/m che può essere minore, maggiore oppure uguale ad 1.

La qualità di una funzione hash si valuta in base alla distribuzione dell’input.

Ipotesi: *Hashing uniforme semplice*

Ogni elemento x in input ha la stessa probabilità di 1/m di essere “indirizzato” in una qualunque delle m celle. Esso è indicato come nj = lunghezza lista in T\[j\]

![Image on page 54, not described yet](images/6bc84f02d563.webp)

Il *costo medio di Search* è dato dalla ricerca di una chiave non presente *k*:

- calcolo ℎ(k) = j costo O(1)
- accedo alla lista T\[j\]
- scorro la lista T\[j\] fino in fondo (nj elementi) → costo nj

![Formula, read automatically: Costo: θ(1 + α)](images/2c92c181ff46.webp)

Ricerca di una chiave presente

- calcolo ℎ(k) = j costo O(1)
- accedo alla lista T\[j\]
- scorro la lista T\[j\] fino a trovare l’elemento con chiave *k*

![Formula, read automatically: Costo → 1 + nj/2 ⇒1 + α/2](images/2d1e7685e1fb.webp)

Più precisamente: cerco *x* con chiave x. key = k.

![Image on page 54, not described yet](images/fc05ead63be6.webp)

![Image on page 55, not described yet](images/e93c90beccec.webp)

In conclusione: costo della ricerca (in media)

- elemento assente θ(1 + α)
- elemento presente θ(1 + α/2)

Nota: se assumiamo n ≤ c m α = n/m ≤ c (c costante)

### Come definire (buone) funzioni di hash?

Nota: se le chiavi fossero numero reali k∈\[0,1)

![Formula, read automatically: ℎ(k) = ⌊mx⌋](images/9c034aa37823.webp)

soddisfa la proprietà di hashing uniforme.

L’ipotesi di hash uniforme semplice dipende dalle probabilità con cui vengono estratti gli elementi da inserire; probabilità che in genere non sono note. Le funzioni hash che descriveremo assumono che le chiavi siano degli interi non negativi.

*Metodo della divisione*

![Image on page 55, not described yet](images/f15c872812e9.webp)

La scelta di *m* è critica

![Formula, read automatically: - m= 2p](images/e1437be0cf69.webp)

![Image on page 55, not described yet](images/808fe57df88d.webp)

![Formula, read automatically: - m= 2p−1](images/80dc643f41d0.webp)

![Image on page 55, not described yet](images/89868fdebfab.webp)

ℎ(k) = ℎ(k′) se k si ottiene “permutando” k′. Es. → numero divisibile per 9 ⟺∑ cifre divisibile per 9 *Metodo della moltiplicazione*

![Formula, read automatically: Se x ∈\[0, 1) ℎ(x) = ⌊(mx)⌋](images/cf4c5a9fa13b.webp)

ma la nostra chiave è k∈0,1, … , \|U\| −1

Dato k

- fisso costante A∈(0,1) (0 \< A\< 1)

![Formula, read automatically: ➔ k ∗ A =](images/015a30241d96.webp)

![Image on page 56, not described yet](images/923e5320fdf7.webp)

![Formula, read automatically: ℎ(k) = ⌊(m(k∗A mod 1))⌋](images/8a5e71329536.webp)

Pro:

- m non critico

![Formula, read automatically: - A non critico (A= (sqrt(5) −1)/2](images/ffc4e8f73be3.webp)

Contro:

![Image on page 56, not described yet](images/698922430cc7.webp)

= p bit più significativi della parola meno significativa di

![Formula, read automatically: k∗q](images/185d19256ba4.webp)

Open Addressing

Idea: memorizzo gli elementi dell’insieme dinamico solo nello spazio della tabella

![Image on page 56, not described yet](images/ccea85f7095e.webp)

![Image on page 56, not described yet](images/29f941f51b55.webp)

Funzione di hash ℎ(k, i) con k chiave ed i \# tentativo.

La funzione hash specifica l'ordine degli slot da sondare (provare) per una chiave (per inserire/ricercare/cancellare).

![Image on page 57, not described yet](images/8bd23c148a55.webp)

![Image on page 57, not described yet](images/9d792c9440fd.webp)

![Image on page 57, not described yet](images/ead787b4304c.webp)

Sequenza di ispezione

![Formula, read automatically: Permutazione di 0, 1, . . . , m−1](images/0f6687624544.webp)

![Image on page 57, not described yet](images/2d035fa69709.webp)

Operazioni possibili:

![Image on page 57, not described yet](images/3c8ad3b849aa.webp)

![Image on page 57, not described yet](images/041ce583ecca.webp)

![Image on page 57, not described yet](images/1a7e91fa5621.webp)

![Image on page 57, not described yet](images/fc4a4f55aeb8.webp)

![Image on page 58, not described yet](images/c5b1d2c1a5a7.webp)

L’Open Addressing risulta una soluzione inefficiente in caso avvengano molte cancellazioni. Similmente, giusto per citarla, è possibile anche attuare una *randomizzazione* dell’input, per avere una distribuzione più uniforme delle chiavi nelle liste e non dipendente dall’input. La complessità sarà sempre θ(1 + α)

Hashing uniforme

Ogni elemento determina con la stessa probabilità una qualunque delle m! sequenze di ispezione.

![Image on page 58, not described yet](images/1ea712466e93.webp)

In questo contesto le *funzioni di hash* sono:

1) Ispezione lineare. Fisso ℎ(k) funzione di hash e ℎ′(k+ 1) = (ℎ(k) + i) mod m

![Image on page 58, not described yet](images/06764fc682c5.webp)

*Vantaggi:* Semplice / Poche permutazioni (m dipende solo da ℎ′(k))

*Svantaggio:* Addensamento primario (addensamenti di celle occupate)

![Image on page 58, not described yet](images/ff35cfb6f769.webp)

2) Ispezione quadratica

Dato ℎ(k) funzione di hash ℎ′(k, i) = (ℎ(k) + c1i+ c2i2) mod m con c1, c2 opportune e c2 \> 0

Addensamento secondario (addensamento quadratico di celle occupate) \# sequenze di ispezione dipende solo da ℎ(k) mod m ⇒ m possibilità

3) Doppio Hashing

Siano ℎ1(k), ℎ2(k) funzioni di hash di un solo argomento.

![Formula, read automatically: ℎ(k, i) = (ℎ1(k) + iℎ2(k)) mod m)](images/ead834986689.webp)

![Image on page 59, not described yet](images/9f753fa8dff1.webp)

*Come mi assicuro che vengano ispezionate tutte le celle?*

Condizione: ℎ2(k) e m sono relativamente *primi* (MCD(ℎ2(k), m), quindi tutti i valori primi tra di loro

![Formula, read automatically: Dati i, i′ \< m i≠i′ ⇒ℎ(k, i) ≠ℎ(k, i′)](images/a0339129ec9d.webp)

Con m2 sequenze di ispezione:

![Image on page 59, not described yet](images/eecc2cb44108.webp)

![Image on page 59, not described yet](images/198d7fb9ec41.webp)

*Costo*

Il costo della funzione Searcℎ con *hashing uniforme* è riassunta come:

![Image on page 60, not described yet](images/dce7ad8db6c5.webp)

- *Ricerca di una chiave non presente*

![Image on page 60, not described yet](images/c918eaecb9f4.webp)

- *Ricerca di una chiave presente*

![Image on page 60, not described yet](images/8c58e4179196.webp)

![Image on page 61, not described yet](images/ff2ec6c068b1.webp)

![Image on page 61, not described yet](images/3f452330f14e.webp)

#### Lezione 10: Alberi binari di ricerca: descrizione ed operazioni

Un albero binario è una struttura di dati ad albero composta da *nodi*, ognuno dei quali ha al massimo due figli, chiamati nodo destro e nodo sinistro. L'albero inizia con un singolo nodo, noto come *radice*.

Matematicamente:

- nodi x ed elemento/valore/chiave x. key
- operazioni hanno costo O(ℎ) quando non bilanciato, O(log(n)) se bilanciato

Noi esamineremo:

- i binary search trees/alberi binari di ricerca/BSTs
- alberi Red-Black/RB-Trees

In merito agli alberi binari (definizione induttiva):

![Image on page 61, not described yet](images/3922736dab01.webp)

![Image on page 61, not described yet](images/aff306184f07.webp)

In merito invece agli alberi binari di ricerca

![Image on page 62, not described yet](images/62566a46f465.webp)

![Image on page 62, not described yet](images/8d069fe66fc4.webp)

![Image on page 62, not described yet](images/0bccd3437793.webp)

Listiamo le operazioni possibili:

- Visita simmetrica/InOrder: elencare gli elementi del sottoalbero radicato in un nodo x in ordine di chiave crescente

![Image on page 62, not described yet](images/eee148b890d1.webp)

![Image on page 62, not described yet](images/7b8145a85904.webp)

![Image on page 62, not described yet](images/c185ecb278fb.webp)

La complessità di tale operazione è lineare, dato da una visita di tutto l’albero.

![Image on page 62, not described yet](images/a8fdf3119e4f.webp)

Dimostrandolo per induzione:

![Image on page 63, not described yet](images/de442a09f105.webp)

- Ricerca: data k chiave, cerca nel sottoalbero radicato nel nodo x un nodo con chiave k

In particolare:

![Image on page 63, not described yet](images/afc11a2be675.webp)

- Se x è nil → ritorna nil
- Se x. key = k → ritorna x

![Formula, read automatically: - Se k \< x. key → cerca in x. left - Se k \> x. key → cerca in x. rigℎt](images/d0dc08e848ac.webp)

La complessità, nel caso peggiore, è la ricerca che continua fino ad una foglia ed il cammino radicefoglia è quello massimo → altezza ℎ.

Complessità: O(ℎ)

L’albero può avere, alla peggio, anche struttura simil-lineare.

![Image on page 63, not described yet](images/b19b969d82af.webp)

![Image on page 63, not described yet](images/56a210737c1e.webp)

La procedura Searcℎ iterativa è così scritta:

![Formula, read automatically: Searcℎ (x, k) wℎile(x≠nil) and (x. key≠k) if k \< x. key x = x. left else x = x. rigℎt return x](images/782a96acf0ef.webp)

Attenzione: se dobbiamo esaminare tutto l’albero, nel caso peggiore avremo una complessità θ(n) sulla base di una relazione di ricorrenza T(n) = c + T(k) + T(n −k −1).

- Ricerca di *minimo* e *massimo* (rispettivamente, ricerca continuando ad andare verso sinistra oppure continuando ad andare verso destra). Per entrambi, la complessità è data dall’altezza dell’albero, in generale O(ℎ).

![Image on page 64, not described yet](images/ab9d1d48d78c.webp)

![Image on page 64, not described yet](images/71f32e54db32.webp)

- Successore: Si intende il nodo elencato dopo un nodo x passato come parametro in una visita simmetrica. Dato x in ABR:
- minimo tra i nodi più grandi di x
- nodo che segue x in una visita InOrder
- se x ha sottoalbero dx non vuoto → il successore è min(x. rigℎt)
- se x non ha sottoalbero dx → il successore è il più vicino antenato di x è nel sottoalbero sx

![Image on page 64, not described yet](images/bd4b1e061d5e.webp)

- Inserimento. La funzione Insert viene utilizzata per aggiungere

![Image on page 64, not described yet](images/7efa16e2d802.webp)

un nuovo elemento in un albero di ricerca binario in una posizione appropriata. La funzione Insert deve essere progettata in modo tale da non violare la proprietà dell'albero di ricerca binario a ogni valore.

- Allocare la memoria per l'albero.
- Impostare la parte dei dati sul valore e impostare il puntatore sinistro e destro dell'albero su NULL.
- Se l'elemento da inserire sarà il primo elemento dell'albero, i puntatori sinistro e destro di questo nodo punteranno a NULL.
- In caso contrario, controlla se l'elemento è inferiore all'elemento radice dell'albero; se è vero, esegue ricorsivamente l'operazione con la sinistra della radice.
- Se è falso, allora si esegue questa operazione ricorsivamente con il sottoalbero destro della radice.
- Cancellazione. Qui distinguiamo due casi:

1) z ha al più un figlio

2) z ha due figli → Pericoloso: ci sta il rischio che si copino i dati di y in z.

Creiamo una funzione Transplant, che cerca di sostituire il nodo u e il suo corrispondente sottoalbero con un altro nodo v e il suo sottoalbero. Suppongo che p stia per il genitore di un nodo. Esso ha complessità costante O(1) (letteralmente, sposta i nodi, per questo).

![Image on page 65, not described yet](images/814dd412b085.webp)

Inseriamo questa funzione in quanto utilizzata nella funzione di cancellazione dei BST Delete.

La funzione Delete viene utilizzata per eliminare il nodo specificato da un albero di ricerca binario. Tuttavia, è necessario eliminare un nodo da un albero di ricerca binario in modo tale da non violare le proprietà dell'albero di ricerca binario.

Esistono tre situazioni di eliminazione di un nodo dall'albero di ricerca binario.

1) Il nodo da eliminare è un nodo foglia

È il caso più semplice, in questo caso si sostituisce il nodo foglia con NULL e si libera semplicemente lo spazio allocato. Nell'immagine seguente, stiamo eliminando il nodo 85, poiché si tratta di un nodo foglia; quindi, il nodo verrà sostituito con NULL e lo spazio allocato verrà liberato.

![Image on page 65, not described yet](images/3d048e4d9589.webp)

2) Il nodo da eliminare ha un solo figlio.

In questo caso, si sostituisce il nodo con il suo nodo figlio e si elimina il nodo figlio, che ora contiene il valore da eliminare. È sufficiente sostituirlo con NULL e liberare lo spazio allocato.

Nell'immagine seguente, il nodo 12 deve essere eliminato. Ha solo un figlio. Il nodo verrà sostituito con il suo nodo figlio e il nodo 12 sostituito (che ora è un nodo foglia) verrà semplicemente eliminato.

![Image on page 65, not described yet](images/1cbdeaa0d9b5.webp)

3) Il nodo che deve essere cancellato ha due nodi figli

È un caso un po' più complesso rispetto agli altri due. Tuttavia, il nodo da eliminare viene sostituito con il 65 suo successore o predecessore in ordine ricorsivo, finché il valore del nodo (da eliminare) non viene collocato sulla foglia dell'albero. Al termine della procedura, si sostituisce il nodo con NULL e si libera lo spazio allocato.

Nell'immagine seguente, il nodo da eliminare è il nodo 50, che è il nodo radice dell'albero.

L'attraversamento in ordine sparso dell'albero è riportato di seguito.

![Image on page 66, not described yet](images/d6f7ff3d7785.webp)

![Formula, read automatically: 6, 25, 30, 50, 52, 60, 70, 75.](images/c9775f7ac962.webp)

sostituire 50 con il suo successore in ordine 52.

Ora 50 verrà spostato alla foglia dell'albero, che verrà semplicemente eliminata.

Fatte tutte queste premesse (meglio farle, per capire tutto), l’algoritmo è il seguente:

![Image on page 66, not described yet](images/5e9930fe6475.webp)

Attenzione: se dobbiamo esaminare tutto l’albero, nel caso peggiore avremo una complessità θ(n) sulla base di una relazione di ricorrenza T(n) = c+ T(k) + T(n−k−1).

#### Lezione 11: Red-Black Trees

I Red-Black Trees sono ABR i cui nodi hanno un bit extra riservato ad un campo colore x. color, che può essere: red per il rosso, black per il nero.

Un albero rosso-nero soddisfa le seguenti proprietà:

- Proprietà Rosso/Nero: Ogni nodo è colorato, rosso o nero.
- Proprietà della radice: La radice è nera.
- Proprietà delle foglie: Ogni foglia (NIL) è nera.
- Proprietà del rosso: Se un nodo rosso ha dei figli, questi sono sempre neri.
- Proprietà Depth: Per ogni nodo, qualsiasi percorso semplice da questo nodo a qualsiasi foglia discendente ha la stessa profondità nera (il numero di nodi neri).

Qui un esempio di RB-Tree:

![Image on page 67, not described yet](images/3b59a008fd5b.webp)

È possibile notare che:

- in caso non ci fossero nodi rossi, avremo un albero perfettamente bilanciato;
- in ogni cammino, il numero (\#) di nodi neri è almeno la metà del numero (\#) dei nodi rossi

![Image on page 67, not described yet](images/9618e1ddef36.webp)

![Image on page 67, not described yet](images/07f71fbe8099.webp)

Le operazioni degli RB-Trees saranno chiaramente simili a prima, in particolare:

![Formula, read automatically: - Searcℎ - Max - Min](images/2b8fe25680b6.webp)

- Succ (trovare il successore)
- Prec (trovare il predecessore → Se X ha due figli, il suo predecessore è il valore massimo nel suo sottoalbero sinistro e il suo successore il valore minimo nel suo sottoalbero destro. Se non ha un figlio a sinistra, il predecessore di un nodo è il suo primo antenato a sinistra.)
- Insert (*difficile mantenere la colorazione)*
- Delete (*difficile mantenere la colorazione*)

La complessità delle operazioni è sempre data dall’altezza ℎ dell’albero, come ℎ= O(log(n))

![Formula, read automatically: con ℎ≤2log2(n+ 1).](images/691317b23c24.webp)

Per quanto descritto per l’inserimento e la cancellazione, a cui ci riferiamo come RB−Insert e RB−Delete, occorre parlare di un’operazione ulteriore che deve essere fatta (come prima per Transplant), in questo caso le rotazioni.

Nell'operazione di rotazione, le posizioni dei nodi di un sottoalbero vengono scambiate.

Esistono due tipi di rotazioni:

1) Rotazione a sinistra

Nella rotazione a sinistra, la disposizione dei nodi a destra viene trasformata in quella dei nodi a sinistra.

![Image on page 68, not described yet](images/fb87d9e0e612.webp)

##### 1.  Sia l'albero iniziale:

##### 2.  Se y ha sottoalbero sinistro, assegnare x come padre del sottoalbero sinistro di y.

![Image on page 68, not described yet](images/f7b15af9f833.webp)

##### 3.  Se il padre di x è NULL, impostare y come radice dell'albero.

##### 4.  Altrimenti se x è il figlio sinistro di p, fai y come figlio sinistro di p.

![Image on page 68, not described yet](images/2144428ee746.webp)

##### 5.  Altrimenti assegna y come figlio giusto di p.

![Image on page 69, not described yet](images/44a468f7fdf2.webp)

2) Rotazione a destra

Nella rotazione a destra, la disposizione dei nodi a sinistra viene trasformata in quella del nodo a destra.

![Image on page 69, not described yet](images/634f0d7518c3.webp)

##### 1.  Sia l'albero iniziale:

##### 2.  Se x ha un sottoalbero destro, assegnare y come padre del sottoalbero destro di x.

![Image on page 69, not described yet](images/b0cdf86482f7.webp)

##### 3.  Se il padre di y è NULL, impostare x come radice dell'albero.

##### 4.  Altrimenti se y è il figlio giusto del suo genitore p, fai x come figlio giusto di p.

![Image on page 69, not described yet](images/8571a96b0f19.webp)

##### 5.  Altrimenti assegna x come figlio sinistro di p.

![Image on page 69, not described yet](images/c75a38385c35.webp)

##### 6.  Crea x come genitore di y.

Si può osservare che il risultato di una visita InOrder è immutato per entrambe le procedure.

Ora, portiamo le pseudocodice della procedura di rotazione a sinistra Left(T, x).

![Formula, read automatically: Left(T, x) y = x. rigℎt x. rigℎt = y. left x. rigℎt. p = x Transplant(T, x, y) y. left = x x. p = y](images/5700652f7882.webp)

![Image on page 70, not described yet](images/d494cdbf78d9.webp)

Per completezza, inseriamo anche la procedura Rigℎt(T, y)

![Formula, read automatically: Rigℎt(T, y) x = y. left y. left = x. rigℎt if x. rigℎt ! = T. nil x. rigℎt. p = y x. p = y. p if y. p == T. nil T. root = x else if y == y. p. rigℎt y. p. rigℎt = x else y. p. left = x x. rigℎt = y y. p = x](images/04afcc247df2.webp)

Ora, finalmente, l’inserimento Insert. Vogliamo inserire z nell’albero T. L’idea è quella di porre z. color = RED (migliore, in quanto andando a modificare il numero di nodi neri, cambia l’altezza nera, e la cosa è difficile da sistemare.).

- Se violo la proprietà (2, radice deve essere nera) → z. color = BLACK
- Se violo la proprietà (4, se un nodo rosso ha dei figli, questi sono sempre neri)
- Risolvo localmente
- Sposto verso l’alto il problema

La procedura RB−Insert è così formata:

![Image on page 70, not described yet](images/5575385b597b.webp)

Da notare che:

- I nodi non cerchiati sono red
- I nodi cerchiati sono black
- I nodi tratteggiati e puntinati possono essere sia red che black

Abbiamo dei problemi che rompono le scatole rispetto alle proprietà degli RB:

![Formula, read automatically: - z. color = RED - z. p. color = RED](images/3054f1f1c1ac.webp)

Analizziamo il macrocaso z. p è figlio sinistro (se destro, l’analisi e analoga e non

![Image on page 71, not described yet](images/0bd6f033c304.webp)

affrontata nel corso).

Abbiamo due possibilità per *y*:

1) y. color = RED. Inverto il colore di z. p. p con quello dei figli, ottenendo:

![Image on page 71, not described yet](images/2fd363fda114.webp)

In questo modo, risolviamo localmente e rimandiamo il problema verso l’alto.

2) y. color = BLACK. Possiamo distinguere due sottocasi:

![Image on page 71, not described yet](images/26e04c0c662d.webp)

![Image on page 71, not described yet](images/bb2243edc53f.webp)

![Image on page 71, not described yet](images/6000d55b5b03.webp)

![Image on page 71, not described yet](images/4dd9c106668b.webp)

![Image on page 71, not described yet](images/0e1d0d26eb95.webp)

![Image on page 71, not described yet](images/b4fbc637f351.webp)

![Image on page 72, not described yet](images/7edda5cacacd.webp)

(*Attenzione: gli RB-Tree si ricordino solo rapidamente per ragionamento. Sono complicati e in generale da noi* *ben poco trattati per fortuna; presenti per programma e per completezza totale, con approfondimenti come si* *vede)*.

Quale proprietà rosso-nera può essere violata quando si chiama RB−INSERT−FIXUP?

Proprietà 1: Certamente continua a valere.

Proprietà 2: Sarà violata quando z è la radice e z è rosso.

Proprietà 3: Certamente continua a valere.

Proprietà 4: Sarà violata quando sia z che p\[z\] sono rossi.

Proprietà 5: Certamente continua a valere, perché coloriamo z di rosso.

Se c'è una violazione delle proprietà dell'albero rosso-nero, ce n'è al massimo una, ed è la proprietà 2 o 4. I 3 casi seguenti violeranno le proprietà dell'albero rosso-nero e i passaggi successivi mostrano come RB−INSERTFIXUP funziona per ricorrere alle proprietà rosso-nere. In realtà, ci sono 6 casi in tutto, ma altri 3 e i successivi 3 sono simmetrici. casi sono simmetrici.

- Caso 1: lo zio (uncle node, nodi allo stesso livello di profondità del genitore del nodo attuale) y di z è rosso.

1. Colorare p\[z\] e y di nero.

2. Colorare p\[p\[z\]\] di rosso.

3. Spostate il puntatore z di due livelli su p\[p\[z\]\].

Se il nuovo z è rosso, il ciclo while si ripete.

- Caso 2: lo zio di z, y, è nero e z è un figlio destro.

1. Eseguire la rotazione a sinistra su z.

2. Passare al caso 3.

- Caso 3: lo zio di z, y, è nero e z è un figlio di sinistra.

1. Colorare p\[z\] di nero.

2. Colorare p\[p\[z\]\] di rosso.

3. Eseguite la rotazione a destra su p\[p\[z\]\].

Per la cancellazione RB−Delete (T, z) distinguiamo 2 casi:

1) z ha un figlio

2) z ha due figli.

Ci comportiamo allo stesso modo della Delete(T, z) per un ABR, facendo però un ulteriore accorgimento:

- se z. color = RED non ho problemi

![Formula, read automatically: - se z. color = BLACK](images/e8a9d0db9f93.webp)

- risolvo localmente
- sposto verso l’alto il problema.

![Image on page 73, not described yet](images/3225854f7ba0.webp)

Dunque, in seguito alla Delete(T, z), il nodo x che ha preso il posto di z ne ”assorbirà” il colore diventando doppiamente BLACK. Abbiamo due macrocasi:

1) x è figlio sinistro (noi analizziamo solo questo, *immagine*)

2) x è figlio destro

Abbiamo due possibilità per *w*:

![Image on page 73, not described yet](images/49c998252e5e.webp)

![Image on page 73, not described yet](images/2d6a1afbadd7.webp)

![Image on page 73, not described yet](images/f91d576ba0d7.webp)

![Image on page 73, not described yet](images/4b699c50b966.webp)

![Image on page 73, not described yet](images/ce5feef0da61.webp)

Possiamo distinguere tre sottocasi:

![Image on page 74, not described yet](images/99152cd3bb36.webp)

![Image on page 74, not described yet](images/b433cd9983c5.webp)

![Image on page 74, not described yet](images/747533134606.webp)

![Image on page 74, not described yet](images/5e48886747ef.webp)

![Image on page 74, not described yet](images/baf288b735a4.webp)

![Image on page 74, not described yet](images/3ebe91a57094.webp)

![Image on page 74, not described yet](images/2482d25e6f3c.webp)

![Image on page 75, not described yet](images/d7da3743c4c9.webp)

![Image on page 75, not described yet](images/9bb949e7e517.webp)

![Image on page 75, not described yet](images/e81689c91d5f.webp)

![Image on page 75, not described yet](images/d96eb1325ea2.webp)

![Image on page 75, not described yet](images/9a5dfb96a693.webp)

Fatte tutte queste premesse, allora, la funzione di cancellazione (chiamata e relativa chiamata) è:

```
RB-DELETE (T, z)
1 if left[z] = nil[T] or right[z] = nil[T]
2      then y  z
3      else y  TREE-SUCCESSOR(z)
4 if left[y]  nil[T]
5     then x  left[y]
```

![Image on page 75, not described yet](images/6bf4581d69f0.webp)

```
6     else x  right[y]
7 p[x]  p[y]
8 if p[y] = nil[T]
9    then root[T]  x
10    else if y = left[p[y]]
11            then left[p[y]]  x
12            else right[p[y]]  x
13 if y  z
14     then key[z]  key[y]
15            If y has other fields, copy them, too.
16 if color[y] = BLACK
17     then RB-DELETE-FIXUP (T,x)
18 return y
```

![Image on page 76, not described yet](images/8c6e19394264.webp)

#### Lezione 12: Arricchimento di strutture dati e conclusioni su RB-Trees

Vedremo due esempi, uno per gli RB−Trees, e un altro per gli ABR:

- Statisticℎe d’ordine, struttura che parte da un RB−Tree
- Interval Trees, struttura che parte da un ABR

*Statistiche d’ordine*: Alberi binari di ricerca con due operazioni condizionali.

- Select(T, i) = nodo x che occuperebbe la posizione i nei nodi ordinati per chiave (in una visita

![Formula, read automatically: InOrder);](images/d51109158319.webp)

- Rank(T, x) = posizione i (in una visita simmetrica) che occupa il nodo x.

Per realizzarle entrambe, prendiamo tutti i nodi *x* di un albero RB ma aggiungendo un campo x. size (che conta il numero di nodi interni in Tx).

Due premesse:

![Formula, read automatically: - T. nil. size = 0 - x. size = x. left. size + z. rigℎt. size + 1](images/4cc4a8f5d838.webp)

Esempio

In ogni nodo, tra le parentesi è riportato la size di quel nodo.

![Image on page 77, not described yet](images/dd9f9c259978.webp)

![Image on page 77, not described yet](images/8abaa7e39b60.webp)

Letteralmente, la procedura Size percorre l’albero, con complessità O(n), quindi in generale non efficiente.

Questo perché le procedure Insert/Delete di un RB−Tree sono nel peggiore dei casi O(ℎ).

Questa procedura, Select, restituisce il nodo di posizione i-esimo nel sottoalbero Tx in una visita simmetrica.

![Image on page 77, not described yet](images/6ef99d1b3665.webp)

Rank restituisce la posizione i-esima che occupa il nodo x.

![Image on page 77, not described yet](images/9aeb4b6941f6.webp)

Per mantenere aggiornato il campo Size, occorre aggiornare la procedura di inserimento Insert (per completezza, rimetto anche, a puro scopo visivo RB−Insert−Fixup

![Image on page 78, not described yet](images/0c050339d536.webp)

![Image on page 78, not described yet](images/7edda5cacacd.webp)

Similmente, si aggiungono modifiche alle procedure di rotazione (qui, per gli esempi trattati, usiamo Left), ma anche per la cancellazione.

![Image on page 78, not described yet](images/c8c16a48c48b.webp)

![Image on page 78, not described yet](images/6be4a4d1ac5c.webp)

*Teorema dell’aumento degli alberi RB.*

Se modifichiamo i nodi degli alberi RB aggiungendo un nuovo campo x. field tale che si possa calcolare

![Formula, read automatically: in tempo O(1) da x, x. left, x. rigℎt](images/23e347266510.webp)

Allora RB−Insert ed RB−Delete possono essere modificate tali da mantenere aggiornato il campo

![Formula, read automatically: x. field con complessità O(log(n)).](images/d20cc632cb66.webp)

![Image on page 78, not described yet](images/db73b549080c.webp)

![Image on page 78, not described yet](images/d359968cc2a9.webp)

Per gli Interval Trees, L'idea è di aumentare un albero di ricerca binaria (BST) autobilanciato per mantenere un insieme di intervalli in modo che tutte le operazioni possano essere eseguite in tempo O(log(n))

Ogni nodo dell'albero degli intervalli memorizza le seguenti informazioni, tali da rappresentare un intervallo.

- Un campo x. int
- Un campo int. low, che è la chiave
- Un campo int. ℎigℎ
- Un campo x. max = max estremo di intervallo per i nodi Tx, ossia

![Image on page 79, not described yet](images/d4b0d0701138.webp)

![Image on page 79, not described yet](images/684b2685ea92.webp)

Consideriamo inoltre che, quando da un albero applicato la rotazione a sinistra, si sistemano i massimi (immagine).

![Formula, read automatically: - T. nil. max= 0 - x. max = max {x. left. max, x. rigℎt. max, x. int. ℎigℎ → Insert/Delete O(log(n))](images/8837f4a54c56.webp)

![Image on page 79, not described yet](images/c1c482c0b888.webp)

![Image on page 79, not described yet](images/787b279ec274.webp)

Vediamo quindi la funzione di ricerca definita come ISearcℎ.

![Image on page 79, not described yet](images/50cc421bb5e1.webp)

2 Possibilità:

![Formula, read automatically: 1) i′. low≤i. ℎigℎ, i∩i′ ≠0](images/8ce9e6e0cea0.webp)

![Image on page 79, not described yet](images/81450bd7592e.webp)

![Formula, read automatically: 2) i′. low\> i. ℎigℎ⇒i′′ ∩i = ∅](images/de4b625fa3be.webp)

![Image on page 79, not described yet](images/ab3b25c1666b.webp)

![Image on page 80, not described yet](images/efc2a8628866.webp)

#### Inizio Parte Scquizzato – Lezione 13: Programmazione dinamica

Il metodo divide et impera, anche definito come *Divide and Conquer*, non ha memoria; ogni volta che si calcola una soluzione, il processo richiede di ricalcolare la sottoistanza del problema che lo ha risolto, generando quindi un problema di sottoistanze ripetute.

*Esempio:* sequenza di Fibonacci: 1, 1, 2, 3, 5, 8, 13, …

![Image on page 80, not described yet](images/d12c218532da.webp)

L’algoritmo che la risolve è un classico algoritmo ricorsivo D&C/Divide and Conquer:

![Image on page 80, not described yet](images/d72a1162045b.webp)

L’albero delle chiamate è il seguente (per n = 5):

![Image on page 80, not described yet](images/3a3f193a9357.webp)

![Image on page 81, not described yet](images/14c181da0b4d.webp)

Difficile da risolvere esattamente, ma a noi basta dire che TF(n) ≥f(n)

L’*unfolding* (inteso come “spiegare” l’algoritmo) è come segue:

![Formula, read automatically: - Se n≥2, TF(n) = TF(n−1) + TF(n−2) + 1 ≥2TF(n−2) + 1 ≥2(2TF(n−2 −2) + 1) + 1 = 22TF(n−2 −2) + 2 + 1 ≥⋯ ≥ ….](images/5f04b34baf61.webp)

![Formula, read automatically: ≥2iTF(n−2i) + ∑ 2j i−1 j=0](images/602b1e274b03.webp)

![Image on page 81, not described yet](images/f0b283a2d8b8.webp)

⇒Tf= Ω(2(n/2)) → Significa che il numero di sottoistanze ripetute è elevatissimo (addirittura esponenziale).

![Image on page 81, not described yet](images/b907a8011d75.webp)

![Image on page 81, not described yet](images/ebab155ebf53.webp)

Consideriamo che F è la tabella (anzi, array) di *n* elementi. Questo algoritmo, presentato iterativamente, evita di ricalcolare il problema già risolto, ottenendo una complessità O(n).

Infatti, memorizza in una struttura dati ausiliaria tutte le soluzioni, evitando quindi di ricalcolarle.

Il Divide and Conquer, infatti possiede due fasi:

- *Top-down*, con cui vengono generate le istanze risolte divide il problema originale in un numero di sottoproblema (*divide*), risolvendo i problemi ricorsivamente (*conquer*) e combinando le soluzioni dei sottoproblemi nella soluzione ai sottoproblemi originali (*combine*).

Come descritto, questo approccio viene adottato dalla programmazione Divide and Conquer.

- *Bottom-up*, normalmente *non ricorsiva* ma *iterativa* come appena visto per cui si caratterizza la struttura delle soluzioni ottimali, si definiscono ricorsivamente i valori delle soluzioni ottimali, si calcola il valore delle soluzioni ottimali e si costruisce una soluzione ottimale a partire dalle informazioni calcolate. Sinteticamente, si elaborano le soluzioni alle istanze presenti.

Ora:

- l'approccio della programmazione dinamica salta completamente l’approccio top-down, normalmente usando algoritmi iterativi per evitare di dover calcolare la soluzione
- la programmazione D&C usa entrambi gli approcci e normalmente in modo ricorsivo

![Image on page 82, not described yet](images/90b0374a69ed.webp)

#### Lezione 14 – Memoizzazione e problemi di ottimizzazione

È possibile mantenere i vantaggi del top-down e quindi anche del D&C senza incorrere nel problema del ricalcolo delle soluzioni? Normalmente si usa proprio il concetto di *memoizzazione*.

*Definizione*: Un algoritmo memoizzato è costituito da 2 subroutine/procedure:

1) *routine di inizializzazione*: risolve direttamente i casi base e inizializza una struttura dati “tabella” che contiene le soluzioni ai casi base ed elementi per tutte le sottoistanze da calcolare inizializzate ad un valore di default. Infine, invoca la struttura ricorsiva.

2) *routine ricorsiva*: segue il codice del D&C preceduto da un test sulla tabella per verificare se la soluzione è già stata calcolata e memorizzata. Se sì, si ritorna, altrimenti la si calcola ricorsivamente e la si memorizza nella struttura.

Riprendiamo l’esempio di prima su Fibonacci:

![Image on page 82, not described yet](images/893eecb28e95.webp)

![Image on page 82, not described yet](images/56d2c4895b1e.webp)

![Image on page 82, not described yet](images/90f73027821b.webp)

Numero nodi =

![Formula, read automatically: n − 1 + n](images/95d7c2111ba3.webp)

(interni) (foglie)

Complessità: O(n)

Ora, consideriamo i problemi di ottimizzazione, per cui si cerca di trovare una cosiddetta *soluzione ottima*, definita come s∗, definendo tutto come segue:

![Image on page 83, not described yet](images/b2975ef1dabb.webp)

*Paradigma generale* sullo sviluppo di un algoritmo di programmazione dinamica.

Caratteristiche dei problemi:

1) Struttura ricorsiva: la soluzione ottima si ottiene come funzione di soluzioni ottime di sottoistanze (“proprietà di sottostruttura ottima”, quindi il fatto che ogni soluzione contenga già soluzioni precedenti)

2) Esistenza di sottoistanze ripetute (“overlapping subproblems”), teoricamente risolvibili in maniera *ottima* (altrimenti, conviene applicare D&C)

3) Spazio dei sottoproblemi piccolo: poche sottoistanze che possono contribuire a creare la soluzione al livello superiore.

*Ricetta*

1) Caratterizza la struttura di una soluzione ottima s∗in funzione di soluzioni ottime s1 ∗

![Formula, read automatically: ∗, … sK](images/86b608699071.webp)

di sottoistanze di taglia inferiore.

2) Determinare una relazione di ricorrenza del tipo c(s∗) = f(c(s1 ∗))

![Formula, read automatically: ∗), … , c(sk](images/a3f192038627.webp)

3) Calcola C(S∗) utilizzando la ricorrenza ma impostando il calcolo in maniera bottom-up (iterativo) oppure memoizzando il codice D&C basato sulla definizione di C(S∗)

4) (opzionale) Mantieni informazioni strutturali aggiuntive che permettono di ricostruire S\*.

*Applicazioni della programmazione dinamica*

Problemi su stringhe

![Image on page 83, not described yet](images/cb5653f37b9f.webp)

![Image on page 83, not described yet](images/e63003c56455.webp)

![Image on page 84, not described yet](images/d4e4d08131d5.webp)

Quante sono le sottostringhe di una stringa?

![Formula, read automatically: (1 + m+ m 2 ) = 1 + m+ (m(m−1))/2 = θ(m2)](images/1f4b98ddb01f.webp)

ε Stringhe con Sottostringhe con \>= 2 caratteri 1 carattere

![Formula, read automatically: 1 + ∑∑1 = 1 + ∑(m−i+ 1) = 1 + ∑K = 1 + m(m+ 1)/2 = θ(m2) n m i=1 j=1 i=1 m m k=1](images/e5927a7fa4a9.webp)

- Spazio di sottostringhe non è troppo grande

![Image on page 84, not described yet](images/8e529dbfedc2.webp)

![Image on page 84, not described yet](images/20a2c6c38f52.webp)

- Spazio delle sottosequenze è enorme

#### Lezione 15: Longest Common Subsequence (LCS)

![Image on page 85, not described yet](images/63dac1d1def6.webp)

![Image on page 85, not described yet](images/1e933f73195e.webp)

Avendo complessità esponenziale, si cerca di individuare una struttura ricorsiva, cioè una proprietà di sottostruttura, cioè la LCS deve ”nascondere” al suo interno LCS di qualche stringa più piccola di X e Y .

![Image on page 85, not described yet](images/bebcad818c2d.webp)

⇒ Z è la stringa più lunga tra LCS(X′, Y) e LCS(X, Y′) (e in generale Z o non termina con *a*, o non termina con *b* spazio sottoproblemi: S = {LCS(Xi, Yj): 0 ≤ i ≤ m, 0 ≤ j ≤ n

![Formula, read automatically: \|S\| = (m+ 1)(n+ 1)](images/2e2098f282d3.webp)

*Proprietà di sottostruttura ottima per il sottoproblema* LCS(Xi, Yj)

![Image on page 85, not described yet](images/ccebc23d1f84.webp)

![Image on page 86, not described yet](images/0ccafef2251c.webp)

![Image on page 86, not described yet](images/bc9f3ab19ccf.webp)

![Formula, read automatically: 2. xi≠yj(i, j\> 0)](images/869a1184d943.webp)

Basta dimostrare che Z= LCS(Xi, Y(j−1)) oppure Z= LCS(X(i−1), Yj) a) ik= i⇒jk\< j⇒Z è CS(Xi, Y(j−1)) dove CS indica “Common Sequence” ⇒xi≠yj Z è ancℎe LCS(Xi, Y(j−1)) → (per assurdo, come prima) b) ik\< i⇒Z è CS(X(i−1), Yj) dove Z è CS(X(i−1), Yj) → (per assurdo, come prima)

*Ricorrenza sui costi*

![Image on page 87, not described yet](images/7456cb0e9ca4.webp)

È chiara la presenza di sottoproblemi ripetuti (se volessimo vederlo in ottica D&C):

![Image on page 87, not described yet](images/43c59827b9dc.webp)

*Modello di costo: confronto tra caratteri.*

![Image on page 87, not described yet](images/fcd9928da04a.webp)

![Image on page 88, not described yet](images/3ca1251b02f3.webp)

esponenziale sulla taglia

![Formula, read automatically: (= 3n)](images/47b2fc7e6d47.webp)

⇒D&C non funziona, pertanto scrivo codice di programmazione dinamica (bottom up/iterativo) o memoizzato ⇒ L\[i, j\] ← l(i, j) dove con L\[i, j\] indica una tabella bidimensionale.

![Image on page 88, not described yet](images/0a9293bcdd5f.webp)

Come funziona l’algoritmo:

##### Prendiamo due sequenze:

![Image on page 88, not described yet](images/8b3b655ac31c.webp)

![Image on page 88, not described yet](images/eb2d2dc1e3d1.webp)

##### I seguenti passaggi vengono seguiti per trovare la sottosequenza comune più lunga.

##### 1.  Create una tabella di dimensione  n+1\*m+1 dove n e m sono le lunghezze rispettivamente di X e Y. La prima riga e la prima colonna sono piene di zeri.

![Image on page 89, not described yet](images/ff36462c455c.webp)

##### 2.  Riempire ogni cella della tabella utilizzando la logica seguente.

##### 3.  Se il carattere corrispondente alla riga corrente e alla colonna corrente corrispondono, riempire la cella corrente aggiungendone uno all'elemento diagonale. Puntare una freccia verso la cella diagonale.

##### 4.  Altrimenti prendere il valore massimo dalla colonna precedente e dall'elemento riga precedente per riempire la cella corrente. Puntare una freccia sulla cella con il valore massimo. Se sono uguali, indica uno di essi.

![Image on page 89, not described yet](images/68d9a2209964.webp)

##### 5.  Il passaggio 2 viene ripetuto fino a quando la tabella non viene riempita.

![Image on page 90, not described yet](images/7d667f0ac629.webp)

##### 6.  Il valore nell'ultima riga e nell'ultima colonna è la lunghezza della sottosequenza

![Image on page 90, not described yet](images/05e8d7c214e0.webp)

##### comune più lunga.

##### 7.  Per trovare la sottosequenza comune più lunga, iniziare dall'ultimo elemento e seguire la direzione della freccia. Gli elementi corrispondenti al simbolo () formano la sottosequenza comune più lunga.

![Image on page 90, not described yet](images/3ead4436f722.webp)

##### Pertanto, la sottosequenza comune più lunga è CA.

![Image on page 91, not described yet](images/2248ef211170.webp)

![Image on page 91, not described yet](images/3a7a53fb78c0.webp)

![Image on page 91, not described yet](images/5469e49152ce.webp)

In particolare, per la LCS:

- La prima riga e la prima colonna sono sempre inizializzate a 0 - Appena si ha un nuovo match, si incrementa il conteggio di 1 - Le righe successive controllano sempre la riga precedente verificando se si ha avuto un match in quella posizione, oppure verificando in diagonale a sx se si

![Image on page 91, not described yet](images/fc6b3d95df61.webp)

ha avuto un match;

- se si ha avuto un match per la stessa lettera sulla stessa riga, ma in diagonale a sx si aveva 0, si ha 1 sulla riga attuale
- se si ha avuto un match per la stessa lettera sulla stessa riga, ma in alto o in diagonale a sinistra si ha lo stesso numero, allora si incrementa perché si trova un match
- Se si ha la freccia in alto, non si hanno avuti match
- Se si ha la freccia che va a sinistra, si ha avuto un match sulla stessa riga in posizione precedente

Ora scriviamo il codice *memoizzato* (e vedremo che in alcuni casi è più efficiente):

![Image on page 92, not described yet](images/51074cb23b31.webp)

Si usa un array 2-D per memorizzare il valore calcolato di lcs(m, n) in arr\[m−1\]\[n−1\], poiché l'indice della stringa inizia da 0.

Ogni volta che la funzione con gli stessi argomenti m ed n viene richiamata, non si eseguono ulteriori chiamate ricorsive e si restituisce arr\[m−1\]\[n−1\], poiché il calcolo precedente di lcs(m, n) è già stato memorizzato in arr\[m−1\]\[n−1\], riducendo così le chiamate ricorsive che avvengono più di una volta.

In particolare, si ha:

- una procedura di inizializzazione, per riempire la tabella bidimensionale di analisi (messo a 0 all’inizio per le celle i e j, per poi porre, al secondo giro di inizializzazione, -1.
- una procedura che controlla che tutte le celle siano a -1 e parte dalla fine della tabella fino all’inizio iterativamente (vuol dire che quei valori devono essere ancora esaminati) e:
- se i valori sono uguali procedo in diagonale
- se il valore della riga precedente/stessa colonna è \>= rispetto al valore della stessa riga e colonna precedente, si sposta verticalmente
- altrimenti, si sposta lateralmente,

Infatti, ricordiamo che:

![Image on page 92, not described yet](images/44e98b1589f1.webp)

![Image on page 92, not described yet](images/6c1bb91dbf93.webp)

Al caso pessimo, la complessità è O(m∗n), nel caso migliore ha complessità più bassa.

Osservazione:

- algoritmo iterativo fa sempre m∗n confronti
- nell’algoritmo memoizzato, se xi= yj non calcolo i sottoproblemi i−1, j e i, j−1 ⇒ nelle loro posizioni in L rimane il valore di default

![Image on page 93, not described yet](images/4cad05256ff0.webp)

(addirittura, sublineare)

![Image on page 93, not described yet](images/ccb03908b64c.webp)

#### Lezione 16: Longest Increasing Subsequence

Esempio di problema dove applicheremo lo *Strenghtening (rafforzamento),* cioè risolveremo sottoproblemi più vincolati.

![Image on page 93, not described yet](images/80e26d0ff9a2.webp)

Algoritmo esaustivo → esponenziale

Provo a fare come per LCS: Dato X, cerco la LIS(Xi) ∀i sapendo che ∃ una proprietà di sottostruttura ottima che mette in relazione LIS(Xi) con altre LIS.

![Image on page 93, not described yet](images/0be549ad3ed6.webp)

calcolando quindi:

![Formula, read automatically: Z(i+1) = LIS(X(i+1))](images/3d654425b217.webp)

![Formula, read automatically: X(i+1) = Xi+ X(i+1)](images/9a6a8faee469.webp)

![Image on page 94, not described yet](images/94f143547ed5.webp)

- Caso fortunato: Zk\< X(i+1) ⇒ LIS (X(i+1) = \< Zi, X(i+1) \>
- Caso sfortunato: Zk\> X(i+1) posso dire ⇒ LIS (X(i+1) = Zi ?

NO, perché Zi è una LIS(Xi): potrebbe essercene un’altra per cui mi troverei nel caso fortunato e

![Formula, read automatically: quindi \|LIS(X(i+1))\| = 1 + \|LIS(Xi)\| Esempio: Xi=\< 4,5,6,1,2,3 \> X(i+1) = 5](images/0af8562b2a0b.webp)

*Possibile soluzione*

Sottoproblemi con proprietà aggiuntive:

Calcolare la più lunga IS di Xi che termina proprio con Xi

*Definizione*: Z= LIS(Xi) è la più lunga tra le IS/Increasing Subsequence (Xi) con Z=\< z1, … zk≥\<

![Formula, read automatically: xi1, xi2, … xik\> con ik= i](images/57fe3f6af5f6.webp)

Esempio:

![Formula, read automatically: X = \< 8, 2, 5, 1, 3 \> LIS(X4) = \< 2, 5 \>](images/ffc69e5f8a9a.webp)

⇒ non c’è relazione immediata tra LIS(X4) e LIS(X4)

![Formula, read automatically: LIS(X4) =\< 1 \>](images/f7e7242329bb.webp)

deve finire con 1

LIS è un problema più vincolato ⇒\|LIS(Xi)\| ≤\|LIS(Xi)\|

Considero LIS(Xi): da qualche parte deve pur finire! Rispetto a quella posizione, è anche LIS. Ma non so dove finisce → calcolo tutte le LIS (una per ogni i) e ne considero il valore massimo di LIS, cioè:

![Formula, read automatically: \|LIS(X)\| = max(1≤i≤n)\|LIS(Xi)\|](images/13b908056f2e.webp)

![Image on page 94, not described yet](images/5af38109a59b.webp)

*Proprietà di Sottostruttura Ottima* (tra le LIS dei prefissi piuttosto che tra le LIS)

![Image on page 94, not described yet](images/24e89f260a8d.webp)

![Image on page 95, not described yet](images/8ffba3fc8c61.webp)

Z(k+1) = LIS(Xi(k−1)): se non fosse la più lunga, ne esiste un’altra: gli aggiungo xik= xi e ottengo una LIS(Xi) di lunghezza \|Z\| = K: assurdo. Ora dimostro che tra tutte le LIS dell’insieme è quella più lunga: se così fosse potrei aumentare \|Z\| = K: assurdo.

*Ricorrenza sui costi*

![Image on page 95, not described yet](images/d52811b87933.webp)

![Image on page 95, not described yet](images/7c47051ffa11.webp)

La LIS è quindi composta da \< ⋯, X(prev(prev(i))), X(prev(i)), Xi\>

Non possiamo usare un algoritmo ricorsivo, in quanto abbiamo diversi sottoproblemi ripetuti.

Scriviamo quindi l’algoritmo *bottom-up*, a partire da LIS(X1).

Nell'approccio bottom-up, si risolvono prima i sottoproblemi più piccoli; quindi, si risolvono i sottoproblemi più grandi a partire da questi. Il seguente approccio bottom-up calcola L\[i\], per ogni 0 \<= i \< n, che memorizza la lunghezza della sottosequenza crescente più lunga del sottoarray arr\[0. . . i\] che termina con arr\[i\]. Per calcolare L\[i\], si considera il LIS di tutti i valori minori di i (ad esempio j) già calcolati e si sceglie il massimo L\[j\], dove arr\[j\] è inferiore all'elemento corrente arr\[i\].

Quindi:

- inizializzo tutti i valori di ricerca della sottosequenza

![Image on page 96, not described yet](images/2e6a6b5a1471.webp)

- nel primo ciclo (che va in avanti), inizializzo la lunghezza dell’elemento attuale e inizializzo l’elemento precedente.
- nel secondo ciclo, che parte dalla fine per poter ottimizzare il proprio calcolo e avere già la soluzione ottimale partendo dal primo elemento, confronto l’elemento i-esimo con l’elemento j-esimo
- se fosse minore, si salva l’elemento attuale j-esimo nell’array i-esimo e si salva la lunghezza raggiunta e dove si ferma

Stampa della stringa con apposita procedura (considerando un indice *i* da cui inizia)

![Image on page 96, not described yet](images/92b9d5831c09.webp)

Esempio completo a: https://www.javatpoint.com/longest-increasing-subsequence https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/LISDemo.gif/400px-LISDemo.gif https://astikanand.github.io/techblogs/dynamic-programmingpatterns/assets/longest\_increasing\_subsequence\_tabulation.gif

La pratica è questa:

- considero il mio array delle sottostringhe e cerco di trovare le sottosequenze che crescono
- nell’array delle lunghezze, consideriamo che noi teniamo traccia delle sottosequenze attuali che si incrementano, considerano che teniamo *solo le sottosequenze che, a parità di numero di elementi,* *hanno un valore nella stessa posizione minore. Non avremo mai due sottosequenze che si* *incrementano con lo stesso numero di elementi*
- noi confrontiamo gli elementi della sottostringa uno per uno; l’array delle lunghezze si aggiorna “per riga”, quindi, salviamo solo le posizioni in cui la lunghezza della sottostringa sottostante aumenta, tale da poter individuare facilmente qual è la sottosequenza migliore.

#### Lezione 17: Shortest Palindrome Completion

![Image on page 97, not described yet](images/401959c98e9c.webp)

Esempio: Z = abccba è CP/Completing Palindrome di X = acb.

Lo spazio dei sottoproblemi è X(i…j) e algoritmo quadratico in *n* ⇒bisogna, ∀i, j 1 ≤i\< j≤n determinare il minimo CP di X(i…j)

*Proprietà di sottostruttura ottima*

![Image on page 97, not described yet](images/0c0ed133ddc4.webp)

![Image on page 97, not described yet](images/e3cad2c3e5d2.webp)

![Image on page 97, not described yet](images/58a7df78eda5.webp)

![Image on page 97, not described yet](images/394e85e563f5.webp)

![Image on page 98, not described yet](images/12740a889bdc.webp)

![Image on page 98, not described yet](images/48f79586610d.webp)

![Image on page 98, not described yet](images/f8fb7434a027.webp)

Riempio la tabella per diagonali, dall’alto verso il basso e da sinistra verso destra. Il motivo per cui comincio da in alto a destra della tabella è dato dal fatto di avere un palindromo. Partendo dalla fine, se il primo e l’ultimo sono diversi, capisco già che non sono palindrome.

L’algoritmo è così strutturato.

Per l’algoritmo:

- salvo la lunghezza iniziale della parola
- inizializzo l’array delle lunghezze e copro i casi base (stringhe con 2 caratteri uguali a stringhe consecutive (metto 2) o stringhe con 2 caratteri uguali non consecutive (metto 3)
- procedo con una scansione diagonale (con l che parte da 3 avendo esaminato i casi base palindromo e assicurandomi di non avere stringa palindroma di 1-2 caratteri)
- l’altro ciclo esclude tutte le stringhe già controllate (a lunghezza 1/2)
- se le stringhe sono uguali, continuo a cercare in diagonale
- altrimenti, scelgo la stringa di lunghezza minima (perché cerco di ottimizzare il problema e quindi scelgo la stringa più corta da controllare) a sinistra e sotto.

![Image on page 98, not described yet](images/e0bdc11db800.webp)

### n=8 →  Z = cccacabc   S = caca

| 1 | 2 | 1 | 1 | 1 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 3 | 3 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 3 | 1 | 3 | 3 | 1 |
| 1 | 1 | 1 | 1 | 1 | 3 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 3 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

(La diagonale azzurra è riempita di tutti 1) (La diagonale rossa è riempita di 2/3 a seconda dei casi) (La parte sopra a destra viene riempita, spostandomi in diagonale dalla posizione verde) (I match dell’algoritmo sono in grigio)

Non lavoro per righe, sarebbe errato, ma ragioniamo in diagonale partendo dal basso verso l’alto; notare che tolgo i caratteri uguali e considero solo una scansione diagonale per i caratteri che mi interessano (dal terzo in poi)

*Esercizio*: introduci sul codice nel codice il calcolo dell’informazione addizionale e scrivi un algoritmo ricorsivo

![Formula, read automatically: PRINT\_PC(i, j, B, X) che stampi PC(X(i…j)).](images/ff3ab579b0db.webp)

L’informazione addizionale sarà nell’array B. L’unica informazione addizionale è capire come ci siamo spostati nella tabella e salvare quella nella tabella. Salviamo solo dove si è trovato il palindromo, tale poi da andare stampare quello.

![Formula, read automatically: SPC(X) 1 n = X. lengtℎ 2 for i = 1 to n − 1 3 L\[i, j\] = 1 4 if xi= x(i+1) 5 L\[i, i + 1\] = 2 6 else 7 L\[i, i + 1\] = 3 8 L\[n, n\] = 1 9 for l = 3 to n 10 for i = 1 to n − l + 1 11 j = i + l − 1 12 if xi= xj 13 L\[i, j\] = 2 + L\[i + 1, j − 1\] 14 B\[i, j\] = ↙ 15 else 16 L\[i, j\] = 2 + min{L\[i + 1, j\], L\[i, j − 1\]} 17 return L\[1, n\]](images/e1deba31f789.webp)

![Formula, read automatically: PRINT\_PC(i, j, B, X) 1 n = X. lengtℎ 2 if i = n or j = 0 3 return ϵ 3 if B\[i, j\] = ↖ 4 PRINT\_PC (B, X, i+ 1, j −1) 5 PRINT(Xi)](images/6e24f12e9168.webp)

![Formula, read automatically: Complessità: θ(m) = θ(\|LIS\|)](images/1f4e4b43207a.webp)

#### Lezione 18: Algoritmi greedy

Un algoritmo greedy è un approccio per risolvere un problema selezionando la migliore opzione disponibile al momento. Non si preoccupa di sapere se il risultato migliore attuale porterà al risultato ottimale complessivo. L'algoritmo non inverte mai la decisione precedente, anche se la scelta è sbagliata. Funziona con un approccio top-down. In particolare:

- sono semplici, costruiscono l’ottimo per scelte successive
- possiedono la proprietà di sottostruttura ottima per la decisione che prendono
- risolvono un solo sottoproblema
- hanno un campo di applicazione limitato

Vediamo un esempio classico di applicazione di un algoritmo greedy: la selezione di attività compatibili.

![Image on page 101, not described yet](images/47e336a8fa27.webp)

*Problema di ottimizzazione*: determinare un sottoinsieme di massima cardinalità di attività mutuamente compatibili (cioè compatibili a coppie)

Esempio:

![Formula, read automatically: s1 fi](images/492099b03a00.webp)

![Image on page 101, not described yet](images/19b958121091.webp)

![Formula, read automatically: s2 f2](images/c43413b59387.webp)

![Formula, read automatically: ai aj](images/818cf82c0388.webp)

![Formula, read automatically: fi sj](images/2519bf54049b.webp)

![Image on page 102, not described yet](images/84ab78ebe503.webp)

*Proprietà di sottostruttura ottima*

![Image on page 102, not described yet](images/72ddf979de58.webp)

*Dimostrazione*

![Image on page 102, not described yet](images/f57eb6f19867.webp)

*Ricorrenza dei costi*

![Image on page 103, not described yet](images/d23148866f7b.webp)

*Aspetto greedy del problema*: ∃ attività di S(ij) che sta sicuramente in A(ij)

Qual è questa attività?

![Image on page 103, not described yet](images/25f0936859f9.webp)

![Formula, read automatically: ⇒A(ij) ∗ ∗ = A(im) ∪am ∪A(mj) ∗](images/1832734a58a0.webp)

*Dimostrazione*

2) banale: per assurdo suppongo ∃ak∈S(im); allora fi≤sk≤fk≤sm\< fm assurdo!

1) cut and paste (“exchange argument”): sia A(ij) una soluzione ottima per S(ij). Sia ak∈A(ij): fk= min{fl:al∈A(ij) se ak= am ho finito suppongo ak≠am; sia A(ij)

![Formula, read automatically: ∗ = A(ij) \\ ak∪am](images/f8ffff728b54.webp)

cut paste ∗ è soluzione ammissibile, visto che \|A(ij)

![Formula, read automatically: ∗ )\| = \|A(ij)\|](images/0e5a91eef51c.webp)

Ora basta dimostra che A(ij)

Si osserva che fm≤fk e che fk≤sl ∀ak∈A(ij)

Quindi fm≤fk≤sl, cioè am è compatibile con ogni al:

![Image on page 103, not described yet](images/54b0b85582c5.webp)

![Formula, read automatically: A(ij) :](images/89342565aa39.webp)

Abbiamo dimostrato la proprietà greedy.

Quindi, per risolvere s(ij) (nota: l’approccio è top-down)

![Image on page 104, not described yet](images/e5ac44fea296.webp)

Per risolvere S= S(0n+1) viene invocata la soluzione solo di problemi del tipo S(mn+1) ⇒ spazio dei sottoproblemi è ridotto da quadratico a lineare: al più n+ 1 sottoproblemi, cioè quelli che vanno da m= 0

![Formula, read automatically: ad m = n+ 1. OPT(S(i n+1)) ifS(i n+1) ≠∅ tℎen](images/1004a4b5acb3.webp)

a\_m∶ f\_m = min {fk:ak∈S(i n+1) } //scelta greedy return am ∪ OPT(S(m n+1)) //tail recursion → ricorsione in coda al codice

![Formula, read automatically: else return ∅](images/dccc38e74a0f.webp)

L’implementazione dettagliata è la seguente:

![Image on page 104, not described yet](images/01a36318ad1c.webp)

![Image on page 104, not described yet](images/fbd2d2a31c8d.webp)

Spiegazione algoritmo greedy attività:

![Image on page 104, not described yet](images/293fa483404e.webp)

Fase 1: ordinare le attività in ordine crescente in base al tempo di completamento.

Fase 2: selezionare la prima attività dall'array ordinato A\[\] e scrivere l’indice per l’ultima attività selezionabile

Fase 3: se l'ora di inizio dell'attività attualmente selezionata è maggiore o uguale all'ora di fine dell'attività precedentemente selezionata, aggiungerla all'array A\[\] e salvare la posizione dell’attività selezionata

Fase 4: Procedere iterativamente e ritornare A\[\]

Esempio completo: considero le attività che finiscono prima in successione (quindi, trovo la prima attività che finisce prima e poi vado avanti trovando tutte le attività che finiscono prima, ovviamente la migliore caso per caso): https://www.codesdope.com/staticroot/images/algorithm/greedy\_activity.gif

![Image on page 105, not described yet](images/71f4592b88ac.webp)

*Paradigma generale*

Si basa su 2 proprietà:

- Proprietà di scelta greedy: la soluzione ottima può essere costruita componendo scelte “ardite” (quella che può risolvere il sottoproblema, idealmente) e si dimostra col CUT&PASTE
- Proprietà di sottostruttura ottima con spazio dei sottoproblemi lineare: significa dimostrare che la soluzione ottima, che contiene la scelta greedy, contiene una soluzione all’unico sottoproblema da risolvere dopo aver fatto la scelta greedy

*Scelte greedy alternative*

![Image on page 105, not described yet](images/1b58688b4ae6.webp)

#### Lezione 19: Compressione dei dati e Huffman ed esempi di algoritmi greedy  105

La compressione può essere di due tipi:

- lossy, cioè con perdita di informazione (e.g. immagine, video);
- lossless, cioè senza perdita di informazione (e.g. testo).

![Image on page 106, not described yet](images/3b3c6267d9f7.webp)

![Image on page 106, not described yet](images/65692283e993.webp)

L’idea di *fixed length encoding* è la più semplice possibile, ma ignora totalmente le frequenze. Posso usare questa informazione per migliorare le cose?

*Idea: Variabile length encoding*

![Image on page 106, not described yet](images/625e562a5599.webp)

Quanto presentato è un buon encoding? No:

![Image on page 106, not described yet](images/8a3c2bcbc8b1.webp)

Dopo aver visto il primo carattere (bit), non so se fermarmi perché ho visto una codeword completa oppure solo il prefisso di una codeword più lunga. Quindi il problema è che ∃ codeword che sono prefissi di altre codeword!

![Image on page 107, not described yet](images/d3294830e067.webp)

![Image on page 107, not described yet](images/5880ba413da7.webp)

*Decodifica*: si usa un trie (In informatica, un *trie*, chiamato anche albero digitale o albero dei prefissi, è un tipo di albero di ricerca k-ario, una struttura di dati ad albero utilizzata per individuare chiavi specifiche all'interno di un insieme. Queste chiavi sono spesso stringhe, con collegamenti tra i nodi definiti non dall'intera chiave, ma da singoli caratteri. Per accedere a una chiave (per recuperarne il valore, modificarla o rimuoverla), il trie viene attraversato in profondità, seguendo i collegamenti tra i nodi, che rappresentano ogni carattere della chiave) che ha ogni lato etichetta con un valore binario (quindi 0 oppure 1).

![Image on page 107, not described yet](images/061fdc808463.webp)

Un qualsiasi codice binario può essere rappresentato in modo compatto con un albero binario *T*. Se il codice è libero da prefissi, le codeword corrispondono solo alle foglie.

File = bits + “albero di codifica”

Parto dalla radice, scendo seguendo la stringa fino ad una foglia, restituisco il carattere associato alla foglia; ripeto algoritmo di decodifica (lineare sulla lunghezza della stringa).

*Come stabilisco se un codice/albero è migliore di un altro*?

![Image on page 108, not described yet](images/df5d3719a451.webp)

⇒B(T), a meno di una costante (100) è l’inverso del fattore di compressione: minore è B(T) e migliore è il fattore di compressione. (Osservazione: stiamo assumendo di dover associare una codeword a ogni singolo carattere, il che non è sempre la cosa migliore da fare:

![Formula, read automatically: a b b a b b a b b a b b …](images/a4b17a1d56c1.webp)

cioè vedremo il codice libero da prefissi ottimi tra tutti i codici che associano una codeword a ogni singolo carattere)

![Image on page 108, not described yet](images/ae9254a0c538.webp)

Obiettivo: trovare un albero ottimo T, cioè che minimizza B(T)

Idea: Partiamo dai nodi con frequenza minore (per esempio a, b, c; eseguiamo un primo *merge* (unione) e il loro nodo radice rappresenta la somma dei nodi (per esempio, z rappresenta la somma dei nodi a, c.

Ulteriormente, eseguiamo un altro merge andando verso l’alto (più si va verso l’alto, più aumenta la frequenza dei caratteri (esempio: eseguiamo il merge di z e di b ottenendo z′ che rappresenta la loro somma). Così via fino alla fine.

Prendo due nodi con frequenza minore, gli unisco in un nodo che avrà come frequenza la somma delle due, ripeto n − 1 volte. In questo modo, i nodi con la frequenza maggiore verranno aggiunti per ultimi alla cima dell’albero, quindi avranno una profondità bassa, ovvero la lunghezza dalla codeword corta, proprio come volevo.

Sottoproblemi = Alberi su meno caratteri

Scelta greedy = Merge tra nodi che hanno frequenza minore

![Image on page 109, not described yet](images/aa02be3e37e0.webp)

![Image on page 109, not described yet](images/b581e7d74ebe.webp)

Passi descritti a lato:

- creare una coda prioritaria Q composta da ogni carattere unico.
- ordinarli in ordine crescente di frequenza.

Per tutti i caratteri unici:

1. creare un nuovo nodo

2. estrarre il valore minimo da Q e assegnarlo al figlio sinistro del nuovo nodo

3. estrarre il valore minimo da Q e assegnarlo al figlio destro del nuovo nodo.

4. calcolare la somma di questi due valori minimi e assegnarla al valore del nuovo nodo

5. inserire questo nuovo nodo nell'albero 6. restituire il nodo radice

![Image on page 109, not described yet](images/7bf23ba3916f.webp)

*Proprietà di scelta greedy*

![Image on page 110, not described yet](images/ce22b178b3e9.webp)

![Image on page 110, not described yet](images/aa85ba9f9be1.webp)

*Proprietà di sottostruttura ottima*

![Image on page 110, not described yet](images/ca196ae21068.webp)

![Image on page 111, not described yet](images/97497ecd3a73.webp)

*Esercizio:* Sia X= x1, x2, … xn un insieme di punti ordinato non decrescente sulla retta reale. Si fornisca un algoritmo greedy che determini un insieme I di cardinalità minima di intervalli chiusi di ampiezza unitaria ({a, b\] ∈I⇒b−a= 1) tale che ∀xi∈X ∃i∈I, i= \[a, a+ 1\], tale che xi∈i.

Esempio:

![Formula, read automatically: x1 x2 x3 x4](images/34b1b3765354.webp)

![Formula, read automatically: x1 x(i+1)](images/ee9e6f9dca1d.webp)

L’algoritmo è così strutturato:

![Formula, read automatically: MIN\_COVER (X) n⇐lengtℎ(X) last ⇐1 C⇐\[X1, X1 + 1\] for i ⇐2 to n ifxi\> x(last) + 1 last ⇐i C ⇐{{x\_i, x\_(i+ 1)} ∪C return C](images/7a63d06ed597.webp)

*Proprietà di scelta greedy*

Esiste un insieme ottimo di intervalli di copertura per X che contiene la scelta greedy \[X1, X1 + 1\]

*Dimostrazione*

Sia I∗ soluzione ottima, \[a, a+ 1\] ∈I∗ un intervallo che copre x1, a≤x1 ≤a+ 1 così:

![Formula, read automatically: 1) a= x1 2) a≠x1 ⇒a\< x1](images/c9bb8993c407.webp)

⇒ tutti i punti coperti da \[a, a+ 1\] sono anche coperti dalla scelta greedy \[x1, x1 + 1\] (infatti, se xj è coperto da \[a, a+ 1) allora a\< x1 ≤xj≤a+ 1 \< x1 + 1.

Allora considero I′ = I∗\\ \[a, a+ 1\] ∪(x1, x1 + 1\]

I′ copre tutti i punti e \|I′\| = \|I∗\| ⇒I′ è una soluzione ottima che contiene la scelta greedy

*Proprietà di sottostruttura ottima*

Sia I una soluzione ottima che contiene la scelta greedy. Allora I  \[x1, x1 + 1\] è soluzione ottima del

![Formula, read automatically: sottoproblema X \\ {xj∈X: xj≤x1 + 1}](images/df6629b710d3.webp)

![Formula, read automatically: = A1](images/81f899e6fdfe.webp)

*Dimostrazione*

I punti X \\ A1 non possono essere coperti dalla scelta greedy.

Considero I \[x1, x1 + 1\]: per il punto sopra copre tutti i punti in X\\ A1 ⇒I   \[x1, x1 + 1\] è soluzione ammissibile per X∖A1. Suppongo per assurdo che non sia ottima per X∖A1: prendo la soluzione con meno intervalli, ci aggiungo la scelta greedy, ottenendo una soluzione I∗ per il problema originale che ha meno intervalli: assurdo perché I è ottimo.

*Esercizio* → *metric matching on the line*

Sia S= s1, s2, … , sn un insieme di punti ordinati sulla retta reale, rappresentanti dei server.

Sia C= c1, c2, … , cn un insieme di punti ordinati sulla retta reale, rappresentanti dei client.

Il costo di assegnare un client ci ad un server sj è \|ci−sj\|. Si fornisca un algoritmo greedy che assegna ogni client ad un server distinto e che minimizzi il costo totale dell’assegnamento.

*Soluzione*

Si vuole minimizzare la somma degli assegnamenti:

- Cerco la coppia client-server più vicina e ripeto (non funziona)

Vediamo l’esempio di una coppia di client, dove si assegna la coppia più vicina (quella interna nel disegno) e poi quella esterna:

![Image on page 113, not described yet](images/f48806a9ad4c.webp)

La soluzione ottima invece farebbe così, cioè assegna client/server a coppie:

![Image on page 113, not described yet](images/491ca74e5c58.webp)

Il numero di client e di server è sempre n, quindi ogni client sarà assegnato ad un server.

Cosa si fa: *il primo client a sx viene assegnato al primo server a sx.*

È un algoritmo ottimo, nonostante non consideri le distanze.

Semplicemente, prende il primo client che trova e lo matcha con il primo server che trova.

Anche con la tecnica del *cut&paste*, si ha che la soluzione ottima (quella non tratteggiata) rimane quella buona, in quanto comunque il costo di assegnazione rimane ≤ al precedente.

![Image on page 113, not described yet](images/cfd724a4eba7.webp)

Alla luce di questo, l’algoritmo greedy è il seguente:

![Formula, read automatically: METRIC−MATCHING(S, C) n = C. lengtℎ A= C\[1\] −S\[1\] \# assegno la prima coppia client−server last = 1 for i= 2 to n for j= 1 to n−1 ifCi−Sj\> C(last) −S(last) + 1 last = i \# assegno il client i−esimo al server i−esimo A= \[Ci−Sj\] ∪A return A](images/d3ee12296b64.webp)

#### Confronto programmazione dinamica e greedy

Nel caso degli algoritmi bottom up e relative ricorrenze, nelle immagini sono illustrati i passaggi generici di programmazione dinamica nel caso Iterativo (prima immagine) e caso Ricorsivo (seconda immagine).

![Image on page 114, not described yet](images/5c85b1fd43f7.webp)

![Image on page 114, not described yet](images/2ba362dd6b68.webp)

Si consideri in particolare che essendo un algoritmo bottom up, i costi sono *sempre* dati da una percorrenza inversa della matrice rispetto al senso di andata.

Cosa vuol dire? Se per esempio devo calcolare una LCS so per certo che, muovendomi nella matrice dall’alto in basso nella fase di andata per controllare dove si ha avuto un match, la fase di ritorno ragiona considerando gli indici precedenti (*i-1, j-1*), questo perché *si è già calcolata la soluzione ottima*, che detto in termini normali significa semplicemente che ho già calcolato con il costo ottimo quello che devo fare. Sotto riassunto il caso LCS:

![Image on page 114, not described yet](images/8801579a4b14.webp)

Si noti che la tabella è una struttura che viene sempre utilizzata; possono essere diversi sensi di scansione, per righe (*row major*), per colonne (*column major*) o al contrario (*reverse column major*/*reverse row major*). Dall’immagine si vede la scansione (in reverse i numeri vanno semplicemente invertiti).

![Image on page 114, not described yet](images/b761d920003a.webp)

Si ricordi che le ricorrenze considerano i casi

- i=0, j=0, nel qual caso il costo è sempre 0
- nel caso il nostro indice oltrepassi la grandezza dell’input, allora si pone ad infinito
- nel caso il nostro indice arrivi ad essere uguale alla taglia dell’input (n-1) o 0, sarà una costante - quando si hanno i, j \> 0 ma Xi = Xj si ha il min o max *(dipende dal problema se min o max* *ovviamente)* degli indici calcolati
- quando si hanno i, j \> 0 ma Xi != Xj si ha min o max + la soluzione ottima calcolata

In alcuni casi come costo si somma anche +1 o +2 alla soluzione ottima calcolata; ciò dipende dal tipo del problema e generalmente si fa proprio perché uno dei casi basi è la costante 1 oppure 2 oppure per non considerare nullo l’input (come il caso degli alberi dove si somma +1 perché si può avere output nullo dopo la ricorsione a sinistra oppure a destra).

Per riassumere queste considerazioni, prendiamo il caso del calcolo di costi in una scacchiera, come:

![Image on page 115, not described yet](images/d40950c610ad.webp)

Si vedano i valori commentati che rispecchiano quanto è stato descritto. Si veda anche che il movimento che noi compiamo all’interno della scacchiera è sempre dall’alto al basso; quindi, posso avere il caso dove si muove la riga/la colonna insieme e ne calcolo il costo massimo.

Al di là del senso di scansione, generalmente negli algoritmi di programmazione dinamica si ha sempre:

- *un ciclo di inizializzazione*, in uno o due indici che sistema i casi base (pongo una matrice o array a 3 indici come 0, +infty, o similari. Il ciclo di inizializzazione serve a capire *se ho già calcolato una* *particolare soluzione ottima*.

In particolare, posso definire una situazione similare alla precedente, introducendo il controllo struttura attuale e parametro che devo calcolare:

![Image on page 115, not described yet](images/5c9f8f2309a7.webp)

- *un ciclo di calcolo della soluzione ottima*, sempre basato su confronti (minore o maggiore)
- *ritorno della soluzione ottima*

Si intende quindi come ottimizzazione significhi aver già calcolato in modo “efficiente” una certa soluzione, ciclando il numero strettamente necessario di volte in base ai limiti di indici individuati.

Nel caso *greedy* invece, l’algoritmo si basa normalmente sulla scelta di un indice, o primo o ultimo. L’algoritmo greedy ricordiamo che fa una scelta degli input ottimali, in maniera tale da minimizzare il numero di confronti e risolvere facilmente un determinato sottoproblema. Ad esempio nella selezione delle attività:

![Image on page 116, not described yet](images/9d80ec6ec359.webp)

I passi si ripetono sempre fondamentalmente identici, in particolare si sceglie un punto particolare del nostro input e ciclo facendo un confronto.

Nel caso invece dovessi avere un intervallo di valori devo sempre considerare se è contiguo (caso intervalli la cui differenza è 1, sotto riportato) o è un intervallo minimo, nel qual caso devo tenere un indice in più *first* controllando in maniera identica agli algoritmi presenti.

![Image on page 116, not described yet](images/90208ef15ea3.webp)

#### Chiarimento sul calcolo esatto delle somme nelle serie

![Image on page 117, not described yet](images/529abc85c733.webp)

![Image on page 117, not described yet](images/17b426ce7725.webp)

*Spiegazione*:

La sommatoria interna è costituita da soli 2, in quanto richiede due moltiplicazioni tra tre numeri interi, nello specifico (n−2), (n−1), n.

Quanti due?

Beh, da j= i+ 2 a n ci sono esattamente n−(i+ 2) + 1 = n−i−1 termini (sostituisco j in i, perché la serie è basata su i).

*Calcolo*:

![Image on page 117, not described yet](images/79204b39c97f.webp)

Quindi sarebbe sommatoria di 2(n−i−1), poi si può portare fuori il 2 per linearità.

Poi sostituire con k accorgendoti che sono esattamente gli stessi termini della sommatoria, se provi a svilupparli, e l'ultima sommatoria la puoi riscrivere in quel modo, ricordandoti che la somma di 1. . . n in generale è n(n+ 1)/2 quando si abbia come qui la serie con termine generale k (serie di Gauss). Infatti, la sommatoria da 1 a n−2 è (n−2)(n−2 + 1)/2, semplificando diventa quello che vedi Il 2 come argomento della serie deriva dal fatto che ogni termine M\[i, j\] richiede due moltiplicazioni tra 3 numeri interi.

In altri casi, che dettagliamo ciascuno:

![Image on page 117, not described yet](images/43affd0efab8.webp)

![Image on page 117, not described yet](images/484690f95e82.webp)

*Spiegazione*:

La sommatoria interna è costituita da soli 1, in quanto richiede una moltiplicazione tra tre numeri interi, nello specifico (n−2), (n−1), n.

Quanti uno?

Beh, da j= i+ 2 a n ci sono esattamente n−(i+ 2) + 1 = n−i−1 termini (sostituisco j in i, perché la serie è basata su i e il +1 si ha per il fatto che i= 1).

Poi sostituire con k accorgendoti che sono esattamente gli stessi termini della sommatoria, se provi a svilupparli, e l'ultima sommatoria la puoi riscrivere in quel modo, ricordandoti che la somma di 1. . . n in generale è n(n+ 1)/2.

Non avendo il termine 2 per linearità della sommatoria, non viene moltiplicato con il “fratto 2” di (n−2)(n−1) e quindi il risultato è proprio (n−2)(n−1)/2.

![Image on page 118, not described yet](images/510f1d4c0cc0.webp)

![Image on page 118, not described yet](images/0bc56da6cc76.webp)

![Image on page 118, not described yet](images/22ad0aaa172d.webp)

*Spiegazione*:

La sommatoria interna è costituita da soli 1, in quanto richiede una moltiplicazione tra due numeri interi, nello specifico (n−2), (n−2) (apici della serie).

Quanti uno?

Beh, da j= n−2 a i ci sono esattamente n − i −1 = n−i−1 termini (sostituisco j in i, perché la serie è basata su i e sottraggo 1 in quanto i= 1 ed i sarebbe il valore di j (j= i è il pedice della seconda serie)). Poi sostituire con k accorgendoti che sono esattamente gli stessi termini della sommatoria, se provi a svilupparli, e l'ultima sommatoria la puoi riscrivere in quel modo, ricordandoti che la somma di 1. . . n in generale è n(n+ 1)/2 quando si abbia come qui la serie con termine generale k (serie di Gauss). Non avendo il termine 2 per linearità della sommatoria, non viene moltiplicato con il “fratto 2” di (n−2)(n−1) e quindi il risultato è proprio (n−2)(n−1)/2.

![Image on page 118, not described yet](images/8e319bb7ba03.webp)

![Image on page 118, not described yet](images/69c83de6a7d3.webp)

![Image on page 118, not described yet](images/c13860a8b5c5.webp)

*Spiegazione*:

La sommatoria interna è costituita da soli 2, in quanto richiede due moltiplicazioni tra due numeri interi, nello specifico (n−1) ed n (apici della serie).

Quanti uno?

Beh, da i= 2 ad n. Quindi, dovendo sostituire i in j (essendo la serie basata sull’indice più esterno), si ha che n – 1 semplicemente (in quanto, l’indice j è pari ad 1 e il 2 verrebbe portato poi fuori per linearità. Cioè, si esegue implicitamente la seguente cosa:

![Formula, read automatically: ∑2(n−1) = 2 ∑(n−1) n−1 j=1 n−1 j=1](images/598de20cd946.webp)

Ora, siccome abbiamo una serie che ha come apice (n−1), non possiamo esprimere la soluzione in questo modo, dato che (n−1) compare sia a pedice che dentro la serie. Dobbiamo quindi esprimere la serie in termini di j. Ciò comporta che io vada a “portare dentro” (n−1) nella serie, in quanto moltiplicheremmo implicitamente 2(n−1) per altre (n−1) volte e quindi è come se andassi a fare

![Formula, read automatically: 2(n−1)(n−1) = 2(n−1)2](images/2f121e6541b0.webp)
