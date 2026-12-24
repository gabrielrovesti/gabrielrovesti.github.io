---
title: "Ricerca operativa semplice (per davvero)"
lang: it
pages: 173
---

# Ricerca operativa semplice (per davvero)

![Image on page 1, not described yet](images/c2850142a586.webp)

## Ricerca operativa semplice (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Introduzione al corso

Ricerca Operativa (Operations Research) → Supporto ai processi decisionali in sistemi complessi, operando la decisione migliore a seconda del tipo di problema decisionale.

Cerco i passi che mi permettono di passare dalla decisione del problema alla soluzione stessa, applicando dei passi (quindi, un algoritmo), cercando un’ottimizzazione (soluzione migliore possibile)

![Image on page 4, not described yet](images/487cd8328890.webp)

Da Wikipedia, definizione espansiva e quella presente alla data di scrittura di questo file: *“La ricerca operativa (nota anche come teoria delle decisioni, scienza della gestione o, in inglese, operations* *research ("Operational Research" in Europa) e indicata con le sigle RO o OR) è la branca della matematica* *applicata in cui problemi decisionali complessi vengono analizzati e risolti mediante modelli matematici e* *metodi quantitativi avanzati (ottimizzazione, simulazione, ecc.) come supporto alle decisioni stesse. La* *ricerca operativa riveste un ruolo importante nelle attività decisionali perché permette di operare le scelte* *migliori per raggiungere un determinato obiettivo rispettando vincoli che sono imposti dall'esterno e non* *sono sotto il controllo di chi deve compiere le decisioni.*

*L'obiettivo è dunque quello di fornire un supporto alla presa di decisioni. Per giungere a questo scopo, la* *ricerca operativa fornisce strumenti matematici e algoritmici di supporto alle attività decisionali in cui* *occorre gestire e coordinare attività e risorse limitate al fine di massimizzare o minimizzare una funzione* *obiettivo.*

*La ricerca operativa si occupa dunque di formalizzare un problema in un modello matematico e calcolare* *una soluzione ottima, quando possibile, o approssimata (detta anche subottima) per esso. Essa costituisce* *un approccio scientifico alla risoluzione di problemi complessi, si può ricondurre all'ambito della matematica* *applicata, ma presenta forti caratteristiche interdisciplinari relative in prevalenza a matematica,* *informatica, economia e finanza, ingegneria ed altre. Inoltre, la ricerca operativa ha molte applicazioni* *commerciali soprattutto negli ambiti economico, infrastrutturale, logistico, militare, della progettazione di* *servizi e di sistemi di trasporto e nelle tecnologie. Nel caso particolare di problemi di carattere economico, la* *funzione da massimizzare può coincidere con il massimo profitto ottenibile o con il minor costo da* *sostenere.”*

![Image on page 4, not described yet](images/2c735337b3d1.webp)

Esempio pratico di ottimizzazione: creazione di magliette e borse con un certo numero di riquadri.

L’obiettivo sarebbe di creare un programma per massimizzare il profitto date queste risorse.

Serve un *criterio* per capire come ragionare sulle risorse. Per esempio, posso ragionare ordinando in base al profitto, sommando le risorse che si devono usare e dividendo per quantità.

Altri ragionamenti possibili:

- scelte greedy (migliori sulla base di un input) sulla base delle magliette e delle borse
- bruteforce/approccio esaustivo-esponenziale (provo tutte le combinazioni possibili)
- scelgo una quantità casuale e cerco di vedere quale tra tutte si avvicina di più al valore che mi serve

Problemi di ottimizzazione

Determinare la migliore configurazione di sistemi complessi sotto condizioni di utilizzo di risorse scarse - Mix ottimo di produzione

- Pianificazione della produzione, schedulazione di processi
- Determinazione dei turni del personale
- Determinazione di percorsi ottimali
- Organizzazione dei flussi di dati in una rete di telecomunicazione
- Individuazione di sequenze genomiche
- Pianificazione e gestione operativa di reti di trasporto (Amazon)

Si cerca in effetti di:

- Generare delle soluzioni ammissibili, quindi valide nel contesto d’uso
- Proporre delle soluzioni ragionevoli, quindi contestualmente utili alla situazione analizzata

Tuttavia:

- Occorre certificare che la soluzione proposta sia ottima (migliore in assoluto)
- Occorre capire il valore intrinseco delle risorse (quindi, determinare quelle più o meno utili) - Occorre valutare se la soluzione proposta sia stabile (quindi, rimanga tale anche quando in dati variano)
- Occorre determinare soluzioni ottime in problemi simili (in modo modellistico, quindi individuando pattern tipici e ripetuto, quindi algoritmico)

Il metodo della Ricerca Operativa è basato su:

![Image on page 5, not described yet](images/852260759160.webp)

◼ Formulazione: modelli matematici, su grafo, di simulazione, teoria dei giochi, data-driven (intelligenza artificiale) ◼ Deduzione: metodi quantitativi, algoritmi efficienti.

Nell’uso di un modello, non si trova una soluzione del problema; questo ovviamente ha dei limiti, in quanto la soluzione deve essere interpretata sulla base della realtà (se è un buon modello, si adatta bene). Vediamo un esempio reale per capire l’utilizzo della matematica: *“Un coltivatore ha a disposizione 11 ettari di terreno da coltivare a lattuga o a patate. Le risorse a sua* *disposizione, oltre al terreno, sono: 70 kg di semi di lattuga, 18 t di tuberi, 145 mc di fertilizzante.* *Supponendo che il mercato sia in grado di assorbire tutta la produzione e che i prezzi siano stabili, la resa* *stimata per la coltivazione di lattuga è di 3000 €/ettaro e quella delle patate è di 5000 €/ettaro. Il consumo* *di risorse per ogni tipo di coltivazione è di 7 kg di semi e 10 mc di fertilizzante per ettaro di lattuga, e 3 t di* *tuberi e 20 mc di fertilizzante per le patate. Stabilire quanto terreno destinare a lattuga e quanto a patate in* *modo da massimizzare la resa economica e sfruttando al meglio le risorse disponibili.”*

Dati utili:

- Lattuga e Patate (quali risorse)
- Semi, Tuberi e Fertilizzante (quali sottotipi di risorse e incrocio possibile dei dati)

Di fatto, in pratica, è come il problema di prima.

Non si può adottare un approccio forza bruta (quantità continue e non discrete). In realtà, questo ci aiuta. *Costruzione del modello* ◼ Cosa bisogna decidere? variabili decisionali (incognite che rappresentano i dati) ◼ Qual è l’obiettivo? funzione obiettivo (ciò che vogliamo ottenere, mette insieme le v. decisionali) ◼ Come sono caratterizzate le soluzioni ammissibili? vincoli del problema (relazioni tra incognite) ◼ Modelli matematici f. obiettivo e vincoli visti come relazioni matematiche tra le variabili decisionali

![Image on page 6, not described yet](images/5b3f3d5c0297.webp)

Aggiungiamo che quelle citate sotto come curve isoprofitto sono la differenza tra il ricavo ed i costi totali.

La soluzione empirica del problema è presente nel file *risolutore.xls* del primo laboratorio

![Image on page 6, not described yet](images/32f0339027d0.webp)

Per trovare la soluzione ottima, usiamo la funzione obiettivo.

Man mano che aumenta il guadagno, ho sempre più rette che vanno verso il *gradiente* (piano delle soluzioni ammissibili in rosso, possiamo dire il vettore che descrive il “movimento” delle derivate parziali delle rette); finché ci sono rette parallele, aumento il profitto, fino ad arrivare al limite della regione.

La soluzione ottima qui è 40000, in cui la soluzione ottima è il punto (7.5, 3.5).

Il metodo grafico funziona grazie a due motivi:

- la *linearità* della funzione obiettivo
- la *linearità* dei vincoli

Si parla in questi casi di modelli di programmazione lineare (PL) (almeno due variabili e funzioni isoprofitto sotto forma di rette).

Sotto queste ipotesi (come vedremo meglio in seguito), una soluzione si trova su un vertice della regione ammissibile: l’ultimo toccato traslando le rette isoprofitto nella direzione del gradiente.

Se ci sono più variabili, si cerca di passare ad un problema a livello geometrico, tale che si possa approssimare comunque algebricamente il problema.

In questo corso usiamo considereremo solo modelli di programmazione lineare PL, tale da avere un buon modello matematico su cui basarsi. Per risolvere questi problemi: ◼ Risolutore per fogli di calcolo (Excel, Calc etc.) ◼ Software di ottimizzazione

- Linguaggi di modellazione matematica (OPL, AMPL, Mosel, Lingo, GAMS etc.)
- Motori di ottimizzazione (*Cplex*, *Gurobi*, *Xpress*, Scip, CoinOR, GPLK, LPsolve etc.)

Sottolineato è AMPL, software oggetto dei nostri laboratori, mentre in corsivo i relativi risolutori utilizzati. *Programma di massima del corso* *(da 6 CFU, prima era da 7; ciò che cambia sono il dimensionamento esplicito delle variabili big-M, i vincoli* *spuri e gli esercizi del modello dello zaino 0)*

1. Problemi di ottimizzazione: modellazione e soluzione con software off-the-shelf (app già pronte da usare) - formulazione di modelli di programmazione matematica;

- soluzione con l’utilizzo di pacchetti software (laboratorio).

2. Programmazione lineare:

- teoria e metodo del simplesso;
- teoria della dualità e applicazioni.

3. Ottimizzazione su grafi: modelli e algoritmi per

- problema del cammino minimo;
- problemi di flusso su reti (flusso massimo, flusso di costo minimo).

4. Introduzione alla Programm. Lineare Intera e all'Ottimizzazione Combinatoria

- metodo del Branch & Bound per PL;
- cenni sui metodi euristici e metaeuristici (ricerca locale e varianti)

### Modelli di programmazione lineare

Diamo quindi esplicitamente il concetto di modello di programmazione lineare, quindi una relazione che esprime la soluzione ottima di un problema di ottimizzazione attraverso relazioni matematiche lineari (altri non lineari esistono, ma il metodo di soluzione sfrutta fortemente la linearità dei vincoli, sapendo che lo spazio definito come modello è un poliedro).

Gli elementi di un modello di programmazione sono:

- *insiemi*: raggruppano gli elementi del sistema;
- *parametri/coefficienti tecnologici*: sono i dati del problema e rappresentano delle quantità fissate che

```
dipendono dai diversi elementi del sistema (e dalla tecnologia del sistema stesso);
```

- v*ariabili decisionali o di controllo*: sono le grandezze del sistema di cui non conosciamo il valore (assimilabili a delle incognite) e sulle quali possiamo agire per determinare diverse soluzioni alternative del problema;
- *vincoli (incognite)*: sono delle relazioni matematiche che descrivono le condizioni di ammissibilità delle soluzioni. Servono quindi per discriminare le combinazioni di valori delle variabili decisionali che rappresentano soluzioni accettabili del problema, da quelle che non lo sono;
- *funzione obiettivo (relazione sulle incognite)*: è la quantità da massimizzare o minimizzare, espressa come funzione delle variabili decisionali.

Concettualmente si ha che:

- Un *modello* di programmazione matematica *dichiara* le caratteristiche della soluzione cercata (che cosa), piuttosto che definire la strategia per la ricerca della soluzione stessa (*come*).
- Per esempio, nel caso del modello della lattuga e patate, si sta dicendo:
- Qual è la soluzione ottima tale che ogni vincolo sia rispettato, ottenendo il valore massimo possibile (non dicendo *come* la si trova)
- La *risoluzione* di un problema di ottimizzazione formulato con un modello di programmazione matematica consiste nella determinazione dei valori delle variabili che soddisfano tutti i vincoli e massimizzano o minimizzano il valore della funzione obiettivo
- I *modelli di programmazione lineare* sono una particolare classe di modelli di programmazione matematica in cui:
- la funzione obiettivo è un’espressione lineare delle variabili decisionali;
- i vincoli sono determinati da un sistema di equazioni e/o disequazioni lineari.

Nell’esercizio di modellazione, attenzione a inserire solo modelli lineari; le variabili, di qualsiasi natura esse 7 siano, possono essere solamente moltiplicate per una costante e sommate fra loro.

Quella che segue è la formulazione (con le disuguaglianze che sono sempre \<= o \>= e non segni stretti, in quanto pericoloso da un punto di vista computazionale):

![Image on page 8, not described yet](images/64c54bb6ee47.webp)

Si noti che s. t intende “sotto il vincolo” (visto come “subject to/soggetto a”) *Programmazione* *lineare intera (PLI),* *quindi tutte le variabili* *possono assumere* *valori interi* *Costanti note*

I modelli di programmazione lineare sono utili avendo buona valenza operativa generale; noi ci concentriamo *sulla formulazione, non sulla risoluzione*, dato che possono essere facilmente implementati su calcolatore per ottenere la soluzione ottima. Privilegiamo la semplicità del modello per velocizzare la risoluzione. Vediamo degli esempi semplici di modellazione:

1) Gioco di assemblaggio (telecomandi) – \[cfr. pag. 7 “Note di Programmazione Lineare”, ma cambiano i valori della f.o.\]

![Image on page 8, not described yet](images/b3af4b7e12c3.webp)

1) Individuare le variabili decisionali

- \# (numero) telecomandi tipo A, xA
- \# telecomandi tipo B, xB

2) Determinare l’obiettivo (funzione obiettivo da ottimizzare)

Si vuole massimizzare la quantità da 4 euro per A e da 6 euro per tipo B, quindi:

![Formula, read automatically: max 4XA+ 6XB](images/1b6b1fa4a990.webp)

Descrivere le condizioni di ammissibilità delle soluzioni (sistemi di equazioni/disequazioni che esprimono i vincoli del problema)

Quindi, dati i profitti unitari, vogliamo fare in modo che, per le singole risorse, non si superi la disponibilità:

![Image on page 9, not described yet](images/5c3a5fd89805.webp)

Sapendo che, ad esempio:

![Formula, read automatically: 4\[€/tel\] x\[tel\]](images/ca1f778c5566.webp)

Le variabili devono essere intere e positive

4) Esplicitare il dominio delle variabili: xA≥0 xB≥0, xA∈Z, xB∈Z (dominio)

Si può risolvere il problema graficamente? Sì (esempio in Excel del prof), grazie al fatto che il vertice ottimo è intero. Riprendiamo l’esempio delle magliette, esprimibile anch’essa come modello di PLI.

Quando si va nella direzione del gradiente, quando il modello è rappresentato graficamente, va nella direzione del vertice ottimo, il quale deve essere l’ultimo punto toccato dalle linee di livello all’interno della zona della soluzione ammissibile (sapendo qual è l’ultimo punto toccato; esso, però, deve essere intero). Con Excel, per esempio, si può usare la funzione *SOLVER* che trova la soluzione ottima.

Essa viene vista in laboratorio, but still: https://support.microsoft.com/en-us/office/define-and-solve-aproblem-by-using-solver-5d1a388f-079d-43ac-a7eb-f63e45925040

Quando si opera su due dimensioni, è più difficile, perché la soluzione ottima non sempre è vicina a dove siamo (essendo la soluzione intera, è un “punto che sta in mezzo” e non si riesce a caratterizzarlo bene, quindi complicando la risoluzione).

![Image on page 9, not described yet](images/adcc9120e6f1.webp)

L’esempio della prima lezione sulle magliette ha questo testo:

![Image on page 9, not described yet](images/72f0a4177b8e.webp)

La relativa modellazione segue dalla parte di lab, ma la mostro *for the sake of completeness/per* *completezza*:

![Image on page 10, not described yet](images/13080e068fa4.webp)

3) Dieta economica – \[cfr. pag. 8 “Note di Programmazione Lineare”\]

![Image on page 10, not described yet](images/4f0dd3f97c57.webp)

Vincoli: xV, xC, xD∈R e xV, xC, xD≥0 (non serve siano intere, in quanto anche qui la quantità proteica non può, logicamente, essere frazionaria; non mi serviranno 5,67 mg. di proteine, in concreto).

Una guida, spesso, nella modellazione è la funzione obiettivo.

In questo caso, dobbiamo superare le soglie delle proteine, del ferro e del calcio (quindi ≥)

![Image on page 10, not described yet](images/1ab3bba10967.webp)

Come si vede, alle variabili

![Formula, read automatically: x1, x2, x3](images/7ec125c13297.webp)

corrispondono

![Formula, read automatically: xV, xC, xD](images/f537e895d4cb.webp)

Esempio esteso calcolo proteine:

![Formula, read automatically: 5(mgp/kgv)xv(kgv) + 15(mgc/kgc)xc(kgc) + 4(mgf/kgf)xf(kgf) ≥20](images/b42d3873acda.webp)

Che diventa:

![Image on page 10, not described yet](images/db5fed6bc0d5.webp)

Si può risolverlo anche questo con il metodo grafico, risultando un piano nello spazio.

Se al posto di avere il fruttivendolo di questo esercizio, avessimo delle scatolette:

- Vanno aggiunte delle costanti moltiplicative per il peso dei barattoli e si aggiunge un vincolo intero alle variabili; quindi, si avrebbe ad esempio xj∈Z+ (non ∈R+ come invece appare da slide)

### Esercizi di Programmazione Lineare: Modello dieta e modello di costo  10 minimo e vari esempi

Riportiamo l’esercizio (3*), Indagine di mercato (copertura di costo minimo, vedi sotto)* \[cfr. pag. 8 “Note di Programmazione lineare”\]

![Image on page 11, not described yet](images/faac0868ef29.webp)

Le variabili decisionali sono:

- x1, telefonate al mattino
- x2, telefonate alla sera

Il dominio è sugli interi positivi, dunque:

![Formula, read automatically: x1, x2 ≥0 e x1, x2 ∈Z+, ∀i∈{1,2,3}, xi∈R+](images/b0201688be36.webp)

L’obiettivo è di minimizzare il costo delle telefonate, dunque la funzione obiettivo:

![Formula, read automatically: Z= min 1.1x1 + 1.6x2](images/02bbdfc17e5e.webp)

affinché:

- 0.3x1 + 0.3x2 ≥150 per le donne sposate
- 0.1x1 + 0.2x2 ≥110 per le donne non sposate
- 0.1x1 + 0.3x2 ≥120 per gli uomini sposati
- 0.1x1 + 0.15x2 ≥100 per gli uomini non sposati

Come teniamo conto dei nessuno (le chiamate a vuoto)?

- Non abbiamo un caso migliore o peggiore delle telefonate, infatti non si ha controllo rispetto a quante vadano effettivamente a vuoto. Esse sono una “seccatura” già compresa nei vincoli, in quanto sono una percentuale di telefonate che non contribuisce a nulla (da un punto di vista di modello di programmazione lineare, un valore pari a 0 non fornisce alcuna informazione utile)

Altro esercizio → (4), *Trasporto di frigoriferi (problema di trasporto, vedi sotto)* \[cfr. pag. 9 “Note di Programmazione lineare”\]

![Image on page 11, not described yet](images/f728dea877da.webp)

Variabili decisionali e insiemi: x(ij): \# frigo prodotti da stabilimento i e smistati nel magazzino j, ∀ i∈{A, B, C}  ∀ j∈{1,2,3,4}, X(ij) ∈Z+ 11

![Image on page 12, not described yet](images/d669b001c5fc.webp)

Funzione obiettivo → costo minimo

![Image on page 12, not described yet](images/99fa2a6460d4.webp)

Vincoli:

![Image on page 12, not described yet](images/c933203a40e0.webp)

Quanto visto fino ad ora sono problemi “classici”, cosiddetti modelli di mix ottimo di produzione.

![Image on page 12, not described yet](images/6074b622d8c6.webp)

Tradotto in termini testuali:

- si ha un insieme di beni in cui, in base anche alle stesse risorse disponibili, non si deve mai superare una certa quantità sui vincoli e si sa che si ottiene un certo profitto rispetto ai singoli beni (sapendo che, per dominio, queste quantità devono esistere e, come tali, devono essere intere positive).
- in generale, si cerca di massimizzare, dunque si ha una somma con un max davanti e ogni vincolo possiede un ≤ rispetto ai singoli vincoli

Altri problemi sono quelli di copertura di costo minimo (problemi di dieta/diet problems):

![Image on page 13, not described yet](images/6cf0bd71b6a5.webp)

Tradotto in termini testuali:

- si ha un insieme di risorse per cui ognuna deve coprire un certo numero di domande; ognuna di queste, a prescindere dalla quantità effettiva, non si considera un costo ulteriore (infatti, per ogni singola risorsa e quantità si ha costo unitario), tale che, per minimo, si soddisfi una quantità che soddisfa una specifica domanda. In generale, dato che sia le risorse che le domande normalmente esistono, esse sono interi positivi per dominio.
- in generale, si cerca di minimizzare, dunque si ha una somma con un min davanti e ogni vincolo possiede un ≥ rispetto ai singoli vincoli

Altro problema classico individuato da uno schema generale sono i problemi di trasporto:

![Image on page 13, not described yet](images/5147b00e7faa.webp)

Tradotto in termini testuali:

- si considerano molteplici domini, in particolare sapendo che parlando di trasporti si considerano le numerosi variabili in gioco (per esempio, stabilimenti/impianti produttivi, magazzini, ecc.), che non inficiano sulla descrizione del modello in sé
- l’obiettivo, essendo un trasporto, è normalmente una somma minimizzata (per esempio nel caso di una distanza), considerando che si vuole massimizzare la produzione (dunque, ogni vincolo sarà seguito da un ≤)

Su un esempio concreto con indici rispetto a quest’ultimo modello (cioè, dei trasporti):

![Formula, read automatically: I = 8 e J = 20](images/c1cb27e23adc.webp)

Avremmo 160 variabili decisionali (20 ∗ 8) e 28 vincoli (20 + 8).

*Domanda*: Non avrebbe più senso mettere il segno “=” e non “≤” o “≥”?

*Risposta*: In realtà no, poiché sarebbe una quantità *al limite*, dunque approssimativamente arriviamo alla quantità detta. Normalmente, questo si intende dai vincoli del testo o, comunque, dalla natura del problema. Se necessario si mette, altrimenti non serve.

*Altra domanda*: Potrà capitare una situazione in cui uno dei vincoli è rispettato con il maggiore stretto “\>”? *Risposta*: È ammissibile come soluzione, ma dipende dalla natura in problema.

Nel modello sopra (trasposto), non è ammissibile in quanto non è un problema di minimo/ottimo; in questo caso, quindi, non esiste soluzione che rispetti tale vincolo.

Vediamo un altro problema (5), *Turni in ospedale* (problema di copertura di costo minimo) \[cfr. pag. 10 “Note di Programmazione lineare”\]

![Image on page 14, not described yet](images/53d2fa2f1c2a.webp)

*Variabili decisionali*

Sapendo che i turni sono compresi per singolo giorno, impiegando una specifica quantità di infermieri, idealmente abbiamo:

- Lun (17) gli infermieri che lavorano il lunedì
- Mar (13) gli infermieri che lavorano il martedì,
- Mer (15) gli infermieri che lavorano il mercoledì,
- Gio (19) gli infermieri che lavorano il giovedì,
- Ven (14) gli infermieri che lavorano il venerdì,
- Sab (16) gli infermieri che lavorano il sabato,
- Dom (11) gli infermieri che lavorano la domenica

![Image on page 14, not described yet](images/67d783e73b5e.webp)

(Si può, volendo, commentare come si fa normalmente codice anche in esame, ad esempio come un commento alla C++, quindi // ; nel mio file, per completezza, e negli esercizi da me risolti, commento in maniera estesa le scelte operate. All’esame si metta variabile e doppio slash e basta).

```
// xi: # infermieri del turno i-esimo
```

Esempio del lunedì → x1 + x4 + x5 + x6 + x7 ≥17

Esempio del martedì → 1x1 + 1x2 + 0x3 + 0x4 + x5 + x6 + x7

Dominio → xi∈Z+

Altro esercizio (6), *Localizzazione di servizi (copertura di costo minimo)*

![Image on page 15, not described yet](images/4fb07fe9d4ce.webp)

### Esercizi di Programmazione Lineare: Modello di trasporto e vari esempi

Riprendendo l’esercizio di cui sopra:

![Image on page 15, not described yet](images/61dada5fcf4c.webp)

xi 1 se apro CUP i-esimo 0 altrimenti

Le variabili devono essere binarie. Si consideri che, a parità di costo, si utilizzano le variabili con lo stesso valore per ogni quartiere (perché non si sa se aprano effettivamente o meno), a patto che ogni singola variabile sia \<= 15.

Funzione obiettivo (*ce ne sta sempre una sola*): min x1 + x2 + ⋯x6 ∈{0,1}

![Image on page 15, not described yet](images/ec4e94ea1519.webp)

Vincoli: x1 + x2 ≥1 (quartiere 1) x1 + x2 + x6 ≥1 (quartiere 2) x3 + x4 ≥1 (quartiere 3) x3 + x4 + x5 ≥1 (quartiere 4) x4 + x5 ≥1 (quartiere 5) x2 + x5 + x6 ≥1 (quartiere 6)

Ora, esercizio *Produzione e forza lavoro (7)* → modello di mix ottimo di produzione \[cfr. pag. 14 “Note di Programmazione lineare”\]

![Image on page 16, not described yet](images/b325c7509293.webp)

Variabili decisionali:

![Formula, read automatically: x1, x2, x3 ≥0](images/51d380926398.webp)

![Image on page 16, not described yet](images/b7f9a0d25192.webp)

Funzione obiettivo:

![Formula, read automatically: max 30x1 + 20x2 + 50x3 s. t x1, x2, x3 ∈R+](images/521dc7b8949c.webp)

Vincoli: (Per i materiali)

![Formula, read automatically: 2x1 + 3x2 + 5x3 ≤4000 4x1 + 2x2 + 7x3 ≤6000](images/8a91a494e366.webp)

(Per la forza lavoro)

![Formula, read automatically: 1x1 + 1/2x2 + 1/3x3 ≤ 700](images/f688e8da5f17.webp)

(Per la domanda)

![Formula, read automatically: x1 ≥200 x2 ≥200 x3 ≥150](images/e95a6ce63ec1.webp)

![Formula, read automatically: Dominio: xi∈Z+, ∀i∈{1,2,3}](images/4f396e35ca72.webp)

Passiamo ad un altro esercizio: *Produzione e capacità eccedente* (8), *mix ottimo di produzione* \[cfr. pag. 15 “Note di Programmazione lineare”\]

![Image on page 16, not described yet](images/4e581152722f.webp)

Variabili decisionali:

```
// x(B/M/A): quantità di schiuma B/M/A (cioè, rispettivamente, densità bassa/media/alta)
//x(ij): quantità di schiuma di tipo i in stabilimento j
```

Funzione obiettivo: max 9xB+ 10xM+ 12xA (scritta qui a lato in forma estesa)

![Formula, read automatically: xB= x(B1) + x(B2) + x(B3) xM= x(M1) + x(M2) + X(M3) xA= x(A1) + x(A2) + x(A3)](images/b29ecff27176.webp)

![Image on page 17, not described yet](images/8f45e04eb8a4.webp)

(Manodopera)

![Formula, read automatically: x(B1) + x(M1) + x(A1) ≤500 x(B2) + x(M2) + x(A2) ≤600 x(B3) + x(M3) + x(A3) ≤300](images/6856c922caab.webp)

(Disponibilità magazzini)

![Formula, read automatically: 2x(B1) + 1.5x(M1) + 1x(A1) ≤900 2x(B2) + 1.5x(M2) + 1x(A2) ≤800 2x(B3) + 1.5x(M3) + 1x(A3) ≤350](images/8bbd8ff08e70.webp)

(Previsioni di vendita)

![Formula, read automatically: x(B1) + x(B2) + x(B3) ≤600 x(M1) + x(M2) + x(M3) ≤800 x(A1) + x(A2) + x(A3) ≤500](images/d27a488f55c4.webp)

![Formula, read automatically: xB≤600, xM≤800, xA≤500](images/328bb0d1ac7a.webp)

(Uniformità del carico di lavoro) → Si ragiona “in percentuale” ((n. di partenza \* n. percentuale)/100) Questo viene fatto sulla somma delle produzioni di schiuma di densità bassa, media, alta sulla base dei dati di manodopera e capacità in eccesso, dunque appunto 500, 600 e 300.

![Formula, read automatically: (x(B1) + x(M1) + x(A1))/500 = (x(B2) + x(M2) + x(A2))/600 (x(B1) + x(M1) + x(A1))/500 = ((x(B3) + x(M3) + x(A3))/300](images/1628ad411029.webp)

![Formula, read automatically: Dominio: x(ij) ≥0, x(ij) ∈R+](images/5529dc99a180.webp)

Altro esercizio, *Piani di investimento (9)* → schema multi-periodale (vedi sotto) \[cfr. pagg. 16/17 “Note di Programmazione lineare”\]

![Image on page 17, not described yet](images/5cbd4e979529.webp)

Variabili decisionali: x(ij): capitale investito nel piano i all’inizio dell’anno j, ∀i∈{A, B, C, D}  ∀j ∈{1,2,3,4,5}

In queste, non si considerano una serie di variabili, corrispondenti a piani di investimento non disponibili o investimenti che non rientrano all’inizio del sesto anno (e quindi, data la natura lineare del modello, varrebbero zero e non si considerano), nello specifico:

![Formula, read automatically: x(A5), x(B4), x(B5), x(C1), x(C3), x(C4), x(C5), x(D1), x(D2), x(D3), x(D4)](images/2932d6d1a593.webp)

Per la funzione obiettivo, si considera anche il ritorno dagli investimenti, per cui ogni anno si cerca di capire quanto è stato investito e quanto, potenzialmente, ritorna:

![Image on page 18, not described yet](images/fc5353ba1f39.webp)

Vincoli:

![Formula, read automatically: x(A1) + x(B1) ≤ 10000 // 1o anno](images/ad0fb00102f5.webp)

x(A2) + x(B2) + x(C2) ≤10000 −x(A1) −x(B1) //2o anno (con un eventuale reinvestimento del capitale del primo di A e di B e sapendo che reinvestendo su C all’inizio del secondo anno, si avrà un profitto dopo quattro) x(A3) + x(B3) ≤10000 + 0.4x(A1) −x(B1) −x(A2) −x(B2) −x(C2) //3o anno (sapendo che si ha il profitto di 0.4, due anni più tardi su A, quindi A1+0.4 e si tolgono tutti i reinvestimenti degli anni precedenti su A e su B. Inoltre, C3 è pari a 0 dato che non si ha guadagno e non conta qui, essendo modello lineare)

![Formula, read automatically: x(A4) ≤10000 + 0.7x(B1) + 0.4x(A1) + 0.4x(A2) −x(B2) −x(C2) −x(A3) −x(B3) //4o anno](images/35335b830c86.webp)

(sapendo che ci sono i profitti che arrivano da parte di A1 e A2 essendo passati due anni per entrambi e il profitto di B, dato che sono passati 3 anni, più i reinvestimenti di A, B, C)

![Formula, read automatically: x(D5) ≤10000 + 0.4x(A1) + 0.4x(A2) + 0.4x(A3) + 0.7x(B1) + 0.7x(B2) −x(C2) −x(B3) −x(A4) //5o anno](images/08cb27493f1b.webp)

(sapendo che ci sono i profitti che arrivano da parte di A1, A2 e A3 essendo passati due anni per entrambi e il profitto di B1 e B2, dato che sono passati 3 anni, più i reinvestimenti di A, B, C)

Dominio:

![Image on page 18, not described yet](images/c2e4566f2f3b.webp)

Il modello di questo tipo viene definito *schema multi-periodale*, considerando un tipo di vincoli che viene ripetuto in diversi periodi di tempo, considerando inoltre guadagni e reinvestimenti.

Esempio ulteriore, *Produzione su più linee (10)* \[cfr. pag. 19 “Note di Programmazione lineare”\]

![Image on page 18, not described yet](images/fe443512215c.webp)

Variabili decisionali: pi = quantità componenti i∈{1, 2, 3} prodotta

L’idea è che la quantità di mangime completata sia condizionata dalla componente disponibile nella minore quantità in quanto se volessimo massimizzare la produzione, si dovrebbe modulare la quantità massima di lavoro rispetto alle quantità minime impiegate.

![Formula, read automatically: max 3 ∗min {p1, p2, p3}](images/94638a861fe5.webp)

Non sarebbe lineare, per ora

Ora, ci accorgiamo che la quantità di componente j dipende dalla linea di lavorazione i, e dunque la variabile decisionale diventa come segue: xij = numero di ore di lavorazione di ciascun componente j rispetto alla linea i con un dominio attuale di ∀i ∈{1,2,3,4}, ∀j ∈{1,2,3}

Vincoli:

Capacità oraria delle linee:

![Image on page 19, not described yet](images/2746e69bdc5e.webp)

(ragiona in verticale rispetto alla colonna delle capacità e per ognuno dei tre componenti)

Disponibilità delle componenti: (ragiona in verticale rispetto alla colonna della produttività delle componenti)

![Formula, read automatically: p1 ≤10x(11) + 15x(21) + 20x(31) + 10x(41) p2 ≤15x(21) + 10x(22) + 5x(23) + 15x(42) p3 ≤5x(13) + 5x(23) + 10x(33) + 20x(43)](images/31b2f97af4c2.webp)

Dominio:

![Formula, read automatically: x(ij) ∈R+ pj∈R+, ∀i∈1,2,3,4, ∀j∈1,2,3, y∈R](images/46ad6a7a6d37.webp)

Vista come sopra, la funzione obiettivo non è lineare, tuttavia lo diventa aggiungendo al posto del pezzo evidenziato dal riquadro una variabile y

![Formula, read automatically: max min {p1, p2, p3}](images/c80ebdb45b49.webp)

Posso anche chiamarla y

Vanno però aggiunti dei vincoli, dipendenti dalla stessa variabile: y≤p1, y≤p2, y≤p3 (trasformata, con una variabile in più e tre vincoli in più, in modello lineare) Nello specifico, i vincoli diventerebbero come segue:

![Image on page 19, not described yet](images/6e976ca6897b.webp)

Tale che la funzione obiettivo diventi max y

### Conclusione Programmazione Lineare –Esercizi, F.o. in forma min-max,  19 max-min e min-abs, Modelli con vincoli di tipo logico, Vincoli di Big-M

Nella formulazione di problemi sotto forma di modelli di programmazione lineare, potremmo incontrare problemi in cui, come obiettivo, si vuole minimizzare il massimo tra un insieme di valori (min-max) (o viceversa). Nell’esempio di ieri, la funzione obiettivo è nella forma (considerando un insieme di valori e1, … en è nella forma min max).

Abbiamo diversi casi, in cui però non abbiamo espressioni lineari:

![Image on page 20, not described yet](images/3caff376e0f1.webp)

Per linearizzare il sistema, aggiungiamo una variabile e dei vincoli, linearizzando problemi del tipo:

![Formula, read automatically: - min max e1, … en - max min e1, … en](images/7d40610a6b4c.webp)

Similmente, esiste una classe il cui obiettivo è minimizzare il valore di una certa quantità e, avendo che la funzione obiettivo sarà della forma min \|e\|, si può vedere come min max {e, −e}, per ricondursi al caso min-max.

Abbiamo un altro esercizio, *Schedulazione just-in-time*, (11), *problema di costo minimo* \[cfr. pagg. 20/21 “Note di Programmazione lineare”\]

![Image on page 20, not described yet](images/cd778815e6a0.webp)

Variabili decisionali: ij: ora di inizio del job j ∈1,2,3,4,5 yj: minuti di anticipo/ritardo del job j, ∀j ∈{1,2,3,4,5}

Funzione obiettivo:

*Primo tentativo* min 750 \|i1 + 5 −10: 32\| + \|i2 + 7 −10: 38\| … ) → non è lineare (val. assoluto e non permette di capire bene il tipo delle variabili (numeri, date, n. reali))

L’ora non è facilmente trattabile con operatori di somma e prodotto e trasformiamo le variabili in minuti, stabilendo il minuto dopo le 10 per cui un batch sia preso in carico dalla macchina. La funzione è del tipo *min-abs*, in quanto per ogni job deve essere associata una durata, una consegna e un’eventuale penalità. *Versione corretta*

![Formula, read automatically: min 750(y1 + y2 + y3 + y4 + y5)](images/d42a3e7c5dca.webp)

![Image on page 21, not described yet](images/489a43a91fb1.webp)

Una generica variabile assumerà, idealmente, come vincolo:

![Formula, read automatically: y1 ≥i1 + 5 −32 y1 ≥32 −(i1 + 5) y2 ≥⋯.](images/7a2742522d9b.webp)

Come visto sopra, i vincoli assumono una penalità del tipo yj= \|ij+ pj−dj\| e si vede la stessa cosa da un punto di vista di durata yj= \|dj−(ij+ pj)\|, considerando che ij è il minuto di inizio del job j, pj la sua durata e dj il minuto di consegna desiderato (quindi, linearizzazione dei valori assoluti considerando durata e penalità).

Una piccola nota: per il fatto che la funzione obiettivo è di tipo *min-abs*, i vincoli vengono linearizzati come *+vincolo* e *-vincolo*, come si vede sopra (quindi, proprio i casi del valore assoluto).

![Formula, read automatically: Dominio: ij∈Z+, yj∈R+](images/4c55536fda53.webp)

Si parla anche della sovrapposizione tra i singoli job, quindi si considera la durata del batch precedente sommata al minuto dopo le 10 di inizio del batch j (non essendoci una i6 non si considera i6 ≥i5 + 10).

![Image on page 21, not described yet](images/ab86f0e4a778.webp)

Altro esercizio, *Localizzazione con costi fissi (con vincoli aggiuntivi)* (13), *problema di mix ottimo di* *produzione*

![Image on page 21, not described yet](images/962d8b31cb95.webp)

Idealmente, pensiamo ad una variabile

![Image on page 22, not described yet](images/db3be002f91f.webp)

binaria, legata all’apertura di un ipermercato nella localizzazione i,  ∀i ∈I : 1 se decido di aprire in i∈I

![Formula, read automatically: yi =](images/0605c0350ba9.webp)

0 altrimenti xi: dimensione in centinaia di mq dell’ipermercato localizzato in i,  ∀i ∈I

Funzione obiettivo:

![Formula, read automatically: max∑ Ri i∈I xiyi s. t.](images/67bc160e4a18.webp)

Ovviamente, tutto ciò che spendo deve essere ≤ W, cioè del budget.

![Formula, read automatically: ∑ Ci](images/9790613c2891.webp)

i∈I xiyi+ Fiyi≤W (Ci è il costo per ogni 100 mq, Fi è costo fisso del terreno, Ri è il ricavo) Con yi= 1 allora si paga il

![Formula, read automatically: xi∈R+, yi∈{0,1}, ∀i∈I 1 se yi\> 0](images/e7a9a00b80d6.webp)

costo fisso ed è possibile = guadagnare Ri in funzione 0 altrimenti obiettivo a seconda del valore di xi.

Con yi= 0 non si paga il costo

Essa sarebbe la funzione fisso, non si guadagna Ri in indicatrice (step) ma, essendo funzione obiettivo o si paga il non lineare (dato che usa xiyi costo variabile per la come termine, che sarebbe localizzazione i.

quadratico, non posso usarla).

![Image on page 22, not described yet](images/bb5c75adaeee.webp)

Per linearizzare il modello precedente, è necessario introdurre un vincolo esplicito che forzi xi= 0 qualora yi= 0 rendendo effettiva nel modello la descrizione data per le variabili yi. Questo sarà introdotto dopo. 22 Per ora, ragioniamo con un termine solo:

![Formula, read automatically: max∑ Ri i∈I xi s. t. ∑ Ci i∈I xi+ Fixi≤W xi∈R+ yi∈{0,1}](images/b8edae2fb94e.webp)

Ipotizzando una possibile soluzione, in cui aprono y1 e y2 (possono aprire entrambe una delle due non apre affatto). L’ottimizzatore, così come è stata scritto, non avrà nessun motivo per percorrere l’apertura ad 1. Non si sa infatti se yi debba essere \> 0 e contemporaneamente ci possa essere xi= 1, poste le altre variabili del problema.

![Formula, read automatically: y2 = 1 x2 = 70 y2 = 0 x2 = 70.001](images/7a50c0948b3b.webp)

Idealmente (a commento)

![Formula, read automatically: //y1 ≃xi (se xi\> 0, yi= 1)](images/d4e6aef444e2.webp)

Non si scriva una cosa del genere (simil linguaggio di programmazione, non è lineare)

![Formula, read automatically: → if xi \> 0 then y1 = 1](images/1a245c5f5bd3.webp)

La formulazione operata fino ad ora non è lineare. Riscriviamo dunque il modello linearmente:

![Formula, read automatically: max∑ Ri i∈I xi s. t. ∑ Ci i∈I xi+ Fixi≤W (budget)](images/b9f7ad843f95.webp)

Idealmente dovremmo scrivere: xi≤0 ⟺yi= 0

Invece, prendiamo yi (che vale 1) e lo moltiplichiamo per una costante M sufficientemente grande (non si metta M tra le variabili): xi≤M∗yi ⇒ M è sufficientemente grande (ed yi non deve mai superare la dimensione tale da rendere il vincolo irrilevante)

Quindi, il vincolo aggiunto è lineare anch’esso:

![Formula, read automatically: xi≤Myi ∀i∈I](images/58c563d1a314.webp)

![Image on page 23, not described yet](images/24233abce449.webp)

Tale vincolo è noto con il nome di *Big-M* (big-M constraint). Questo serve a sancire nel modello la relazione logica che esiste tra xi ed yi, rendendo effettiva (“attivando”) la variabile binaria yi.

Il completamento dei vincoli è come appare a lato:

Idealmente, esprimendo l’apertura in due posti diversi come tabella di verità, sarebbe come inserire la funzione NAND (questa formulazione, tabella sotto alla mano, viene risolta con il Big-M constraint):

| Y A | Y B | Output | Column 4 |
| --- | --- | --- | --- |
| 0 | 0 | 1 | Esprimo un vincolo logico attraverso l’espressione |
| 0 | 1 | 1 | lineare (usando variabili intere vincolate ad |
| 1 | 0 | 1 | assumere valori tra 0 ed 1, estremi compresi): |
| 1 | 1 | 0 | y + y ≤ 1 A B |

Dominio:

![Formula, read automatically: xi∈R+ yi∈{0,1}](images/45138af31c54.webp)

Nella dispensa, esiste una variante dello stesso problema che però introduce vincoli aggiuntivi:

![Image on page 24, not described yet](images/579e33fe9b34.webp)

![Image on page 24, not described yet](images/0ff59e2ad589.webp)

![Image on page 24, not described yet](images/d09f5e20186f.webp)

Se scrivessimo modelli non lineari, saremmo costretti ad utilizzare metodi di programmazione *non* lineare.

Infatti, si deve considerare che le variabili decisionali possono essere soggette a vincoli di tipo logico, più o meno espliciti (che sono in correlazione tra di loro *a patto che si verifichino determinate condizioni che* *influenzano la decisione che devo prendere*).

Queste variabili hanno due valori possibili come dominio, quindi 0 oppure 1 (variabili binarie); queste sono combinate in modo lineare, secondo espressioni di relazione logica riportate in tabella, che mostra esempi corretti/esempi sbagliati.

![Image on page 24, not described yet](images/c338051cf563.webp)

*Attivare* le variabili: relazionare le variabili facendo in modo di linearizzare il modello facendole valere solo 0 od 1 (f. di attivazione) Si usano quindi le variabili attivate ed utilizzo i vincoli

![Formula, read automatically: ∈\[0,1\]](images/5e2ecc974c60.webp)

Altro esercizio, *Portfolio Optimization (14), problema di mix ottimo di produzione*

![Image on page 25, not described yet](images/c6749fbc4869.webp)

Variabili decisionali: xi: € investiti in i∈{A, … E}

Funzione obiettivo:

![Formula, read automatically: max (0.45xA+ 0.54 ∗0.7xB+ 0.7 ∗0.51xC+ 0.7 ∗0.44xD+ 0.61xE) ∗0.1](images/93902ea01ebd.webp)

(sapendo che moltiplichiamo per 0.7 i fondi pubblici e dello stato dato che, per questi, ci sono le tasse del 30%, e grazie alla moltiplicazione per 0.7 stiamo togliendo in percentuale il 30%. Moltiplichiamo infine tutto per 0.1 perché esprimiamo tutto come percentuale)

![Formula, read automatically: s. t.](images/02f22194c191.webp)

xA+ xB+ xC+ xD+ xE≤100000 (non supero il budget per l’investimento) xB+ xC+ xD≥0.4 ∗100000 (si riserva il 40% del capitale per fondi pubblici e dello stato)

![Formula, read automatically: xA∗9 + xB∗15 + xC∗4 + xD∗3 + xE∗2 xA+ xB+ xC+ xD+ xE ≤ 5](images/949adce8c8f8.webp)

(euro per anni + euro per anni)… / n. anni (durata media)

Scritta in questo modo, l’espressione sarebbe non lineare; scriviamo quindi la durata media come segue nella pagina dopo. 9xA+ 15xB+ 4xC+ 3xD+ 2xE≤5(xA+ xB+ xC+ xD+ xE) (durata media)

![Image on page 25, not described yet](images/ca1c1dd4397d.webp)

(qui nel Moody’s si vede a che rating corrisponde ciascun fondo e si moltiplica il fondo per la scala) Introduciamo variabili binarie (dette anche logiche), fatto perché, se si investe in C, non si investe in D:

![Formula, read automatically: // xC xD x ∈R+ //yi= 1 se x1 \> 0](images/e00208388c3a.webp)

//y1 = 0 altrimenti yC+ yD≤1 (dal testo si preclude infatti la possibilità che, investendo in C, allora si possa investire in D) Ora, attiviamo y:

![Formula, read automatically: xC≤MyC xD≤MyD](images/8c30258f063b.webp)

Ora consideriamo “è possibile investire in E solo se si sono investiti almeno 10000 euro in A”.

Se decidessi di investire in E, oppure in altre variabili, vengono aggiunti i relativi vincoli

```
//y = 1 se investissi in E
```

//y = 0 altrimenti

![Formula, read automatically: xA≥10000 yE ifyE= 1](images/9ef990b7ccc1.webp)

![Formula, read automatically: //yE≃xE xE≤MyE](images/9e8fa57306c0.webp)

Domini:

![Formula, read automatically: xi∈R+ yi∈{0,1}](images/560743ef4723.webp)

A conclusione di questo, diciamo che l’introduzione delle variabili logiche è necessariamente accompagnata ad una loro attivazione, anch’essa lineare. Infatti, la definizione di per sé non fa parte del modello. I vincoli di attivazione devono essere validi ed ammissibili (concretamente, significa che, se una variabile vale 1, un’altra varrà 0 e cose di questo tipo).

### Laboratorio 1 - Utilizzo di solver per programmazione matematica

Come detto, un modello *dichiara* le caratteristiche della soluzione ottima in linguaggio matematico. Composto da insiemi, parametri, variabili decisionali e vincoli, con l’obiettivo di massimizzare o minimizzare una funzione obiettivo.

Le seguenti componenti sono usati:

- Un *solver* (o *risolutore*) è un software che riceve in input una descrizione di un problema di ottimizzazione e produce in output la soluzione ottima del modello e informazioni ad essa collegate.
- Un *modellatore* fornisce un’interfaccia verso un risolutore (cioè, un algoritmo). Hanno alcuni obiettivi:
- Disporre di un linguaggio semplice:
- ad alto livello;

```
▪  simile a quello di modellazione (linguaggio matematico);
▪  formalmente strutturato;
```

- possibilità di commenti.
- Consentire la separazione tra implementazione del modello e implementazione delle tecniche di soluzione
- Dialogare con diversi solver (strutture di I/O standard).
- Mantenere la separazione tra modello e dati del problema: per cambiare l’istanza basta cambiare i dati, non il modello.
- Linguaggio per script.

Ci sono varie configurazioni:

| Modellatori | Solver |
| --- | --- |
| Foglio elettronico | Risolutore per fogli elettronici |
| AMPL | Cplex, Gurobi, Minos |

Descrivono il modello sotto utilizzando le formule di un foglio elettronico. Alcune caratteristiche:

- Facilità di utilizzo (diffusione, interfaccia «familiare»)
- Integrazione con tool di presentazione
- Rigidità di utilizzo (no separazione modello/dati)
- Motori di ottimizzazione poco efficienti

Alcuni strumenti semplici:

- Risolutore (solver) integrato in Microsoft Excel
- http://www.solver.com/excel-solver-help
- Solver di LibreOffice
- https://help.libreoffice.org/latest/it/text/scalc/01/solver.html?DbPAR=CALC

Ora:

- Si apre Excel, schiacciando su File, Opzioni, Impostazioni Avanzate, Componenti Aggiuntivi e su Gestisci si clicca su “Vai” selezionano “Componenti aggiuntivi di Excel” e compare “Componente Aggiuntivo Risolutore”
- Si apre la scheda “Dati” e appare ora l’opzione “Risolutore”
- Nella scheda “Parametri Risolutore” si inseriscono le celle utili, nel tab “Soggette ai vincoli” si inseriscono con aggiungi uno per uno i vincoli e poi su “Selezionare un metodo di risoluzione” si sceglie “Simplex LP”

Riprendiamo il primo esempio visto a lezione (con annessa riproduzione in Excel):

![Image on page 27, not described yet](images/339ee055f598.webp)

![Image on page 27, not described yet](images/f0bf2ee4eb8f.webp)

![Image on page 27, not described yet](images/a2f459f95c51.webp)

Ora, proviamo a spiegare un minimo come impostare dei modelli su Excel.

- Magliette e Borse (Young Money Makers) (testo e risultato)

![Image on page 28, not described yet](images/dff676de95d3.webp)

![Image on page 28, not described yet](images/d9bb28f9e8dd.webp)

In pratica:

- I vincoli del problema dicono di non dover superare 22 etichette, 10 magliette di cotone, 15 borse di tela, 32 riquadri disegnati e 15 profili.
- Per ognuno sono noti dei valori (es. etichette da apporre 1 su ogni maglietta e 2 su ogni borsa, oppure i riquadri, da apporre 6 su ogni maglietta e 3 su ogni borsa, ecc.)

Ognuno di questi valori per vincolo (celle di sx) viene impostato per vincolo come minore/uguale del risultato a destra (es. celle che contengono 1 e 2 \<= 22, celle che contengono 6 e 3 \<= 32, ecc.), tutto secondo il modello.

Quindi, aprendo la scheda “Dati” e cliccando su “Risolutore”, ciò viene impostato su “Aggiungi”, dove si seleziona con il simbolo apposito le celle come da me indicato e si seleziona “\<=” sui vincoli.

Ora, sempre su Risolutore, viene impostata la funzione obiettivo (questo, nella cella che nell’immagine si vede sotto a *max*, quindi nella scheda “Parametri Risolutore” e cliccando sul simbolo ⇑ si selezioni quella cella; similmente, si imposti con lo stesso pulsante su “Modificando le celle variabili”, tale da considerare le celle sotto i parametri della funzione obiettivo (per il problema in oggetto, 24 e 16).

Fatto ciò, deve essere impostata la colonna in grigio; in pratica, si veda il ragionamento ad esempio sulla prima cella:

Vengono selezionate le celle variabili

![Image on page 28, not described yet](images/00713c6ca0f7.webp)

impostate poco fa e i singoli parametri per ogni vincolo, eseguendo la somma tra il prodotto della variabile della funzione obiettivo e quella del problema in oggetto.

Ciò viene fatta identicamente per ogni cella (trascinando col pulsante in basso a dx della cella in cui si ha scritto questa cosa fino all’ultima, quindi quella che di lato possiede 0 ed 1).

Ultima cosa da aggiungere (come Vincolo sulla scheda “Parametri Risolutore”); le variabili (celle con 2 e 6, che sono parametri che essendo variabili posso modificarmi a mano), devono essere intere.

Letteralmente, si vada su “Parametri Risolutore” e, premendo Aggiungi, si selezioni nella finestra che appare “int” al posto di \<= questa volta, e si è a posto.

Fatti tutti questi passaggi, è possibile premere senza problemi “Risolvi”, risultando tutto esattamente come mostrato sopra.

Le slide di questa lezione fanno riferimento anche a due modelli di cui si presenta testo e soluzione (volendo, da fare secondo quanto presente dal testo e adattato in modo simile a quanto ben spiegato da me; consiglio quello della Dieta piuttosto che quello del Trasporto, presenti comunque entrambi su Mega):

- Problema della dieta

![Image on page 29, not described yet](images/22a1230e093b.webp)

![Image on page 29, not described yet](images/f5a6b4c4a9dc.webp)

- Problema del trasporto di frigoriferi

![Image on page 29, not described yet](images/bb4746203151.webp)

![Image on page 29, not described yet](images/e7e1cfea35f3.webp)

### Programmazione Lineare e Metodo del Simplesso: Vertici (e vertice  29 ottimo), poliedri, forma standard

Un *modello di programmazione matematica* è un oggetto che rappresenta un problema di ottimizzazione, in cui abbiamo una funzione obiettivo f che può essere minimizzata/massimizzata con variabili reali rappresentanti un certo insieme di vincoli definiti come funzioni. In generale:

- si considerano variabili intere (discrete) → programmazione lineare
- si considerano variabili continue → metodo del simplesso

In termini matematici:

![Image on page 30, not described yet](images/247f6ac84134.webp)

![Image on page 30, not described yet](images/dd5b630035c4.webp)

Un problema di Programmazione Lineare (PL) è un problema di ottimizzazione in cui la funzione obiettivo

```
f e tutti i vincoli gi sono funzioni lineari delle variabili xj (in questa fase consideriamo solo variabili reali;
```

quanto diremo non vale in caso di variabili intere/binarie):

![Image on page 30, not described yet](images/3e066b62041a.webp)

La soluzione di un problema PL è data da:

- una *soluzione ammissibile*: x∈Rn che soddisfa tutti i vincoli
- una *regione ammissibile*: insieme delle x ammissibili
- *soluzione ottima* x∗ \[min\]:cTx∗≤cTx, ∀x∈Rn, x ammissibile.

Risolvere un problema PL significa riconoscere uno dei seguenti tre casi (non sempre avremo una soluzione ammissibile):

- è *inammissibile* (l’insieme ammissibile è vuoto)
- è *illimitato* (ammette ogni possibile soluzione che fa aumentare/minimizzare la f. obiettivo, quindi insieme delle x ammissibili)
- *ammette soluzione ottima* (con valore finito all’interno della regione ammissibile che ottimizza la funzione obiettivo; al massimo può esistere, in alcuni casi strani, un sup tale da poter approssimare la soluzione “alla meglio”)

La regione ammissibile, a livello geometrico, è un *poliedro* (intersezione di un numero *finito* di semispazi \[ciascuna delle due parti in cui uno spazio resta diviso da un piano in esso contenuto\] chiusi ed iperpiani \[sottospazio lineare di dimensioni n−1 rispetto allo spazio che lo contiene\] in Rn, i quali sono regioni *convesse* (tutto ciò che non “ha buchi”).

![Image on page 31, not described yet](images/c0b7d8001dae.webp)

![Image on page 31, not described yet](images/6cd64895682f.webp)

*Figura 1: Differenza concavo/convesso visivamente*

![Image on page 31, not described yet](images/2e9ae385b505.webp)

*Vertici di un poliedro: definizione*

- z∈Rn è *combinazione convessa* di due punti x, y ∈Rn, se ∃ λ ∈\[0,1\]: z= λx+ (1 −λ)y (z è esprimibile come *somma pesata* di questi due punti, sapendo che i pesi non sono compresi tra 0 ed 1 ma la loro somma fa 1)
- z∈Rn è *combinazione convessa* *stretta* di due punti x, y ∈Rn, se ∃λ∈(0,1): z= λx+ (1 −λ)y - v ∈P è *vertice del poliedro* P se *non* può essere espresso come *combinazione convessa stretta* di due punti distinti dello stesso poliedro ∄x, y∈P, λ ∈(0,1): x≠y, v= λx+ (1 −λ)y

Nello specifico:

- una *combinazione convessa* è il punto z∈Rn che per un insieme di punti x1, x2, … xk∈Rn, si sa che esistono k valori scalari non negativi λ1, λ2, … λk tale che la somma di tutti i λi= 1.

*Rappresentazione dei poliedri*

![Image on page 31, not described yet](images/1bd31cf4310a.webp)

z∈Rn è *combinazione convessa* di x1, x2, … xk se

![Formula, read automatically: ∃ λ1, λ2, … λk≥0: ∑ λi k i=1 = 1 e z= ∑ λi k i=1 xi](images/f23eb70dd966.webp)

(ciò significa che esprimo una regione poliedro *vicina* ai punti di partenza, rappresentando tutti i punti nel quadrilatero presente

Il *teorema di rappresentazione dei poliedri* *Minkowski-Weyl* enuncia che un poliedro è dato da una combinazione convessa limitata dei suoi vertici e, a sua volta, un poliedro (conoscendo i vertici) è insieme convesso.

![Image on page 31, not described yet](images/20028e54f23e.webp)

“Se esiste una soluzione ottima, esiste almeno un vertice ottimo”; intuitivamente, conoscendo i vertici, cerco la soluzione nella regione ammissibile guardando solo quelli.

*Teorema: esistenza di un vertice ottimo* (versione “min”) (in altri termini, come trovare la soluzione ottima “senza fare disegni”, visto che non sempre le dimensioni dei piani di applicazione lo permettono)

Problema PL min{cTx: x∈P},  P non vuoto e limitato:

- PL ammette soluzione ottima
- esiste almeno un vertice ottimo

*Dimostrazione (discorsiva):*

Considero un insieme di vertici e calcolo l’insieme cTv1, cTv2, … fino a trovare la soluzione ottima (vertice migliore), vista come v∗= argminv∗∈VcTvk (*argmin* è *l'argomento* del minimo, quindi in generale è l'insieme dei valori in cui la funzione raggiunge il minimo; a noi interessa il vertice ottimo).

Spiegata a parole: considerata una somma di vertici vicini allo spazio di definizione, sapendo che lo spazio è convesso, per ogni vertice del poliedro, il vertice v∗ è minimo del problema (ed è ottimo).

![Image on page 32, not described yet](images/b84c6438d868.webp)

Possiamo limitare la ricerca dell’ottimo ai “soli” vertici.

Vediamo un esempio molto easy di PL (con f. obiettivo e vincoli a lato)

![Image on page 32, not described yet](images/af07ad338aec.webp)

![Image on page 32, not described yet](images/11c4d20ba66b.webp)

*Esempio: vertici come intersezione*

![Image on page 32, not described yet](images/a5fb928be82e.webp)

![Image on page 32, not described yet](images/49e89108eb57.webp)

![Formula, read automatically: B= e1 ∩e2 (2,9/2) 71 C= e1 ∩e3 (4,3) 82 E= e3 ∩(x2 = 0) (6,0) 78](images/411d69a93bd8.webp)

C ottimo (dato dall’intersezione di due rette, ricavabile dall’intersezione di iperpiani)

La ricerca dell’ottimo può avvenire sui soli vertici e ciascun vertice è ottenibile dall’intersezione di due delle rette che definiscono i semipiani corrispondenti ai vincoli (sulle disponibilità di esistenze o di non negatività delle variabili).

Ad esempio, il vertice B= (2,9/2) è ottenuto dall’intersezione della retta x1 + 4x2 = 20 con la retta 3x1 + 4x2 = 24; il vertice E= (6,0) è ottenuto dall’intersezione delle rette x2 = 0 e 3x1 + 2x2 = 18 etc. Calcolando il valore della funzione obiettivo in ciascun vertice e scegliendo il valore massimo, si ottiene l’ottimo in corrispondenza del vertice C: x1 = 4, x2 = 3 con valore della funzione obiettivo pari a 82 (profitto massimo pari a 82). Ovviamente, la rappresentazione grafica dei vertici non è sempre possibile e, per poter procedere alla ricerca dell’ottimo sui vertici, è necessario poterli determinare per via algebrica.

*Caratterizzazione algebrica dei vertici*

Rappresentiamo in modo equivalente le soluzioni che ci interessano come *equazioni* (tralasciando per il momento i vincoli di non negatività delle variabili)

![Image on page 33, not described yet](images/54ac8a844259.webp)

dove s1, s2, s3 sono variabili ausiliarie che indicano la possibilità di soddisfare i rispettivi vincoli originari all’uguaglianza (se assumono valore 0) o in modo stretto (se assumono valori \> 0).

Si può risolvere il sistema fissando il valore a 0 in maniera opportuna (entro la regione ammissibile per non violare i vincoli), ottenendo sulla base di 3 equazioni e 5 incognite, +∞5−2=3 soluzioni.

Si immagina la risoluzione di questi sistemi con il *metodo di Gauss-Jordan* per la soluzione di sistemi Ax= b: eseguire delle operazioni elementari sulla matrice aumentata \[A\|b\] in modo da ottenere in A una sottomatrice identità di dimensioni pari a ρ(A) = ρ(A\|b) (“rho” → ρ, cioè il *raggio spettrale*, estremo superiore della norma che viene usato per capire se un metodo iterativo è convergente verso la soluzione di un problema) (Una matrice aumentata è una matrice ottenuta aggiungendo le colonne di due matrici date, di solito allo scopo di eseguire le stesse operazioni elementari di riga su ciascuna delle matrici date).

*L'eliminazione di Gauss-Jordan* è un algoritmo che può essere utilizzato per risolvere sistemi di equazioni lineari e per trovare l'inversa di qualsiasi matrice invertibile. Si basa su tre operazioni elementari:

- scambiare le posizioni di due righe (riga i con la riga j)
- moltiplicare la riga i per uno scalare non nullo.
- sostituire alla riga i, la riga i più α volte la riga j (a∈R)

Le operazioni elementari sulla matrice aumentata \[A\|b\] non alterano l’insieme delle soluzioni ammissibili del sistema Ax= b. Nel sistema, intendendo come soluzioni le si, si hanno:

![Formula, read automatically: s1 = 24 −3x1 −4x2 s2 = 20 −x1 −4x2 s3 = 18](images/7a9fd1b5977e.webp)

Si basa sul *teorema di Rouché-Capelli,* dunque:

Ax= b ammette soluzioni ⟺ρ(A) = ρ(A\|b) = r(∞(n−r) soluzioni) (perché cerchiamo di diagonalizzare la matrice rispetto al rango r ed (n−r) sono i gradi di libertà, fissando in arbitrario il valore di (n−r) variabili).

Nel sistema di prima:

Si ottiene quindi (fissando s1, s2 = 0)

![Image on page 33, not described yet](images/e35f7056e0d3.webp)

![Image on page 33, not described yet](images/1be53fd35e90.webp)

Rango: r= 3

Numero di incognite: n= 5

Soluzioni: ∞(n−2)

Gradi di libertà: 2 → (numero di variabili indipendenti, *from my understanding*)

Prendo il sistema e cerco le soluzioni mettendo a zero due variabili “a caso”, per esempio s2 ed s3. Prima faccio il conto, poi vado sul piano. Si ottiene quindi:

![Image on page 34, not described yet](images/3d7906cf3f4c.webp)

![Formula, read automatically: s1 = s2 = 0 (2,9/2,0,0,3) B x1 = s2 = 0 (0,5,4,0,8) A … s2 = s3 = 0 (3.2,4.2, −2.4,0,0)](images/093a87b6e1f2.webp)

non ammissibile!

Mettendo a zero, le disuguaglianze diventano uguaglianze, tale da ricavarsi l’intersezione. Essendo un sistema quadrato, metterò esattamente due variabili a zero, ottenendo un punto di intersezione.

In questo modo, voglio l’intersezione tra la retta 2 e la retta 3. Il vincolo viene violato con −2.4 in quanto s1 andrebbe scelto negativo. Soluzioni: x1 = 2, x2 = 9/2, s1 = 0, s2 = 0, s3 = 3

La soluzione corrisponde al vertice B. In effetti, porre s1 = s2 = 0 significa, da un punto di vista geometrico, saturare i vincoli (e1) ed (e2): la soluzione si troverà quindi all’intersezione delle corrispondenti rette. Un’altra soluzione può essere ottenuta fissando a 0 le variabili x1 e s2, che porta alla soluzione x1 = 0, x2 = 5, s1 = 4, s2 = 0, s3 = 8, corrispondente al vertice A.

Si noti che le variabili da porre a 0 devono essere opportunamente scelte. Ad esempio, ponendo x1 = s1 = 0, si ottiene la soluzione x1 = 0, x2 = 6, s1 = 0, s2 = −4, s3 = 6 che non corrisponde ad un vertice del poliedro: la soluzione ottenuta non è infatti ammissibile, dato che s2 \< 0 indica che il vincolo (e2) è violato.

Dato un problema PL qualsiasi, esso può essere messo nella seguente forma, detta forma standard:

![Image on page 34, not described yet](images/0d72906a09c9.webp)

- vincoli sono delle equazioni (+/− variabili slack/surplus, cioè rispettivamente variabili aggiunte/sottratte ad una disuguaglianza per trasformarla in uguaglianza)
- variabili ≥ 0 (sostituzione di variabili)
- funzione obiettivo di minimo senza costi additivi e moltiplicativi (X −1)

![Formula, read automatically: - bi≥0 (X −1)](images/41cce981a311.webp)

Tutto questo sapendo che:

- la funzione obiettivo è di minimo e senza costanti additive o moltiplicative (si moltiplicano per −1 le funzioni di massimizzazione; le costanti additive e moltiplicative positive possono essere trascurate, le costanti moltiplicative negative possono essere eliminate cambiando il verso di

```
ottimizzazione);
```

- tutte le variabili sono positive o nulle (si effettuano sostituzioni di variabili per le variabili libere o

```
negative);
```

- tutti i vincoli sono delle equazioni (si aggiunge una variabile positiva di slack per i vincoli di ≤ e si

```
sottrae una variabile positiva di surplus per i vincoli di ≥);
```

- i termini noti bi sono tutti positivi o nulli (si moltiplicano per −1 i vincoli con termine noto \< 0).

### Programmazione Lineare e Metodo del Simplesso

![Image on page 35, not described yet](images/fc2dd4cc7886.webp)

Definiamo la funzione obiettivo zmin:

![Formula, read automatically: zmin= +3x1 −5x2 + 7x3 s. t. −4x1 + 7x2 + 6x3 ≤5 (sto sommando −2x1 e −2x1) ⇒−4x1 + 7x2 + 6x3 + s1 = 5](images/241546eb518c.webp)

(Noi vogliamo l’uguaglianza; usiamo una variabile di slack \[riempimento\] per renderla tale. Ciò viene fatto per entrambe le equazioni in cui vengono inserite s1, s2)

![Formula, read automatically: −3x1 + x3 ≥1 ⇒ −3x1 + x3 −s2 = 1 (13 −12 fa −1 e introduco s2) x1 + x2 ≤−2 ⇒x1 + x2 + s3 = −2 x1 ≤0, x2 ≥0, x3 libera, s1, s2, s3 ≥0](images/58f982e43342.webp)

Abbiamo x1 negativa; introduciamo delle variabili cappello tale da non avere le variabili negative. Ciò viene fatto per la variabile x1 che è negativa ma anche per x3 che è variabile libera.

![Formula, read automatically: x1̂ = −x1 x1̂ ≥0 x3 = x3 ′′ x3 ′′ ≥0 ′ −x3 ′ ≥0 x3](images/d5125367a9a5.webp)

A questo punto, operiamo per sostituzione (partendo direttamente da zmin, quindi non si consideri 5 o 34):

![Image on page 35, not described yet](images/a192e2b4c1e4.webp)

Per non avere termini noti negativi, allora introduciamo delle variabili positive per raggiungere quello che vogliamo, scrivendolo in forma standard (attenzione ad andare con calma nei passaggi)

Similmente (da s. t. in poi), sostituiamo le variabili cappello a −4x1 + 7x2 + 6x3 ≤5 , −3x1 + x3 −s2 = 1 e x1 + x2 + s3 = −2 (in quest’ultima, moltiplichiamo tutto per −1 tale da non avere termini noti negativi, diventando come si vede), definendo infine i domini.

Per alcuni richiami teorici \[Richiami di algebra lineare → cfr. pag. 12/46 “Note su Programmazione Lineare e Metodo del Simplesso\] Come detto, partiamo da *soluzioni di base per sistemi di equazioni lineari* (in cui si mettono a zero alcune variabili \[fuori base\], scegliendo analogamente le variabili da *non* mettere a zero \[in base\]; assumiamo inoltre che avremo un sistema *sottodeterminato* \[più colonne n che righe m\] e che la matrice abbia rango massimo).

- Assunzioni: sistema Ax= b, A∈R(m x n), ρ(A) = m,  m\< n
- *base* di A: sottomatrice quadrata di rango massimo, B∈R(m x n) ottenuta scegliendo m colonne linearmente indipendenti della matrice A.
- Dato un sistema Ax = b si scelga una base B della matrice A. Le colonne della matrice A e le variabili del vettore x possono essere riordinati opportunamente in modo da poter scrivere:

![Image on page 36, not described yet](images/fad6b2772c16.webp)

Di conseguenza, il sistema Ax = b si può scrivere in forma a blocchi:

![Image on page 36, not described yet](images/1be33c81d851.webp)

Osservando che la matrice di base B è invertibile (ha rango massimo) possiamo premoltiplicare per B−1 ottenendo:

![Image on page 36, not described yet](images/6051aee8b9ce.webp)

Scegliendo una matrice di base B′ diversa da B, cioè scegliendo un diverso insieme di m colonne di A linearmente indipendenti, si ottiene una nuova soluzione del sistema:

![Image on page 36, not described yet](images/0698d9696d56.webp)

Dato un sistema di equazioni Ax = b, le soluzioni ottenute scegliendo una base B della matrice e ponendo xB= B−1b e xF= 0 si dicono *soluzioni di base*. Altre soluzioni di base si ottengono scegliendo una *diversa* *base* di A.

Le variabili a 0 sono n−m e si hanno soluzioni di base *degeneri* (quindi, se il vettore xB= B−1b ha almeno una componente nulla).

Formalmente, una soluzione di base è detta *ammissibile* se viene soddisfatta la condizione di non negatività

![Formula, read automatically: xB= B−1b ≥ 0.](images/8f150db7e668.webp)

Consideriamo un problema di PL in forma standard (forma estesa e forma compatta, sx e dx):

![Image on page 36, not described yet](images/a3305cd55f48.webp)

![Image on page 36, not described yet](images/3fc4a6efc52f.webp)

oppure:

![Image on page 36, not described yet](images/5f18fc92b16e.webp)

![Image on page 36, not described yet](images/a86c7d71b070.webp)

Troviamo la soluzione di base, prendendo delle colonne linearmente indipendenti (quindi, tali da metterle a zero, variabili del tipo si per dire); essa, *scegliendo bene*, corrisponde ad un vertice (per esempio, alcune soluzioni sono negative e dunque non ammissibili).

Nello schema sopra, scegliamo le colonne linearmente indipendenti (cioè, fissate a zero), scegliendo di volta in volta le basi e, operando bene, si trovano i vertici del poliedro e vertice ottimo:

![Image on page 37, not described yet](images/77f4601fd381.webp)

![Image on page 37, not described yet](images/cedf6ec2d75c.webp)

![Image on page 37, not described yet](images/6e5fda64c32c.webp)

![Image on page 37, not described yet](images/35fb334cc8ba.webp)

Qua a dx abbiamo una soluzione non ammissibile, in quanto negativa.

Soluzioni di base ammissibili → n−m variabili a 0 → intersezione di un numero opportuno di iperpiani → vertici

![Formula, read automatically: PL min {cTx: Ax= b, x≥0} P= {x∈Rn: Ax= b, x≥0}](images/af5352a629d7.webp)

![Image on page 37, not described yet](images/a9c349d7e3dd.webp)

Politopo:

In matematica, figura (graficamente non rappresentabile) di uno spazio euclideo a più di tre dimensioni ( iperspazio ), analoga di un poligono nel piano e di un poliedro nello spazio tridimensionale.

*Algoritmo per PL (caso limitato): schema di principio (esaustivo/bruteforce)*

1) metti il problema in forma standard min{cTx: Ax= b, x≥0}

*2) incumbent = +*∞

![Formula, read automatically: 3) repeat](images/75c44d6a62b4.webp)

a. genera una combinazione di m colonne di A b. sia B la relativa sottomatrice di A c. if det(B) ≠0 *then* calcola xB= B−1b *else continue* d. if xB≥0 and cB T0 \< incumbent *then* aggiorna la soluzione

![Formula, read automatically: TxB+ cF](images/108765df3cdb.webp)

4) until (combinazioni di colonne esaurite) (*Incumbent solution* → La migliore soluzione attuale trovata durante una procedura di ricerca algoritmica). Complessità fino a:

![Image on page 37, not described yet](images/777183083c10.webp)

(decisamente non efficiente) ⇒ *metodo del simplesso*: è un metodo iterativo che permette di esplorare in modo guidato, mediamente “più efficiente”, l’insieme delle soluzioni *ammissibili* di base, a partire da una soluzione ammissibile di base data, e tali che siano *miglioranti*, quindi appunto migliorino (o, se andasse male, non peggiorino) la soluzione all’iterazione precedente, in termini della f.o.

Vediamo l’esempio del problema dei profumi espresso in *forma standard*:

![Image on page 38, not described yet](images/1e9dbfcf5e51.webp)

Spiegando un po’ le cose:

- La matrice B (base) considera i coefficienti per colonna delle singole equazioni (con l’ultima colonna che considera 1 in ultima riga in quanto corrisponderebbe ad una soluzione ammissibile di base data dal problema, cioè s3)
- La matrice F (fuori base) considera le colonne di s1 ed s2
- xB ed xF valgono sulla base di quanto appena descritto, considerando che si pongono a 0 le variabili fuori base, ottenendo quindi la soluzione.
- Ora esprimiamo il valore della funzione obiettivo in corrispondenza della base corrente

![Image on page 38, not described yet](images/1800cf9d8771.webp)

Il passaggio ad una nuova base comporta la variazione (in aumento) di almeno una delle variabili attualmente fuori base. Tale variazione avrà degli effetti sul valore delle variabili attualmente in base e sul valore della funzione obiettivo.

Esprimiamo pertanto il valore della funzione obiettivo e delle variabili attualmente in base nei termini delle variabili fuori base, sfruttando le equazioni dei vincoli. z esprime : “uno scalare valore della funzione obiettivo in corrispondenza della soluzione di base \[quindi sarà −71 se la base è quella di prima\] viene sommato ad alcuni coefficienti delle variabili fuori base”. Inoltre, “dato il sistema standard e data una base, rigiro il sistema scrivendolo in modo tale che le variabili base siano funzione delle sole variabili base e la funzione obiettivo viene scritta in funzione delle variabili fuori base”.

![Image on page 39, not described yet](images/4c7ac4b8e8ee.webp)

Applichiamo Gauss-Jordan rispetto alle colonne date dei vincoli, le variabili base (s3) e le variabili fuori base. Ora, cerco di far venir fuori, al posto delle singole colonne, quelle della matrice identità, tali da ricavarsi i valori della f. o.

La funzione obiettivo vale −71, ricavata mettendo a 0 s1 ed s2 (dall’espressione della funzione obiettivo, capisco quale variabile scegliere da aumentare e trovare una soluzione ammissibile).

Con le equazioni sotto questa forma, è subito evidente che, per migliorare il valore della funzione obiettivo, si potrebbe lasciare s1 = 0 e aumentare il valore della variabile s2: per ogni unità di aumento di s2 si ottiene una diminuzione della funzione obiettivo di 11/4. Converrebbe quindi aumentare s2 quanto più possibile. La variazione di s2, però, si deve riflettere sulle variabili attualmente in base, in modo che la soluzione rimanga ammissibile (vincoli di uguaglianza rispettati). Infatti:

![Image on page 39, not described yet](images/362ef5620330.webp)

(quello che cambia è avere s1 a zero nelle tre equazioni)

È quindi evidente che, all’aumentare di s2, x1 tende ad aumentare, mentre sia x2 sia s3 diminuiscono. Se s2 assume valori troppo elevati, per garantire che i vincoli di uguaglianza siano rispettati, x2 e/o s3 potrebbero diventare negative, portando ad una soluzione che, pur rispettando i tre vincoli di uguaglianza, viola i vincoli di non negatività delle variabili e sarebbe quindi non ammissibile.

Si intende quindi che le variabili siano ≥ 0 e si risolvano le disuguaglianze rispetto alla variabile che aumento (in questo caso s2). Qui un riassunto:

![Image on page 39, not described yet](images/f0f19d46f917.webp)

Se s2 vale 10, allora x1 vale 7 e x2 vale 3/4, s3 vale −18/4 (non ammissibile)

Si potrebbero ottenere soluzioni non di base, con più variabili a 0 rispetto a quelle consentite.

![Image on page 40, not described yet](images/da81ff3afe3f.webp)

![Image on page 40, not described yet](images/44d1b35ffa87.webp)

![Image on page 40, not described yet](images/b2a40c25f274.webp)

Posso capire se la soluzione è ottima o migliorabile; data una base B, prendo il problema, lo pongo in forma standard e trovo una forma canonica rispetto a quella base (quindi, questo a sx).

Così, si può anche capire subito se è illimitato.

Tramite i costi ridotti, vediamo quanto aumenterebbe la f. o.

rispetto alla base corrente (incremento marginale rispetto alle v. fuori base)

Tramite i vincoli, posso capire il limite oltre il quale non è migliorabile la funzione obiettivo (cambiando base).

### Laboratorio 2 – AMPL per programmazione matematica (da slide

### “Introduzione ai risolutori Excel e AMPL”)

Preliminari:

- Scaricare AMPL ed unzipparlo
- Andare in percorso in locale che contenga *ampl.exe* dentro un path simile a:
- *C:\\(percorso)\\ampl.mswin64\\amplide*

In AMPL è disponibile una console:

![Image on page 41, not described yet](images/5b78e5412178.webp)

Selezionando “*New Folder*”, si apre una cartella e salviamo il file *contadino.mod*. (Assicurarsi di fare doppio clic sulla cartella dove si sceglie di salvare il file .mod, in questo modo seleziona solo quella e il file viene eseguito). Scriviamo i vincoli del modello sotto come segue:

- dichiariamo le variabili con *var*
- dichiariamo la funzione obiettivo con *maximize-max* e *minimize-min*
- dichiariamo i vincoli con *subject to/s.t.*

![Image on page 41, not described yet](images/ed5624fb90d4.webp)

![Image on page 41, not described yet](images/b5f0bd67f673.webp)

Su console, se immesse variabili, si immette *reset*. Poi, per eseguire il file si lancia il comando:

- *model contadino.mod;* (questo esegue uno ad uno i comandi del file *.*mod).
- *option solver cplex;* (seleziona il solver d’uso di PL)
- *solve;* (risolve il problema)
- Se volessi vedere le variabili lancio *display (variabili)*

![Image on page 41, not described yet](images/9d5fadea1f50.webp)

Nota:

- se si scrivono male i comandi, si va in modalità *ampl?* si scriva “;” per finire il comando (quando si ha *ampl?* significa che non si è finito di scrivere un particolare comando) e si reimmettano tutti i comandi

Si scrive poi il file *.run* nella stessa cartella che carica i comandi di risoluzione di un modello in uno script e viene eseguito tramite il comando *include contadino.run*:

![Image on page 42, not described yet](images/9a748a55307d.webp)

![Image on page 42, not described yet](images/4df0ffe01551.webp)

![Image on page 42, not described yet](images/b5c82b269239.webp)

Il tastino indicato in questa piccola foto è il *clean* della console; non esiste un comando apposito in linea per farlo (not really nice)

Attenzione: mettere a *tutte le variabili e comandi* (*soprattutto anche sulla console*) il punto e virgola e un nome di riferimento.

![Image on page 42, not described yet](images/ec92c9122013.webp)

![Image on page 42, not described yet](images/58f41db64fc6.webp)

Comandi per farlo andare: *include telecomandi.run*

Le variabili possono avere dei bounds (lower/L e upper/U), dichiarandole come segue:

![Image on page 42, not described yet](images/7fbdce413d36.webp)

◼ I modelli precedenti includono i «dati» del problema:

- Se cambiano i dati bisogna cambiare il modello (.mod)
- Poca leggibilità
- Difficile riportare modifiche del modello ◼ Separare modello e dati
- File « .mod » con il modello «generale» e la definizione dei parametri del problema
- File « .dat » con i dati attribuiti ai parametri ◼ Per uno stesso modello possiamo utilizzare diversi file dati (ad esempio «contadino» e «telecomandi») Vogliamo cercare di prendere i modelli e scriverli in una forma adatta ad AMPL, per esempio:

![Image on page 43, not described yet](images/d0a3361c3c5e.webp)

![Image on page 43, not described yet](images/c13f2e4c3d42.webp)

Insiemi (set) → Un insieme è semplicemente una lista degli elementi che lo costituiscono. Serve ad esempio per dichiarare un parametro indicizzato su un insieme, ma anche per varie altre cose.

Parametri (param) → I parametri sono i dati (non variabili) che compaiono nel modello che descrivono il nostro problema di ottimizzazione; si mettono le graffe per intendere un vettore di parametri

Creiamo un file *mixOpt.mod*, tali da crearci fisicamente modelli e dati e separarli, per sicurezza e strutturazione. Per esempio, voglio avere un modello in cui le componenti fisse sono variabili (non decisionali, ma dati che variano *prima* di risolvere il problema e trovare il valore ottimo con il solver). In questo modo, scriviamo insiemi e parametri rispetto all’immagine del modello di mix ottimo di produzione:

![Image on page 43, not described yet](images/ff3f8af84f9d.webp)

(Attenzione: se come me capita che sparisca la console, l’unico modo per ristabilire le view è cliccare sul menù “Window” e cliccare “Reset and restart IDE”).

La struttura di sintassi base segue (esempio del contadino):

![Image on page 44, not described yet](images/85e2fe01d102.webp)

![Image on page 44, not described yet](images/d92deab70b94.webp)

Da mia osservazione, *maxNumProd* vale 7 in quanto abbiamo per ciascuno dei 2 prodotti almeno 4 varietà di risorse disponibili, per un totale complessivo di 6. Di conseguenza, 7 viene impostato come upper boundlimite superiore di riferimento sulle quantità.

A tale scopo, creiamo il file *mixOpt\_contadino.dat*, con il codice che segue:

![Image on page 44, not described yet](images/9faf6787fe7f.webp)

Poi, carichiamo tutto con:

- *model mixOpt.mod*
- *data minOpt\_contadino.dat*

Se inserisco il comando *expand*, riesco a visualizzare il modello esteso.

Posso inoltre cancellare sono un singolo file, per esempio il file dei dati con → *reset data*

### Metodo del simplesso: cambio base, costi ridotti, variabili entranti ed  44 uscenti, condizione di illimitatezza, passi metodo del simplesso

Dato un problema di PL in forma canonica rispetto ad una base B, la funzione obiettivo esprime come varierebbe il valore corrente della funzione obiettivo se si modificassero i valori delle variabili fuori base. In questo senso, il coefficiente cFj̅̅̅̅ corrisponde al costo della variabile fuori base xFj quando la funzione obiettivo è nella forma canonica e viene detto costo ridotto, definito come incremento marginale unitario della f.o.

Si noti che le variabili in base non compaiono nella funzione obiettivo in forma canonica e assumiamo che il loro costo ridotto sia pari a 0.

![Image on page 45, not described yet](images/bf3fc05999d6.webp)

Il costo ridotto cFj̅̅̅̅ rappresenta l’incremento marginale del costo complessivo (funzione obiettivo di minimo) per ogni unità di variazione in aumento della variabile xFj. La definizione *ridotto* deriva dal fatto che, come vedremo, cFj̅̅̅̅ si può facilmente calcolare sottraendo al costo originario cFj una quantità che dipende dalla base B.

*Teorema di soluzione ottima*

- Sia dato un problema di programmazione lineare e una sua base ammissibile B. Se tutti i costi ridotti rispetto alla base B sono non negativi (≥ 0) allora la soluzione di base associata a B è ottima.

*Operazione di cambio base*

- Se il test di ottimalità dà esito negativo, allora possiamo migliorare la soluzione corrente cambiando la base. Le operazioni di cambio base di nostro interesse sono quelle che consentono di passare dalla base ammissibile B ad un’altra base B̅ con le seguenti caratteristiche:

1. B̅ è una base *adiacente* a B (due basi si dicono adiacenti se differiscono per una sola colonna);

2. la soluzione di base associata a B̅ migliora il valore della funzione obiettivo;

3. la soluzione di base associata a B̅ rimane una soluzione ammissibile.

Si riassume tutto nei seguenti passi:

![Image on page 45, not described yet](images/2203101b2d43.webp)

La prima condizione corrisponde alla scelta di due variabili (e relative colonne) interessate al cambio base:

una variabile xBt nella base di partenza che esca dalla base e una variabile xFℎ fuori dalla base di partenza che entri nella nuova base.

Ora dobbiamo capire:

- la variabile che *entra* in base, che è guidata dalla condizione di trovare una soluzione associata a B̃ tale da migliorare la funzione obiettivo. Richiamando la forma della funzione obiettivo:

![Image on page 46, not described yet](images/52029c6ff755.webp)

Scelta della variabile entrante xℎ: facciamo entrare in base una qualsiasi variabile con costo ridotto strettamente negativo: xℎ:cℎ̅̅̅ \< 0

- Nella pratica, la prima variabile con costo ridotto negativo
- la variabile che *esce* dalla base, per cui scegliendo xℎ, tutte le altre variabili vengono lasciate a 0 e si cerca di aumentare il più possibile il valore di xℎ, in modo da rendere ammissibile la soluzione e rispettare i vincoli del problema (al fine di migliorare la funzione obiettivo).
- Nella pratica, la variabile che rispetta la regola (qui sotto) del rapporto minimo

Può succedere, comunque, che xℎ assuma valori troppo elevati e, in tal caso, renda inammissibile la soluzione, perché xBi potrebbe assumere valori negativi; bisogna sempre tenere conto dei vincoli di non negatività. Il rispetto dell’ammissibilità della nuova base si risolve con una serie di rapporti come segue:

![Image on page 46, not described yet](images/a390c8c72127.webp)

Questo serve a *limitare* l’aumento di xℎ al valore di *rapporto minimo.*

![Image on page 46, not described yet](images/7add26c94d31.webp)

xℎ≥0 → xℎ entra in base ad un valore non negativo xBt= 0 → xBt esce dalla base

Facciamo quindi uscire dalla base una qualsiasi delle variabili con aiℎ̅̅̅̅ \> 0 e che corrispondono al

![Image on page 46, not described yet](images/c17131d95bde.webp)

minimo valore

![Image on page 46, not described yet](images/b2deb34691b5.webp)

Il cambio di base porta la f.o. a migliorare, ma esiste un caso particolare quando aiℎ̅̅̅̅ ≤ 0. All’aumentare del valore di xℎ, tutte le variabili attualmente in base aumentano o restano invariate. Non si hanno limiti alla crescita di xℎ e quindi alla diminuzione della f.o.

![Image on page 47, not described yet](images/b9d02fd91186.webp)

In altri termini, facendo aumentare arbitrariamente xℎ si ottengono delle soluzioni (non di base) con valore della funzione obiettivo arbitrariamente basso (tendente a −∞)

Tutte queste osservazioni permettono di sintetizzare il metodo del simplesso in una serie di passi, poi sintetizzati graficamente:

*0) Inizializzazione*, partendo da un problema in forma standard e da una base ammissibile B *1) Passaggio alla forma canonica*, scrivendo il modello in forma canonica rispetto alla base corrente B *2) Test di ottimalità,* se tutti i costi ridotti delle variabili fuori base sono \> 0 oppure = 0 allora la soluzione della base corrente B è ottima

*3) Test di illimitatezza,* se esiste una qualsiasi variabile fuori base allora il problema è illimitato e l’algoritmo termina

*4) Scelta della variabile entrante per il cambio base*, scegliendo una variabile xℎ con costo ridotto

![Formula, read automatically: cℎ̅̅̅ \< 0](images/aadf7f9d379a.webp)

5) *Scelta della variabile uscente per il cambio base*, scegliendo xBt con

![Formula, read automatically: t= arg mini=1…m](images/1f26a258db9b.webp)

![Image on page 47, not described yet](images/21964188917e.webp)

6) *Cambio base e iterazione*, aggiorno la base corrente eliminando la colonna di xBi e la sostituendo con la colonna di xℎ. Da qui torno al passo 1.

![Image on page 47, not described yet](images/f10ee651be66.webp)

Il passaggio alla forma canonica può

![Image on page 48, not described yet](images/ef93d68dadd4.webp)

essere ottenuto utilizzando il metodo di

Gauss-Jordan per la soluzione di sistemi di equazioni lineari del tipo

![Formula, read automatically: Ax = b.](images/55377aa89c70.webp)

Il metodo consiste nel costruire la matrice estesa del sistema \[A\|b\] e nel sostituire ciascuna riga con combinazioni lineari delle righe della stessa matrice estesa fino ad ottenere una forma canonica dalla quale sia facile ricavare una soluzione del sistema.

Normalmente, si considera nel pivoting lo stesso elemento che si fa entrare/uscire dalla base stessa.

Questa forma a tabella serve per facilitare le operazioni di sostituzione, partendo da un problema PL in forma standard, poi rappresentato da un tableau iniziale. Una volta scelta una base ammissibile di partenza B, si considera la partizione A= \[B\|F\] che si riflette sul tableau (dopo aver scambiato opportunamente le colonne).

![Image on page 48, not described yet](images/f85bfd8099e2.webp)

La forma canonica prevede una serie di coefficienti al posto dei “quadratini”, in particolare cFi̅̅̅ e ai̅Fi, come si può vedere subito anche sotto. In particolare, effettuando una serie di sostituzioni, otteniamo proprio il *tableau in forma canonica*:

![Image on page 48, not described yet](images/10044df59cce.webp)

Definendo questo tableau come forma

![Image on page 49, not described yet](images/9410cef45a79.webp)

schematizzata della forma canonica di un problema PL si ha che:

- l'ultima colonna del tableau riporta la soluzione del problema rispetto alla base corrente, cioè le variabile in base e, nella prima riga, l’*opposto* della funzione obiettivo.
- le colonne delle variabili in base corrispondono alla matrice identità sormontata da una riga di zeri (costi ridotti variabili in base)
- le colonne delle variabili fuori base corrispondono ai coefficienti ai̅Fj della forma canonica e, nella prima riga, riportano i costi ridotti

Quindi, sto diagonalizzando, al fine di ottenere i numeri che voglio, tale da ottenere i numeri del simplesso da usare nel tableau.

Il tableau in forma canonica, come osservato, contiene tutti i dati necessari per:

- valutare l’ottimalità della base corrente: se tutti i costi ridotti nella prima riga sono ≥ 0;
- valutare l’illimitatezza del problema: se esiste una colonna con costo ridotto negativo nella prima riga e con restanti coefficienti tutti ≤ 0;
- effettuare l’operazione di cambio base

Per tutti i passi descritti dal simplesso sul tableau:

- la verifica dei costi ridotti (ottimalità) si fa sulla riga di −z, tale che si abbiano valori ≥ 0
- la verifica di illimitatezza, per cui se sotto ad un certo cℎ̅̅̅ si hanno tutti numeri negativi, allora mi fermo perché il problema è illimitato
- per la variabile entrante, se trovo un numero cℎ\< 0, allora posso far entrare in base una variabile xℎ
- per la variabile uscente, verifico i rapporti tra i bi (visibili nell’ultima colonna a destra) e gli aiℎ (visibili nella colonna della variabile entrante xℎ)

![Image on page 49, not described yet](images/323016c29b4b.webp)

Attenzione: La tabella del tableau è un artificio nostro per fare i conti di sostituzione in modo ordinato, ma il tableau è un modo per implementare il simplesso sperando di non confonderci troppo. Non eseguire il 49 simplesso in modo puramente meccanico (un minimo di teoria occorre saperla, almeno per fare l’esercizio teorico del simplesso, comunque molto semplice).

![Image on page 50, not described yet](images/faffe0063fc5.webp)

Individuato chi entra e chi esce, ridiagonalizziamo la matrice rispetto alla nuova base.

Quindi, vogliamo fare in modo compaiano sempre le colonne della matrice identità per essere considerata in forma canonica.

In particolare, il cambio di base procede secondo tre passi:

- individuo una colonna ℎ che abbia sulla prima riga valore negativo

![Image on page 50, not described yet](images/f620e27235c4.webp)

- effettuo i rapporti per ogni riga i
- scelgo la riga t che corrisponde al minimo dei rapporti (variabile che lascia la base)

![Image on page 50, not described yet](images/6a8fa7364397.webp)

Per applicare le considerazioni a lato, facciamo un’operazione di pivot sull’elemento indicato dalla freccia in azzurro (data una colonna e una riga, significa effettuare operazioni sulle righe che trasformino l’elemento in posizione (t, h) in 1 e tutti i restanti elementi della colonna h in 0). Il nuovo tableau è come segue:

![Image on page 50, not described yet](images/3c0848558523.webp)

Si noti che l’operazione di pivot si esegue sempre scegliendo:

- per colonna la variabile che entra
- per riga la variabile che esce

Si noti inoltre che la t-esima colonna della matrice identità è corrispondente ad xℎ (quindi, la riga t si riferisce a xℎ). L’ordine delle operazioni deve sempre:

- mantenere la matrice identità nei vincoli (va bene anche sparsa, quindi anche con colonne in posizioni anche non vicine) e mantenerla con gli zeri sopra (costi ridotti, quindi), per la forma standard
- mantenere la colonna di zeri rispetto a z e preservando il suo valore (qui si cerca di tenerlo a −1)

![Image on page 51, not described yet](images/763634067eb6.webp)

![Image on page 51, not described yet](images/61badbf1e5bc.webp)

Qui divide per 1000 rispetto a 3000 e 5000. Poi, semplicemente semplifica le disuguaglianze.

Successivamente, imposta il problema in forma standard e mette la funzione in forma di minimo. Si trasformano i vincoli di disuguaglianza in vincoli di uguaglianza con le variabili di slack. Si ricordi di inserire che tutte le variabili sono ≥0, *comprese le variabili di slack*. Per la forma standard ci domandiamo:

- la f.o. è di minimo?
- sono tutti vincoli di uguaglianza?
- tutte le variabili sono ≥0?
- tutti i vincoli sono ≥0?

A tutte, si risponde sì.

![Image on page 51, not described yet](images/5a75298243a3.webp)

Successivamente, si va a costruire il tableau, tracciando la prima riga per la funzione obiettivo, poi mettendo tutte le altre righe per i vincoli, riportando i singoli coefficienti, in particolare per individuare le colonne linearmente indipendenti (cioè, quelle uguali a zero).

Diciamo inoltre che la prima riga sotto le variabili corrisponde ai coefficienti della funzione obiettivo, mentre le successive righe sono le disuguaglianze. La colonna b̅ sono tutti i termini noti e, come valore iniziale della f.o. si mette −1.

![Image on page 52, not described yet](images/a4682c5d61bb.webp)

Parto con la prima iterazione, usando tutte come base tutte le variabili di slack, mettendo in forma canonica rispetto alla base. In questo caso, costruiamo la matrice aumentata/tableau usando i coefficienti di prima.

Solo dopo aver messo in forma canonica, scrivo a fianco delle colonne le variabile in base (che significa evidenziare in verde quali sono le variabili a cui mi sto riferendo, qui nello specifico s1, s2, s3, s4)

Mi faccio poi delle domande:

- è ammissibile? Sì → tutti i bi̅ sono ≥0 (cioè, tutta l’ultima colonna di destra)
- è ottima? Non lo so → Esiste qualche coefficiente di costo ridotto \< 0 (condizione sufficiente di ottimalità; se fossero tutti uguali a zero, allora sarebbe ottima)
- è illimitata? Non lo so → Vado a vedere se in corrispondenza di colonne con costi ridotti strettamente minori di 0 abbiamo sotto una colonna tutta negativa → Esiste almeno un valore strettamente positivo in corrispondenza di qualche valore negativo e quindi non possiamo concludere con certezza (condizione sufficiente)
- chi entra in base? → xP → Una qualsiasi variabile con costo ridotto negativo e scelgo tra xL e xP - chi esce dalla base? Calcoliamo l’argomento del rapporto minimo tra i rapporti di b̅ e gli aiℎ̅̅̅̅ (per righe rispetto alla colonna dell’elemento del pivot); si noti che non si considerano le variabili

```
negative (non tanto per la divisione, ma lo 0 semplicemente dice “non varia la funzione obiettivo”;
```

se avessimo variabili \< 0 vale lo stesso). Nel rapporto, in generale, si prende semplicemente il numero con rapporto minimo.

Tutto quanto appena descritto è la prima iterazione:

![Image on page 52, not described yet](images/7a5553500842.webp)

Esce quindi s3 e passo alla iterazione 2; s3 ha lasciato il posto ad xP e tutto il resto (s1, s2, s4) rimane in base. Ora, però, andiamo a riscrivere la matrice aumentata, usando Gauss-Jordan per le matrici facendo operazioni sulle righe.

Meglio basarsi sempre sulla riga del pivot (qui xP) per fare le operazioni in modo da non ottenere numeri strani (quindi → riga sulla quale opero = riga sulla quale opero + (un coefficiente \* la riga del pivot)). In questo caso, nelle operazioni di pivoting, R2 ed R3 rimangono uguali perché già nella forma giusta di matrice identità.

Dopo le operazioni, verifico se ci sono errori di calcolo:

1) la forma è canonica? → Sì → Verifico se ho la matrice identità sormontata da zeri dove serve (quindi, nella posizione del pivot, qui xP). Fatto questo, etichetto le linee (con s1, s2, xP, s4) 2) la soluzione è ammissibile? → Sì → Le variabili della colonna di b̅ sono tutte ≥0

Attenzione che un errore imperdonabile è avere variabili negative nella colonna di b̅, cosa che non dovrebbe mai succedere partendo da una base canonica

3) la soluzione è ottima? → Non so (stessi motivi di sopra)

4) la soluzione è illimitata? → Non so (stessi motivi di sopra)

5) chi entra in base? → xL → L’unica variabile con costo ridotto negativo

6) chi esce in base? → s4 → La variabile con rapporto minimo

![Image on page 53, not described yet](images/721e7e95f7f5.webp)

Andiamo alla terza iterazione, con xL che entra in base. Come prima, si eseguono le operazioni rispetto alla riga del pivot, eseguendo somme algebriche di righe.

Mi faccio di nuovo le stesse domande: (con motivazioni spiegate sopra e anche dette più sinteticamente dal prof, si faccia riferimento a sopra).

1) la forma è canonica? → Sì

2) la soluzione è ammissibile? → Sì

3) la soluzione è ottima? → Non so

4) la soluzione è illimitata? → Non so

5) chi entra in base? → s3

6) chi esce in base? → s1

![Image on page 53, not described yet](images/daf6f620dea3.webp)

Quindi, la quarta iterazione con s3 che entra in base, eseguendo le operazioni di somma sulla base del pivot come già detto per le altre e raccomandato dal prof.

Mi faccio di nuovo le stesse domande:

1) la forma è canonica? → Sì

2) la soluzione è ammissibile? → Sì → Le variabili della colonna di b̅ sono tutte ≥0

3) la soluzione è ottima? → Sì → Tutti i costi ridotti sono ≥0 e mi fermo

![Image on page 54, not described yet](images/8197c007aabe.webp)

Ora devo dare il valore della soluzione ottima, poiché il problema è ora in forma standard rispetto al problema di partenza. Quindi diamo i valori della funzione obiettivo:

![Formula, read automatically: zMIN= −44 zMAX= +44 zMAX= 44000 xL= 8 xP= 4 s1 = 0 s2 = 2 s3 = 2 s4 = 0](images/a7f33171fdab.webp)

(con il 44000 che salta fuori perché all’inizio avevamo diviso per mille e:

In merito ai vincoli:

- xL all’ottimo vale 8 (colonna di B̅)
- xP all’ottimo vale 4 (colonna di B̅)
- s1 all’ottimo vale 0 (è fuori base)
- s2 all’ottimo vale 2 (colonna di B̅)
- s3 all’ottimo vale 2 (colonna di B̅)
- s4 all’ottimo vale 0 (è fuori base)

Sui vincoli dobbiamo fare delle precisazioni, riferite al problema di partenza (noi lo convertiamo in forma standard) ed esclusivamente alle variabili di slack. Possiamo parlare di due tipi di vincoli:

- *laschi*, nel momento in cui abbiamo una variabile di slack \> 0
- Si dice anche “soddisfatti col minore/maggiore stretto nella soluzione ottima”
- *saturi*, nel momento in cui abbiamo una variabile di slack pari a 0 (uguale a 0)
- Si dice anche “soddisfatti all’uguaglianza nella soluzione ottima” s1 = 0 significa che *la prima variabile di slack è zero* e il primo vincolo del PL in forma standard è soddisfatto all’uguaglianza → tecnicamente, il vincolo è saturo s2 = 2 significa che il secondo vincolo è soddisfatto col minore stretto (basta che abbia un valore *positivo*) → tecnicamente, il vincolo è lasco s3 = 2 significa che il terzo vincolo è soddisfatto col minore stretto → tecnicamente, il vincolo è lasco s4 = 0 significa che la quarta variabile di slack è zero e il primo vincolo del PL in forma standard è soddisfatto all’uguaglianza → tecnicamente, il vincolo è saturo

### Metodo del simplesso: casi notevoli simplesso e regola anticiclo di Bland  54

Nel metodo del simplesso, si visita una sequenza di soluzioni adiacenti che corrispondono geometricamente a vertici adiacenti, cercando di migliorare la funzione obiettivo. Rimaniamo grazie alla regola del rapporto minimo. Questo nel problema del contadino è visibile da qui:

![Image on page 55, not described yet](images/de13f84432db.webp)

Per evitare di fare errori gravi/di calcolo, ad ogni passo ci chiediamo se è ammissibile oppure se è in forma canonica (avere valori diversi da 1 sul pivot e non avrei più la forma canonica rispetto alla base che abbiamo). Nota: se parto da una base ammissibile, il problema deve sempre essere ammissibile. \[cfr. Esercizio 10 dispense “Esercizi risolti simplesso”\]

![Image on page 55, not described yet](images/a8a4c663e6c0.webp)

Riscriviamo il problema in forma standard. Siccome x2 ≤0, si introduce una nuova variabile x2̂ = −x2 con x2̂ \> 0. Attenzione che si inverte il segno della f.o. in quanto si passa da *max* a *min*.

![Image on page 55, not described yet](images/04507ed0ca4e.webp)

Similmente, si cambia segno della variabile x2 essendo che passa da negativa a positiva e, nei casi con termine noto negativo, si cambia segno a tutta l’uguaglianza. In ultimo, quando ho il segno ≥, va inserita una variabile di slack negativa.

Mettiamo sul tableau per vedere cosa succede, scegliendo come base tra le due \[x4 x5 x6\], che però risulta non ammissibile avendo x4 negativo.

![Image on page 55, not described yet](images/6bc4a4bef0f0.webp)

Ecco perché il prof potrebbe dare varie basi di partenza, dato non tutte possono essere ammissibili; infatti, qui si parte da B= \[x1 x5 x6\], essendo l’altra non ammissibile. Segnalo le operazioni di pivoting:

![Image on page 56, not described yet](images/93db61fdba05.webp)

Partiamo dalla prima iterazione, mettendo in forma canonica rispetto a B:

![Image on page 56, not described yet](images/6e768e2af9f9.webp)

1) F.C? → Sì, ci sono le colonne della matrice identità

2) Ammissibile? → Sì, le variabili della colonna di b̅ sono tutte ≥0

3) Illimitata? Non so → Esiste sempre almeno un coefficiente \> 0 per i costi ridotti in corrispondenza di costi ridotti negativi e non posso concludere

4) Ottimo? Non so → Esiste qualche costo ridotto \< 0 e non posso concludere

5) Entra? → Decido tra le variabili di costo ridotto negativo e decido tra x3 e x4 e scelgo x3 (il motivo è spiegato formalmente dopo, ma accontentiamoci qui di dire x3 \< x4)

6) Esce? Decido sulla base del rapporto minimo tra bi̅ e xi, dove xi è la posizione su cui si è fatti pivoting, quindi x3. Facendo i rapporti, il minimo è x5 con gli altri due che sono negativi e sono scartati.

Andiamo all’iterazione 2, considerando come pivot l’elemento(3) di seconda riga e terza colonna, eseguendo le operazioni di pivoting che seguono:

![Image on page 56, not described yet](images/5e541ea977c9.webp)

![Image on page 56, not described yet](images/a4a377228404.webp)

1) È in forma canonica → Sì, ci sono le colonne della matrice identità

2) È ammissibile? Sì, le variabili della colonna di b̅ sono tutte ≥0

3) È illimitato → No → Non ci sono colonne con costi ridotti \< 0, pertanto non mi pongo il problema se nella colonna sotto ci siano coefficienti negativi

4) È ottima? Sì → Tutti i costi ridotti sono \>= 0

In merito ai vincoli:

- x1 all’ottimo vale 1 (colonna di B̅)
- x2 all’ottimo vale 0 (è fuori base)
- x3 all’ottimo vale 1/2 (colonna di B̅)
- x4 all’ottimo vale 0 (è fuori base)
- x5 all’ottimo vale 0 (è fuori base)
- x6 all’ottimo è 9/2 (colonna di B̅)

Leggendolo bene;

- x4 = 0 è vincolo saturo, poiché ha valore zero
- x5 = 0 è vincolo saturo poiché ha valore zero

![Formula, read automatically: - x6 = 9](images/a84331d5b86f.webp)

2 è vincolo lasco, poiché ha valore maggiore di zero

Esistono metodi come quello delle *due fasi*, in cui si scrive un problema artificiale in cui la f.o. è somma di queste variabili artificiali.

- Se il valore della funzione obiettivo è \> 0, si ha un problema inammissibile
- Se il valore della funzione obiettivo, allora y= 0, metto tutte le y fuori base e ottengo xB come soluzione del problema di partenza

In tal caso, risolvo il problema a partire dalla base ottenuta.

Prendiamo un insieme di esempi notevoli del metodo del simplesso.

Prima di tutto, *un problema illimitato*.

![Image on page 57, not described yet](images/8e0fef68b138.webp)

Mettiamo il tableau in forma standard e poi facciamo entrare in base x2 e poi facendo uscire dalla base il minimo dei rapporti (nello specifico, 5/2 cioè x5)

![Image on page 57, not described yet](images/855cc0cef7b6.webp)

Facciamo le operazioni di pivot mettendo in forma canonica rispetto alla nuova base, con x1 che entra in base e poi faccio pivot su quell’elemento:

![Image on page 57, not described yet](images/3b79a2c367e8.webp)

Ora nel tableau che segue è in forma canonica, ammissibile, non si può dire se ancora ci sta la soluzione ottima, ma si ha una colonna per cui rispetto ad un coefficiente di costo ridotto ci sono solo coefficienti negativi e qui mi fermo, dato che il problema è *illimitato*. Attenzione a non scrivere che il problema è impossibile, semplicemente si è riconosciuta la condizione di illimitatezza.

![Image on page 58, not described yet](images/a640b3a2f32e.webp)

Il problema è come segue nella sua regione ammissibile (quello in grigio). Questa graficamente è illimitata. Per quanto mi allontani dall’origine e dalla funzione obiettivo, rimango sempre una soluzione ammissibile, avendo una direzione in cui aumento ma rimane tutto ammissibile.

![Image on page 58, not described yet](images/6f5983753c53.webp)

Cambiando funzione obiettivo, per cui stesso problema di prima con stessa regione ammissibile ma diversa f.o., come segue qui:

![Image on page 58, not described yet](images/93277870503d.webp)

Se cambio il verso dell’ottimizzazione, si ha che il punto indicato rimane un vertice ottimo.

![Image on page 58, not described yet](images/017820508a08.webp)

I passaggi sono uguali per le basi, ma cambia solo la riga della funzione obiettivo:

![Image on page 59, not described yet](images/c2c09eb526fc.webp)

Ci possono essere dei casi che mettono “in crisi” il simplesso, per esempio le cosiddetti *soluzioni di base* *degenere*, partendo dal seguente problema PL:

![Image on page 59, not described yet](images/a6718bab9b09.webp)

Le soluzioni di base degeneri significa mettere a zero n−m variabili, con m variabili \> 0. Se anche una sola delle soluzioni di base assume valore 0, allora si dice *degenere*.

La prima cosa che andiamo a fare è mettere tutto in forma standard, come segue:

![Image on page 59, not described yet](images/a542d8361133.webp)

Poi, il tableau con la scelta delle variabili di base:

![Image on page 59, not described yet](images/adc6c5006ee4.webp)

![Image on page 59, not described yet](images/c92f61f79bee.webp)

Se facciamo entrare in base x1, la regola de quoziente minimo individua due righe in corrispondenza del minimo rapporto pari a 4, in particolare x3 oppure x4. Quindi, dobbiamo sceglierne una tra queste due. 59

![Image on page 60, not described yet](images/bbce6826d7f0.webp)

Non posso fare uscire entrambe le variabili, ma devo sostituirne almeno una, tale che una assuma valore 0 e l’altra assume sempre valore 0 ma resta in base (ma risulterà così *degenere*).

Man mano che x1 cresce, alcune variabili diminuiscono con valori e velocità diverse, arrivando entrambe a valore zero, come si vede qui

![Image on page 60, not described yet](images/ff0e34b482c0.webp)

x1 entra quindi in base e risulta così il nuovo tableau. Similmente, x3 (che assume valore zero) esce dalla base, mentre x4 (che pure assume valore zero) rimane in base. Quindi, come si vede, sia x3 che x4 vanno a zero.

![Image on page 60, not described yet](images/f6a42f923803.webp)

![Image on page 60, not described yet](images/985b84553e5f.webp)

![Image on page 60, not described yet](images/13e172c825c8.webp)

Ora, però, abbiamo la ricerca del rapporto minimo; in questo caso specifico, avremo che il rapporto minimo considera la scelta del numero 0. A questo punto scegliamo x2 come variabile entrante e, di conseguenza, la riga 2 (variabile x4) come variabile uscente: corrisponde al minimo rapporto che è 0 (si ricorda che non si devono considerare i rapporti con denominatore minore o uguale a 0). Ciò vuol dire che x2 entrerà in base al valore 0 e dovrà rimanere a 0 (*iterazione degenere*).

![Image on page 61, not described yet](images/fc31036c0ee2.webp)

x2 entra quindi al valore zero e poi faccio altre operazioni di pivot, lasciando l’ultima colonna invariata, dato che sto facendo entrare una variabile di base invariata e otteniamo la stessa soluzione (con uno stesso punto nello spazio) rappresentandolo con basi diverse.

![Image on page 61, not described yet](images/a63b2adcc5ec.webp)

![Image on page 61, not described yet](images/6a298edceb01.webp)

Come si vede, la soluzione è rimasta invariata. È cambiata però la base ammissibile corrente. Tale cambio ci permette di poter passare ad una nuova soluzione di base non degenere.

Ora entra in base x3 e l’argomento del minimo tra i rapporti è x5, andando poi a fare pivot su quell’elemento.

![Image on page 61, not described yet](images/87fdbc68020a.webp)

![Image on page 61, not described yet](images/23f62661497f.webp)

![Image on page 62, not described yet](images/81ee9c036f3e.webp)

Il passaggio per soluzioni di base degeneri ha un’interessante interpretazione grafica. Vedendo la regione ammissibile, stiamo considerando la rappresentazione dello stesso vertice ottimo usando due basi diverse (infatti, nel primo e nel secondo passo del simplesso, il vertice rimane sempre (4,0)); quindi, qui il vertice adiacente è sé stesso.

Ora, altro esempio, caso di *infinite soluzioni ottime*, da risolvere sempre con il metodo del simplesso:

![Image on page 62, not described yet](images/ea518445cad0.webp)

Mettiamo in forma standard e notiamo subito la base ammissibile data dalle variabili di slack x3, x4, x5:

![Image on page 62, not described yet](images/2323d4588087.webp)

Entra quindi in base x1 e poi esce x4:

![Image on page 62, not described yet](images/085a3d5680be.webp)

Successivamente entra in base x2 ed esce dalla base x5:

![Image on page 62, not described yet](images/6e2dbd7a3a47.webp)

Alla fine, si ottiene come tableau il successivo:

![Image on page 62, not described yet](images/537123ef5ea2.webp)

![Image on page 62, not described yet](images/c30ae2974ae0.webp)

La particolarità della soluzione deriva dall’avere il costo ridotto di una variabile fuori base pari a cx4̅̅̅̅ = 0. Ciò vuol dire che, se facessi entrare in base la variabile x4 la funzione obiettivo rimarrebbe invariata. Anche se l’algoritmo del simplesso ha terminato l’esecuzione (è raggiunta una condizione di terminazione), proviamo a effettuare un’operazione di pivot per far entrare in base x4.

La regola del quoziente minimo indica come variabile uscente la variabile x3 e le operazioni di pivot portano al tableau:

![Image on page 63, not described yet](images/2018ecba8dbe.webp)

![Image on page 63, not described yet](images/081dc49015aa.webp)

Ho quindi due soluzioni di base che hanno lo stesso valore della funzione obiettivo, avendo che la direzione esistono due vertici ottimi distinti, corrispondenti alle due soluzioni ottime *di base* trovate. Se consideriamo la direzione del gradiente, possiamo facilmente osservare che tutti i punti del segmento che congiunge i due vertici ottimi sono soluzioni ammissibili e ottime. Abbiamo quindi infinite soluzioni ottime, anche se *non di base* (perché non sono vertici).

Quindi: se dovessi avere variabili fuori base con costo ridotto pari a zero, potrei trovarmi in una situazione in cui ottengo lo stesso valore della funzione obiettivo anche per diverse variabili.

Altro caso critico, *soluzioni ottime con costi ridotti negativi*.

![Image on page 63, not described yet](images/6a8b92286464.webp)

Mettendo in forma standard, ma la soluzione formata dalle variabili di slack è soluzione di base (perché formata da colonne linearmente indipendenti), ma non è ammissibile.

Ecco perché la base viene data dal prof.

![Image on page 63, not described yet](images/4e530194d968.webp)

Siccome non siamo in forma canonica, mettiamo delle sbarrette a lato del tableau e facciamo il pivot sugli elementi cerchiati.

![Image on page 64, not described yet](images/7970d9b0690e.webp)

Errori:

- far comparire la matrice identità moltiplicando sul (-1)
- la moltiplicazione per (-1) mette (-2) sull’ultima colonna e fa dire che il problema sia impossibile, ma non è così

In corrispondente della soluzione di base, la funzione obiettivo vale −3, ma non si sa se sia ottima, avendo almeno un coefficiente di costo ridotto negativo.

![Image on page 64, not described yet](images/e0ba4338063b.webp)

Andando a fare pivoting, faccio un’iterazione degenere (non cambiando vertice) e mi rimane il vecchio valore della funzione obiettivo.

![Image on page 64, not described yet](images/27b1882d5bd9.webp)

Facendo un’altra iterazione degenere, si ottiene una base con tutti costi ridotti ≥0 e mi fermo.

![Image on page 64, not described yet](images/302f200d8d2e.webp)

Partendo da soluzioni di base degeneri, ci sono dei problemi:

1) Il simplesso potrebbe stare fermo in un punto (senza migliorare il valore della f.o.)

2) Ci sono più soluzioni ottime, magari con costi ridotti negativi (dubbi sulla convergenza del simplesso)

Per valutare la convergenza e la complessità del metodo del simplesso, consideriamo il valore di θ, che è il rapporto minimo. Si struttura una serie di passi:

- Partiamo dal valore della funzione obiettivo, in cui si cambia base e si trova θ come valore del rapporto minimo:

![Image on page 65, not described yet](images/a146c640e796.webp)

- Il simplesso, se θ \> 0 fosse maggiore di zero, alla peggio visito tutti i vertici, ma sono sicuro che converga

![Image on page 65, not described yet](images/31db32746aaf.webp)

- Se invece θ = 0, abbiamo basi degeneri, cioè, potrei tornare sempre a visitare lo stesso vertice sulla stessa base, non avendo mai garanzia di convergenza.

![Image on page 65, not described yet](images/39436776d029.webp)

Ad esempio, si potrebbe considerare una politica di *cycle detection*: qualora si incontrasse una base già visitata, si applicano delle regole alternative per la scelta delle variabili per il cambio base, sperando di non tornare sulle stesse basi.

Una possibile regola anti-ciclo sistematica, che citiamo ed usiamo per la sua semplicità, è la regola anticiclo di Bland:

- Fissare un ordine tra le variabili (indice) a priori, per esempio seguendo la numerazione
- Tra tutte le variabili candidate al cambio base, scegliere sempre la prima (quella con indice minimo)

Pertanto:

- in caso di più variabili attualmente fuori base con costo ridotto negativo, entra in base la variabile xℎcon indice ℎ minimo

![Formula, read automatically: xℎ:ℎ= min{j: cj̅ \< 0}](images/d09ce6c9fd87.webp)

- in caso di più variabili attualmente in base che corrispondono al mimino quoziente θ, si sceglie la variabile xt con indice minimo:

![Image on page 65, not described yet](images/62c4d10cbc74.webp)

Ad esempio, consideriamo il seguente tableau:

![Image on page 65, not described yet](images/4983e513fc58.webp)

1) soluzione base? Devo capire se ci sta una matrice identità, cosa che capita; infatti, ci sono 5 colonne di matrice identità (base ammissibile inoltre, con numeri non negativi)

2) è ottima? Non si sa (almeno un costo ridotto negativo)

3) possibili cambi base? → entra x2, esce arg min{8/4, 6/3, 1/(−2), 5/2, 2/1} = arg{2} = x3, x5, x7 (uno tra questi)

4) con regola di Bland? → Scelgo x3 perché viene prima per ordine rispetto a x5, x7

5) perché otterremmo soluzione degenere? → Se applico Bland, ho più valori che corrispondono a più rapporti, ma gli altri rapporti minimi evidenziano variabili che vanno a 0 rimanendo in base (a questa si risponde dando argomentazioni teoriche)

Costi ridotti non negativi è condizione sufficiente di ottimalità; siamo sicuri di raggiungerla?

Sì: *se esiste una soluzione ottima, allora esiste una base ottima con costi ridotti tutti non negativi*. Quindi:

![Image on page 66, not described yet](images/4688384a019b.webp)

Il simplesso è mediamente più efficiente, con complessità media lineare ma anche sublineare in alcuni casi.

### Laboratorio 3 - Risoluzione di vari modelli con AMPL

Andiamo a risolvere il problema dei telecomandi con AMPL, usando il modello generale. Consideriamo, però, che *ogni prodotto ha uno specifico limite superiore*.

Ricordiamo il problema:

![Image on page 66, not described yet](images/b57daa41ca42.webp)

![Image on page 66, not described yet](images/d2d173b9f428.webp)

Il modello generale è presente in un file chiamato

![Image on page 66, not described yet](images/ef2bd78bf38a.webp)

*mixOpt.mod,* in cui andiamo a modellare esattamente il discorso citato, quindi il limite superiore diverso per ogni prodotto indicizzato.

Il file *mixOpt\_telecomandi.mod* segue nella sua forma codice.

Sinteticamente:

- dati i tipi A e B di telecomandi e tutte le categorie di risorse, definisco parametri di prodotti e risorse (con i loro insiemi di riferimento che, riferiti a *mixOpt.mod* si dovranno chiamare I e J, in quanto si chiamavano così in quel file e simile ad altri parametri)
- per i prodotti, dati i due tipi di telefoni e il loro costo, inseriamo due valori qualsiasi per impostare il calcolo della funzione obiettivo, come si vede ad es. P = 3   per   telA, P = 6   per   telB - per le risorse, definiamo tutte le quantità dei singoli tipi di telecomandi
- infine, definiamo per tutti i telecomandi di A e di B tutti i sottotipi j

```
#insiemi
set I := telA telB;
set J := modisplay navigazione tastierini logica tx led;
#parametri
param P := telA 3 telB 6;
param maxNumProd := telA 5 telB 8;
param       Q  :=
modisplay   10
navigazione  9
tastierini  21
logica      18
tx          12
led         10
;
param A:  modisplay navigazione tastierini logica  tx led :=
telA   1         1           2          2     1  1
telB   2         0           3          2     3  0
;
```

Eseguiamo il tutto nel file *mixOpt\_telec.run*:

```
reset;
model mixOpt.mod;
data mixOpt_telecomandi.dat;
option solver cplex;
solve;
display profitto, x;
```

Per dichiarare sinteticamente i parametri ci sono varie strade, facendo in modo di indicizzare i singoli parametri e comprendere anche graficamente la disposizione e la rispettiva assegnazione. Ciò può essere in forma a più indici, tabellare (disposta con ordine anche tabulando correttamente i parametri) o anche in forma trasposta (tale da mettere sulle colonne il primo indice e sulle righe il secondo indice).

![Image on page 67, not described yet](images/cf74b16aaf05.webp)

Dato che AMPL vuole un valore per tutti i parametri, possiamo assegnare ad un parametro *param* il valore *default*, in modo tale che capisca sempre quanto vale in ogni momento e, se non viene dichiarato un valore, viene assegnato il valore che segue *default*. Ad esempio:

```
param maxNumProd{I} default 99999;
```

Ora consideriamo il problema della dieta, che riportiamo qui (assieme al modello generale):

![Image on page 68, not described yet](images/64d783bb9cd0.webp)

![Image on page 68, not described yet](images/d2a7bb880ce8.webp)

Il file *dieta.mod* contiene come codice:

![Image on page 68, not described yet](images/45bf1e4388e1.webp)

```
set I; #risorse
set J; #domande
param C{I}; #costo risorse
param D[J]; #domande
param A{I,J}; #capacità risorsa “i” per
soddisfare la domanda “j”
var x{I} >= 0 integer;
minimize costo: sum{i in I} C[i]*x[i];
s.t. soddisfazione{j in J}: sum{i in I}
A[i,j] * x[i] >= D[j];
```

Il file *dieta.dat* contiene come codice:

```
#insiemi
set I := 1ver 2car 3fru; #insieme delle risorse
set J := pro fer cal; #insieme delle domande
#parametri
#costi indicizzati dall'indice “i”
param C := 1ver 4  2car 10  3fru 7;
#domande indicizzate dall'indice “j”
param D := pro 20  fer 30  cal 10;
#tabella con colonne indicizzate da "i"
#e righe indicizzate da "j"
#e quindi si scrive trasposta con (tr)
param A (tr) :
                        1ver    2car    3fru :=
pro
                        5
                                   15
                                               4
fer
                        6
                                   10
                                               5
cal
;
```

In merito al file *diet.run* contiene:

```
reset;
model dieta.mod;
data dieta.dat;
option solver cplex;
solve;
display costo, x;
```

Dando come risultato:

```
ampl: include diet.run;
CPLEX 20.1.0.0: optimal integer solution; objective 20
1 MIP simplex iterations
0 branch-and-bound nodes
costo = 20
```

![Image on page 69, not described yet](images/d26637a4acc6.webp)

Quindi, listiamo tutti i file, prendendo il file *diet2.mod*:

```
set I; #risorse
set J; #domande
param C{I}; #costo risorse
param D{J}; #domande
param A{I,J};
param MinRisorsa{I} default 0; #parametro indicizzato nell'insieme I
#messo a default a 0 (perché una, la risorsa minima, ha valore 3
#mentre tutte le altre a 0)
var x{i in I} integer >= MinRisorsa[i];
minimize costo: sum{i in I} C[i]*x[i];
s.t. soddisfazione{j in J}: sum{i in I} A[i,j] * x[i] >= D[j];
```

Segue il file *diet2.dat* (contiene un parametro lower bound/limite inferiore sulle cose da comprare, chiamato *MinRisorsa*, inserito nel file *.dat*, parametro che dipende dalla singola risorsa ed è indicizzato dall’indice *i*); dato che solo per il pesce azzurro ho un acquisto minimo di 3 elementi, allora nel file *.dat* che vado a definire metto *default=0*.

```
#insiemi
set I := 1ver 2car 3fru 4azz; #insieme delle risorse
set J := pro fer cal; #insieme delle domande
#parametri
#costi indicizzati dall'indice “i”
param C := 1ver 4  2car 10  3fru 7  4azz 3;
#domande indicizzate dall'indice “j”
param D := pro 20  fer 30  cal 10;
param MinRisorsa := #solo per il pesce azzurro ho un .bound di almeno 3
4azz 3;
#tabella con colonne indicizzate da "i"
#e righe indicizzate da "j"
#e quindi si scrive trasposta con (tr)
param A (tr) :
                        1ver    2car    3fru    4azz :=
pro
                        5
                                   15
                                               4
                                                           10
fer
                        6
                                   10
                                               5
                                                           15
cal
                        5
                                   3
                                               12
                                                           2
;
```

E il file *diet2.run*:

```
reset;
model diet2.mod;
data diet2.dat;
option solver cplex;
solve;
display costo, x;
```

Ad esecuzione, poi:

```
ampl: include diet2.run;
CPLEX 20.1.0.0: optimal integer solution; objective 13
0 MIP simplex iterations
0 branch-and-bound nodes
costo = 13
x [*] :=
1ver  1
2car  0
3fru  0
4azz  3
;
```

Segue il problema dell’indagine di mercato (in cui, ancora una volta, si adotta il modello generale della dieta, riportato da me qui per comodità visiva)

![Image on page 70, not described yet](images/bba139906d6a.webp)

![Image on page 71, not described yet](images/f34fbcd6244f.webp)

![Image on page 71, not described yet](images/ffb649a1befc.webp)

Nel file *indagine.dat* si dettaglia la seguente struttura per i singoli dati:

```
#insiemi
set I := 1mattino 2sera; #risorse: telefonate al mattino e alla sera
set J := ds dn us uc; #domande: uomini/donne sposati-e/non sposati-e
#parametri
param C := 1mattino 1.1 2sera 1.6; #costo mattino-sera
param D := ds 150 dn 110 us 120 uc 100; #domande uomini/donne sp/nsp
param A (tr):
                        1mattino
                                          2sera := #tab. come da slide
ds
                        0.3
                                         0.3
dn
                        0.1
                                         0.2
us
                        0.1
                                         0.3
uc
                        0.1
                                         0.15
```

Segue nel dettaglio il file *indagine.run*, che semplicemente usa il modello generale della dieta, come detto, e visualizza le variabili e il costo generale:

```
reset;
model dieta.mod;
data indagine.dat;
option solver cplex;
solve;
display costo, x;
```

![Image on page 71, not described yet](images/ba7ab0102146.webp)

Di nuovo, viene consigliato di usare il modello della dieta, seguendo queste regole:

![Image on page 72, not described yet](images/1966e91d1ff3.webp)

![Image on page 72, not described yet](images/bcbefcc93332.webp)

Abbiamo per il file *diet.CUP.dat* (ricordiamo che mettiamo ad 1 nella matrice tutte le risorse con tempo \<= 15 minuti di spostamento, nel caso decidessimo di andare in quella località per quel quartiere).

Tutto il resto dà un costo unitario alla località associato alla presenza di una domanda per spostarsi nello specifico quartiere.

![Image on page 72, not described yet](images/af4217a2060f.webp)

Il file *diet.cup.run* è come segue:

```
reset;
model dieta.mod;
data diet.CUP.dat;
option solver xpress;
solve;
display costo, x;
```

Tutto quanto eseguito dà questo risultato:

```
ampl: include diet.CUP.run;
XPRESS 8.13.1(39.01.02): Global search complete
Best integer solution found 2
1 branch and bound node
No basis.
costo = 2
x [*] :=
loc5  0
loc6  0
;
```

### Laboratorio 4 - Ulteriori modelli di PL ed esempi di esercizi AMPL da esame

Ripartiamo esplicitamente dal modello che segue:

Noi vorremmo minimizzare il costo

![Image on page 73, not described yet](images/bcbefcc93332.webp)

realizzando con AMPL la minimizzazione delle distanze. Andiamo ad implementare il modello ricalcando la sintassi nel file *cuptempi.mod*.

```
set I; #quartieri
param C{I,I}; #costi
param T; #soglia
var x{I} binary;
minimize costo: sum {i in I}
x{i};
subject to soddisfa{i in I}:
     sum{j in I : C[i, j] <= T}
x[j] >= 1;
```

Noi vogliamo una somma in cui compaiono elementi indicizzati nell’insieme I implementando il vincolo, dicendo “facciamo una somma alcuni elementi dell’insieme”.

Questo capita dentro il vincolo *soddisfa*, in cui la distanza C\[i, j\] deve stare dentro la somma.

Andiamo a creare i dati dentro *cuptempi.dat*:

```
set I := q1 q2 q3 q4 q5 q6; #quartieri
param C :    q1   q2   q3   q4   q5   q6 :=
q1
                  5  10  20  30  30  20
q2
                  10  5  25  35  20  10
q3
                  20  25  5  15  30  20
q4
                  30  35  15  5  15  25
q5
                  30  20  30  15  5  14
q6
                  20  10  20  25  14  5
;
param T := 15; #soglia
```

Qui poi il relativo *cuptempi.run*:

```
set I := q1 q2 q3 q4 q5 q6; #quartieri
param C :    q1   q2   q3   q4   q5   q6 :=
q1
                  5  10  20  30  30  20
q2
                  10  5  25  35  20  10
q3
                  20  25  5  15  30  20
q4
                  30  35  15  5  15  25
q5
                  30  20  30  15  5  14
q6
                  20  10  20  25  14  5
;
param T := 15; #soglia
```

Facciamo un riassunto delle *espressioni indicizzanti*, sapendo che utilizziamo *insiemi*.

![Image on page 74, not described yet](images/be11b7bf7cc3.webp)

Implementiamo il modello del trasporto dei frigoriferi, basato sul modello dei trasporti.

![Image on page 74, not described yet](images/3968d4c712c7.webp)

![Image on page 74, not described yet](images/c7a6df98ee4f.webp)

![Image on page 74, not described yet](images/550889ac1a1f.webp)

Il modello generale dei trasporti viene implementato come segue su *trasporto.mod*:

```
set I; #insieme offerta
set J; #insieme domanda
param O{I}; #offerta
param D{J}; #domanda
param C{I, J}; #costo trasporto
var x{I, J} >=0 integer;
minimize costo_totale:
      sum{i in I, j in J} C[i,j] * x [i, j];
s.t. origine{i in I}: sum{j in J} x[i, j]<=O[i];
s.t. destinazione{j in J}: sum{i in I} x[i,j] >= D[j];
```

I dati del modello dei frigoriferi si trovano nel file come segue *traspFrigo.dat*:

```
set I := A B C;
set J := 1 2 3 4;
param O := A 50 B 70 C 20;
param D := 1 10  2 60 3 30 4 40;
param C :    1  2  3  4  :=
A
                  6  8  3  4
B
                  2  3  1  3
C
                  2  4  6  5
;
```

Poi, il successivo file per farlo eseguire, *traspFrigo.run*:

```
reset;
model trasporto.mod;
data traspFrigo.dat;
option solver cplex;
solve;
display costo_totale, x;
```

Possiamo dare vari comandi, ad esempio per visualizzare le x significative:

```
ampl: display {i in I, j in J : x[i, j] > 0} x[i,j];
x[i,j] :=
A 3   10
A 4   40
B 2   50
B 3   20
C 1   10
C 2   10
;
```

Oppure, sfruttando le proprietà indicizzanti di display visualizzando i comandi come separati (perché non ci sono le parentesi):

```
ampl: display {i in I} sum {j in J} x[i,j] , O;
: sum{j in J} x[i,j]   O     :=
A          50          50
B          70          70
C          20          20
```

Possiamo vedere quanto vale l’espressione *origine* come segue:

```
ampl: display origine.body;
origine.body [*] :=
A  50
B  70
C  20
;
```

Inoltre, possiamo visualizzare la differenza tra le singole variabili:

```
ampl: display {i in I} origine[i].body - O[i];
(origine[i].body) - O[i] [*] :=
A  0
B  0
C  0
;
```

Similmente, possiamo avere i classici costrutti iterativi *for*, i costrutti condizionale *if-else, ecc.*

Ora ci concentriamo su un esercizio da fare da parte nostra → Distribuzione PC

![Image on page 76, not described yet](images/0220ee608c6a.webp)

![Image on page 76, not described yet](images/af8d76404115.webp)

![Image on page 76, not described yet](images/1c2fd99f971d.webp)

Il modello viene considerato nel file *pc.mod*:

```
set I; #stabilimenti - S
set J; #banche - B
param A{I}; #capacità produttive
param B{J}; #richieste
param W{I}; #costi produttivi
param C{I, J}; #costi
var x{I, J} integer >= 0;
minimize costo: sum{i in I, j in J}
(W[i] + C[i,j])*x[i,j];
s.t. produzione{i in I}: sum{j in J} x[i,j] <= A[i];
s.t. domanda{j in J}: sum{i in I} x[i,j] = B[j];
```

I dati invece seguono nel file *pc.dat*:

```
set I := it ch fr;
set J := bi uc av cs bc;
param A := it 10000 ch 20000 fr 10000;
param B := bi 7100 uc 3400 av 9700 cs 5200 bc 3050;
param W := it 220 ch 180 fr 200;
param C:
                  bi
                              uc
                                         av
                                                     cs
                                                                 bc :=
it
                  5.5
                              7.5
                                         6.9
                                                     8.0
                                                                 10.3
ch
                  15
                          14.3   13.0   16.4   5.0
fr
                  6.0
                              7.8
                                         6.3
                                                     6.8
                                                                 11.0
;
```

Il file *pc.run* segue qui:

```
reset;
model pc.mod;
data pc.dat;
option solver cplex;
solve;
display costo, x;
```

### Esercizi vari Metodo del Simplesso

*Domanda spesso posta nel gruppo*

- Perché il prof non si ferma subito con il simplesso?
- Io credo sia per un fatto di voler "rendere evidente" la cosa, quindi il fatto che individuando che è illimitato in un passaggio, continuerà a rimanere illimitato nel corso delle iterazioni. Dovrebbe essere ugualmente corretto fermarsi subito, ma ho visto che anche in altre sue correzioni lui ha un problema illimitato, ma avanza comunque e mostra con più passaggi che rimane come tale.

*Riferimento: Esercizio 4 delle dispense di esercizi risolti sul simplesso*

![Image on page 78, not described yet](images/79079c45f8d7.webp)

Riscriviamo in forma standard:

![Image on page 78, not described yet](images/ea6efe8d87fb.webp)

Iterazione (1) Base iniziale → B= \[x4, x5, x6\] ammissibile

![Image on page 78, not described yet](images/63cc521fd23c.webp)

1) F.C? → Sì

2) Ammissibile → Si

3) Ottima → Non so

4) Illimitata → Non so

5) Entra → Tra x1 , x2 scelgo x1(Bland)

![Formula, read automatically: 6) Esce → argmin{3/2 ,6/1 ,8/2} = arg{3/2} = x4](images/26e33348d734.webp)

Riportiamo il tableau in forma canonica eseguendo le operazioni di pivoting:

Iterazione (2) → B= \[x1, x5, x6\]

1) F.C? → Si

![Image on page 78, not described yet](images/10857cce3126.webp)

2) Ammissibile? → Sì

3) Ottima? → Non so

4) Illimitata → Non so

5) Entra? x2 l’unica variabile a costo ridotto negativo

![Formula, read automatically: 6) Esce? argmin{3/2/1/2, 9/2/1/2, 5/0} = arg{3} = x1](images/be3d6fcf2303.webp)

Iterazione (3) → B= \[x2, x5, x6\]

![Image on page 78, not described yet](images/34cdd9bb063d.webp)

1) F.C? → Si

2) Ammissibile? → Si

3) Ottima → Si (tutti i costi ridotti sono positivi)

![Formula, read automatically: zmin= −3 2 θ= −3 2 3 = −9 2 −5 2 −5](images/ec839722fea2.webp)

Alla fine:

![Formula, read automatically: z∗= −9 x1 ∗= 3 x3 ∗= 0 x2 ∗= 0 x5 ∗= 0 (1o vincolo saturo) x5 ∗= 3 (2o vincolo lasco) x3 ∗= 5 (3o vincolo lasco)](images/16f6cefa937a.webp)

Riferimento: Esercizio 8 delle dispense

![Image on page 79, not described yet](images/09c6fdf6da87.webp)

Simplesso e Bland (variabili ordinate come le colonne).

Riscriviamo in forma standard e passiamo prima all’uguaglianza introducendo le variabili di slack.

![Formula, read automatically: min −2x2 −3x2 + 12x3 s. t. x1 −x2 + 4x3 −x4 = −2 2x1 + 2x2 −6x3 + x5 = 4 x1 −x2 + x6 = 2 x1, x2, x3, x4, x5, x6 ≥0 x3 ≤0](images/97128d8f0243.webp)

Variabile negativa da considerare:

![Formula, read automatically: min −2x2 −3x2 + 12x3 x3 = −x3̂ x3̂ = −x3 ≥0 s. t. x1 −x2 −4 x3̂ −x4 = −2 2x1 + 2x2 + 6x3 + x5 = 4 x1 −x2 + x6 = 2](images/92aebfa6fc22.webp)

Dobbiamo avere i termini noti non negativi e si inverte segno alla prima uguaglianza:

![Formula, read automatically: min −2x2 −3x2 + 12x3 x3 = −x3̂ x3̂ = −x3 ≥0 s. t. −x1 + x2 + 4 x3̂ + x4 = −2 2x1 + 2x2 + 6x3 + x5 = 4 x1 −x2 + x6 = 2 x1, x2, x3̂, x4, x5, x6 ≥0](images/6490c38f22bc.webp)

Ora siamo in forma standard e grazie alle variabili di slack abbiamo una base ammissibile.

![Formula, read automatically: Iterazione 1 → B= \[x4, x5, x6\]](images/b006c814a82a.webp)

1) F.C.? → Sì

![Image on page 79, not described yet](images/b1d814d1ec7b.webp)

2) Ammissibile → Sì (se si parte da base ammissibile, si deve sempre rimanere in base ammissibile)

3) Ottima? → Non so

4) Illimitata? → Non so

5) Entra → Tra x1, x2, x3̂ scelgo x1 per Bland

![Formula, read automatically: 2 4 2](images/6ffc2f765bc9.webp)

6) Esce? arg min{− 1 , 2 , 1} = arg{2} = Abbiamo due variabili con lo stesso rapporto e, per Bland, tra x5, x6 scelgo x5

Iterazione 2 →B= \[x1, x4, x6\] → Si noti che con due variabili che corrispondevano a rapporto minimo, una entra ed una esce dalla base. In questo modo, ci aspettiamo la soluzione degenere e, come si vede, le colonne della matrice identità sono sparse diversamente.

![Image on page 79, not described yet](images/18029d92ecca.webp)

1) F.C? → Sì

2) Ammissibile? → Sì

3) Ottima? → Non so

4) Illimitata? → Non so

5) Entra? Tra x2 e x3̂ scelgo x2 (Bland)

![Formula, read automatically: 6) Esce? arg min{2 , 1 , −2} = 4 2 0 arg{2}: tra x4 e x1 scelgo x1](images/f9a2e9887286.webp)

Iterazione 3 →B= \[x4 x2 x6\] → Attenzione che 0 nei successivi rapporti si considera dato che, come detto, si ha a che fare con una soluzione degenere.

![Image on page 80, not described yet](images/121bff10a6c7.webp)

![Image on page 80, not described yet](images/00da7e20c3d8.webp)

1) F.C. ? Sì

2) Ammissibile? → Sì

3) Ottima? → Sì

4) Illimitata? → Non so

5) Entra? x3̂

![Formula, read automatically: 6) Esce? arg min{1 , 3 , 3} = arg{0} = x4 0 2 4](images/1adf19bf8c6e.webp)

Iterazione 4 → B= \[x3̂ x2 x6\] → Il rapporto con 0 non lo considero in quanto negativo e, come tale, esce dalla degenerazione.

1) F.C. ? Sì

![Image on page 80, not described yet](images/bacb178d0927.webp)

2) Ammissibile? → Sì

3) Ottima? → Sì

4) Illimitata? → Non so

5) Entra? x1

![Formula, read automatically: 6) Esce? arg min{−2 , 7 , 8} = arg {7} = x2 0 2 4 2](images/835a364fa1a0.webp)

Iterazione 5 → B= \[x3̂ x1 x6\]

![Image on page 80, not described yet](images/7723282097d4.webp)

1) F.C.? → Sì

2) Ammissibile → Sì

3) Ottima → Sì

![Formula, read automatically: z∗= −52 7 zmax = 52 7 x2 = 0 x3 7 x4 7 x1 = 2 ∗= 4 ∗= 0 (saturo) = x5 ∗= 0 (saturo)](images/32de33a29845.webp)

*Riferimento: Esercizio 12 delle dispense di esercizi risolti sul simplesso*

![Image on page 80, not described yet](images/c9e5cdb2cd4d.webp)

![Image on page 80, not described yet](images/1965347abfa1.webp)

Iterazione 1 → B= \[x5 x6 x7\]

1) F.C.? Sì

![Image on page 81, not described yet](images/3cef3452aa84.webp)

2) Ammissibile? Sì

3) Ottima? Non so

4) Illimitata? Non so

5) Entra? Tra x1 e x2 entra x1 (Bland)

![Formula, read automatically: 6) Esce? arg min {− −1 , 2 , 1} = arg{2}: tra x6 e x7 2 4 2](images/38ae1667ec81.webp)

scelgo x6

Iterazione 2 → B= \[x5 x1 x7\]

![Image on page 81, not described yet](images/6db749134b80.webp)

1) F.C.? Sì

2) Ammissibile? Sì

3) Ottima? Non so

4) Illimitata? Non so

5) Entra? Tra x2 e x4̂ (Bland) → x2

![Formula, read automatically: 6) Esce? arg min {2 , 1 , −2} = 4 2 0](images/288cd402f8c4.webp)

arg{2}: tra x5 e x1 scelgo x1 (Bland)

Iterazione 3 → B= \[x5 x2 x7\]

![Image on page 81, not described yet](images/18e518e8819b.webp)

1) F.C? → Sì

2) Ammissibile? Sì

3) Ottima? Non so

4) Illimitato? → La colonna di x4̂ è tutta negativa → Sì

![Formula, read automatically: ch̅ \< 0 e ciℎ̅̅̅̅ ≤0](images/12a2d3f3c0a3.webp)

08/11/2022: Dualità e Programmazione Lineare: Teoremi, regole di trasformazione, variabili e condizioni Come sappiamo, un problema PL consiste nel determinare il valore ottimo z∗ di una funzione obiettivo su un poliedro P. Normalmente, questo è stato formalizzato sulla base di questi passi:

- Si ipotizza vettore di punti x

![Image on page 81, not described yet](images/3158820a64b8.webp)

- Verifica x∈P e calcola cTx
- z∗ è il minimo tra tutti quelli calcolati

Il punto di partenza, qui, è il vettore x. Adesso ripensiamo il problema, partendo però da un valore w della funzione obiettivo. In pratica:

- Si ipotizza un valore della funzione obiettivo w

![Image on page 81, not described yet](images/6ea96b371cf8.webp)

- Verifica w≤cTx su P (quindi, che w sia lower bound per z∗), facendo variare x su tutto il poliedro P e facendo valere la condizione di prima
- w∗ è il massimo tra tutti quelli ipotizzati e verificati

Si noti che PL2 è un problema di programmazione lineare con una sola variabile w e un numero infinito di vincoli per tutti i punti di P. Vogliamo quindi trovare il massimo valore della variabile reale w che permetta di soddisfare tutti i vincoli w ≤ cTx, al variare di x in P.

![Image on page 82, not described yet](images/21555674f36d.webp)

![Image on page 82, not described yet](images/c466c7eab2b7.webp)

*Se* z∗*esiste finito,* z∗= w∗ (sulla base di n variabili, m vincoli, una variabile w). Infatti, se così non fosse, si violerebbe la disuguaglianza w∗≤cTx∗= z∗

Ciò significa che in corrispondenza del valore della soluzione ottima, avremo il valore massimo della funzione obiettivo.

Riassumendo: dato un problema di programmazione lineare min{cTx∶ x ∈ P}, è possibile associargli un problema di programmazione lineare max{w∶ w ≤ cTx, ∀ x ∈ P}. Sotto l’ipotesi che il primo problema ammetta ottimo finito, i valori ottimi delle funzioni obiettivo dei due problemi coincidono.

Vogliamo riscrivere il problema PL2 in forma maneggevole (meno vincoli, dato che per il momento ne ha un numero infinito).

Assumendo che PL1 ammetta soluzione di base ottima, avrà ottimo limitato e scriviamo i vincoli del problema per i soli punti corrispondenti ai vertici del poliedro, omettendo i vincoli con termine noto sicuramente ≤ al minimo del problema (in quanto il numero di vincoli è limitato dal numero di soluzioni di base).

Vogliamo trovare condizioni tali che ammetta l’introduzione di un limitato numero di variabili, dato che limitiamo il numero di vincoli (pur considerando che questo può essere molto elevato):

![Image on page 83, not described yet](images/7b4d1d114fcc.webp)

![Image on page 83, not described yet](images/db63c1750b4c.webp)

A livello esteso, i costi ridotti sono come segue (sapendo che sono in forma canonica funziona):

![Image on page 83, not described yet](images/0ed07a465411.webp)

Possiamo prendere il problema di PL e mettere il sistema in forma canonica ⇒xB= B−1b−B−1FxF Il valore della f.o. vale cB

![Formula, read automatically: T(B−1b−B−1FxF) + cF](images/ed85460a979e.webp)

TxF (non facendo comparire le variabili in base, con costo ridotto \< 0). Esisterà almeno una soluzione ottima di base a cui si converge.

I costi ridotti sono dati da quelli delle v. in base e quello delle v. fuori base ⇒c̅T= cT−cB

![Formula, read automatically: TB−1A](images/a6bbf7af74c8.webp)

Infine, il valore della f.o. è z∗= cB

![Formula, read automatically: TB−1b](images/9feb9da9f557.webp)

Sapendo questa equivalenza, avremo un insieme di condizioni necessarie:

- Il poliedro esiste ed esiste una base ottima con ottimo limitato

![Formula, read automatically: P≠0 ∧ z∗\> −∞⇒∃ cT≥cB TB−1A](images/20675cd8b0ae.webp)

- Esiste una soluzione ottima di base

![Formula, read automatically: w≤cTx, ∀x∈P , P≠0, z\> −∞](images/f16061148ebf.webp)

![Formula, read automatically: TB−1 = uT](images/18ab0e2f176e.webp)

- Esiste una base ottima ⇒∃ u∈Rm∶cB

Riassumendo, avremo che dalle condizioni a sinistra, ricavo quanto sta a destra.

![Image on page 83, not described yet](images/96dc6d8143d0.webp)

Le condizioni sono anche sufficienti: ∀ x∈P= {x: Ax= b, x≥0}

- ∃u∈Rm: uTA≤cT⇒uTAx≤cTx⇒uTb≤cTx (cioè, la base è lower bound della soluzione ottima) - ∃u∈Rm: w≤uTb⇒w≤uTb≤cTx (cioè, il valore della f.o. e la base sono lower bound della sol. ottima)

![Image on page 83, not described yet](images/62668f3f2dc7.webp)

![Image on page 84, not described yet](images/7dc606e9e2e8.webp)

Sapendo che:

![Formula, read automatically: w= maxw s. t. w≤cTx ∀x∈R w∈R](images/6e077fb0e92f.webp)

Allora (immagine di dx)

Quindi, essendo all’ottimo w = uTb, possiamo eliminare il primo vincolo e la stessa variabile w, ottenendo la formulazione equivalente:

![Image on page 84, not described yet](images/6ba1c806aa6c.webp)

![Image on page 84, not described yet](images/e614333c5e46.webp)

Il problema PL1 è composto da:

Il problema PL2 è composto da: 3n variabili x n vincoli m vincoli m variabili u

Il problema PL1 è il *problema primale,* mentre PL2 è il *problema duale*, dunque essi sono la *coppia* *primale/duale*. I problemi sono diversi, ma sono imparentati dal fatto di avere lo stesso valore della f.o. Ad ogni vincolo primale è associata una variabile duale e i vincoli duali possono essere scritti sapendo che ad ogni variabile primale è associato un vincolo duale. Quanto detto si formalizza come segue:

![Image on page 84, not described yet](images/405d2cf3b7b5.webp)

Diamo un’idea di calcolo, passo per passo, considerando il seguente esempio:

![Image on page 85, not described yet](images/6c9e36332593.webp)

Note:

- le variabili ui sono i termini noti 22 e 15 e, essendo duale, diventa max - la scrittura dei vincoli procede in colonna: per esempio, nel primo caso, avremo che u1 e u2 altro non sono che la prima colonna sotto 2x1; da cui il ≤2, che infatti è il coefficiente del numero detto
- similmente, anche gli altri due vincoli ragionano in colonna nel modo appena descritto

Possiamo dimostrare anche la *sufficienza* delle condizioni uTA≤cT e w≤uTb considerando una generalizzazione per rappresentare problemi primali che sono in qualsiasi forma.

![Image on page 85, not described yet](images/3ea249254606.webp)

Cerchiamo ora di capire sotto quali condizioni, più in generale, la catena di minorazioni può essere estesa a variabili primali non necessariamente ≥ 0 e a vincoli primali non necessariamente di uguaglianza. Scriviamo le componenti della prima minorazione cTx≥uTAx (cercando di mantenere i ≥); stiamo stabilendo *il verso delle variabili duali*.

![Image on page 85, not described yet](images/3f08654d00da.webp)

uTAx è uno scalare composto da una somma di fattori uTAjxj e, per riuscire a mantenere il rapporto di ≥, allora cTx= c1x1 + c2x2 + ⋯cnxn. Se ciascun fattore è ≥ all’omologo, così sarà anche la loro somma.

![Image on page 86, not described yet](images/246f4d24d75a.webp)

![Image on page 86, not described yet](images/e6a37aabc466.webp)

Ora dobbiamo mantenere la seconda minorazione, garantendo che uTAx≥uTb. Stiamo ora stabilendo il *segno delle variabili duali*

![Image on page 86, not described yet](images/45548045b5e9.webp)

Si considera lo stesso valore di prima, ma confrontato con somme diverse. Per ricavarlo, ciascun addendo deve essere uguale al corrispondente termine nella seconda somma. Se questo accade, si preserva la disuguaglianza.

![Image on page 86, not described yet](images/460000d7ef68.webp)

Riassumendo tutto questo, abbiamo ricavato un set di condizioni sufficienti affinché w≤cTx sia rispettata ∀x∈P. Possiamo generalizzare queste condizioni per ottenere il problema duale corrispondente, considerando *singolarmente* ciascun vincolo.

Si può dimostrare che queste condizioni sono anche necessarie e generalizzare le regole per ottenere il problema duale corrispondente ad un problema di programmazione lineare in forma generica.

(Importante)

![Image on page 87, not described yet](images/600799f8afdf.webp)

Queste regole valgono *partendo da un problema* *primale in forma di minimo*.

Quando ci sono problemi di max, si parta *dalla* *colonna di destra e si legga la tabella da destra a* *sinistra*.

In un problema primale di massimo:

- Una variabile primale ≥0 genera vincolo duale di ≤
- Un vincolo primale di ≤ corrisponde ad una variabile duale ≥0

Esempio di scrittura del problema duale:

![Image on page 87, not described yet](images/85679a9c1926.webp)

Note:

- I termini ui sono l’insieme dei termini noti (quindi, 4 termini noti con rispettivi coefficienti) - Come detto sopra, si ragiona a colonne, quindi:

1) abbiamo x1 nelle posizioni di u1 e u3 ≤10 (valore della prima colonna). Il segno è ≤ (in quanto passiamo da min a max e il ≥ diventa ≤ 2) abbiamo x2 rispetto a u1, u2, u4 ≤20 (valore della seconda colonna). Il segno è ≥ (in quanto passiamo da min a max e il ≤ diventa ≥) 3) abbiamo x3 libera (quindi, avremo = come segno) e si ragiona in colonna come prima.

- Si fissano i domini sulla base di tutto quanto appena visto

![Image on page 87, not described yet](images/c0a884425016.webp)

Viene da noi affrontato nelle slide:

![Image on page 88, not described yet](images/82e6bfad38b5.webp)

Note:

- I termini ui sono l’insieme dei termini noti (quindi, 2 termini noti con rispettivi coefficienti) - Come detto sopra, si ragiona a colonne, quindi:

1) abbiamo x1 nelle posizioni di u1 e u2 ≥1 (valore della prima colonna). Il segno è ≥ (in quanto passiamo da max a min e il ≤ diventa ≥) Avendo già descritto approfonditamente il funzionamento, simile rimane per i casi (2), (3), (4) - Si fissano i domini sulla base di tutto quanto appena visto

A seguito di questi due esempi/esercizi:

- se prendiamo il problema primale e ne scriviamo il duale, otterremo un altro problema duale - se poi prendiamo il problema duale risultato e ne scriviamo il duale a sua volta, otterremo il problema primale di partenza

![Image on page 88, not described yet](images/70642ecb4810.webp)

A conferma di quanto appena detto, introduciamo una serie di teoremi sulla dualità. Quanto appena descritto, è la *trasformazione duale doppia*.

Data una coppia di problemi, se il primo ammette soluzione ottima finita, anche l’altro ammette soluzione ottima finita e la soluzione è la stessa (in quanto, in base alle ipotesi discusse sopra, avremo che z∗= w∗, 88 quindi i valori delle f.o. coincidono). Tale idea è nota come *teorema della dualità forte* (questo sotto, per i problemi in forma generica)

Esso è normalmente usato alla fine degli esercizi di dualità in esame (come verifica; se le due f.o. hanno valore uguale sostituendo i loro valori, abbiamo conferma della presenza della soluzione ottima finita).

![Image on page 89, not described yet](images/d424c6181f23.webp)

![Image on page 89, not described yet](images/ce078ff92362.webp)

La dualità forte si applica *solo* se il problema primale ha soluzione ottima *finita*. Vogliamo però delle proprietà applicabili alle coppie primale-duale sapendo che uno dei due problemi è illimitato oppure impossibile.

Mantenendo la condizione di ammissibilità e rilassando la condizione di limitatezza della soluzione ottima del problema primale, si ha che: “Il valore della f.o. del duale è sempre ≤ rispetto al valore della f.o. del primale”.

Tale affermazione ha riscontro nel *teorema della dualità debole*.

![Image on page 89, not described yet](images/204d8343eb6a.webp)

![Image on page 89, not described yet](images/71627af5be6a.webp)

Come conseguenza, i valori delle soluzioni primale e duale si limitano a vicenda, ponendosi come bound l’uno dell’altro. In particolare:

- i valori ammissibili del duale sono un *lower bound* per il primale
- i valori ammissibili del primale sono un *upper bound* per il duale

Come si vede, poi, ammettono lo stesso valore in base alle considerazioni sopra.

![Image on page 90, not described yet](images/ea8326b3f54a.webp)

*Idea concreta rispetto a quanto appena descritto*:

Ammettiamo di avere un problema primale difficile e otteniamo un problema duale difficile anch’esso; supponiamo di avere una soluzione ammissibile e di conoscere almeno il valore della f.o (mettiamo 220). Quando abbiamo questo valore, sappiamo per certo che il valore della soluzione ammissibile non sarà più piccolo di 220.

![Image on page 90, not described yet](images/ce0954efc84b.webp)

### Dualità e Programmazione Lineare: Condizioni di ottimalità/complementarietà ed esercizi

Altro corollario: caso illimitato. Quando si ha una soluzione illimitata, dualmente non esiste un problema che genera una soluzione illimitata e, dunque, l’altro è inammissibile.

![Image on page 90, not described yet](images/c54be2b7b6e3.webp)

Dato che entrambi sono problemi di PL, sono possibili una serie di risultati (considerando però che valgono tutte le implicazioni precedenti, in particolare il teorema della dualità forte)

![Image on page 90, not described yet](images/ae5a9ba36ef4.webp)

Si ribadisce che le due implicazioni (i) e (ii) valgono solo nella direzione data. Esistono infatti casi di coppie di problemi primale-duale in cui entrambi i problemi sono inammissibili, come ad esempio:

![Image on page 91, not described yet](images/e9aee7db544a.webp)

(Non richiesto all’esame) → Interpretazione economica di coppie di problemi primale-duale (pagg. 15/16 dispense)

I teoremi della dualità possono essere utilizzati per definire delle condizioni di ottimalità per una coppia primale-duale che possano essere impiegate operativamente, per determinare l’ottimalità di soluzioni disponibili o per derivare degli algoritmi risolutivi per problemi di ottimizzazione.

Data una coppia di problemi primale/duale e due vettori x̅, u̅ ∈Rn in qualsiasi forma, anche se x̅ non è soluzione di base. Ciò serve a trovare l’ottimo di un problema nella forma {min/ max cTx: Ax= b, x∈R}

![Image on page 91, not described yet](images/6024853b9e3b.webp)

I teoremi della dualità forniscono delle *condizioni di ottimalità*, al fine di determinare l’ottimalità di soluzioni o risolvere problemi di ottimizzazione.

![Image on page 91, not described yet](images/755ab57a274c.webp)

Le condizioni possono essere estese a coppie di problemi in qualsiasi forma, non fanno nessuna assunzione sul tipo di soluzioni ammissibili e possono essere applicate, ad esempio, anche a soluzioni NON di base. In alcuni casi, queste condizioni possono essere sfruttate per calcolare la soluzione ottima di un problema di programmazione lineare, come nel seguente esempio:

![Image on page 91, not described yet](images/9c10b8843f13.webp)

Scriviamo il duale del problema:

![Formula, read automatically: min7u1 + 20u2 s. t. u1 + 2u2 = −3 2u1 + u2 = 0 u1 + u2 = −1](images/81cec992fc43.webp)

u1 libera, u2 libera

La presenza di soli vincoli di uguaglianza e di sole variabili libere suggerisce l’applicazione diretta delle condizioni di ottimalità primale duale, impostando un sistema di equazioni lineari contenente i due vincoli del primale (di uguaglianza), i tre vincoli del duale (variabili primali libere ⇒ vincoli del duale di uguaglianza) e il vincolo di uguaglianza tra la f.o. primale e f.o. duale.

Si ottiene pertanto il seguente sistema con 6 equazioni in 5 incognite:

![Image on page 92, not described yet](images/398ec77ceab6.webp)

Si può pertanto applicare un qualsiasi metodo per la soluzione di sistemi di equazioni lineari. Si ottengono così, per le variabili primali e duali, dei valori corrispondenti a soluzioni ammissibili che verificano la dualità forte, e che sono, quindi, ottime.

Applicando un qualsiasi metodo per la soluzione, troveremo infinite soluzioni come segue. x3 è grado di libertà e, fissandolo ad un qualsiasi valore arbitrario, tutte le soluzioni sono ottime ed ammissibili:

![Image on page 92, not described yet](images/df56ad510918.webp)

(Si consideri, a livello generale, che il numero di gradi di libertà di un sistema rappresenta la sua varianza, ovvero il numero di variabili indipendenti necessarie per determinare completamente lo stato del sistema. In questo contesto indica semplicemente “le variabili che fissate mi danno certi valori e risolvono il sistema sulla base delle condizioni presenti”.

Sostituiamo l’uguaglianza delle funzioni obiettivo con altre equazioni con le stesse implicazioni.

Nel caso di vincoli di non uguaglianza/variabili non libere, valgono le condizioni di ortogonalità/condizioni di complementarietà primale duale (CCPD)/scarti complementari:

![Image on page 92, not described yet](images/2b6b37f8f43a.webp)

(Si chiama condizione di ortogonalità in quanto il prodotto dei vettori è 0).

I valori delle f.o. devono essere uguali e, partendo da un problema prima e duale:

- il vettore delle variabili primali è ortogonale al vettore delle variabili duali
- il vettore delle variabili duali è ortogonale al vettore delle variabili primali

In quanto x, u ottime ⇒ x, u ammissibili primale e duale e possiamo scrivere:

![Image on page 92, not described yet](images/b51946e9afa1.webp)

In quanto ottime ⇒uTb= cTx Per la dualità forte ⇒uTb= uTax= cTx

Le due disuguaglianze sopra riportate devono pertanto essere rispettate necessariamente all’uguaglianza:

![Image on page 92, not described yet](images/5864de56c59f.webp)

In merito alla sufficienza, dalle condizioni di ortogonalità si ricava uTb= cTx:

![Image on page 92, not described yet](images/2a25f9ef19a5.webp)

Abbiamo quindi due soluzioni x e u ammissibili primale e duale, rispettivamente, i cui valori delle funzioni obiettivo coincidono. Le due soluzioni sono ottime, date tutte le condizioni.

![Image on page 93, not described yet](images/87b1bfd5d235.webp)

Vedendo tutti gli addendi, ciascuno è ≥0 e la loro somma è = 0.

Dunque, ogni addendo è = 0, sulla base di m equazioni (e vale l’ortogonalità)

![Image on page 93, not described yet](images/0ab64dec0412.webp)

Quanto dicono queste condizioni è che: “possedendo una soluzione ottima primale/duale, sicuramente il vincolo primale/duale è soddisfatto all’uguaglianza”.

L’insieme di condizioni estese di complementarietà primale-duale è quella dell’immagine seguente (estensibile a coppie primale-duale in qualsiasi forma). Le condizioni possono essere sfruttare per verificare se una soluzione data sia ottima senza usare algoritmi specifici (es. metodo del simplesso).

![Image on page 93, not described yet](images/9ed4932dfbcf.webp)

Se il problema primale è in forma standard, le condizioni 3 e 4 non sono da considerarsi, perché già contente nell’ammissibilità primale (dato che uT(Ax−b) = 0 è soddisfatta ∀ u∈Rn, poiché abbiamo Ax= b per le soluzioni ammissibili primali.

In questo modo, sfruttiamo queste condizioni per verificare l’ottimalità di soluzioni senza usare algoritmi appositi come il simplesso.

![Image on page 94, not described yet](images/5b0c2a77850f.webp)

Per verificare se la soluzione è ottima dobbiamo verificare che sia una soluzione primale ammissibile e che sia possibile trovare una soluzione del problema duale che sia ammissibile e in scarti complementari con la soluzione primale data.

![Image on page 94, not described yet](images/d3abc05c1274.webp)

In questo caso, sostituisco i valori di x1 = 0, x2 = 6, eseguo le somme algebriche e verifica sia ≥ al termine noto

![Image on page 94, not described yet](images/429f9a7e9622.webp)

Quanto si vede a lato è quanto visto nella lezione precedente: si prendono i termini noti (ui), poi si risolve per colonne e si pongono tutti i vincoli del caso (in questo problema, tutti ≥0) 1) Applico CCPD (Condizioni Complementarietà Primale-Duale)

Quello che si deve fare è prendere gli ui e moltiplicarli alle variabili xi poste all’uguaglianza, sia per il problema primale che per il duale.

Attenzione che si considerano i vincoli se il risultato tra parentesi se ui oppure xi è già moltiplicato per qualcosa \> 0.

I primi tre sono quelli primali:

- u1(x1 + 2x2 −7) = 0 ⇒0 + 12 −5 ⇒u1(5) = 0 (u1 deve essere uguale a 0, prima condizione) - u2(2x1 −x2 + 6) = u2(0 −6 + 6) ⇒u2(0) (Il risultato tra parentesi vale già 0, quindi non posso dedurre condizioni di complementarietà \[cioè, che u2 valga un numero che mi azzeri il risultato\]) - u3(−3x1 + 2x2 −8) = u3(0 + 12 −8) ⇒u3(4) = 0 ⇒u3 = 0 (u3 deve essere uguale a 0, seconda condizione)

I secondi due sono quelli duali all’uguaglianza posti a 0 e moltiplicati per la corrispondente variabile primale:

- (u1 + 2u2 −3u3 −2)x1 = 0 ⇒(u1 + 2u2 −3u3 −2)0 = 0 (non deduco condizioni di complementarietà per i motivi detti sopra)

![Formula, read automatically: - (2u1 + u2 + 2u3 + 1)x2 = 0 ⇒(2u1 + u2 + 2u3 + 1)6 ⇒2u1 −u2 + 2u3 = −1 (terza](images/a4e9d1cce980.webp)

condizione)

2) Sistema di tutte le disuguaglianze che derivano da CCPD e dalle condizioni di ammissibilità duale In pratica, prendiamo i valori di ui trovati in precedenza

![Image on page 94, not described yet](images/cbc007756eec.webp)

e la condizione duale trovata. Poi, per rendere valida l’uguaglianza, sostituiamo i valori che abbiamo (quindi,

![Formula, read automatically: u1, u3 = 0, u2 = 1](images/d460f58bec9f.webp)

3) Verifica ammissibilità duale (quindi, se vale rispetto al dominio del duale e se vale numericamente rispetto alle disuguaglianze del problema duale).

Nello specifico, significa che:

- I valori di u1, u2, u3 sono dentro ai loro domini
- Quando sostituisco u1, u2, u3 rispetto i valori che hanno dentro i vincoli duali

![Image on page 95, not described yet](images/a848d434e55a.webp)

Correttamente, u è ammissibile duale.

4) Conclusioni

![Image on page 95, not described yet](images/fa8fa12827a4.webp)

Scarti complementari → Si è dimostrata la condizione di ortogonalità precedentemente detta.

![Image on page 95, not described yet](images/7da199c2c170.webp)

Per verificare se la soluzione proposta è ottima dobbiamo verificare che sia una soluzione primale ammissibile e che sia possibile trovare una soluzione del problema duale che sia ammissibile e in scarti complementari con la soluzione primale data.

Il problema dirà “Enunciare le CCPD e usarle per dimostrare che x1 = 9, x2 = −5, x3 = 0 è ottima”. (Si può enunciare anche solo coi prodotti scalari, ma non solo con la condizione di uguaglianza della f.o.) 1) Verifica ammissibilità primale

![Image on page 95, not described yet](images/b99e74f0bee8.webp)

Come prima, vado a sostituire i valori di x1, x2, x3 nelle disuguaglianze e verifico se sono rispettate tutte le disuguaglianze (ammissibilità).

2) Passaggio al duale

![Image on page 96, not described yet](images/ff5115aab82a.webp)

Ora, passiamo alla funzione di minimo considerando i 4 termini noti come ui, prendendo xi in colonna rispetto a ciascuno, ponendo il dominio duale (considerando il passaggio min-max, ≤ diventa ≥ e viceversa).

3) Applicazione delle condizioni di complementarietà primale-duale (CCPD)

Esaminiamo i vincoli di ammissibilità primale:

![Image on page 96, not described yet](images/896c127dbf4a.webp)

Nei casi visti sopra, a parte u1 su cui, per i ragionamenti di sopra, non si hanno informazioni, per gli altri abbiamo che, nel caso dei vincoli di uguaglianza, non si possono imporre condizioni di complementarietà (perché avendo già l’uguaglianza, è inutile andare a mettere =0)

Esaminiamo i vincoli di ammissibilità duale:

- u1 + 2u2 + u3 + u4 = 2 → Vero per ammissibilità duale (perché è già in forma di uguaglianza,

![Formula, read automatically: infatti (u1 + 2u2 + u3 + u4 −2)x1 = 0) - (u1 −u2 + 2u3 + u4 −1)x2 = 0 ⇒(u1 −u2 + 2u3 + u4 −1)(−5) ⇒u1 −u2 + 2u3 + u4 = 1](images/e0831204810d.webp)

(seconda condizione)

- u2 −u3 + 2u4 = 0 → Vero per ammissibilità duale (perché è già in forma di uguaglianza, infatti

![Formula, read automatically: (u2 −u3 + 2u4 −0)x3 = 0)](images/2c51ba93a079.webp)

4) Sistema delle equazioni da CCPD e da ammissibilità duale

Andiamo ora a sostituire tutto sulla base di tutte le osservazioni precedenti:

![Image on page 96, not described yet](images/11b25f72400c.webp)

L’unica soluzione che soddisfa tutti i nostri vincoli (soddisfa alcune equazioni di ammissibilità duale e soddisfa gli scarti complementari)

5) Verifica ammissibilità duale

La soluzione duale trovata:

![Image on page 96, not described yet](images/ffc5774b10bb.webp)

Per capire se soddisfa i vincoli, letteralmente, andiamo a sostituire tutti gli ui e verifichiamo se i valori di ui rispettano i domini iniziali. Se ciò accade, passiamo tranquillamente alle conclusioni.

![Image on page 97, not described yet](images/1b468e683dcb.webp)

Dunque, i valori dele funzioni obiettivo sono uguali, pertanto sono entrambe ammissibili e in scarti complementari.

### Laboratorio 5 – Scenari modello distribuzione PC, esempi scripting, esempio modello primale/duale

Ripartendo dall’esercizio del modello dei PC, consideriamo una serie di scenari:

![Image on page 97, not described yet](images/6d6dc5b591e9.webp)

![Image on page 97, not described yet](images/5bf797ee28d7.webp)

Il file *pc.mod* viene modificato come segue:

```
set I; #stabilimenti – S
set J; #banche – B
param A{I}; #capacità produttive
param B{J}; #richieste
param W{I}; #costi produttivi
param C{I, J}; #costi
var x{I, J} integer >= 0;
param stab_bil symbolic in S; #Per mettere ‘it’ all’interno delle
variabili
param bil1;
param bil2;
minimize costo: sum{i in I, j in J}
(W[i] + C[i,j])*x[i,j];
s.t. produzione{i in I}: sum{j in J} x[i,j] <= A[i];
s.t. domanda{j in J}: sum{i in I} x[i,j] = B[j];
#Introduciamo i due vincoli di bilanciamento aggiuntivi
#Inseriamo ‘it’ perché è parte di un insieme, ma è una stringa
#Per fare in modo che AMPL non dipenda dal tipo stringa,
#inseriamo un parametro simbolico “stab_bil”, tale che
#non venga visto solo come numero
s.t. bilan1: sum{j in J} x[stab_bil, j] >= 0.25 *
     sum{i in I, j in J} x[i, j];
#Attenzione che, a livello di insieme, deve essere escluso ‘it’
s.t. bilan2{i in I: i != ‘it’}: sum{j in J} x[‘it’, j] >= 0.30 *
     sum{j in J} x[i, j];
```

La modifica del file *pc.dat* avviene come segue, introducendo anche i parametri:

```
set I := it ch fr;
set J := bi uc av cs bc;
param A := it 10000 ch 20000 fr 10000;
param B := bi 7100 uc 3400 av 9700 cs 5200 bc 3050;
param W := it 220 ch 180 fr 200;
#param :    w  a :=
#it
                220  10000
#ch
                100  20000
#fr
                200  10000
param C:    bi   uc   av   cs   bc :=
it
                5.5  7.5  6.9  8.0  10.3
ch
                15
                         14.3   13.0   16.4   5.0
fr
                6.0  7.8  6.3  6.8  11.0
;
param stab_bil := ‘it’;
param bil1 := 0.25;
param bil2 := 0.30;
```

Aggiorniamo includendo dei controlli di scripting all’interno del file *PC.run*, al fine di aggiungere una modifica alla variabile di bilanciamento e l’elenco delle forniture esclusive. Lo facciamo introducendo le direttive di scripting accennate nella lezione precedente.

```
Reset;
model pc.mod;
data pc.dat;
option solver cplex;
solve;
display costo, x;
display {crème in I, j in J: x[crème,j]>0}  x[crème,j];
display {crème in I} (produzione[i].body, A[i]);
printf “\n\n*** IPOTESI **\n”;
let bil2 := 0.40;
solve;
display {i in I} (produzione[i].body, A[i]);
#Produrre un elenco che permetta di individuare i casi in cui una
#banca riceve forniture da un solo paese.
Printf “\n\n*** ELENCO FORNITURE ESCLUSIVE **\n”;
for {j in J, crème in I: x[crème,j]>0} {
      printf “%12s → %12s: %8.2f / %8.2f %c\n”, crème, j, x[crème,j], B[j],
if(x[crème,j]==B[j]) then ‘*’ else ‘’;
}
```

A titolo di completezza, inserisco anche gli altri punti, presenti già nel file zip soluzione del prof, giusto per vedere anche gli altri punti e ragionarvi nel caso lo si ritenga opportuno.

```
#Visualizzare l’utilizzo delle capacità produttive per paese
printf “\n\n* * * P U N T O   3 * * *\n”;
printf “\nSITUAZIONE FORNITORI\n”;
for {crème in S} {
      printf “%12s: %8.2f / %8.2f : %6.2f\%\n”, crème,
                        produzione[i].body, capacita[i],
                        produzione[i].body/capacita[i]*100;
}
#Conviene, nell’ipotesi 2, potenziare di 5000 unità la produzione in
#Cina, al costo di 4.000 euro?
printf “\n\n* * * P U N T O   4 * * *\n”;
let bilan2 := 0.40; #considero lo scenario 2
printf “\n\nSCENARIO CON CAPACITA’ PRODUTTIVA CINESE AUMENTATA DI 5000
UNITA’\n”;
option solver_msg 0;
solve;
#deve essere dichiarato fuori dall’if: param old_fo;
let old_fo := costo_totale;
let capacita[‘Cina’] := capacita[‘Cina’] + scen4_aumento_produzione;
solve;
printf “\ncosto passa da %12.2f a %12.2f: \
            risparmio %12.2f - %12.2f = %12.2f\n”,
            old_fo, costo_totale, old_fo – costo_totale,
            scen4_aumento_costo, old_fo – costo_totale – scen4_aumento_costo;
if old_fo-(costo_totale + scen4_aumento_costo) < 0 then { printf “NON “; }
printf “CONVIENE!\n\n”;
printf “\nSITUAZIONE FORNITORI\n”;
for {crème in S} {
      printf “%12s: %8.2f / %8.2f :  %6.2f\%\n”, crème,
                        produzione[i].body, capacita[i],
                        produzione[i].body/capacita[i]*100;
}
#Tornare alla situazione senza bilanciamenti e studiare gli effetti della
#diminuzione (a intervalli di 6 euro) del costo di produzione in Italia
#(diminuzione massima di 40 euro), indicando in quali casi in Italia la
#produzione complessiva supera quella della Francia
printf “\n\n* * * P U N T O   5 * * *\n”;
printf “\n\nCALCOLO EFFETTI COSTI ITALIA\n”;
let bilan1 := 0.00;
let bilan2 := 0.00;
let diminuzione_max := 40;
let diminuzione_step := 6;
for { diminuzione in 0..diminuzione_max by diminuzione_step }
{
      let costo_produzione[‘Italia’] := costo_produzione[‘Italia’] –
diminuzione;
      printf “\nCosto produzione Italia %8.2f (- %8.2f)\t”,
            costo_produzione[‘Italia’], diminuzione;
      solve;
      printf “\tcosto: %12.2f, Italia: %8.2f, Francia: %8.2f”,
                        costo_totale,
                        produzione[‘Italia’].body,
                        produzione[‘Francia’].body;
      if ( produzione[‘Italia’].body > produzione[‘Francia’].body ) then
            printf “\t\tSUPERATO!”;
      else
            printf “\t\tNON SUPERATO”;
      let costo_produzione[‘Italia’] := costo_produzione[‘Italia’] +
diminuzione;
}
} # not infeasible
```

Ora consideriamo un esempio di problema primale/duale e verificare quanto fatto nella lezione di ieri (attenzione che non sono 1000 Kg di gianduia, ma di cacao, corretto brutalmente da me):

![Image on page 100, not described yet](images/7b12d5687dc3.webp)

![Image on page 100, not described yet](images/b394411c96e4.webp)

Associamo la modellazione e i corrispondenti problemi primale/duale. Partiamo dal problema primale. Creiamo il file *mixOpt2.mod* come modello generale di implementazione, utile ovviamente per risolvere anche questo problema (nel caso del problema delle creme è comunque adatto), comunque molto simile al modello di mix ottimo di produzione:

```
set PRODOTTI; #I
set RISORSE; #J
param prezzo{PRODOTTI}; #p{I}
param consumo_risorse{RISORSE, PRODOTTI}; #A{J,I}
param disp{RISORSE}; #d{J}
var x{PRODOTTI}; #x{I}
maximize ricavo: sum{j in PRODOTTI} prezzo[j] * x[j];
s.t. v_disp{i in RISORSE}:
      sum{j in PRODOTTI} consumo_risorse[i,j] * x[j]
      <= disp[i];
Listiamo il file mixOpt_creme.dat per il modello in uso e un file mixOpt_duale.run;
set PRODOTTI := fondente gianduia;
set RISORSE := zucchero cacao lavoro;
param prezzo := fondente 24 gianduia 14;
param consumo_risorse :   fondente
                                               gianduia :=
zucchero
cacao
lavoro
;
param disp := zucchero 1200 cacao 1000 lavoro 700;
```

Segue il file .run:

```
reset;
option solver cplex;
model mixopt2.mod;
data mixopt_creme.dat;
solve;
display ricavo, x;
```

Scriviamo ora il problema duale nel file *duale.mod*:

```
set PRODOTTI;
set RISORSE;
param prezzo{PRODOTTI};
param consumo_risorse{RISORSE, PRODOTTI};
param disp{RISORSE};
var u{RISORSE} >= 0; #per il duale, si deve inserire ui
minimize costo: sum{i in RISORSE} disp[i]*u[i]; #costo relativo ad ui
s.t. convenienza{j in PRODOTTI}:
      sum{i in RISORSE} consumo_risorse[i,j]*u[i] >= prezzo[j];
#dualmente, nel primale si considera la disponibilità (≤ ), qui il prezzo (≥)
```

Modifichiamo di conseguenza il file .run precedente aggiungendo quest’ultima implementazione e visualizzando come sono fatti i singoli vincoli a livello numerico/quantitativo.

```
Reset;
model mixOpt2.mod;
data mixopt_creme.dat;
solve;
display ricavo, x;
display v_disp.dual, v_disp.body; #valore della variabile duale associata ad un
vincolo
reset;
model duale.mod;
data mixOpt_creme.dat;
solve;
display costo, u;
display convenienza.body, prezzo;
```

Possiamo visualizzare il valore della variabile duale associata ad un vincolo, aggiungendo *.dual*, sul file *.run* precedente:

```
display v_disp.dual, v_disp; #valore della variabile duale associata ad un
vincolo
```

Proviamo a variare la disponibilità di una risorsa nel duale direttamente da linea di comando, aumentando di 1 la disponibilità di zucchero:

```
ampl: let disp[‘zucchero’] := disp[‘zucchero’]+1;
```

Risolvendo il problema, la funzione obiettivo aumenta di 6.4; per ogni unità di zucchero che aggiungo, guadagno in più esattamente il valore della variabile duale.

In particolare, se nel calcolo della soluzione ottima, non si ha una variazione del vettore b particolarmente elevata, le variabili duali sono ancora ottime e si ha un incremento della f.o. commisurato alle variabili 101 presenti. ui è la variazione in unità della f.o. e indica di quanto aumenta il ricavo se aumentiamo di un’unità la risorsa i, cioè *quanto siamo disposti a spendere per ottenere un’unità aggiuntiva di risorsa i*: ui viene definito *prezzo ombra* della risorsa *i*.

Se aumento o diminuisco il valore di una certa risorsa, a livello economico si verifica, date le precedenti considerazioni, questa per quanto piccola si riflette sulla f.o. in quantità proporzionale alla variabile duale.

### Problemi di ottimizzazione su reti di flusso e algoritmi per il problema dei cammini minimi

Premessa: Algoritmo di Dijkstra (richiamato dal prof per questa parte, da me esteso per avere una totale chiarezza dei concetti). Esempio d’uso e riferimento di questa parte: https://www.freecodecamp.org/news/dijkstras-shortest-path-algorithm-visual-introduction/

L’algoritmo è basato sui *grafi*¸ quindi strutture dati che rappresentano connessioni tra coppie di elementi, in cui ciascuno è identificato come nodo e le connessioni tra questi sono gli archi. Sono facilmente trasponibili a scenari reali, per esempio per rappresentare attività/persone e strade/percorsi che le collegano. Tra i grafi, ci sono:

- quelli indiretti (per ogni coppia di nodi connessi, i nodi vanno da un nodo ad un altro in entrambe le direzioni)
- quelli diretti (per ogni coppia di nodi connessi, è possibile andare da un nodo ad un altro in una specifica direzione)
- quelli pesati (in cui ogni arco ha un peso/costo che rappresenta una distanza/tempo)

L’algoritmo di Dijkstra permette di trovare il cammino più breve da un nodo (chiamato nodo sorgente) a tutti gli altri. In particolare:

- inizia al nodo scelto come sorgente e analizza il grafo per trovare il cammino più corto tra quel nodo e tutti gli altri nel grafo
- tiene traccia della distanza attualmente più breve da ogni nodo a quello sorgente e aggiorna questi valori quando trova un cammino più breve (inizialmente fissato ad ∞, poi aggiornato)
- una volta trovato il cammino più corto tra nodo sorgente ed un altro nodo, il nodo è marcato come visitato e viene aggiunto al percorso
- il processo continua finché tutti i nodi del grafo non siano stati aggiunti al percorso

Problema: Non funziona in caso di costi negativi, dato che lavora solo per grafi con pesi positivi (questo perché, quando si marca un nodo visitato, si perde il conto del peso totale e si ha difficoltà a gestirlo). Molti problemi di ottimizzazione combinatoria possono essere modellati ricorrendo ai grafi.

Consideriamo i *problemi di flusso di costo minimo*, con un esempio:

![Image on page 103, not described yet](images/025f5b3137b8.webp)

Lo modelliamo matematicamente tramite un grafo. Siano:

- G = (N, A) un grafo i cui nodi corrispondono alle centrali e gli archi corrispondono ai collegamenti tra le centrali
- ∀ v∈N: bn= dv−pv (richiesta del nodo v; differenza tra la domanda che la centrale deve soddisfare e l’offerta di energia che è in grado di generare)
- nodi domanda (richiesta bi\> 0, la centrale deve far arrivare energia da altre centrali)
- nodi offerta (richiesta bi\< 0, la produzione in eccesso deve essere convogliata verso altre centrali) - nodi transito (richiesta bi= 0, se la domanda e l’offerta di energia si equivalgono)

Le variabili decisionali sono definite sugli archi del grafo relative alla quantità xij sull’arco (i, j) ∈A. Si usa il seguente modello (che potrebbe essere risolvibile col simplesso essendo xij continue):

![Image on page 103, not described yet](images/5bfcbca3c235.webp)

Descrivendo i pezzi di questo modello:

- La f.o. minimizza il costo complessivo e i vincoli xij definiscono il *flusso ammissibile* sulla rete.
- Il primo insieme di vincoli è il *vincolo di bilanciamento dei nodi* e assicura che la differenza tra flusso entrante ed uscente da un nodo v sia pari alla richiesta del nodo stesso.
- Il secondo insieme di vincoli rappresenta la *capacità degli archi*, quindi la quantità che può fluire in ogni arco

Il modello presentato può essere generalizzato come *problema del flusso su reti di costo minimo* (*MCF – min cost flow*), per modellare vari problemi di questa natura.

Disponiamo di un modello PL e rappresentiamo il modello di flusso di costo minimo come segue (grafo e vincoli, con relativa matrice E dei vincoli).

Se trascuriamo i vincoli di capacità degli archi, il modello di flusso di costo minimo presenta i seguenti vincoli, scritti per esteso:

![Image on page 104, not described yet](images/a4a43f237216.webp)

![Image on page 104, not described yet](images/e6e95c93f5e8.webp)

![Image on page 104, not described yet](images/53768f181d1c.webp)

Nella matrice abbiamo una colonna per ogni arco (i, j) ∈A e una riga per ogni nodo v∈N. Per ogni colonna ci sono esattamente +1 e−1, dato che il flusso xij contribuisce al flusso di due soli nodi, sapendo che viene aggiunto al bilanciamento del flusso di nodo entrante e viene sottratto al bilanciamento del flusso di nodo uscente. Se la somma di tutti i bi è pari a 0, pur non avendo la matrice rango massimo, allora si sa che si ha una *rete di flusso bilanciata*.

Consideriamo invece il caso di variabili xij *discrete* (non risolvibile con il metodo del simplesso, in quanto non compatibile con i problemi di interezza), considerando ad esempio dei beni che circolano sulla rete ma non divisibili (es. container, automobili, frigoriferi, passeggeri, etc.). Come risolverlo?

![Image on page 104, not described yet](images/154e9b81f651.webp)

Riprendiamo vincoli e relativa matrice:

![Image on page 104, not described yet](images/5ef1761849ee.webp)

![Image on page 104, not described yet](images/ea8bba5c1bb3.webp)

Caratteristiche:

- È una matrice di incidenza (matrice che descrive il grafo indicando quali collegamenti arrivano a quali vertici, che inserisce 1 dove l’arco esce, −1 dove l’arco entra, 0 altrimenti)
- Questo suggerisce che il flusso xij su ogni arco contribuisce ad essere aggiunto/sottratto al bilanciamento
- La somma delle righe è il vettore nullo (non è di rango massimo): det(E) = 0
- Si dimostra che ρ(E) = \|N\| −1 \[sfrutta: un +1 e un −1 per colonna\]
- Ammissibile ⟺∑ bi i∈N = 0 (rete bilanciata, il sistema delle equazioni di flusso ha soluzione)

Enunciamo questa proprietà:

![Image on page 104, not described yet](images/f891d77aca45.webp)

Matrici con tale proprietà si dicono *matrici totalmente unimodulari* (TU) (quindi, una matrice per cui ogni matrice quadrata non singolare è unimodulare, quindi determinante ∈{−1, 0, 1}).

Quindi, la matrice relativa ai vincoli di bilanciamento di flusso è TU.

Con B sottomatrice quadrata di rango massimo di E (meno una riga). Si ha:

![Formula, read automatically: - (B−1)i,j= (−1)i+jdet(Bji)](images/4a48c52305f7.webp)

det (B) → calcolo di ogni elemento della matrice inversa tramite rimozione della j-esima riga/i-esima colonna e quindi E è TU (per forza, dato che la base rimarrà lì dentro) - B−1 è intera (componenti in {0, +1, −1}

Sapendo che: xB= B−1b, xF= 0, il prodotto scalare sarà intero. Di conseguenza, una soluzione di base del sistema Ex= b, rappresentante i vincoli di bilanciamento di flusso è ottenuta come si vede:

![Image on page 105, not described yet](images/53e0bcf6dee7.webp)

Quindi, tutte le soluzioni di base avranno coordinate intere, essendo le variabili in base ottenute dal prodotto di una matrice intera per un vettore intero, con le variabili fuori base = 0 (sapendo che per ottenere una base B bisogna sempre escludere una riga di E, pari ad un vincolo ridondante nella rete di flusso).

Dunque, vale il successivo teorema:

![Image on page 105, not described yet](images/01e958b72456.webp)

Risolvendo il problema intero col simplesso (*applicabile solo quando le variabili sono reali*), troviamo una soluzione ottima di base *a coordinate intere* (ottenuta grazie alle proprietà di TU), ma se ne trova solo una tra quelle possibili.

Se bv∈{0,1} ∀v∈N, posso risolvere con il metodo del simplesso.

![Image on page 105, not described yet](images/023049816df2.webp)

Si noti che, comunque, anche aggiungendo vincoli di capacità agli archi, la TU della matrice dei vincoli si conserva; per questo motivo, possiamo in modo equivalente utilizzare lo stesso modello con variabili reali (basata sul fatto che i vincoli siano interi).

### Il problema del cammino minimo, Algoritmo Label Correcting per problema cammino minimo e Generico: Correttezza e Convergenza,

### Albero e grafo dei cammini minimi

Uno dei problemi classici sui grafi è il *problema del cammino minimo*, organizzando un flusso sulla rete tale che un’unità corrisponda allo scambio di energia (entrante ed uscente). Cambia solamente il vettore dei termini noti. Dato un grafo, troviamo il costo minimo con queste variabili decisionali:

![Image on page 105, not described yet](images/f13b146a441b.webp)

Il problema viene visto come particolare problema di flusso (quindi, come problema PL) e le variabili xij selezionano un insieme di archi a costo minimo. Essendo queste un flusso unitario, si vuole realizzare un percorso che permetta di modellare il costo minimo per evitare di pagare in f.o.; in questo modo, prendiamo il problema visto come variabili continue (grazie alla proprietà TU della matrice dei vincoli), quindi risolvibile col simplesso:

![Image on page 106, not described yet](images/6ac24e1eff09.webp)

![Image on page 106, not described yet](images/61864909e8e8.webp)

Grazie alla TU della matrice e per il fatto che la soluzione ottima non avrà mai flussi superiori ad 1, xij∈Z+ e si scrive quanto appena detto.

L’obiettivo è sfruttare la teoria della dualità in PL per trovare un algoritmo più efficiente del simplesso (che ha complessità esponenziale); passiamo quindi al duale del problema del cammino minimo (per risolverlo in tempo polinomiale).

Riconsideriamo la matrice dei vincoli del problema originale (in cui ogni nodo ha dei vincoli π e ricordando che questa è+ TU). Il problema duale del cammino minimo è scritto nel riquadro sotto la matrice.

![Image on page 106, not described yet](images/047a73e13e94.webp)

In particolare, notiamo che i vincoli sono esattamente gli stessi e, quindi, *per il teorema della dualità forte* *hanno la stessa soluzione partendo* *dalla f.o.*

Le variabili duali sono libere in quanto associate a vincoli di uguaglianza e ogni vincolo ha solo due variabili (che sono associate agli archi). In particolare, i valori πi sono detti *etichette/labels* del nodo i (in generale, comunque, si intendono le variabili duali).

Se, in corrispondenza di etichette ammissibili, riusciamo a costruire una soluzione del problema primale) che sia ammissibile primale e con ugual valore della f.o. (oppure in scarti complementari con π), allora avremmo ottenuto una soluzione ottima per il problema.

![Image on page 106, not described yet](images/8e5368829155.webp)

Un algoritmo molto semplice che permette di ottenere delle etichette ammissibili è questo a destra, detto *label correcting/LC* perché procede correggendo iterativamente le etichette che non soddisfano il vincolo duale:

Assegniamo un valore arbitrario a πs, che sarà uguale a 0 (cioè, eliminiamo una variabile, rendendolo ridondante) e il predecessore p(s) e p(v) fissati a valori nulli. Questo permette di mettere a 0 un’etichetta (magari quella del nodo sorgente), le altre a +∞ e di capire il percorso dei nodi raggiunti, selezionando un insieme di archi. Fissare un πi= 0 corrisponde ad eliminare il vincolo di bilanciamento e non farla comparire più nel problema duale.

Il ciclo si può descrivere con: “Finché esiste un arco tale che il corrispondente vincolo duale non è soddisfatto, correggi l’etichetta facendo in modo il vincolo sia rispettato all’uguaglianza e aggiorna il nodo corrispondente”.

Consideriamo un esempio e le sue iterazioni (letteralmente, itero e trovo tutti i percorsi possibili con relativo costo e termino quando tutti gli archi soddisfano i vincoli duali):

![Image on page 107, not described yet](images/bcdf55b3af63.webp)

![Image on page 107, not described yet](images/306e5f5779b3.webp)

![Image on page 107, not described yet](images/32d144d335be.webp)

![Image on page 107, not described yet](images/5104b9fec323.webp)

Costo:

Cammino:

![Image on page 107, not described yet](images/be9ff1906170.webp)

![Image on page 107, not described yet](images/af572f901373.webp)

![Image on page 107, not described yet](images/5a1dd736fe86.webp)

Come si ragiona:

Per ogni iterazione, considero di raggiungere un qualsiasi arco con costo minimo che mi permette di raggiungerlo; di fatto a questo algoritmo basta esaminare tutte le etichette e “sperare” di raggiungerle tutte.

Ciò viene evidenziato a lato.

Il cammino minimo si trova considerando tutti i puntatori dall’ultimo al primo nodo.

Vogliamo abbassare il costo delle etichette ad ogni passaggio (queste rappresentano, infatti, i cammini minimi).

La soluzione ammissibile duale è data dall’algoritmo label correcting; ora verifico che siano ottime. Per farlo, sfrutto le proprietà del problema duale.

La soluzione primale si ottiene sulla base di xij= 1 sul cammino \[A, B, C, E, F\] se p(j) = 1, 0 altrimenti ). Così facendo troviamo un cammino verso A sfruttando i puntatori di tutti i predecessori partendo dal nodo destinazione d. La soluzione duale ha costo 9; per dualità forte, le soluzioni sono ottime, dato che problema primale/duale hanno la stessa soluzione.

![Image on page 107, not described yet](images/1f06eb22cfcc.webp)

Dimostriamo la correttezza dell’algoritmo (usando le CCPD), cioè che trova effettivamente il cammino minimo. Prima diamo questo lemma:

![Image on page 108, not described yet](images/c4675b5993aa.webp)

*Descrivendo la dimostrazione a parole*:

All’inizio delle iterazioni, esistono al più due nodi compreso il nodo origine, con predecessore 0 e costo nullo. Alla fine della prima iterazione, abbiamo un successore di s, avendo due etichette π0 e πw suo successore. Tra queste, esiste un cammino, in questo momento con un costo 0 e con il giusto predecessore.

![Image on page 108, not described yet](images/b474e7cda1be.webp)

Nel caso induttivo (k\> 1), se πv\< +∞, esiste un cammino tra tutti i nodi con un predecessore per ognuno e un costo πv:

All’iterazione k+ 1, e con arco (i, j), esiste certamente un

![Image on page 108, not described yet](images/648eedeaa418.webp)

arco πj= πi+ cij, con un costo determinato dal predecessore πi con un costo πj. Questo afferma che esista un cammino minimo partendo dal predecessore.

Ciò conclude la dimostrazione; dimostriamo l’opposto.

Assumendo che l’algoritmo termini, esiste un nodo v con un cammino P da s verso v (serve per capire se, partendo da un nodo, riesca ad individuare un cammino generico, aggiornando l’etichetta con un valore finito).

Per assurdo, πv= +∞; al termine dell’algoritmo, π ammissibile e, per ogni arco, sono rispettati i vincoli duali e, quindi, esiste un cammino del tipo:

![Image on page 108, not described yet](images/20567ecf3ea9.webp)

Quindi, otteniamo una somma finita e, sicuramente, avrò un’etichetta finita, ricostruita tramite i predecessori e, quindi, l’algoritmo termina e funziona (dato che πs= 0)

Problema: L’algoritmo label-correcting generico, in alcuni casi, *non termina* (anche in caso di *ciclo di* *lunghezza negativa*). Nell’esempio che segue, si ha proprio un ciclo (evidenziato). Quindi, in presenza di cicli di costo negativo, l’algoritmo non converge.

![Image on page 109, not described yet](images/7dffc31a8398.webp)

![Image on page 109, not described yet](images/710d60d8ff86.webp)

![Image on page 109, not described yet](images/f48354a097c6.webp)

![Image on page 109, not described yet](images/e77ae9744d29.webp)

In pratica, arriva un punto in cui si crea un ciclo dato che il predecessore/successore è costantemente migliore e non esce mai convergendo (banalmente, il cammino minimo avrà un nodo che compare almeno due volte). L’esempio del ciclo è quello a lato. Uso l’algoritmo LC generico solo quando sono sicuro che non esistono cicli di lunghezza negativa (in tali casi, l’algoritmo converge in un numero finito di iterazioni).

Consideriamo il caso in cui non esistono cicli di costo negativo.

- Ad ogni iterazione, un’etichetta diminuisce strettamente (almeno una, finché l’algoritmo itera) - Le etichette finite indicano il costo di un cammino ammissibile, non posso diminuire indefinitamente: πj≥c(P∗) \> −∞
- πj rimane sempre a +∞ se j non raggiungibile

Quindi, senza cicli negativi (e assumendo cij razionali; se fossero numeri reali, la convergenza non sarebbe garantita, in quanto continuando a togliere ci avviciniamo al valore senza mai raggiungerlo), si avrà convergenza in un numero finito di iterazioni (prima o poi finisce).

Osservazione → Senza cicli negativi, un cammino minimo contiene al più \|N\| −1 archi (cioè, avrò sempre un cammino un albero aciclico ma non un ciclo \[dato che tracciamo il predecessore\]).

La complessità computazionale senza cicli negativi ha:

- come numero max di iterazioni N−1 etichette da +∞ a costo minimo
- +∞: possiamo usare un upper bound M̅ per il costo massimo
- sia M̲ un lower bound per il costo minimo
- ogni iterazione costa O(\|A\|), dove A è il numero di archi

Senza cicli negativi, l’algoritmo LCG (Label Correcting Generico) converge in O((\|N\| −1) (M̅ −M̲ \|A\|) (numero di nodi moltiplicato al numero di diminuzioni che posso fare).

È quindi possibile stabilire un limite superiore M̅, un limite inferiore M̲ per il costo del cammino minimo da dal nodo sorgente s ad un qualsiasi nodo j:

![Image on page 109, not described yet](images/a0ea468cddc5.webp)

- max costo P ammissibile M̅

![Image on page 109, not described yet](images/377f9f195f60.webp)

- min costo P ammissibile M̲

L’algoritmo ha complessità *pseudopolinomiale*, cioè un algoritmo la cui complessità temporale nel caso peggiore è polinomiale rispetto al valore numerico dell’input (non al numero di input).

Infatti, la complessità dipende da M̅ −M̲, a sua volta dipendente dai costi sugli archi, che sono parametri (e non dimensione) del problema. Tale differenza potrebbe essere molto elevata e, di conseguenza, la convergenza potrebbe essere molto lenta.

Riassumendo → ritrovo una soluzione ammissibile sapendo che esiste sempre un cammino tra sorgente e 109 destinazione, ricostruibile con la catena dei predecessori e costruisco una soluzione primale ammissibile (bilanciata) ottima (per la dualità forte, applicabile in quanto usato per PL con variabili continue).

Queste osservazioni completano la discussione di correttezza dell’algoritmo, individuando quindi un cammino minimo da un nodo origine s ad un nodo destinazione d.

![Image on page 110, not described yet](images/c64b3c028879.webp)

Consideriamo invece il caso in cui, partendo dalla stessa origine, cambia la destinazione (in generale, cambia la funzione obiettivo, ma non cambiano i vincoli; quindi, partendo da un qualsiasi nodo, non cambia il raggiungimento tramite cammino).

Esponiamo quindi la coppia di modelli primale-duale relativa all’albero dei cammini minimi (dove sta max è il problema duale, quello sopra come prima è il classico cammino minimo):

![Image on page 110, not described yet](images/219c3718dddd.webp)

In particolare, i vincoli dei due problemi duali sono esattamente gli stessi e, di conseguenza, *lo stesso* *algoritmo label correcting fornisce delle etichette ammissibili duali, per tutte le possibili destinazioni del* *cammino minimo.*

![Image on page 111, not described yet](images/fdb2f8af8591.webp)

In generale, qualsiasi sia il nodo, si costruisce un cammino ottimo grazie al teorema della dualità forte, applicabile a qualsiasi cammino dato che è ricostruibile con i predecessori e con costo uguale a π. Quanto a lato formalizza e completa quanto appena detto.

Per ogni nodo, come si vede da immagine, si ha un solo genitore e si costruisce, di fatto, una struttura gerarchica (albero orientato). Quanto segue è l’*albero dei cammini minimi* del problema dato, che rappresenta *uno* dei possibili cammini di costo minimo. Nella figura che segue, sono note in rosso anche le etichette ottime. L’albero rappresenta *una sola* delle possibili soluzioni ottime.

![Image on page 111, not described yet](images/0b1a58079d1d.webp)

Risolvendo il problema del cammino minimo attraverso la teoria della dualità, è possibile ricavare *tutti* i cammini minimi da un nodo sorgente verso un altro nodo (*grafo dei cammini minimi/shortest path tree*).

![Image on page 111, not described yet](images/0bac18adde07.webp)

Se io costruisco un cammino minimo usando solo archi del grafo dei cammini minimi, sto costruendo una soluzione ammissibile primale che è in scarti complementari con una soluzione ammissibile duale, quindi ottima. In questo modo, siamo certi di avere un cammino minimo. In particolare, sappiamo essere una soluzione ammissibile, valenti le condizioni CCPD.

Nella figura che segue, il grafo dei cammini minimi è dato dai soli archi non tratteggiati:

![Image on page 111, not described yet](images/f5cc75087d22.webp)

![Image on page 111, not described yet](images/53efac57cec4.webp)

![Image on page 111, not described yet](images/d060a49af4f2.webp)

### Algoritmo di Bellman-Ford: Convergenza, Correttezza, Complessità. Esempi  111 applicativi e Cammini Minimi con massimo numero di archi/hop

L’algoritmo label correcting generico presenta una complessità pseudo-polinomiale. Ciò è dovuto al fatto che non possono essere fatte assunzioni sull’ordine nel quale gli archi vengono controllati e le relative etichette aggiornate. In effetti, dando sistematicità ai controlli e agli aggiornamenti è possibile tenere sotto controllo il numero di iterazioni; tuttavia, non abbiamo garanzia che converga sempre (solo in assenza di cicli negativi, non avendo ordine definito).

Un algoritmo che non va avanti ad iterare per sempre e serve a dare un ordine è l’algoritmo di Bellman-Ford, presentato come segue (complessità O(N∗A)):

![Image on page 112, not described yet](images/6d63b01d50ad.webp)

Viene fatto un numero di iterazioni pari al numero N di nodi ed effettua un controllo sugli archi

A/aggiornamento (salvando il precedente); il controllo viene fatto sistematicamente su tutti gli archi. Ad ogni iterazione si controllano le etichette duali su tutti gli archi. Se usciamo dall’algoritmo, abbiamo trovato le etichette stabili oppure avendo aggiornato almeno un’etichetta (esiste almeno un ciclo negativo).

Come trovare un ciclo negativo

Le condizioni per trovare un ciclo con Bellman-Ford:

- arrivo alla fine delle iterazioni e vedo che le etichette non sono stabili (cioè, è stato fatto almeno un

```
aggiornamento);
```

- ripercorro la catena dei predecessori e mi accorgo che ritorno su un nodo che avevo già attraversato

*Domanda spesso posta nel gruppo*

- Occorre mettere la spiegazione di tutti i passaggi per gli algoritmi dei grafi (come si vede negli appelli di esempio)?
- Si; si parla apposta di "giustificare" i passi dell'algoritmo in una tabella. Anche perché, logicamente, si fa capire che quello che si sta facendo non piove dal cielo.

Rispetto all’algoritmo label correcting generico, l’algoritmo di Bellman-Ford:

- presenta una nuova condizione di arresto (che permette all’algoritmo di individuare dei cicli negativi)
- il numero di iterazioni è limitato dal ciclo for esterno. Come vedremo, nonostante tale utile limitazione, se si esce con *not flag\_aggiornato*, le etichette finali sono ottime.

![Image on page 112, not described yet](images/38a0ebcaf840.webp)

Organizziamo le iterazioni in forma tabellare, per seguire il corretto ordine degli archi e aggiornamento delle etichette. Qui riportiamo il valore di π e del nodo predecessore.

![Image on page 113, not described yet](images/04979381f281.webp)

(Attenzione a controllare sempre la riga dell’iterazione precedente)

Per esempio:

- Iterazione (1)

![Image on page 113, not described yet](images/56a4d42138e1.webp)

- Iterazione (2)

![Image on page 113, not described yet](images/da2b90507306.webp)

Le etichette ammissibili duali con le quali ho finito mi permettono di ottenere gli alberi contenuti nel grafo dei cammini minimi. Visualizziamo alberi e grafo (quest’ultimo ottenibile con il rispetto dei vincoli duali):

L’albero è dato seguendo a cascata tutti i

![Image on page 113, not described yet](images/dcb296127f6d.webp)

predecessori (quindi, dall’ultima iterazione guardo tutti i nodi precedenti e collego).

Il grafo invece è dato dai vincoli di uguaglianza (xij= 1); quindi è dato sempre *almeno dagli stessi nodi* *dell’albero ed eventualmente altri che* *hanno stesso costo minimo (più percorsi* *che mi portano ad avere sempre lo stesso* *costo minimo finale)*

Per trovare gli altri archi del grafo dei cammini minimi, ci segniamo le etichette ottime (quelle in rosso). Partendo da questo, considero per ogni etichetta ottima tutti i costi che sono ≤ a quelli che ho già (dunque, non aggiungono costo rispetto a quelle ottime). Vengono quindi aggiunti due collegamenti, quelli che partono da D e da E. *Considero semplicemente etichette che hanno costo* ≤ *rispetto alle etichette ottime.* *In generale, il grafo dei cammini minimi viene dato da tutti e soli i cammini minimi; per questo, spesso e* *volentieri, può coincidere con l’albero dei cammini minimi.*

Inoltre, in presenza di un grafo con numero massimo di archi/hop, questo *non rappresenta* tutti e soli i cammini minimi vincolati (nel senso che, semplicemente, avremo altri cammini minimi aumentando il numero di archi e il grafo li rappresenta tutti; con un limite massimo *non è possibile*).

Per dimostrare convergenza, complessità e correttezza dell’algoritmo ci si basa sulla seguente proprietà:

![Image on page 113, not described yet](images/fbcdd9f53a63.webp)

Quanto enuncia concretamente questa proprietà a lato è che, in un certo momento, consideriamo il cammino minimo con n archi; ad esempio, se consideriamo un cammino minimo πF= 11 (nodi A, C, F), avremo che questo è minimo quando si hanno esattamente 2 archi.

Quindi, magari con 3 archi ce ne sta un altro, con 1 un altro ancora, etc.

In questo modo, ho aggiornato tutte le volte in cui ho davvero *un arco un più*, avendo quindi il miglior 113 cammino con k (ottimo nel caso in cui abbia applicato “bene” l’algoritmo fino ad ora).

Prendiamo un grafo in cui abbiamo due casi (capendo perché funziona)

1) Senza cicli negativi, cammino minimo ha al più \|N\| −1 archi ⇒ *flag\_aggiornato* rimane *false* entro iterazione ℎ= \|N\| (vuol dire quindi che non si ha un ciclo e uscirei certamente prima di N) 2) Con cicli negativi *flag\_aggiornato* diventa *true* all’iterazione ℎ= \|N\| (un ciclo negativo individuato seguendo a ritroso i puntatori a partire da uno dei nodi con etichetta aggiornata); di fatto, di certo esisterà un ciclo e quindi si ferma ad N diventando vero.

Inoltre, si avrà complessità polinomiale, con aggiornamenti dei nodi in tempo costante e numero di controlli pari al numero di archi;

![Image on page 114, not described yet](images/79c4a16e3e2a.webp)

Quando descritto sopra si può tradurre con: “A prescindere dal grafo, comunque trova un cammino minimo e, a prescindere, trova sempre un ciclo negativo quando questo sia presente”.

![Image on page 114, not described yet](images/67699e6e2927.webp)

![Image on page 114, not described yet](images/4a3176d9dc99.webp)

![Image on page 114, not described yet](images/94a710fb11ea.webp)

Attenzione che ha senso controllare i nodi di tutte le iterazioni (cioè, tutto in riga) quando effettivamente si ha un aggiornamento di almeno un nodo (conviene segnarselo in una colonna a lato); altrimenti, se non si hanno cambiamenti, implicitamente significa che la situazione non migliora e posso non controllare, scrivendo già su tutta la colonna il costo trovato.

Un esempio di nodi aggiornati che vado a segnare (mi basta quindi controllare i nodi uscenti rispetto ai nodi che si sono aggiornati):

![Image on page 114, not described yet](images/96c2359f5036.webp)

Si noti che, essendoci un cammino minimo composto dal massimo numero di archi (5, cammino da A a F), solo all’iterazione ℎ = 6 si ha la convergenza delle etichette.

Segniamo l’albero dei cammini minimi (giallo) e grafo dei cammini minimi (verde); nel qual caso, come si vede, coincide.

![Image on page 115, not described yet](images/b1c4067800ad.webp)

![Image on page 115, not described yet](images/fe69def7903f.webp)

Si fa notare come, ad ogni iterazione, sia inutile verificare le condizioni per gli archi uscenti da nodi le cui etichette non vengono aggiornate.

Pertanto, è possibile migliorare l’efficienza computazionale media andando a memorizzare, ad ogni iterazione, la lista dei nodi le cui etichette vengono aggiornate (lista *Aggiornati*).

All’iterazione successiva basterà controllare gli archi che escono da nodi aggiornati.

L’algoritmo è identico al precedente, con la sola aggiunta della lista *Aggiornati*.

Cammini minimi con al più ℎ̅ archi (situazioni utili, nel concreto, es. nelle reti di telecomunicazione) - Fermarsi all’iterazione ℎ= ℎ̅ (esempi, definiti anche con cicli negativi)

- Cammini individuati saltando alla riga precedente
- Alberi e grafi dei cammini minimi non sono definiti (etichette non necessariamente ammissibili)

![Image on page 115, not described yet](images/bfb9a0878367.webp)

![Image on page 115, not described yet](images/7890f44d3005.webp)

![Image on page 116, not described yet](images/3d9e9158da02.webp)

![Image on page 116, not described yet](images/18c829b32d61.webp)

![Image on page 116, not described yet](images/91f48ae44b92.webp)

![Image on page 116, not described yet](images/dd12a1fe0aae.webp)

Nell’esempio a lato, ci sarebbe un cammino minimo, ma non è valido in quanto considera 4 archi e non 3; in generale, la logica è che, guardando i predecessori, siamo sempre in grado di capire il cammino minimo verso qualsiasi destinazione

Un cammino minimo è A/B/C/D/E, che però ha 4 archi. Queste sono etichette ammissibili duali, ma non per questo problema. Il cammino minimo considera, come detto, a lato, di partire dall’ultima iterazione, trovare il predecessore e diminuire di 1 (da 3 diminuisco a 2, da 2 diminuisco ad 1).

![Image on page 116, not described yet](images/3b201b494a37.webp)

In generale, *nel caso si risolva un problema di cammino minimo con un massimo numero di hop, non si può* *parlare di albero dei cammini minimi.* Per lo stesso motivo, non si può neanche definire un grafo dei cammini minimi in presenza di un massimo numero di hop. Infatti, il grafo dei cammini minimi, anche se costruito sulla base delle etichette ottenute limitando il numero di iterazioni, e anche se queste etichette implicano dei cammini con un numero corretto di archi, NON rappresenta tutti e soli i cammini minimi vincolati: alcuni cammini sul grafo potrebbero superare il limite di archi.

Vediamo un altro esempio:

![Image on page 117, not described yet](images/f6c8047cd512.webp)

![Image on page 117, not described yet](images/77537b2b9575.webp)

L’algoritmo ha terminato con *flag\_aggiornato = true* (perché ad ogni iterazione, la colonna Aggiornati riporta almeno un nodo modificato), pertanto esiste un ciclo negativo.

Tale ciclo è individuato partendo dal nodo F (uno dei nodi) che ha subito un aggiornamento all’ultima iterazione, e procedendo a ritroso attraverso i predecessori; come si vede, un nodo è ripetuto.

![Image on page 117, not described yet](images/275b79fcafd3.webp)

Il ciclo negativo si evidenzia sopra in rosso.

La correttezza degli algoritmi label correcting (tra cui l’algoritmo di Bellman-Ford) si basa sul seguente principio di ottimalità, tramite un algoritmo di programmazione dinamica (se un cammino è minimo, lo sono tutti i sottocammini, poi ricomponibili tramite un algoritmo bottom-up):

![Image on page 117, not described yet](images/18a9200505ea.webp)

Grazie a questo, sappiamo che i cammini minimi si mantengono ottime nelle sottoistanze del problema, secondo il principio noto in programmazione dinamica come *principio di ottimalità*.

Nel qual caso (citato a puro livello di completezza e chiarezza logica), sappiamo che nella pratica se non abbiamo un cammino di costo minimo, ne esisterà sicuramente uno di costo inferiore:

![Image on page 117, not described yet](images/3c35856fe491.webp)

### Tutorato (1) del prof: Esercizi di programmazione lineare

![Image on page 118, not described yet](images/6ff74eb13746.webp)

xij: pacchi da inviare da i∈{1,2,3} dal paese j∈{T, K} yij: variabile binaria che vale 1 se aereo parte da i a j

![Formula, read automatically: min 10x1T+ 12x1K+ 15X2T+ 14X2T+ 53T+ 25x3K s. t.](images/21010dc4f489.webp)

10x1T+ 5x2T+ 14x3T≥2500 //(richieste minime puzzle Tanzania) 4x1T+ 12x2T+ 2x3T≥3000 //(richieste minime orsacchiotti Tanzania) 15x1T+ 7x2T+ 16x3t≥1400 //(richieste minime trenini Tanzania) 10x1K+ 5x2K+ 14x3T≥2100 //(richieste minime puzzle Kenya) 4x1K+ 12x2K+ 2x3T≥2400 //(richieste minime orsacchiotti Kenya) 15x1K+ 7x2K+ 16x3t≥1300 //(richieste minime trenini Kenya) x1T+ x1K≤220 //(disponibilità pacchi centro 1 Tanzania/Kenya) x2T+ x2K≤240 //(disponibilità pacchi centro 2 Tanzania/Kenya) x3T+ x3K≤260 //(disponibilità pacchi centro 3 Tanzania/Kenya)

Introduco la variabile binaria per i costi fissi e modifico la f.o.

Devo fare in modo che non parta l’aereo se non attivo il paese.

![Formula, read automatically: Min10x1T+ 12x1K+ 15X2T+ 14X2T+ 53T+ 25x3K + 500(y1T+ y1K) + 300(y2T+ y2K) + 400(y3T+ y3K)](images/f92db0f2e3e3.webp)

L’attivazione vale:

![Formula, read automatically: //yij∼xij xij≤Myij, ∀i∈{1,2,3}, ∀j∈{K, T}](images/5cdb30defc29.webp)

Non serve dimensionare per forza bene M; basta dire “costante sufficientemente grande”; non sarebbe *del* *tutto* sbagliato dire M→ +∞

Per modellare “il centro 2 che ha al massimo un aereo a disposizione”, usiamo le variabili.

![Formula, read automatically: y2T+ y2K≤1](images/297c58f2af9e.webp)

Il vincolo che “parta al massimo un aereo a destinazione” è già contenuto nell’attivazione (e non sarebbe necessario)

![Formula, read automatically: yij≤1](images/143966ca8f42.webp)

Io posso *decidere* se prendere la penalità o meno: w= 1 se prendo la penalità di 1000 euro, 0 altrimenti

La variabile ha impatto sulla f.o., infatti aggiungerò 1000w.

Se io decido di pagare le penalità, allora modifico il vincolo di puzzle della Tanzania:

![Formula, read automatically: 10x1T+ 5x2T+ 14x3T≥2500 + 500(1 −w)](images/83c50b92d2f4.webp)

Se w= 0, pago la penalità e sono libero di inviare 2500 pacchi

Se w= 1, non pago la penalità invio almeno 3000 pacchi

Il seguente vincolo sarebbe ridondante, perché modella la stessa cosa:

![Formula, read automatically: 10x1T+ 5x2T+ 14x3T≥3000(1 −w)](images/e84ce9c97841.webp)

![Formula, read automatically: Domini: xij∈Z+, yij∈ Z+, w∈{0,1}](images/86e8f63b7f08.webp)

![Image on page 119, not described yet](images/18ca1a543c3d.webp)

xij: \# confezioni del gusto i∈{L, F, C}, j∈{1,2,3,4} xF1 ≥10 //almeno 10 confezioni di cuori di cioccolato fondente

![Formula, read automatically: min30(xL1 + xL2) + 50(xF1 + xF3) + 40(xC2 + xC3 + xC4)](images/eaff0067aa5d.webp)

Queste confezioni devono soddisfare una richiesta minima; \# di kg che arriva allo stabilimento 1 ≥ 900

Con le variabili decisionali che ho, non ho la possibilità di modellare il problema correttamente.

![Formula, read automatically: yij](images/56cacf6ae7d4.webp)

k: \# di confezioni di gusto i∈{L, F, C} per la forma j∈{1,2,3,4} per lo stabilimento k∈{1,2,3} Devo legare le variabili:

![Formula, read automatically: xL1 = yL1 2 + yL3 1 + yL2 3](images/277d65ed381a.webp)

Questo sarebbe evitabile; non mi interessa lo stabilimento, ma semplicemente acquistare le richieste minime.

![Formula, read automatically: 70xL1 ∗0.03 + 70xF1 ∗0.03 + 0.05 ∗50(xL2 + xC2) + 0.02 ∗100(xF3 + xC3) + 0.01 ∗200(xC4) ≥3 ∗](images/2d81db0f8f73.webp)

900 (moltiplico la forma per il peso) (cioccol. Latte \>= 500); non serve per forza avere una variabile a 3 indici

### Tutorato (2) del prof: Esercizi di programmazione lineare, Simplesso, CCPD

![Formula, read automatically: 70xL1 ∗0.03 + 0.05 ∗50xL2 ≥500 + 100 + 100 0.03 ∗70xF1 + 0.02 ∗100xF3 ≥100 + 500 + 100 0.05 ∗50xL2 + 0.02 ∗100xC3 + 0.01 ∗200xC4 ≥100 + 100 + 500](images/2a474712e826.webp)

wj: variabile logica che vale 1 se acquisto la forma j∈{1,2,3,4}, 0 altrimenti

Questo comporta una modifica della f.o., dato che aggiungeremo:

![Formula, read automatically: 200(w1 + w2 + w3 + w4)](images/f8a721182194.webp)

Per attivare le variabili abbiamo bisogno di un vincolo di big-M (sapendo che vale per il cioccolato e, quando questo vale 0, pretrattiamo rispetto alla singola forma; questo giustifica la somma:

![Formula, read automatically: xL1 + xF1 ≤Mw1 xL2 + xF2 ≤Mw2 xF3 + xL3 ≤Mw3 xL4 ≤Mw4](images/0f3f3702a07b.webp)

“prima della spedizione negli stabilimenti, le praline acquistate sono pretrattate su linee diverse a seconda della forma, indipendentemente dal gusto”

![Formula, read automatically: w1 + w2 + w3 + w4 ≥3](images/2169ed42c98e.webp)

Se non rifornisco uno stabilimento, non sono costretto a dover rispettare le quantità di richiesta minima. Dal punto di vista specifico, ogni stabilimento non ha le stesse richieste; quindi, dovremmo associare più variabili binarie per ognuno.

Per esempio, introduciamo: z= 0 se produco in stabilimento, 1 se non produco in stabilimento

In questo modo, andiamo ad introdurre in funzione obiettivo −900z dato che non rispettiamo genericamente la richiesta minima; tuttavia, occorre indicizzarla. z= 1 se non produco in stabilimento i∈{1,2,3}, 0 altrimenti

Vincolo di attivazione se scegliessi un certo stabilimento, legando le singole variabili

![Formula, read automatically: z1 −z2 −z3 = 3 −z](images/81172eac8666.webp)

Occorre aggiungere il non rispetto delle richieste minime prima:

![Formula, read automatically: 70xL1 ∗0.03 + 0.05 ∗50xL2 ≥500z1 + 100z2 + 100z3 0.03 ∗70xF1 + 0.02 ∗100xF3 ≥100z1 + 500z2 + 100z3 0.05 ∗50xL2 + 0.02 ∗100xC3 + 0.01 ∗200xC4 ≥100z1 + 100z2 + 500z3](images/307ecc125b00.webp)

La f.o. è correttamente:

![Formula, read automatically: min30(xL1 + xL2) + 50(xF1 + xF3) + 40(xC2 + xC3 + xC4) + 200(w1 + w2 + w3 + w4) + 15000z](images/7ef99a987f80.webp)

Aggiungiamo i domini:

![Formula, read automatically: xij∈Z+, z∈{0,1}, zi∈{0,1}, wi∈{0,1}](images/5e5a6e87e6d6.webp)

![Image on page 121, not described yet](images/96bcec0c21f5.webp)

![Formula, read automatically: F. STD x2 = −x2̂, x2̂ ≥0 minx1 −x2̂ −x3 s. t. x1 + 2x2̂ + x3 = 2 x1 −2x2̂ + x3 = 2 x1 −2x2̂ −x3 −x4 = 2 x1, x2̂, x3, x4 ≥0](images/43385bbf3c3b.webp)

| Column 1 | x 1 | x 2̂ | x 3 | x 4 | z | b̅ |
| --- | --- | --- | --- | --- | --- | --- |
| −z | 1 | −1 | −1 | 0 | −1 | 0 |
|  | 1 | 2 | 1 | 0 | 0 | 2 |
|  | 1 | −2 | −1 | −1 | 0 | 2 |

In rosso l’elemento di pivot. Seguono i passaggi:

| x 1 | x 2̂ | x 3 | x 4 | z | b̅ | Column 7 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | −1 | −1 | 0 | −1 | 0 |  |
| 1 | 2 | 1 | 0 | 0 | 2 |  |
| 1 | −2 | −1 | −1 | 0 | 2 |  |
|  |  |  |  |  |  |  |
| x 1 | x 2̂ | x 3 | x 4 | z | b̅ |  |
| 0 | −3 | −2 | 0 | −1 | −2 | R 0′ ⇐ R −R 0 1 |
| 1 | 2 | 1 | 0 | 0 | 2 |  |
| 1 | −4 | −2 | −1 | 0 | 0 | R 2′ ⇐ R −R 2 1 |
|  |  |  |  |  |  |  |
| x 1 0 1 1 | x 2̂ 0 0 1 | x 3 −1/2 0 1/2 | x 4 3/4 −1/2 1/4 | z −1 0 0 | b̅ −2 2 0 | R 0′ ⇐ R + 3R 0 2 R 1′ ⇐R −2R\_2′ 1 R′ ⇐R /4 2 2 |

F.C? x1, x2̂? Si Ottima Non so

Entra → x3

![Formula, read automatically: Esce argmin{0 , 0} = x2̂](images/9f0b777d440c.webp)

| x 1 | x 2̂ | x 3 | x 4 | z | b̅ |
| --- | --- | --- | --- | --- | --- |
| 0 | 1 | 0 | 1 | −1 | −2 |
| 1 | 0 | 0 | −1/2 | 0 | 2 |
| 0 | 2 | 1 | 1/2 | 0 | 0 |

F.C.? Si Amm? Si Ottima Sì

![Formula, read automatically: x1 ∗= x2 = 0 x3 ∗= 0, zmin = 2 ∗= 2 x2 ∗= 0 x4](images/135a6b2f56bb.webp)

![Image on page 122, not described yet](images/1ff766fb8ac4.webp)

| x 1 | x 2 | x 3 | x 4 | x 5 | x 6 | z | b̅ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | -2 | -1 | 0 | 0 | 0 | -1 | 0 |
| 3 | 1 | -4 | 1 | 0 | 0 | 0 | 4 |
| 1 | -1 | -1 | 0 | 0 | 1 | 0 | 10 |
| 1 | -2 | 6 | 0 | 0 | 1 | 0 | 9 |

F.C.? Sì

Entra -\> Tra x2 e x3 scelgo x2 (Bland)

![Formula, read automatically: Esce → argmin{4 10 9 1 , −1 , −2} = x4](images/64e638a9c439.webp)

![Formula, read automatically: ′ = R0 + 2R1, R1 ′ = R2 + R1, R3 = R3 + 2R1 ′ = R1, R2](images/5431f4b4b33c.webp)

Passaggi di pivoting → R0

| x 1 | x 2 | x 3 | x 4 | x 5 | x 6 | z | b̅ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 7 | 0 | -9 | 2 | 0 | 0 | -1 | 8 |
| 3 | 1 | -4 | 1 | 0 | 0 | 0 | 4 |
| 4 | 0 | -5 | 1 | 1 | 0 | 0 | 14 |
| 7 | 0 | -2 | 2 | 0 | 1 | 0 | 17 |

F.C.? Sì

Ammissibile? Sì

Ottima? Non so

Illimitata? Sì → Colore azzurro per indicare la colonna dell’illimitato

![Image on page 123, not described yet](images/d3cfdbf91e1e.webp)

a) Riusciamo ad individuare una soluzione di base in quanto nelle righe dei vincoli esiste la matrice identità. La base è formata in riga dalle colonne che posseggono i valori della matrice identità, cioè B= \[x2, x6, x1\] Non possiamo dire se sia ottima, essendoci alcuni costi ridotti negativi.

Ragionamento in più: (Nel tableau, esiste un costo ridotto negativo e quindi potrei far entrare in base un costo ridotto negativo. Per esempio, con θ che è il minimo dei rapporti: 5 + cℎ̅̅̅θ\< 0.

Dato che la soluzione di base corrente non è degenere ed esiste un costo ridotto strettamente negativo, otterrò una f.o. con valore più basso e quindi sicuramente la soluzione non è ottima).

b b) La regola del rapporto minimo individua, seguendo la logica xi, come elemento minimo x1 e non x5 c) I pivot ammissibili sono le coppie di variabili che entrano/escono; entrano x3 o x5.

![Formula, read automatically: x3 in, x6 out x3 in, x1out x5 in, x1out](images/6be4a6b160be.webp)

d) Entra? x5 (3 \< 5) Esce? x1 (1 \< 6)

Attenzione: Se ci viene data una base da cui partire nell’esercizio del simplesso, ma risulta non ammissibile, occorre dirlo e motivarlo. a) Enunciare le condizioni di complementarietà primale-duale in generale x e u ottime ⟺ x è ammissibile primale, u è ammissibile duale, xj(uTAj−cj) = 0 ∀j, (aiTx−bi)u1 =

![Formula, read automatically: 0 ∀i](images/dab9be7384a8.webp)

b) Applicare tali condizioni per dimostrare che (x1, x2, x3) = (−1, 0, −2) è sol. ottima del problema

![Formula, read automatically: max 3x1 −x2 s. t. x1 + x2 ≥1 2x1 + x2 + x3 ≤0 2x1 −x2 −x3 = 4 2x1 −x3 ≥−1 x1 ≥0, x2 libera, x3 ≤0](images/a7aee058b231.webp)

1) Ammissibile primale

![Formula, read automatically: x1 + x2 = 1 2x1 + x2 + x3 = 0 2x1 −x2 −x3 = 4 3x1 −x3 = 4 \> 1 x1 \> 0, x2 = 0, x3 \< 0](images/dd300cc62516.webp)

Tutto OK

2) Duale

![Formula, read automatically: min u1 + 0u2 + 4u3 −u4 s. t. u1 + 2u2 + 2u3 + 2u4 ≥3 u1 + u2 −u3 = −1 u2 −u3 −u4 ≤0 u1 ≤0, u2 ≥0, u3 libera, u4 ≤0](images/37ef36bdba7f.webp)

Verso del vincolo primale letta da dx a sx e corrispondeva variabile \<=0 per i segni; analogamente tutto il resto.

3) Applico CCPD

![Formula, read automatically: x1(u1 + 2u2 + 2u3 + 2u4 −3) = 0 → x1 = 0 → CCPD1 ⇒u1 + 2u2 + 2u3 + 2u4 = 3](images/e2d503cc2124.webp)

x2(u1 + u2 −u3 + 1) = 0 (vero per ammissibilità duale; cioè, non dipende da x2 = 0, dato che è variabile libera e quindi 0\*corrispondente scarto è uguale a 0 per l’ammissibilità duale)

![Formula, read automatically: x3(u2 −u3 −u4) = 0 → CCPD2](images/56ed3886f29d.webp)

![Formula, read automatically: u1(x1+x2−1) = 0 → u1 ∗0 = 0 → //](images/c7f8e83584e5.webp)

![Formula, read automatically: u2(2x1 + x2 + x3 −0) = 0 → u2 ∗0 = 0 → //](images/d74f8094bd0e.webp)

u3(2x1 −x2 −x3 −4) = 0 → Vero per ammissibilità primale

![Formula, read automatically: u4(2x1 −x3 + 2) = 0 → u4 ∗5 = 0 → u4 = 0 → CCPD3](images/34bfa641b141.webp)

4) Sistema equazioni da CCPD e A.D.

![Formula, read automatically: u1 + 2u2 + 2u3 + 2u4 = 3 (CCPD1) u2 −u3 −u4 = 0 (CCPD2)](images/94c0257a6e75.webp)

u4 = 0 (CCPD3)

![Formula, read automatically: u1 + u2 −u3 = −1 (A.D.)](images/b3177dba090c.webp)

![Formula, read automatically: u2 = 1, u1 = −1, u3 = 1, u4 = 0](images/aefbed57fddb.webp)

5) Verifica ammissibilità duale

![Formula, read automatically: u2 \> 0 u1 \< 0 (corretti) u3 \> 0 u4 = 0 (corretti)](images/90cce45504ac.webp)

Vincoli:

![Formula, read automatically: u1 + 2u2 + 2u3 + 2u4 ≤3 u1 + u2 −u3 = −1 u2 −u3 −u4 ≤0](images/f5092b3babcd.webp)

6) x è ammissibile primale, u è ammissibile duale è CCPD → ottime

### Tutorato (3): Svolgimento esame 23-01-2021

![Image on page 125, not described yet](images/f245063c5033.webp)

```
Introduciamo una variabile decisionale considera i container venduti per la lega j∈{A, B}
yj: container venduti per la lega j∈{A, B}
```

![Formula, read automatically: max50yA+ 60yB](images/6034f4d38a3d.webp)

Questo non basta; dobbiamo introdurre anche le tonnellate, in quanto suggerito dal primo vincolo:

```
qi: tonnellate di rottami di tipo i∈{1,2,3}
```

![Formula, read automatically: max50yA+ 60yB−2.2 q1 + 1.9q2 + 2.1q3](images/b9fc28957f90.webp)

(Si noti la sottrazione in quanto si tratta di costi, pertanto da sottrarre al ricavo)

Il primo vincolo dice: “per la lega LA, si vogliono impiegare almeno 10 tonnellate di T1 e 5 di T2”

Occorre decidere come miscelare i metalli rispetto alle leghe; quindi, si introduce una variabile a due indici. xij: tonnellate di i∈{1,2,3} usati per j∈{A, B}

Come tale, si modellano:

![Formula, read automatically: x1A≥10, x2A≥5](images/a156e056b4ef.webp)

Ora consideriamo che “le leghe ottenute dalla loro fusione devono avere un contenuto in percentuale massimo degli stessi metalli:

![Formula, read automatically: 0.4x1A+ 0.3x2A+ 0.25x3A≤0.6 + yA oppure ≤0.3(x1A+ x2A+ x3A) 0.35x1A+ 0.4x2A+ 0.35x3A≤0.6(x1A+ x2A+ x3A) 0.25x1A+ 0.3x2A+ 0.4x3A≤0.4(x1A+ x2A+ x3A)](images/ce1c161034aa.webp)

Le variabili y sono legate alle x; in questo modo, leghiamo tutte le quantità xij perché “le leghe sono 125 vendute in container da 10 tonnellate ciascuno”, il che significa che le singole tonnellate sono vendute con almeno un margine sulle 10 massime:

![Formula, read automatically: yA= (x1A+ x2A+ x3A) , yB= (x1B+ x2B+ x3B) 10 10](images/947866476926.webp)

Pure le quantità q vanno legate alle x; quindi;

![Formula, read automatically: q1 = x1A+ x1B, q2 = x2A+ x2B, q3 = x3A+ x3B](images/4bd36e23bc1e.webp)

“Si devono inoltre vendere almeno 20 container di LA e 40 di LB” → yA≥20, yB≥40 “Saranno venduti 100 container in tutto” → yA+ yB= 100

Si deve inoltre “modellare il costo fisso di 1000 euro sul tipo di rottame”, quindi: zi: variabile logica che vale 1 se compro il rottame di tipo i∈{1,2,3}, 0 altrimenti

Questo comporta che in funzione obiettivo si aggiunge il seguente pezzo:

![Formula, read automatically: −1(z1 + z2 + z3)](images/65c40d40e131.webp)

(dove si moltiplica per −1 in quanto inteso come −1,000 essendo in k/euro il problema)

Attiviamo i vincoli sul rottame:

![Formula, read automatically: q1 ≤Mz1, q2 ≤Mz2, q3 ≤Mz3](images/b0221c18a9a6.webp)

M costante sufficientemente grande “Si vogliono acquistare almeno due tipi di rottame”

![Formula, read automatically: z1 + z2+z3 ≥2](images/326a6e55d092.webp)

Dato inoltre che si vogliono acquistare almeno 10 tonnellate, “se vuoi comprare quel tipo di rottame devi averne comprato almeno 10 tonnellate”; q1 ≥10z1, q2 ≥10z2, q3 ≥10z3

Alternativamente, si può compattare come: qi≥10zi, ∀ i∈{1,2,3} (che non cambia niente, ma lo sintetizza)

L’ultimo punto è “se si acquistano almeno 100 tonnellate di T1, il prezzo scende a 2 k/euro a tonnellata” La decisione da prende è data dall’acquisto scontato, dunque: s: variabile logica che vale 1 se acquisto scontato, 0 altrimenti

In f.o. avrò:

![Formula, read automatically: max 50yA+ 60yB−2.2 q1 S+ 1.9q2 + 2.1q3 −1(z1 + z2 + z3) −2.0q1 S](images/2ef697d1d97b.webp)

Quindi, il dimensionamento è dato dall’acquisto non scontato (N) rispetto all’acquisto scontato (S): q1 = q1 N (prezzo = prezzo scontato + prezzo normale)

![Formula, read automatically: S+ q1 q1](images/624e9e62661f.webp)

S≥100s (se acquisto scontato, esiste almeno la quantità 100 tonnellate)

S≤Ms (grande quanto vuole, in quanto lo sconto esiste) q1

Se s= 1, a prescindere dalla sua grandezza, vale che: q1 = q1

S

Se s= 0, vale che acquistiamo a prezzo non scontato.

![Formula, read automatically: Domini: yj∈Z+, xij∈R+, qi∈R+, zi∈{0,1}, s∈{0,1}, qiS∈R+, yiN∈R+, ∀ i∈{1,2,3}, ∀j∈{A, B}](images/4f3ce378873a.webp)

![Image on page 127, not described yet](images/868581aff2af.webp)

![Formula, read automatically: max x2 −4x3 s. t. x1 −2x2 + x3 ≤2 x1 + x2 + 2x3 ≤−2 −2x1 + x2 −x3 ≤0 x1 ≥0, x2 ≥0, x3 ≤0](images/933504654b6b.webp)

(Scritto in forma standard)

![Formula, read automatically: min−x2 −4 x3̂ s. t. x1 −2x2 −x3̂ + x4 = 2 x1 + x2 + 2x3̂ + x5 = 2 −2x1 + x2 + x3̂ + x6 = 0 x1 ≥0, x2 ≥0, x3 ≤0](images/d348b7bb4262.webp)

Punto (a)

![Image on page 127, not described yet](images/4dae8c6795be.webp)

Punto (b)

In base al fatto che il problema primale è illimitato, il problema duale è inammissibile (corollario del teorema della dualità debole).

![Image on page 128, not described yet](images/09d343bcd389.webp)

a) Nella scelta dell’algoritmo, notiamo che ci viene dato un massimo numero di archi da dover rispettare, pertanto si può applicare solo l’algoritmo di Bellman – Ford, l’unico che dà la possibilità di calcolo dei cammini minimi sulla base di un massimo numero di archi. Applicheremo Bellman – Ford fermandoci alla quarta iterazioni, con un numero di archi e iterazioni pari a k≤5 b)

| Iterazione | Nodo A | Nodo B | Nodo C | Nodo D | Nodo E | Nodo F | Aggiornamenti |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Inizio | 0 ∧ | +∞ ∧ | +∞ ∧ | +∞ ∧ | +∞ ∧ | +∞ ∧ | 1 |
| ℎ = 1 | 0 ∧ | 1 A | 1 A | +∞ ∧ | +∞ ∧ | +∞ ∧ | B, C |
| ℎ = 2 | 0 ∧ | 1 A | −1 B | 2 B | 3 C | +∞ ∧ | C, D, E |
| ℎ = 3 | 0 ∧ | 1 A | −1 B | 1 E | 1 C | 4 E | D, E, F |
| ℎ = 4 | 0 ∧ | 1 A | −1 B | −1 E | 1 C | 2 E | D, F |
| ℎ = 5 | 0 ∧ | 1 A | −3 D | −1 E | 1 C | 2 E | D |

c) Un cammino minimo (con al più 5 archi) può essere individuato seguendo la catena dei predecessori F⇒E⇒C ⇒B⇒A che equivale al percorso con costo 1 + (−2) + 2 + 1 = 2

A livello di algoritmo, si termina con *flag\_aggiornato=true*, pertanto esiste un ciclo negativo, in quanto ad ogni iterazione è stata aggiornata almeno un’etichetta. d) Basandosi solo sulla tabella e senza ulteriori calcoli, è possibile determinare il ciclo negativo perché siamo arrivati fino in fondo ai calcoli con etichette instabili (quindi, con nodi appena aggiornati o su cui si ha avuto almeno un aggiornamento) e) È possibile disegnare albero e grafo dei cammini minimi? No, in quanto abbiamo etichette instabili (no soluzione ammissibile duale e quindi no cammini minimi).

Dimostriamo ad esempio esiste il ciclo \[C, D, E, F\]; come tale, partiamo dal nodo iniziale e seguiamo per i primi nodi quelli dettati dal percorso dei predecessori e poi seguiamo il percorso che vogliamo fare noi, in questo caso ciclo; come si vede, esiste un vertice che era già presente nel cammino e che, idealmente, lo migliora ad n iterazioni.

Risposte con limiti di archi (al più 5 archi) e) È possibile disegnare albero e grafo dei cammini minimi? No, in quanto abbiamo etichette instabili (no soluzione ammissibile duale e quindi no cammini minimi). Fermandosi all’iterazione 5, vedo che c è stato 128 aggiornato e, seguendo da questo la catena dei predecessori, arrivo a costruire l’albero dei cammini minimi.

Senza fare calcoli, non posso sapere se le etichette si stabilizzeranno e quindi dato che non faccio l’iterazione 6, non riesco a fare il grafo con cammini minimi.

![Image on page 129, not described yet](images/1f7b102d4110.webp)

a) Soluzione di base ottima data da B= \[x7 x1 x3\], in quanto ci sono le colonne della matrice identità Avrò sicuramente una soluzione ammissibile perché c̅ \< 0 (costo ridotto negativo), θ\> 0 (rapporto minimo positivo), dunque l’incremento della funzione obiettivo è positivo e migliora, dato che avremo

![Formula, read automatically: zmin= z+ c̅θ\> 0](images/3d08a5c627f5.webp)

b) Candidati per il cambio base (rapporti minimi) → x2, x4, x6 c) Con Bland esce x3

![Formula, read automatically: d) znew= −(−z) + (−1) 320](images/4656ae36c128.webp)

32 = 7 −10 = −3 (si nota anche da qui non è ottima) e) La soluzione è degenere in quanto x3 esce dalla base, ma x7 assume valore 0, assieme alle altre rimanendo in base.

29/11/2022: Algoritmo di Dijkstra per il problema del cammino minimo

L’algoritmo di Dijkstra può essere applicato per calcolare i cammini minimi di un grafo G = (N, A) i cui costi soddisfino il fatto di essere tutti non negativi, quindi: cij≥0, ∀ (i, j) ∈A.

Si noti che l’algoritmo è di *label setting*; rispetto infatti agli algoritmi label correcting che mantengono delle etichette π fissate come ottime tutte insieme solo all’ultima iterazione, qui fissa direttamente ad ogni iterazione il valore ottimo di un’etichetta, riducendo la complessità computazionale dell’analisi.

Esso determina i valori ottimi delle etichette usando due sottoinsiemi S e S̅, con S che sono etichette fissate (già ottime) e S̅ etichette che devono ancora essere fissate. Ad ogni iterazione, scegliamo un nodo che ha etichetta minima, spostando un nodo da S ad S̅ (fase di label setting); se ho svuotato S̅ mi fermo, altrimenti itero.

Per tutti i nodi che abbiano un nodo origine s e un insieme di successori Γi, avendo un’etichetta ottima, aggiorno il predecessore e l’etichetta, iterando.

In pseudocodice:

![Image on page 130, not described yet](images/3bcd4d56a3c7.webp)

Vediamo un esempio, in cui possiamo applicare Dijkstra *in quanto tutti gli archi hanno costo non negativo*:

![Image on page 130, not described yet](images/d97df40d7d51.webp)

Ad ogni iterazione, scelgo il nodo ad etichetta minima v̅ tra tutti quelli che non hanno etichetta fissata, mettendo un asterisco per indicare che è il nodo fissato (quindi, ad ogni iterazione controllo i nodi con numeri nella riga precedente e metto l’asterisco sul nodo che ha costo minimo). In tale modo, si inserisce l’etichetta corrente in S, continuando ad operare le verifiche del vincolo duale.

Il trattino si mette quando ho controllato un’etichetta per vedere se fosse ottima, ma non ho aggiornato. La crocetta/segno “x” si mette quando l’etichetta è già in S̅ e non la devo considerare.

In questo modo, controllo tutti gli archi e, complessivamente, arrivo all’ultima iterazione in cui ho sempre preso il costo minimo e li ho controllati tutti.

![Image on page 130, not described yet](images/c4a1b74a3bd4.webp)

A Dijkstra non importa nulla dei nodi non raggiunti da v̅; qua non controlliamo tutti gli archi, ma solo quelli che escono da v̅ e stanno ancora in S̅.

Nel momento in cui si fissano le etichette, le altre si lasciano vuote.

La verifica si opera sempre sulla base della condizione di Bellman (vincolo duale) sugli archi uscenti. L’algoritmo ottiene una soluzione ottima e duale ammissibile.

Troviamo l’albero dei cammini minimi, seguendo la catena dei predecessori (segnata in verde).

Poi, segniamo le etichette ottime; in questo caso albero e grafo dei cammini minimi coincidono, non essendoci altri cammini minimi. Nell’immagine di destra, vediamo una rappresentazione equivalente:

![Image on page 131, not described yet](images/3cbefe2946d4.webp)

![Image on page 131, not described yet](images/9d15b58ecc66.webp)

Dato che, ad ogni iterazione, almeno un nodo lascia S̅, serviranno \|N\| iterazioni per la convergenza. Rispetto ad un algoritmo label correcting, l’algoritmo di Dijkstra limita le verifiche della condizione di Bellman (vincoli duali) ai soli archi uscenti dal nodo selezionato ed entranti in un nodo correntemente nell’insieme S̅. In merito alla convergenza e correttezza:

![Image on page 131, not described yet](images/319510e5c763.webp)

![Image on page 131, not described yet](images/528ac593fe2c.webp)

Concettualmente, non possiamo ottenere un percorso migliore, dati i predecessori e il fatto che, togliendo un nodo che è percorso minimo ad ogni iterazione, il percorso è ottimo. Infatti, avendo che i cammini contengono almeno un nodo in S̅, ci sarà sempre un cammino di costo inferiore (lo stesso non vale se ci troviamo in S, in quanto non sarebbe possibile trovare cammini miglioranti).

Per la dimostrazione, consideriamo nodi j∈S̅:

- j è successore di s (j∈ Γs), pertanto l’unico cammino è quello che va da s a j con costo cij e si modifica l’etichetta aggiornando il costo;
- j non è successore di s (j∉ Γs), pertanto non esistono cammini da s a j e quindi l’etichetta di j non viene aggiornata.

Alla prima iterazione, ciò è vero. Induttivamente:

- alla fine dell’iterazione, si aggiunge un nodo w ai nodi precedenti, non potendo arrivarci con costi migliori dato che i nodi stanno in S̅;
- il cammino di w utilizza nodi che stavano in S̅ e dimostriamo che si tratta del cammino minimo, usando anche il suo predecessore;
- il costo minimo πw è tale se utilizzo nodi in S̅k; se arrivo con un costo inferiore, dovrei per forza

```
uscire da S̅k e dai relativi predecessori (dato che è minimo a S̅k lo sarà a S̅k+1);
```

- uscendo da k, qualsiasi altro costo è più grande di πw, in particolare se consideriamo wi, tutti con

```
costi ≥0 (funziona perché, altrimenti, non esisterebbe più la catena dei predecessori);
```

- partendo quindi da un P1, avremo che P2 e P3 entrambi con costo non negativo, avranno costo minore, contraddicendo l’assurdo di cercare un arco “fuori”

![Image on page 131, not described yet](images/9ff52c22f28b.webp)

- l’inserimento di w in Sk+1 può portare alla riduzione del costo con cammino minimo da s a j, passando per w∈Sk+1. In particolare:
- se j∈Γw, avremo solo nodi in Sk ed è cammino di costo minimo;
- se j∉Γw la sua etichetta potrebbe essere migliorata, non essendo w e quindi non è già cammino minimo.

![Image on page 132, not described yet](images/9a08b016ae18.webp)

![Image on page 132, not described yet](images/930b7a12437e.webp)

Per la complessità:

- consideriamo una complessità lineare di analisi di tutti i nodi →O(n)
- cerchiamo il minimo e dobbiamo trovare un minimo dipendente dalla cardinalità di tutti gli elementi; *usando una lista*, avremo n∗O(n) = O(n2)
- controlliamo gli archi che escono da un solo nodo, con n∗O(n) = O(n2)
- la complessità sarebbe O(n) + O(n2) + O(n2) = O(n2)
- calcolando invece la complessità ammortizzata (cioè, considerando tutte le iterazioni e nel caso peggiore; se le operazioni costose sono poco frequenti, compenso “ammortizzando” con operazioni poco costose in modo deterministico), consideriamo ogni volta gli archi che escono dall’etichetta ottima; controlliamo *al massimo una volta* tutti gli archi.

Avremo quindi O(m), m= \|A\|

La complessità finale, usando S e S̅ come liste è O(\|N\| + \|N\|2 + \|A\|) = O(\|N\|2)

Implementando invece S e S̅ come heap, possiamo fare la ricerca di minimo in tempo costante, che ora ci costa almeno O(n), dato che, se fosse min-heap, sta nella radice.

- Per creare un heap (*create*), costerà O(1).
- Per l’inserimento (*insert*), dovremo mantenere la proprietà di heap (facendo in modo che il nodo padre sia più grande/più piccolo di tutti i nodi figli e sia bilanciato, quindi con numero minimo di figli), con costo O(log(n))
- Si trova il minimo (*find-min*), che sarà nel nodo radice, quindi O(1)
- Quindi, eliminare il minimo (*delete-min*) costerà O(log(n)), dato che percorriamo l’albero un numero di passi pari alla sua profondità
- L’aggiornamento dell’etichetta (*decrease-key*) costerà O(log(n)), perché si cerca un elemento e poi si ristabiliscono le proprietà di heap

La complessità finale, usando S e S̅ come heap, sarebbe O(\|A\| (1 + log(\|N\|) + 1) = O(\|A\| log(\|N\|)) Quindi, avremo O(n2) vs O(mlog(n)); tuttavia:

- se avessimo a che fare con un grafo completo/denso, meglio implementare con le liste;
- se avessimo a che fare con un grafo sparso, meglio implementare con gli heap.

Se usassimo un Fibonacci heap, si dimostra che la complessità sarà O(\|A\| + \|N\| log\|N\|).

Un Fibonacci heap è una struttura dati che consiste in un insieme di alberi che seguono la proprietà min heap o max heap. Esso si chiama così perché gli alberi sono costruiti in modo tale che un albero di ordine 132 n abbia almeno Fn+2 nodi al suo interno, dove Fn+2 è l'(n+ 2) −esimo numero di Fibonacci.

Tutte le operazioni di heap sono più efficienti di quelle supportate da altri heap, dato che lavorano a costo ammortizzato O(1)

Attenzione che lavoriamo sull’ipotesi di costi positivi (se esiste anche solo un costo negativo, non possiamo applicare l’algoritmo di Dijkstra, anche se siamo sicuri che non esistono cicli negativi).

Infatti, nell’esempio che segue, applicando Dijkstra si fissa il costo del nodo 3 a 13 alla prima iterazione (mentre, con Bellman-Ford, sarebbe 12):

![Image on page 133, not described yet](images/119ecb742583.webp)

Non andrei ad aggiornare altri nodi che non sono da v̅, dato che Dijkstra non ragiona così.

Facciamo un altro esempio, in cui i costi sugli archi sono tutti non negativi e possiamo applicare l’algoritmo di Dijkstra, il più efficiente tra quelli visti.

![Image on page 133, not described yet](images/3f3575b4eebb.webp)

![Image on page 133, not described yet](images/f96195fa7385.webp)

![Image on page 133, not described yet](images/39f7a0f7169c.webp)

Costruiamo albero e grafo dei cammini minimi (seguendo a ritroso la catena dei puntatori); anche in questo caso coincidono.

![Image on page 134, not described yet](images/1c1adec0d4a0.webp)

Vediamo alcuni esempi di situazioni un po’ critiche:

![Image on page 134, not described yet](images/fac5e41196a3.webp)

- Possiamo usare Bellman-Ford o Dijkstra, dato che il primo fa tutto in ogni caso, ma il secondo solo in caso di costi ridotti negativi. Conviene usare il secondo, dato che ha complessità computazionale migliore
- Usiamo per forza Bellman-Ford quando abbiamo *al massimo X archi*; come nel caso della domanda “cammini minimi verso tutti gli altri nodi con al massimo 3 archi”, si usa sempre BF
- Se avessimo una situazione in cui fisso ad un certo punto un nodo, per esempio all’iterazione 3. In quel momento ho un cammino con al più 2 archi e che ha solo nodi in S. A priori non sappiamo quando fissiamo l’etichetta nel caso di Dijkstra; questo succedere in casi fortunati ma potrebbe succedere che i cammini minimi, in realtà, abbiano più archi; in quel caso non si può usare Dijkstra (controesempio rispetto al caso precedente).

Bellman-Ford ce lo garantisce, Dijkstra casualmente può arrivarci.

- Normalmente, usiamo Dijkstra, avendo complessità O(nlogn) piuttosto che la O(n∗m) di Bellman-Ford
- Se ci viene detto che esiste un ciclo negativo, è possibile calcolare i cammini minimi verso tutti gli altri nodi? No, in quanto le etichette non sono stabili
- Pur esistendo un ciclo negativo, posso calcolare un cammino con al massimo X archi?

Sì, in quanto è cammino con massimo numero di hop.

- Se avessi “7821” hop o un numero qualsiasi, comunque, ogni iterazione trova un costo migliore e mi troverei, tornando indietro un ciclo negativo.

Altro esempio:

![Image on page 135, not described yet](images/7f2e9bceec0c.webp)

- Qui non uso Dijkstra dato che ci sono archi con costi ridotti negativi, devo usare Bellman-Ford.
- Anche nel secondo caso, uso BF avendo il massimo numero di archi

![Image on page 135, not described yet](images/2cef1ab0aa53.webp)

- Qui non uso Dijkstra dato che ci sono archi con costi ridotti negativi, devo usare Bellman-Ford.
- Anche nel secondo caso, uso BF avendo il massimo numero di archi

![Image on page 135, not described yet](images/4dadd6783bd3.webp)

![Image on page 135, not described yet](images/7c666c350e45.webp)

Anche se non ci sono archi con costo negativo, NON possiamo applicare Dijkstra, in quanto l’unico algoritmo presentato in grado di gestire il vincoli sul massimo numero di archi è quello di Bellman-Ford.

### Laboratorio 6 - Flussi con Reti

Ricordiamo la base del problema, cercando di implementare il problema del cammino minimo:

![Image on page 136, not described yet](images/b41e5ead6d76.webp)

Prendendo il grafo G(N, A), abbiamo indici di nodi (N) ed archi (A). Abbiamo poi che i costi sono definiti come prodotto cartesiano sugli archi.

Notiamo che prendiamo nodo iniziale e nodo finale v= s oppure v= d); per esempio, potremmo definire un parametro *symbolic* per indicare con A= s e d= F.

```
Introduciamo un parametro di bilanciamento come b{N} e successivamente la variabile x{A}
```

La f.o. viene definita sul doppio indice i, j all’interno di A, in qualità di prodotto cartesiano; pertanto, è come fosse definito da una coppia di indici.

I vincoli di bilanciamento sono indicizzati sui vertici v per ogni nodo N; l’insieme A viene individuato da coppie di elementi, tale che la sommatoria sia scritta nei termini corretti

Il file *sp.mod* viene così definito:

```
set N; #nodi
set A within N cross N; #archi definiti su prodotto cartesiano
param c{A}; #i costi sono definiti sugli archi,
#ma sono definiti come coppie di nodi
param b{N}; #parametro di bilanciamento
var x{A};
minimize f: sum{(i,j) in A} c[i,j] * x[i,j];
s.t. balance{v in N}: sum{(i,v) in A} x[i,v] - sum{(v,j) in A} x[v,j] = b[v];
```

Dopo aver impostato correttamente il modello con un file .run minimale, seguiamo questa impostazione per il file .dat:

![Image on page 136, not described yet](images/e60f17a8a543.webp)

Prendiamo i nodi e raggruppiamo i vertici a coppie (possono essere sia tra parentesi che non); similmente, inseriamo tutti i costi indicizzando a coppie nuovamente.

Per i vincoli di bilanciamento, inseriamo il vincolo come fosse funzione indicatrice.

Impostando il file .run includendo anche il file .dat, una variabile va fuori limite (*unbounded*); mettendo *x* 136 come variabile binaria, scorre tutto liscio (penserebbe nel caso contrario possano essere negative). Quindi, nel file .mod aggiungere: **var** x{A} **binary**;

Il file .dat sarà come segue:

```
set N := A B C D E F;
set A := A B  A C  B C  B E  B F  B D
            C F  D F  E C  E D  F E;
```

Qui non posso mettere i dati sotto forma di (A,B) mentre qui per “c” beccherebbe i dati come (tr) e non si può metterli tra parentesi (errore capitato).

```
param c :=
A B 7
A C 8
B C -1
B E 1
B F 5
B D 4
C F 3
D F 1
E C -2
E D 0
F E 3
;
param b default 0 :=
A -1
F 1;
```

Il file .run invece come segue:

```
reset;
model sp.mod;
data sp.dat;
option solver cplex;
solve;
display f, x;
display {(i,j) in A: x[i,j] >0} x[i,j];
```

Dato che la matrice è TU, la soluzione trovata rimane comunque ottima. Cambiano l’ordine degli archi, trova sempre cammini minimi, ma in un diverso ordine (dato che applica algoritmi diversi per trovare la stessa soluzione). Come si vede, i cammini minimi nel grafo trovato, si ottiene:

![Image on page 137, not described yet](images/14076137e495.webp)

Inserendo un’opzione di rilassamento dell’integralità nel file .run posta a 0, il problema viene risolto con variabili intere discrete. Posta ad 1, invece, usa variabili continue. Quindi, “risolvi con/senza vincoli di interezza”.

```
option relax_integrality 0 (oppure) 1;
```

Noi vogliamo che la somma delle iterazioni sia minore di ℎ, cioè numero di hop/iterazioni.

In questo caso, il numero massimo di hop deve essere 3.

Risolvendo con variabili continue, troviamo 3 soluzioni. Nonostante il vincolo in più, il risolutore trova variabili intere all’ottimo. Con il rilassamento continuo, trovo comunque variabili intere.

Quindi, nel file .mod, inseriamo la seguente cosa:

```
s.t. maxhop: sum{(i,j) in A} x[i,j] <= h;
```

Immaginiamo di essere in una rete stradale; sappiamo che ogni arco ha un costo e un consumo di energia wij associato rispetto al serbatoio W. Quindi, da aggiungere al modello il vincolo che modella i costi rispetto a variabili e consumo.

Il file .mod è come segue, inserendo W e modificando opportunamente il vincolo di max hop.

In particolare, il vincolo da inserire è ∑ wij

![Formula, read automatically: (i,j) xij≤W](images/57bae0f7872d.webp)

```
set N; #nodi
set A within N cross N; #archi definiti su prodotto cartesiano
param c{A}; #i costi sono definiti sugli archi,
#ma sono definiti come coppie di nodi
param b{N}; #parametro di bilanciamento
param h := 3;
param W;
var x{A} binary;
minimize f: sum{(i,j) in A} c[i,j] * x[i,j];
s.t. balance{v in N}: sum{(i,v) in A} x[i,v] - sum{(v,j) in A} x[v,j] = b[v];
s.t. budget: sum{(i,j) in A} w[i,j]*x[i,j] <= W;
```

Modifichiamo il .mod come segue:

```
set N; #nodi
set A within N cross N; #archi definiti su prodotto cartesiano
param c{A}; #i costi sono definiti sugli archi,
#ma sono definiti come coppie di nodi
param b{N}; #parametro di bilanciamento
param h := 3;
param w{A};
param W;
var x{A} >=0;
minimize f: sum{(i,j) in A} c[i,j] * x[i,j];
s.t. balance{v in N}: sum{(i,v) in A} x[i,v] - sum{(v,j) in A} x[v,j] = b[v];
s.t. budget: sum{(i,j) in A} w[i,j]*x[i,j] <= W;
```

Invece, il .run come segue:

```
set N := A B C D E F;
set A := A B  A C  B C  B E  B F  B D
            C F  D F  E C  E D  F E;
param : c  w:=
A B  7  32
A C  8  14
B C  -1  11
B E  1  2
B F  5  14
B D  4  10
C F  3  48
D F  1  33
E C  -2  9
E D  0  14
F E  3  18
param b default 0 :=
A -1
F 1;
param W := 50;
```

Quando aggiungo il vincolo sul budget, perdo le proprietà della matrice, forzo la variabile come binaria e risolvo ottenendo le variabili intere.

Ora, consideriamo il seguente esercizio:

![Image on page 139, not described yet](images/e74edd85bcaf.webp)

Si tratta di un problema di flusso di costo minimo, con quattro nodi offerta e due nodi domanda.

Considerando la domanda la domanda e l’offerta in base alla disponibilità, avremo la situazione seguente:

![Image on page 139, not described yet](images/aeb1a87c4946.webp)

Per organizzare i trasporti, posso usare vari giri, naturalmente. Quindi, devo modellare il problema come flusso di costo minimo. In questo modo, modelliamo xij come quantità di auto da i a j.

In questo modo, sostituiamo il modello imponendo un vincolo di bilanciamento, usando il modello di prima con variabili intere. Non cambiano i costi e, per quanto riguarda i vincoli, rimane uguale.

Attenzione, invece, ad inserire le variabili come intere:

![Image on page 139, not described yet](images/196bfb5d7704.webp)

Dobbiamo far uscire 4 unità in più rispetto a quelle che entrano; questo comporta una modifica in f.o. Il file *.mod* sarebbe quindi modificato in questo modo, commentando le parti che non servono, dunque budget e vincoli binari/max hop.

```
set N; #nodi
set A within N cross N; #archi definiti su prodotto cartesiano
param c{A}; #i costi sono definiti sugli archi,
#ma sono definiti come coppie di nodi
param b{N}; #parametro di bilanciamento
var x{A} integer >=0;
minimize f: sum{(i,j) in A} c[i,j] * x[i,j];
s.t. balance{v in N}: sum{(i,v) in A} x[i,v] - sum{(v,j) in A} x[v,j] = b[v];
```

Il file .dat è invece come segue, commentando *w*:

```
set N := A B C D E F;
set A := A B  A C  B C  B E  B F  B D
            C F  D F  E C  E D  F E;
param : c :=  #w:=
A B  7
                  #32
A C  8
                  #14
B C  -1
                  #11
B E  1
                  #2
B F  5
                  #14
B D  4
                  #10
C F  3
                  #48
D F  1
                  #33
E C  -2
                  #9
E D  0
                  #14
F E  3
                  #18
;
param b default 0 :=
A -4
B -4
C 6
D 10
E -4
F -4
;
```

Inserendo 7 sul parametro c nel file .dat scritto qui sopra, il problema diventa *infeasible* come si vede:

```
ampl: include sp.run;
CPLEX 20.1.0.0: integer infeasible.
6 MIP simplex iterations
0 branch-and-bound nodes
No basis.
f = 0
x :=
A B   0
A C   0
B C   0
B D   0
B E   0
B F   0
C F   0
D F   0
E C   0
E D   0
F E   0
x[i,j]; #empty
```

Questo significa che non esiste un'assegnazione di valori interi alle variabili che possa soddisfare tutti i vincoli oppure eliminando uno qualsiasi di questi vincoli sarà possibile risolvere il problema.

Il fatto che “c” non possa essere 7 non è di per sé un vincolo definito, ma implicito del problema (precondizione); in particolare, la somma di tutte le “b” deve essere 0; quindi, nel .mod inseriamo un controllo affinché la somma dei b\[i\] sia = 0.

Quindi, si inserisce con la keyword *check* la seguente linea nel file .mod:

```
check: sum{i in N} b[i] = 0;
```

Reinserendo il vincolo c= 7 nel file .dat, ecco che si solleva l’eccezione:

```
ampl: include sp.run;
check at line 9 of sp.mod fails:
  check: sum{i in N} b[i] == 0;
```

Definiamo il vincolo di capacità sugli archi come segue nel file .mod, inserendo un parametro e il vincolo relativo:

```
param u{A};
s.t. capacity{(i,j) in  A}: x[i,j] <= u[i,j];
```

Nel file .dat, inseriamo i vincoli di capacità, ma non rovinano le proprietà della matrice, dato che la struttura del problema mantiene lo stesso valore in matrice e vincoli.

Questo sotto risponde al vincolo “le bisarche utilizzate permettono di trasferire al massimo sei automobili per ogni coppia”.

```
param : c    u:=  #w:=
A B  7
                  6  #32
A C  8
                  6  #14
B C  -1
                  6  #11
B E  1
                  6  #2
B F  5
                  6  #14
B D  4
                  6  #10
C F  3
                  6  #48
D F  1
                  6  #33
E C  -2
                  6  #9
E D  0
                  6  #14
F E  3
                  6  #18
```

“I nodi C e D hanno ordini che eccedono la disponibilità per rispettivamente 6 e 10 automobili, mentre le altre concessionarie hanno ciascuna un eccesso di 4 automobili”.

```
param b default 0 :=
A -4
B -4
C 6
D 10
E -4
F -4
;
```

Se metto dei vincoli di capacità sugli archi, preservo le proprietà di TU sulla matrice; le variabili, comunque, vengono intere anche con rilassamento continuo. Quindi, dovrei “rassegnarmi” ad utilizzare algoritmi per trovare soluzioni intere.

*Domanda*: Cambierebbe la soluzione se le unità fossero frazionabili?

*Risposta*: Facendo un po’ di prove, su alcuni vincoli, la f.o migliora (per esempio, modificando due vincoli e inserendo ad esempio 7/2, cioè 3.5 in AMPL); in altri casi, inserendo coefficienti minori, salgono vincoli impliciti sulle variabili (il loro valore deve essere dentro i bound, differenza fattibile con i termini che si hanno), nella maggior parte dei casi, la f.o. non si modifica e rimane con lo stesso valore.

Quindi, per una variabile fuori base, ci si deve aspettare che la soluzione continui a essere valida per un intervallo di valori dei coefficienti delle variabili non fondamentali. L'intervallo dovrebbe includere tutti i 141 valori inferiori del coefficiente e alcuni valori superiori. Se il coefficiente aumenta o diminuisce a sufficienza (e se l'inserimento della variabile nella base è fattibile), allora la soluzione cambia come visto qui.

### Branch-and-Bound per problemi di Programmazione Lineare Intera

![Image on page 142, not described yet](images/a8eedc8821b4.webp)

Consideriamo un problema PLI nella forma generica: considerando il poliedro P delle soluzioni ammissibili, ignorando il vincolo di interezza delle variabili:

![Image on page 142, not described yet](images/33a731d530b0.webp)

Si definisce il *politopo* delle soluzioni ammissibili intere, il cui obiettivo è trovare una soluzione del problema PLI con la forma disequazione che si vede a lato.

![Image on page 142, not described yet](images/3b3c654d9d1b.webp)

![Formula, read automatically: x∗∈X: cTx∗≤cTx, ∀x∈X](images/485cc193bb10.webp)

Per provare a risolvere, si possono provare diversi modi per trovare la soluzione (sfruttiamo il fatto che esiste un numero finito di soluzioni ottime, quindi graficamente nei punti blu)

- approssimare la soluzione, qualsiasi di questa si ottenga
- non funziona in quanto l’insieme delle soluzioni può essere esponenziale
- arrotondare la soluzione all’intero più vicino (“sperando” di trovare una soluzione ammissibile)
- non sempre è definitamente individuabile
- scrivere il problema in forma TU, prendendo come forma ideale una formulazione lineare
- non si può sempre formulare un problema di punti come formulazione lineare;

considerando che il problema non può essere risolto con metodi di programmazione lineare a variabili reali e l’approssimazione intera potrebbe non essere ottima/ammissibile, dato anche il numero di vincoli

- ipotizzare la soluzione per rilassamento continuo attraverso “piani di taglio/cutting plane method”, che permettono iterando di “tagliare” progressivamente il problema inserendo vincoli che vengono violati dalla soluzione corrente e aggiungendoli al problema (da noi non trattati)

Consideriamo quindi un *problema di ottimizzazione combinatoria*, definito come segue:

![Image on page 142, not described yet](images/c3456e4699ff.webp)

Un esempio di questi problemi è il citato caso del cammino minimo, oppure colorazione di un grafo, etc. Il metodo esatto per problemi di ottimizzazione combinatoria che consideriamo si basa su uno schema enumerativo (bruteforce) che sfrutta la finitezza dello spazio delle soluzioni ammissibili.

Lo schema è detto *Algoritmo universale per ottimizzazione combinatoria* (definito *Scemo* del prof, ndr):

![Image on page 143, not described yet](images/e05b304ff8a8.webp)

Si vedono subito i limiti:

- la valutazione di f(x) potrebbe non essere banale
- la cardinalità di X potrebbe essere molto elevata.
- Questa genera due questioni:
- come generare lo spazio delle soluzioni ammissibili?
- come esplorare efficientemente lo spazio delle soluzioni?

Per capire come generare le soluzioni ammissibili, osserviamo che:

![Image on page 143, not described yet](images/fc7f8c9eb6e3.webp)

![Image on page 143, not described yet](images/e37e4feeedb6.webp)

Usiamo un algoritmo bottom-up per cercare la migliore soluzione, piuttosto che top-down. L’idea è di prendere X e dividerlo in sotto-insiemi più piccoli (approccio *divide et impera/divide and conquer*); in questo modo, dividendo le regioni ammissibili, scelgo la migliore tra le migliori soluzioni del problema. La divisione ricorsiva dell’insieme delle soluzioni dà luogo ad un *albero delle soluzioni* *ammissibili*.

Devo fare in modo che l’operazione di suddivisione di un nodo Ei non vada a perdere “dei pezzi”; compresa

![Image on page 143, not described yet](images/54aaf65a1d1f.webp)

la soluzione ottima, valendo sempre ricorsivamente.

Tecnicamente, dato un problema P0 e l’insieme delle soluzioni E0 = X, con E0 radice dell’albero ed Ei insieme di soluzioni associate, quanto a lato garantisce che le soluzioni presenti nel nodo padre debbano essere presenti in (almeno) uno dei suoi figli.

Una caratteristica *auspicabile*, *ma non necessaria*, è la disgiunzione dei sottoinsiemi figli come segue, fermandosi nel momento in cui ogni nodo contiene una sola soluzione.

![Image on page 143, not described yet](images/c42d1f760eb0.webp)

Questa operazione di costruzione dei nodi figli per partizione di un nodo padre è detta branch.

![Image on page 143, not described yet](images/87ed47947507.webp)

Si cita il *problema dello zaino 0-1* (*0-1 knapsack* *problem*), evidentemente rappresentabile con un’operazione di branch (viene solo citata come esempio rappresentativo, col prof che al posto di ci rappresenta pi con lo stesso significato).

Gli scorsi anni veniva affrontato come esercizio anche in esame; ora viene mostrato come esempio di riferimento per il branching binario (puramente visivo e non pratico).

![Image on page 144, not described yet](images/458e7c85beaf.webp)

Consideriamo un problema di ottimizzazione combinatoria con n variabili binarie

![Formula, read automatically: xI∈{0,1}, i= 1, … n.](images/8a090db01b43.webp)

In questo caso, dato un problema Pi e il corrispondente insieme di soluzioni ammissibili Ei, possiamo facilmente ottenere due sotto-problemi e due sottoinsiemi di Ei fissando una delle variabili binarie a 0 per un sotto-problema e a 1 per l’altro sotto-problema. Utilizzando questa regola di *branch binario* (ogni nodo è suddiviso in *due* nodi figli), otterremmo l’albero delle soluzioni.

Ad ogni passo, esplora le diverse direzioni ammesse; ci chiediamo:

- possiamo sfruttare il parallelismo?
- esiste un criterio per scartare cammini parziali?

Cerchiamo quindi un metodo che ci permetta di esplorare solo aree “buone” della regione ammissibile, cercando di escludere a priori che la soluzione ottima del problema si possa trovare in altre aree. Per fare questo, consideriamo, per ogni nodo dell’albero, un bound, ossia una valutazione ottimistica (non peggiore) del valore che la funzione obiettivo può assumere.

Ipotizzando una costruzione di branching costruito dal nodo sorgente ai nodi finali, costruiamo percorsi considerabili cammino minimo. Sviluppando gli alberi in profondità, otterremo un cammino minimo. Utilizziamo i bound per determinare il percorso delle soluzioni ammissibili (prendendo un certo insieme di foglie che abbia valore conveniente, dunque ≤ a quello attuale).

L’algoritmo di branch è anche definito *Algoritmo A\* per path finding*, che è un algoritmo di ricerca su grafi che individua un percorso da un dato nodo iniziale verso un dato nodo goal (o che passi un test di goal dato). Questo permette di capire quali sono i nodi ammissibili (nodi “open”), escludendo a priori nodi che “collidono” con altri (nodi “closed”). Tramite la verifica di condizioni, vediamo se la soluzione raggiunta nei sottoinsiemi, valutata a mano a mano nel branching, sia sempre ottima (escludendo le soluzioni che *non* *portano* a quella ottima).

Ad esempio, consideriamo un problema di minimizzazione con variabili binarie, visto come combinazione di progetti e la scelta di almeno uno tra questi e supponiamo di disporre di una soluzione ammissibile di valore 10:

![Image on page 144, not described yet](images/a438b9f5a306.webp)

Supponiamo di associare, all’insieme delle soluzioni ammissibili per il problema di partenza, il nodo E0 e di sviluppare il primo livello dell’albero di branching, fissando la variabile x1 a 0 e a 1 e ottenendo due nodi figli E1 ed E2.

Usiamo un branching binario, cercando di capire se le soluzioni possono essere ammissibili:

![Image on page 145, not described yet](images/fb4fbc007201.webp)

Il valore della funzione obiettivo è dato dai valori ottimi nei sottoinsiemi E1 ed E2, visto come:

![Image on page 145, not described yet](images/d16f241e178f.webp)

Supponiamo ora di riuscire a stabilire, con qualche ragionamento e senza considerare ad una ad una le soluzioni, che il valore delle soluzioni ammissibili per il problema, una volta fissato a 0 il valore di x1 non possa essere minore di 9.

In altre parole, il valore della funzione obiettivo in corrispondenza di ciascuna delle soluzioni rappresentare dal nodo E1 è sicuramente non inferiore a 9. 9 rappresenta quindi una valutazione ottimistica della funzione obiettivo per il sottoinsieme E1, un limite inferiore (*lower bound*) sotto il quale il valore della funzione obiettivo non può scendere, se consideriamo solo soluzioni in E1: z(1) ≥9.

Analogamente, supponiamo di disporre di un lower bound per E2 e sia tale bound pari a 11: nessuna delle soluzioni con x1 = 1 (soluzioni in E2) ha un valore della funzione obiettivo più basso di 11: cioè z(2) ≥11 Assumendo con l’albero di prima che metta x1 = 0 oppure x1 = 1 avremo che la soluzione, escludendo vincoli, sarà 9 oppure 11.

Quello che stiamo dicendo è che: è facile ottenere un bound, dunque una valutazione ottimistica di un problema diviso in branch, quindi nei sottoproblemi.

Secondo la nostra prima osservazione avremo: z= min {z(1), z(2)} e con z≤10, e z(2) ≥11 ≥10 non è possibile trovare una soluzione con valore migliore di 10 tra le soluzioni nel nodo E2.

Quindi: E2 *non contiene sicuramente la soluzione ottima ed è inutile sviluppare ed esplorare il sotto-albero* *con radice* E2*.* Lo stesso non vale per E1 dato che una delle soluzioni potrebbe essere minore di 10 (dato che abbiamo assunto essere sicuramente ≤9) e quindi contenere la soluzione ottima.

*Inutile quindi andare oltre il 10; cerchiamo nel ramo inferiore a 10 se esiste qualcosa di meglio*.

Grazie all’approccio ricorsivo, riusciamo a trovare una specifica soluzione dentro ad un problema. In generale, se è nota una soluzione ammissibile, la disponibilità di un bound associato ai nodi dell’albero di branch ci permette di “potare” (non sviluppare, *pruning*) sotto-alberi che sicuramente non contengono la soluzione ottima, cioè i sotto-alberi radicati in un nodo con bound non migliore del valore della f.o., sondando l’albero (“*fathom*”, scartando alcuni nodi sulla base dell’algoritmo).

![Image on page 145, not described yet](images/f6da1ad7bd83.webp)

Dalle osservazioni precedenti, è possibile definire il metodo del Branch and Bound (B&B) per la soluzione di problemi di ottimizzazione combinatoria, che permette di ottenere la migliore soluzione attualmente 145 presente (*incumbent solution*), risolvendo un problema diverso (*rilassato*, togliendo/modificando vincoli ed evitando di sviluppare tutti i sottoalberi \[bound\]), con una valutazione ottimistica. La ricerca è breadth first sugli alberi sulla base dell’algoritmo A\* definito prima.

![Image on page 146, not described yet](images/7e5101a9aea2.webp)

L’esplorazione (*fathoming*) esegue un’enumerazione implicita nello spazio delle soluzioni; infatti dice, “se l’albero è peggiore da un punto di vista di soluzione, non considerarlo”. Infatti, non esploro tutte le soluzioni, ma è come se le avessi generate.

![Image on page 146, not described yet](images/b8408abde098.webp)

- Quando il problema è di minimo
- cerco un lower bound (LB) minimo e ho un upper bound (UB) come soluzione ammissibile - Quando il problema è di massimo
- cerco un upper bound (LB) massimo e ho un lower bound (UB) come soluzione ammissibile

![Image on page 146, not described yet](images/555d18d9f63f.webp)

### Branch-and-Bound per problemi di Programmazione Lineare Intera  146

Per implementare un algoritmo B&B per uno specifico problema, bisogna determinare i seguenti elementi;

a. Regole di Branching: come costruire l’albero delle soluzioni. b. Calcolo del Bound: come valutare i nodi. c. Regole di Fathoming: come chiudere e dichiarare sondati (fathomed) i nodi. d. Regole di esplorazione dell’albero: definire le priorità di visita dei nodi aperti. e. Come valutare una o più soluzioni ammissibili (soluzioni da confrontare con i bound per chiudere nodi). f. Criteri di stop: condizioni di terminazione dell’algoritmo.

Esaminando l’algoritmo, discorsivamente si individuano questi passi:

- in ogni nodo, valutiamo il bound (sapendo che la sol. non può essere più alta di P0 all’iterazione iniziale)
- seleziono un nodo, togliendolo dalla lista e poi eseguendo il branching (dividendo in sottoproblemi che rimangono “in sospeso”, da capire se ha senso inserirli sulla lista)
- per ogni sottoproblema, si cerca di capire cosa succederà “alla meglio” (in alcuni casi, si “rilassa” il problema, alleviando/togliendo alcuni vincoli; se il problema rilassato non fosse ammissibile, similmente non lo sarà anche il problema con più vincoli)

Valutando il bound, succede che:

- la soluzione non è ammissibile
- la soluzione non è migliore di quella ammissibile
- la soluzione è ottima per il rilassamento ma anche tutto il problema (se è ottima per il problema rilassato, è ottima anche per il sottoproblema); potrebbe essere migliore anche della incumbent solution
- in questo caso, cerco ricorsivamente un bound ≤ della incumbent solution e continuo ad esplorare se lo trovo, iterando

Vediamo un esempio:

![Image on page 147, not described yet](images/602b64ec6b6e.webp)

Associamo a ciascun appalto la variabile decisionale binaria xi che vale 1 se si decide di accettare l’appalto, 0 altrimenti.

Consideriamo inoltre la variabile intera y associata al numero di ruspe affittate.

Le decisioni sono 24 = 8 ∗3 (numero di ruspe da affittare per ciascuno dei tre edifici)

Infatti, abbiamo che tutte le ruspe sono 8 = 3 + 2 + 3 e questo vale per ciascuno dei tre edifici, da cui il numero precedente.

Per questo problema, abbiamo che:

Branch → Scegliere una decisione e creare un sottoproblema per ogni valore

Bound → Somma profitti di tutti gli appalti possibili meno costo ruspe fissate (valutazione imprecisa ma ottimistica e veloce, senza ragionamenti su ruspe “necessarie”)

Il ragionamento del branching è:

- al primo livello, decido se fare l’appalto 1
- al secondo livello, decido se fare l’appalto 2
- al terzo livello, decido se fare l’appalto 3
- all’ultimo livello, decido quale ruspa prendere

Il ragionamento del bounding è:

- sommo i profitti di tutti gli appalti possibili meno costo ruspe fissate (quindi, ai primi livelli dell’albero, decido se prendere o non prendere l’appalto (“si” oppure “no”); quindi, sommo tutti gli appalti che non sono stati ancora fissati a “no” e vado a sottrarre solo le ruspe affittate

*Esempio: albero di branch-and-bound*

- A: 3 M\$ (milioni di euro), 3 ruspe
- B: 5 M\$ (milioni di euro), 2 ruspe
- C: 7 M\$ (milioni di euro), 3 ruspe

Descrivendo accuratamente i singoli passaggi (problema di massimo); si consideri che Bi è il bound per il nodo attuale, mentre Pi è il livello di profondità del nodo attuale. Per semplicità in questi passaggi si riporta per i calcoli l’uguaglianza con Pi e non con Bi (che letteralmente sarebbe il costo di bound, es. per P0 sarebbe B0 = 15 e non l’opposto):

- P0 contiene tutte le possibili soluzioni; per il bound, dato che valutiamo in modo ottimistico tutti i costi, li sommiamo tutti (3 + 5 + 7 ottenendo 15) e non ne sottraggo nessuno, dato che non ce sono.

![Formula, read automatically: • Lista= nessuno](images/77cdef1becf8.webp)

- Decidiamo se fare o no l’appalto A; togliamo dalla lista P0 e creiamo due sottoproblemi P1 e P2, che sono da analizzare, decidendo rispettivamente che facciamo A (“si”) e che non facciamo a (“no”). Nel nodo P1 il miglior profitto è 7 + 5 = 12. Essendo una valutazione ottimistica, non ho tuttora un motivo per buttare via il nodo e lo tengo in lista

![Formula, read automatically: • Lista= P1](images/c51418a79c71.webp)

- P2 = 3 + 5 + 7 = 15 (con A, B, C in sospeso). Non posso dire ancora nulla e procedo

Scendendo avremo P3 e P4 che sono rispettivamente i nodi per cui decido sicuramente di fare B e decido di non fare sicuramente B. In merito al bound, per B3 abbiamo che siamo in “A sì, B no”, quindi avremo 3 + 7 = 10. Per il momento, ancora non chiudo nessun nodo e facciamo B4 che sarà uguale a 15 dato che considero A, B e C. Togliamo inoltre P2 dalla lista

![Formula, read automatically: • Lista= P1, P3, P4](images/1518f689e5d6.webp)

- Continuo ad esplorare il nodo con miglior bound, in questo caso P4 e poi divido in P5 e P6 togliendo P4 dalla lista. In P5 avremo come valore 8 dato che siamo nel caso “C no”, quindi 3 + 5, mentre P6 sarà dato da “C sì”, quindi 15 come visto fino ad ora. Il nodo più promettente è P6 (perché è problema di massimo)
- A questo punto, arrivo ad un punto di branching che deve farmi decidere quante ruspe affittare: quindi avremo 0,1,2 ruspe.
- Il primo branch dice “voglio fare tutti e 3 gli appalti, ma affitto 0 ruspe”. Il nodo P7, quindi, rimane aperto ma non viene inserito in quanto non ammissibile
- Il secondo branch dice “voglio fare tutti e 3 gli appalti, ma affitto 1 ruspa”. Come prima, non faccio nulla con una sola ruspa e P8 non è ammissibile
- Il terzo branch dice “voglio fare tutti e 3 gli appalti, ma affitto 2 ruspe”. Come prima, non faccio nulla con una sola ruspa e P9 non è ammissibile

![Formula, read automatically: - Lista: P1, P3, P5](images/adb2b2724ec2.webp)

- Ora andiamo verso P1 in cui abbiamo “A no” e quindi abbiamo 5 + 7 = 12. Poi P10 è dato da “B no”, quindi sarà solo 7, mentre P11 è dato da “B sì”, quindi 5 + 7 = 12
- Andando verso P12 , avendo solo B, sarà 5, mentre P13 è dato da “C sì”, quindi 5 + 7 = 12. Tolgo poi P11 dalla lista, seleziono P13 che è il nodo più promettente e creo i tre sottoalberi.
- A questo punto, arrivo ad un punto di branching che deve farmi decidere quante ruspe affittare: quindi avremo 0,1,2 ruspe.
- Il primo branch dice “voglio fare B e C, ma affitto 0 ruspe”. Il nodo P14 non viene inserito in quanto non ammissibile
- Il secondo branch dice “voglio fare B e C, ma affitto 1 ruspa”. Il nodo P15, dato che non ha altre decisioni da prendere, è soluzione ammissibile ed è quella che scelgo. In questo caso, prendo il costo trovato finora, quindi 12 e sottraggo le ruspe, quindi 12 −1 = 11. Ho quindi trovato una soluzione ammissibile migliore dell’incumbent.
- Grazie a questa conclusione, posso escludere P3 con B3 = 10, ma non mi interessa perché ho già 11, similmente P5 con B5 = 8, similmente P10 con

B10 = 7, P12 con B12 = 5, in quanto tutte soluzioni non miglioranti

- Il terzo branch dice “voglio fare B e C, ma affitto 2 ruspe”. Qui avremo 12 −2 = 10, quindi la scarto in quanto anche qui è soluzione non migliorante

![Image on page 149, not described yet](images/147e42aada10.webp)

Termino quindi con la lista vuota e con la soluzione incumbent= 11

*Esempio*: regola alternativa per il calcolo dei bound (usando una procedura un po’ più complessa):

![Image on page 149, not described yet](images/0c6d38cc83d9.webp)

Descrivendo accuratamente i singoli passaggi (problema di massimo); si consideri che Bi è il bound per il nodo attuale, mentre Pi è il nodo attuale. Per semplicità in questi passaggi si riporta Pi e non Bi (che letteralmente sarebbe il costo, es. per P0 sarebbe B0 = 15)

- Come prima P0 = 15 e nuovamente uso P1 e P2 per dire “A no” e “A sì”. In questo modo, B1 = 12 e B2 = 15. L’unica cosa che ho deciso da fare in P2 è A; il bound costa di più perché ora ragiono sulle ruspe da affittare. Tolgo P0 dalla lista e procedo, lasciando P1 aperto
- Successivamente, ho P3 e P4; per il primo, essendo “B no”, avrò 7 + 3 = 10, mentre per il secondo ho fissato A+ B, quindi significa che dovrò affittare almeno 5 ruspe (per B), quindi significa che dovrò affittarne almeno una. Significa quindi che il numero di ruspe è R≥1. In questo caso, quindi, il bound sarà 15 −1 = 14 per B4
- Avanzo con P4, nodo migliore da un punto di vista di costi. Quindi, avremo P5 e P6 per “C no” e “C sì” rispettivamente. Per P5 avremo quindi 3 + 5 = 8 −1 = 7 (sottraendo la ruspa di prima). Per quanto riguarda P6 si ha che noi avremmo “A sì, B sì, C sì” per branching, ma questo richiederebbe di affittare almeno 4 ruspe, che non sarebbe possibile. In tutto abbiamo 8 ruspe, ma il problema è dato dal vincolo detto e segniamo il nodo come non ammissibile, chiudendo il nodo
- Il nodo P7 è dato da “B no”, quindi vale 7 essendoci solo C, mentre B8 = 12 per P8 dato che ho solo “A no”, quindi 5 + 7 = 12.
- Scendo ancora prendendo il nodo migliore, quindi P8 e creo P9 e P10. Di nuovo, abbiamo che P9 è dato da 5, in quanto “A no, B sì, C no”, e P10. Quando arriviamo a P9 siamo arrivati a non avere più altro da fare, pertanto P9 è dato con R= 0. Avendo fissato tutte le variabili, abbiamo che P9 è soluzione ammissibile, pertanto incumbent= 5. Per P10 avremo che vale 12 e col bound abbiamo le ruspe = 1 e la soluzione è ammissibile nuovamente, quindi 12 −1 = 11
- Successivamente avremo che possiamo chiudere P7 in quanto soluzione non migliorante, avendo costo 7 essendo “A no, B no”. Aggiorniamo la soluzione migliore attualmente, quindi avremo

![Formula, read automatically: incumbent= 7.](images/5ea257230e51.webp)

- Per lo stesso motivo, posso considerare come soluzione ammissibile P5 che vale correttamente 7, essendo il costo con 3 + 5 −1, in quanto abbiamo selezionato una ruspa in fondo

![Image on page 150, not described yet](images/17e1212c3157.webp)

Termino quindi con la lista vuota e con la soluzione incumbent= 7

Tra le due varianti delle regole, non si ha una soluzione migliore: dipende dalla complessità computazionale del problema. Il Branch and Bound è un compromesso computazionale tra complessità ed efficacia. In generale, per la progettazione:

- le regole di branching permettono di costruire un albero di soluzioni ammissibili secondo il principio divide et impera, partendo da un problema e partizionandolo in sottoproblemi più piccoli e semplici. In base al problema, si adegua la strategia di branching (quanti figli generare, come effettuare il branching, etc.)
- il calcolo del bound serve per calcolare una stima ottimistica della migliore soluzione che:
- per problemi di minimo è un lower bound
- per problemi di massimo è un upper bound

Questo viene calcolato ad ogni nodo e il numero di nodi da valutare potrebbe essere molto elevato (esponenziale nei casi peggiori). Il metodo deve essere quindi rapido nel calcolo e il più stringente possibile (quindi, quando ha una soluzione ammissibile, devo potare un maggior numero di nodi).

- Regole di fathoming: Andiamo a dichiarare esplorati i nodi che sicuramente non contengono una soluzione ottima. I nodi non sviluppati e relativi sottoalberi sono definiti *potato*. In particolare, se chiude un nodo se si verifica almeno una tra queste condizioni
- \[N.M.\] Assenza di soluzione migliorante, quindi la valutazione Bi non migliora una soluzione ammissibile nota
- \[S.A.\] Valutazione ottimistica è anche di soluzione ammissibile, quindi non ha senso continuare a migliorare sapendo che non si possono trovare soluzioni ammissibili migliori a quella calcolata
- \[N.A.\] Sottoproblema non ammissibile (Ei= ∅), dato che avremo l’insieme delle condizioni che determinano il problema più le condizioni che hanno generato i progenitori; potremmo 150 avere conflitti.
- Strategie di esplorazione:
- Depth First: Prendo il nodo più profondo e quindi tendo a chiudere molti nodi per ammissibilità e rimangono pochi nodi contemporaneamente aperti. Per contro, presenta il rischio di esplorare completamente sottoalberi con soluzioni scadenti
- Best Bound First: Scelgo il nodo con bound migliore (limita il numero di nodi visitati, ma l’esplorazione si ferma a livelli poco profondi, compromettendo la sicurezza dei bound scelti)
- Regole miste, usando diversi criteri per evitarne gli svantaggi
- Valutazione di soluzioni ammissibili: è necessario disporre di soluzioni ammissibili buone, ma si deve valutare il compromesso tra la qualità
- Criteri di arresto: si ferma quanto tutti i nodi sono dichiarati *fathomed* (metodo esatto)

Dato un PLI del tipo:

![Image on page 151, not described yet](images/f718e2147ccd.webp)

Togliendo il punto verde dal PLI rappresentato sul piano, significa risolvere il problema ignorando il vincolo di interezza e permette di ottenere un bound:

![Image on page 151, not described yet](images/08944161d801.webp)

![Image on page 151, not described yet](images/d0b76ac801c8.webp)

![Image on page 151, not described yet](images/9e11eaccdc5c.webp)

Quanto a lato (seconda da sx) rappresenta il rilassamento lineare del problema, definito appunto ignorando il vincolo di interezza sul problema con variabili continue (terza da sx), che è un problema di programmazione lineare intera. In questo modo, la soluzione per rilassamento lineare rappresenta un upper bound della soluzione PLI di partenza.

Vediamo ora come è possibile definire le varie componenti di un metodo di Branch and Bound per problemi di programmazione lineare intera.

Consideriamo il seguente problema, con relativa regione ammissibile e rilassamento continuo (questo si applica quando si usa il metodo del simplesso, altrimenti normalmente si usa il rilassamento lineare, come 151 anche indicato dalle dispense):

![Image on page 152, not described yet](images/2b9fdb09972f.webp)

![Image on page 152, not described yet](images/9d42f842b341.webp)

Consideriamo inoltre l’aggiunta dei vincoli di branching indicati con sottolineatura:

![Image on page 152, not described yet](images/2bc304ff2f30.webp)

Si consideri che non perdo soluzioni, ma tolgo l’unica soluzione non ammissibile:

![Image on page 152, not described yet](images/365776a2a7cd.webp)

![Image on page 152, not described yet](images/8c5a0b2b8841.webp)

Considerando inoltre il problema, avremo che per il rilassamento continuo, otteniamo una soluzione ammissibile. L’unica foglia non potato P2 è l’unico problema attivo, dopo aver trovato la soluzione ottima in 152

![Formula, read automatically: P1. Aggiorniamo incumbent= 23.5.](images/19025e45f162.webp)

![Image on page 153, not described yet](images/bc06f10b2ef8.webp)

Successivamente, otteniamo una soluzione frazionaria, che non ci va bene e rieseguiamo il branching. Ci spostiamo quindi nello spazio, risolvendo all’ottimo P2 con due successivi sottoproblemi.

![Image on page 153, not described yet](images/95435d6e0668.webp)

![Image on page 153, not described yet](images/980053ace0db.webp)

![Image on page 154, not described yet](images/183a22ce72db.webp)

![Image on page 154, not described yet](images/c8848b262c42.webp)

Chiudo successivamente il nodo essendo non migliorante:

![Image on page 154, not described yet](images/247b0206484b.webp)

![Image on page 154, not described yet](images/5a2ca9f34b98.webp)

![Image on page 154, not described yet](images/a7bc3195b47f.webp)

![Image on page 154, not described yet](images/99a660b9fe54.webp)

A questo punto, avremo che nessuna soluzione continua/intera soddisfa il problema, chiudendo il problema in quanto non ammissibile. In particolare, potiamo il nodo P4 per inammissibilità e dunque, avremo che la soluzione ottima è ottenuta in (3,2).

Il branching definito per rilassamento continuo su componenti frazionarie viene detto *dicotomico*, che permette volendo di dare priorità ad un valore piuttosto che un altro in branching (ulteriore vincolo di bound).

### Laboratorio 7 – Branch and Bound con AMPL

Noi sappiamo valutare bene un bound per un

![Image on page 155, not described yet](images/99c8d2a62513.webp)

problema PLI trascurando i vincoli di interezza.

Per esempio, per trovare nel seguente grafico una soluzione, creiamo un problema di PLI, “inscatolando” i punti blu all’interno di un politopo (con vari colori, indicando un “bounding” di volta in volta più stretto/tight).

Più vicina la formulazione è al politopo blu, meglio è il bound. Ogni bound viene calcolato con il rilassamento continuo.

- F2 è migliore di F1: fornisce bound più stringenti (più vicini all’ottimo): UB più bassi (per problemi di max) o LB più alti (per problemi di min)
- F3 è la formulazione ideale: permette di risolvere il problema al nodo radice (senza branching). Come dice il nome, non è sempre possibile scriverla.

Consideriamo che, in problemi come il cammino minimo, ipotizzando i vertici come interi, non serve risolverli con il rilassamento continuo. In alcuni contesti, se particolarmente complesso per presenza di tanti nodi, si usa la tattica del *diving* per esplorarli tutti. Normalmente, basta il B&B.

Ora, creiamo un file *kp.mod* (*kp* per *knapsack*, essendo il problema dello zaino):

![Image on page 155, not described yet](images/314f3b84fb23.webp)

```
var x1 <= 1 >= 0;
var x2 <= 1 >= 0;
var x3 <= 1 >= 0;
var x4 <= 1 >= 0;
var x5 <= 1 >= 0;
var x6 <= 1 >= 0;
maximize f: 22.5*x1 + 30.0*x2 + 40.3*x3 + 11.1*x4 + 14.7*x5 + 9.1*x6;
s.t. v: 10*x1 + 15*x2 + 21*x3 + 6*x4 + 8*x5 + 5*x6 <= 47;
```

Ora, creiamo un file *kp.run* nel quale mostriamo tutte le variabili. Si noti che esiste una sola variabile frazionaria (x4), mentre le altre rimangono intere. La risoluzione iniziale conduce ad avere 94.65.

```
reset;
model kp.mod;
solve;
display f;
display x1,x2,x3,x4,x5,x6;
```

Implementando il primo branching secondo l’ordine BBF (Best Bound First), si nota che si aggiunge nel file .mod seguendo l’implementazione grafica. La valutazione segue entrambe le strade (P1 e P2, dato che cerchiamo ogni volta il bound migliore. In questo caso, eseguiamo il branching rispetto ad x4.

Durante tutto l’esercizio, si assume che le uguaglianze siano intese come disuguaglianze nell’albero, cioè che andando a sx si abbia ≤, mentre andando a dx si abbia ≥.

Note importanti di ragionamento

- Si considera lo sviluppo su un altro branch nel momento in cui ho un nodo non ammissibile e l’altro invece si, quindi torno “ad un altro nodo aperto”.
- La scelta di xi per il branching non è casuale; si prendono le variabili frazionarie (quindi, quelle non intere ma decimali) ottenute per quel nodo e lo segno subito
- In caso di scelta tra variabili frazionarie, prendo quella più vicina all’intero
- *A meno che non diversamente specificato*, meglio arrotondare per eccesso tale da avere meno decimali nei calcoli successivi

![Image on page 156, not described yet](images/e49b91c42cab.webp)

```
s.t. bb01: x4 <=0; (per P1)
s.t. bb01: x4 >= 1; (per P2)
```

Risolvendo, si trovano I bound, come si vede con l’inserimento del vincolo x4 ≥1. In questo caso, si va sempre ad arrotondare rispetto al decimale (quindi, la soluzione qui sotto si arrotonda per 94.30; sulle slide, i decimali sono tutti shiftati avanti di un decimale, quindi qui è 94.31):

```
ampl: include kp.run;
MINOS 5.51: optimal solution found.
3 iterations, objective 94.3047619
f = 94.3048
x1 = 1
x2 = 1
x3 = 0.761905
x4 = 1
x5 = 0
x6 = 0
```

Lasciamo i nodi aperti, proseguendo per il secondo ramo di branching, andando a prendere il valore più alto tra quelli presenti, quindi da P1, esplorando entrambe le possibilità:

![Image on page 156, not described yet](images/e6b5032bd3f6.webp)

Prima possibilità (P3) → Risultato: 94.0667 = 94.07

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
```

Seconda possibilità (P4) → Risultato: 94.62

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 1;
```

Per entrambi i risultati, abbiamo dei coefficienti decimali, dunque frazionari e che non contribuiscono correttamente alla soluzione.

Continuando:

![Image on page 157, not described yet](images/f577d2e690b7.webp)

Prima possibilità (P5) → Risultato: 92.8

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 <= 0;
```

In questo caso, mi fermo, dato che ho trovato una soluzione ammissibile. Infatti, tutti i coefficienti xi sono interi e non frazionari:

```
ampl: include kp.run;
MINOS 5.51: optimal solution found.
3 iterations, objective 92.8
f = 92.8
x1 = 1
x2 = 1
x3 = 1
x4 = 0
x5 = 0
x6 = 0
```

Aggiorniamo incumbent, che diventa pari a 92.8.

Seconda possibilità (P6) → Risultato: 94.2238 (teniamo aperto in quanto i coefficienti sono frazionari)

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 >= 1;
```

Andiamo all’altro ramo dalla parte di P2, stavolta eseguendo il branching rispetto ad x3. Scelgo P8 in quanto è la soluzione più grande (migliore) e non ha xi frazionari. Direttamente, essendo 87.4 più piccolo dell’incumbent, lo poto (“fathomed”) in quanto è non migliorante.

![Image on page 157, not described yet](images/063ce9e97cd5.webp)

Per P7 avremo 87.4:

```
s.t. bb01: x4 >= 1;
s.t. bb02: x3 <= 0;
```

Per P8 avremo 93.9:

```
s.t. bb01: x4 >= 1;
s.t. bb02: x3 >= 1;
```

Proseguendo nel branching rispetto a P6:

![Image on page 158, not described yet](images/7ee99053f7bc.webp)

Per P9 avremo 61.6 (soluzione ammissibile ma non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 >= 1;
s.t. bb04: x3 <= 0;
```

Per P10 avremo 93.9 (nodo da esaminare successivamente, lo teniamo aperto):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 >= 1;
s.t. bb04: x3 >= 1;
```

Continuiamo il branching da P4:

![Image on page 158, not described yet](images/4f77bff39d98.webp)

Per P11 avremo 76.3 (soluzione ammissibile ma non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 1;
s.t. bb03: x3 <= 0;
```

Per P12 avremo 93.5 (nodo da esaminare successivamente, lo teniamo aperto):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 1;
s.t. bb03: x3 >= 1;
```

Supponiamo di volerci fermare nelle iterazioni; non abbiamo trovato la soluzione ottima, tuttavia abbiamo trovato una soluzione ammissibile (incumbent= 92.8) e non guadagneremo mai più della soglia iniziale (94.65). Sviluppando l’albero, abbiamo operato tante divisioni in sottoproblemi. La migliore stima del nodo rimasto aperto, fino ad ora, avremo 93.9; qualsiasi strada che abbiamo, guadagneremo meno.

Al massimo, convergeremo 93.9; *man mano che si sviluppa l’albero, la stima all’ottimo diventa più precisa*. La f.o. è compresa tra 92.8 e 93.9, perdendo al massimo 1.1 milioni di euro.

In questo caso, essendo un problema di massimo, sviluppando il problema, il bound diventa sempre più piccolo.

Sviluppiamo il branching da P8:

![Image on page 159, not described yet](images/028c05217998.webp)

Per P11 avremo 92.24 (soluzione non ammissibile dato che non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 >= 1;
s.t. bb02: x3 >= 1;
s.t. bb03: x2 <= 0;
```

Per P11 avremo 92.65 (soluzione non ammissibile dato che non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 >= 1;
s.t. bb02: x3 >= 1;
s.t. bb03: x2 >= 1;
```

Continuiamo con P10 e P12 che sono rimasti aperti (inserendo sempre i vincoli dei predecessori):

![Image on page 159, not described yet](images/c5a9db9fca4c.webp)

Per P15 avremo 71.9 (soluzione non ammissibile dato che non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 >= 1;
s.t. bb04: x3 <= 1;
s.t. bb05: x2 <= 0;
```

Per P16 avremo 92.9 (soluzione non ammissibile dato che non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 <= 0;
s.t. bb03: x6 >= 1;
s.t. bb04: x3 >= 1;
s.t. bb05: x2 >= 1;
```

Teniamo quest’ultima soluzione essendo migliorante in ottica branching.

Vado ora verso P12 creando P17 e P18.

![Image on page 160, not described yet](images/245ecc62af37.webp)

Per P17 si ottiene 86.6 (soluzione ammissibile dato che tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 1;
s.t. bb03: x3 <= 1;
s.t. bb04: x2 <= 0;
```

Per P18 si ottiene 91.75 (soluzione non ammissibile dato che non tutte le xi sono intere e sarebbe non migliorante e lo poto “fathomed”):

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 1;
s.t. bb03: x3 >= 1;
s.t. bb04: x2 >= 1;
```

Proseguendo poi con l’ultimo ramo:

![Image on page 160, not described yet](images/a7a8748182af.webp)

Per P20 si ha una soluzione del tipo *impossible deduced bounds* (dato che ci sarebbe errata corrispondenza tra lower bound ed upper bound la soluzione sarebbe non ammissibile per P20.

```
s.t. bb01: x4 <= 0;
s.t. bb02: x5 >= 0;
s.t. bb03: x6 >= 1;
s.t. bb04: x3 >= 1;
s.t. bb05: x2 >= 1;
s.t. bb06: x1 >= 1;
```

In questa esecuzione, troverei Per P19 invece si ha una soluzione non migliorante.

Il B&B possiede sempre una valutazione ottimistica (upper bound, valore oltre il quale non andare per

```
problemi di massimo, oppure lower bound, valore oltre il quale non scendere per problemi di minimo);
```

tramite questi, capiamo sempre se la soluzione può essere ammissibile.

![Image on page 160, not described yet](images/0c9345f9d8d5.webp)

Risolviamo un altro problema:

![Image on page 161, not described yet](images/5de569533564.webp)

Creiamo il corrispondente modello, molto semplice, nel file *pli.mod*:

```
var x1 >=0;
var x2 >=0;
var x3 >=0;
var x4 >=0;
var x5 >=0;
var x6 >=0;
maximize f: 3*x1 - 8*x2 + 3*x3 - 8*x4 + 13*x5;
s.t. v1: -2*x1 + 7*x2 + 4*x3 + 1.5*x4 + 9*x5 <= 16;
s.t. v2: -6*x1 + 5*x2 + 5*x3 + 7.2*x4 - 3*x5 >= 7;
```

Poi, il corrispondente file *pli.run*:

```
reset;
model pli.mod;
solve;
display f;
display x1,x2,x3,x4,x5,x6;
```

Adottiamo quindi la stessa logica esplorata nel dettaglio di prima, sempre con ordine BBF. Ci sono due variabili frazionarie, ma non abbiamo un criterio preciso di scelta. Prendiamo, quindi, la variabile frazionaria più vicina al corrispondente intero e useremo questo come vincolo. Eseguiamo quindi branching su x3, ponendo da una parte ≤5 e dall’altra x3 ≥6:

![Image on page 161, not described yet](images/3bb6555d74b9.webp)

Eseguiamo il branching sui due nodi precedenti. Per BBF scelgo chiaramente P2 essendo problema di massimo e proseguo su quello:

![Image on page 161, not described yet](images/daf0fc701471.webp)

Inseriamo i vincoli di branching e nel caso di P3 avremo che non è ammissibile.

```
s.t. bb01: x3 >= 6;
s.t. bb02: x1 <= 4;
ampl: include pli.run;
presolve, constraint v2:
      all variables eliminated, but lower bound = 1 > 0
Infeasible constraints determined by presolve.
```

Correttamente, l’altro risulta 26.79:

```
s.t. bb01: x3 >= 6;
s.t. bb02: x1 >= 5;
```

Proseguendo con P4, avremo una soluzione non ammissibile e l’altra corretta, che teniamo aperta.

![Image on page 162, not described yet](images/914f2234ba18.webp)

Ancora, avremo P7 e P8. Anche qui, avremo due soluzioni aperte. Tra le due, sceglieremo comunque P7 ma qui rimangono aperte entrambe e quindi torniamo verso P1, che era rimasto aperto.

![Image on page 162, not described yet](images/d5c5de84cee3.webp)

Torniamo a P1 che è rimasto aperto.

![Image on page 162, not described yet](images/a3c68ae4deb1.webp)

Tra le due, andremo a sviluppare su P10 essendo il maggiore e proseguiamo con il branching:

![Image on page 162, not described yet](images/f21c73feee96.webp)

In questo punto, troviamo entrambi nodi aperti, quindi fermo lo sviluppo in questa direzione e vado verso P7. In questo punto, trovo che P13 è una soluzione possibile, mentre P14 sarà considerata non ammissibile.

![Image on page 162, not described yet](images/09d0d5329d68.webp)

Nel ramo di P13, arrivo verso P15, che, come si vede, è soluzione ammissibile:

```
ampl: include pli.run;
MINOS 5.51: optimal solution found.
1 iterations, objective 25
f = 25
x1 = 5
x2 = 0
x3 = 6
x4 = 1
x5 = 0
x6 = 0
```

Contrariamente a ciò, P16 non è ammissibile. Vari nodi esplorati, come P3 e P12 sono considerati non miglioranti, in quanto minori a 25, attuale valore peraltro di incumbent.

Concludendo, nell’ultimo ramo di branch, dove troveremo P19 soluzione ammissibile ma non migliorante, P20 non ammissibile semplicemente.

![Image on page 163, not described yet](images/03832477bcad.webp)

Troviamo l’incumbent dopo 15 nodi; provare a risolvere li stesso problema con arrotondamenti

![Image on page 163, not described yet](images/eb79327abaca.webp)

Andando a provare fisicamente la versione A delle varianti (soluzione ammissibile approssimando per difetto la soluzione frazionaria) di cui si riporta l’albero completo sotto, alcune osservazioni:

- Tutto ciò che viene segnato non ammissibile è tale perché usando AMPL risulta “infeasible” - La prima soluzione ammissibile trovata è 24, poi eseguendo il B&B a destra si trova 25
- Rispetto all’albero precedente, l’approssimazione permette di chiudere prima l’albero, ma non di risparmiare il numero di nodi valutati

![Image on page 164, not described yet](images/ad3d342fef73.webp)

Andando a provare fisicamente la versione B delle varianti (migliorare il bound mettendo ad intero approssimando per difetto \[quindi utilizza anche la variante A, ecco perché A+B nell’immagine\])la valutazione della f.o. in quanto *nello specifico problema* variabili ed f.o. sono interi), di cui si riporta l’albero completo sotto, alcune osservazioni:

- Approssimare all’intero inferiore individua meno nodi e permette di chiudere subito altri nodi ancora, altrimenti reiterati fino a successivi bound (quindi, si affina meglio la valutazione). Questo funziona, essendo problema di massimo.

![Image on page 164, not described yet](images/70e796b4fc97.webp)

### Esercizi sul Branch and Bound

![Image on page 165, not described yet](images/2c7ccc4129d5.webp)

![Image on page 165, not described yet](images/8c63b34ad5c2.webp)

![Image on page 165, not described yet](images/d46874bf20fa.webp)

![Image on page 166, not described yet](images/be41a2c0b3e3.webp)

![Image on page 166, not described yet](images/0a007b4c0d2f.webp)

- Min o Max? → Problema di massimo → \[SA; UB\]
- Se fosse problema minimo, di padre in figlio il LB cresce; tuttavia, andando da E1 ad E3 il LB passa da 6.4 a 6.1 e non cresce; sicuramente non è problema di massimo
- Se fosse problema massimo, di padre in figlio l’UB diminuisce; andando in basso, di fatto si ha questa condizione
- Per i punti ??, andremo ad inserire un valore compreso tra 9.4 (se vogliamo che sia problema di max, non deve essere superiore al nodo del padre) e inferiore al maggiore dei figli), quindi 7.4 → 7.4 ≤ ? ? ≤9.4
- Intervallo ottimo?
- Ci serve un incumbent, che viene cercato tra tutti i possibili LB (cerco il più grande tra i LB essendo di massimo); l’incumbent è 7.0
- Per gli UB, cerco tra i soli nodi aperti, quindi E3, E4, E5, E6
- Prendo il valore più alto tra i nodi aperti, quindi 8.2

![Formula, read automatically: • Quindi \[7.0; 8.2\]](images/71a386f820fc.webp)

- Nodi da chiudere?
- Controllo se l’UB sia migliore della soluzione incumbent in mano (quindi, 7), quindi ≥ e chiudo tutti i nodi che promettono di meno di S.A.
- Posso chiudere E6, in quanto 6.9 non è migliore di 7
- Posso chiudere E4, in quanto 7 non è migliore di 7
- Qual è il nodo esplorato con una strategia best bound first?
- Si sceglie il nodo con il miglior UB, quindi Il nodo E5
- Supponiamo di sviluppare il nodo di best bound first E5 e di ottenere due nodi E7 e E8, nel quale E8 porta ad una soluzione ammissibile, mentre E7 porta a due valori. Quali sono possibili valori per LB e UB tali che chiudo tutti i nodi (riconosco subito la soluzione ottima)?
- Controllo tra i nodi aperti, quindi E3 ed E8
- Il LB deve essere \>= all’incumbent dei nodi che si vogliono chiudere (quindi, al loro UB), mentre l’UB deve essere compatibile con il fatto di essere figlio del nodo best-bound first, quindi essere \<= UB del nodo padre. Prenderò qualsiasi nodo con LB≥7.4 e UB≤8.2.
- Per chiudere anche lo stesso E8 basterà prendere un qualsiasi valore dentro a questo intervallo.

Consigli dell’esame:

- 2 ore e un quarto di durata
- Pianificare l’esame, sapendo che occorre fare bene l’esercizio 1 (scrivendo domini, non scrivendo cose non lineari, inserendo alcuni vincoli logici)
- Il progetto conviene farlo dopo l’esame, solo nel caso si voglia migliorare il voto; l’importante è fare il progetto e consegnarlo nell’anno in corso; modalità e dettagli si discutono con il prof, previa sua accettazione

### Tutorato del prof: Svolgimento alcuni esercizi Appello 10/02/2020 Tema A

Si possono individuare le seguenti variabili:

```
// xi: numero di pantaloni secondo il modello i∈{1,2}
// yj: numero di spezzoni tagliati secondo gli schemi j∈{A, B, C, D}
```

Passando ai vincoli, abbiamo che:

- “si vogliono tagliare almeno 10 spezzoni secondo lo schema A”

![Formula, read automatically: yA≥10](images/dc6802a8a243.webp)

- “i pantaloni di modello 1 devono essere al più il doppio dei pantaloni di modello 2”

![Formula, read automatically: x1 ≤2 ∗x2](images/e6a82ec83bc6.webp)

La f.o è come segue (considerando ricavi e costi):

![Formula, read automatically: max 80x1 + 110x2 −2yA−4yB−3yC−1yD s. t. xi∈Z+, i∈{1,2\], yj∈Z+, j∈{A, B, C, D}](images/2e4e1f029c6c.webp)

Considero che la quantità di pantaloni sia ≤ al numero di spezzoni tagliati:

![Formula, read automatically: 2x1 + 3x2 ≤5yA+ 7yB+ 13yC+ 11y\_D //tasche 2x1 + 2x2 ≤4yA+ 10yB+ 5yC+ 8yD //gambe 5x1 + 4x2 ≤12yA+ 4yB+ 8yC //rinforzi](images/e9b87c3ae559.webp)

Dobbiamo dire che abbiamo al massimo 500 spezzoni:

![Formula, read automatically: yA+ yB+ yC+ yD≤500](images/a17052e49d0d.webp)

Altro vincolo sta sul tempo:

![Formula, read automatically: 1 2 yA+ 3yB+ yC+ yD≤700](images/d529f806aae1.webp)

- “si possono tagliare spezzoni di al massimo tre schemi diversi” zj: 1 se taglio j∈{A, B, C, D}, 0 altrimenti

![Formula, read automatically: zA+ zB+ zC+ zD≤3](images/a67d4155a270.webp)

Occorre attivare le variabili:

![Formula, read automatically: yA≤MzA, yB≤MzB, yC≤MzC, yD≤MzD](images/fdea2b421644.webp)

Oppure (stessa cosa):

![Formula, read automatically: yj≤Mzj, j∈{A, B, C, D}](images/29b6a240a5a6.webp)

Per M costante sufficientemente grande

- “si vogliono ottenere rinforzi da almeno due schemi diversi”

Non ci sono rinforzi su D, quindi:

![Formula, read automatically: zA+ zB+ zC≥2](images/29fd3c426ded.webp)

Per i 6 crediti va bene, per i 7 serve considerare i vincoli spuri. Mettendo tutte le variabili ad 1, nessuno mi impedisce di mettere tutte le variabili ad 1 senza produrre nulla.

Quindi, per gli spuri:

yA≥zA //devo avere almeno un rinforzo da qualche parte

E similmente:

![Formula, read automatically: yB≥zB, yC≥zC](images/010efb82a021.webp)

- “ci sono quattro linee di produzione, ciascuna dedicata a uno schema diverso, e il costo complessivo per il setup delle linee di produzione è di 3000 euro se si usano fino a due linee, 3500 se ne usano di più”

La decisione è capire se pago o meno 500 euro in più, tanto comunque pagherò sempre almeno 3000. In f.o., si usa una variabile binaria w∈{0,1}, per cui:

![Formula, read automatically: max 80x1 + 110x2 −2yA−4yB−3yC−1yD−500w](images/ceecc5e4c721.webp)

Complicandosi la vita, si potrebbe scrivere, al posto di 500w

![Formula, read automatically: −3500w−3000(1 −w)](images/05aa550805eb.webp)

Vogliamo legare a w il fatto di usare 2 o 4 linee diverse, quindi, usando l’idea di prima: vale 1 quando w= 4, vale 0 quando w= 2 → 4w+ 2(1 −w) oppure 2 + 2w

![Formula, read automatically: zA+ zB+ zC+ zD≤4w+ 2(1 −w)](images/e1ea07e973e3.webp)

![Formula, read automatically: zj∈{0,1}, w∈{0,1}](images/72876baf9167.webp)

Esercizio 5 – PDF di Modellazione

![Image on page 168, not described yet](images/eb20e405c49c.webp)

xij: € investiti in i∈{A, B, C, D} all’inizio del mese j∈{1,2,3,4}

![Formula, read automatically: xA1 + xB1 + xC1 + xD1 ≤100000 //(aprile)](images/d875eae35634.webp)

SI considera che ritornano tutti gli investimenti e i capitali che ho investito:

![Formula, read automatically: xA2 + xB2 + xC2 + xD2 ≤100000 + 0.1xA1 −xB1 −xC1 + 0.15xD //(maggio)](images/45dbc0c44338.webp)

```
//xC3 = 0 in soluzioni ottime, perché tanto tornerebbe dopo 3 mesi
```

![Formula, read automatically: xA3 + xB3 + xC3 + xD3 ≤100000 + 0.1xA2 + 0.19xB1 + 0.15xD1 + 0.1xA2 + 0.15xD2 −xC1 −xB2 −xC2](images/9fee3d924231.webp)

```
//(giugno)
```

![Formula, read automatically: xA4 + xD4 ≤100000 + 0.1xA1 + 0.19xB1 + 0.33xC1 + 0.15xD1 + 0.1xA2 + 0.19xB2 + 0.15xD2 + 0.1xA3 + 0.15xD3 −xC2 −xB3 //(luglio) 0.1(xA1 + xA2 + xA3 + xA4) + 0.19(xB1 + xB2 + xB3) + 0.33(xC1 + xC2) + 0.15(xD1 + xD2 + xD3 + xD4) ≥150000 //(agosto)](images/d16c705b1152.webp)

Per la f.o., si deve minimizzare il livello di rischio:

![Formula, read automatically: min 2(xA1 + xA2 + xA3 + xA4) + 3(xB1 + xB2 + xB3) + 5(xC1 + xC2) + 4(xD1 + xD2 + xD3 + xD4)](images/226f811fd65b.webp)

- “a inizio maggio, non è possibile investire nello stesso periodo sia in B che in C”

Logicamente, si esprime come un OR logico

![Formula, read automatically: yB2, yC2 ∈{0,1}, con yij= 1 se xij= 0, 0 altrimenti yB2 + yC2 ≤1](images/424abdb13a14.webp)

Occorre poi attivare le variabili:

![Formula, read automatically: xB2 ≤MyB2, xC2 ≤MyC2](images/76aa9298df83.webp)

Per M costante sufficientemente grande

- “per poter usufruire dell’investimento A ad inizio aprile è necessario investire, nello stesso periodo, almeno 10000 euro in B e 30000 euro in D”

```
//zB= 1 se almeno 10000 in B, 0 altrimenti
//zD= 1 se almeno 30000 in D, 0 altrimenti
```

Quando A vale qualcosa, almeno una delle due tra B e D vale 0:

![Formula, read automatically: xA1 ≤MzB, xA1 ≤MzD](images/a125f2fce320.webp)

Poi:

![Formula, read automatically: xB1 ≥10000zB, xD1 ≥30000zD](images/f47d205a47f9.webp)

- “è possibile investire solo multipli interi di 1000 euro”

Questo ha a che fare con i domini:

![Formula, read automatically: xij∈R+,](images/fabde8b6195b.webp)

Ho due modi per scriverlo: xij∈Z+, (modificando tutti i vincoli esprimendo tutto in migliaia di euro, es. 150000 come 150) wij∈Z+, xij= 1000wij (vincolo più generale, per esprimere tutto in funzione delle migliaia di euro

### Tutorato del prof: Soluzioni ad alcuni esercizi di “Varie”

Condizioni di ottimalità del simplesso → (da inserire)

Condizioni di complementarietà primale-duale

- (Slide 27/32 NO, in quanto dedicate alla dualità forte)
- (Prima definizione slide 28/32)
- (Forma delle condizioni che applichiamo a 31/32, come enunciato, poi usiamo quelle a 32/32)

![Image on page 169, not described yet](images/ffee81ee5699.webp)

A) Dati due problemi generici *mix* e *max* nelle forme:

![Formula, read automatically: mincTx Ax ∼b x∼0 max uTb uTA∼c uT∼0 x̅ e u̅ ottime ⟺ ui̅(uTAj−cJ) = 0 xj̅(aiTx−bi) = 0](images/faabeb327572.webp)

![Formula, read automatically: Con x̅ ammissibile primale e u̅ ammissibile duale](images/c9250ead3921.webp)

1) Verifica dell’ammissibilità primale della soluzione data

X è ammissibile primale?

![Formula, read automatically: x1 + x2 = 1 (OK), 2x1 + x2 + x3 = 0 (OK) 2x1 −x2 −x3 = 4 (OK) 2x1 −x3 \> 1 (OK) x1 \> 0, x2 libera, x3 \< 0](images/667a3b128a98.webp)

2) Passaggio al problema duale

![Formula, read automatically: minu1 + 0u2 + 4u3 −1u4 s. t. u1 + 2u2 + 2u3 + 2u4 ≥3 u1 + u2 + u3 = −1 u2 −u3 −u4 ≤0 u1 ≤0, u2 \<≥0, u3 libera, u4 ≤0](images/41ffe30f33ea.webp)

3) Condizioni di complementarietà primale-duale

![Formula, read automatically: x1(u1 + 2u2 + 2u3 + 2u4 −3) = 0 →1(u1 + 2u2 + 2u3 + 2u4 −3) → u1 + 2u2 + 2u3 + 2u4 = 3](images/f4fd5a846c38.webp)

x2(u1 + u2 + u3 + 1) = 0 → Vero per ammissibilità duale (x2 = 0 per il fatto delle condizioni di complementarietà, non tanto perché x2 = 0

![Formula, read automatically: x3(u2 −u3 −u4 −0) = 0 → u2 −u3 −u4 −0 u1(x1 + x2 −1) = 0 →u1 ∗0 →0 → // u2(2x1 + x2 + x3 −0) = 0 →u2 ∗0 = 0 → //](images/390aaadcf09b.webp)

u3(2x1 −x2 −x3 −4) = 0 → Vero per ammissibilità primale

![Formula, read automatically: u4(2x1 −x3 −1) = 0 →u4 ∗5 = 0 →u4 = 0](images/904ec08c1fbe.webp)

4) Sistema di equazioni per l’imposizione delle condizioni di complementarietà primale duale (ccpd) trovate e delle condizioni di ammissibilità duale:

![Formula, read automatically: u1 + 2u2 + 2u3 + 2u4 = 3 (CCPD)](images/29d92c75e6ed.webp)

u1 + u2 + u3 = −1 (ammissibilità duale)

![Formula, read automatically: u2 −u3 −u4 = 0 (CCPD)](images/c695cebc4083.webp)

u4 = 0 (CCPD

![Formula, read automatically: u1 = −1, u2 = 1, u3 = 1, u4 = 0](images/85ada198749f.webp)

5) Verifica ammissibilità duale

![Formula, read automatically: u1 \< 0, u2 \> 0, u3 libera, u4 = 0](images/d7963060f5ca.webp)

Primo vincolo duale a posto per costruzione, secondo vincolo duale a posto per costruzione, terzo vincolo duale a posto per costruzione

6) Conclusioni

La u è ammissibile duale ed è in scarti complementare con la x data ⇒ ottime

![Image on page 171, not described yet](images/593ce84b161c.webp)

Qui usiamo Bellman-Ford e non Dijkstra

![Image on page 171, not described yet](images/7f90ef150520.webp)

Qui possiamo applicare Dijkstra, essendo migliore computazionalmente

![Image on page 171, not described yet](images/09e748a46cdb.webp)

Qui possiamo applicare Bellman-Ford, avendo il maggior numero di archi; può succedere che applicando Dijkstra arriviamo alla convergenza, ma qui non è corretto applicarlo. Si consideri che applichiamo sempre 171 Bellman-Ford con i nodi aggiornati. Le etichette non sono stabili, dato che ci sono cammini con al massimo 4 hop e non trovo particolari alberi (avrei bisogno di ulteriori iterazioni).

Domanda: La complessità computazionale di Dijkstra da cosa dipende?

Risposta: Dal numero di nodi e dal numero di archi (soprattutto quest’ultimo)

Svolgiamo il seguente esercizio:

![Image on page 172, not described yet](images/714aad9a7842.webp)

a) Il miglior algoritmo in questo contesto è Dijkstra, in quanto più efficiente e usabile in quanto tutti i costi ridotti sono positivi. b) Ora, il calcolo dei cammini minimi, riportati in tabella. Si ricorda che:

- v̂ rappresenta l’etichetta minima di ogni iterazione
- S̅ rappresentano le etichette ancora da fissare
- Il segno \* rappresenta l’etichetta fissata
- Il segno – rappresenta l’etichetta controllata ma non aggiornata
- Il segno x rappresenta l’etichetta non controllata perché il nodo è già fissato
- Gli spazi vuoti servono per indicare che non considero più l’etichetta nelle varie iterazioni in quanto fissata
- L’algoritmo termina quando non ci sono più nodi in S̅
- Ad ogni passo, seleziono il minimo e il nodo *raggiunto arrivando dal minimo*

| Iterazione | Nodo A | Nodo B | Nodo C | Nodo D | Nodo E | Nodo F | Nodo G | Nodo H | S̅ | v̂ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Inizio | 0 | +∞ | +∞ | +∞ | +∞ | +∞ | +∞ | +∞ | A, B, C, D, E, F, G, H |  |
| ℎ = 1 | \* | 1 A | 3 A | 4 A |  |  |  |  | B, C, D, E, F, G, H | A |
| ℎ = 2 |  | \* |  |  |  |  | 3 B |  | C, D, E, F, G, H | B |
| ℎ = 3 |  |  | \* |  | 6 C |  |  | 5 C | D, E, F, G, H | C |
| ℎ = 4 |  |  |  |  |  | 4 G | \* |  | D, E, F, H | G |
| ℎ = 5 |  |  |  |  |  | \* |  |  | D, E, H | F |
| ℎ = 6 |  |  | x | \* |  | x |  |  | E, H | D |
| ℎ = 7 |  |  |  |  | − |  |  |  | E | H |
| ℎ = 8 |  |  |  |  | \* | x |  |  | ∅ | E |

c)

Pertanto, come abbiamo visto per gli algoritmi label correcting in caso di convergenza, è possibile derivare l’albero (risp. il grafo) dei cammini minimi attraverso i puntatori ai predecessori (risp. la verifica della saturazione dei vincoli duali sugli archi).

Concretamente, avremo che:

- In rosso riportiamo l’albero dei cammini minimi
- In arcobaleno riportiamo il grafo (composto come sempre da *tutti* i cammini minimi, quindi fissando le etichette ottime con lo stesso colore e scegliendo come cammino sia l’albero che tutte le altre etichette con costo ≤); in questo caso, grafo ed albero sono diversi.

![Image on page 173, not described yet](images/b53c3f0ac532.webp)

- Le condizioni impongono di avere un coefficiente di costo ridotto con tutti i coefficienti sotto di esso ≤0 e la condizione specifica per il valore della f.o. + z= zB̅̅̅ + c̅ℎxℎ e procedendo, il valore in base sarà xBi= bi̅ −ciℎ̅̅̅̅x. Quest’ultima è ≥0 e, per qualsiasi valore, si avrà un valore della soluzione ammissibile; tuttavia, la f.o. va a −∞, in quanto c̅ℎ è \< 0.
- Supponendo di avere una variabile a costo ridotto negativo che facciamo entrare in base. Con gli stessi ragionamenti ed equazioni di prima e avremo xℎ≤ di un certo valore. Con il sistema di prima, scelgo la variabile che esce dalla base come il minimo dei rapporti, essendo sicuro che quella sarà 0, mentre tutte le altre saranno diverse da 0. Essendo problema di ammissibilità, devo garantire che le variabili siano tutte ≥0; per fare questo, scelgo le variabili che rispettano la regola del rapporto minimo. Quindi bi̅ −ciℎ̅̅̅̅x≥0.

Nel caso delle risposte sulle complessità, basti guardare le dispense, nel caso aggiungere alcune considerazioni.

![Image on page 173, not described yet](images/448d2bb40f33.webp)

Basi ottime:

- \[x3, x5, x1\] → Data direttamente dal problema

Sfrutto il fatto che la base è degenere (con stessa soluzione ottima, ma la base è diversa)

Con la regola del rapporto minimo, individuo basi alternative

![Formula, read automatically: B2 = \[x2 x5 x1\] B3 = \[x4 x5 x1\]](images/77166df7a42e.webp)

Nel tableau capiamo che ci sono infinite soluzioni ottime avendo uno zero in più nella riga dei costi ridotti, con le stesse soluzioni ammissibili facendo l’operazione di pivot.
