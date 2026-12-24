---
title: "Basi di dati semplici (per davvero)"
lang: it
pages: 170
---

# Basi di dati semplici (per davvero)

![Image on page 1, not described yet](images/c2850142a586.webp)

## Basi di dati semplici (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Introduzione alle basi di dati e concetti base/Capitolo 1

Le *basi di dati* sono un insieme consistente, persistente, organizzato e condiviso dei dati utilizzati. Al di là di questo, si parla di dati, entità presente prima di ogni elaborazione e che devono essere interpretate sotto forma di informazioni. I dati stessi codificano le informazioni dando rappresentazioni più precise di informazione e conoscenza, magari per analisi o altri scopi.

Esse sono gestite dai *DBMS (Database Management System)* garantendo privacy, affidabilità, efficienza ed efficacia. In generale i database possono contenere molti dati, ammettiamo per esempio terabyte di dati o miliardi di record (*grande*), indipendente dalla singola esecuzione di un programma (*persistente*), dando appunto ai vari utenti accesso in vari modi alle porzioni della base di dati acceduta (*condivisa*).

Naturalmente si deve garantire ridondanza, informazioni ripetute e che devono essere mantenute in maniera sicura per evitare incoerenze. A tale scopo, attenzione al controllo della concorrenza, magari anche con utilizzo di strutture come lock o semafori, assieme a meccanismi specifici di autenticazione. L’uso dei DBMS cerca di garantire *l’affidabilità*, resistendo a malfunzionamenti hardware/software, gestendo le *transazioni*, quindi un insieme di operazioni che modificano lo stato di una base di dati. Prendiamo l’esempio di trasferimento di fondi, classico esempio del prelievo/versamento; quindi, rimozione e/o aggiunta tra basi di dati, magari anche in contemporanea; qui si vede che l’ordine delle operazioni è fondamentale.

Naturalmente le risorse devono essere bastevoli tali che il sistema informativo stesso possa essere considerato efficiente. A noi interessa di più l’efficacia rispetto all’efficienza.

I dati sono organizzati normalmente secondo modelli di dati utilizzati per organizzare dati di interesse e quindi descriverne la dinamica, quindi con il modello relazionale, creando degli insiemi di record omogenei. Ogni riga è una *tupla* (prodotto cartesiano di n domini, matematicamente parlando), combinando tra di loro tutti i possibili elementi; in altri termini è un singolo elemento di un database relazionale caratterizzato da uno o più attributi. Un esempio è:

![Image on page 4, not described yet](images/4546e0a5515f.webp)

In ogni base di dati vi è lo *schema,* che descrive la struttura di un database (aspetto intensionale, quindi che non cambia nel tempo, es. intestazioni delle tabelle) e l’*istanza*, con i valori attualmente utilizzati e che possono cambiare anche molto rapidamente (ad es. il corpo di ciascuna tabella).

In generale avremo due tipi di modelli:

1) *logici*, adottati dai DBMS organizzando i dati a livello logico, sono utilizzati dai programmi e sono indipendenti dalle strutture fisiche. Possiamo per esempio enunciare modelli di tipo relazionale, reticolare, gerarchico, ad oggetto, XML, ecc.

2) *concettuali*, rappresenta i dati in modo indipendente, cercando di descrivere i concetti reali e spesso usati nelle fasi preliminari di progettazione. Il modello in questo senso più diffuso è il cosiddetto *Entity-Relationship.*

A tale scopo definiamo così l’architettura, intendendo come utente ciò che viene creato dalla macchina finale per gestire tutto ciò; più in generale segue lo schema ANSI/SPARC (considerato standard).

![Image on page 5, not described yet](images/bae358e2c364.webp)

A noi interessa soprattutto il livello *logico* piuttosto che quello *fisico*, indipendenti l’uno dall’altro. Si accenna anche lo scherma *esterno* (schema logico e interno visibile da altre entità). Se io volessi verificare una serie di informazioni, esso verrebbe fatto tramite una *vista*, vedendo una certa porzione di database in un certo momento con una query, ad esempio, e ciò viene fatto proprio per semplificarle e garantire privacy nel loro accesso.

Altro contributo all’efficacia delle basi di dati tramite linguaggi testuali interattivi (SQL), o anche comandi immersi in un linguaggio ospite (Pascal, Java, C, interagendo con SQL), tramite interfacce amichevoli (quindi non testuali).

Un esempio di interrogazione/query fatta per mezzo di SQL:

![Image on page 5, not described yet](images/8eed97c33ef8.webp)

La nostra interazione grafica verrà fatta con POSTGRES. Nel caso pratico, anche cambiando sistemi di interazioni con le basi di dati, è possibile agire ugualmente sul sistema. La gestione è centralizzata e ha possibilità di standardizzazione purché si usino linguaggi simili al SQL standard. Questo funziona bene nelle grandi organizzazioni, ma in caso di pochi utenti vanno anche bene file semplici.

Le operazioni possibili su una base di dati avvengono solitamente tramite *DML (Data Manipulation* *Language)*, interrogando e/o aggiornando istanze delle basi di dati e *DDL (Data Definition Language)*, definendo schermi (logici, esterni, fisici) e altre operazioni generali (esempio, CREATE TABLE in SQL). In generale i DBMS permettono ai dati di essere una risorsa comune, condivisa nell’organizzazione, centralizzata con possibilità di standardizzazione, riducendo inconsistenze/ridondanze e favorendo lo sviluppo indipendente delle applicazione, mantenendo i dati separati ma condivisi in un’organizzazione comune. Nel caso di sistemi informativi non particolarmente grandi non conviene adottare un DBMS, perché complesso e costoso; ciò è più consigliato nel caso di medio/grandi organizzazioni, purché si abbia 5 una organizzazione concorrente, stabile e adeguata.

### Modello relazionale/Capitolo 2

Il *modello relazionale* si basa sul concetto di *relazione*, quindi naturale rappresentazione per mezzo di tabelle. Abbiamo quindi n insiemi anche non distinti, descritti come D1…Dn da cui leghiamo i singoli elementi sotto forma di relazione matematica. Non viene violato il concetto di insieme, quindi nelle n-uple non ci sta un ordine prestabilito, le n-uple sono distinte e ogni n-upla è ordinata, cioè l’i-esimo valore proviene dall’i-esimo dominio; questo non è sempre vero, potendo adattare la struttura posizionale alle esigenze dei sistemi informativi.

Ogni dominio/colonnna è associato ad un nome unico (attributo) e, più in sintesi, riassumiamo questi fatti:

1. l’ordinamento tra le righe è irrilevante

2. l’ordinamento tra le colonne è irrilevante

3. le righe sono diverse fra loro

4. le intestazioni delle colonne sono diverse tra loro

5. i valori di ogni colonna sono definiti su domini omogenei

Ovviamente esistono dei legami tra i valori, in cui dati diversi vengono rappresentati per mezzo di domini di valori. Un esempio possibile è il collegamento per valore, con due colonne tra tabelle diverse che possiedono lo stesso valore e quindi hanno una correlazione logica. Essendo un dominio ciascuna tupla avrà una sua corrispondenza precisa e corrispondente.

Parliamo quindi di *relazione* (R(A1 , ..., An )) tra attributi, rappresentato sotto forma matematica, per poi raggruppare un insieme di relazione sotto forma di *schema di base di dati (*R = {R1(X1 )..., Rk(Xk)}

Un esempio di istanza e tupla, concetti molto legati tra di loro, è il seguente:

![Image on page 6, not described yet](images/f5d322bc96d0.webp)

L’insieme di tuple o elementi di una tabella è chiamata *istanza di una relazione*, mentre l’insieme delle tuple cambierà nel tempo e con esse anche le relazioni tra le tuple, conseguentemente parliamo di *istanza* *di base di dati* descrivendo l’insieme di relazioni. Non è possibile che un attributo, già di per sé tupla, contenga più di una riga. Si nota che le informazioni possono essere duplicate, che rappresenta di per sé uno spreco di spazio ed è un rischio forte di incoerenza.

Ecco quindi che l’idea migliore può essere di spezzettare le informazioni tra più tabelle, collegando per esempio tra di loro i singoli valori. Un’altra idea è l’aggiunta di attributi ulteriori solidificando la struttura (ad esempio, nel caso degli scontrini aggiungo il numero di riga oppure l’ora, giusto per dare un’idea). Non tutte le informazioni sono sempre subito disponibili; una soluzione può essere l’utilizzo di un valore nel 6 dominio (“0”, “99”, stringa nulla, ecc.); tuttavia potrebbero esistere valori “non utilizzati” e quindi implementare controlli appositi, indebolendo il design di un database.

La soluzione, quindi, è l’utilizzo di un *valore nullo*, denotante l’assenza di un valore del dominio e di cui non ne fa parte; si possono anche aggiungere restrizioni eventualmente dicendo che non ci può essere un certo valore. Attenzione che i DBMS possono anche considerare valori nulli come valori sconosciuti, inesistenti oppure anche senza informazione.

Da questo punto di vista, *attenzione a non avere troppi valori nulli* (es. delle slide, tutti gli studenti devono avere una matricola, un voto non può essere dato ad uno studente sconosciuto senza corso, ecc.) Oltre che *sintatticamente corretta* (cioè tutte le tuple sono diverse*)*, una istanza di una Base di dati può essere *semanticamente scorretta* (cioè dati impossibili per l’applicazione di interesse).

Per poter garantire entrambe queste proprietà, si usano i vincoli di integrità, funzioni booleane che restituiscono i valori vero/falso.

Abbiamo quindi due casi, quindi vincoli “supportati” dai DBMS nativamente (metti il caso in cui il DBMS “sappia già” che uno studente non può essere vuoto e che non esista il 27 e lode), rigettando tuple che violano i vincoli, oppure vincoli “non supportati” nativamente, in cui l’applicazione deve garantire il non inserimento di dati non conformi.

I vincoli che si riferiscono ad una sola relazione/tabella sono i *vincoli intrarelazionali*, oppure possono essere *interrelazionali*, coinvolgenti invece più tabelle. Altri esempi di vincoli sono i *vincoli di dominio*, che esprimono condizioni sui valori di ciascuna tupla, indipendentemente dalle altre, i *vincoli di tupla* che riguardano le singole righe/tuple (esempio banale la somma del netto e delle ritenute fiscali che deve ammontare al lordo), i *vincoli di chiave*, dove la chiave deve essere sempre univoca e con valori diversi su tutti gli altri attributi non chiave.

```
Non ci sono due tuple con lo stesso valore di chiave naturalmente (per esempio due matricole magari);
```

esiste anche il concetto di *superchiave*, cioè se in una relazione non ci sono due tuple con gli stessi valori per tutti gli attributi dell’insieme considerato. Una superchiave identifica le tuple di una relazione; se tolgo un attributo, una superchiave rimane tale.

Una *chiave* è quindi una superchiave minimale (formata da un solo attributo) e una superchiave è chiave se non ha altre superchiavi al suo interno. Una chiave non può essere sottoinsieme di un’altra chiave e non esiste una chiave che coinvolga tutti gli attributi; ciò può accadere invece per la superchiave. *Ogni tabella* *ha sempre almeno una superchiave*, in quanto non ci devono essere attributi duplicati e l’insieme stesso degli attributi della tabella è considerabile superchiave; ovviamente, *una tabella deve avere anche almeno* *una chiave*.

Nell’esempio sotto, la chiave è il campo Matricola nel caso di studenti universitari, in quanto è superchiave ed è minimale. Analogamente, Nome/Cognome/Natricola è superchiave ed è anch’essa minimale.

![Image on page 7, not described yet](images/a7e0a7185453.webp)

Si nota quindi come i vincoli devono corrispondere alla realtà di interesse; in questo caso specifico, vista l’implementazione, un’altra possibile chiave e corretta è la coppia Cognome/Corso, chiave “per caso” perché solo in questo contesto funziona.

![Image on page 8, not described yet](images/aa305065d66a.webp)

![Image on page 8, not described yet](images/d8afb6e62004.webp)

Già dagli esempi sopra si nota che non esiste una soluzione univoca, in quanto deve corrispondere alla logica utilizzata; in particolare una soluzione va bene se non viola i vincoli stabiliti di dominio.

Le *chiavi* quindi identificano le tuple di una relazione e sono utilizzate per *referenziare le altre tabelle*. Diciamo anche che una *chiave* è tale *se non ci sono sottoinsiemi considerabili superchiave*. Tuttavia, le chiavi possono avere valori *nulli*. In presenza di valori nulli, naturalmente, la chiave non identifica tuple e quindi non realizza collegamenti con altre relazioni.

Una chiave che non ha valori nulli perché non ammessi è la *chiave primaria*. Si parla di *integrità referenziale* per correlare tra di loro i singoli valori con relazioni diverse mantenendo una coerenza tra questi e gli attributi hanno almeno una chiave primaria di seconda relazione, cosiddetta *chiave esterna*. Si intende quindi che questa integrità viene mantenuta tra più tabelle; infatti, riguarda la situazione dei vincoli interrelazionali.

È l’esempio della tabella *Infrazioni*, collegata univocamente con la tabella *Vigili* per mezzo della chiave esterna *Matricola*. Analogamente, un’infrazione è collegata ad un auto; da questo si ha il collegamento con 8 una ipotetica tabella *Auto*, avendo come superchiave l’insieme *Stato/Numero*.

Un vincolo di integrità referenziale impone ai valori su X nella relazione R1 di comparire come valori nella chiave primaria di R2; tradotto significa che si collega ad un campo chiave primaria.

In qualche caso, si parla di chiave candidata. Ogni tabella può avere diverse chiavi candidate; per esempio, la tabella "Cliente" può avere due chiavi candidate. "CustomerId" come un singolo campo identificativo univoco oppure la combinazione di "Nome", "Cognome" ed "Email" avrebbe senso se ben contestualizzato. Tipicamente la scelta migliore utilizza un singolo campo come chiave, come ad esempio il caso del campo "CustomerId", in quanto consente di ottimizzare le prestazioni delle query.

### Modello referenziale/Capitolo 2 e Algebra Relazionale

Un esempio di vincolo di integrità referenziale non rispettato è la corrispondenza di una chiave esterna su più tuple (nelle slide, si sfrutta il discorso appena descritto Infrazioni/Auto); ciò non può essere situazione valida. I vincoli quindi agiscono come meccanismi di gestione delle singole azioni, prevenendo violazioni.

![Image on page 9, not described yet](images/1c809d9fa18a.webp)

#### Esercizio: Individuare tabelle e vincoli

Idea iniziale di implementazione è la creazione di una tabella

Legenda→ chiave esterna – chiave primaria

Treni:

| Column 1 | Numero treno | Column 3 | Destinazione | Categoria | Orario | Ferm. intermedie |
| --- | --- | --- | --- | --- | --- | --- |
| 1740 |  |  | Roma | ES | 11 | Ferrara |
| “” |  |  | Firenze | “” | 11 | “” |
| “” |  |  | Bologna | “” | 11 | “” |

Problema: è tutto ridondante, si noti la ripetizione di tutti gli orari, ad esempio.

Soluzione: Attuo la *normalizzazione*, evitando di mantenere un’informazione ripetuta; separo tutto e creo tabelle separate per Treni e Fermate, ammettiamo.

Fermate:

![Image on page 10, not described yet](images/e13f3fdb52e8.webp)

| Numero | treno | (anche parte della | Stazione | Orario fermata |
| --- | --- | --- | --- | --- |
|  | superchiave) |  |  |  |
|  | 1740 |  | Firenze | 13:15 |
|  | 1740 |  | Bologna | 12:00 |

| Numero treno | Column 2 | Destinazione | Categoria | Orario | Partenza |
| --- | --- | --- | --- | --- | --- |
| 1740 |  | Roma | ES | 11 | Venezia |

Altra idea: piuttosto che avre una tupla per ogni fermata intermedia posso supporre di avere il numero del treno, l’identificativo della fermata di andata/ritorno e gli orari delle fermate andata/ritorno.

La soluzione è buona concettualmente ma occuperebbe troppo spazio da un punta di vista pratico. Altra possibile soluzione (slide):

![Image on page 10, not described yet](images/203b9891aa46.webp)

Il modello basato sui valori deve implementare dei meccanismi per prevenire violazioni e prevedere possibili valori nulli alle chiavi, in particolar modo sulle chiavi esterne.

Ad esempio, posso imporre come vincolo di tupla che un certo campo non sia nullo.

Supponendo di avere un’istanza di una base di dati e avendo una tupla, che succederebbe se provassi a togliere una tupla? Ciò potrebbe provocare una violazione.

Ci sono delle possibilità:

- *rifiutare* l’operazione in tronco;
- *generare un’eliminazione a cascata* (ad es. se cancello un treno, controllo tutte le tabelle

```
relazionate cancellando a cascata tutte le fermate associate);
```

- *introdurre dei valori nulli nella tabella usata*, se possibile, indicando come soluzione ragionevole a livello logico che non utilizzerò o che quel campo è stato cancellato e non mi servirà.

![Image on page 11, not described yet](images/1f655227feef.webp)

![Image on page 11, not described yet](images/c90c4a63a6d7.webp)

![Image on page 11, not described yet](images/83831802231a.webp)

![Image on page 12, not described yet](images/da4726f4c76f.webp)

![Image on page 12, not described yet](images/d3298c9da42b.webp)

Per le interrogazioni, operazioni ed interrogazioni/query parte del DML si focalizza sulla *algebra relazionale*, usando un linguaggio dichiarativo come SQL. Le operazioni procedurali specificano la generazione del risultato e adotta un insieme di operatori che producono relazioni e possono essere composti. Le relazioni sono insiemi, i risultati debbono essere relazioni e ad essi è possibili applicare le operazioni di *unione,* *intersezione, differenza* solo se sono definite sugli stessi attributi.

Ad esempio, *l’unione* considera l’aggregazione delle tuple, operazione che può anche aumentare il numero di tuple risultanti. Esempio di unione sensata ma impossibile: tabelle *Paternità* e *Maternità* in cui, avendo campi diversi, l’unione non è logicamente possibile, perché operando su campi semantici diversi. Se cambiassi il nome del campo *Padre* con *Madre* la cosa sarebbe possibile, in quanto si opera su campi omogenei (hanno lo stesso nome e quindi operano sugli stessi dati logicamente).

Idea migliore: *ridenominazione* del campo, il *Padre* diventa *Genitore*, analogamente anche la *Madre* diventa *Genitore*; in questo modo l’unione diventa possibile.

È possibile applicare l’operatore di ridenominazione su un solo attributo oppure anche su più attributi. Quest'operazione è fondamentale per ottenere delle tuple omogenee quando non lo sono anche se il campo semantico di applicazione della query lo è; l’uso principale è:

- join della tabella con sé stessa o con altre tabelle e si esegue per salvare il risultato ed eliminare le ambiguità tra campi con stesso nome oppure tra gli unici campi diversi della relazione

Altra definizione è la *differenza*, restituendo

![Image on page 13, not described yet](images/f9ba728dbcab.webp)

tutte le tuple che non rispettano un vincolo (ad esempio nelle slide, tutti i laureati che non sono specialisti); è spesso usata negli esercizi (prendendo casi di massimo o di minimo, visto in esplicito a pagina 17). Con essa, se ho bisogno di un vincolo su qualche richiesta (“il massimo”, “il minimo”, “più di”, “meno di”) o in generale un certo vincolo sintattico che implica una parte di un tutto viene usata con alta frequenza.

In ogni caso aggiungo anche:

### Algebra relazionale: selezione, proiezioni, join e tipi di join

Come detto la volta scorsa, una volta ridenominati correttamente degli attributi è quindi possibile stabilire relazioni logiche sensate. Si può usare la *selezione (operatore σ*, dove la lettera qui è “sigma”*)* avendo come risultato lo stesso schema ed un sottoinsieme delle tuple (decomposizione orizzontale) che soddisfano una certa condizione, eliminando quindi quelle che non la soddisfano.

Si possono anche combinare le singole condizioni all’interno di una singola selezione, ad esempio:

![Image on page 13, not described yet](images/27f5352f82f8.webp)

Altro operatore è quello di *proiezione (operatore π)*, quindi mantengo un sottoinsieme questa volta delle colonne, eliminandone alcune (decomposizione verticale). Possiede quindi parte degli attributi della relazione come sottoinsieme di tuple; quindi, non sono ammessi duplicati (eliminati senza un preciso criterio di ordine, essendo descritto in termini insiemistici, avviene come capita).

![Image on page 14, not described yet](images/10be8d16b8ea.webp)

Una proiezione contiene quindi al più tante tuple quante l’operando, tuttavia può contenerne di meno. Se X, però, è superchiave, non posso avere due tuple con lo stesso valore (duplicati). Se facessi l’operazione di proiezione sulla superchiave e trovassi dei duplicati, naturalmente, essa non sarebbe superchiave. Anche se prendessi una parte della superchiave, comunque anch’essa superchiave (minimale se chiave invece), sarebbe garantita l’univocità.

Naturalmente possiamo combinare i due operatori. Fondamentale anche l’ordine con cui applico gli operatori, in quanto se invertiti potrebbe non essere più possibile una delle due operazioni (dipende dal contesto; esempio banale, se io volessi prendere Matricola/Cognome degli Impiegati come proiezione potrebbe non essermi possibile la selezione).

Un esempio di applicazione sia di selezione che di proiezione:

![Image on page 14, not described yet](images/fa74918afe93.webp)

Operatore molto importante è quello di *join*, operatore binario su due

![Image on page 14, not described yet](images/a7f0eddfa9e8.webp)

relazioni A e B. Come risultato restituisce uno schema della relazione che è un’unione degli attributi degli operandi e come tuple il prodotto cartesiano le tuple A x B mantenendo quelle *con valori uguali su attributi uguali*.

![Image on page 15, not described yet](images/050eb9e65ead.webp)

A tuple uguali corrispondono tuple con la stessa logica: combinassi ad esempio le tuple con 1, andrei a prendere quella con il valore 1 sugli attributi comuni.

Più formalmente si definisce in questo modo:

![Image on page 15, not described yet](images/754fca33e853.webp)

Ogni singola tupla contribuisce ad un join nel caso del *join completo*; se parallelamente qualche tupla non contribuisce si ha invece un *join non completo*. Si noti che nel primo caso non ho perdita di informazioni mentre nel secondo caso potrebbe succedere e le tuple vengono “tagliate fuori” dal risultato.

Tecnicamente queste tuple vengono descritte come *dangling tuples*, dato che possono non contribuire a nessuna relazione esistente.

*Esempi di join (completo e non completo):*

![Image on page 15, not described yet](images/237d8e428746.webp)

![Image on page 15, not described yet](images/90c57a0930f2.webp)

Può anche capitare un *join vuoto*, in cui si ha una sorta di prodotto cartesiano, quindi una combinazione di *n x m* tuple delle relazioni in atto. Nel caso sotto ad esempio non ci sono tutte le tuple corrispondenti e si genera la situazione del vuoto. Un join, in altri casi, potrebbe benissimo corrispondere invece ad un prodotto cartesiano delle tuple.

![Image on page 16, not described yet](images/ace3e3068626.webp)

In generale nei casi di join, consideriamo che (avendo

![Image on page 16, not described yet](images/20040cb2b8a5.webp)

due relazioni generiche R1 ed R2):

- primo punto, notando che si ha almeno un attributo comune, il numero di tuple varia da 0 al prodotto cartesiano del numero delle tuple;
- secondo punto, se il join viene realizzato su una delle due relazioni, il sottoinsieme è \<= a una delle due relazioni;
- terzo punto, in cui ogni tupla corrisponde ad una tupla dell’altra. Nel join ce ne saranno esattamente *n*, quindi la cardinalità di R1. Non avendo chiavi esterne, non è obbligatorio che tutte le tuple siano collegate tra di loro; se la tupla è nulla e non è chiave esterna non è nel risultato del join.

Il *join esterno/outer join* estende, con valori nulli, le tuple che verrebbero tagliate fuori da un *join* *interno/inner join* (quest’ultimo significa semplicemente collegare 2 tabelle). In particolare, l’outer join mantiene tutti i record anche se non trovasse un record corrispondente. Esso esiste in tre versioni:

- il *join sinistro/left* mantiene tutte le tuple del primo operando estendole con valori nulli, se necessario;
- il *join destro/right* mantiene tutte le tuple del secondo operando estendole con valori nulli, se necessario;
- il *join completo/full* mantiene tutte le tuple di entrambi gli operandi estendole con valori nulli, se necessario.

Esempio di join sinistro, destro e completo (in ordine)

![Image on page 16, not described yet](images/24c69c654b12.webp)

![Image on page 16, not described yet](images/4d4698049cfb.webp)

![Image on page 17, not described yet](images/57dc05101d36.webp)

![Image on page 17, not described yet](images/1a08671b1c0c.webp)

Esiste inoltre il *semijoin*, operatore su due relazioni R1 ed R2, restituendo una relazione su

*X1* con le tuple di *R1* che contribuiscono al join con *R2*.

Ad esempio, se io eseguissi il join tra Impiegati e

Reparti per poi eseguire la proiezione, avrei ottenuto lo stesso risultato del semijoin.

Seguono esempi:

Il *natural join* (join naturale), considera come risultato la colonna con lo stesso nome rispetto a quello cercato e stessi tipi di dati presenti tra le tabelle su cui operare il join. Esso coincide con il prodotto cartesiano quando vi sono relazioni senza attributi in comune.

L’operazione viene chiamata *theta-join* (join condizionale) viene eseguita quando un prodotto cartesiano è seguito da selezione.

![Image on page 17, not described yet](images/ee91edcee5ed.webp)

Essa ha questa sintassi:

Nell’esempio il reparto viene rinominato in codice e poi facendo il join con i reparti, ottenendo Impiegato, Codice e Capo. Altro caso, facciamo la join tra Reparti e Selezione e poi eseguendo un theta join rinominando Codice e Reparti; il risultato qui è diverso, dato che ho un attributo in più.

Eseguendo il prodotto cartesiano e poi la selezione, ecco il theta join (theta come lettera perché storicamente indicava il confronto).

*Morale: o faccio un join, oppure posso fare un join e poi una selezione.*

Molto utile il seguente discorso:

![Image on page 18, not described yet](images/2d6054c6eb4d.webp)

Usando l’operatore di uguaglianza nel theta-join, si applica un *equi-join.*

Esempi pratici (con relative soluzioni che si susseguono, incollati tutti perché il caro prof dice che vengono molto sbagliati agli esami. Si consideri inoltre che nell’esempio 3 viene volutamente fino alla parte 3 mostrata una soluzione sbagliata; quella corretta è nella parte 4).

![Image on page 18, not described yet](images/9f5dffb7c6d4.webp)

![Image on page 18, not described yet](images/b61e97f29d0e.webp)

![Image on page 18, not described yet](images/64a00d6cc0aa.webp)

![Image on page 19, not described yet](images/e997c2ebb33d.webp)

![Image on page 19, not described yet](images/528bbc7d8a61.webp)

![Image on page 19, not described yet](images/4108bc00fefe.webp)

![Image on page 20, not described yet](images/962d70d3b042.webp)

![Image on page 20, not described yet](images/7278edb12423.webp)

Nota importante: esiste un particolare tipo di join che unisce la tabella con sé stessa, chiamato *self-join*; qui non è enunciato in maniera esplicita ma spesso compare negli esercizi di algebra relazionale. Esso richiede almeno due tabelle, con la differenza che, anziché aggiungere una seconda tabella ad un’interrogazione, si aggiungerà una seconda istanza della stessa tabella. Esso permette di mantenere tutte quelle tuple in cui i valori degli attributi sono uguali alla loro controparte ridenominata.

Nota molto utile: ordine delle operazioni algebra relazionale.

![Image on page 20, not described yet](images/7713e64dc864.webp)

*Nota di contorno utile: cardinalità dei join*.

![Image on page 21, not described yet](images/a1db615e2a9b.webp)

![Image on page 21, not described yet](images/ea3752d2ad42.webp)

![Image on page 21, not described yet](images/d48ba6f35192.webp)

![Image on page 21, not described yet](images/e115feba17a7.webp)

### Algebra relazionale: equivalenze, viste

Due espressioni sono *equivalenti* se producono lo stesso risultato per ogni valore o possibile istanza della base di dati, cercando di rendere il tutto meno pesante possibile dal punto di vista elaborativo. Questo è utile soprattutto se vogliamo passare da un’espressione ad un’altra.

![Image on page 22, not described yet](images/1d1f093f5161.webp)

Ad esempio: l’equivalenza è importante perché i DBMS cercano di eseguire espressioni equivalenti a quelle presenti, ma quelle meno costose.

![Image on page 22, not described yet](images/b27b025b8640.webp)

Ad esempio sono equivalenti:

Il caso peggiore risulta essere il primo dei due elencati, il secondo migliore da un punto di vista computazionale:

![Image on page 22, not described yet](images/5f0e8b203324.webp)

Mostriamo quindi alcune equivalenze (quindi appunto per ogni istanza producono lo stesso risultato). La sostanza è che le operazioni scelte sono più efficienti le une rispetto alle altre, ecco spiegato il significato di questa cosa.

![Image on page 22, not described yet](images/551f3e0c4f18.webp)

In particolare, si parla di equivalenza perché possono essere fatte delle ottimizzazioni. Elenco le più importanti (che sono viste anche dalle slide):

- *atomizzazione delle selezioni*, dunque una congiunzione di selezioni può essere sostituita da una sequenza di selezioni atomiche;
- *idempotenza delle proiezioni*, dove una proiezione viene trasformata in una sequenza di queste;
- *anticipazione della selezione rispetto al join;*
- *anticipazione della proiezione rispetto al join;*
- *trasformazioni basate sulla corrispondenza tra operatori insiemistici e selezioni complesse* (quindi sostituire selezioni con AND/OR, operazioni di join, ecc.).

![Image on page 23, not described yet](images/f451b80cbfd7.webp)

![Image on page 23, not described yet](images/2df1bd6ad48a.webp)

Nel caso del punto 3, potrebbe non essere sempre valida la condizione, in quanto il fatto che C1 sia condizione su X2 limita il possibile punto di applicazione; quindi, potrei applicare una condizione generica che potrebbe non considerare determinati attributi (magari non esistenti).

![Image on page 23, not described yet](images/6c6a48d79e54.webp)

Ciò si fa anche per ridurre lo scorrimento delle tuple in termini di tempo.

Esempio pratico per ottimizzazione di una query:

Questa operazione non è abbastanza efficiente, dato l’ordine delle operazioni, mettendo soprattutto il join per ultimo. Normalmente prima si ha la proiezione, poi la selezione e infine il join. Posso invece spezzare le singole operazioni, come avviene nel caso d’uso seguente:

![Image on page 24, not described yet](images/1e1813467973.webp)

I DBMS usano quindi regole di equivalenza per ottimizzare le interrogazioni, avendo quindi relazioni “intermedie” con il numero minimo di tuple ed attributi. I DBMS non eseguono veramente le interrogazioni come vengono formulate; gli stessi ottimizzano per noi la computazione.

Nell’algebra relazionale introduciamo di nuovo il

![Image on page 24, not described yet](images/d336f017cc0a.webp)

concetto dei valori nulli, prendiamo per esempio la selezione come si vede a fianco.

Una condizione può essere vera solo per valori non nulli, ma possono esistere valori nulli oppure non nulli; si noti che in SQL si hanno le condizioni *IS NULL* oppure *IS NOT NULL*, usate come possibile logica sulle query; se mi accorgessi che un campo è vuoto su una condizione che non lo impone, restituisco diretto falso, ad esempio. I valori nulli in un certo senso complicano la logica della creazione tabelle e formazione relazioni; si introduce una cosiddetta logica a tre valori, in cui un predicato diventa vero/falso/unknown (sconosciuto, stato di forse possiamo dire).

Per superare questi inconvenienti si cerca quindi di adattare l’utilizzo del valore nullo al contesto dato, cercando di usarlo a proprio vantaggio nelle query (con le condizioni SQL viste sopra).

![Image on page 24, not described yet](images/57ebc29aeca0.webp)

Intendo quindi usare le *viste*, dando rappresentazioni diverse per gli stessi dati e definendo relazioni per cui il contenuto sia funzione del contenuto di altre

![Image on page 25, not described yet](images/361937a99c9b.webp)

relazioni. In pratica vengono usate per semplificare le query, selezionando il contenuto di tuple e/o colonne e poi modificandole o agendo su di essere direttamente.

Segue a destra un piccolo esempio:

Si hanno due tipi di viste, *materializzate* e *virtuali* (quindi le viste classiche).

Quelle *materializzate* hanno il vantaggio di essere immediatamente disponibili per le interrogazioni, sorta di istantanee e risparmiano spazio; per contro sono ridondanti, appesantiscono gli aggiornamenti, sono salvate fisicamente su disco e raramente sono supportate dai DBMS.

Le relazioni *virtuali* (o viste) sono invece supportate da tutti i DBMS e un’interrogazione su una vista viene eseguita “ricalcolando” la vista in un certo momento, più lentamente.

Il seguente esempio dimostra l’applicazione di una interrogazione specifica “semplificata” dando all’utente ciò di cui ha bisogno in quel momento, contemporaneamente fornendo i dati richiesti:

![Image on page 25, not described yet](images/2207b196e4f4.webp)

Grazie alle viste l’utente vede solo ciò che gli interessa e nel modo a cui interessa, inoltre vede solo ciò che è autorizzato a vedere. Come appena visto servono a semplificare la scrittura di query ed espressioni complessi, nonché sottoespressioni ripetute. Il loro utilizzo non condiziona l’efficienza delle interrogazioni. È possibile aggiornare un database tramite una vista se ottenibile tramite un join completo delle tabelle di partenza (essendo le viste una semplificazione delle query, qualora io volessi aggiornare, si richiede proprio almeno un’attinenza tra i campi presenti).

Tuttavia, la cosa non è sempre possibile, ad esempio con campi vuoti, come nell’esempio sotto. Si noti che si perdono per strada alcuni campi.

![Image on page 26, not described yet](images/f687980001df.webp)

Quindi è utile cercare di modificare le relazioni di base affinché tramite la vista si riesca ad effettuare correttamente un aggiornamento. Ciò come visto è possibile in pochi casi, tra cui il join completo. L’approccio usato in SQL ignora il natural join (introdotto questo solo nelle versioni più recenti del linguaggio)e riconosce attributi con lo stesso nome premettendo il nome della relazioni, usando invece le viste per ridenominare le relazioni.

Fondamentale dire una cosa semplice: una vista, all’atto pratico, è semplicemente una query ripetuta diverse volte o molto lunga scritta in maniera più corta, oppure una query ottimizzata usata per “compattare” la dicitura relazionale e conseguentemente la scrittura della query. Viene descritto come strumento semplificante per questa motivazione.

Si noti come nelle seguenti tabelle si

![Image on page 26, not described yet](images/5d450d5bc1fc.webp)

applichi un join e una selezione direttamente, usando poi una *vista* per poter rinominare questa relazione, quindi *SupImp* e poi applicando selezione/proiezione.

Dunque:

![Image on page 27, not described yet](images/885bcef80991.webp)

![Image on page 27, not described yet](images/b9969fa78542.webp)

*Idiomi frequenti di interrogazione*:

- Minimo e Massimo Assoluto

![Image on page 27, not described yet](images/38cc9ae9fde0.webp)

- Minimo e Massimo Relativo

![Image on page 28, not described yet](images/009c48b93721.webp)

Seguono esercizi (si consideri che S1 ed S2 sono a tutti gli effetti due viste su cui andiamo ad effettuare operazioni).

![Image on page 28, not described yet](images/c4a0a28a26e8.webp)

#### Esercizio 1

1) Restituire le città che forniscono almeno due servizi sociali.

Riporto una possibile tabella di esempio (descrivo poi intuitivamente a parole la soluzione riportata sopra):

| Città | Servizio | Anno | Spesa |
| --- | --- | --- | --- |
| Padova | B | 2020 | 40K€ |
| Padova | P | 2019 | 50K€ |
| Roma | B | 2020 | 300K€ |

![Image on page 28, not described yet](images/9364c3948cb8.webp)

| Città | Servizio |
| --- | --- |
| Padova | B |
| Padova | P |
| Roma | B |

In pratica applico l’equijoin tra s1 città e s2 città e poi impongo che il servizio di s1 sia diverso da quello di s2.

Collegherei quindi la prima tupla della prima tabella con la seconda tupla della seconda tabella e la seconda tupla della prima tabella con la seconda tupla della seconda tabella. Applico poi la selezione.

![Image on page 28, not described yet](images/276fa464a238.webp)

2) Restituire le città che forniscono esattamente un servizio sociale

![Image on page 29, not described yet](images/66ba6c7a12b2.webp)

### Esercitazione 1 – Algebra relazionale

Simboli: ⋈ σ ρ π

![Image on page 29, not described yet](images/b135f844ea42.webp)

Ragionamento semplice: basta che si consideri una proiezione che comprenda anche le chiavi B e C, quindi:

![Image on page 29, not described yet](images/3875a142d180.webp)

![Image on page 29, not described yet](images/c5fbb4487b13.webp)

1) Qui stiamo collegando due chiavi; quindi ci aspettiamo un numero di attributi che considera solo i valori utili di entrambe le relazioni.

Il collegamento utile qui è rappresentato da K1

Detto ciò:

![Image on page 30, not described yet](images/8dc39fdd717f.webp)

2) Il collegamento viene fatto su K2 da parte di un campo che ha un vincolo di integrità referenziale e nulla di più. Ci si aspetta un numero di tuple esattamente pari alla relazione che ha il vincolo di integrità referenziale con il campo chiave.

Detto ciò:

![Image on page 30, not described yet](images/46cab0ef0fb5.webp)

3) Qui colleghiamo un campo chiave con un campo non chiave; non si hanno perciò vincoli di integrità referenziale di mezzo e il numero di tuple varia da 0, al numero di tuple della prima relazione con campo chiave (R1) fino al numero di tuple della seconda relazione (N2)

Detto ciò:

![Image on page 30, not described yet](images/981ded655be0.webp)

4) Qui colleghiamo due campi non chiave tra di loro e potenzialmente otteniamo il prodotto cartesiano, partendo sempre da un minimo di 0, un intermedio della prima relazione considerata ed un massimo pari appunto al natural join.

Detto ciò:

![Image on page 30, not described yet](images/0a87e842e2b0.webp)

![Image on page 30, not described yet](images/b12f84986a64.webp)

Si assume nel contesto di questa esercitazione:

Note utili:

- Noi usiamo le “viste” come mezzo per evitare le ridenominazioni (p) previste in algebra relazionale classica, mezzo utile per eventualmente applicare delle selezioni e/o operare sulla stessa tabella facilmente usando equi-join
- Noi usiamo, sempre al fine di accorciare le query relazionali e, allo stesso tempo, evitare ridenominazioni ottimizzando, operazioni con il theta—join, che infatti applica una selezione al suo interno (quindi una condizione). Graficamente è come segue:

![Image on page 30, not described yet](images/464f270e533f.webp)

- Non è indispensabile mettere nell’equi-join il nome del campo di collegamento se il nome è uguale; serve solo se è diverso (si veda anche dall’immagine, se fosse Citta=Citta sarebbe inutile, ma in questo contesto abbiamo CittaResidenza = CodiceCitta, quindi si rende necessaria tale distinzione) - Si ricorda che l’ordine delle operazioni è: Proiezione/Selezione/Join

![Image on page 31, not described yet](images/ee73dd763f31.webp)

![Image on page 31, not described yet](images/6a21a58b1c8f.webp)

1) πfnome(FORNITORI ⋈(σcolore=“Rosso”(PEZZI) ⋈ CATALOGO))

2) π fid((σcolore=“Rosso” (PEZZI)) ⋈ CATALOGO) ∪ π fid((σ colore=“Verde” (PEZZI)) ⋈ CATALOGO)

3) π fid( (σ colore=“Rosso” (PEZZI) ⋈ CATALOGO)) ∪ π fid(σ indirizzo=“Via Cavour” (FORNITORI))

4) π fid(FORNITORI ⋈(σ colore=“Rosso” (PEZZI) ⋈ CATALOGO)) ∩ π fid(FORNITORI ⋈(σ colore=“Verdi” (PEZZI) ⋈ CATALOGO))

5) R1 = Catalogo R2 = Catalogo π R1.fid, R2.fid (R1 ⋈ R1.pid=R2.pid ∧ R1.costo \> R2.costo R2)

6) R1 = Catalogo R2 = Catalogo π R1.pid (R1 ⋈ R1.pid=R2.pid ∧ R1.fid ≠ R2.fid R2)

7) R1 = Catalogo ⋈ (σ fnome=“UniPd” Fornitori) R2 = Catalogo ⋈ (σ fnome=“UniPd” Fornitori) π R1.pid (R1 ⋈ R1.fid=R2.fid ∧ R1.costo \< R2.costo R2)

![Image on page 31, not described yet](images/eb0bd4f19432.webp)

![Image on page 31, not described yet](images/f14c6fd42c9f.webp)

πCognome(IMPIEGATO) – πCognome (DIPARTIMENTO ⋈Direttore=Matricola IMPIEGATO)

![Image on page 32, not described yet](images/138eb8038c62.webp)

πNome(σStipendio\>60000 (IMPIEGATO ⋈Dipartimento=Codice DIPARTIMENTO))

### SQL (Structured Query Language): domini, operazioni, join, operatori aggregati

Descriviamo ora il linguaggio SQL, normalmente

![Image on page 32, not described yet](images/307249535d48.webp)

utilizzato all’interno di basi di dati con schema relazionale, in particolare descrivendo le istruzioni

DDL e DML.

Un esempio concreto è l’istruzione *CREATE TABLE,* che definisce uno scherma di relazione, ne crea un’istanza vuota e ne specifica attributi, domini e vincoli. Qui ne si riporta subito un esempio:

Ogni attributo ha un *dominio* di definizione, tale che ognuno possa fare parte di *domini elementari* (predefiniti) e/o *domini definiti dall’utente* (semplici e riutilizzabili).

Alcuni esempi di domini elementari (ad esempio vi può essere l’array di byte per eventuale memorizzazione di file o immagini, oppure anche i domini *blob/clob*, per memorizzare oggetti binari/carattere di grandi dimensioni):

![Image on page 32, not described yet](images/5dc566c75566.webp)

Essi possono essere creati e includendo particolari vincoli rendendo un dominio riutilizzabile, ma con parametri definiti, eventuali vincoli e valori di default, con l’istruzione *CREATE DOMAIN* come segue:

![Image on page 32, not described yet](images/9e01aa619a44.webp)

Qui posso impostare per esempio un limite con dei vincoli, ad esempio *varying* che dice che la dimensione del mio dominio può variare di una certa quantità specificata.

Seguono poi i vincoli intrarelazionali, ad esempio:

- *NOT NULL,* il valore nullo non è ammesso come possibile valore di attributo;
- *UNIQUE*, impone che i valori dell’attributo siano una (super)chiave, quindi che righe differenti non possano avere gli stessi valori;
- *PRIMARY KEY*, definisce la chiave primaria;
- *UNIQUE + NOT NULL*, chiave (non primaria)
- *CHECK*, vincoli generici definiti.

Nel caso della definizione di attributo vengono inseriti UNIQUE e PRIMARY KEY in linea con l’attributo, se forma da solo la chiave, oppure come possibile elemento separato, nel caso coinvolga più attributi. Attenzione alle chiavi su più attributi, non si ha la stessa cosa tra i due casi riportati con i due diversi colori.

![Image on page 33, not described yet](images/7f814c81627f.webp)

Possono essere definiti vincoli di integrità

![Image on page 33, not described yet](images/6535924dfeb2.webp)

relazionale in casi interrelazionali, come

*REFERENCES* (creazione di un legame tra i valori di una tabella slave e quelli di una tabella master, cioè esterna) oppure

*FOREIGN KEY* (vincolo che coinvolge più attributi, sull’altra tabella mi aspetterò uno

UNIQUE o PRIMARY KEY).

È possibile definire politiche di reazione alla violazione.

Per esempio (vincoli violati quando cerco di modificare una tupla oppure una di queste è referenziata in altre relazioni):

Seguono le politiche di reazione per le singole operazioni, in questo caso per la *DELETE.*

Le politiche di reazione impostabili possono essere fatte a cascata (*cascade*), assegnazione del valore nullo al posto del valore cancellato (*set null*), setting del valore di default al posto del valore cancellato (*set default*), la cancellazione non viene consentita (*no action*).

Passiamo ora al caso *UPDATE.*

Le politiche di reazione impostabili possono essere fatte come propagazione di valore a cascata in altre tabelle (*cascade*), assegnazione del valore nullo al posto del valore modificato nella tabella (*set null*), setting del valore di default al posto del valore modificato nella tabella esterna (*set default*), la modifica non viene consentita (*no action*).

Di default la politica che si segue sia per *DELETE* che per *UPDATE* è la *cascade.*

Piccolo esempio in questo caso:

![Image on page 34, not described yet](images/3cd060591ba9.webp)

Tipicamente questi strumenti vengono implementati in modalità

![Image on page 34, not described yet](images/3ad954e2d18d.webp)

grafica, tramite schema della base di dati poi tradotto internamente in SQL.

Vi sono una serie di operazioni sulle tuple, classico inserimento (*INSERT),* eliminazione (*DELETE*), modifica (*UPDATE*). Esempio di inserimento qui a destra (importante l’ordine e la corrispondenza degli attributi tra le singole operazioni):

Le liste quindi devono avere lo stesso numero di elementi; se la lista di attributi è omessa, si fa riferimento a tutti gli attributi della relazione. Se invece la lista non contiene tutti gli attributi, per gli altri viene inserito il valore nullo/default. Quindi appunto l’ordine degli attributi è significativo.

L’eliminazione delle tuple avviene appunto con *DELETE*; meglio mettere una condizione altrimenti cancella tutti i contenuti di una certa tabella (perché di default considera la condizione WHERE true quindi attenzione).

![Image on page 34, not described yet](images/b3b3257ef310.webp)

Segue la modifica delle tuple, una o più, con l’istruzione *UPDATE*, con le successive istruzioni *SET* di impostazione. Ad esempio:

![Image on page 34, not described yet](images/40b6ce16ca67.webp)

![Image on page 34, not described yet](images/5eb856d864ea.webp)

Altra istruzione utile è la *SELECT*, che permette di ricavare attributi *da* (*FROM*) alcune tabelle *dove (WHERE)* si setta una condizione. Gli attributi considerati dalla SELECT sono detti *target list*.

*Importante inoltre che gli attributi di SELECT sono quelli su cui si fa la proiezione*, *mentre quelli su cui si* *esegue la WHERE sono quelli su cui si opera la selezione.*

![Image on page 35, not described yet](images/ac7748e05d65.webp)

![Image on page 35, not described yet](images/0e5705d21a37.webp)

Nel caso a destra la tabella viene rinominata con l’uso di *AS* e su essa viene eseguita una proiezione. In questo caso a volte per velocizzare si può anche evitare di scrivere AS e la tabella assume un alias comunque. Ad esempio: Persone AS P o Persone P è uguale concettualmente.

La selezione senza proiezioni, quindi il “*seleziona tutto”*, avviene tramite l’operatore *star (\*)*.

![Image on page 35, not described yet](images/bff69969b889.webp)

Vediamo un esempio concreto (si segnala che l’algebra relazionale indica opera abuso di notazione, in quanto non è così che propriamente si realizza, dice il prof).

![Image on page 35, not described yet](images/b9276ff9c2c0.webp)

![Image on page 35, not described yet](images/7b89ea208aa3.webp)

Le condizioni complesse invece combinano e formano molteplici condizioni, come si vede qui a destra:

Si ha poi la condizione *LIKE* che analizza il contenuto parziale di una stringa, ritrovando delle somiglianze o delle sottostringhe.

Esso utilizza la *percentuale*, sostituendo un insieme di caratteri di una stringa oppure *l’underscore*, che sostituisce il singolo carattere della stringa.

![Image on page 35, not described yet](images/76d760fae984.webp)

Gli stessi valori nulli vengono gestiti normalmente con *IS NULL*.

Attenzione alle differenze tra SQL ed Algebra Relazionale. Se volessi fare in modo di prendere i valori duplicati come avviene nell’algebra relazionale si usa la parola *DISTINCT* (altrimenti restituirei tutte le tuple di un certo tipo avendo anche duplicati).

La combinazione della *SELECT* più relazioni nella *FROM* permettono di realizzare join e prodotti cartesiani.

![Image on page 36, not described yet](images/a7cc6133f179.webp)

La ridenominazione poi si esegue con *AS*, sulla base di precedenti/successive operazioni tra tabelle/relazioni, con le stesse funzionalità della classica ridenominazione, come accennato prima.

![Image on page 36, not described yet](images/4133cc0841d5.webp)

Le interrogazioni vengono comunque ottimizzate per conto nostro da parte dei DBMS; importante per noi non è tanto l’efficienza, quanto piuttosto la chiarezza delle interrogazioni da parte nostra, aggiungendo tutti i vincoli del caso. Se ad esempio volessi *“I padri di persone che hanno come reddito più di 20”*:

![Image on page 36, not described yet](images/c5037fbc76cc.webp)

Si noti la scrittura del JOIN all’interno della WHERE; è un altro modo di scrivere la join. In algebra relazionale avremo scritto proprio (proiezione padre, join paternita, persone con figlio=nome, selezione reddito \> 20).

Possiamo inoltre seguire una serie di relazioni con una serie di ridenominazioni e vincoli.

Ad esempio, nel caso *“Il nome delle persone che guadagnano più dei rispettivi padri”:*

![Image on page 36, not described yet](images/3b09194b9daa.webp)

Parliamo poi dei tipi di join, ad esempio vediamo i join espliciti:

![Image on page 37, not described yet](images/74c4366e2257.webp)

L’operazione di join, volendo, può essere scritta in maniera più compatta direttamente dentro il *FROM*, mettendolo quindi dentro il *WHERE* (basta una semplice uguaglianza). Per convenzione possiamo adottare il fatto di non usare le espressioni che non riguardano il *JOIN* dentro il *WHERE*.

Similmente possiamo usare gli *outer* join, nel caso d’uso il left join (se ce ne sta uno solo dei due, si metterà *NULL*; questo è molto utile nelle query che richedono “se manca il valore nella tabella X, mettere NULL”).

![Image on page 37, not described yet](images/1962ca0370ac.webp)

![Image on page 37, not described yet](images/9cd4df58b918.webp)

La differenza tra “left join” ed “inner join”, non ci sarebbe l’inclusione di alcune tuple nel risultato, in questo caso solo una.

Se invece eseguissi un “full outer join”, quindi mettendo sia il left che right join all’interno dell’operazione, si avrebbe a tutti gli effetti l’inclusione di tutte le tuple.

![Image on page 37, not described yet](images/17989a716d81.webp)

![Image on page 37, not described yet](images/34c8a934aa0e.webp)

Lo stesso risultato può essere ordinato tramite *ORDER BY,* quindi seguendo l’ordine di un attributo.

Questo viola il principio di non ordine delle tuple; normalmente infatti non si ha alcuna garanzia del loro ordine (es. classico ordine alfabetico).

Posso impostare anche l’ordine decrescente di ordinamento, aggiungendo

*DESC* dopo aver messo il nome dell’attributo per il quale effettuare l’ordinamento (oppure esplicitare l’ordine crescente con *ASC*, comunque policy di default).

Posso invece applicare *operatori aggregati*, avendo espressioni e valori a partire da insiemi di tuple, ad esempio:

- conteggio (*COUNT)*
- minimo *(MIN)*
- massimo (*MAX)*
- media (*AVG*)
- somma (*SUM)*

![Image on page 38, not described yet](images/8aaee36102c3.webp)

Ad esempio, il numero di figli di Franco:

Si usa anche la variante *COUNT DISTINCT*, prendendo quindi le tuple senza duplicati (scritto come sotto COUNT(DISTINCT \_campo\_), eseguito sul reddito in questo caso e ne prende 2 (escludendo quelle due con 21 in quanto hanno stesso reddito).

![Image on page 38, not described yet](images/6c8350b55c81.webp)

Prendiamo poi la media dei redditi dei figli di Franco:

*SELECT avg(reddito) FROM persone join paternita on nome=figlio WHERE padre=’Franco’*

Le operazioni aggregate ignorano I valori NULL; ad esempio nel COUNT, come si vede anche sotto, nonostante un valore nullo, normalmente (senza vincoli) conta comunque tutte le tuple.

![Image on page 38, not described yet](images/c9511182240e.webp)

![Image on page 38, not described yet](images/a74586b561c8.webp)

Attenzione che le query devono essere scritte in modo logicamente e sintatticamente chiaro, come nel caso:

![Image on page 38, not described yet](images/836e9d25aa8e.webp)

sulla tabella →

### SQL: Operatori di raggruppamento e query nidificate

Come detto, abbiamo il raggruppamento degli operatori con GROUP BY, permettendo di fare gruppi per min/max/count, ecc. Il GROUP BY considera come attributi di raggruppamento quelli su cui sto facendo il SELECT; altrimenti, come capita in PostgreSQL darebbe errore se non facessi così.

La semantica delle interrogazioni è quindi

1) l’esecuzione della query senza la GROUP BY

2) raggruppamento delle tuple

3) reintroduzione/applicazione dell’operatore a ciascun gruppo.

Ulteriore filtro per considerare un particolare gruppo togliendone altri è la *HAVING*, che funziona come il *WHERE* ma per funzioni aggregate.

![Image on page 39, not described yet](images/d33fa642e0a7.webp)

Ad esempio:

![Image on page 39, not described yet](images/b106463f34ea.webp)

Prima di tutto eseguo tutta la parte prima dell’HAVING (forma il primo gruppo logico), poi imponendo una condizione dell’HAVING e prendendo il sottogruppo.

Attenzione all’ordine di applicazione di questi operatori; prima viene applicato il WHERE, poi raggruppa con GROUP BY ed infine usa HAVING. *Non ha senso di solito usare HAVING senza un GROUP BY.*

![Image on page 39, not described yet](images/e4c1b167dc8e.webp)

Nel caso riportato sotto esistono 4 gruppi, uno per ogni singolo valore di A.

Reintroduce il count, applicata sulla tupla di ogni gruppo.

A questo punto divide i gruppi in 2, tra quelli con valore B che è NULL e poi gli altri che non sono NULL.

Successivamente applica la selezione sulla base del criterio di ricerca su A.

L’esempio sotto riporta il caso completo appena descritto completamente:

![Image on page 39, not described yet](images/7c7f93fb9fc1.webp)

![Image on page 39, not described yet](images/39ef63fbc091.webp)

Segue poi l’unione, che non viene eseguita solo con il

SELECT, ma serve proprio un costrutto esplicito, cioè

*UNION*, che elimina anche i duplicati (*a meno che non* *si usi “all”*). Li elimina anche dalla proiezione.

Esempio:

Posizionalmente, quindi, avremo inoltre sulla query seguente, i nomi degli attributi della prima relazione in poi. Quindi qui prenderebbe prima il Padre, poi la Madre:

![Image on page 40, not described yet](images/7112bdcc62a5.webp)

In merito quindi alla selezione, comunque vengono ordinati in base alla prima relazione e non cambia nulla; questo principio rimane tale anche per la ridenominazione.

Possiamo inoltre introdurre *EXCEPT*, quindi la differenza e *INTERSECT*, quindi l’operazione di intersezione; quest’ultima è zucchero sintattico, perché l’uso di INTERSECT è già coperto dalla WHERE e nella pratica non è poi utilizzatissimo. Cosa più interessante è la nidificazione delle interrogazioni, innestandole una dentro l’altra con l’uso di parentesi tonde:

![Image on page 40, not described yet](images/73635bb8b779.webp)

Sempre qui si consideri l’esempio delle “*persone con il reddito superiore alla media*”:

![Image on page 40, not described yet](images/c134d08cb0f1.webp)

![Image on page 40, not described yet](images/f9a891bda69c.webp)

Un altro esempio composto, in cui appare l’operatore ulteriore “*IN”*, che permette una sottoselezione di ulteriori tuple all’interno di una lista e inoltre come ulteriore interrogazione all’interno di un’altra.

Dunque, possiamo avere una cosa di questo tipo:

Altro possibile operatore è *ANY*, con una selezione tra una delle qualsiasi tuple all’interno di un certo sottoinsieme. Ragiona con il principio dell’ “*almeno uno* *che soddisfi* *una certa condizione”.*

Similmente, possiamo avere l’operatore ALL, quindi prendendo invece tutte le tuple che soddisfano o non soddisfano una certa condizione di qualche tipo. Ultima keyword in questo senso importante è *EXISTS*, dove 40 vengono estratte dal database le tuple/colonne che rispettano una certa condizione o l’esistenza di un certo record nelle subqueries. *Attenzione: l’uso di EXISTS prevede nella sottoquery, normalmente, la* *selezione totale (quindi di tutti gli attributi, cioè usando (\*); se si cerca un attributo specifico, può bastare* *EXISTS (nome\_colonna))*.

![Image on page 41, not described yet](images/533ed784887a.webp)

Questa è possibilmente da evitare, date le condizioni di ricerca mischiando tra loro la ricerca di tuple interne ed esterne. Senza EXISTS:

![Image on page 41, not described yet](images/9cb58b9d9c05.webp)

Similmente, per contro si ha la variante *NOT EXISTS*, che sarà naturalmente il complemento di quanto descritto. *Attenzione: l’uso di NOT EXISTS prevede nella sottoquery, normalmente, la selezione totale (quindi* *di tutti gli attributi, cioè usando (\*); se si cerca un attributo specifico, può bastare NOT EXISTS* *(nome\_colonna))*. Ad esempio:

![Image on page 41, not described yet](images/a7fc5e1d63a4.webp)

Similmente senza EXISTS abbiamo questa situazione:

![Image on page 41, not described yet](images/31a513d725a6.webp)

Attenzione che nelle query annidate deve essere ben chiara la visibilità dei dati (cioè basta scrivere bene la sottoquery). Ad esempio questo, dove le tuple rappresentate non sono interne tra di loro.

![Image on page 42, not described yet](images/75483da1b0b8.webp)

*ERRORE DEL LIBRO SEGNALATO DAL PROF*:

Se eseguo una SELECT su un attributo su cui eseguo anche il GROUP BY, il libro dice che funziona sempre l’aggregazione degli attributi che sono nel GROUP BY; tuttavia nel caso di PostgreSQL non funziona. Seguono alcuni esercizi di riepilogo fatto sulle seguenti tabelle:

![Image on page 42, not described yet](images/d2707b0adcac.webp)

1) Trovare l’elenco ordinato dei genitori in cui almeno un figlio guadagna più di 20 milioni

SELECT DISTINCT Genitore

FROM Genitori

WHERE Figlio

IN (SELECT Nome FROM Persone WHERE Reddito \> 20)

ORDER BY Genitore *oppure*

SELECT DISTINCT Genitore

FROM Genitori

JOIN Persone ON Nome=Figlio

WHERE Reddito \> 20 ORDER BY Genitore

2) Trovare i nonni di ogni persona

SELECT G1.Figlio as Nipote, G2.Genitore As Nonno

FROM GEN G1 JOIN GEN G2

ON G1.Genitore=G2.Figlio

3) Trovare il numero di figli per genitore

SELECT Genitore, COUNT (\*) AS Num\_figli

FROM Genitori

GROUP BY Genitore

4) Per ogni genitore trovare la somma del reddito di tutti i figli

SELECT Genitore, SUM Reddito AS Reddito\_figli

FROM Genitori JOIN Figli ON Nome=Figlio

GROUP BY Genitore

HAVING Sum(Reddito) *oppure*

SELECT Genitore, SUM(Reddito)

FROM Genitori, Persone

GROUP BY Genitore

WHERE Nome=Figlio

5) Trovare il reddito medio per genere

SELECT Sesso, AVG(Reddito) AS Sum\_reddito

FROM Persone

GROUP BY Sesso

6) Trovare la donna che guadagna di più

SELECT Nome, MAX(Reddito) AS Max\_reddito

FROM Persone

WHERE Sesso=”F” *oppure*

SELECT \*

FROM Persone

WHERE Sesso=”F” AND Reddito = SELECT (MAX(Reddito) FROM Persone WHERE Sesso=”F”))

### Esercitazione 2: SQL

*Fa parte di uno degli esercizi del libro (presenti su Mega nella cartella BasidiDati\_5Ed), libro di riferimento di* *questo anno di corso*

Dato lo schema seguente, formulare le query SQL:

ESECUZIONE (CodiceReg, TitoloCanz, Anno)

AUTORE (Nome,TitoloCanzone)

CANTANTE (NomeCantante, CodiceReg)

- Autori e cantanti puri, cioè autori che non hanno mai registrato una canzone e cantanti che non hanno mai scritto una canzone.

SELECT Nome FROM Autore

FROM Autore

WHERE Nome NOT IN (SELECT Nome\_Cantante FROM Cantante

UNION

SELECT NomeCantante FROM Cantanti

WHERE NomeCantante NOT IN (SELECT Nome FROM Autore)

- I cantanti che hanno solamente cantato canzoni che sono anche cantate da altri cantanti (la rifaremo, ha generato non poche controversie in classe)

SELECT C.NomeCantante

FROM Cantante C, Esecuzione E, Cantante C2, Esecuzione E2

WHERE C.CodReg = E.CodReg AND C2.CodReg = E2.CodReg

WHERE C.Nome \< \> C2.Nome AND C.Titolo = C2.Titolo

- Per ogni canzone scritta da “Mogol” restituire il numero di esecuzioni registrate per ogni anno

Nota: Nel Count va bene anche lo (\*)

SELECT Anno, COUNT(TitoloCanz) As Numero\_canzoni

FROM Autore JOIN Esecuzione

ON Autore.TitoloCanz=Esecuzione.TitoloCanz

WHERE Autore=”Mogol”

GROUP BY Anno, TitoloCanz

![Image on page 44, not described yet](images/7f2a375de9ab.webp)

Note utili SQL:

- L’ordine di esecuzione delle query è quello previsto a lato:
- Normalmente, anche in Postgre, le stringhe sono indicati ad apici singoli ‘ ‘ e non a virgolette “ “

### Concetti avanzati di SQL

In generale nelle tuple, approfondiamo il concetto del CHECK, per approfondire la specifica di vincoli fra tuple della stessa/diversa relazione nel formato CHECK(Condizione). La buona scrittura dei vincoli in CHECK è utile per scrivere dati compatti e

![Image on page 44, not described yet](images/b80221e86a12.webp)

ben leggibili.

Ad esempio, in questo caso, controlliamo lo stipendio del dipendente, che deve essere minore di quello del capo.

L’operazione descritta contrasta la logica generale dei DBMS, non supportando mai come si vede:

In generale quindi ci riferiamo solo alla tupla che sto inserendo; il CHECK innestato, quindi non rappresenta in generale una buona soluzione.

Meglio fare così (esempio funzionante, assumendo che lo stipendio sia lordo):

![Image on page 45, not described yet](images/b2ee00224b15.webp)

Similmente posso definire *asserzioni*, cioè specifici

![Image on page 45, not described yet](images/ed7c7a1ca4a1.webp)

vincoli a livello di schema/database piuttosto che ad una singola tupla, quindi riguardando più tabelle esprimendo vincoli altrimenti non definibili. Esso non è del tutto supportato, attualmente. Se le condizioni non vengono soddisfatte, l’intera tabella o database potrebbe non funzionare. Nei DB moderni non si usano; per eliminarle si può usare la DROP.

Ritorniamo alle *viste*, create esplicitamente con *CREATE VIEW*, eventualmente aggiornandole con INSERT/UPDATE/DELETE, vengono utilizzate per semplificare le query e si trattano come fossero tabelle, una volta eseguita la query e rinominata come vista. Un esempio concreto:

![Image on page 45, not described yet](images/e5a44e387441.webp)

Le viste poi vengono usate nelle interrogazioni come relazioni di base, quindi come tabelle in pratica, come nell’esempio sottostante. Da un punto di vista computazionale e pratico, importante comunque non abusarne.

![Image on page 45, not described yet](images/2b0255ff605b.webp)

Nel caso invece di *aggiornamenti tra viste*, essi normalmente sono ammessi solo su viste definite su una relazione, perché altrimenti il DBMS

![Image on page 45, not described yet](images/3f113cc4f660.webp)

dovrebbe verificare al volo ogni singola volta che ci sono queste situazioni se tutti i vincoli sono rispettati sulle tabelle. Si mette la clausola come definito sotto, non permettendo ad una tupla di uscire da una vista.

Normalmente una modifica sulle tuple si ripercuote su tutte quelle della definizione (cascaded).

Interessante notare l’uso di *CHECK OPTION,* che definisce il livello di controllo a seguito di inserimento od 45 aggiornamento di una vista.

Voglio quindi evitare diritti su dati che non appartengono

![Image on page 46, not described yet](images/0d6c3e4ed354.webp)

ad un certo gruppo di utenti; questo è il senso logico dell’opzione presentata. Non sarebbe ammesso eseguire una modifica come segue se non definita esplicitamente dalla keyword presentata.

Le viste si pongono le scopo

![Image on page 46, not described yet](images/9bc794a82bf7.webp)

di formulare interrogazioni altrimenti inesprimibili con il normale linguaggio SQL, inoltre definendo delle query semplici, leggibili e utili nel caso anche di nidificazione multipla.

Di fianco l’esempio visto degli *“autori (o uno solo) con* *la canzone con più* *esecuzioni”:*

Con le viste, quindi, diventa:

![Image on page 46, not described yet](images/54d9399df16e.webp)

![Image on page 46, not described yet](images/e725d65c42a0.webp)

Introduciamo altre funzioni condizionali, come ad esempio *Coalesce*, che restituisce il primo valore non nullo in una serie di espressioni.

![Image on page 46, not described yet](images/d50425ed1ef3.webp)

Similmente, abbiamo anche *nullif* in cui, data una certa costante, se l’espressione risultasse uguale a questa metterebbe NULL. Rappresenta l’opposto della precedente.

Un costrutto simile allo switch-case del C, è la funzione *Case*, mettendo anche when/else/end:

![Image on page 47, not described yet](images/afe2f236a08d.webp)

Esistono le *funzioni scalari* agiscono con particolari vincoli o logiche sui vari dati:

![Image on page 47, not described yet](images/a0315be891d8.webp)

In SQL è possibile specificare chi (utente), come (lettura, scrittura), dove (tabelle, viste, attributi…) utilizzare la base di dati, dando quindi determinati privilegi o proprietà.

Un privilegio è caratterizzato da una risorsa a cui si riferisce, utente che concede/riceve il privilegio, azione permessa, trasmissibilità del privilegio.

I tipi di privilegi offerti da SQL sono:

![Image on page 47, not described yet](images/2d4711abce91.webp)

La gestione delle autorizzazioni deve nascondere gli elementi a cui un utente non può accedere. Per esempio, se volessi sapere se un impiegato è un capo, non posso sfruttare operazioni esterne a quelle che ho per capire la logica delle basi di dati, violandone la privacy (ad esempio, se non potessi inserire nuovi capi ma volessi sapere, avendo i permessi di selezione, se un certo impiegato sia un capo, eseguo le sole operazioni di selezioni e capisco “logicamente” se l’impiegato sia capo o meno). Quindi l’utente lo stesso messaggio sia nel caso la tabella non esistesse, sia se esistesse ma l’utente non è autorizzato.

Attraverso una vista, quindi, definiamo condizioni di selezione oppure attribuiamo autorizzazioni, piuttosto che sulla relazione di base. Segue un esempio di concessione/autorizzazione di diritti (prima occorre creare l’utente, poi agire su di esso assegnando poteri e per revocare autorizzazioni si usa il comando REVOKE GRANT, con sintassi similare alla concessione di autorizzazioni):

![Image on page 48, not described yet](images/db3d779e2b3c.webp)

Seguono esercizi conclusivi alla lezione (realizzati con le viste):

STADIO(Nome, Citta, Capacità)

INCONTRO(NomeStadio, Data, Ora, Squadra1, Squadra2)

NAZIONALE(Squadra, Continente, Categoria)

- Estrarre la città in cui si trova lo stadio dove la nazionale italiana gioca più partite

CREATE VIEW Pi(Nome, Num\_partite) AS

SELECT NomeStadio, COUNT(\*)

FROM Incontro I

WHERE Squadra1 = ‘Italia’ OR Squadra2= ‘Italia’

GROUP BY NomeStadio

SELECT Citta

FROM Stadio

WHERE Nome IN(SELECT Nome FROM Pi

WHERE Num\_partite = SELECT MAX(Num\_partite) FROM Pi

VIAGGIO(Paese, Costo, CodViaggio)

CLIENTE(CF, Nome, Cittadinanza)

EFFETTUA(CF, CodViaggio, Data)

- Trovare la cittadinanza che investe il maggior costo complessivo per i viaggi

CREATE VIEW Costi\_x\_cittadinanza AS

SELECT Cittadinanza, Sum(Costo) As Somma

FROM Cliente C, Effettua E, Viaggio V

WHERE C.CF=E.CF AND V.CodViaggio=E.CodViaggio

GROUP BY Cittadinanza

SELECT Cittadinanza

FROM Costo\_x\_cittadinanza

WHERE Cittadinanza = (SELECT Max(Somma) FROM Costo\_x\_cittadinanza)

### Metodologie e modelli per il progetto di una base di dati: concetti base  48

### (relazioni, cardinalità, attributi, modello E/R)

Parte di vita del ciclo di Sistemi Informativi compone la sequenzializzazione delle attivittà per sviluppo ed uso di sistemi informativi, svolte da analisti, utenti o altro, secondo una serie di sessioni capendo le funzionalità offerte.

L’idea di realizzazione é la seguente, designando le singole attività (a noi interessa raccolta e analisi dei requisiti e la progettazione):

- *studio di fattibilità*, definendo costi e priorità
- *raccolta e analisi dei requisiti*, studiando le proprietà del sistema
- *progettazion*e di funzionalità e dati manipolati
- *realizzazion*e del sistema
- *validazione e collaudo*, verifica delle funzionalità del sistema
- funzionamento, il sistema diventa operativo per l’utente

![Image on page 49, not described yet](images/67dad20ceb28.webp)

A questo punto distinguiamo la base di dati pensata concettualmente (*progettazione* *concettuale)*, che non guarda come la base di dati viene implementata e solo a livello di analisi perché non guarda la vera implementazione), traducendolo logicamente in relazioni per il DBMS in uso (*progettazione* *logica*), implementando realmente in una base di dati in termini di tabelle un certo sistema (*schema fisico*).

Se iniziassimo dallo schema concettuale avremmo problemi perché non sapremmo da dove iniziare, perdendoci nei dettagli implementativi, pensando da subito a come correlare le varie tabelle, con chiavi e quant’altro.

Dal punto di vista dei *modelli concettuali*:

- ragionare sulla realtà di interesse, indipendentemente dagli aspetti realizzativi
- rappresentazione di classi di oggetti di interesse e correlazioni tra gli stessi
- efficaci rappresentazioni grafiche

Naturalmente il modello utilizzato è *Entity-Relationship (Entità-Relazione)*, partendo da *entità*, definite come classi di oggetti con proprietà comuni e con esistenza “autonoma” (esempi: studente, corsi, impiegato, ordine, ecc.), istanziabili attraverso modello.

La stessa denominazione delle entità generalmente è al singolare (meglio “studente” al posto di “studenti”). Mettiamo e colleghiamo logicamente oggetti con le *relationships* (tradotte in italiano con relazioni, ma meglio legami), collegando concetti strutturalmente connessi, come:

![Image on page 49, not described yet](images/b6a616f5a353.webp)

In ogni base di dati vi è lo *schema*, invariato nel tempo che descrive la struttura (intensionale) del DB e l’*istanza*, con i valori attuali e che cambiano molto rapidamente nel tempo. Ogni tupla è un oggetto (o istanza) di una certa entità. Noi ci focalizziamo a livello astratto con le entità, come:

![Image on page 50, not described yet](images/683fe954d339.webp)

Dato che si parla di un prodotto presentato al pubblico,

![Image on page 50, not described yet](images/8ca044e0a167.webp)

occorre dare *nomi espressivi* e adottare *opportune* *convenzioni* (ad esempio, chiamare al singolare le entità).

Le *relazioni* sono rappresentate con un rombo, le *entità* con dei *rettangoli*.

Anche le relazioni solitamente devono avere nomi espressivi e convenzioni apposite (sostantivi invece che verbi per definirle).

Invece le occorrenze nelle relazioni sono:

- binarie (una singola occorrenza per ogni entità coinvolta)
- n-aria (una occorrenza di ogni entità coinvolta)
- nessuna occorrenza ripetuta (coppie/tuple)

![Image on page 50, not described yet](images/f769a51fece4.webp)

Attenzione anche alla progettazione; per esempio possiamo avere uno studente che può dare un esame una volta sola, come si vede sotto.

![Image on page 50, not described yet](images/4f7cbf2d6021.webp)

Andiamo quindi a “promuovere” le relazioni, aggiungendo una relazione intermedia e quindi non generando ambiguità sui dati. Le relazioni possono essere definite doppie sulle stesse entità come:

![Image on page 50, not described yet](images/4fb6cc6291db.webp)

![Image on page 50, not described yet](images/0d0326865866.webp)

le relazioni n-arie concettualmente esistono ma potrebbero essere eccessivamente complicate, quindi tendenzialmente ridotte a binarie. La scelta nell’utilizzo di modellazione dipende da quello che vogliamo modellare, come:

![Image on page 51, not described yet](images/649f85e46df8.webp)

Tutto ciò è rappresentabile graficamente da archi multipli 50 per descrivere le occorrenze.

Similmente posso avere relazioni ricorsive, come ad esempio il Padre che contemporaneamente è anche Figlio.

Gli archi di rappresentazione possono essere circolari per rappresentare il doppio collegamento.

![Image on page 51, not described yet](images/b4f73ad1e831.webp)

Similmente alle relazioni binarie esistono quelle ternarie, ovviamente con tre archi nei collegamenti e anch’esse possono essere ricorsive.

Vediamo anche che le occorrenze sono similari:

![Image on page 51, not described yet](images/42249c003471.webp)

Il concetto di *attributo* rappresenta una proprietà elementare di un’entità o di una relazione, ai fini di interesse dell’applicazione che sto usando. Associo ad ogni occorrenza di entità/relazione un valore appartenente al *dominio*.

Vediamo la rappresentazione grafica di fianco (con più pallini nel caso di attributi composti):

![Image on page 51, not described yet](images/64d342109cce.webp)

Informazioni intermedie devono essere relazionalmente sensate. Concretamente, come si vede qui, se mettessi data e voto nella tabella Studente, ognuno avrebbe lo stesso voto e data per tutti i corsi, che non avrebbe senso.

Funzionalmente quindi:

É possibile anche definire attributi composti, raggruppando caratteristiche descrittive di entità e relazioni che presentano le singole affinità.

Un esempio esteso può essere (afferenza significa appartenenza):

![Image on page 52, not described yet](images/b20d3b6ccaa2.webp)

Definiamo inoltre le *cardinalità*, che possono essere “di relazione”, rappresentando una coppia di valori per la prima tra num. minimo di occorrenze (a) e num. massimo di occorrenze (b), quindi coppia (a,b) e “di attributo”. Un esempio concreto di cardinalità, definendo “0” come partecipazione *opzionale*, “1” per partecipazione *obbligatoria*, ponendo 1 per minima ed N per la massima (N non pone limiti e può essere un numero qualsiasi):

![Image on page 52, not described yet](images/21afff880686.webp)

Proseguiamo sui tipi di relazioni, descrivendo nell’ordine:

- uno a molti (1, N)

![Image on page 52, not described yet](images/90325910164e.webp)

- molti a molti (N,N), generalmente da un minimo di 0 ad un massimo di N:

![Image on page 53, not described yet](images/3986240aeec9.webp)

- a uno a uno, quindi (1,1) da almeno una delle due parti rappresentante univocità:

![Image on page 53, not described yet](images/e8d207414028.webp)

Attenzione poi ai versi nelle relazioni: nell’esempio sotto, dovrei vedere una persona impiegata in un’azienda singola, con un’azienda che possiene N persone con quell’impiego.

In questo specifico caso, non è vero che una persona è impiegata a più aziende, o un’azienda data a 0/1 persona.

![Image on page 53, not described yet](images/229bbf129c95.webp)

![Image on page 53, not described yet](images/9d644a37690c.webp)

É possibile poi associare delle cardinalità anche agli attributi per

- indicare opzionalità (informazioni incomplete)
- indicare attributi multivalore

![Image on page 54, not described yet](images/a175d894eec9.webp)

Se (come per l’attributo Nome) non si scrive nulla, l’esatta cardinalità è 1-1.

Per l’identificazione univoca di occorrenze di un’entità (similmente alla chiave), si hanno identificatori costituiti da entità esterne (*identificatore esterno*) oppure possibili attributi dell’entità (*identificatore* *interno*).

Qui a destra esempio di identificatori interni:

Segue qui sotto l’esempio di *identificatore esterno*, dove uno studente presenta una singola iscrizione verso N università, qui l’id. esterno si pone come la tabella Iscrizione. Si consideri inoltre il pallino blu che rappresenta sia chiave esterna (esempio sotto) che superchiave (esempio qui sopra con Persona). Normalmente rappresenta la seconda.

![Image on page 54, not described yet](images/9af53ff7b628.webp)

*Attenzione*:

Questo indicato dalla freccia riferisce che la matricola è unica nell’ambito di quella specifica iscrizione all’università. Il segno, quindi, indica che l’attributo chiave viene usato per identificare esternamente attributi di relazione, assieme ad altri attributi chiave

![Image on page 54, not described yet](images/9e39ac5d2353.webp)

Qui a lato:

Altro esempio:

Rappresentazione alternativa

Il casello dell’autostrada; possono esserci di “unico all’interno di” da un più caselli con lo stesso nome nelle varie punto di vista grafico.

autostrade e quindi si usa il doppio collegamento (casello autostrada, codice) per risalire a quello corretto.

Nelle modellazioni questo è definito da “unico all’interno di”, come in questo caso, lo studente la cui matricola ha senso nel contesto dell’università.

La sua chiave, pertanto, sarà formata da Matricola e Nome\_Università, quindi

![Image on page 54, not described yet](images/af678ac2a23a.webp)

doppia.

![Image on page 55, not described yet](images/d68c939208c1.webp)

Errori possibili:

- (1,N) su Composizione; si risolve mettendo (1,1), perché un dipartimento potrebbe avere più sedi e dunque cambiare il dominio di dati (mettendo (1,N) tra Composizione e Sede). Un’altra idea è l’introduzione di un campo Id all’interno di Dipartimento per identificare la sede (usata dal prof).
- Progetto non ha un identificatore; di fatto i progetti hanno sempre un nome che li identifica e basta nome come identificativo
- Anche Cognome ha poco senso mantenere (0,1) come cardinalità; si mette (1,1)
- (1,N) tra Afferenza e Dipartimento, perché un impiegato è presente in più Dipartimenti e si considera Id e non Nome come campo primario
- (1, N) tra Impiegato ed Afferenza perché un impiegatìo presenzia con più date, in base alla propria presenza in più dipartimenti

Per risolvere il problema bisogna far diventare Afferenza entità piuttosto che relazione; questo si fa perché si vuole memorizzare una persona che va via da un dipartimento e ritorna successivamente Quindi si elimina (0,N) tra Afferenza e Data

Una possibile soluzione finale è:

![Image on page 56, not described yet](images/ccea055124c9.webp)

*Caso particolare da segnalare: relazioni (1,1) da entrambe le parti.*

*Link di riferimento e tradotto: https://vertabelo.com/blog/one-to-one-relationship-in-database/*

Vediamo alcuni esempi reali di relazioni uno-a-uno:

1. Paese - capitale: Ogni paese ha esattamente una capitale. Ogni capitale è la capitale di esattamente un paese.

2. Persona - le loro impronte digitali: Ogni persona ha un set unico di impronte digitali. Ogni serie di impronte digitali identifica esattamente una persona.

3. E-mail - account utente: per molti siti Web, un indirizzo e-mail è associato esattamente a un account utente e ogni account utente è identificato dal suo indirizzo e-mail.

4. Coniuge - coniuge: in un matrimonio monogamo, ogni persona ha esattamente un coniuge.

5. Profilo utente - impostazioni utente: un utente dispone di un set di impostazioni utente. Un set di impostazioni utente è associato esattamente a un utente.

Per chiarezza, confrontiamo questi esempi con relazioni che non sono uno da uno:

6. Paese - città: Ogni città è esattamente in un paese, ma la maggior parte dei paesi ha molte città.

7. Genitore - figlio: ogni bambino ha due genitori, ma ogni genitore può avere molti figli.

8. Dipendente - manager: Ogni dipendente ha esattamente un supervisore o manager immediato, ma ogni manager di solito supervisiona molti dipendenti.

*Disegnare una relazione uno-a-uno in un diagramma ER*

Una relazione uno-a-uno in un diagramma ER è indicata, come tutte le relazioni, con una linea che collega le due entità. La cardinalità "uno" è indicata con una singola linea retta. (La cardinalità "molti" è indicata con il simbolo del piede di gallina.)

La relazione uno-a-uno tra paese e capitale può essere indicata in questo modo:

![Image on page 57, not described yet](images/0fe9557aa09c.webp)

Le linee rette perpendicolari significano "obbligatorio". Questo diagramma mostra che è obbligatorio per una capitale avere un paese ed è obbligatorio per un paese avere una capitale.

Un'altra possibilità è che uno o entrambi i lati della relazione siano facoltativi. Un lato opzionale è indicato con un cerchio aperto. Questo diagramma dice che esiste una relazione uno-a-uno tra una persona e le sue impronte digitali. Una persona è obbligatoria (le impronte digitali devono essere assegnate a una persona), ma le impronte digitali sono facoltative (una persona potrebbe non avere impronte digitali assegnate nella banca dati).

![Image on page 57, not described yet](images/67c9712321c6.webp)

*Relazioni uno-a-uno in un database fisico*

Esistono diversi modi per implementare una relazione uno-a-uno in un database fisico.

Chiave primaria come chiave esterna

Un modo per implementare una relazione uno-a-uno in un database consiste nell'utilizzare la stessa chiave primaria in entrambe le tabelle. Le righe con lo stesso valore nella chiave primaria sono correlate. In questo esempio, la Francia è un paese con l'id 1 e la sua capitale è nella tabella capitale sotto id 1. *paese*

![Image on page 57, not described yet](images/89f01c6463a2.webp)

| Id | nome |
| --- | --- |
| 1 | Francia |
| 2 | Germania |
| 3 | Spagna |

*capitale*

Tecnicamente, una delle chiavi primarie deve essere contrassegnata come chiave esterna, come in questo modello di dati:

![Image on page 58, not described yet](images/b4255b8875c1.webp)

La chiave primaria nella tabella maiuscola è anche una chiave esterna che fa riferimento alla colonna ID nel paese della tabella. Poiché capital.id è una chiave primaria, ogni valore nella colonna è univoco, quindi la capitale può fare riferimento al massimo a un paese. Deve anche fare riferimento a un paese: è una chiave primaria, quindi non può essere lasciata vuota.

*Chiave esterna aggiuntiva con vincolo univoco*

Un altro modo per implementare una relazione uno-a-uno in un database consiste nell'aggiungere una nuova colonna e renderla una chiave esterna.

In questo esempio, aggiungiamo la colonna country\_id nella tabella maiuscola. La capitale con id 1, Madrid, è associata al paese 3, la Spagna. *paese*

![Image on page 58, not described yet](images/a173950d4dce.webp)

| Id | nome |
| --- | --- |
| 1 | Francia |
| 2 | Germania |
| 3 | Spagna |

*capitale*

| Id | nome | country\_id |
| --- | --- | --- |
| 1 | Madrid | 3 |
| 2 | Berlino | 2 |
| 3 | Parigi | 1 |

Tecnicamente, la colonna country\_id dovrebbe essere una chiave esterna che fa riferimento alla colonna id nel paese della tabella. Poiché si desidera che ogni capitale sia associata esattamente a un paese, è necessario rendere unica la colonna della chiave esterna country\_id.

![Image on page 58, not described yet](images/2d2ff1100344.webp)

### Metodologie e modelli per il progetto di una base di dati: generalizzazione  58 e tipi, esercizi

Parliamo della *generalizzazione*, che mette in relazione più entità secondo una logica gerarchica oppure di appartenenza logica. *E* quindi può essere generalizzazione di *E1, E2, … En* (queste ultime invece sono definite come *specializzazioni*). Esempio pratico:

![Image on page 59, not described yet](images/46ef21ce7e18.webp)

Se si ha una generalizzazione E di E1, E2, En

1) ogni proprietà di E è anche di E1, E2, … En

2) ogni occorrenza di E1, E2, .. En è anche occorrenza di E

![Image on page 59, not described yet](images/e5dd6ba17335.webp)

A livello pratico significa che le varie entità ereditano una serie di caratteristiche logiche; per esempio

Lavoratore possiede come informazioni

Città/Nascita/Codice Fiscale, essendo una Persona.

Di solito infatti parliamo di *generalizzazione totale*, quindi ogni occorrenza dell’entità genitore è anche di

![Image on page 59, not described yet](images/8e465070c536.webp)

una delle entità figlie; altrimenti viene definita *generalizzazione parziale*.

Viene definita la generalizzazione *esclusiva*, se ogni occorrenza dell’entità genitore è occorrenza al più in uno dei figli, *sovrapposta* altrimenti. Noi consideriamo solo generalizzazioni esclusive e distinguiamo fra totali e parziali. Un esempio di generalizzazione totale (con freccia piena, significa che Persona è composta sia da Uomo che da Donna).

*Nota di contorno: le generalizzazioni parziali possono avere anche (da un punto di vista grafico), la freccia* *piena solo nella parte superiore e vuote nella parte inferiore, come visibile da immagine apposita.*

![Image on page 59, not described yet](images/017987d49c6c.webp)

*Altra nota: in alcuni casi (sempre non visti nel nostro corso), si indica nello schema* *ER la cardinalità della generalizzazione totale come (t, e), che significa “totale,* *esclusiva”.*

![Image on page 60, not described yet](images/c11b85335cde.webp)

La generalizzazione parziale indica che ci sono occorrenze dell’entità padre che non sono di nessun figlio (freccia vuota, significa che una Persona può essere Avvocato o Dottore, senza essere per forza entrambi):

![Image on page 60, not described yet](images/d45e5da94e92.webp)

Il caso pratico è: il progettista è anche responsabile.

Segretario, Direttore e Progettista fanno parte di Impiegato. Sia Studente che Impiegato fanno parte di Persona, ma uno Studente non è per forza Impiegato (gen. parziale). Segue quindi l’idea realizzativa:

![Image on page 60, not described yet](images/8cf5a7e61044.webp)

Tipicamente agli schemi concettuali vengono associati:

- dizionario dei dati spiegando entità/relazioni (specificando entità, breve descrizione, componenti ed attributi)
- vincoli non esprimibili sull’ER (ad esempio, in una base di dati riferita all’università, uno studente fa parte del secondo anno se ha raggiunto i 20 CFU di soglia minima oppure un laureando che deve aver superato tutti gli esami dei primi due anni, con al massimo 3 rimanenti, per andare in stage). Altro esempio utile: premi di anzianità per i dipendenti dopo un certo tempo. Sono tutte cose che nello schema ER non verranno mai rappresentate.

Ad esempio, allo schema della soluzione presentata nella scorsa lezione (leggermente diversa):

![Image on page 61, not described yet](images/44fa37507eed.webp)

Il dizionario dei dati è composto da entità:

![Image on page 61, not described yet](images/7e8fd9a4c087.webp)

e da relazioni:

![Image on page 61, not described yet](images/29c8e9c32761.webp)

enunciando poi esplicitamente i vincoli non esprimibili in ER:

![Image on page 61, not described yet](images/5923e2355bb4.webp)

![Image on page 62, not described yet](images/d30af7b7ecfa.webp)

![Image on page 62, not described yet](images/4a2f0b5a3360.webp)

![Image on page 62, not described yet](images/b81e6e5d818a.webp)

![Image on page 62, not described yet](images/20624d0c86aa.webp)

*Nota: esistono anche le generalizzazioni sovrapposte.*

![Image on page 62, not described yet](images/ea2f7efc7b40.webp)

### Progettazione concettuale

Ci concentriamo quindi su una serie di attività interconnesse per acquisizione ed analisi dei requisiti, costruendo lo schema di realtà in essere ed il glossario di riferimento.

Le possibili fonti possono essere:

- gli utenti/committenti, attraverso interviste o documentazione apposita;
- documentazione esistente, prendendo come riferimento leggi, regolamenti e realizzazioni preesistenti
- modulistica di riferimento

L’attività di *raccolta ed analisi dei requisiti* non è standardizzabile, essendo attività non facile e dipendente dal contesto applicativo; capita anche l’*acquisizione per interviste*, parlando con utenti che conoscono il sistema ma anche con chi gestisce a livello più alto, con visione meno dettagliata ma capendo le esigenze di chi richiede l’applicazione in oggetto.

Naturalmente si controlla che le informazioni siano coerenti e che il modello abbia un giusto grado di astrazione (generalizzazione in base al contesto informatico d’uso), focalizzandosi sugli aspetti essenziali. L’insieme di regole utile è il seguente:

- scegliere livello corretto di astrazione
- standardizzazione delle frasi usate, coerente tra utente e committente
- suddividere le frasi articolate, mantenendo tutto il più semplice possibile
- separare le frasi sui dati da quelle delle funzioni
- costruire un glossario dei termini usati
- individuare omonimi e sinonimi
- rendere esplicito il rapporto e riferimento tra termini, intesi da parte delle due parti
- riorganizzazione delle frasi per concetti

A livello E-R si caratterizzano:

- entità, con proprietà significative e oggetti con esistenza autonoma;
- attributo, entità semplice senza proprietà;
- relationship, correlazione di due o più concetti;
- generalizzazione, quindi distinguere entità logicamente simili definendo le giuste differenze.

Le soluzioni progettuali comuni seguono i *design pattern*, comunemente utilizzati per classi di problemi.

![Image on page 63, not described yet](images/571bcd7e965f.webp)

Partiamo dalla *reificazione di attributo di entità* (reificare significa considerare concetti e categorie come fossero oggetti concreti e, in particolare, reificare una relazione significa trasformarla in entità e introdurre chiavi esterne). Questo si riferisce alle relazioni n-arie, creando normalmente una nuova classe per costruire una nuova entità, ad esempio:

![Image on page 64, not described yet](images/c4ebb50570dc.webp)

Similmente si parla di *part-of*, con entità che hanno senso se contestualizzate ad altre similari (caso d’esempio è la Sala che non esiste da sola senza considerare il Cinema; il suo campo chiave, quindi, dovrà anche considerare la chiave di Cinema).

![Image on page 64, not described yet](images/259807ef846c.webp)

Altro pattern utilizzato è *istance-of*, per esempio i voli rappresentati come tratte e il vero e proprio volo con una certa data. Si intende quindi una creazione più o meno specifica di un’idea, per “caratteristiche” quindi.

Concettualmente non possiamo esprimerli come generalizzazione, in nessuna delle forme possibili.

![Image on page 64, not described yet](images/8da9a77b9009.webp)

Similmente si ha una *reificazione* nel caso particolare *di relazione binaria*, avendo quindi una differenziazione nel caso in cui ci siano più oggetti correlati alla stessa relazione (esempio concreto, gli studenti che possono fare lo stesso esame più di una volta per i vari corsi, facendoli nella stessa data; l’idea della terza parte di immagine è sbagliata, si usa la seconda riga):

*Attenzione: si eviti di usare i codici come*

![Image on page 65, not described yet](images/e09edeacab69.webp)

*campi chiave, causano solo casini per i* *motivi detti sopra* (cit. De Leoni).

Similmente si ha una *reificazione di* *relazione ricorsiva*, nel caso per esempio delle partite effettuate in casa o in trasferta:

Altro caso utile è la *reificazione di attributo di relazione*, in cui il musicista ha una partecipazione ad un’unica orchestra, avendo che ogni partecipazione può avere strumento diverso:

![Image on page 65, not described yet](images/443333be59be.webp)

*Caso particolare*: l’impiegato manager che partecipa a più progetti (come Impiegato) partecipando alla gestione di uno singolo (come Manager):

![Image on page 65, not described yet](images/11cfd9dc325b.webp)

Similmente avendo più occorrenze a livello cronologico di un certo concetto logico si ha la *storicizzazione* *del concetto*, rappresentendo la gestione delle versioni attuali/future, con generalizzazione totale delle entità relazionalmente collegate:

![Image on page 66, not described yet](images/6c95cc805cda.webp)

Oppure anche:

![Image on page 66, not described yet](images/9f3402d9a615.webp)

Similmente si ha l’*evoluzione di concetto*, per esempio nel corso del tempo si vuole descrivere un finanziamento e l’accertamento di un progetto certificato (evitando se possibile relazioni ternarie):

![Image on page 66, not described yet](images/7775229a59e2.webp)

Come detto, ecco le *relazioni ternarie*, che complicano la gestione e ottimizzazione del progetto DB:

![Image on page 67, not described yet](images/eafaefe87000.webp)

se possibile invece reificandola (*reificazione di relazione ternaria*), esprimendola come entità:

![Image on page 67, not described yet](images/fdf3a33a729c.webp)

oppure:

![Image on page 67, not described yet](images/6fcdd350420d.webp)

Le *strategie di creazione* quindi sono tre:

- *top down*, partendo dalle specifiche iniziali, si

![Image on page 67, not described yet](images/6f8093f0fb87.webp)

crea lo schema iniziale (creazione delle entità iniziali), allargando ad altre entità importanti (schema intermedio), arrivando allo schema finale (conclusione delle attività). Per esempio,

Studente che fa un Esame per un corso, oppure

Persona, generalizzando per Uomo e Donna. É quindi coerente, avendo meno ridondanza senza preoccuparsi dell’implementazione, offrendo visibilità completa di effetti e modifiche sul database.

- *bottom up,* partendo con la creazione di schemi

![Image on page 68, not described yet](images/3f3d9b263bd5.webp)

dagli attributi alle entità, poi mettendole insieme. Ottiene rapidamente cose funzionanti grazie alla visione ad alto livello di tabelle/relazioni/viste, ma spendere più tempo per requisiti che possono essere migliorati. con successive raffinazioni:

![Image on page 68, not described yet](images/7def006a52bb.webp)

Successivamente si ha anche la *inside-out*, partendo da un punto ed estendendo il diagramma logico, funzionale quando non troppo complesso, tipo come:

![Image on page 68, not described yet](images/1c8720aaa894.webp)

Nella pratica si segue una *strategia mista*, individuando i concetti principali, poi decomponendoli e magari raffinandoli nel corso del tempo con l’ausilio delle varie pratiche appena descritte.

Per descrivere la *qualità di uno schema concettuale* valuta:

- la *correttezza*, attenzione ad errori sintattici (aggiunta generalizzazioni tra relazioni ed identificatori di relazione) oppure semantici (con possibile violazione della specifiche). Quindi attenzione al diagramma ER;
- la *completezza*, traducendo tutti i concetti parte del diagramma ER;
- la *leggibilità*, creando concetti comprensibili sia da tecnici che non tecnici, disegnando uno schema in maniera chiara (senza intersezioni di linee/sovrapposizioni), partendo dai concetti chiave al centro e poi mettendo entità genitori sopra le figlie;
- la *minimalità*, legato alla leggibilità, evitando generalizzazioni non necessarie oppure entità senza attributi o entità non utili alla progettazione, quindi superflue.

Una possibile metodologia può essere:

- analisi dei requisiti, eliminando ambiguità, creando glossario utile e raggruppando requisiti in insiemi omogenei;
- passo base (schema scheletro, con concetti rilevanti), *decomponendo* i requisiti dallo schema scheletro e *integrando* vari sottoschemi;
- passo iterativo (da ripetere finché non soddisfatto), raffinando i concetti base e aggiungendone di specifici;
- analisi di qualità, analizzando lo schema presente e modificandolo.

*Esempio*: società di formazione, partendo da una frase generica di richiesta (realizzato in maniera completa, con approccio misto):

![Image on page 69, not described yet](images/1b081af60bff.webp)

costruendosi quindi uno *schema scheletro* (detto anche schema skeleton):

![Image on page 69, not described yet](images/b3bb71386591.webp)

specificando il tutto con apposite frasi:

![Image on page 69, not described yet](images/080d8f3671ed.webp)

che comporta l’aggiunta di:

![Image on page 69, not described yet](images/12935d59e90d.webp)

discernendo quindi in fasi successive requisiti ed entità utili (non tutto serve, es. 5000 come numero non dice niente alla progettazione) o anche cose non chiare inizialmente:

![Image on page 69, not described yet](images/9e923a49f95e.webp)

![Image on page 69, not described yet](images/d4df2708e8bf.webp)

procedendo con metodologia *inside-out* allargando i singoli pezzi:

![Image on page 70, not described yet](images/4dd783e70ced.webp)

poi si procede alla storicizzazione ulteriore dei partecipanti:

![Image on page 70, not described yet](images/8c98bb597805.webp)

definendo l’aggiunta della partecipazione passata per distinzione concettuale/logica:

![Image on page 70, not described yet](images/644e175ab356.webp)

proseguendo con la modellazione che considera l’informazione dei corsi tenuti nelle rispettive edizioni per partecipanti e periodo di partecipazione:

![Image on page 70, not described yet](images/95f66d823bd7.webp)

considerando una *istance of* del corso con apposità relazione parte dell’identificatore:

![Image on page 70, not described yet](images/c1867bce74eb.webp)

inserendo successivamente le informazioni per i docenti:

![Image on page 71, not described yet](images/294a484ed20c.webp)

e si distingue tra i due tipi di docenti con aggiunta di attributi:

![Image on page 71, not described yet](images/ddd26adb6328.webp)

completando tutte le informazioni relative a docenze passate/attuali ed edizioni dei corsi:

![Image on page 71, not described yet](images/ff17e27383f2.webp)

### Esercitazione 3: Progettazione concettuale

![Image on page 72, not described yet](images/1fd072cb7e73.webp)

![Image on page 72, not described yet](images/18c7cfe8a2b4.webp)

![Image on page 72, not described yet](images/9406f3c1d607.webp)

![Image on page 73, not described yet](images/147ce42b7113.webp)

![Image on page 73, not described yet](images/bec78bad92bb.webp)

Note utili sugli schemi concettuali/schemi logici:

- Se non diversamente specificato (con termini come *almeno* *uno/a* o altro), la cardinalità prende sempre opzionalità (0,1) o (0,N), che dipende naturalmente dal contesto rappresentato
- Ci possono essere anche attributi con cardinalità (1,N) → Esempio Primo Appello 21/22 oppure con cardinalità (0,1) (a tal proposito, si ricordi nello schema logico di rappresentarli con un asterisco)
- Qualora si abbia una relazione per cui si preveda una cardinalità (1,1) e più cardinalità (1,N), va sia inserita la chiave esterna nella tabella di collegamento che inserita la chiave esterna nella relazione. Mi spiego meglio: normalmente le relazioni prevedono cardinalità (0/1 – 1/N). Il caso classico che normalmente viene modellato in merito a questo esempio è la (1,1) ed (1,N); basta il collegamento come chiave esterna da parte di una delle due tabelle. Se però si ha un caso come questo:

![Image on page 74, not described yet](images/c3e71d6845d5.webp)

allora lo schema logico prevederà:

![Image on page 74, not described yet](images/cc1f031e5c13.webp)

- Esistono particolari casi di entità collegate ricorsivamente con sé stesse; per esempio, in una modellazione del prof, emerge Impresa formata da un’unità centrale e unità periferiche, facendo intendere non occorrano altri attributi specifici alla loro realizzazione.

Quindi, da un punto di vista di schema logico, viene introdotta come chiave “ImpresaCentrale” riprendendo la chiave già esistente di Impresa.

![Image on page 74, not described yet](images/ef45e039b81e.webp)

![Image on page 74, not described yet](images/6dda42786179.webp)

- Normalmente il prof adotta, come pattern, la minimizzazione dei valori nulli.

Possiamo però approfondire in questo modo:

Per la generalizzazione esistono tre modi di eliminare le gerarchie:

![Image on page 74, not described yet](images/003396f2c19a.webp)

1) Mantenimento delle entità con associazioni

![Image on page 74, not described yet](images/55ae110fe99b.webp)

Tutte le entità vengono mantenute. Le entità figlie vengono messe in associazione con l’entità padre e sono identificate esternamente tramite l’associazione. La cardinalità (0,1) indica che per tale associazione l’ entità padre può avere zero o una entità figlio. Mentre (1,1) che l’ entità figlio può avere un solo padre.

2) Collasso verso l’alto

Esso riunisce tutte le entità figlie nell’entità padre.

![Image on page 75, not described yet](images/700b736fc5ca.webp)

E1 ed E2 vengono eliminate e le loro proprietà vengono aggiunte all’ entità padre . Gli attributi obbligatori per le entità figlie divengono opzionali per il padre , indicato dalla cardinalità (0,1), con la conseguenza che si *avrà una certa percentuale di valori nulli*. All’ entità ottenuta viene aggiunto un ulteriore attributo (selettore) che specifica se una istanza di E appartiene a una delle sottoentità.

Se la gerarchia era totale ed esclusiva il selettore ha N valori, quante sono le sottoentità. Se la gerarchia era parziale esclusiva il selettore ha N+1 valori; il valore in più serve per le istanze che non appartengono ad alcuna sottoentità. Se avessimo un overlapping occorrerebbero tanti selettori booleani quante sono le sottoentità. Vediamo di seguito un esempio di uno schema in cui è stata collassata la gerarchia verso l’ alto:

![Image on page 75, not described yet](images/1f5cfab73063.webp)

3) Collasso verso il basso

Si elimina l’entità padre trasferendone gli attributi su tutte le entità figlie. Una associazione del padre è replicata, tante volte quante sono le entità figlie *la soluzione è interessante in presenza di molti attributi di* *specializzazione* (con il collasso verso l’alto si avrebbe un eccesso di valori nulli).

![Image on page 75, not described yet](images/db800c4ee316.webp)

Si noti che se la copertura è parziale non si può fare il collasso verso il basso. Dove mettere gli E che non sono né E1, né E2 ? Mentre se la copertura è overlapping introduce ridondanza, infatti per una istanza presente sia in E1 che in E2 si rappresentano due volte gli attributi di E.

Vediamo di seguito un esempio di uno schema in cui è stata collassata la gerarchia verso il basso:

![Image on page 75, not described yet](images/8acc037dadbf.webp)

4) Nota di contorno: gli attributi multivalore e attributi composti.

Esistono campi come *Telefono* oppure *Indirizzo* per i quali sarebbe ridondante memorizzare tutti i campi in una sola tabella.

La rimozione degli attributi composti è semplice. Essi vengono sostituiti con gli attributi componenti come nel seguente caso:

![Image on page 76, not described yet](images/7b28cbc287b8.webp)

Eventuali gerarchie di attributi composti si traducono similmente procedendo dalle foglie verso la radice. A questo punto tutti gli attributi sono semplici, derivati, oppure multivalore.

Per quanto riguarda invece il campo Telefono che è multivalore, si crea una nuova entità che contiene i valori dell'attributo e la si collega all'entità che possedeva l'attributo mediante una nuova relazione uno a molti o molti a molti, a seconda dei casi.

![Image on page 76, not described yet](images/8c6ee1b117e6.webp)

Se l'attributo telefono è opzionale, il vincolo di cardinalità (1,1) va sostituito con (0,1). Se inoltre un numero di telefono può essere condiviso da più persone (ad esempio, il telefono di casa), allora il vincolo di cardinalità (1,1) va sostituito con (0,N).

L’esempio visto in classe parte dallo schema:

![Image on page 77, not described yet](images/3d204bab010d.webp)

E attua una minimizzazione dei valori nulli:

- mantenendo Docenza Corrente e Docenza Passata come relazioni
- usando il mantenimento delle entità con associazioni tra Partecipante e Dipendente/Professionista - creando per l’attributo multivalore Telefono, un’entità apposita
- mantenendo Partecipazione e Partecipazione Passata come relazioni e similmente anche per Impiego (Corrente e Passato)

![Image on page 77, not described yet](images/44cc0781cf93.webp)

Creando come schema:

- Partecipante(CF, Nome, Corso-Attuale)
- Partecipante.Corso-Attuale → Corso.Titolo
- Datore(Nome, Indirizzo)
- Corso(Titolo, Area, CF-Docente-Corrente)
- Corso.CF-Docente-Corrente → Docente.CF
- Docente(CF, Cognome,Tipo)
- Docente.Tipo ∈ { Collaboratore, Interno }
- Telefono(Numero, CF-Docente)
- Telefono.CF-Docente → Docente.CF
- Dipendente(CF, Livello, Posizione, Datore)
- Dipendente.CF → Partecipante.CF
- Dipendente.Datore → Datore.Nome
- Professionista(CF,Titolo-Prof, Area)
- Professionista.CF → Partecipante.CF
- ImpiegoPassato(CF-Partecipante,Nome-Datore)
- ImpiegoPassato.CF-Partecipante → Partecipante.CF
- ImpiegoPassato.Nome-Datore → Datore.Nome
- PartecipazionePassata(CF-Partecipante,Titolo-Corso)
- PartecipazionePassata.CF-Partecipante → Partecipante.CF
- PartecipazionePassata.Titolo-Corso → Corso.Titolo
- DocenzaPassata(CF-Docente,Titolo)
- DocenzaPassata.CF-Docente → CF.Docente
- DocenzaPassata.Titolo → Corso.Titolo

### Progettazione logica

Successivamente all’analisi, ci dedichiamo direttamente alla base di dati, con alcuni aspetti delle tabelle rappresentabili direttamente e altri no, considerando le prestazioni. L’idea grafica è:

![Image on page 78, not described yet](images/d6cc428924d3.webp)

L’idea è quindi di semplificare la traduzione, ottimizzandolo chiamandolo schema ER “strutturato”. La prima fase è *l’analisi delle ridondanze*, semplificando quindi le interrogazioni, ma appesantendo gli aggiornamenti, con aumento dello spazio occupato e generazione di inconsistenze.

Essi possono essere attributi della stessa o altre entità/relationships. Ad esempio:

![Image on page 79, not described yet](images/738a513c5898.webp)

Similmente nel caso di *attributo derivabile da altre entità* (cioè la quantità che viene considerato sia nella fase di Acquisto che nel pagamento del Prezzo e, per evitare duplicazione, si mette come campo nella stessa relazione):

![Image on page 79, not described yet](images/a1b57e11faf8.webp)

![Image on page 79, not described yet](images/dd0135fbbd35.webp)

Similmente può esservi una *ridondanza dovuta ad un ciclo*, con informazioni duplicate in una serie di tabelle, riducendo se possibile il numero di join, computazionalmente impegnativi.

Non sempre è svantaggioso avere ridondanze, specie se si tratta di attributi molto richiesti.

Vediamo ad esempio *l’analisi di ridondanza* sulla relazione seguente, chiedendosi se serve aggiungere “Numero abitanti”.

![Image on page 79, not described yet](images/aaff138714bc.webp)

![Image on page 79, not described yet](images/37673ae7b66a.webp)

Consideriamo la prima operazione; inseriamo la nuova Persona, la quale deve essere collegata a Città accedendovi in scrittura, aggiungendo poi una tupla alla relazione Residenza.

![Image on page 80, not described yet](images/d9b66dabf48f.webp)

Come seconda operazione si considera la stampa di tutti i dati di una Città, accedendo due volte in lettura al giorno, sommati ai calcoli visibili:

![Image on page 80, not described yet](images/7064ae7137f5.webp)

con i seguenti costi:

![Image on page 80, not described yet](images/bbc2fa022c38.webp)

Ipotizziamo ora lo scenario di *assenza di ridondanza*. Qui dovremmo aggiungere la Persona, poi in Residenza e basta, avendo un costo di 1000 scritture:

![Image on page 80, not described yet](images/86102c155091.webp)

da cui il numero di abitanti, con un accesso in lettura e 5000 accessi per recuperare gli altri:

![Image on page 80, not described yet](images/8777c9f2f3bf.webp)

Nota: questa parte (calcolo costi e ridondanze), negli esami, non serve. Utile in ottica progetti, vi è infatti una sezione di analisi dedicata nella relazione per le operazioni tipicamente compiute e il costo possibile (per risolvere il quale, se accesso molto frequente in scrittura, si adotta un indice, cfr. lezione dedicata).

Assumendo costo doppio dunque:

![Image on page 81, not described yet](images/7b87ffd36b8c.webp)

Come si vede quindi non sempre le ridondanze sono uno svantaggio, come evidenziato dal costo decisamente più alto nel secondo caso, dato che non sapendo a priori con un campo quanti abitanti ci siano, volendo i dati di una città e dei suoi abitanti, è possibile recuperarli solamente con costo doppio, percorrendo ogni volta a doppio senso questa relazione.

Successivamente vogliamo eseguire l’*eliminazione delle generalizzazioni/ristruttazione dello schema ER*, non rappresentando generalizzazioni, ridondanze, gerarchie nel corrispondente schema logico. Esse infatti verranno *sostituite con entity/relationships* oppure inserendo/eliminando attributìi*.* Ci sono 3 possibilità:

![Image on page 81, not described yet](images/db762bcfe2b0.webp)

Vediamo il seguente esempio (*eliminazione delle gerarchie*):

![Image on page 81, not described yet](images/5d75346f98b2.webp)

Il primo caso è di *cercare di accorpare le entità figlie nel padre* (quando ciò avviene gli attributi delle entità figlie diventano parte dell’entità padre, avendo per ciascuno di questi cardinalità (0,1) anche se erano attributi obbligatori; tale questione vale anche per le relazioni, quindi diventano tutte opzionali).

In generale questa operazione collassa verso l’alto, dunque.

Questa operazione genera molti valori nulli.

![Image on page 81, not described yet](images/c36e6d1d4334.webp)

L’esempio concreto è:

![Image on page 82, not described yet](images/a51ddbb35d3e.webp)

che diventa:

![Image on page 82, not described yet](images/8f418099bb13.webp)

Per esempio, l’entità *Clienti* può essere rappresentata da sottoentità del tipo *Gold* e *Silver*. Se la generalizzazione non fosse totale, la cardinalità potrebbe essere (0,1). Il processo è l’estrazione di proprietà comuni e crearne un’entità generica (concettualmente), oppure inserirli come attributi all’interno dell’entità meno generale.

Si aggiunge finalmente un attributo discriminante, che permette di accorpare correttamente le figlie nel padre, e ciò funziona sia in caso di generalizzazione parziale che totale.

L’idea quindi è di *risparmiare l’accesso usando meno entità se possibile.*

Se nel caso concreto avessi come esempio una generalizzazione tra entità *Persona* e le entità *Uomo* e *Donna*, *Persona* va ristrutturata aggiungendo Sesso come campo. Nel caso di *Clienti* di prima, per esempio, aggiungerò un campo Tipologia/Categoria o una roba così.

Nell’altro caso si cerca di avere solamente una generalizzazione totale al posto dei valori nulli (*accorpamento dell’entità genitore nelle entità figlie)*. Questa operazione crea ridondanza, duplicando i dati nelle entità figlie.

![Image on page 82, not described yet](images/64ae017ab9ba.webp)

In questi caso se avessimo una generalizzazione tra entità Persona, con campi Cognome, Età, Codice Fiscale (id) e le entità Uomo e Donna, a queste ultime vanno aggiunti Cognome, Età, Codice Fiscale.

Quindi appunto mettiamo tutti gli attributi del padre nelle figlie, ma dobbiamo tenere conto delle relazioni. Ad esempio, se avessi un Medico ed un Volontario che lavorano in un Reparto, dovremmo considerare di creare non una relazione ternaria (in quanto non valgono le due cose insieme), bensì dobbiamo sdoppiare le relazioni per ciascuna sottoentità.

Altra idea dunque risulta la *sostituzione delle generalizzazioni con relationships*, perdendo alcune informazioni nel processo di eliminazione, introducendo associazioni (solitamente significa che uso delle 82 relazioni per rappresentare il concetto, secondo l’idea dell’*is-a* (tipo Medico e Volontario, introducendo due relazioni apposite collegandolo a Personale), identificati esternamente dall’entità padre.

Questa soluzione si attua per minimizzare il numero di valori nulli.

![Image on page 83, not described yet](images/5af8e7eb2fe9.webp)

Attenzione: normalmente, *is-a* intende una cosa del tipo (Uomo e Donna *is-a* Persona, cioè fanno entrambe parte del concetto padre, si cerca di capire in base al contesto come).

![Image on page 83, not described yet](images/d5ef47e22747.webp)

Appunto (non visto in questo corso): *possono esistere le “is-a” tra le relazioni.*

Nel concreto quindi significa sostituire tipo Uomo e Donna con delle relazioni apposite; vanno comunque aggiunti vincoli di partecipazione, in base alle occorrenze presenti (in quanto dipendenti logicamente dall’entità padre), avendo questa stessa entità padre come identificazione. In generale meglio garantire accessi separati, ma in molti altri casi ha senso fare così.

Questa soluzione può essere dispendiosa per trovare magari un dato facente parte di una certa relazione di partenza; infatti, generalmente vengono preferite le altre soluzioni.

Vogliamo poi *partizionare/accorpare entità/relationship*, riducendo gli accessi separati e raggruppando attributi appartenenti a concetti diversi, prendendoli insieme.

Abbiamo l’esempio di *decomposizione/partizionamento verticale di entità*, suddividendo un concetto operando sugli attributi. Per esempio l’entità Impiegato, suddivisa in Anagrafica e Professione:

![Image on page 83, not described yet](images/6133b246c5a7.webp)

Un particolare partizionamento è l’*eliminazione di attributi multivalore* (come si vede, l’entità Agenzia che contiene l’attributo Telefono multivalore, mantenuta come entità a sé stante):

![Image on page 84, not described yet](images/35740ba9de99.webp)

Eseguiamo inoltre *l’accorpamento entity/relationship*, operazione inversa al partizionamento, sapendo per esempio che vengono eseguite operazioni frequenti su una certa entità e quindi vogliamo ridurre gli accessi per risalire a quei dati, avendo dei valori nulli per entità non accorpate (ad esempio, valori Indirizzo/Interno nulli a fronte di assenza di proprietario di Appartamento).

![Image on page 84, not described yet](images/735c663e45d5.webp)

Si opera poi la *scelta degli identificatori principali*, indispensabile per la traduzione relazionale, in maniera semplice e senza opzionalità per operazioni

![Image on page 84, not described yet](images/6e5abdaa54f4.webp)

frequenti/importanti; se non esistono identificatori per certe entità vengono aggiunti *attributi codice.* In generale le entità usano identificatori attraverso le chiavi primarie, per poi scrivere gli attributi propri della relationship.

L’esempio *molti a molti/N-N*, che introduce delle chiavi esterne in una relazione intermedia per potersi collegare facilmente alle altre:

L’introduzione delle chiavi esterne è seguita dall’aggiunta dei relativi vincoli di entità referenziale:

![Image on page 84, not described yet](images/566d94db3d6d.webp)

Nelle relazioni derivate da relationships, inseriamo dei nomi espressivi per farne capire lo scopo:

![Image on page 85, not described yet](images/de88dcd3798f.webp)

La traduzione non garantisce vincoli di cardinalità minima in relationships N-N:

![Image on page 85, not described yet](images/20907e085107.webp)

Similmente nel caso di *relationship ricorsive,* dove si inserisce una correlazione tra il Prodotto e la sua stessa Composizione, magari essendo interessati a recuperare in modo ridondante questa informazione:

![Image on page 85, not described yet](images/9424eedaaaca.webp)

![Image on page 85, not described yet](images/0e3cc8523293.webp)

Nel caso invece di *relationship n-arie*, si ha la stessa idea di aggiunta di vincoli di integrità referenziale:

Similmente posso avere soluzioni scorrette nel caso del Giocatore che fa parte di “n” Squadre firmando “n” Contratti, con il campo Squadra che viola il vincolo (1,1) (qui sarebbe (1:N) così, quindi sbagliato):

![Image on page 85, not described yet](images/48e1eed8db62.webp)

![Image on page 86, not described yet](images/aa55eeed9a09.webp)

In questo caso per risolvere il conflitto “Squadra” non deve essere parte della chiave primaria, in quanto il giocatore può firmare *un* *solo* contratto per una squadra.

Notando che Contratto ha la stessa chiave di Giocatore, si toglie Contratto, e si accorpa in un’unica tabella:

![Image on page 86, not described yet](images/eb504512d064.webp)

Le traduzioni permettono quindi capire che alcune relazioni ammettono normalmente valori nulli per specificare la loro correlazione logica/di cardinalità:

![Image on page 86, not described yet](images/8860464f64e6.webp)

![Image on page 86, not described yet](images/029a7c09096a.webp)

Similmente, l’attributo Università diventa parte della chiave primaria di Studente, facendone parte in quanto vincolo di integrità referenziale (*entità con identificazione esterna*):

Posso implementare l’uno ad uno/1-1 con l’idea di fusione/implementazione degli attributi con cardinalità minima e dunque diversa da NULL in vari modi, partendo dalla fusione su Impiegato:

![Image on page 86, not described yet](images/b877e83db5f2.webp)

similmente posso farlo su Dipartimento:

![Image on page 87, not described yet](images/f0c8086c66db.webp)

per poi volerlo farlo su entrambe (grazie alle cardinalità minime 1-1):

![Image on page 87, not described yet](images/39aa5990b631.webp)

### Progettazione logica: esercizi e conclusione

![Image on page 87, not described yet](images/06e2393271e7.webp)

basandosi su:

![Image on page 87, not described yet](images/90de966c7776.webp)

iniziando dalla Sede, collegando Città come campo di chiave esterna con Dipartimento, relazione di intermezzo.

![Image on page 88, not described yet](images/0a41c5d0550b.webp)

Proseguiamo con la parte superiore, con Direzione che, essendo relazione 1-1, definisce un collegamento con Impiegato, con Codice, Cognome, Dipartimento di Afferenza (chiave esterna). Il Direttore è chiave esterna al Codice dell’Impiegato. Attenzione: *le chiavi esterne possono, volendo, essere NULL,* come potrebbe essere Direttore. Successivamente diciamo che l’Impiegato fa parte di un Dipartimento.

![Image on page 88, not described yet](images/aa6cee60abf4.webp)

![Image on page 88, not described yet](images/36583ae93926.webp)

L'ultima parte definita, caso N a N, definisce il collegamento diretto di un Impiegato ad un

Progetto, per mezzo di un’entità intermedia (definita Partecipazione).

Lo schema finale dunque risulta essere:

![Image on page 89, not described yet](images/41b925f54f2a.webp)

![Image on page 89, not described yet](images/95a3d81ecdc5.webp)

Vediamo l’esempio di *generalizzazione con* *identificatori diversi*, dicendo per esempio che un’entità figlia ha identificatore diverso da quello del padre, tipo due aziende che non hanno lo stesso CF:

Ad esempio, tolgo *Persona* come tabella e inserisco l’attributo *Data*, con cardinalità (0,1) e *Partita Iva*, anch’esso con cardinalità (0,1), definendo infine cardinalità (0, N) tra *Cliente* e *Località*.

Otteniamo come possibile *prima ristrutturazione (accorpamento dei figli nel padre)*:

![Image on page 89, not described yet](images/e8a6f8b35478.webp)

Segue la *seconda possibile ristrutturazione (accorpamento del padre nei figli).*

In pratica quindi *Cliente* non c’è più, *Persona* incorpora Nome, Codice Fiscale come campi (quest’ultimo chiave primaria), aggiungendo CF in *Azienda* come chiave non primaria (in essa ci saranno CF, Partita Iva, Nome).

![Image on page 90, not described yet](images/7aa3ff764510.webp)

Dato che un *Cliente* può essere direttamente un’*Azienda*, allora possiamo pensare di implementare un collegamento in questo modo.

CL(CF, NOME)

PERS(CF, DATA\_N)

P.CF → CL.CF

![Image on page 90, not described yet](images/c7fcbebd251a.webp)

Andiamo ora con l’agenzia che fa corsi di consulenza:

![Image on page 90, not described yet](images/1596ed0b67c3.webp)

L’idea è che il corso possieda “n” *Partecipanti*, con la distinzione della *partecipazione passata* e, tra i partecipanti, abbiamo *dipendenti* e *professionisti*. Il dipendente è *attualmente impiegato* oppure *era* impiegato presso un *Datore* di lavoro, altrimenti può essere *libero professionista*. I *Corsi* hanno un *Docente*, che *ha insegnato in passato* oppure *attualmente insegna*, distinguendo tra *collaboratore* ed *interno*. Il primo passo è la *ristrutturazione*, togliendo le generalizzazioni.

![Image on page 90, not described yet](images/e3503b78c8bc.webp)

seguendo l’idea di accorpamento del padre nei figli. La possibilità di ristrutturazione è di inserire delle relazioni (togliendo il collegamento diretto tra Partecipante e Dipendente/Professionista). Ovviamente si 90 inglobano anche Collaboratore/Interno all’interno di Docente, mettendo Tipo come attributo. Il docente ha fino ad “n” numeri di telefono (caso attributo multivalore), inserendo una nuova relazione Telefono con un Numero, collegato relazionalmente al Docente.

In Telefono si avrà:

TELEFONO (NUMERO, INTESTAT)

T.INTEST → DOC.CF

DOC(CF, COGNOME, TIPO)

CORSO(TITOLO, AREA, DOC)

CORSO.DOC → DOC.CF

Essendoci la relazione N-N, tra Docente e Passato/Corrente mettiamo due tabelle extra.

DP(DOC, CORSO, ANNO)

DP.DOC → DOC.CF

DP.CORSO → CORSO.TITOLO

PARTECIP(CF, NOME, TITOLO\_CORSO\*)

P.TITOLO → CORSO.TITOLO

Risolvendo anche:

PART\_PASS(CF, TITOLO)

Andiamo poi con il datore di lavoro

DATORE(NOME, INDIRIZZO) FK=Foreign Key

IMP-PASS(DATORE, PART) con ovviamente Datore FK con Nome e Part FK con CF di Partecipante Successivamente consideriamo la professione:

PROF(CF, TITOLO, AREA)

PROF.CF → PART.CF

DIP(CF, LIVELLO, PROF, POSIZIONE, DATORE)

DIP.DATORE → DATORE.NOME

DIP.CF → PART.CF

*Quindi lo schema finale:*

![Image on page 91, not described yet](images/4896fc2c9dea.webp)

![Image on page 91, not described yet](images/430798a7f015.webp)

![Image on page 91, not described yet](images/4e9ffddf5308.webp)

Per minimizzare le tabelle tolgo *Dipendente/Professionista* e li metto dentro *Partecipante* con cardinalità 91 (0,1) (perché possono avere o meno un impiego). Gli attributi diventano tutti opzionali.

![Image on page 92, not described yet](images/e35b33a4041a.webp)

![Image on page 92, not described yet](images/6adaf700f6f1.webp)

in cui aggiungiamo ad esempio con dei *CHECK* i vincoli seguenti:

![Image on page 92, not described yet](images/7f86433be57f.webp)

facendo così:

![Image on page 92, not described yet](images/ba365850192f.webp)

tenendo tutto uguale a parte lo schema finale:

![Image on page 93, not described yet](images/9195e654bba0.webp)

Note schema logico:

- Lo schema logico elimina *tutto ciò che non si può rappresentare nel concettuale.*
- In una tabella si vanno a sottolineare *solo* le chiavi di quella stessa tabella, non anche le chiavi esterne; ovviamente, se si parla di relazioni (che non hanno chiavi proprie ma solamente le chiavi esterne delle tabelle che collegano), allora si dovranno sottolineare tutte le chiavi (per il motivo indicato).
- Si ricordi, nella rappresentazione a schema logico, di rappresentare tutte le chiavi (se una tabella ha una chiave composta da due o più attributi, si deve considerare nei vincoli di integrità tra chiavi), eventualmente specificando se si hanno chiavi candidate/alternative.

Il caso di esempio è visibile, ad esempio, nella foto di pag. 80, tra Dipartimento (due campi chiave) e Impiegato.

### Esercitazione 4 – Progettazione logica

Relativamente all’esercizio della precedente esercitazione, si riporta in merito a “PianteBellissime” il seguente schema logico, partendo dal successivo schema ristrutturato:

![Image on page 94, not described yet](images/0f783dbf81a4.webp)

![Image on page 95, not described yet](images/0ccc207e2afb.webp)

![Image on page 95, not described yet](images/a942bc776007.webp)

![Image on page 96, not described yet](images/7d9fed0f0073.webp)

![Image on page 96, not described yet](images/ece89e5af3d0.webp)

![Image on page 97, not described yet](images/fd6144cd7731.webp)

![Image on page 97, not described yet](images/b0001c1d6aa9.webp)

![Image on page 98, not described yet](images/02d94a0f2eae.webp)

![Image on page 99, not described yet](images/53ce9e291a4f.webp)

### Gestione degli indici

Gli *indici* favoriscono l’accesso alla base di dati rispetto al valore di uno o più attributi, velocizzando l’accesso alle tuple. Viene quindi definita una “chiave di ricerca”, rispetto ad 1+ attributi della relazione.

Fondamentalmente rappresentano dei puntatori alle tuple accedute in tempo costante O(1).

Esso è quindi un insieme di record della forma *chiave di ricerca – pointer(puntatore)*:

![Image on page 100, not described yet](images/8b7cc56c78e0.webp)

Parliamo quindi della struttura seguente:

![Image on page 100, not described yet](images/5fe98bac833f.webp)

avendo l’indice che ha una dimensione molto più piccola della tabella-relazione associata.

*Pro:* Quando si cercano dei record, offrono dei sostanziali benefici

*Contro:* Creare indici comporta un overhead a causa dell’aggiornamento a catena se ce ne stanno troppi Le *metriche di valutazione* sono:

1) tempo di accesso ai valori/attributi entro un certo intervallo

2) tempo di inserimento

3) tempo di cancellazione

4) occupazione di spazio

Esistono due tipi di indici:

![Image on page 100, not described yet](images/4aaea98d71a4.webp)

1) *primario*, le tuple sono ordinate sulla base delle chiavi primarie (tipiche chiavi di ricerca, avendo al più un singolo indice primario; esempio qui a destra)

2) *secondario*, le tuple sono mantenute in ordine diverso rispetto alla chiave di ricerca; essi possono essere molteplici (esempio qui sotto)

![Image on page 100, not described yet](images/3cfa947db0f7.webp)

Iterare è efficiente su un indice primario; infatti i blocchi sono letti sequenzialmente. Tale osservazione vale anche per quelli secondari, leggendoli più volte. Per la creazione di un indice si usano i *BST/Binary Search* *Trees/alberi binari di ricerca*, tale da avere nel sottoalbero sinistro solo etichette minori rispetto al valore attuale, mentre in quello destro solo quelle maggiori. “Trovare” un nodo costa quanto la sua profondità; per minimizzare il costo medio si cerca di bilanciarlo.

Le strutture usate nelle basi di dati sono i *B+ Trees*, che sono dei BST bilanciati e i valori (puntatori ai dati) sono solo nelle foglie; i nodi hanno più di un valore e le foglie sono collegate.

![Image on page 101, not described yet](images/34314b644f29.webp)

Nei nodi non foglia abbiamo questa struttura:

![Image on page 101, not described yet](images/8323900e6640.webp)

con tutti i valori Ki ordinati come K1 \< K2 \<…. Kn-1 facendo attenzione non vi siano duplicati.

Fondamentalmente i puntatori ragionano sequenzialmente, partendo da sinistra e ragionando per foglie. Formalmente:

![Image on page 101, not described yet](images/10380f019f3d.webp)

Similmente possiamo considerare solamente i valori minori di una certa foglia. Formalmente:

![Image on page 102, not described yet](images/f15a5a04570c.webp)

Quindi per i B+ Trees:

*Pro:* Riorganizzazione con cambiamenti “locali” a seguito di inserimenti/cancellazioni e non si deve riorganizzare per mantenere le performance a seguito di queste operazioni.

*Contro:* Occupazione extra di spazio per le operazioni di inserimento/cancellazione e ottimizzazione solo parziale delle query con “=”.

Assumendo un record senza duplicati, l’operazione di *ricerca di un record* avviene nel seguente modo:

![Image on page 102, not described yet](images/ef1613753e08.webp)

Per trovare un valore devo considerare che, per N valori, la profondità è \<= log\[F/2\](N), in cui F rappresenta il numero massimo di valori in un nodo. Un nodo tipicamente corrisponde a 4 KB; quindi se ci sono circa 40 bytes per index entry, F sarà circa 100 index entry per nodo.

Similmente per N=1,000,000 ed F=100 → log50(1,000,000) = 4 nodi

Vediamo l’operazione di *inserimento nei B+ Trees* seguendo i passi qui presenti:

![Image on page 102, not described yet](images/87d790bb37c9.webp)

![Image on page 103, not described yet](images/ffe3c05d3ccc.webp)

La descrizione completa è la seguente: di fatto si inserisce un nodo in mezzo alle foglie, se non ci fosse spazio. A seguito di questo, si cambia anche il nodo padre e, a seconda della posizione, (maggiore o minore rispetto al nodo di riferimento), si decide la collocazione finale.

Formalmente (qui a destra):

Vediamo il successivo esempio dell’inserimento del nodo “Adams”, minore di tutti i nodi e va tutta a sinistra. Si prende la foglia, la divide in due sottofoglie e si mette “Adams” a sinistra. Per i valori più piccoli di Califieri si va a sx, per quelli più piccoli di Einstein si torna a prima e per valori più piccoli di Crick si va subito nella posizione successiva. Quindi completamente:

![Image on page 103, not described yet](images/19c5f3040c2d.webp)

L’operazione di *cancellazione* è la stessa cosa al contrario, facendo attenzione a mantenere l’albero bilanciato. Se più di metà del nodo è libero, ne tolgo uno, viene messo per merge in un’altra foglia e cambio il puntatore mettendo k3 da sopra, al fine di mantenere la consistenza.

![Image on page 103, not described yet](images/06ab834ee91b.webp)

Nelle query su intervalli, si naviga l’indice come si vede da qui:

![Image on page 104, not described yet](images/e33ca1e29d1c.webp)

![Image on page 104, not described yet](images/8d92fa23fa3f.webp)

Gli indici dei B-Trees, simili a B+ Trees quindi dei nodi interni contengono valori e le foglie non sono connesse.

La profondità tende quindi ad essere più lunga:

![Image on page 104, not described yet](images/6cf1a6d48cea.webp)

Di solito nella pratica quindi i B- Trees:

*Pro:* Tende ad usare meno nodi dei B+ Trees ed è possibile trovare coppie chiave/valore prima di raggiungere una foglia, accumulando i valori utili il più in alto possibile compatibilmente con il loro uso *Contro:* Non si hanno vantaggi nelle query per intervallo ed inserimenti/cancellazioni sono più complessi, richiedendo una manutenzione più accurata

![Image on page 104, not described yet](images/cf7f71b1ad32.webp)

Sugli stessi dati quindi si fa come si vede di fianco:

Su attributi singoli quindi le query possono essere ottimizzate, scorrendo la base di dati solo al verificarsi di una certa condizione:

![Image on page 105, not described yet](images/fc789763c986.webp)

Posso anche usare *chiavi di ricerca su due attributi*; questo risulta efficiente, ma l’ordine delle chiavi conta:

![Image on page 105, not described yet](images/6f4ca2bdcac0.webp)

Un indice su una chiave di ricerca multipla *(dipartimento, stipendio)* può essere efficiente nei casi:

- *where dipartimento = ‘Finanza’ and stipendio=10*
- *where dipartimento = ‘Finanza’ and stipendio\<=20*

![Image on page 105, not described yet](images/adead69958c6.webp)

Un indice su una chiave di ricerca multipla *(dipartimento, stipendio)* NON è efficiente nel caso:

- *where dipartimento \> ‘Finanza’ and stipendio=80*

![Image on page 105, not described yet](images/5a14af042bdd.webp)

Non essendo ordinati secondo il criterio della query, non è particolarmente efficiente.

![Image on page 106, not described yet](images/fc80fd0eb802.webp)

Si basa sul principio della *hash*, restituendo sulla base di un certo valore *n* restiuisce una stringa *s* della stessa lunghezza.

Non è necessariamente invertibile, tornando alla stringa di partenza. Vediamo l’esempio della costruzione di un indice hash sui numeri di matricola, mappando ogni numero di matricola ad un certo numero come si vede qui a fianco.

Si basa quindi sul concetto dei “bucket”, dunque gli insiemi di record sono associate sulla base di una certa chiave K.

La hash function viene usata per trovare il record di accesso, inserimento e cancellazione. Dunque, dati due valori K, K’ è possibile che h(K)=h(K’), avendo possibili collisioni e cercando il valore K iterando nel bucket. Essi sono sempre secondari e possono avere indice primario separato oppure avere sia hash che B- Tree. Si possono avere *collisioni*, le quali devono essere gestite. Dipende anche dalla qualità stessa della funzione, sulla base di quanti valori gestisce. Come confronto quindi tra indici hash e B+-Trees:

![Image on page 106, not described yet](images/58e3e3f19d7a.webp)

Possono essere definiti nel seguente modo nei vari DBMS:

![Image on page 106, not described yet](images/57cddc349fd9.webp)

L’esempio in SQL:

![Image on page 106, not described yet](images/cd453858d81c.webp)

PostgreSQL crea automaticamente indici hash su un singolo attributo, mentre in automatico viene creato un indice “unique” B+ Tree sulla chiave primaria di ogni tabella. La clausola *unique* è solo nei B+ Tree. 106 Un esempio pratico con un esercizio. La domanda che ci poniamo è: quale tra i due scegliere e come viene scelto l’ordine tra (A,B) e (B,A)?

![Image on page 107, not described yet](images/4f19c1374123.webp)

Visto che l'operazione non coinvolge una semplice uguaglianza si può escludere l'hash.

In un indice B-Tree se la coppia è (B,A) significa che l'ordinamento prioritizza B e poi A; quindi, i pointer a tutti i record con uguale valore di B saranno adiacenti. A quel punto per trovare il minimo basterà mettersi a cercare la foglia con quel valore di B e recuperare il primo/i record. In caso contrario (se A avesse avuto priorità) lo scorrimento da sinistra alla ricerca del valore più piccolo con B uguale proprio a 10 sarebbe potenzialmente più lungo.

Un buon confronto proviene da un file di riassunto di Mega del 2021:

![Image on page 107, not described yet](images/0bc6f109e301.webp)

### Accesso a PostgreSQL da software

Si prende l’esempio di una stampa del n. di tuple di una tabella T:

![Image on page 108, not described yet](images/edcb389ced90.webp)

Da qui poi diamo l’apertura della connessione al database con *PQconnectdb*, partendo da una stringa di parametri. Esso ha la seguente struttura, partendo da *PGconn \*PQconnectdb(const char \*conninfo);:*

![Image on page 108, not described yet](images/8cee3af06b3c.webp)

Esaminando rispetto al codice di prima, *PQstatus(conn)*

![Image on page 108, not described yet](images/8d61fd282261.webp)

restituisce lo stato della connessione tramite due costanti, *CONNECTION\_OK* oppure *CONNECTION\_BAD*.

Similmente abbiamo la

![Image on page 108, not described yet](images/96ad78c3803a.webp)

restituzione di un certo messaggio di errore, generato attraverso *PQerrormessage(conn)*:

La funzione *PQexec* invia un comando *command* al database tramite la connessione *conn*. Ad esempio:

In generale il puntatore di ritorno:

- è nullo, dunque ci sono problemi importanti (mancanza di memoria, connessione al server, ecc.) - non è nullo e può essere con diversi valori di ritorno, ad esempio la resttuzione di tuple con *PGRES\_TUPLES\_OK*, il fatto che NON siano state restituite tuple (a seguito di inserimenti, cancellazioni, ecc.), con *PGRES\_COMMAND\_OK*, oppure qualche altro bug a livello client.

Similmente vediamo l’esempio completo (prima di questo blocco di codice si ha *PGconn* che apre la connessione e *PQclear/PQfinish* che terminano la connessione chiudendola:

![Image on page 109, not described yet](images/a7fce29d6cac.webp)

L’analisi del risultato viene poi esaminato tramite array di caratteri tramite:

![Image on page 109, not described yet](images/d48f307fd502.webp)

Essa restituisce, per esempio con idea implementativa di *PQgetvalue(res, i, j)* che restituisce il valore del j-esimo attributo per la i-esima tupla (la prima tupla è con indici i=j=0). Esempio pratico :

![Image on page 109, not described yet](images/5f60978d93d6.webp)

In generale il puntatore di ritorno:

- anche se l’attributo è numerico, rimane sempre rappresentato come stringa
- è una stringa vuota, se il risultato è stringa vuota o *NULL*. Per esempio:

![Image on page 109, not described yet](images/82b1a0ce5503.webp)

Abbiamo poi *PQclear(res)* che elimina il risultato dalla memoria e *PQfinish(conn)* che chiude la connessione:

![Image on page 109, not described yet](images/14884ed722fb.webp)

Similmente abbiamo i metodi *PQntuples(res)* che ottiene il numero di tuple del risultato ed un’estrazione ciclica dei valori per estrarli con l’accesso ad un i/j-esima posizione.

Esempio completo:

![Image on page 109, not described yet](images/763118cec950.webp)

Siccome non saprò il numero di righe al momento della query, ma tipicamente conosco il numero di colonne, si ritiene utile questa applicazione.

Immaginiamo ad esempio di dover

![Image on page 109, not described yet](images/f15e262627f9.webp)

stampare la matricola e la data di nascita degli studenti ad esempio su questi dati:

Se volessimo l’attributo relativo all’i-esima colonna si usa *PQfname(res,i)*, come si vede prendendo in base al risultato di una query il nome di un certo attributo (nota: non si ha garanzia dell’ordine di tuple e/o 109 colonne):

![Image on page 110, not described yet](images/22d42dded3e4.webp)

Ora diamo un esempio di un codice C che stampa il risultato di una query generica.

Partiamo con l’inserimento della query da parte dell’utente:

![Image on page 110, not described yet](images/dfb1192081f4.webp)

![Image on page 110, not described yet](images/2f363c03e441.webp)

prendendo il numero degli attributi con

*PQnfields(res)* che restituisce il numero delle colonne/attributi della relazione, stampando i nomi di ciascuno di questi separati tra loro da tabulazione e, per ogni riga, si stampano i valori assegnati ad ogni attributo (anche qui tabulati):

Prendiamo poi il caso della stampa di tutte le informazioni sugli studenti:

![Image on page 110, not described yet](images/a0a81c2fa9dc.webp)

In generale la soluzione è dipendente dall’ordine di definizione degli attributi e si potrebbe non garantire il rispetto dell’ordine vero (come discusso sopra), dunque anche in caso di ristrutturazione si deve mantenere un design robusto. Meglio riferirsi alle colonne di un attributo, partendo dalla funzione *int PQfnumber(res,* *column\_name),* restituendo la posizione della colonna *column\_name* nel risultato *res*.

![Image on page 110, not described yet](images/a16e3949ec42.webp)

Descriviamo ora alcune funzioni definite dal prof come utili, come ad esempio la *sprintf(str, format, … (additional arguments)* memorizzando nell’array di caratteri *str*.

Poi definiamo gli altri parametri ed un esempio di riferimento:

![Image on page 111, not described yet](images/5a774282a28c.webp)

Essa risulta comoda per esempio per costruire una stringa partendo da un template + una serie di variabili, per esempio a noi *stampa delle informazioni di studenti con un dato cognome e matricola maggiore di un* *valore*. Si costruisce quindi la query dinamicamente in base all’input fornito.

![Image on page 111, not described yet](images/e961734276ef.webp)

Immaginiamo ad esempio di passare dei parametri da linea di comando, ad esempio con:

![Image on page 111, not described yet](images/3ea3e5e60504.webp)

Possiamo quindi pensare di scrivere il main nella maniera classica completa:

![Image on page 111, not described yet](images/735fbf17f683.webp)

I parametri del main sono:

- *argc*, contenente il numero di stringhe inserite dall’utente
- *argv*, array che contiene le stringhe inserite a linea di comando, puntandole per carattere

![Image on page 111, not described yet](images/1530fac529b1.webp)

L’esempio seguente prende i dati in formato carattere oppure prende un intero da una stringa come con la funzione *atoi(stringa)*.

Immaginiamo di voler inserire nel codice la popolazione del DB partendo da un file di testo:

![Image on page 111, not described yet](images/802186e26c8e.webp)

Vediamo con *fstream*, le operazioni di apertura file in lettura/scrittura.

![Image on page 111, not described yet](images/0393431df450.webp)

Possiamo quindi usare *cin/cout* per *ifstream* ed *ostream*:

![Image on page 111, not described yet](images/1f2bfa33ed47.webp)

La lettura arriva fino alla *end-of-token* con l’uso di *infile*.*close()* per chiudere il file e continuare a leggere finché *infile \>\> variabile* non restituisce *false* (nel qual caso esco e chiudo il file).

Questo ultimo comando legge una porzione di linea di testo fino al prossimo spazio.

Per leggere una intera riga: *getStream (infile, variabile)*

![Image on page 112, not described yet](images/1832b283f7ac.webp)

Esempio di lettura del contenuto di un file e scrittura dello stesso su console (senza nessuno spazio tra le righe):

Nota: l’ordine che seguiamo di lettura rispetto all’esempio di prima: *matricola – cognome – nome – data di nascita*

Vediamo l’esempio di aggiunta di studenti da file (assumendo che i cognomi non abbiano spazio). Leggo una ad una ogni riga del file secondo l’ordine descritto:

![Image on page 112, not described yet](images/4e68fadc76b1.webp)

Il risultato della query segnala se l’inserimento è avvenuto, deallocando l’handler precedente e dando conferma tramite risultato dell’esito dell’inserimento:

![Image on page 112, not described yet](images/388df9d93992.webp)

![Image on page 112, not described yet](images/7bfd0d42b9c1.webp)

Quando ho fatto tutto, finisco tutto ed esco:

Normalmente gli statements/istruzioni SQL svolgono il parsing, l’ottimizzazione secondo “query plan” (regole interne delle query che consentono di ottimizzare l’accesso ai dati, in senso operazionale, tipo viene prima la selezione rispetto al join, ecc.) ed eseguono lo statement.

Ecco quindi che utilizziamo i “*prepared statements*”, che permettono di evitare i passi 1/2 e risultano utili, in particolare, quando uno statement viene “preparato” (tale da garantire alta efficienza nelle serie successive di esecuzioni) per poi essere eseguito.

La sintassi di esecuzione è la seguente:

![Image on page 112, not described yet](images/de9263ec0ad7.webp)

preparando uno statement *stmtName*, con *query* lo statement, poi *nparam* ben inteso come numero dei parametri. La query contiene anche \$1, ... \$i che sono dei “placeholders” per i valori e *lasciare sempre* *paramtype a NULL* (esso specifica i tipi di dati assegnati ai simboli dei parametri; non vedremo l’utilizzo di questo parametro nel corso e appunto si lasci sempre a NULL).

Esempio:

![Image on page 113, not described yet](images/3ea447576e75.webp)

Similmente per l’esecuzione:

![Image on page 113, not described yet](images/78f630ec5974.webp)

Vediamo l’esecuzione di un *prepared statement* composto di vari parametri e poi prendendo un altro insieme di parametri, preparando l’operazione precedente ed una specifica query.

![Image on page 113, not described yet](images/3d7013fbbfff.webp)

### Normalizzazione

Descriviamo le *forme normali*, quindi delle proprietà di basi di dati che ne garantiscono la “qualità”, quindi l’assenza di determinati difetti. Quando una relazione non è normalizzata presenta ridondanze e si presta a comportamenti poco desiderabili durante gli aggiornamenti.

Utilizziamo quindi la *normalizzazione*, che ci permette di trasformare schemi non normalizzati in schemi che soddisfano le forme normali. Questa

![Image on page 113, not described yet](images/af9e21273420.webp)

procedura si pone come una *tecnica di* *verifica* della buona progettazione del DB.

Vediamo l’esempio di una relazione con anomalie, perchè:

- lo stipendio di un impiegato è ripetuto in tutte le tuple (ridondanza)
- se lo stipendio di un impiegato varia, è necessario modificarne il valore in diverse n-uple (anomalia di aggiornamento)
- se un impiegato interrompe la partecipazione a tutti i progetti dobbiamo cancellarlo (anomalia di cancellazione)
- un nuovo impiegato senza progetto assegnato non può essere inserito (anomalia di inserimento, perché Progetto è parte della chiave)

Si deve introdurre quindi un vincolo di integrità, cioè la *dipendenza funzionale*, descritta con una serie di proprietà. Ad esempio:

- ogni impiegato ha un solo stipendio (anche se partecipa a più progetti)
- ogni progetto ha un bilancio
- ogni impiegato in ciascun progetto ha una sola funzione (può comunque avere funzioni diverse in progetti diversi)

Formalmente parlando:

![Image on page 114, not described yet](images/85504fa29ebd.webp)

![Image on page 114, not described yet](images/c34055cc08f2.webp)

La notazione utile è:

Esempi:

Impiegato → Stipendio

Progetto → Bilancio

Impiegato\_Progetto → Funzione

Vi sono alcune dipendenze banali, come:

![Image on page 114, not described yet](images/2a584b0bc4a4.webp)

Le anomalie sono legate ad alcune dipendenze funzionali:

- Gli impiegati hanno un unico stipendio (Impiegato → Stipendio)
- I progetti hanno un unico bilancio (Progetto → Bilancio)

![Image on page 114, not described yet](images/0b4a21114595.webp)

Un esempio di dipendenza funzionale “buona” può essere: sapendo che non ci saranno mai impiegati con la stessa funzione in un progetto; viene definita buona in quanto non causa anomalie.

L’esempio migliore di forma normale è la *forma normale di Boyce e Codd (BCNF)*, formalmente:

![Image on page 114, not described yet](images/09ebfc7c6d12.webp)

Significa inoltre che una tabella in BCNF deve avere ciascun campo chiave che preso da solo è effettivamente una chiave e ciascuna di queste, normalmente, va a formare una apposita tabella. La forma normale richiede che i concetti in una relazione siano omogenei (quindi solo proprietà associate direttamente alla chiave; ad esempio nel caso d’uso, ogni informazione è legata alla coppia Impiegato- Progetto, ad esempio allo Stipendio).

Se una relazione non soddisfa la BCNF, normalmente la rimpiazziamo con altre relazioni che la soddisfano, decomponendo sulla base delle dipendenze funzionali per poter separare i concetti.

Rispetto alle successive, la terza rispetta la BNCF, le altre no:

![Image on page 115, not described yet](images/bf3d3fadb4c6.webp)

Similmente Impiegato-Stipendio-Progetto → Bilancio, per questa relazione, non violerebbe la BNCF.

![Image on page 115, not described yet](images/d05d675f248b.webp)

Prendiamo ora “Impiegato → Stipendio”, sapendo che viola, creandomi una tabella apposita, come si vede qui a fianco.

![Image on page 115, not described yet](images/15e6d907d2d4.webp)

Prendiamo poi “Progetto → Bilancio”, creandomi la seconda tabella, togliendo tutti gli attributi della parte di sinistra.

Si struttura poi la terza tabella con “Impiegato\_Progetto → Funzione”:

![Image on page 115, not described yet](images/c51890dadd0d.webp)

Nelle due tabelle formate prima, i campi “Impiegato” e “Progetto” diventano chiave, togliendo successivamente i duplicati.

L’idea intuitiva di normalizzazione è la seguente:

![Image on page 115, not described yet](images/c229e547a659.webp)

Vediamo quindi un esempio concreto con il seguente esercizio:

![Image on page 115, not described yet](images/ae59df65013e.webp)

1) Dipendenze funzionali:

Facoltà – Preside Preside – Facoltà Docente – Dipartimento

![Image on page 116, not described yet](images/9887a8c6968f.webp)

2) Per una stessa facoltà avremmo lo stesso preside, ripetuto ogni volta (ridondanza).

Se il preside cambia, si devono cambiare tutte le tuple (anomalia aggiornamento).

Se tutti i corsi vengono rimossi, si perde l’informazioni di chi fosse il preside (anomalia cancellazione).

3) La soluzione ignora la dipendenza Facoltà – Preside mantenendo come tabelle:

Le tabelle risultanti sarebbero:

Facoltà – Preside

Docente – Dipartimento

Docente – Facoltà – Corso

Graficamente, considerando che il libro (quindi l’immagine sotto) non considera la dipendenza Facoltà – Preside, allora il risultato sarà il seguente.

![Image on page 116, not described yet](images/8b861f0068ed.webp)

A seguito di questa decomposizione, le anomalie vengono risolte correttamente.

Non sempre è facile normalizzare:

Si pensa di attuare una decomposizione basata sulle dipendenze, partendo da Impiegato – Progetto – Sede. L’idea è quindi di crearsi tabelle separate per:

- Impiegato → Sede
- Progetto → Sede

La dipendenza funzionale Impiegato → Sede non è più verificata dopo la decomposizione; dunque, non sarebbe più possibile mantenere i dati.

![Image on page 116, not described yet](images/3c43c71c9944.webp)

Se la decomposizione è fatta bene, a seguito di join devo riottenere le stesse tuple, altrimenti ho perso dati oppure aggiunto informazioni che non servono.

Nel caso qui a sinistra, come si vede, dopo un join dovrei ottenere 5 tuple: e partendo da qui:

in realtà ne ottengo 7:

![Image on page 116, not described yet](images/d9cc98e882a0.webp)

![Image on page 116, not described yet](images/f4e556741266.webp)

ottenendo quindi una *decomposizione con perdita* (perché necessaria ma non sufficiente, quindi gli attributi di join sono chiavi di una delle due relazioni).

Se come detto prima con il join si riottengono gli stessi dati, si ha una *decomposizione senza perdita*:

![Image on page 117, not described yet](images/e6899c55bd49.webp)

In questo caso però si ha perdita, in quanto l’attributo comune Sede non è né chiave in R1 né in R2:

![Image on page 117, not described yet](images/692b02da1f91.webp)

sapendo che poi non ho perdita tramite i join, per esempio Impiegato (relazione di sinistra tra Impiegato e Stipendio) e Progetto (relazione di sinistra tra Impiegato\_Progetto → Funzione).

![Image on page 117, not described yet](images/ff055f2b8f2f.webp)

Tramite il join si ha la relazione di partenza:

![Image on page 117, not described yet](images/cbb1527adb3a.webp)

![Image on page 117, not described yet](images/1da6577adfba.webp)

Si prova quindi a decomporre senza perdita sfruttando solo

Impiegato → Sede, sapendo che ciò non funziona; noi vogliamo dimostrarne il perché.

Creiamo quindi la tabella Impiegato – Sede, ottenendo così la tabella Impiegato – Progetto:

La decomposizione è senza perdita, perché Impiegato è chiave; tuttavia ci sta la dipendenza funzionale tra Progetto e Sede, avendo applicato l’algoritmo a metà.

Questo porta ad un problema di *conservazione delle dipendenze*: immaginiamo infatti di voler aggiungere una tupla in verde in merito all’impiegato Neri, che opera a Milano, al progetto Marte:

![Image on page 118, not described yet](images/a6860b32373b.webp)

Attraverso il join riottengo tutte le tuple della relazione di partenza; tuttavia, non vengono conservate tutte le dipendenze funzionali:

![Image on page 118, not described yet](images/04b2c09c6046.webp)

Una decomposizione conserva la dipendenze se ciascuna delle dipendenze funzionali dello schema originario coinvolge attributi che compaiono tutti insieme in uno degli schemi decomposti.

In questo specifico caso, Progetto → Sede non è conservata.

Nota:

Il prof spesso chiede negli esercizi di normalizzazione se, a seguito di decomposizioni in 3FN/BCNF, ci sia conservazione delle dipendenze. Quella che segue ne è la definizione: *“Una decomposizione conserva le dipendenze se ciascuna delle dipendenze funzionali dello schema* *originario coinvolge attributi che compaiono tutti insieme in uno degli schemi decomposti.”*

Quindi: se nelle relazioni finali a seguito delle decomposizioni (o in 3FN di cui esiste un algoritmo oppure in BCNF, che significa semplicemente che ogni attributo non chiave dipende solo dalla sua chiave/superchiave) ci sono tutti gli attributi delle FD originarie, allora siamo a posto.

*La decomposizione è sempre senza perdita se “gli attributi in comune sono superchiave di almeno una delle* *due relazioni”.*

### Normalizzazione: proseguimento lezione

Partendo dalla tabella sotto, allora:

![Image on page 119, not described yet](images/dfaabb9a2ff5.webp)

Le dipendenze funzionali che violano la BNCF sono:

- Prodotto – PT (non è superchiave Prodotto)
- Prodotto, Componente – Fornitore (similmente anche Prodotto → Componente)

Andiamo ad operare una decomposizione per Prodotto, togliendola dalla relazione:

![Image on page 119, not described yet](images/a5da66bc0038.webp)

Rimane comunque un’ulteriore decomposizione da fare, togliendo Fornitore ed ottenendo il resto:

![Image on page 119, not described yet](images/cd456920d406.webp)

La trasformazione finale consegue:

![Image on page 120, not described yet](images/ecbc4eefb74c.webp)

L’idea è che la *decomposizione sia sempre senza perdita*, in maniera tale da poter sempre ricreare le informazioni originarie, nonché la *conservazione delle dipendenze*, mantenendo gli originari vincoli di integrità. Prendiamo una relazione di questo tipo:

![Image on page 120, not described yet](images/573ed3054d0d.webp)

Andando a decomporre con Dirigente → Sede, rimarrei con:

![Image on page 120, not described yet](images/2d3e43f21d2e.webp)

che coinvolge tutti gli attributi e si perderebbe la dipendenza funzionale; dunque la BNCF non è sempre raggiungibile.

Una possibile riorganizzazione può essere:

![Image on page 120, not described yet](images/9c49109cd893.webp)

tale che la decomposizione sia di porre in una tabella il Dirigente, dipendente dalla coppia Sede – Reparto e Reparto una relazione con la coppia Progetto – Sede. Inserendo ad esempio Rossi – Milano – 2, sarebbe una violazione per il Dirigente, ma non sulla superchiave vista come esterna, dunque la coppia

Sede – Reparto.

In generale, comunque, si intende che la decomposizione senza perdite permetta di avere una serie di dipendenze funzionali per cui, per ogni coppia di relazioni, ci sia almeno una chiave/superchiave di collegamento (possibilmente minimale, quindi chiave); nel caso in cui non ci fosse una chiave per tutte le relazioni e, rispetto alle dipendenze funzionali iniziali, vi sono relazioni per cui non sono tutte rappresentate (quindi, qualche dipendenza funzionale non sta in qualche relazione), allora si ha una decomposizione con perdita.

![Image on page 121, not described yet](images/a11db3e40007.webp)

Introduciamo la *Terza Forma Normale*, definita su una relazione R con chiavi K1, …… KN, definita se:

![Image on page 121, not described yet](images/2d839ba3af33.webp)

In particolare, si definisce che per ogni DF:

- X è superchiave della relazione
- Y è membro di una chiave della relazione Quando non viene rispettata si attuano delle decomposizione secondo algoritmi seguenti.

Essa risulta essere sempre raggiungibile, tuttavia risulta essere *meno restrittiva della BNCF*.

Alcune dipendenze vengono escluse e di fatto ammette alcune anomalie.

Ad esempio, Progetto Sede → Dirigente non è in BNCF, tuttavia essendo Progetto Sede superchiave ed essendo contenuto in Dirigente Sede, allora è ammesso dalla stessa.

Si ha quindi:

- ridondanza tra Dirigente e Sede
- possibilità di un Dirigente di “apparire” in più sedi

Per poter fare una *decomposizione in Terza Forma Normale*:

- si crea una relazione per ogni gruppo di attributi coinvolti in una dipendenza funzionale
- si verifica che alla fine una relazione contenga una chiave della relazione originaria

Se la relazione non è normalizzata, si decompone nella Terza Forma Normale, in maniera tale che sia anche in BNCF. *Se è in BNCF, allora è in 3NF; il viceversa non è verificato.*

Data dunque una relazione R ed un insieme di dipendenze funzionali definite su R, si vuole generare una decomposizione che sia:

- senza perdita
- conservi le dipendenze
- contenga solo relazioni normalizzate (possibilmente in BCNF, ma sicuramente in 3NF)

Un insieme F di FD (dip. funz) implica un’altra FD f se ogni relazione che soddisfa tutte le FD in F soddisfa anche f (transitività):

![Image on page 121, not described yet](images/f34d88ed1572.webp)

Dati uno schema di Relazione R(U), un insieme F di Dip. Funz. definite su U ed un insieme di attributi X ⊆ U, si definisce il concetto di *chiusura*:

![Image on page 122, not described yet](images/70898b8b0d00.webp)

Esempio:

X1 X2 X

X1 → Y (se a X1 aggiungo altri attributi, farà parte lo stesso della relazione verso Y)

X1X2 → y

Generalmente, comunque la chiusura comprende:

- tutti gli attributi di sinistra e quelli raggiunti a destra transitivamente

ES: A+ = {A, B, C, D} su A → B, B → C, B → D

- se l’attributo a sinistra è composto da vari attributi, la chiusura comprende anche le chiusure dei sottoattributi.

ES: AB+ = {A, B, C, D, E} su AB → C, B → C , B → D, D → E

Dunque, se XF+ = U, allora X → U. Non avendo due tuple con lo stesso valore, allora X necessariamente potrà essere chiave. In questo modo, si dice che X è candidata ad essere chiave.

Vogliamo quindi trovare tutti gli attributi che hanno lo stesso valore se quest’ultimo ammette la chiusura transitiva, calcolando la chiusura XF+. Definita la relazione con queste DF:

![Image on page 122, not described yet](images/f592c77de32c.webp)

Semplicemente prendendo ad esempio:

![Image on page 122, not described yet](images/b37409e838ff.webp)

andando ad aggiungere altri attributi, la chiusura comunque rimane, come definito dai successivi esempi, coinvolgendo comunque tutti gli attributi (Impiegato, Progetto è considerata dunque una buona chiave):

![Image on page 122, not described yet](images/23e6b9124f03.webp)

```
Prendiamo l’esempio di R (A,B,C,D) con le dipendenze F = {A → B, B → D}
```

Nella chiusura transitiva avremo AF+ = {A,B,D} sarà quindi anche vero A → D

La chiusura transitiva si considera a partire da A; se mettessi AC, non sarebbe valida nel caso di AF+.

```
Sarebbe invece contenuta in ACF+={A,C,B,D}
```

L’algoritmo si struttura in questo modo:

![Image on page 123, not described yet](images/9e6273b76627.webp)

Similmente due insiemi F1 ed F2 sono equivalenti se F1 implica ciascuna dipendenza in F2 e viceversa. Ad esempio: {A → B; AB → C; A → C} e {A → B; AB → C} sono equivalenti

Se due insiemi sono equivalenti, ognuno è *copertura* dell’altro; quando si ha l’equivalenza, conviene sceglierne uno più semplice (per esempio nel caso visto, preferirò il secondo insieme, avendo meno FD e dato che agiscono sullo stesso insieme di dati; altro esempio ABC → C ed AB → C, preferirò la seconda). Un insieme di dipendenze F viene definito:

![Image on page 123, not described yet](images/f7d3858b833e.webp)

Se ridondante, si toglie perché i vincoli rimangono gli stessi rispetto alle tuple ammissibili nella relazione.

Partendo da un insieme di dipendenze funzionali, tolgo tutte quelle che sono ridondanti, riducendo all’osso.

![Image on page 123, not described yet](images/8460cd33acd3.webp)

All’inizio si vuole avere una serie di FD dove a destra si abbiano solo attributi singoli, a sinistra possono anche non esserlo. Ad esempio, MS → CD è equivalente ad MS → C ed MS → D.

![Image on page 123, not described yet](images/aef4fb8722f4.webp)

Dobbiamo togliere le dipendenze ridondanti. Vediamo quindi che:

- si può togliere M → R, perché si ha dipendenza transitiva con M → G e G → R
- si può togliere M → S, perché si ha M → D e D → S
- si può togliere MPD → M, avendo M da entrambi i lati

![Image on page 123, not described yet](images/bd08695ae5fd.webp)

![Image on page 123, not described yet](images/2842fcc47bfc.webp)

Da quello che capisco qui, va a togliere attributi che non aggiungono informazioni alla relazione.

Per esempio, viene tolto S da MS → C. Dato che S appare da altre parti, va tenuta come informazione e 123 teniamo S → D, togliendo M. Esistendo già una forma S → D ne togliamo una delle due.

Similmente, ho MPD → A. M → A, essendo M in varie relazioni è sensato da mantenere. D → A, sempre data la presenza di D in tutte le relazioni si mantiene. Chi rimane fuori sarà P → A, dato che P non serve a nessuno.

Esempi utili:

![Image on page 125, not described yet](images/cd89cc50d669.webp)

Quindi così

1) viene calcolata una *copertura ridotta (o minima*) G di F:

![Image on page 125, not described yet](images/e6383b6e7c67.webp)

Calcoliamo nell’ordine le chiusure (tutte le relazioni che riguardano anche il valore X):

```
-  la chiusura di MP:  PMF+ = {M, D, G, C, R, S, P, A}
-  la chiusura di M  MF+ = {M, D, G, C, R, S}
-  la chiusura di G:  GF+ = {G, R}
-  la chiusura di D:  DF+ = {D , S}
```

2) Si riuniscono tutte le dipendenze sulla base delle chiusura, quindi M con tutte le relazioni che lo riguardano direttamente, similmente G, D ed MP

![Image on page 125, not described yet](images/c38efbeea92b.webp)

3) Per ogni sottoinsieme viene costruita una relazione:

![Image on page 125, not described yet](images/d4581c333e40.webp)

4) Se esistono due relazioni S(X) e T(Y) con X ⊆ Y, S viene eliminata:

Nel caso nostro, se non ci fosse una relazione che contiene M,P non devo aggiungere nulla (come nel nostro caso); ciò viene fatto per garantire che M rimanga chiave e come tale ne venga preservato il vincolo di chiave. Si sarebbe quindi dovuta creare una relazione R5(M,P).

Al di là di discorsi del prof, banalmente, se ho (A,B) ed (A,B,C) andrei ad eliminare (A,B) sulla base di questa operazione. Nota di contorno, sarebbe “Non accade” e non “Non accede”

![Image on page 125, not described yet](images/04e2e4742159.webp)

5) Se, per qualche *i*. esiste una chiave K per la quale non esiste una relazione che contiene tutti gli attributi di K, viene aggiunta una relazione T(KI). Per esempio, P, che non fa parte di nulla. Se non ci fosse stato in R4 avrei dovuto aggiungerlo in una nuova.

![Image on page 125, not described yet](images/8422496f4fe1.webp)

Dunque, le chiavi sarebbero come:

R1 (M, D, C, G)

R2 (G, R)

R3 (D, S)

R4 (M, P, A)

Due esempi davvero utili passo per passo (calcolo copertura ridotta e forme normali):

![Image on page 126, not described yet](images/02c8e0d03e76.webp)

1) Tutti gli attributi sono già unitari a sinistra, secondo l’algoritmo della copertura ridotta.

Ora cerchiamo di eliminare le dipendenze ridondanti.

Andando con ordine:

- In ABD → E, l’attributo A è ridondante sse E appartiene alla chiusura BD.

B → F e dunque, come visto sopra BD → F.

Dunque, essendo BD+ = {BDF}, allora A non è presente e non è ridondante

- In ABD → E, l’attributo B è ridondante sse E appartiene alla chiusura AD.

AD → E quindi non è ridondante

- In ABD → E, l’attributo D è ridondante sse E appartiene a AB+.

AB+ = {ABFGH} avendo AB → G, B → F e G → H e dunque D non è ridondante

Su questa linea:

![Image on page 126, not described yet](images/932e87d18208.webp)

Otteniamo quindi un insieme di dipendenze con relative chiusure. Eliminiamo quelle ridondanti ottenuto dal passo precedente. A questo punto:

```
Per ogni dipendenza X → Y è sufficiente verificare se y appartiene alla chiusura di X rispetto ad F \ {X → Y}
```

![Image on page 126, not described yet](images/157eee10d8f2.webp)

Dunque, la copertura minimale richiesta è proprio:

![Image on page 126, not described yet](images/e47817d31e69.webp)

2) Giustamente, le chiavi candidate sono tutti gli attributi a sinistra che non compaiono a destra (ABCD, G invece appare).

Si ha inoltre che ABCD+ = ABCDEFGHIJ

Includendo tutto per vincolo di minimalità, ABCD è superchiave.

![Image on page 127, not described yet](images/42aed26ad81e.webp)

![Image on page 127, not described yet](images/868ed5952e5e.webp)

![Image on page 127, not described yet](images/0c98af71f69d.webp)

![Image on page 127, not described yet](images/8dfd1a4ab8e0.webp)

![Image on page 128, not described yet](images/5052625d1fe4.webp)

1) F non compare nella parte destra di alcuna DF, dunque appartiene ad ogni chiave candidata. Dunque, A, C, AF e

AF+ = AFBDEC = R

CF+ = CFADEC = R

F+ = F e includendo tutto sia AF che CF sono le uniche chiavi candidate.

2) L’unica relazione che non rispetta la 3NF è A → B con A che fa parte di superchiave ma B non è membro di chiave. Calcolando una copertura minimale (facciamo in modo di avere a sinistra un solo attributo):

![Image on page 128, not described yet](images/a706604b2645.webp)

![Image on page 128, not described yet](images/6e0e83ad4969.webp)

![Image on page 128, not described yet](images/b834a918bb33.webp)

![Image on page 128, not described yet](images/b31943857caa.webp)

### Esercitazione 5: Normalizzazione

Si inseriscono i cenni fondamentali:

*Terza Forma Normale*

![Image on page 129, not described yet](images/caf713a0f9dc.webp)

*Copertura ridotta*

![Image on page 129, not described yet](images/4504d5aaf40c.webp)

![Image on page 129, not described yet](images/72c3eff6811c.webp)

Attenzione. Di seguito alcune osservazioni utili sull’algoritmo e sulla sua esecuzione.

Questo nasce dall’aver fatto tanti esercizi e aver capito cosa, effettivamente, vada fatto.

1) Il primo punto significa scomporre a destra (quindi, dipendenze funzionali che a sinistra possono avere più di un attributo e a destra basta averne uno: easy).

2) Il secondo punto indica che possiamo eliminare attributi dal primo membro e significa che:

a. Raggiungiamo già un attributo del primo membro in qualche modo sempre attraverso uno degli attributi del primo membro (ad esempio: AD → C avrà D ridondante se ho già A → D) b. Alternativamente, si vede se l’attributo a secondo membro (a destra della freccia) della dipendenza funzionale sia contenuto nella chiusura di un attributo a sinistra (primo membro) meno l’attributo che si pensa essere ridondante.

Primo esempio:

AD → C A → C

Allora (questa volta ragioniamo con A)

```
D è ridondante se C fosse già contenuto nella chiusura di A  A+ = {D, C} AD+ = {A, D, C}
```

Allora, eliminiamo D; in questo caso avremmo una doppia dipendenza A → C e ne togliamo una.

Secondo esempio:

AD → C D → C

Allora (questa volta ragioniamo con D)

```
A è ridondante se C fosse contenuto già nella chiusura di D   D+ = {D, C} AD+ = {A, D, C}
```

Allora, eliminiamo A; in questo caso avremmo una doppia dipendenza D → C e ne togliamo una.

3) Infine, consideriamo che eliminare le dipendenze ridondanti significhi vedere quelle che si raggiungono o sono raggiunte transitivamente e si elimina quella doppia (teniamo “il giro più lungo 129 e non “il più corto”).

Se avessi ad esempio:

A → D D → C A → C

Toglierò A → C, in quanto posso già raggiungerlo tramite A → D, D → C (giro più lungo, per come la vedo e spiego io) e togliamo appunto A → C (giro più corto).

*Esercizio 1*

Data la relazione R(A,B,C,D) con dipendenze funzionali {C→D, C→A, B→C}.

1) Mostrare tutte le chiavi di R e motivare perché ognuna è chiave

2) Dire quali dipendenze violano la BNCF spiegandone la ragione

3) Decomporre in BNCF

1) Partiamo dalle chiusure:

```
C+ = {C, D, A}
B+ = {B, C}
```

Per proprietà transitiva sappiamo che vale anche B+ = {B, C, D, A} e similmente B → C → A. Siamo quindi certi che la ch. transitiva di B contenga tutti gli attributi.

2) X → Y è BNCF se X è superchiave

C → D e C → A violano ma B → C no perché B è superchiave

3) Dunque, si formeranno:

R(A,B,C,D) / \\

R1 (C,D) R2(A,B,C) (tolgo la parte sinistra)

R4(C,A,D) / \\

R2(C,A) R3(B,C)

Dato che C è chiave, la decomposizione riporta tutti gli attributi a seguito di join.

Si otterranno quindi come relazioni:

R1(C, D) R2(C, A) R3(B, C)

*Esercizio 2*

Considerare uno schema di relazione R(E,N,L,C,S,D,M,P,A) con le seguenti dipendenze funzionali:

E → NS

NL → EMD

EN → LCD

C → S

D → M

M → D

EPD → A

NLCP → A

Calcolare una **copertura ridotta** della relazione data e decomporre la relazione in **terza forma normale**. Passi della copertura:

1) Sostituzione dell’insieme dato con quello equivalente che ha tutti i secondi membri costituiti da singoli attributi

E → NS

NL → EMD

EN → LCD

C → S

Risultato:

E → S

E → N

NL → E

NL → M

D → M

NL → D

M → D

EN → L

EPD → A

EN → C

NLCP → A

EN → D

C → S

D → M

M → D

EPD → A

NLCP → A

2) Per ogni dipendenza verifica dell’esistenza di attributi eliminabili dal primo membro (si consiglia di guardare direttamente a destra delle frecce, verificando di controllare subito gli attributi raggiunti per dipendenza transitiva e/o due volte da parte di relazioni)

Le prime cinque dipendenze sono a posto, in quanto sono tutte univoche.

- EN → L presenta una ridondanza; si ha infatti E → N ma EN → L e dunque E può andare direttamente ad L

Quindi EN → L diventa E → L

- EN → C similmente presenta la stessa ridondanza, avendo EN → C ed E → N, dunque E può andare direttamente a C

Quindi EN → C diventa E → C

- EN → D similmente presenta la stessa ridondanza, avendo EN → D ed E → D, dunque E può andare direttamente a D. Quindi EN → D diventa E → D

Similmente sono a posto anche C → S, D → M, M → D (queste ultime due, anche se si richiamano tra loro, non costituiscono ridondanza).

Però abbiamo:

- EPD → A che presenta E → D (ex EN → D); P non compare da nessuna parte e va solo in A, dunque ci interessa mantenerlo. In particolare, EN → D ma anche EPD → A, dunque raggiungeremmo D due volte. Ecco quindi che l’eliminazione si ha su D, portando ad avere EP → A
- NLCP → A, avendo NL → E ed E → C, dunque andiamo a togliere C in quanto già raggiunto da NL. Dunque, NLCP → A diventa NLP → A.

Risultato finale:

![Image on page 132, not described yet](images/a401cd0ca91d.webp)

3) Eliminazione delle dipendenze ridondanti

Partendo dallo schema sopra:

Risultato:

- E → S risulta essere ridondante in quanto E → C e C → S

![Image on page 132, not described yet](images/15722c60b9c3.webp)

- E → N non è ridondante
- NL → E non è ridondante
- NL → M è ridondante perché NL → D e D → M, oltre che M → D
- E → L non è ridondante
- E → C non è ridondante
- E → D non è ridondante
- C → S non è ridondante
- D → M non è ridondante
- M → D non è ridondante
- EP → A è ridondante perché NL → E ed NLP → A
- NLP → A non è ridondante quindi

Abbiamo la copertura ridotta; tuttavia ora occorre individuare le chiavi partendo dalla copertura ridotta. Si vanno quindi ad eseguire le chiusure di tutti i membri:

```
E+ = {E,N,L,C,D,M,S}
NL+ = {E,N,L,D,C,S,M}
C+ = {C,S}
D+ = {D,M}
NLP+ = {A,E,P,N,L,E,C,D,M,S}
```

Per capire chi è chiave dobbiamo capire l’insieme con più attributi; questo chiaramente è NLP.

Esso viene scelto in quanto contiene anche {A,P}, evidentemente non presenti in E ed NL (peraltro sono la stessa chiusura).

Tuttavia, se decido di includere P nell’insieme di E, automaticamente avrò anche A; quindi anche EP sarebbe chiave.

Chiavi:

```
NLP+ = {N,L,P,A,E,D,C,S,M}
EP+ = {E,N,L,D,C,S,M,P,A}
```

Ora dobbiamo, partendo dalle chiavi NLP - EP, applicare lo *schema della terza forma normale*:

![Image on page 133, not described yet](images/3a0712ccc2d7.webp)

Prendiamo il passo 2:

G è partizionato in sottoinsiemi tali che due DF X→ A e Y → B sono insieme se XG+ = YG+

Come si diceva prima, in questo caso si parla di E ed NL con le chiusure coincidenti, con il resto che rimane uguale:

![Image on page 133, not described yet](images/577868312e0f.webp)

![Image on page 133, not described yet](images/a90a10531a17.webp)

Prendiamo il passo 3:

Viene costruita una relazione per ogni sottoinsieme

R1 (E,N,L,C,D)

R2 (C,S)

R3 (D,M)

R4 (N,L,P,A)

![Image on page 133, not described yet](images/77321d45d0eb.webp)

Prendiamo il passo 4:

Se esistono due relazioni S(X) e T(Y) con X ⊆ Y, S viene eliminata

Non succede nulla, resta tutto invariato, come si vede a fianco.

Andiamo al passo 5:

Se, per qualche i, non esiste una relazione S(X) con Ki ⊆ X, viene aggiunta una relazione T(Ki)

Siccome tra tutte le relazioni, non ne esiste una che comprenda EP (chiave), allora si aggiunge proprio R5(E,P).

Dunque tra tutte le relazioni, si struttura:

R1 (E, N,L, C,D) con E chiave ed NL chiave esterna

R2 (C, S)

R3 (D, M) con D chiave ed M chiave esterna

R4 (N,L,P, A) con NLP chiave

R5 (E,P) con EP chiave

*Esercizio 3*

Dato lo schema R(A, B, C, D, E, F) con dipendenze:

CE → A, C → D, A → B, D → BE, B → F, AD → CF

1) Trovare la copertura ridotta G

2) Trovare tutte le chiavi

3) Dire se ci sono e quali dipendenze violano la 3NF

4) Normalizzare lo schema in 3NF

5) Lo schema normalizzato al punto 4 è anche in BCNF?

1) La copertura ridotta è data da:

![Image on page 134, not described yet](images/7f5502b18f13.webp)

2) In merito alle chiavi, si vedono le chiusure

```
C+ = {A, B, C, D, E, F}
AD+ = {A, B, C, D, E, F}
```

Dunque, queste sono AD e C

3) Per essere in 3NF si ha che per ogni FD X → Y si abbia che:

- X contiene chiave K di r
- ogni attributo di Y è contenuto in almeno una chiave di r

Dunque, per ogni dipendenza:

- C → A non viola la dipendenza perché C è chiave
- C → D non viola la dipendenza perché C è chiave
- A → B viola perché A non è super chiave e B non è presente nella chiave
- D → B viola perché D non è super chiave e B non è presente nella chiave
- D → E viola perché D non è super chiave ed E non è presente nella chiave
- B → F viola perché B non è super chiave ed F non è presente nella chiave
- AD → C non viola perché AD è chiave

Si conclude che lo schema non sia in 3FN

4) Per normalizzare lo schema partiamo dalle chiusure:

```
C+ = {A, B, C, D, E, F}
A+ = {A, B, F}
D+ = {D, B, E, F}
B+ = {B, F}
AD+ = {A, B, C, D, E, F}
```

Come si discuteva prima, le chiusure di C e AD coincidono e fanno parte della stessa partizione. Ciò comporta la creazione delle successive relazioni:

```
R1 = {A, C, D}
```

con chiavi C, AD

```
R2 = {A, B}
```

con chiave A

```
R3 = {B, E, D}
```

con chiave D

```
R4 = {B, F}
```

con chiave B

5) Dato che tutte le dipendenze sono parte di chiave, non violano la BNCF.

Nel dettaglio:

![Image on page 135, not described yet](images/db22268bf914.webp)

Concludiamo dunque con:

![Image on page 135, not described yet](images/98fc274bd04d.webp)

2) Come si vede la chiave dalle chiusure:

```
A+ = {A,B,C,D,E,F}
EF+ = {B,D}
```

A è chiave di sicuro e l’esercizio ci dà G come se fosse tale 3)

![Image on page 136, not described yet](images/f8511989db74.webp)

4) Abbiamo già la copertura ridotta e si ha un partizionamento di questo tipo:

```
{A→B, A→E, A→F}, {EF→B, EF→D}, {B→C}
```

Si costruiscono le relazioni per ogni sottoinsieme

R1 (A,B,E,F)

R2 (E,F,B,D)

R3 (B, C)

Se esistono due relazioni S(X) e T(Y) con X ⊆ Y, S viene eliminata.

Ciò non accade e rimane tutto uguale

Se, per qualche i, non esiste una relazione S(X) con Ki ⊆ X, viene aggiunta una relazione T(Ki)

Nessuna relazione contiene G e viene aggiunta una relazione:

![Image on page 136, not described yet](images/5680a73f8072.webp)

### Progettazione e normalizzazione/Gestione delle transazioni

La teoria della normalizzazione può essere usata per verificare lo schema relazionale finale verificando la qualità dello schema concettuale. Ad esempio su:

![Image on page 137, not described yet](images/08a9480b9795.webp)

![Image on page 137, not described yet](images/c60062375f2b.webp)

L’entità viola la forma normale a causa della dipendenza:

*PartitaIVA* → *NomeFornitore Indirizzo*

E decomponiamo sulla base di questa:

Lo Studente sarà chiave primaria nella trasformazione dello schema concettuale che passa a logico; cominciamo ad eseguire la ristrutturazione:

![Image on page 137, not described yet](images/6b946b75fef7.webp)

La dipendenza che viola la 3NF è *Professore* → *Dipartimento* e decomponiamo da qui:

![Image on page 138, not described yet](images/22e5faa3bffe.webp)

Similmente Tesi è in BNCF sulla base delle dipendenze:

![Image on page 138, not described yet](images/b8889ab88f49.webp)

Le proprietà sono indipendenti e ciò suggerisce una decomposizione ulteriore:

![Image on page 138, not described yet](images/90ab21ed00a2.webp)

L’idea è che la forma normale di Boyce-Codd permetta di fare *reverse engineering* allo schema logico e successivamente relazionale di una certa base di dati, nel concreto utile per ristrutturazione.

Si parla ora delle *transazioni*, parte di programma caratterizzata da:

- inizio di transazione (*begin-transaction*)
- corpo di transizione (serie di insert/delete/update in SQL)
- fine di transazione (*end-transaction*) che porta a:

*1. commit work:* terminazione corretta e che rende i cambiamenti definitivi

*2. rollback work/abort*: abortire la transazione

Un sistema transazione *OLTP* è dunque in grado di definire ed eseguire transazioni per un certo numero di applicazioni concorrenti. Un esempio di transazione:

![Image on page 139, not described yet](images/5d8d77a98e57.webp)

Normalmente il sistema di gestione delle transazioni, se ci fosse un’interruzione od un blackout, previene la scorretta esecuzione ed applicazione delle singole operazioni.

![Image on page 139, not described yet](images/309213c86b9d.webp)

Potremmo decidere di eseguire un *update* del conto corrente, togliendoli da un certo conto corrente e verifichiamo che il saldo non sia negativo; nel qual caso viene eseguito il commit, altrimenti viene fatto il rollback.

![Image on page 139, not described yet](images/dd96f7fe42db.webp)

La struttura grafica segue una serie di azioni eseguite in ordine cronologico (esempio su 2 programmi applicativi):

Naturalmente, se non viene eseguito il *commit*, le transazioni non vedono (e non devono vedere) i cambiamenti fatti. Ciò segue il principio *ACID:*

*1) Atomicity/Atomicità*: La transazione o è fatta interamente o per nulla. La base di dati non può essere in uno stato intermedio. Un guasto o un errore:

- prima del commit, deve causare l’UNDO delle operazioni svolte
- dopo il commit non deve avere conseguenze e, se necessario, le operazioni svolte vanno ripetute con REDO.

![Image on page 140, not described yet](images/0215c9aaa4ac.webp)

2) *Consistency/Consistenza:* La transazione rispetta i vincoli del DB (chiave, check, valori, ecc.). I vincoli vanno verificati alla fine della transazione, dato che la violazione si ha nel mentre. Se i vincoli sono violati nello stato finale, l’unica operazione fattibile è la rollback.

3) *Isolamento/Isolation*: La transazione non

![Image on page 140, not described yet](images/999ab917d343.webp)

risente degli effetti delle altre transazioni concorrenti (l’esecuzione concorrente deve produrre un risultato paragonabile ad una esecuzione sequenziale). Di conseguenza, una transazione non espone i suoi stati intermedi:

4) *Durabilità/Durability*, in ogni caso gli effetti di un commit di una transazione non vanno perduti e anche in presenza di guasti di sistema (dispositivo, termini hardware, che si rompe) o di sistema (applicazione, termini software, che va in crash)

![Image on page 140, not described yet](images/0e798ec68efc.webp)

A livello architetturale in maniera sintetica:

L’affidabilità assicura atomicità e durabilità e gestisce l’esecuzione dei comandi transazionali (start, commit, rollback), usando un log per archiviare permanentemente delle operazioni svolte. Esso è memorizzato in una memoria stabile che non può danneggiarsi (es. anche sistemi di consistenza, tipo RAID/nastri, ecc.) o anche sistemi distribuiti. Il *log* è descritto come file sequenziale gestito dal controllore dell’affidabilità che riporta tutte le operazioni in ordine. Il record nel log ha questa struttura:

![Image on page 141, not described yet](images/94de69d2e230.webp)

Nel log si hanno due regole:

- *write-ahead-log*, scrivendo il log prima del database
- *commit-precedenza*, scrivendo il log prima del commit e consente di rifare le azioni

La scrittura segue questa logica (magari di tanto in tanto, appena per il DB è fattibile):

![Image on page 141, not described yet](images/d6c022d39fea.webp)

In generale quindi:

- Modalità Immediata, il DB contiene i valori AS (cioè i nuovi valori aggiornati) provenienti da transazioni uncommitted. Richiede Undo delle operazioni di transazioni uncommited al momento del guasto.
- Modalità Differita, il DB non contiene valori AS provenienti da transazioni uncommited. In caso di abort, avendo già eseguito il commit, non occorre fare nulla.
- Modalità Mista, in cui la scrittura può

![Image on page 141, not described yet](images/90e914338fb3.webp)

avvenire in modalità sia immediata che differita e consente l’ottimizzazione delle operazioni di Flush.

La struttura del log è composta dalla seguente struttura, utilizzando anche dei *checkpoint*, descrivendo le transazioni attive (*begin*), senza aver fatto il *commit*.

Il sistema, in fase di *checkpoint*, “fa il punto” delle transazioni attive e registra quelle presenti fino a quel momento. Normalmente si sospende l’accettazione di richieste di ogni tipo, si trasferiscono in memoria di massa (tramite *force*) tutte le pagine sporche relative a transazioni in commit, registrando sul log (sempre tramite *force*) in modo sincrono quelle ancora in corso, riprendendo in ultimo l’accettazione delle operazioni. L’obiettivo è quindi la classificazione in:

- completate (in memoria stabile tutti i dati)
- in commit ma non per forza completate (può servire *REDO*)
- senza commit (vanno annullate, *UNDO*)

La ripresa a caldo quindi:

- trova l’ultimo checkpoint ripercorrendo il log a ritroso
- costruisce gli insiemi *UNDO/REDO*
- ripercorre il log all’indietro fino alla più vecchia fra le transazioni *UNDO/REDO*, disfacendo tutte le azioni delle transazioni in *UNDO*
- ripercorre il log in avanti, rifacendo tutte le azioni delle transazioni in *REDO*

Un esempio pratico:

![Image on page 142, not described yet](images/fdd216cbc58f.webp)

*Glossario* *iniziali:*

I = Insert

D = Delete

B = Begin

C = Commit

U = Update

A = Abort

CK = Check

1) Si cerca l’ultimo

![Image on page 142, not described yet](images/ab32d36dd4b1.webp)

checkpoint, partendo da sotto e arrivando a:

2) Si costruiscono gli insiemi UNDO e REDO (nota: questi due insiemi si costruiscono partendo dal basso e arrivando al primo CK/CHECK. Le operazioni vanno comunque rifatte per UNDO e REDO su tutto il file, ma si considerano *solo* le operazioni che coinvolgono questi due insiemi. Quindi, se devo costruire UNDO/REDO non mi serve scorrere tutto il file di log, ma solo arrivare all’ultimo checkpoint, partendo appunto dal basso)

All’interno di UNDO andremo ad inserire:

- inizialmente T2 e T3, dato che su di esse pone controllo il check
- si ha il commit di T4 in C(T4) e la transazione viene posta in REDO
- qualsiasi altra operazione (D/A/I/U) prevede che la transazione rimanga in UNDO; è il caso di T5 che inizia (B/BEGIN), di T3 che aggiorna l’oggetto O3 in B5, di T5 che aggiorna l’oggetto O4 in B6, la cancellazione dell’oggetto O5 in B7 e l’abort di A3 (che fanno in modo T2,T3,T5 rimangano in UNDO - si ha il commit di T5 e alla fine si rimane con:

C(T5) → UNDO = {T2,T3}. REDO = {T4, T5}

![Image on page 143, not described yet](images/fb3067730a65.webp)

3) Dato l’insieme degli UNDO, si ripercorre dalla fine all’inizio tutto il log, rifacendo le operazioni che riguardano T2 e T3. Quindi:

- si ha un INSERT di T2 su O6; questo dovrà essere cancellato (quindi quando si ha un INSERT si ha la cancellazione, per permettere di rifarla → D(O6)
- si ha il DELETE di O5 in B7 e dunque → O5 = B7 (che era lo stato precedente, ma è la convenzione che si adotta)
- si ha un UPDATE DI T3 su

![Image on page 143, not described yet](images/60a9cebec881.webp)

O3 e → O3=B5

- prima del CHECK si ha un

UPDATE di T3 su O2 e →

O2=B3

- finalmente, si ha un

UPDATE di T2 su O1 in B1 →

O1=B1

4) Per la fase di REDO, si fa la stessa cosa al contrario, dunque partendo dall’inizio e arrivando alla fine.

Sull’insieme si ha da considerare T4 e T5

Si nota che le operazioni che li riguardano sono:

- U(T4,O3,B4,A4) e quindi porta a dire O3 = B4
- U(T5,O4,B6,A6) e quindi porta a dire O4 = A6

![Image on page 144, not described yet](images/a8bb3c964591.webp)

Sempre seguendo l’ordine, tiene traccia di quali operazioni rifare.

Se il DB è scritto in Modalità Immediata (immediatamente dopo il log), il REDO non è necessario.

Invece se il DB è scritto in Modalità Differita (solo dopo un commit), l’UNDO non è necessario.

È possibile venga fatto l’UNDO oppure il REDO di operazioni con effetto nullo nel database, come se fosse fatto una sola volta (ad esempio: undo(undo(A)) = undo(A) redo(redo(A)) = redo(A)

In merito ai *guasti* abbiamo:

```
-  guasti di sistema (soft), intendendo errori di programma, crash di sistema, caduta di tensione;
```

si opera la ripresa a caldo (*warm restart*), ripetendo le transazioni

- *guasti di dispositivo (hard)*, intendendo guasti su dispositivi di memoria secondaria; tuttavia si ha ridondanza su varie memorie stabili del log, non perdendo la memoria stabile

La struttura dei guasti, oltre al checkpoint, periodicamente esegue dei *dump* (copie del database, ad esempio su nastro) di tutto il contenuto del DB. Grazie a questo evito di dover ogni volta ricominciare.

![Image on page 145, not described yet](images/04fc087d389e.webp)

La ripresa a freddo:

1) ripristina i dati partendo dal backup

2) esegue le operazioni registrare sul log fino all’istante del guasto

3) esegue una ripresa a caldo

![Image on page 145, not described yet](images/2c7d1ae1356a.webp)

Il dump esegue una copia completa della base di dati e viene fatta mentre il sistema non è operativo. Dunque, i dati sono salvati in memoria stabile ed un record di dump indica il momento in cui il log è stato effettuato.

![Image on page 145, not described yet](images/1f4307e6019d.webp)

Il modello seguito è il “fail-stop”:

- si va in “stop” quando c’è un problema e il DBMS viene fatto ripartire (boot)
- se si ha una failure durante “boot”, si va di nuovo in “stop”
- se il “boot” è completo, si fa una *warm/cold restart*

Il problema di Atomicità e Persistenza è garantito da Commit/Abort e Warm/Cold Restart.

Normalmente si agisce in maniera concorrente (es. tramite semafori). Questa pratica è fondamentale in maniera tale da avere decine/centinaia di transizioni al secondo in parallelo.

Il modello delle transazioni è costituito da un insieme di input-output su oggetti astratti x, y, z:

![Image on page 145, not described yet](images/689396d435b3.webp)

Problema: Anomalie dettate dall’esecuzione concorrente

Classico esempio di transazioni identiche partendo da x= 2.

![Image on page 146, not described yet](images/dc68c120540e.webp)

![Image on page 146, not described yet](images/57236b3226a3.webp)

L’esecuzione seriale produce x= 4.

L’esecuzione concorrente (a destra) produce x = 3.

Dunque, le operazioni generalmente portano ad una perdita di aggiornamento, portando alcune operazioni ad essere eseguite dopo.

T1 va a modificare x solo quando va a fare W1(X).

Questo perché quando T1 fa X = X + 1 è solo un dato calcolato da T1, ma non è stato effettivamente ancora scritto. Per questo motivo quando R2(X) va a leggere X, trova ancora il valore iniziale, cioè 2, poi anche T2 fa il suo calcolo con la X appena letta. L'esecuzione continua con W1(X) che va a sovrascrivere X con 3, facendo poi il commit e successivamente anche T2 conclude, ma va a scrivere sempre 3 perché era il valore di X che aveva calcolato.

Vediamo due casi di *letture inconsistenti*:

![Image on page 146, not described yet](images/4f522da66300.webp)

Si parte da x = 2; la transazione legge x = 3 e dall’altra parte leggo lo stesso dato. In quel momento viene eseguito un *abort* durante la transazione e si ha una *lettura sporca*.

Dunque: t2 ha letto uno stato intermedio (“sporco”) e si ha necessità dello stesso *scheduling*. Le transizioni *devono* essere correttamente *serializzate*.

Successivamente:

![Image on page 146, not described yet](images/753952218809.webp)

Si parte sempre da x = 2; la seconda lettura porta ad avere x = 3. Se t1 non cambia valore, non può leggere la stessa tupla con due valori diversi.

Dunque: la transazione deve avvenire nella sequenza giusta.

Infatti, t1 legge due volte e legge ben due valori diversi

Vediamo invece un esempio di *aggiornamento fantasma*:

![Image on page 146, not described yet](images/bda061714552.webp)

L’inserimento fantasma è una versione particolare delle altre anomalie; il valore restituito da una transazione è influenzato dalle altre e ciò non deve accadere.

![Image on page 147, not described yet](images/2625bbe6aa1f.webp)

Riassumendo:

![Image on page 147, not described yet](images/68b68744e2ad.webp)

Le transazioni possono essere definite come *read-only*; il livello di isolamento può essere scelto per ogni transazione: *read uncommitted, read committed, repeatable read, serializable*.

In sintassi SQL: *BEGIN TRANSACTION ISOLATION LEVEL \[valore\];*

![Image on page 147, not described yet](images/b1b59e7b6f53.webp)

Non sempre la gestione è serializable, dato che definire un livello che dà più garanzie richiede più risorse e blocca le transazioni; occorre dunque definire il livello che serve in funzione delle operazioni della transazione.

### Transazioni: view/conflict serializzabili/grafo dei conflitti

Si individua lo *schedule* come sequenza di operazioni di I/O di transazioni concorrenti. Ad esempio:

![Image on page 148, not described yet](images/887a80a2b018.webp)

che va intesa come (lettura della transizione 1 su X, lettura della transizione 2 su z, scrittura della tr. 1 su x, scrittura della tr. 2 su z)

Ignoriamo quindi le transazioni che vanno in abort, rimuovendo tutte le loro azioni dallo schedule (*commit-proiezione*). Il controllo della concorrenza e delle transazioni è dato dallo *scheduler*, eseguendo o riordinando le operazioni in un certo modo.

Esso può essere:

- seriale, transazioni separate una alla volta

![Image on page 148, not described yet](images/b4e406a5b57c.webp)

- serializzabile, produce lo stesso risultato di uno schedule seriale

Se sono equivalenti, lo schedule può essere definito buono.

Lo schedule viene costruito nel mentre si eseguono le transazioni e quando una transazione fa il commit/abort, le operazioni sono rimosse dallo schedule e, se una di queste producesse uno schedule non serializzabile, l’operazione viene messa in attesa finché la sua esecuzione non viola la serializzabilità (magari venendo posticipata).

Si danno due definizioni preliminari:

![Image on page 148, not described yet](images/bf4bc8a98add.webp)

![Image on page 148, not described yet](images/62b31440d66d.webp)

![Image on page 148, not described yet](images/5ac033855bb6.webp)

Diremo che due schedule sono *view-equivalenti* se hanno la stessa relazione *legge-da* e le stesse scritture finali. Nell’esempio che segue, tutti leggono da w0 e le scritture finali sono le stesse, quindi le schedule sono view-equivalenti:

![Image on page 148, not described yet](images/2ae67b0eadf8.webp)

Uno schedule è *view-serializzabile* (VSR) se è view-equivalente ad un qualche schedule seriale.

Esempio: S3 è view-serializzabile perché view-equivalente con S4 che è seriale.

Le garanzie che fornisce sono l’assenza di:

![Image on page 148, not described yet](images/2e1ddfe188a6.webp)

S7, S8, S9 sono tutte non view-serializzabili.

Per esempio, posso decidere di fare tutte le operazioni della transazione 1, oppure tutte le operazioni della transazione 2. A tale scopo, se fossero equivalenti, si avrebbe lo stesso ordine di esecuzione su:

- r1(x) w1(x) r2(x) w2(x)
- r2(x) w2(x) r1(x) w1(x) (Questo legge (con r1) da w2 mentre S7 no

Inoltre, la verifica della view-equivalenza di due dati schedule è lineare sulla lunghezza dello schedule e decidere sulla view serializzabilità di uno schedule S è un problema “difficile” perchè occorre provare tutte i 148 possibili schedule seriali, ottenuti per permutazioni dell’ordine delle transazioni (coefficiente binomiale). Introduciamo poi la *conflict-serializzabilità*:

![Image on page 149, not described yet](images/e1f5fb70e765.webp)

![Image on page 149, not described yet](images/dc0be366ff9e.webp)

Dunque, ad esempio qui le operazioni non devono essere invertite, in particolare:

S1 : r1(x) w1(x) w2(x)

S2: w2(x) r1(x) w1(x)

Quelli segnati in giallo rappresentano i conflitti, dato che operano tutti su *x*.

Ad esempio, anche r1(x) e w2(x) sono in conflitto.

Oppure similmente w2(x) e r1(x) sono in conflitto. 1a 2a

S1 : r1(x) w1(x) w2(x)

S2: w2(x) r1(x) w1(x) 1a 2a

L’oggetto è la tupla; di fatto che l’operazione nella seconda riga, legge un valore diverso rispetto al valore prodotto in origine. Devono leggere gli stessi attributi sulla stessa tupla; se hanno un diverso attributo sono due oggetti diversi. Quindi semplicemente i conflitti devono essere nello stesso ordine di apparizione. Uno schedule è *conflict-serializable* se è conflict-equivalente ad un qualche schedule seriale.

Inoltre, l’insieme degli schedule conflict-serializzabili si indica con **CSR.**

Inoltre:

- Ogni schedule conflict-serializzabile (CSR) è view-serializzabile (VSR)
- Ci sono schedule view-serializzabili (VSR) che non sono conflict-serializzabili (CSR)
- CSR implica VSR
- VSR non implica CSR

Esempio per dimostrare che VSR ⇏ CSR

![Image on page 149, not described yet](images/9d7ab4c712d6.webp)

Dato che le operazioni complessivamente compaiono nello stesso ordine, allora sono view-serializzabili. Si ha invece un ordine diverso rispetto ai conflitti, in quanto come spiegato qui si ha un diverso ordine di applicazione di letture e scritture che porta ad operare con valori diversi e anche inconsistenti

![Image on page 149, not described yet](images/914a1b77abb2.webp)

Insiemisticamente parlando:

![Image on page 150, not described yet](images/fe4c60a4f711.webp)

Citiamo i *grafi*, intesa come struttura tale da collegare i singoli punti nel piano con un insieme di archi e descrivere un ciclo se, partendo anche da un solo nodo *n*, è possibile seguire questi e tornare ad *n* percorrendo un arco in più.

Ci serve per creare un *grado dei conflitti* così generato:

![Image on page 150, not described yet](images/f1346f1933b9.webp)

*Uno schedule è in CSR sse il grafo è aciclico.*

![Image on page 150, not described yet](images/550ca5656bd6.webp)

In questo secondo caso, si va da t2 a t1 in quanto la lettura/scrittura agisce su *x*

![Image on page 150, not described yet](images/03849bcff543.webp)

Normalmente costa troppo la view-serializzabilità, ma non la conflict-serializzabilità, perché interessa trovare conflitti e capire se possono essere CSR e quindi risolvibili, piuttosto che esaminare tutte le singole operazioni per capire se l’ordine di letture/scritture è effettivamente quello indicato.

Supponendo di avere un sistema con 100 transazioni al secondo, ciascuna di durata di 5 secondi e che accede a 10 oggetti/pagine, leggendone 2 per secondo. In ogni secondo ci sono quindi 500 transazioni e quindi il sistema deve costruire un grafo con 500 nodi e almeno fino a 5000 archi.

In pratica se non con basi di dati “poco usate”, questa situazione non è trattabile.

Si usano quindi i *lock*, per cui:

- Tutte le letture per una risorsa *x* sono precedute da *r\_lock(x)* (lock condiviso) e seguite da unlock
- Tutte le scritture per una risorsa *x* sono precedute da *w\_lock(x)* (lock esclusivo) e seguite da unlock

Quando una transazione prima legge e poi scrive una risorsa *x* può:

- richiedere subito *w\_lock(x)*
- chiedere prima *r\_lock(x)* e poi *w\_lock(x)* *(lock escalation)*

Si tiene quindi conto dei lock e dei possibili conflitti, in una apposita *tavola dei conflitti*. Per ogni risorsa:

- Un contatore tiene conto del numero di "lettori"; la risorsa è rilasciata quando il contatore scende a zero
- Un valore booleano tiene conto se c’è un *w\_lock*

![Image on page 151, not described yet](images/30b50ac8c00e.webp)

- libera

Va in *error* nel caso della terza casella della prima colonna perché la risorsa è già libera. Se la risorsa non è concessa, la transazione richiedente è posta in attesa (eventualmente in coda), fino a quando la risorsa non diventa disponibile.

Normalmente tutti i sistemi implementano un *locking a due fasi* (2PL), che garantisce “a priori” CSR sulla base di:

- fase crescente, acquisendo i lock necessari
- fase decrescente, perché i lock si rilasciano pian piano

Il deadlock si evita perché *una transazione, dopo aver rilasciato un lock, non può acquisirne altri*.

Si rimane in coda per tutte le richieste del lock; se non è fattibile eseguire quella richiesta, poi si rilascia se e quando serve.

Ritornando al problema dell’*aggiornamento fantasma,* cioè un dato che improvvisamente appare aggiornato e per t1 non è coerente.

![Image on page 151, not described yet](images/15394246fe58.webp)

![Image on page 152, not described yet](images/4f2be1f888cc.webp)

Attenzione alla relazione tra 2PL (Locking a due fasi) e CSR.

![Image on page 152, not described yet](images/af0e9169de26.webp)

Si nota che S sia CSR.

Affinché sia 2PL dovrebbe essere strutturato in questo modo (*con il locking che va fatto solamente nel caso* *di una relazione leggi-da* e *se le due transizioni operano sulla stessa risorsa*):

- w\_lock1(x) r1(x) w1(x) unlock1(x) r2(x) w2(x) r3(y) w1(y)

Dato che esiste anche w1(y) che va in conflitto con r3(y), allora per precedenza da parte del grafo dei conflitti (il cui ordine sarebbe T3, T1, T2)

Si dovrebbe mettere prima w\_lock1(y) prima di unlock1(x)

- w\_lock1(x) r1(x) w1(x) w\_lock1(y) unlock1(x) r2(x) w2(x) r3(y) w1(y)

Sempre per il grafo dei conflitti se si ha la lettura di y da parte di r3, essa deve precedere T2 e non è compatibile con w1(y) che segue

Quindi *CSR* ⇏ *2PL*. Tuttavia, 2PL ⇒ CSR

![Image on page 152, not described yet](images/7d300903d744.webp)

Due transazioni si dicono *serializzabili* se il risultato delle transazioni è uguale a quello eseguito sequenzialmente, dunque non avendo sovrapposizioni temporali.

Per esempio avendo: r2(x) r1(x) r2(y) w2(y) r1(y) w1(x)

Vediamo che le operazioni sono eseguite in maniera “ordinata”, dunque a delle letture seguono delle scritture. In particolare, una lettura di T1 su x e due letture di T2 su x e y, una scrittura di T2 su y e una lettura/scrittura di t1 su x. *Non ci sono transazioni sovrapposte.*

Se si scambiassero:

- r1(x) con r2(y)
- r1(x) con w2(y) avremmo: r2(y) r2(y) w2(y) r1(x) r1(y) w1(x)

Anche qui, avremmo una lettura e scrittura di T2, poi due letture di T1 su x e y e una operazione in scrittura in modo isolato, quindi senza che l’altra legga quel valore “pendente”.

Dunque, tutto bene.

Per introdurre il concetto di *view-derivabilità* tra due schedule devono essere soddisfatte due condizioni:

- lettura iniziale, cioè se una transazione T1 legge il dato A dal database nello schedule S1, allora anche nello schedule S2 anche T1 deve leggere A dal database.

Ad esempio T2 che legge da:

![Image on page 153, not described yet](images/60ab55dbd9a3.webp)

- lettura aggiornata, Se Ti stesse leggendo A che viene aggiornato da Tj in S1, allora in S2 anche Ti dovrebbe leggere A che è aggiornato da Tj.

![Image on page 153, not described yet](images/a39626d39602.webp)

Qui sopra abbiamo l’esempio in cui T3 legge un valore aggiornato da T2 (in S1) e anche T3 legge A aggiornato da T1 (dentro S2). Questo non è view equivalente.

- scrittura finale, se una transazione T1 ha aggiornato A per ultimo in S1 allora in S2 anche T1 dovrà eseguire le scritture finali. Una scrittura è detta finale quando sia l’ultima su quell’oggetto. Per esempio su: r1(x) w1(x) w1(y) r2(x) w2(y) → w1(x) è scrittura finale per l'oggetto x, mentre w2(y) lo è per y

![Image on page 153, not described yet](images/124929bea56e.webp)

In questo esempio vediamo che non sono view-equivalenti perché l’operazione di scrittura finale in S1 è fatta da T1, mentre in S2 è fatta da T2.

Buon riassunto di *view-equivalenza*:

![Image on page 154, not described yet](images/a457ac58c58e.webp)

Per il discorso di *conflict-serializzabile*, diciamo semplicemente che due operazioni sono in conflitto se:

- operano sullo stesso dato
- appartengono a due transizioni differenti
- almeno una delle operazioni è una scrittura

Detto in tre parole:

1) una transazione non potrà andare in conflitto con sé stessa a seguito di lettura/scrittura

2) non sapendo in un contesto reale in che ordine si eseguono le operazioni, banalmente, ogni volta che si ha una lettura/scrittura da parte di due transizioni diverse, si ha un conflitto.

Ad esempio:

![Image on page 154, not described yet](images/a563b5dddc15.webp)

Le operazioni che vanno in conflitto (si indicano dalla precedente alla successiva sono):

1) R3(X) e W2(X) \[ T3 -\> T2 \]

2) W1(Y) e R3(Y) \[ T1 -\> T3 \]

3) W1(Y) e W2(Y) \[ T1 -\> T2 \]

4) R3(Y) e W2(Y) \[ T3 -\> T2 \]

Va costruito il grafo dei conflitti, che segue le frecce indicate e ci si accorge che *dato che non ha cicli*, lo schedule è conflict-serializzabile.

![Image on page 155, not described yet](images/00121c24f44d.webp)

Un esempio invece come, ragionando come prima:

![Image on page 155, not described yet](images/2547a72ffd6e.webp)

Si disegna il grafo dei conflitti avendo che:

- R1 dipende da W3 (w3(x) – r1(x))
- R3 dipende da W1 (w1(x) – r3(x))
- R2 dipende da W1 (w1(y) – r2(y))
- R2 dipende da W3 (w3(x) – r2(x))
- W2 dipende da R1 (w2(x) – r1(x))
- W2 dipende da R3 (w2(x) – r3(x))

E quindi dato che si ha un ciclo e le operazioni non sono fatte in ordine, S non è né conflict-serializzabile né view-serializzabile.

Attenzione: per capire veramente se un conflict è view-serializzabile, basta semplicemente usare il grafo dei conflitti e ordinarsi le operazioni come per il grafo; se si vede che le scritture finali cioè tutte le scritture) sono nello stesso ordine e le dipendenze sono le stesse, allora è view-serializzabile.

Se è CSR, allora comunque è VSR.

Inoltre:

- per ordinare le transazioni, basta vedere dove vanno le frecce nel grafo dei conflitti oppure verificare l’ordine delle scritture. Spesso, se non sempre, l’ordine delle scritture finali corrisponde al giusto riordinamento delle transazioni.

![Image on page 155, not described yet](images/876286f9a72e.webp)

![Image on page 155, not described yet](images/6adeb7e7779f.webp)

Nello schedule qui sopra:

1) scrive prima T1, T1 stessa e T2 leggono

2) scrive T2, T3 e T1 leggono

3) scrive T3, legge T4

4) scrive T3

Le operazioni sono fatte in maniera ordinata, le scritture non si sovrappongono.

È view serializzabile; i conflict ce ne stanno e di diversi.

Infatti, il grafo dei conflitti riporta;

![Image on page 155, not described yet](images/26bb2fbad8a4.webp)

Attenzione alla relazione tra 2PL (Locking a due fasi) e CSR.

![Image on page 156, not described yet](images/af0e9169de26.webp)

Si nota che S sia CSR.

Affinché sia 2PL dovrebbe essere strutturato in questo modo (*con il locking che va fatto solamente nel caso* *di una relazione leggi-da* e *se le due transizioni operano sulla stessa risorsa*):

- w\_lock1(x) r1(x) w1(x) unlock1(x) r2(x) w2(x) r3(y) w1(y)

Dato che esiste anche w1(y) che va in conflitto con r3(y), allora per precedenza da parte del grafo dei conflitti (il cui ordine sarebbe T3, T1, T2)

Si dovrebbe mettere prima w\_lock1(y) prima di unlock1(x)

- w\_lock1(x) r1(x) w1(x) w\_lock1(y) unlock1(x) r2(x) w2(x) r3(y) w1(y)

Sempre per il grafo dei conflitti se si ha la lettura di y da parte di r3, essa deve precedere T2 e non è compatibile con w1(y) che segue.

### Esercitazione 6: Transazioni

Le transazioni vengono registrate su disco fintanto che, eseguendo un update, prima di un CHECK sono effettivamente salvate ed attive; dobbiamo quindi registrare le transazioni per cui dobbiamo fare l’UNDO. Infatti, normalmente, si cerca l’ultimo checkpoint partendo da sotto e si costruiscono gli insiemi di UNDO e REDO.

Ad esempio, le transazioni che non hanno eseguito un commit, potenzialmente con B/U/D/A, possono andare in fase di UNDO.

Dunque, una transazione che ha fatto il commit (quindi C) si mette in REDO (non ho nessuna garanzia dell’esecuzione corretta dell’operazione).

Sull’esempio delle slide:

```
UNDO = {T2, T3}
REDO = {T4, T5}
```

In un esempio: U(T2, O1, B1, A1)

Update per T2 di T1 indicando *B – Before ed A – After* per B1 (oggetto vecchio) e B2 (oggetto nuovo). Vado poi a rieseguire, partendo dal basso, tutte le operazioni che sono in UNDO

1) D(06)

2) I(05, B7)

3) U(O3, B5)

4) U(O2, B3)

5) U(O1, B1)

T1 non ci va, dato che aveva anche fatto il commit prima del checkpoint.

T5 non si considera perché è in REDO; quindi si fa al secondo passaggio, rieseguendo tutte le operazioni di T5.

Andrò quindi a ripetere:

- B(T4)
- U(T4, O3, B4, A4)
- U(T5, O4, B6, A6)

È indifferente eseguire prima il REDO o l’UNDO.

Descrivere la ripresa a caldo, indicando la costituzione progressiva degli insiemi di UNDO e REDO e le azioni 156 di recovery, a fronte del seguente log:

![Image on page 157, not described yet](images/f14fc88615df.webp)

Si percorre il log a ritroso fino al più recente checkpoint, cioè CK(T1, T4, T5, T6).

```
Si mette tutto in UNDO → UNDO = {T1, T4, T5, T6}
```

Si considera dentro l’UNDO anche T7 che fa l’ABORT e T8 che era già nell’UNDO.

```
Nessuna transazione ha fatto il commit e si ha REDO{}
UNDO = {T1, T4, T5, T6, T7, T8}
```

A questo punto si parte al contrario e si ripetono le seguenti operazioni: (mettendo precedente e successivo all’operazione):

1) U (O3, B7)

2) U (O6, B6)

3) U (O5, B5)

4) U (O4, B4)

5) U (O3, B3)

6) Delete di O1 (essendo l’oggetto perso O1, vado a cancellarlo così lo reinserirò ancora)

Viene poi ripercorso in avanti tutto il log per rieseguire le operazioni di REDO.

Prima quindi faccio la ripresa a freddo, prendendo lo stato del disco al momento del dump e ripeto tutte le operazioni fino a prima del guasto.

Con la ripresa a caldo, si crea un hardware utile che esegue correttamente le operazioni.

*Esercizio 2*

Considera il seguente schedule:

S = r2(x) r1(x) w3(t) w1(x) r3(y) r4(t) r2(y) w2(z) w5(y) w4(z)

Esempi di conflitto/conflitto:

S è conflict-serializable? Se sì, mostrare uno schedule che è conflict-equivalente.

![Image on page 157, not described yet](images/3f9d9601d318.webp)

Si listano i conflitti:

T1

T2

![Image on page 157, not described yet](images/d2d5a321daaa.webp)

T4

T3

T5

Quindi S è conflict-serializzabile. (*Attenzione: capire l’ordine è semplice, senza scervellarsi. Basta vedere l’ordine che c’è scritto dallo* *schedule*). Oppure, equivalentemente, si ragiona con: *“Se S è conflict-serializzabile, è possibile costruire un grafo dei conflitti di S che è aciclico. Il percorso nel* *grafo che tocca tutte le transazioni, fornisce un ordine delle transazioni. Scrivendo le operazioni nell’ordine* *delle transazioni e rispettando l’ordine all’interno delle transazioni, si ottiene uno schedule seriale che è* *conflict-equivalente e quindi anche view-equivalente.”*

Lo schedule CSR-equivalente è quindi:

![Image on page 158, not described yet](images/7fad7f92b9ee.webp)

In questo modo i conflitti non sono stati invertiti (come se fossero eseguite da un unico client). Quindi, dato che CSR implica VSR, questa è corretta.

*Esercizio 3*

S = r1(x) w2(x) r3(x) w1(u) w3(v) r3(y) r2(y) w3(u) w4(t) w3(t)

Dire se è conflict-serializzabile e trovare uno schedule seriale conflict-equivalente

![Image on page 158, not described yet](images/dc54c8ce784a.webp)

T1

T2

T3

T4

Esso è conflict-serializzabile:

Se per esempio si decidesse di spostare w1(u) nella posizione (prosegue la frase in pagina dopo):

S = r1(x) w2(x) r3(x) w3(v) r3(y) r2(y) w3(u) w1(u) w4(t) w3(t) si genererebbe un ciclo:

Qualsiasi cosa succede, w1(u) genera conflitti. Se

T1

T2 volessi eseguire operazioni di scrittura, dovrei quindi evitare un ciclo in qualche modo.

L’operazione non può essere effettuata in quel

T3

T4 punto; pima di effettuarla, occorre “rompere” il ciclo, cioè fare il commit o abort di t2 o t3 per togliere il nodo delle transazioni attive dal grafo.

*Esercizio 4*

Indicare se i seguenti schedule sono VSR:

![Image on page 158, not described yet](images/34194b45acc0.webp)

Sappiamo individuare se sono VSR se invertendo le transazioni, non si hanno relazioni del tipo *“legge da”.*

1) Non è VSR: infatti invertendo ad esempio w1(y) con r2(y) oppure w2(x) con r1(x) si hanno relazioni di dipendenza.

2) Non è VSR, infatti si hanno varie dipendenze conflittuali, come w1(y) per r2(y) oppure r2(x) per w1(x). Dato che si hanno più relazioni di lettura/scrittura, cambiando l’ordine dei fattori, il risultato cambia.

3) In questo caso è VSR: infatti, non ci sono letture/scritture che concorrono, avendo una sola scrittura su X mentre tutte le altre agiscono su Z oppure su Y. Anche per w3, unico che esegue su x e z, quindi due valori diversi, non si ha ordine diverso di scrittura.

4) Non è VSR: infatti ho due scritture con T1 per x e z e due scritture su T3 per x e z; potenzialmente queste transazioni possono essere invertite e non avere lo stesso ordine di esecuzione finale.

Classificare i seguenti schedule (come: NonSR, VSR, CSR). Nel caso uno schedule sia VSR oppure CSR, indicare tutti gli schedule seriali e esso equivalenti.

![Image on page 159, not described yet](images/04a65315eaf8.webp)

1) r1(x), w1(x), r2(z), r1(y), w1(y), r2(x), w2(x), w2(z)

Indicando al solito i conflitti con i colori, si vede che disegnando si avrebbe:

T1 T2

T3

Vedendo anche che ci sono due scritture di w2 in x e z e una sola scrittura di w1 in x, possiamo dire che è certamente conflict-equivalente (dal grafo), mentre per la VSR, si avrebbero le stesse scritture finali, in quanto le dipendenze presenti hanno una lettura iniziale su z e y che non interferiscono l’una con l’altra e le stesse scritture finali su x e z, anche qui che non interferiscono.

2) r1(x), w1(x), w3(x), r2(y), r3(y), w3(y), w1(y), r2(x)

T1 T2

T3

Come si vede, non è CSR essendoci un ciclo. Si vede che non è neanche VSR in quanto l’ordine delle scritture finali non viene rispettato dalle letture iniziali, portando quindi a differenti viste sul dato. Dunque, S non è né VSR che CSR.

### Esercitazione 7: Esercizi vari per esame

![Image on page 159, not described yet](images/10ec752bf65b.webp)

1) πNazione( (σIdVolo = ‘AZ274' (VOLO)) ⋈CittaPart=Citta OR CittaArr=Citta AEROPORTO)) oppure πNazione( (σIdVolo = ‘AZ274' (VOLO)) ⋈CittaPart=Citta AEROPORTO)) U πNazione( (σIdVolo = ‘AZ274' (VOLO)) ⋈CittaArr=Citta AEROPORTO))

```
2) VP= (VOLO ⋈ CittaPart=Citta AEROPORTO);
   VA=(VOLO ⋈ CittaArr=Citta AEROPORTO);
   πVP.CittaPart(VP ⋈ VP.IdVolo=VA.IdVolo AND VP.Nazione<>VA.Nazione VA);
3) VP= (VOLO ⋈ CittaPart=Citta AEROPORTO);
   VA=(VOLO ⋈ CittaArr=Citta AEROPORTO);
```

πCitta (AEROPORTO) - π Citta(ρ Citta VP.CittaPart(VP ⋈ VP.IdVolo=VA.IdVolo AND VP.Nazione\<\>VA.Nazione VA))

4) A1 = Aeroporto

A2 = Aeroporto πCittà(AEROPORTO) - π A1.Città (A1 ⋈ A1.NumPiste \> A2.NumPiste A2)

Viene usato il maggiore al posto del maggiore uguale perché, in questo modo, vado a togliere eventuali duplicati nella conta del massimo. Con i colori sotto si indica il join (fatti sulla stessa riga, quindi nel caso di due celle ha due colori per i join di entrambe).

![Image on page 160, not described yet](images/f42571273ad4.webp)

![Image on page 160, not described yet](images/791ff694359a.webp)

Allora effettivamente toglie 8, e prende i due 10.

Facendo però:

![Image on page 160, not described yet](images/2e0ebe033c57.webp)

![Image on page 160, not described yet](images/99a1ce44db28.webp)

Restituirebbe 11 e 10 per effetto del \>= e non sarebbe corretto. Si deve usare il maggiore.

![Image on page 160, not described yet](images/c808872b3384.webp)

1) Calcoliamo le chiusure:

```
AB+ = {A,B,C,D}   C+ = {C,A}  D+ = {D, B}
```

AB è chiave e superchiave e quindi anche chiave

Verificando se ci sono altri attributi che uniti possono portare a delle chiavi che esiste CD e si vede che CD+ contiene tutti gli attributi:

CD+ = {A,B,C,D} CD è superchiave CD è chiave

Dunque, le chiavi sono Ce AB (volendo, si aggiunge B a C oppure si aggiunge A verso D e si ottiene che anche AD e BC sono chiavi.

2) AB è chiave

C non è chiave ma A fa parte di una chiave (perché A fa parte di AB)

D non è chiave ma B fa parte di una chiave (perché B fa parte di AB)

Siamo in terza forma normale

3) Lo schema è già in 3NF

![Image on page 161, not described yet](images/b045ee14150e.webp)

1) Determiniamo le chiusure:

```
A+= {A,B}
CD+ = {C,D,A,B}
CB+ = {C,B,D,A}
AE+ = {A,E,G,B}
```

CE+ = {C,E,D,A,G,B\]

Se proviamo a mettere la E a CB+, si ottiene ECB+ = { C, B, D, A, E } ma B è superflua perchè ECB+=CE+ .Stesso dicasi per altre “estensioni”. L’unica chiave è CE, in quanto D non aggiunge informazioni e CE è la più piccola chiave.

2) Escludendo CE → D in cui si ha che CE è chiave:

A→B vìola perché A non è chiave e B non fa parte di CE (non nel senso di chiusura, ma nel senso proprio di lettere)

Similmente per CD → A, CB → D, AE → G.

3) Le cinque relazioni che abbiamo fanno parte già di una copertura ridotta.

Si nota, seguendo il passo 2: *“G viene partizionato in sottoinsiemi tali che due dipendenze funzionali*

*X→ A e Y → B sono insieme se* XG*+ =* YG+”

Si nota che CD/CB hanno la stessa chiusura, quindi si mettono assieme.

Seguendo il passo 3: “*Costruiamo una relazione per ogni sotto-insieme”*

Quindi:

R1(A,B,C,D)

R2(A,B)

R3(A,E,G)

R4(C,D,E)

Seguendo il passo 4: *“Se esistono due relazioni S(X) e T(Y) con X* ⊆ *Y, S viene eliminata”*

Esiste R2 che contiene A,B che sta dentro già A,B,C di R1.

Quindi R2 viene eliminata.

Seguendo il passo 5: *“Se, per qualche i, non esiste una relazione S(X) con* Ki ⊆ *X, viene aggiunta una relazione* *T(*Ki*)”*

Dopo l’eliminazione di R2 si ha correttamente un insieme di relazioni che hanno già tutte le chiavi e non occorre aggiungere altro.

Infatti:

CD/CB stanno in R1

AE sta in R3

CE sta in R4

È in BNCF?

No, in quanto tra le relazioni A non è superchiave, mentre rispettivamente CD, CB, AE, CE sono tutte superchiavi/chiavi.

Quindi avremo come relazioni, togliendo Y dalla relazioni originaria, quindi B, quindi B e facendo una sua relazione:

R1 (A, C, D)

R2 (A, B, C)

R3 (A, E, G)

R4 (C, D, E)

In questo modo mantengo tutte le chiavi e rispetto anche BNCF.

![Image on page 162, not described yet](images/2f89fb27563a.webp)

a) Calcoliamo le chiusure:

```
C+ = {C, D, A}
B+ = {B, C, A, D}
```

B comprende tutti gli attributi e comprende funzionalmente anche la chiusura di B e si rivela la sola possibile chiave. b) Le dipendenze che violano sono C → D e C → A perché C non è superchiave e né D né A fanno parte della chiave. c) La decomposizione in BCNF segue due possibili strade:

```
Partendo da R1 = {A,B,C,D}
```

- decomponendo per C → D si ottiene

R1(A,B,C) R2(C,D)

- decomponendo per C → A si ottiene

R1(B,C,D) R2(A,C) R3(C,D) d) A tale scopo, le decomposizioni proposte si pongono in BNCF e sono senza perdite, nel senso che tramite i join e tramite la scomposizione delle chiavi presenti, riotterremmo gli stessi dati di partenza.

Progettazione concettuale

![Image on page 163, not described yet](images/a38585fc21d1.webp)

Soluzione:

![Image on page 163, not described yet](images/2e011a2ad62a.webp)

![Image on page 164, not described yet](images/7054e997d8a2.webp)

*SELECT CittàPart*

*FROM AEROPORTO as A1 join VOLO on A1.Città=CittàPart*

*JOIN AEROPORTO as A2 on CittàArr=A2.Città*

*WHERE A1.Nazione=’Francia’*

*AND A2.Nazione= ‘Italia’*

*GROUP BY CittàPart*

*HAVING COUNT(\*) \>20*

![Image on page 164, not described yet](images/8ab991bf106e.webp)

*CREATE VIEW Tipo\_Per\_Giorno (Numero\_voli, Tipo\_aereo, Giorno\_Settimana) AS*

*SELECT Count(\*), TipoAereo, GiornoSett*

*FROM Volo V*

*GROUP BY TipoAereo, GiornoSett*

*SELECT \**

*FROM Tipo\_Per Giorno T*

*WHERE Numero\_voli \>= (SELECT Max(Numero\_voli)*

*FROM Tipo\_per\_giorno*

*WHERE T2.GiornoSett = T.Giorno\_Settimana)* oppure

*CREATE VIEW TIPOAEREO\_X\_GIORNO(GiornoSett, TipoAereo, Numero) AS*

*SELECT GiornoSett, TipoAereo, COUNT(\*) AS Numero*

*FROM VOLO*

*GROUP BY GiornoSett, TipoAereo;*

*CREATE VIEW TIPOAEREO\_MAX\_X\_GIORNO(GiornoSett,MaxNumero)*

*AS SELECT GiornoSett, MAX(Numero)*

*FROM TIPOAEREO\_X\_GIORNO*

*GROUP BY GiornoSett;*

*SELECT T.GiornoSett, T.TipoAereo*

*FROM TIPOAEREO\_X\_GIORNO T JOIN TIPOAEREO\_MAX\_X\_GIORNO M*

*WHERE M.GiornoSett=T.GiornoSett AND T.Numero=M.MaxNumero*

### Riepilogo e discussione Esempio d’esame

Di ogni blocco di marmo estratto interessa il codice (identificativo), l’anno di estrazione, il peso e la cava da cui è stato estratto.

Per il dominio di estrazione del marmo, è interesse memorizzare i dati di certi luoghi geografici. Ogni luogo geografico ha un codice identificativo e l’area che occupa in chilometri quadrati.

Le cave di interesse sono quelle dalle quali è stato estratto almeno un blocco. Ogni cava è un luogo geografico di cui interessa anche conoscere l’altitudine e la regione (esattamente una) in cui è situato il suo territorio.

Da ogni blocco di marmo si producono almeno una lastra di marmo e di ogni lastra interessa il blocco da cui è stato prodotto (uno ed uno solo), la superficie, il numero (unico nell’ambito del blocco di marmo da cui è stato prodotto), l’eventuale abitazione in cui viene usata.

Ogni abitazione che interessa all’applicazione usa almeno una lastra di marmo e di ognuna di tali abitazioni interessa il codice (identificativo), la classe e le eventuali banche che hanno partecipato all’asta per quell’abitazione, con la data di partecipazione della banca all’asta.

Tra le banche che hanno partecipato all’asta per una certa abitazione, dopo tale asta, è di interesse sapere la banca, se esiste, che ha acquistato l’abitazione stessa, con il relativo prezzo di acquisto.

Di ogni banca interessa il “codice unico bancario” (identificativo), il capitale sociale ed il comune in cui si trova la sede centrale.

Di ogni comune, oltre alle proprietà di tutti i luoghi geografici, interessa il livello del PIL, la regione in cui si trova ed il nome (unico nell’ambito della regione in cui si trova).

Di ogni regione, oltre alle proprietà di tutti i luoghi geografici, interessa l’anno della sua fondazione.

(1,1)

Area Codice

Anno Codice (1,1)

Luogo

Blocco

Estrazione geografico (1,N)

Parte Peso di

Cava

Comune

Regione (1,N) (1,1) (1,1) (1,N)

Altitudine

Super

Estrazione

Lastra

Prezz

Ha sede

Abit Codice

Aqcuirenti

Classe

Data (0,N)

Numero (1,N)

Estrazione

Abitazioni

Banca

Asta

*Passaggio allo schema logico:*

Eliminiamo le generalizzazioni e collasso l’entità Padre nelle figlie e metto tutti i campi di Luogo in Cava, Comune, Regione

Occorre far vedere la ristrutturazione (Si può farlo ricopiando la parte che cambia ricopiando gli attributi)

Entità:

Cava (Codice, Area, Altitudine, Regione)

Cava.Regione → Regione.Codice

Regione (Codice, Anno, Area)

Comune (Nome, Regione, Area, PIL, Codice)

Comune.Regione → Regione.Codice

Banca (CUB, Capitale, Comune, Regione)

1) Banca.Comune → Comune.Nome

Banca.Regione → Comune.Regione

2) Banca (Comune,Regione) → Comune (Nome, Regione)

Prendiamo la seconda strada, perché quando ho una chiave esterna composta da più campi, è bene fare in quel modo.

Abitazione (Codice, Classe, CUB, Prezzo)

Abitazione.CUB → Banca.CUB

Asta (CUB, Cod\_abit, Data)

Asta.CUB → Banca.CUB

### Discussione tema d’esame parte 2

Si consideri la seguente base di dati per la registrazione degli impiegati che lavorano in aziende:

- IMPIEGATO(CF, Nome, Cognome, Residenza)
- LAVORA(CF, PIVA, DataInizio, DataFine, StipendioMensile)
- AZIENDA(PIVA, Citta, Regione) dove nessun attributo ammette valori nulli tranne DataFine che può essere NULL se l’impiegato lavora ancora in una azienda. Si noti che una persona può lavorare contemporaneamente in più aziende. A. *Nel riquadro, scrivere una query in algebra relazionale che restituisca il codice fiscale delle persone che* *attualmente hanno esattamente un solo lavoro.*

### La – L2  L’ = La  L = L’

### La = (σ DATAFINE IS NULL LAVORA)

### L2 = ΠCF(L ⋈ L.PIVA ≠ L’.PIVA AND L.CF = L’.CF L’)

### ΠCF(La) - ΠCF(L2)

*B. Nel riquadro, scrivere una query in Standard SQL che restituisce la partita IVA dell’azienda con più* *dipendenti impiegati alla data attuale.*

CREATE VIEW Dip\_Att\_X\_Azienda AS

SELECT Piva, Count(\*) AS Num (Count(CF) conta tutti i CF non nulli; essendo non chiave succede) FROM Lavora

WHERE Datafine IS NULL

GROUP BY Piva

SELECT Piva

FROM Dip\_Att\_X\_Azienda

WHERE Num = (SELECT(MAX(Num)) FROM Dip\_Att\_X\_Azienda)

*C. Nel riquadro, scrivere una query in Standard SQL che, per ogni partita IVA in Veneto relativo ad aziende* *con almeno dieci dipendenti, restituisce lo stipendio medio*

SELECT Avg(StipendioMensile), Piva

FROM Lavora JOIN Azienda

ON Lavora.Piva = Azienda.Piva

WHERE Regione = ‘Veneto’

GROUP BY Azienda.Piva

HAVING Count(\*) \>= 10

*Sia data la seguente relazione R(ABCDE), con copertura ridotta G={B→C, B→E, C→A, CD→E}.* *a. Trovare la/e chiave/i di R, motivando la risposta.* *b. Effettuare una decomposizione in 3NF ed indicare le chiavi delle relazioni finali ottenute.* *c. Indicare se la decomposizione ottenuta al punto b è anche in BCNF rispetto all’insieme di* *dipendenze in G. Motivare la risposta.* *d. Indicare se c’è conservazione delle dipendenze. Motivare la risposta*

```
a) B+ = {B, C, E, A}
   C+ = {C, A}
   CD+ = {C, A, D, E}
   BD+ = {B, C, E, A, D}
```

La seguente chiusura è superchiave perché C è in più:

```
BCD+ = {B, C, E, A, D}
```

Pertanto, BD è chiave b) Inizializziamo i gruppi delle relazioni:

B → C, B → E CD → E C → A

Dunque, creiamo le relazioni:

R1 (C, D, E)

R2 (C, A)

R3 (B, C, E)

Non c’è una relazione che contiene anche D chiave e si aggiunge:

R4 (B, D) c) Siamo già in BNCF d) Per ogni dipendenza funzionale ci deve essere una relazione che contiene tutto per la conservazione delle dipendenze. Infatti, le dipendenze funzionali

*Data la relazione R(A, B, C) con dipendenze funzionali A→BC e B→A. Una delle seguenti affermazioni è vera.* *Quale?*

Basta fare una chiusura:

```
A+ = {A, B, C}
B+ = {A, B}
AB+ = {A, B, C}
```

*Sia data la seguente porzione di log fino al guasto: CK(T5,T6), B(T7), U(T7,O6,B6,A6), U(T6, O3, B7, A7),* *B(T8), C(T7), I(T8,O5,A5). Quali transazioni richiedono l’UNDO?*

```
UNDO = {T5, T6, T7, T8}
```

Viene tolta T7 che ha fatto il commit.

Quindi

```
UNDO = {T5, T6, T8}
```

![Image on page 168, not described yet](images/4b59d11f15dd.webp)

Dato il seguente schedule S, con grafo dei conflitti in figura:

S = r1(x), r2(y), r3(x), w3(x), w1(x), w1(y), r2(x), w2(x)

Per forza la seconda transazione va per ultima

L’ordine sarà dato da:

1) t3

*2) t1*

*3) t2* r4(y) w1(z) r2(y) w3(x) w1(y) r1(x) r3(z) w5(y) w4(z) r4(x)

![Image on page 168, not described yet](images/b9f199274847.webp)

3 2 *4* *5*

Avendo trovato il ciclo, non è conflict-serializzabile.

Esercizio 1

*Verificare se i seguenti due schedule sono view equivalenti.*

- r1(x) r2(x) w1(x) r2(y) w1(y) w2(z) r3(z) r1(z) w3(x) w1(z) w3(z) r3 (y) w3(y)
- r1(x) r2(x) w1(x) r2(y) w1(y) w2(z) r1(z) w3(x) w1(z) r3(z) w3(z) r3 (y) w3(y)

I due schedule non sono view equivalenti perché la lettura r3(z) legge valori diversi in ognuno.

Esercizio 2

*Verificare se esiste e qual è uno schedule seriale conflict equivalente al seguente.*

- r1(x) r2(x) w1(x) r2(y) w1(y) w2(z) r3(z) r1(z) w3(x) w1(z) w3(z) r3(y) w3(y)

Il grafo dei conflitti di questo schedule causa un ciclo tra la Transazione 1 e la 3, quindi non esiste nessun schedule seriale equivalente.

Esercizio 3

*Verificare se esiste e qual è uno schedule seriale conflict equivalente al seguente.*

- r2(x) r1(x) r2(y) w2(y) w1(z) r1(z) r3(z) w1(x) w3(z) r2(y) w3(y)

Basta disegnare il grafo dei conflitti e risulterà che la transazione da cui escono più frecce è la 2 (quindi T2 andrà per prima, similmente 3 è ultima perché raggiunta da più frecce, mentre 1 è la seconda visti i due ragionamenti precedenti. Ne consegue che l’ordine sarà T2 T1 T3.

Esercizio 4

*Verificare se il seguente schedule sia conflict o view serializzabile e, nel caso definire uno schedule seriale* *equivalente*: r3(y),w1(x),r1(y),r2(x),r3(z), r1(z),w2(x),w2(z),w3(y),w1(x)

Il grafo dei conflitti mostra un ciclo, quindi non è CSR (né VSR).

*Verificare se il seguente schedule sia conflict o view serializzabile e, nel caso definire uno schedule seriale* 168 *equivalente: r3*(y),w2(x),r1(y),r3(x),r2(z),r2(y),r3(z),r1(z),w3(x),w1(z),w1(y),w1(x)

Lo schedule è conflict serializzabile ed equivalente a T2 T3 T1

Esercizio 6

*Verificare se i seguenti due schedule sono conflict-equivalenti e, in ogni casi, dire se uno o entrambi sono* *conflict-serializzabili*

- w2(x), r1(x), w1(x), r2(y), w3(x), r1(z), r3(y), r3(z), w2(y), w3(z)
- w2(x), r1(x), w1(x), w3(x), r3(y), r1(z), r3(z), r2(y), w2(y), w3(z)

I due schedule sono conflict-equivalenti (stesso ordine dei conflitti) ed entrambi non conflict-serializzabili.

- r1(y) r1(z) r3(x) w3(x) w1(y) w1(x) r2(x) r4(z) w4(z) r2(y) w2(z) w2(x)

Questo schedule è CSR e dunque VSR.

Un possibile schedule conflict-equivalente è dato da

T3 - T1 - T4 - T2

- w3(x) r2(y) w2(x) w3(y) r3(z) r2(z) w1(x) r1(y) w3(z) r1(x)

Questo schedule non è CSR e dunque non è VSR.

Sussiste infatti un ciclo tra T2 e T3 (disegnando il grafo dei conflitti)

Seguendo l'ordine delle scritture, T3 dovrebbe precedere T2 (scrittura su x), tuttavia, esiste una leggi-da da T2 su T3 su y, facendo capire che T2 dovrebbe precedere invece T3. Chiaramente, non esiste nessuno schedule in grado di soddisfare tale ordine.

DUMP, B(T1), D(T1,O1,B1), I(T1,O2,A2), B(T2), I(T2,O3,A3), B(T3), U(T1,O4,B4,A4), CK(. . . ), C(T2), B(T4), D(T3,O5,B5),

U(T4,O6,B6,A6), A(T4), I(T3,O7,A7), CK(. . . ), B(T5), U(T5,O8,B8,A8), C(T3), B(T6), C(T5), D(T6,O10,B10), B(T7),

A(T1), GUASTO

Si richiede di:

1. scrivere, in corrispondenza di ogni record di checkpoint, le transazioni attive;

- al primo checkpoint, a seguito delle operazioni, risultano essere attive

T1, T2, T3, a seguito di rispettivi begin e insert/delete/update --\> CK(T1,T2,T3)

- eccezion fatta per T2 che presenta un commit, le transazioni di prima rimangono attive, ora viene inserita ----\> CK(T1,T3,T4)

Dunque, ora siamo in questa situazione:

DUMP, B(T1), D(T1,O1,B1), I(T1,O2,A2), B(T2), I(T2,O3,A3), B(T3), U(T1,O4,B4,A4), CK(T1,T2,T3), C(T2), B(T4), D(T3,O5,B5),

U(T4,O6,B6,A6), A(T4), I(T3,O7,A7), CK(T1,T3,T4), B(T5), U(T5,O8,B8,A8), C(T3), B(T6), C(T5), D(T6,O10,B10), B(T7),

A(T1), GUASTO

2. illustrare dettagliatamente i passi da compiere per effettuare la ripresa a caldo

- Si percorre a ritroso fino al primo checkpoint, creando gli insiemi di UNDO - REDO:

```
UNDO = {T1, T3, T4}
                               REDO = {T3, T5}
```

- Si percorre in avanti il log creando gli insiemi di UNDO - REDO:

```
UNDO = {T1, T3, T4, T6, T7}
                                       REDO = {T3, T5}
```

- Il log viene percorso fino all'inizio per disfare le azioni in UNDO con le seguenti operazioni:

I(O10)

O8 = B8

D(O7)

O6=B6

O4=B4

D(O2)

I(O1)

- Il log viene percorso fino alla fine per rifare le azioni in REDO:

I(O5)

O7=A7

O8=B8
