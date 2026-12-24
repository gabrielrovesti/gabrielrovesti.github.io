---
title: "Logica semplice (per davvero)"
lang: it
pages: 54
---

# Logica semplice (per davvero)

![Image on page 1, not described yet](images/c2850142a586.webp)

## Logica semplice

## (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Sommario

### Logica: Introduzione, preposizioni e tabelle di verità

La logica è la madre di tutte le discipline e, in particolare, serve a comprende un meccanismo di ragionamento simile a quello che le macchine restituiscono, in particolari programmi e procedure algoritmiche: esso è il prerequisito per la correttezza dei programmi.

In particolare, si capisce:

- Il significato di una frase
- Le conseguenze e le implicazioni

Vediamo infatti che le lettere dell’alfabeto sono

![Image on page 4, not described yet](images/6b675ef072ee.webp)

considerate *variabili atomiche* e una serie di simboli, come segue:

Traduciamo similmente una serie di costrutti:

![Image on page 4, not described yet](images/d9e0a36dcfa1.webp)

Avremo infatti che:

- & traduce E/And
- → è l’implicazione logica (allora/quindi)

Nelle frasi, può apparire il *solo se* e, per tradurlo, occorre:

- riscrivere la frase togliendo il “solo”
- tradurre la frase ottenuta usando l’implicazione
- se la frase ottenuta è pr1 → pr2 allora la traduzione della frase iniziale si trova scambiando antecedente con conseguente, ovvero scrivendo pr2 → pr1.

Avremo infatti che:

![Image on page 4, not described yet](images/e83af5e785f4.webp)

Qualche esempio di proposizione:

![Image on page 5, not described yet](images/edf4704684ff.webp)

Similmente, le singole frasi possono essere formalizzate come unica frase:

![Image on page 5, not described yet](images/e6ff1c822887.webp)

Come si vede, le singole frasi si traducono anche come sorta di albero, quindi le singole frasi prima dell’implicazione nella parte superiore e il resto nella parte inferiore:

![Image on page 5, not described yet](images/396ac8e16656.webp)

![Image on page 6, not described yet](images/0f991686b2fc.webp)

Essendo che colleghiamo la logica alla programmazione, siamo interessati a capire sia il senso che la *verità* delle frasi. Questo lo facciamo, sulla base di una proposizione formale composta tramite connettivi logici, partendo dalle proposizioni atomiche, associamo una tabella di verità:

![Image on page 6, not described yet](images/0390cb1beb70.webp)

![Image on page 6, not described yet](images/2a5c868709ee.webp)

La sua costruzione si costruisce componendo le tabelle dei connettivi

Queste tabelle seguono quelle delle porte logiche, infatti si comportano come le tabelle di NOT, AND, OR, considerando che esiste la costante *vero* e la costante *falso*.

![Image on page 7, not described yet](images/be23022b665c.webp)

![Image on page 7, not described yet](images/d8a6cfcd9773.webp)

![Image on page 7, not described yet](images/42bbbcba7c54.webp)

Da qui possiamo partire per costruire le tabelle di verità di proposizioni composte, per esempio:

![Image on page 8, not described yet](images/45e9d155202c.webp)

![Image on page 8, not described yet](images/7eb06e6651dd.webp)

Ora, introduciamo un concetto fondamentale in logica:

- Le tautologie, quindi una proposizione *valida per tutti i valori* della tabella di verità (quindi ha tutti 1)
- Le contraddizioni, quindi una proposizione *non valida per tutti i valori* della tabella di verità (quindi ha tutti 0)
- Un’opinione in logica classica se ha almeno un 1 e almeno uno 0 come valori in uscita nella sua tabella di verità.
- Soddisfacibile se è 1 qualche valore in uscita nella sua tabella di verità.
- Non Valida se è 0 qualche valore in uscita nella sua tabella di verità.

![Image on page 9, not described yet](images/d891f5c7f457.webp)

![Image on page 9, not described yet](images/b62279f89d99.webp)

Similmente, esiste il concetto di *equivalenza*:

![Image on page 9, not described yet](images/45423d817f51.webp)

![Image on page 10, not described yet](images/93119fd6fbe0.webp)

Si ha anche *uguaglianza sintattica* quando due frasi sono scritte nello stesso modo e sono anche semanticamente uguali. Similmente, possiamo *sostituire* le tautologie una dentro l’altra.

![Image on page 10, not described yet](images/1f32f6a8766a.webp)

L’equivalenza, comunque, è simmetrica e transitiva. Si ha anche l’equivalenza a pezzi: se per una proposizione vale per una certa variabile particolare l’equivalenza, anche nella seconda frase si ha lo stesso. Da entrambe, comunque, consegue la verità.

Ogni tabella a n entrate, con n ≥ 1, corrisponde alla tabella di verità di una proposizione formale con al più n variabili proposizionali e che *non* abbiamo bisogno di aggiungere nuove proposizioni per rappresentare tutte le tabelle di verità.

I connettivi hanno tabelle di verità definite complete; similmente, ogni tabella con n entrate, con n ≥ 1, denota un connettivo n-ario che si può scrivere in *forma normale disgiuntiva*, se è una disgiunzione di clausole, dove le clausole sono una disgiunzione di letterali.

La procedura per scrivere la forma normale disgiuntiva di una tabella di verità a n entrate è la seguente:

![Image on page 10, not described yet](images/a919f028a159.webp)

Similmente abbiamo una *forma normale congiuntiva*, se è una congiunzione di clausole, dove le clausole sono una disgiunzione di letterali.

![Image on page 11, not described yet](images/5a16de50b2a1.webp)

Queste due forme servono per determinare univocamente la verità di affermazioni congiuntive e disgiuntive e dimostra la completezza di ogni tabella di verità.

Per verificare una tautologia, abbiamo due possibilità, spesso combinate:

![Image on page 11, not described yet](images/a82a1a65ebb0.webp)

![Image on page 11, not described yet](images/9d49a7dbac40.webp)

Si usa sempre questo insieme di leggi qui:

![Image on page 12, not described yet](images/4bc93b2526d9.webp)

E, formalmente, questi teoremi, descritti prima a parole:

![Image on page 12, not described yet](images/011204f4c9e1.webp)

![Image on page 12, not described yet](images/7fee4b47ad80.webp)

Riferito all’esempio di prima:

![Image on page 13, not described yet](images/5bc7f05fbecc.webp)

![Image on page 13, not described yet](images/5fd3fff31807.webp)

Esempio di validità e soddisfacibilità anche con i NOT/NON di mezzo:

![Image on page 13, not described yet](images/92d42f92c493.webp)

![Image on page 14, not described yet](images/26628f76efc0.webp)

In logica classica, non esiste implicazione casuale; anche con implicazioni e verità controintuitive su affermazioni semanticamente sconnesse in apparenza, possono avere valori di verità.

![Image on page 14, not described yet](images/bb18767ddc98.webp)

![Image on page 14, not described yet](images/41fc69bddee4.webp)

Questa affinità può spiegare, secondo i dettami/regole delle formalizzazioni, anche su proposizioni apparentemente ovvie, come:

![Image on page 15, not described yet](images/1eae2a2c3286.webp)

![Image on page 15, not described yet](images/404133a59f0e.webp)

La logica classica tratta verità *atemporali*, ma il valore di verità delle frasi presenti dipende da dove sono in questo momento; quindi, per raggiungere la verità, occorre usare un maggior numero di connettivi per poter meglio formalizzare semanticamente una frase e quindi risolverla.

Sotto, qualche altro esempio:

![Image on page 15, not described yet](images/2a9fbdec000d.webp)

![Image on page 16, not described yet](images/bb7169f304a1.webp)

![Image on page 16, not described yet](images/c4b6d7c76a32.webp)

### Calcolo dei sequenti ed alberi di derivazioni

Ora mostriamo un metodo più semplice e automatico per stabilire se una proposizione è valida o meno e soddisfacibile o meno. Tale metodo è meno complesso rispetto alle tabelle di verità e consiste in una procedura algoritmica che termina sempre con una risposta.

Ora introduciamo il sequente, che assume significato nel contesto delle proposizioni formali:

![Image on page 17, not described yet](images/99aa4f37d285.webp)

![Image on page 17, not described yet](images/1899fd97080c.webp)

![Image on page 17, not described yet](images/b9bf0acfb9ac.webp)

Il loro calcolo è definito calcolo dei sequenti, anche noto come LCp

Per rappresentare i sequenti usiamo lettere greche maiuscole come *meta-variabili* per indicare liste di frase che possono essere anche vuote (es. di lettere, Γ, ∆, Σ).

*Esempio di sequente*

![Image on page 18, not described yet](images/f4c479026fed.webp)

![Image on page 18, not described yet](images/845d3288d14e.webp)

Normalmente, le proposizioni sono formalmente generalizzate da:

![Formula, read automatically: Γ(&) →∆(V)](images/345a621c3388.webp)

intendendo l’insieme delle proposizioni congiunte e/o disgiunte.

Lo schema di validità dei sequenti è la *regola di inferenza di sequenti*, per cui se *vale questo sequente (o* *questi due sequenti) allora vale quest’altro sequente*. Usiamo gli alberi per formalizzare questi costrutti:

![Image on page 18, not described yet](images/ac66c522a1d0.webp)

![Image on page 19, not described yet](images/a7fbea179c04.webp)

Fondamentale: regole di calcolo dei sequenti

![Image on page 19, not described yet](images/7d711034f3fa.webp)

![Image on page 19, not described yet](images/9b0a3fb0f468.webp)

Oppure:

![Image on page 20, not described yet](images/7729e42c3f0b.webp)

In altre parole, il calcolo definito da queste regole è chiuso per sostituzione dei suoi assiomi e regole con arbitrarie proposizioni pr1 e pr2, che chiamiamo meta-variabili per proposizioni complesse arbitrarie, al posto delle variabili proposizionali A e B.

Il calcolo dei sequenti costruisce gli alberi di derivazione, ottenuto da un sequente detto *radice*, applicando le regole del calcolo dal basso verso l’alto al fine di costruire oggetti della forma:

![Image on page 20, not described yet](images/e54a229ee6de.webp)

all’interno dei quali chiameremo *foglie* i sequenti premesse di regole che non sono conclusioni di altre regole. Si noti che siccome considereremo solo regole con al più due premesse allora ogni albero di derivazione avrà nodi con al più due predecessori.

Esistono vari tipi di alberi nel calcolo dei sequenti:

![Image on page 21, not described yet](images/9783b88d54eb.webp)

Definiamo inoltre:

- La *derivazione* del sequente, che ha il sequente stesso come radice ed ogni foglia un’istanza di un assioma secondo il calcolo dei sequenti
- Un sequente è detto *derivabile* se esiste un albero di derivazione che ha come radice il sequente

![Image on page 21, not described yet](images/4832d0b8a5f2.webp)

Gli assiomi sono di tre tipi:

- gli assiomi identità

![Image on page 21, not described yet](images/a4ed14adaed3.webp)

- gli assiomi del falso
- gli assiomi del vero

![Image on page 21, not described yet](images/fc9a97c33f56.webp)

*Esempio di derivazione*

![Image on page 22, not described yet](images/798ccf64a6cc.webp)

![Image on page 22, not described yet](images/e6f99c4380c3.webp)

tutti gli alberi ottenuti da una derivazione per sostituzione di tutte le occorrenze di una variabile proposizionale con una proposizione arbitraria sono pure derivazioni.

Similmente, la *tabella di verità di un sequente* è dato dalla sua derivazione, infatti, un sequente può essere considerato tautologia/non valido/soddisfacibile/insoddisfacibile-paradossale se la sua derivazione è rispettivamente tautologia/non valido/soddisfacibile/insoddisfacibile-paradossale.

Il calcolo dei sequenti è valido è radice di una derivazione se *pr* è una tautologia, ovvero la sua tabella di verità ha 1 in ogni uscita, conservando quindi la verità dall’alto verso il basso e con regole che diminuiscono di complessità dal basso verso l’alto.

![Image on page 22, not described yet](images/3042157001fa.webp)

![Image on page 23, not described yet](images/ac82744ab4e5.webp)

![Image on page 23, not described yet](images/92cc4a0c4289.webp)

*Esempi di applicazione della procedura di decisione*

![Image on page 23, not described yet](images/23b8cb65b7a2.webp)

![Image on page 24, not described yet](images/59547749ce6e.webp)

![Image on page 24, not described yet](images/3c33f423ebe2.webp)

![Image on page 24, not described yet](images/31590bf36fd9.webp)

![Image on page 24, not described yet](images/f57f691e7edc.webp)

![Image on page 25, not described yet](images/58214c7a5202.webp)

![Image on page 25, not described yet](images/eb36348234e5.webp)

Similmente, possiamo *falsificare* un sequente proposizionale (composto da una parte prima e dopo il segno di sequente, oppure solo prima il segno di sequente, oppure solo dopo il segno di sequente) se la negazione del sequente risulta vera su una specifica riga.

L’idea è che una regola si dice *valida* se trasforma dall’alto verso il basso sequenti veri su una fissata riga r in sequenti veri sulla riga r posto che la riga r contenga tutte le variabili proposizionali che compaiono in almeno una delle proposizioni dei sequenti nella regola. in altre parole, una regola è valida se supposto che tutti i suoi sequenti premessa siano veri su una riga allora il sequente conclusione della regola è pure vero sulla stessa riga. diremo pure informalmente che una regola è valida se conserva la verità dei sequenti su ogni riga dall’alto verso il basso.

Questo vale per le regole:

- ad una premessa (un solo sequente nella parte superiore dell’albero)
- a due premesse (due sequenti nella parte superiore dell’albero)

![Image on page 26, not described yet](images/57ac5d9f4896.webp)

Se una regola di inferenza di sequenti nel linguaggio proposizionale è valida, allora conserva la validità tautologica dei sequenti, nel senso che se i suoi sequenti premessa sono tautologie allora anche il sequente conclusione è una tautologia.

Una serie di lemmi/scorciatoie:

![Image on page 26, not described yet](images/0be303a50a03.webp)

![Image on page 26, not described yet](images/aef65c2abed3.webp)

![Image on page 26, not described yet](images/7703befb42b1.webp)

![Image on page 26, not described yet](images/03e60608b293.webp)

Tutte le regole del calcolo dei sequenti sono valide, nell’ordine:

- l’assioma identità
- l’assioma per il falso
- lo scambio a sx
- lo scambio a dx
- la & a destra
- la & a sinistra
- la V a destra
- la V a sinistra
- la NOT
- l’implicazione

![Image on page 27, not described yet](images/1204746c7bd1.webp)

![Image on page 27, not described yet](images/78a26e2eb0c6.webp)

![Image on page 28, not described yet](images/a62e5fbadd45.webp)

Le regole sono dette *sicure* se anche le regole *inverse* sono valide rispetto alle tabelle di verità.

La regola inversa di una regola del tipo (caso una e due premesse):

![Image on page 28, not described yet](images/eb7e658a6016.webp)

La *verità* su una riga scende dall’alto verso il basso al sequente radice se tutte le foglie sono vere sulla riga e la verità anche sale su una riga dal basso verso l’alto dal sequente radice verso ogni singola foglia. Similmente, anche la *falsità* scende da una singola foglia fino alla radice.

Si osservi infine che la procedura di decisione termina sempre su ogni sequente se applichiamo le regole di scambio solo quando è necessario per poter poi applicare la regola di un connettivo in quanto le regole dei connettivi diminuiscono la complessita dei sequenti coinvolti e si arriva ad un punto in cui non abbiamo più proposizioni composte e quindi non possiamo più applicare regole di connettivi (eventualmente precedute dall’applicazione di regole di scambio).

![Image on page 29, not described yet](images/7988e53d2c5f.webp)

Un calcolo si dice inoltre *decidibile* se tramite il calcolo, la proposizione è decidibile, cioè:

- ha tutte regole sicure
- le regole diminuiscono in complessità dal basso verso l’alto
- gli scambi sono applicati solo quando necessario.

Grazie al fatto che tutte le regole sono sicure, si possono scegliere a piacere i connettivi da applicare. Infatti, *non esiste procedura di decisione su regole non sicure*.

*Esempio*

![Image on page 29, not described yet](images/506913392ae1.webp)

Con il termine *teoria proposizionale* si intende un’estensione del calcolo della logica classica proposizionale LCp con un numero finito di assiomi extralogici indicati in una lista e le seguenti regole di composizione a 29 sinistra

![Image on page 30, not described yet](images/ecff4e96243a.webp)

![Image on page 30, not described yet](images/f7c90067f874.webp)

![Image on page 30, not described yet](images/2c1483e3a41c.webp)

![Image on page 31, not described yet](images/134b315cf2f8.webp)

![Image on page 31, not described yet](images/7bf89d74e33d.webp)

![Image on page 32, not described yet](images/cbe26f3f1451.webp)

![Image on page 32, not described yet](images/110ab9592cd9.webp)

In un linguaggio predicativo, ha dei termini (variabili o insiemi di variabili-lettere minuscole o costanti) e predicati (atomici/singoli o composti).

Attenzione, in questo a come mettere le parentesi:

![Image on page 33, not described yet](images/ee3a40017c7c.webp)

![Image on page 33, not described yet](images/d72dbe924df9.webp)

Vediamo infatti che:

![Image on page 33, not described yet](images/e8e0478d63b7.webp)

![Image on page 33, not described yet](images/8ae7aa00e09e.webp)

![Image on page 33, not described yet](images/2a33d5c49cf1.webp)

![Image on page 33, not described yet](images/d7db16e3ffe9.webp)

*Esempi di predicati*

![Image on page 34, not described yet](images/cc5631fe5200.webp)

L’introduzione dei quantificatori universale ed esistenziale nel linguaggio predicativo comporta la presenza di due tipi di variabili: le variabili *libere*, che sono variabili all’interno di una formula senza quantificatori legati ad esse, e le variabili *vincolate*, che sono variabili che cadono nel raggio di azione di un quantificatore.

Banalmente:

- vincolata, è per esempio y in una frase che usa y con quantificatori
- libera, è per esempio y in una frase che NON usa y con quantificatori

![Image on page 34, not described yet](images/884a64b02f15.webp)

![Image on page 34, not described yet](images/97c81d0e9bf3.webp)

Aggiungiamo quindi gli ultimi quantificatori al calcolo dei sequenti:

![Image on page 34, not described yet](images/ab1281b41466.webp)

![Image on page 34, not described yet](images/2361585af3fd.webp)

*Attenzione alle condizioni su variabili*

![Image on page 35, not described yet](images/7b6d0c1896c4.webp)

![Image on page 35, not described yet](images/9874a948a0d8.webp)

Per formalizzare l’unicità in logica predicativa, aggiungiamo proprio il predicato di uguaglianza, dando quindi la *logica predicativa con uguaglianza*.

![Image on page 36, not described yet](images/387d1e887422.webp)

*Come usare le regole di uguaglianza?*

![Image on page 36, not described yet](images/74a226a91a68.webp)

La *sostituzione* di un termine non è sempre lecita, in quanto la sostituzione deve per forza conservare la validità in quanto *la frase con “x” è vera se ogni frase che contiene “x” è vera*.

![Image on page 37, not described yet](images/ade204f71e6b.webp)

![Image on page 37, not described yet](images/f248064fa27a.webp)

Tutto questo fa parte di un *dominio* (non vuoto), di cui fanno parte costanti ed elementi di predicati/funzioni come segue:

![Image on page 37, not described yet](images/e77853bc2267.webp)

![Image on page 38, not described yet](images/4e477ee40bdc.webp)

![Image on page 38, not described yet](images/03cb54780018.webp)

Ora siamo pronti a definire l’interpretazione di predicati generici, ciascuno definito per induzione.

![Image on page 38, not described yet](images/2aef47cfec90.webp)

I casi speciale sono il *per ogni* e l’*esiste*:

![Image on page 38, not described yet](images/849626992a53.webp)

![Image on page 38, not described yet](images/5a0dc0133136.webp)

La verità di un predicato esiste sia senza che con una sola variabile libera in un modello. In generica, la verità generica è così dettagliata:

![Image on page 39, not described yet](images/e46be71ef9f4.webp)

### Modelli e contromodelli

*Modo semplice per definire un modello*

![Image on page 39, not described yet](images/08a232f917db.webp)

![Image on page 39, not described yet](images/f9d6c6f416c6.webp)

![Image on page 39, not described yet](images/b4296796609d.webp)

Per indicare un modello con dominio D scriviamo:

![Image on page 40, not described yet](images/62fec72f232b.webp)

![Image on page 40, not described yet](images/555a544d5703.webp)

Da qui introduciamo la nozione di *contromodello*, quindi rendere falsa una formula trovando un falsario.

![Image on page 40, not described yet](images/0670063d0eb2.webp)

![Image on page 41, not described yet](images/ef5a63e407e0.webp)

Le tabelle di verità non sono più sufficienti per catturare la nozione di validità di un predicato in quanto occorre verificare controllare la sua validità in ogni modello. In pratica un modello per una formula corrisponde ad una riga della tabella di verità per una proposizione.

*Esempi di classificazione di formule*

![Image on page 41, not described yet](images/a34617c24836.webp)

![Image on page 41, not described yet](images/7fa1186c0a7e.webp)

![Image on page 42, not described yet](images/967af0599db5.webp)

Similmente a quanto detto in altro punto sopra, un sequente è vero/tautologia/non valido/soddisfacibile/non valido/paradossale se è tale (una di quelle definite) in tutti i modelli

Invece, è opinione se non valido e soddisfacibile oppure è falso in un modello ma vero in un altro modello. *Come falsificare un sequente predicativo*

![Image on page 42, not described yet](images/f813f91cf268.webp)

![Image on page 42, not described yet](images/ddcdb6a60d4c.webp)

Se si tratta di sequenti senza variabili libere, si procedere come appena descritto.

Invece, distinguiamo se abbiamo delle premesse (prima del segno di sequente) o conclusioni (prima del 42 segno di sequente), se in presenza di falsari se la negazione del modello è vera e, in tal caso, esistono dei *testimoni*.

![Image on page 43, not described yet](images/ad87a789236e.webp)

![Image on page 43, not described yet](images/6ee12f7ce7c3.webp)

![Image on page 43, not described yet](images/bc3a19e45e97.webp)

Per decidere la validità di formule arbitrarie o sequenti, si ha una procedura semi-automatica che si avvale del calcolo dei sequenti e richiede la costruzioni di contromodelli nel caso di non validità.

![Image on page 44, not described yet](images/2248a26cbf12.webp)

![Image on page 44, not described yet](images/335d05d75723.webp)

L’interpretazione di un predicato *non* dipende dal *nome* delle variabili ma dipende *solo* dal numero e ordine delle variabili che compaiono nel predicato, in quanto l’interpretazione di un predicato NON dipende dal nome della variabile libera ma solo dal fatto che ce n’è una e l’interpretazione si dà partendo da un’unica variabile libera.

![Image on page 44, not described yet](images/6295323fccc8.webp)

![Image on page 45, not described yet](images/24a957cb60d1.webp)

![Image on page 45, not described yet](images/b718e1035a08.webp)

![Image on page 46, not described yet](images/b228a0152d93.webp)

![Image on page 46, not described yet](images/7ab4622ab9c7.webp)

![Image on page 47, not described yet](images/163d12f77e5c.webp)

![Image on page 48, not described yet](images/daed60a226cc.webp)

Introduciamo il concetto di regola vera in un modello. intuitivamente una regola è vera in un modello d se trasforma sequenti premessa veri nel modello d in un sequente conclusione vero sempre in d, ovvero una regola è vera in un modello se la verità scende lungo la regola nel modello se tutte le premesse sono vere nel modello. Da ciò consegue che se la premessa/le premesse sono vere (entrambe in questo secondo caso), la conclusione è vera.

Similmente, una regola a una/due premesse si dice vera in un modello se per ogni premessa rimane vera per tutte le regole, dicendosi *vera* e quindi *valida*.

Una regola per sequenti nel linguaggio predicativo classico si dice *sicura* se lei e le sue inverse sono entrambe valide rispetto alla semantica classica. Una regola con sequenti predicativi è non valida se esiste un modello in cui le premesse della regola sono vere mentre è falsa la conclusione della regola.

Le varie regole (per ogni a destra/per ogni a sinistra/per ogni a sinistra veloce/esiste a sinistra/esiste a dx/esiste a dx veloce/regole dell’uguaglianza) sono valide e quindi sicure; non è valida, invece, l’inversa dell’ogni a sx/l’inversa dell’esiste a destra veloce e quindi non sicura.

![Image on page 49, not described yet](images/32c82e300857.webp)

![Image on page 49, not described yet](images/29bec957ae59.webp)

![Image on page 50, not described yet](images/7e81d5d39720.webp)

![Image on page 50, not described yet](images/63096b20054c.webp)

![Image on page 50, not described yet](images/d88c742cc38a.webp)

Similmente, una regola si dice *derivata* se data una derivazione qualsiasi, la derivazione ottenuta applicando la regola si può espandere in una derivazione senza ispezionare le derivazione dei sequenti 50 premessa.

![Image on page 51, not described yet](images/9899d75fabd6.webp)

*Consigli su come cercare una derivazione o contromodello*

![Image on page 51, not described yet](images/24c35403664d.webp)

![Image on page 52, not described yet](images/00b03e8cc47a.webp)

![Image on page 52, not described yet](images/d9fc725fbd02.webp)

![Image on page 52, not described yet](images/a34c21818791.webp)

![Image on page 53, not described yet](images/6c4f6775485a.webp)

![Image on page 53, not described yet](images/a273f12e7326.webp)

![Image on page 54, not described yet](images/65dbfa936945.webp)

![Image on page 54, not described yet](images/654b5608172b.webp)
