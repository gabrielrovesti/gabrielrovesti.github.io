---
title: "Programmazione ad oggetti semplice (per davvero)"
lang: it
pages: 231
---

# Programmazione ad oggetti semplice (per davvero)

![Image on page 1, not described yet](images/c2850142a586.webp)

## Programmazione ad oggetti semplice (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Teoria

### Introduzione

Un programma è costituito da:

- Algoritmi (programmazione procedurale)
- Dati su cui operano gli algoritmi (programmazione ad oggetti)

La programmazione orientata agli oggetti (OOP) è un paradigma di programmazione che si basa sul concetto di classi e oggetti. Si usa per strutturare un programma software in pezzi di codice semplici e riutilizzabili (di solito chiamati classi), che vengono usati per creare istanze individuali di oggetti.

La programmazione orientata agli oggetti prevede il raggruppamento in un'area circoscritta del codice sorgente (chiamata classe) della dichiarazione delle strutture di dati e delle procedure che operano su di esse. Le classi, quindi, costituiscono dei modelli astratti, che a tempo di esecuzione vengono invocati per istanziare o creare oggetti software relativi alla classe invocata. Questi ultimi sono dotati di attributi (dati) e metodi (procedure) definiti/dichiarati dalle rispettive classi.

La parte del programma che fa uso di un oggetto è chiamata *client*.

Un linguaggio di programmazione è definito orientato agli oggetti quando permette di implementare tre meccanismi utilizzando la sintassi nativa del linguaggio:

- incapsulamento;
- ereditarietà;
- polimorfismo.

*L'incapsulamento* consiste nel separare la cosiddetta interfaccia di una classe dalla sua corrispondente implementazione, in modo che i clienti di un oggetto di quella classe possano usare la prima ma non la seconda.

*L'ereditarietà* consente essenzialmente di definire classi a partire da altre già definite.

Il *polimorfismo* permette di scrivere un client che può utilizzare oggetti di classi diverse, ma con la stessa interfaccia comune; a tempo di esecuzione, tale client attiverà comportamenti diversi senza conoscere a priori il tipo specifico dell'oggetto che gli viene passato.

Utilizziamo come linguaggio il C++, linguaggio naturalmente orientato verso la programmazione ad oggetti ed in grado di incapsulare tutti i nostri costrutti.

Esso fornisce alcuni strumenti utili per estendere i paradigmi di programmazione procedurale e ad oggetti:

- I template di funzione
- I template di classe
- Gestione delle eccezioni

Alcune caratteristiche del C++:

![Image on page 5, not described yet](images/1946adb83252.webp)

### Namespace e Classe Orario: primi costruttori, new, information hiding

Nella programmazione modulare, si ha il problema dell’inquinamento dello spazio dei nomi. In particolare, non si capisce chi stia chiamando cosa.

![Image on page 5, not described yet](images/b5280c311cd3.webp)

Spesso, per capire a chi ci si sta riferendo, si adotta l’operazione di scoping (due volte i due punti), per capire a quale *namespace* ci stiamo riferendo.

![Image on page 5, not described yet](images/bef6ab818d9b.webp)

È anche possibile fornire degli alias come si vede qui:

![Image on page 6, not described yet](images/aecc976af7a4.webp)

Il meccanismo dei namespace permette di incapsulare dei nomi che altrimenti inquinerebbero il namespace globale.

In C++ si utilizzano diversi spazi dei nomi. Possiamo anche creare i nostri spazi dei nomi. Ad esempio, generalmente si utilizza lo spazio dei nomi standard chiamato std. Scriviamo la sintassi come *using namespace std;*

La libreria standard contiene le funzionalità più comuni che si utilizzano nella costruzione delle applicazioni, come i contenitori, gli algoritmi e così via. Se i nomi utilizzati da queste funzionalità fossero stati resi pubblici, ad esempio se avessero definito una classe di coda a livello globale, non sarebbe stato possibile utilizzare di nuovo lo stesso nome senza conflitti. Così è stato creato uno spazio dei nomi, std, per contenere questo cambiamento.

La dichiarazione *using namespace* significa solo che nello scope in cui è presente, rende disponibili tutte le cose sotto lo spazio dei nomi std senza dover anteporre il prefisso std:: a ciascuna di esse.

Sebbene questa pratica vada bene per il codice di esempio, non va bene se si inserisce l'intero spazio dei nomi std nello spazio dei nomi globale, in quanto vanifica lo scopo degli spazi dei nomi e può portare a collisioni di nomi. Questa situazione è chiamata inquinamento dello spazio dei nomi.

Una dichiarazione d’uso rende visibile in un namespace una singola dichiarazione:

![Image on page 6, not described yet](images/d4f1830fe855.webp)

Similmente, la direttiva d’uso, indicata come using namespace:

![Image on page 6, not described yet](images/7f3ff4115dfd.webp)

![Image on page 7, not described yet](images/edf705360572.webp)

Posso riferirmi alternativamente alle componenti *cout* ed *endl* tramite l’operatore di scoping:

![Image on page 7, not described yet](images/d9783864120b.webp)

In C++ si ha il cosiddetto tipo *string*, esempio di classe presente nella libreria standard STL.

![Image on page 7, not described yet](images/50df093d8c86.webp)

Le stringhe sono oggetti che rappresentano sequenze di caratteri.

La classe standard string fornisce il supporto per tali oggetti con un'interfaccia simile a quella di un contenitore standard di byte, ma con l'aggiunta di funzionalità specificamente progettate per operare con stringhe di caratteri a singolo byte.

![Image on page 7, not described yet](images/4ac1f83bd8a9.webp)

La classe *string* è un esempio di template; quindi, si possono istanziare sia caratteri che stringhe come si vede qui:

![Image on page 8, not described yet](images/dcedc4811989.webp)

Vediamo anche un primo esempio di costruttori; l’esempio della costruzione di una stringa vuota oppure *di* *copia*:

![Image on page 8, not described yet](images/775b857730f8.webp)

Definiamo gli ADT/Abstract Data Type come un tipo (o classe) per oggetti il cui comportamento è definito da un insieme di valori e da un insieme di operazioni. La definizione di ADT menziona solo le operazioni da eseguire, ma non il modo in cui queste operazioni saranno implementate. Non specifica come verranno organizzati i dati in memoria e quali algoritmi verranno utilizzati per implementare le operazioni. Si chiama "astratto" perché fornisce una visione indipendente dall'implementazione.

Normalmente questi hanno:

- Dei metodi pubblici con proprie operazioni
- Una rappresentazione interna inaccessibile

Un esempio tranquillo di questo è la rappresentazione cartesiana:

![Image on page 8, not described yet](images/c5444e6fde7c.webp)

![Image on page 8, not described yet](images/3d8ebc2acbac.webp)

![Image on page 8, not described yet](images/30a56fb5c032.webp)

Essi come si vede implementano vari concetti:

- Dichiarazione di campi dati e metodi
- Definizione o implementazione della classe

Un esempio standard: la classe Orario.

![Image on page 9, not described yet](images/d03107cab7a2.webp)

![Image on page 9, not described yet](images/028a5ad8ae11.webp)

![Image on page 9, not described yet](images/dc06a2d644ff.webp)

![Image on page 9, not described yet](images/057217d1c281.webp)

Questa seconda definizione è detta inline, cioè una funzione per la quale il compilatore copia il codice dalla definizione della funzione direttamente nel codice della funzione chiamante, invece di creare un insieme separato di istruzioni in memoria. In questo modo si elimina l'overhead del call-linkage e si possono ottenere notevoli opportunità di ottimizzazione.

![Image on page 10, not described yet](images/12fe6c6ccdc0.webp)

Le variabili di tipo *orario* sono oggetti della classe *orario*. Ciascun oggetto memorizza i propri valori dei campi dati, mettendo un’unica copia in memoria dei metodi per tutti gli oggetti:

Un legame implicito tra oggetti di invocazione (di tipo C) e il metodo invocato è il this.

Per comprendere il puntatore 'this', è importante sapere come gli oggetti guardano le funzioni e i membri dei dati di una classe.

Ogni oggetto ottiene la propria copia del membro dei dati.

Tutti accedono alla stessa definizione di funzione presente nel segmento di codice.

Ciò significa che ogni oggetto ottiene la propria copia dei membri dei dati e tutti gli oggetti condividono una singola copia delle funzioni membro.

Se esiste una sola copia di ogni funzione membro, utilizzata da più oggetti, come si accede ai membri dei dati e come li si aggiorna?

Il compilatore fornisce un puntatore implicito insieme ai nomi delle funzioni come 'this'.

Il puntatore 'this' viene passato come argomento nascosto a tutte le chiamate a funzioni membro non statiche ed è disponibile come variabile locale nel corpo di tutte le funzioni non statiche. Il puntatore 'this' non è disponibile nelle funzioni membro statiche, poiché le funzioni membro statiche possono essere chiamate senza alcun oggetto (con il nome della classe).

![Image on page 10, not described yet](images/0adb446beaf3.webp)

this è un puntatore e \*this è un puntatore dereferenziato.

Se una funzione restituisse this, sarebbe un puntatore all'oggetto corrente, mentre una funzione che restituisse \*this sarebbe un "clone" dell'oggetto corrente, allocato sullo stack, a meno che non si sia specificato il tipo di ritorno del metodo per restituire un riferimento.

![Image on page 11, not described yet](images/5bb7ff53d963.webp)

![Image on page 11, not described yet](images/e5162a744a74.webp)

In C++ si ha il concetto di information hiding, vale a dire, impostare la modalità di accesso alle variabili, specificando:

- Una parte pubblica (interfaccia pubblica)
- Una parte privata (default)
- Interfaccia pubblica di accesso
- Specificatori di accesso tramite le keywords *public* oppure *private*

Dall’esterno si accede solo alla parte pubblica; i metodi della classe, ovviamente, possono accedere alla parte privata: non solo a quella dell’oggetto di invocazione ma a qualsiasi altro oggetto della classe (es. i parametri del metodo).

Aggiungiamo alla classe complesso una serie di parametri e li definiamo:

![Image on page 11, not described yet](images/c56e0ad2d54a.webp)

![Image on page 12, not described yet](images/0a2b920a4345.webp)

Con questa dichiarazione, l’uso di *sec* è un campo privato della classe orario ed è errore:

![Image on page 12, not described yet](images/ecb08cc40735.webp)

I costruttori sono tipicamente dichiarati nella parte pubblica di una classe.

Il costruttore in C++ è un metodo speciale che viene invocato automaticamente al momento della creazione di un oggetto. Viene utilizzato per inizializzare i membri dei dati dei nuovi oggetti in generale. Il costruttore in C++ ha lo stesso nome della classe o della struttura. Il costruttore viene invocato al momento della creazione dell'oggetto. Costruisce i valori, cioè fornisce i dati per l'oggetto, motivo per cui è noto come costruttore.

Normalmente, abbiamo il costruttore di default (senza parametri):

![Image on page 12, not described yet](images/6542049d1d10.webp)

È anche possibile definire più costruttori, purché differiscano nel numero e/o tipo dei parametri. Si fa quindi overloading dell’identificatore del metodo con lo stesso nome.

Il sovraccarico di funzioni/overloading è definito come il processo di avere due o più funzioni con lo stesso nome, ma con parametri diversi, noto come sovraccarico di funzioni in C++.

![Image on page 13, not described yet](images/df4efb3c0cbf.webp)

![Image on page 13, not described yet](images/491f1ca2a907.webp)

Esempi d’uso dei costruttori:

![Image on page 13, not described yet](images/c79e640f6af1.webp)

![Image on page 13, not described yet](images/c652e5c4b693.webp)

Il costruttore di copia è un costruttore che crea un oggetto inizializzandolo con un oggetto della stessa classe, creato in precedenza. Il costruttore di copia viene utilizzato per

- Inizializzare un oggetto da un altro dello stesso tipo.
- Copiare un oggetto per passarlo come argomento a una funzione.
- Copiare un oggetto per restituirlo da una funzione.

Se un costruttore di copia non è definito in una classe, è il compilatore stesso a definirlo. Se la classe ha variabili puntatore e ha allocazioni dinamiche di memoria, è indispensabile avere un costruttore di copia.

Nell’assegnazione:

![Image on page 14, not described yet](images/e56dc63291e9.webp)

Il costruttore crea un oggetto temporaneo anonimo (senza l-value) della classe orario. Vuol dire che “lo crea solo per assegnare il proprio valore”.

In C++ un l-valore è qualcosa che punta a una specifica posizione di memoria. D'altra parte, gli r-valori è qualcosa che non punta da nessuna parte. In generale, gli r-valori sono temporanei e di breve durata, mentre gli l-valori hanno una vita più lunga perché esistono come variabili.

![Image on page 14, not described yet](images/1a5bc4f0a096.webp)

Quando si invoca un costruttore, si ha una creazione dinamica sullo heap con la keyword “new”.

![Image on page 14, not described yet](images/0330c10a3108.webp)

L'operatore new è un operatore che denota una richiesta di allocazione di memoria sull'Heap. Se la memoria disponibile è sufficiente, l'operatore new inizializza la memoria e restituisce l'indirizzo della memoria appena allocata e inizializzata alla variabile puntatore.

Metodo 1 (usando new)

- Alloca la memoria per l'oggetto nell'archivio libero (che spesso è la stessa cosa dell'heap).
- Richiede di cancellare esplicitamente l'oggetto in un secondo momento. (Se non lo si cancella, si potrebbe creare una perdita di memoria).
- La memoria rimane allocata finché non viene cancellata. (cioè si potrebbe restituire un oggetto creato con new)

L'esempio riportato nella domanda comporta una perdita di memoria, a meno che il puntatore non venga eliminato, e dovrebbe essere sempre eliminato, indipendentemente dal percorso di controllo seguito o dal lancio di eccezioni.

Metodo 2 (senza usare new)

- Alloca la memoria per l'oggetto sullo stack (dove vanno tutte le variabili locali) In genere c'è meno memoria disponibile per lo stack; se si allocano troppi oggetti, si rischia lo stack overflow.
- Non sarà necessario cancellarla in seguito.
- La memoria non viene più allocata quando esce dallo scope. (cioè non si dovrebbe restituire un puntatore a un oggetto sullo stack).
- Per quanto riguarda il metodo da utilizzare, si sceglie quello che funziona meglio per l'utente, in base ai vincoli di cui sopra.

![Image on page 15, not described yet](images/dd4640b21b74.webp)

### Costruttori: tipi, explicit, const e const saga, static

Attenzione ai due seguenti casi:

![Image on page 15, not described yet](images/3452cee8b1bc.webp)

Altri esempi:

![Image on page 16, not described yet](images/7a1931b87c64.webp)

Il costruttore di copia crea un nuovo oggetto *copia1* in cui copia, campo dati per campo dati, l’oggetto *adesso*. L’assegnazione assegna il valore di ogni campo dati dell’oggetto *adesso* al corrispondente campo dati dell’oggetto preesistente *copia*. Di seguito, il costruttore di copia e l’operatore di assegnazione.

![Image on page 16, not described yet](images/b26bf20a68fd.webp)

I costruttori possono essere usati come conversione implicita di tipo.

![Image on page 16, not described yet](images/d80c8de5222c.webp)

Attenzione anche agli *argomenti di default* nelle funzioni.

L’ordine nel chiamarli deve essere esattamente uguale al prototipo della funzione e se un parametro viene inizializzato nella firma della funzione, *anche tutti quelli dopo di lui devono essere inizializzati*.

![Image on page 16, not described yet](images/4a9a41465efa.webp)

L’esempio del costruttore a più parametri, tra le altre cose, in grado anche di agire come convertitore di tipo da *int* ad *orario*.

![Image on page 17, not described yet](images/b315f91ab59d.webp)

Proseguendo con la classe *orario*:

![Image on page 17, not described yet](images/15eea5097204.webp)

![Image on page 17, not described yet](images/9e02eb0775cf.webp)

Ecco anche gli operatori espliciti di conversione, come nel caso d’uso ad interi:

![Image on page 18, not described yet](images/4121f6e655c4.webp)

Per bloccare la conversione a qualche tipo, si usa la keyword *explicit*, che permette di non richiamare implicitamente il costruttore del tipo.

![Image on page 18, not described yet](images/c03eff6241a4.webp)

Ora, aggiungiamo ad *orario* due nuovi metodi pubblici:

![Image on page 18, not described yet](images/4f43488156de.webp)

![Image on page 18, not described yet](images/e8187d4408e0.webp)

Queste provocano dei side-effects, vale a dire delle modifiche, quando chiamate, all’oggetto di invocazione, che si ripercuote quando chiamato altrove.

Lo standard dettaglia: “La lettura di un oggetto designato da un valore volatile l-value, la modifica di un oggetto, la chiamata di una funzione di I/O della libreria o la chiamata di una funzione che esegue una qualsiasi di queste operazioni sono tutti side-effects, ovvero cambiamenti nello stato dell'ambiente di esecuzione.”

Riprendiamo con i metodi ed oggetti di invocazione costanti.

Quando un metodo NON produce side-effects, viene messa la keyword const alla fine della firma del metodo.

![Image on page 19, not described yet](images/762c298f249e.webp)

Qualora invece la keyword const venga messa all’inizio di una variabile, metodo, ecc, si intende che si può usare solo per metodi dichiarati costanti (const davanti).

![Image on page 19, not described yet](images/e522c3b04a78.webp)

Normalmente, il prof è molto preciso su questo.

Se il metodo non fa side-effects, si metta SEMPRE il const.

Nell’esempio che segue, l’alias è un riferimento che punta alla stessa area di memoria di un puntatore/oggetto; esso punta ad un valore variabile, non costante. Questa la differenza tra ciò che funziona e ciò che non è permesso. Una serie di esempi su cui ragionare.

Per vedere se corretto o sbagliato:

- Se non costante, deve puntare ad una variabile
- Se costante, punta ad un valore o ad un oggetto const/di copia (&) o ad un oggetto dereferenziato (\*&) costante

![Image on page 20, not described yet](images/1a15c410d0c5.webp)

![Image on page 20, not described yet](images/f346e70644ca.webp)

![Image on page 20, not described yet](images/1a4bbd407e9e.webp)

![Image on page 21, not described yet](images/cf909f3ff67a.webp)

I successivi esempi hanno *fun* con un oggetto costante per riferimento (&) e funzionano. Se per valore, non funzionano.

![Image on page 21, not described yet](images/8d31120c98d0.webp)

![Image on page 21, not described yet](images/2b1d1cc14fb7.webp)

![Image on page 21, not described yet](images/164713056e9a.webp)

Const correctness: usare la keyword *const* per prevenire modifiche agli oggetti quando possibile. Questo è utile per la cosiddetta *type safety*, quindi utilizzare i tipi in modo corretto ed evitare conversioni non sicure (pericoloso).

I riferimenti in C++ non esistono; normalmente, tutto passa per i puntatori.

Nelle parole di Bjarne Stroustrup, creatore del C++: “Come un puntatore, un riferimento è un alias per un oggetto, di solito è implementato per contenere un indirizzo macchina di un oggetto e non impone un sovraccarico di prestazioni rispetto ai puntatori, ma differisce da un puntatore per questo:

- Si accede a un riferimento esattamente con la stessa sintassi del nome di un oggetto.
- Un riferimento si riferisce sempre all'oggetto a cui è stato inizializzato.
- Non esiste un ''riferimento nullo'' e si può assumere che un riferimento si riferisca a un oggetto. Anche se un riferimento è in realtà un puntatore, non dovrebbe essere usato come un puntatore ma come un alias.”

Esercizio utile di comprensione sui const:

![Image on page 22, not described yet](images/1a6e954fbdad.webp)

### Overloading, static, operatori di confronto e primi esempi

Le considerazioni principali sono due. Una è la spesa per copiare l'oggetto passato e la seconda è l'ipotesi che il compilatore può fare quando l'oggetto è un oggetto locale.

Ad esempio, nella prima forma, nel corpo di f non si può assumere che a e b non facciano riferimento allo stesso oggetto; quindi il valore di a deve essere riletto dopo qualsiasi scrittura su b, per sicurezza. Nella seconda forma, a non può essere modificato tramite una scrittura su b, poiché è locale alla funzione, quindi queste riletture non sono necessarie.

```
void f(const Obj& a, Obj& b)
{
    // a e b potrebbero fare riferimento allo stesso oggetto
}
void f(Obj a, Obj& b)
{
    // a è locale, b non può essere un riferimento ad a
}
```

Ad esempio: Nel primo esempio, il compilatore può assumere che il valore di un oggetto locale non cambi quando viene effettuata una chiamata non correlata. Senza informazioni su h, il compilatore non può sapere se un oggetto a cui quella funzione ha un riferimento (tramite un parametro di riferimento) non viene modificato da h. Ad esempio, quell'oggetto potrebbe far parte di uno stato globale che viene modificato da h.

```
void g(const Obj& a)
{
    // ...
    h(); // il valore di a potrebbe cambiare
    // ...
void g(Obj a)
{
    // ...
    h(); // è improbabile che il valore di a cambi
    // ...
}
```

Sfortunatamente, questo esempio non è solido. È possibile scrivere una classe che, ad esempio, aggiunge un puntatore a sé stessa a un oggetto di stato globale nel suo costruttore, in modo che anche un oggetto locale di tipo classe possa essere alterato da una chiamata di funzione globale. Ciononostante, ci sono ancora potenzialmente più opportunità di ottimizzazioni valide per gli oggetti locali, dato che non possono essere soggetti ad aliasing direttamente da riferimenti passati o da altri oggetti preesistenti.

Il passaggio di un parametro tramite riferimento *const* dovrebbe essere scelto quando la semantica dei riferimenti è effettivamente richiesta, oppure come miglioramento delle prestazioni solo se il costo del potenziale aliasing è superiore al costo della copia del parametro.

![Image on page 23, not described yet](images/642bef0f9969.webp)

Notevole anche il confronto a livello temporale, come si può notare.

![Image on page 23, not described yet](images/893d72449329.webp)

![Image on page 23, not described yet](images/6a127fabe584.webp)

Ciò sarebbe evidentemente inutile: essendo valore costante, non ha senso passare un numero (tra le altre 23 cose locale, solo per avere un valore costante).

La soluzione è definire il metodo dell’ora di pranzo come static, che serve a dichiarare una variabile che permane nello stesso valore per tutto il programma, come segue:

![Image on page 24, not described yet](images/459b1547bdc9.webp)

Qualora chiamata esternamente, si deve utilizzare lo scoping. Attenzione: non ha senso this nei metodi static, essendo riferimento costante solo all’oggetto attuale di invocazione.

![Image on page 24, not described yet](images/d36be7c6958e.webp)

L’inizializzazione dei campi dati statici si deve fare all’esterno della classe ed è sempre richiesta:

![Image on page 24, not described yet](images/43d11133458f.webp)

![Image on page 24, not described yet](images/02662bd9c2b5.webp)

Esempio utile: contare gli oggetti istanziati fino a quel momento.

![Image on page 25, not described yet](images/822591d1a71b.webp)

Notare che per eseguire la somma degli orari potremmo pensare di definire un metodo *somma* come segue:

![Image on page 25, not described yet](images/c974634f384a.webp)

![Image on page 25, not described yet](images/d95e9bd1dcee.webp)

Quello che conviene fare è il cosiddetto overloading, quindi ridefinire il comportamento di un operatore/metodo per quella apposita classe per riutilizzarlo sempre (da cui il sovraccarico/overloading), per tutte le situazioni di quel tipo.

L’overloading degli operatori segue questa struttura e queste regole

![Image on page 26, not described yet](images/7c919081064e.webp)

![Image on page 26, not described yet](images/19051be4e0b9.webp)

Caso particolare: operatore condizionale ternario.

Funziona così: *(condizione) ? vera-clausola : falsa-clausola*

È più comunemente usato nelle operazioni di assegnazione, sebbene abbia anche altri usi. L'operatore ternario ? è un modo per abbreviare una clausola if-else e in altri linguaggi è chiamato anche istruzione immediate-if (IIf(condition,true-clause,false-clause) in VB, per esempio).

Ad esempio:

![Image on page 26, not described yet](images/8586e662c533.webp)

```
bool Three = SOME_VALUE;
int x = Three? 3 : 0;
```

è uguale a

```
bool Three = QUALCHE VALORE;
int x;
if (Three)  x = 3;
else x = 0;
```

L’operatore virgola separa delle espressioni (i suoi argomenti) e ritorna il valore solamente dell’ultima espressione a destra, valutando tutte le altre espressioni per i loro effetti collaterali.

![Image on page 27, not described yet](images/963a46fd8216.webp)

La ragione della stampa è semplice: *a* considera l’incremento di tutte le variabili, mentre *c* solo della propria.

![Image on page 27, not described yet](images/47e4bdc8ef59.webp)

```
bool orario::operator==(const orario& o)    //OPERATORE ==
{
    if(sec==o.sec)
        return true;
    else
        return false;
}
bool orario::operator>(orario o)        //OPERATORE >
{
    if(sec>o.sec)
        return true;
    else
        return false;
}
bool orario::operator<(orario o)    //OPERATORE <
{
    if(sec<o.sec)
        return true;
    else
        return false;
}
```

*orario orario::operator-(orario o) //OPERATORE -*

```
{
    orario aux;
    aux.sec=(sec-o.sec)%86400;
    return aux;
}
bool operator==(complesso c){
        return (reale == c.reale && immaginario == c.immaginario);
    bool operator-(complesso c){
        return (reale - c.reale && immaginario - c.immaginario);
    }
    bool operator>(complesso c){
        return (reale > c.reale && immaginario > c.immaginario);
    }
bool operator <(complesso c){
        return (reale < c.reale && immaginario < c.immaginario);
    }
    bool operator+(complesso c){
        return (reale + c.reale && immaginario + c.immaginario);
    }
```

Vediamo ora l’operatore di assegnazione, tale che prende di copia ogni singolo oggetto da sinistra a destra e vi assegna un valore specifico:

![Image on page 28, not described yet](images/61cb770ba47e.webp)

Altri esempi dello stesso tipo:

![Image on page 28, not described yet](images/b4254056e9f5.webp)

![Image on page 28, not described yet](images/5157c5108c1e.webp)

7 7 7 5 3

Il costruttore di copia *C(const C&)* viene invocato automaticamente in tre casi:

![Image on page 29, not described yet](images/d2ca4d95a155.webp)

![Image on page 29, not described yet](images/ce0f4bd465c9.webp)

Attenzione al caso 3:

Il compilatore *g++* di default ottimizza evitando di creare un temporaneo anonimo usato solo per inizializzare un altro oggetti dello stesso tipo. Per evitare tale ottimizzazione, è possibile tramite un apposito *flag* di compilazione vedere (a fini didattici) l’uso di questi temporanei (normalmente comporta una/due stampe in più).

Il flag in questione è:

![Image on page 29, not described yet](images/c882f1764e7d.webp)

Modo semplice di usarlo (se si volesse):

- Il compiler online: https://www.onlinegdb.com/online\_c++\_compiler
- Espandere la finestra il larghezza e cliccare in alto a destra la rotellina delle impostazioni
- Selezionare “Extra Compiler Flags”
- Inserire il flag discusso

Esempi di uso:

![Image on page 30, not described yet](images/475cb1e7f842.webp)

![Image on page 30, not described yet](images/749127636d2f.webp)

\*(y.punt) = 400 \*(x.punt) = 100

![Image on page 30, not described yet](images/86df2f09316d.webp)

y.vett\[2\] = 200 x.vett\[2\] = 200 (Ciascun elemento viene assegnato coerentemente col suo tipo)

![Image on page 30, not described yet](images/51ce424d576d.webp)

![Image on page 31, not described yet](images/1dea7e0c920c.webp)

Un altro operatore importante di cui fare overloading: quello di stampa.

![Image on page 31, not described yet](images/5a587f17d483.webp)

Vista così la funzione viene chiamata come funzionalità classica e in un modo poco comodo:

![Image on page 31, not described yet](images/96bb1fbc4974.webp)

La definiamo quindi come funzione esterna.

![Image on page 31, not described yet](images/844121b15e37.webp)

Confrontano le due definizioni, abbiamo un accesso alla parte private con la prima definizione (chiamata del metodo), nel secondo caso abbiamo l’oggetto che di copia chiama ciò che gli serve:

![Image on page 32, not described yet](images/9a89571bc678.webp)

Altro esempio:

![Image on page 32, not described yet](images/410670fe5a8f.webp)

Si riporta che nel primo dei due esempi sotto riportati, funziona il primo dei due casi, in quanto il secondo considera un oggetto costante di tipo *int* e non un oggetto di tipo orario (t), tale che non sia ammessa una conversione implicita (perché l’operatore “+” è definito come funzione interna).

![Image on page 32, not described yet](images/bc65d9817f90.webp)

Quando invece, l’operatore “+” è definito come funzione esterna, allora le cose cambiano (per il meglio):

![Image on page 32, not described yet](images/e5c0c7b145f0.webp)

È poco stabile definire l’accesso alle variabili di orario con una semplice variabile che di copia utilizza i membri privati presenti come segue:

![Image on page 32, not described yet](images/a1e8bb9a6f5c.webp)

L’implementazione di basso livello utilizza l’interfaccia pubblica (con dei metodi get()) come segue, migliorando l’accesso alle variabili presenti:

![Image on page 33, not described yet](images/a3d2e2d36ff1.webp)

Ora, una serie di cosa stampa: In quest’altro metodo, il *const* non sarebbe necessario (in quanto *x* si riferisce ad un *int* e non ad un *const int*.

![Image on page 33, not described yet](images/f9097fbe1e63.webp)

![Image on page 33, not described yet](images/1df8ecc3cfc0.webp)

Stampa → \* \* \* \* \*

![Image on page 33, not described yet](images/2d99322a209d.webp)

```
// file Point.h
#include<iostream>
class Point {
```

*private:* *double \_x, \_y, \_z;* *public:*

```
  // costruttore a 3-2-1-0 parametri
  Point(double x =0.0, double y =0.0, double z =0.0);
  double getX() const;
  double getY() const;
  double getZ() const;
  void negate();
  double norm() const;
};
Point operator+(const Point& p1, const Point& p2);
std::ostream& operator<<(std::ostream& os, const Point& p);
// file Point.cpp
// implementazioni
#include<cmath>
#include<iostream>
// #include "Point.h"
Point::Point(double x, double y, double z) {
  _x = x; _y = y; _z=z;
}
double Point::getX() const {return _x;}
double Point::getY() const {return _y;}
double Point::getZ() const {return _z;}
void Point::negate() {
  _x *= -1.0; _y *= -1.0; _z *= -1.0;
}
double Point::norm() const {
  return sqrt(_x*_x + _y*_y + _z*_z);
}
std::ostream& operator<<(std::ostream& os, const Point& p){
  return os << "(" << p.getX() << "," << p.getY() << ","
             << p.getZ() << ")";
}
Point operator+(const Point& p1, const Point& p2) {
  return Point(p1.getX()+p2.getX(),
```

*p1.getY()+p2.getY(),* *p1.getZ()+p2.getZ());*

### Modularizzazione dei programmi in file, Makefile,

### Modularizzazione delle classi, Relazione has-a

L’esempio della classe orario è un caso molto utile, infatti il comando compila orario e produce un file “.o”, usato per la compilazione di file multipli. All’utilizzatore basta fornire il file “orario.h” da includere in “main.cpp” per la compilazione ed il file “orario.o” da aggiungere al codice compilato di “main.cpp” affinché il linker generi l’eseguibile.

![Image on page 35, not described yet](images/892958a9192d.webp)

Ora parliamo del preprocessore.

I preprocessori sono le direttive che danno istruzioni al compilatore per preelaborare le informazioni prima che inizi la compilazione vera e propria.

Tutte le direttive del preprocessore iniziano con \# e prima di una direttiva del preprocessore in una riga possono comparire solo caratteri di spazio bianco. Le direttive del preprocessore non sono istruzioni C++, quindi non terminano con un punto e virgola (;).

La direttiva *\#include* è già presente in tutti gli esempi. Questa macro viene utilizzata per includere un file di intestazione nel file sorgente.

Esistono numerose direttive del preprocessore supportate dal C++, come \#include, \#define, \#if, \#else, \#line, ecc. Vediamo le direttive più importanti.

- Il *preprocessore \#define*

La direttiva del preprocessore \#define crea costanti simboliche. La costante simbolica è chiamata macro e la forma generale della direttiva è la seguente *\#define macro-name “replacement-text”*

Quando questa riga appare in un file, tutte le occorrenze successive di macro in quel file saranno sostituite da replacement-text prima che il programma venga compilato. Ad esempio

```
#include <iostream>
using namespace std;
```

*\#define PI 3.14159*

```
int main () {
   cout << "Valore di PI :" << PI << endl;
   restituire 0;
}
```

Ora, facciamo la preelaborazione di questo codice per vedere il risultato, supponendo di avere il file del codice sorgente. Compiliamolo quindi con l'opzione -E , poi reindirizziamo il risultato a test.p. Ora, se si controlla test.p, ci saranno molte informazioni e in fondo si troverà il valore sostituito nel modo seguente - *\$gcc -E test.cpp \> test.p* *...*

```
int main () {
   cout << "Valore di PI :" << 3,14159 << endl;
   restituire 0;
}
```

- *Macro simili a funzioni*

È possibile utilizzare \#define per definire una macro che accetta gli argomenti come segue

```
#include <iostream>
usando lo spazio dei nomi std;
```

*\#define MIN(a,b) (((a)\<(b)) ? a : b)*

```
int main () {
   int i, j;
   i = 100;
   j = 30;
   cout <<"Il minimo è " << MIN(i, j) << endl;
   return 0;
}
```

Se si compila e si esegue il codice sopra descritto, si otterrà il seguente risultato

*Il minimo è 30*

- *Compilazione condizionale*

Esistono diverse direttive che possono essere utilizzate per compilare porzioni selettive del codice sorgente del programma. Questo processo è chiamato compilazione condizionale.

Il costrutto del preprocessore condizionale è simile alla struttura di selezione 'if'. Considerate il seguente codice del preprocessore *\#ifndef NULL* *\#define NULL 0* *\#endif*

Definiti alcuni casi d’uso dei preprocessore, parliamo del Makefile.

*Make* è uno strumento UNIX utilizzato per semplificare la creazione di eseguibili da diversi moduli di un progetto. Ci sono varie regole che vengono specificate come voci di destinazione nel makefile. Lo strumento make legge tutte queste regole e si comporta di conseguenza.

Ad esempio, se una regola specifica una dipendenza, lo strumento make la includerà ai fini della compilazione. Il comando make viene usato nel makefile per costruire moduli o per ripulire i file.

La sintassi generale di make è: *%make target\_label (\#target\_label* è un target specifico nel makefile)

- Makefile C++

Un makefile non è altro che un file di testo utilizzato o referenziato dal comando 'make' per costruire i target. Un makefile contiene anche informazioni come le dipendenze a livello di sorgente per ogni file e le dipendenze dell'ordine di compilazione. Vediamo ora la struttura generale di un makefile.

Un makefile inizia tipicamente con le dichiarazioni delle variabili, seguite da una serie di voci relative ai target per la costruzione di target specifici. Questi target possono essere file .o oppure altri file eseguibili in C o C++ e file .class in Java.

Si può anche avere un insieme di voci di target per l'esecuzione di un insieme di comandi specificati dall'etichetta del target.

Quindi un makefile generico è quello mostrato di seguito: *\# commento* *target: dipendenza1 dipendenza2 ... dipendenza* *comando \<tab* *\# (nota: la \<tab\> nella riga di comando è necessaria per il funzionamento di make)*

Un semplice esempio di makefile è mostrato di seguito.

![Image on page 37, not described yet](images/d7d794104f96.webp)

*\$(RM) myprogram*

Nel makefile sopra riportato, abbiamo specificato due etichette di destinazione, la prima è l'etichetta 'all' per costruire l'eseguibile dai file oggetto myprogram e mylib. La seconda etichetta di destinazione 'clean' rimuove tutti i file con il nome 'myprogram'.

Vediamo un'altra variante del makefile.

```
# the compiler: gcc for C program, define as g++ for C++
```

*CC = gcc*

```
  # compiler flags:
  #  -g     - this flag adds debugging information to the executable file
  #  -Wall  - this flag is used to turn on most compiler warnings
```

*CFLAGS = -g -Wall*

```
  # The build target
```

*TARGET = myprogram* *all: \$(TARGET)*

![Image on page 38, not described yet](images/d4828e5331fb.webp)

Come mostrato nell'esempio precedente, in questo makefile si fa uso della variabile 'CC' che contiene il valore del compilatore che si sta utilizzando (GCC in questo caso). Un'altra variabile 'CFLAGS' contiene i flag del compilatore che utilizzeremo.

La terza variabile 'TARGET' contiene il nome del programma per il quale dobbiamo costruire l'eseguibile. Il vantaggio di questa variante del makefile è che basta cambiare i valori delle variabili utilizzate ogni volta che si cambia il compilatore, i flag del compilatore o il nome del programma eseguibile.

![Image on page 38, not described yet](images/1536a1098da0.webp)

Altro esempio (slide del prof):

![Image on page 39, not described yet](images/840feb00ca5c.webp)

Normalmente, per creare ed eseguire i nostri programmi utilizziamo i cosiddetti *IDE/Integrated*

*Development Environment*. Un ambiente di sviluppo integrato (IDE) è una suite software che riunisce gli strumenti di base necessari per scrivere e testare il software.

Gli sviluppatori utilizzano numerosi strumenti per la creazione, la costruzione e il collaudo del codice software. Gli strumenti di sviluppo spesso includono editor di testo, librerie di codice, compilatori e piattaforme di test. Senza un IDE, uno sviluppatore deve selezionare, distribuire, integrare e gestire tutti questi strumenti separatamente. Un IDE riunisce molti di questi strumenti di sviluppo in un unico framework, applicazione o servizio. Il set di strumenti integrati è progettato per semplificare lo sviluppo del software e può identificare e ridurre al minimo gli errori di codifica e i refusi.

Alcuni IDE sono open source, mentre altri sono offerte commerciali. Un IDE può essere un'applicazione indipendente o può far parte di un pacchetto più ampio.

![Image on page 39, not described yet](images/7a6a9fbbb1ce.webp)

IDE noti ed usati:

- Eclipse (caso Java)
- NetBeans
- Visual Studio
- XCode (Apple)
- Qt Creator (usato da noi poveri cristi per il progetto)

*Memory leak*

Essi si verificano in C++ quando i programmatori allocano la memoria usando la parola chiave new e dimenticano di deallocarla usando la funzione delete() o l'operatore delete\[\]. Una delle maggiori perdite di memoria si verifica in C++ con l'uso di un operatore delete errato.

L'operatore delete dovrebbe essere usato per liberare un singolo spazio di memoria allocato, mentre l'operatore delete\[\] dovrebbe essere usato per liberare un array di valori di dati.

Svantaggio della perdita di memoria:

Se un programma ha perdite di memoria, l'utilizzo della memoria aumenta in modo satirico, poiché tutti i sistemi hanno una quantità limitata di memoria e la memoria è costosa. Di conseguenza, si creano problemi.

Uno strumento utile per trovarli è *Valgrind*, noto come strumento per trovare errori di lavoro con la memoria. Ma oltre a questo, contiene anche una serie di utilità aggiuntive per la profilazione delle prestazioni, la ricerca di errori di sincronizzazione nei programmi multithreading e l'analisi del consumo di memoria. È utile parlarne in quanto integrato in Qt Creator e nei vari IDE.

Un concetto molto utile in programmazione ad oggetti è l’esempio delle *relazioni is-a* e le *relazioni has-a*. Comprendiamo le relazioni IsA e HasA in C++ con alcuni esempi. È utile per comprendere gli specificatori di accesso o l'accessibilità dei membri di una classe. Per questo motivo, date un'occhiata all'esempio seguente.

```
class Rettangolo{
```

*Some data members*

*Some function members*

Questa è una classe chiamata Rettangolo. Supponiamo che i dati abbiano alcuni membri all'interno di questa classe. Poi, abbiamo una classe Cuboid che eredita dalla classe Rectangle come segue.

```
Class Cuboide : public Rettangolo{
```

*Some data members*

*Some function members*

Questa è la classe Cuboid che eredita dalla classe Rectangle. Si supponga inoltre che anche questa classe abbia alcuni membri al suo interno. Ora scriviamo un'altra classe come segue.

```
class Tabella{
          Rettangolo top;
          legs Int;
}
```

Questa è la classe Tabella, che non è ereditata da nessuna classe. Questa classe ha due membri di dati: l'oggetto *top* della classe Rectangle e la variabile di tipo intero *legs*.

Per prima cosa abbiamo creato una classe chiamata Rettangolo. Poi abbiamo creato un'altra classe chiamata Cuboide, ereditata dalla classe Rettangolo, e quindi abbiamo creato un'altra classe chiamata 40 Tavolo. All'interno della classe Tabella, abbiamo creato un oggetto di tipo Rettangolo e una variabile intera. La classe Cuboide è ereditata dalla classe Rettangolo. Possiamo quindi dire che un cuboide è un rettangolo? Si. Quindi, la relazione tra la classe Rettangolo e la classe Cuboide è la relazione "is-a".

Poi, la nostra classe Tavolo ha un piano d'appoggio di tipo Rettangolo. La classe Tavolo ha un oggetto della classe Rettangolo. Possiamo quindi dire che la classe Tavolo ha un Rettangolo? Sì, la classe Tavolo ha un Rettangolo. Quindi, la relazione tra la classe Tabella e la classe Rettangolo è la relazione 'Ha A'.

Quindi, possiamo usare la nostra classe in due modi: 'is-a' e 'has-a'. Questo è comune nella programmazione orientata agli oggetti, ma non nel C++. Una classe può essere utilizzata in due modi. Uno è che una classe può essere derivata, il che significa che possiamo scrivere classi figlie che ereditano da quella classe. Il secondo è che si possono usare gli oggetti di quella classe. Quindi, ci sono due modi per utilizzare una classe. O si può creare l'oggetto e usarlo o si può ereditare da quella classe.

![Image on page 41, not described yet](images/77b1b3f6a311.webp)

La relazione has-a è utile per descrivere le caratteristiche di una classe specifica.

Nel nostro esempio, ci può essere una classe

*Telefonata* che *possiede* l’orario come dettaglio implementativo.

Vediamo anche cosa possiede in memoria in quel momento.

![Image on page 41, not described yet](images/1d526a108294.webp)

Descriviamo l’andamento della memoria per un motivo fondamentale: definire il comportamento del costruttore.

![Image on page 42, not described yet](images/b6ba5512e9ec.webp)

A seguito di questo, un cosa stampa e un esempio in cui manca un chiaro comportamento di un oggetto B e una giusta definizione del costruttore standard

![Image on page 42, not described yet](images/32908d0e466a.webp)

*Stampe:*

*C0 C0 D0 C1 C0 UNO*

*C0 D0 C1 DUE*

*TRE*

*QUATTRO*

![Image on page 43, not described yet](images/3f860b24fc25.webp)

In *telefonata*, quindi:

![Image on page 43, not described yet](images/0d992f5182b6.webp)

![Image on page 43, not described yet](images/7237112b945f.webp)

![Image on page 43, not described yet](images/bf4bd924bc5b.webp)

![Image on page 44, not described yet](images/17d62f3375f8.webp)

Versione definitiva di telefonata

*Telefonata.h* *\#ifndef telefonata\_h* *\#define telefonata\_h*

![Image on page 44, not described yet](images/367b45f0d435.webp)

```
#include <iostream>
```

*\#include "orario.h"*

```
using std::ostream;
class telefonata {
```

*public:*

```
    telefonata(orario,orario,int);
    telefonata();
    orario Inizio() const;
    orario Fine() const;
    int Numero() const;
    bool operator==(const telefonata&)
const;
```

*private:* *orario inizio, fine;* *int numero;*

```
};
ostream& operator<<(ostream&, const telefonata&);
```

*\#endif*

*Telefonata.cpp* *\#include "telefonata.h"*

```
telefonata::telefonata(orario i, orario f, int n) {
    inizio = i; fine = f; numero = n;
telefonata::telefonata() {numero = 0;}
orario telefonata::Inizio() const {return inizio;}
orario telefonata::Fine() const {return fine;}
int telefonata::Numero() const {return numero;}
bool telefonata::operator==(const telefonata& t) const {
    if (inizio == t.inizio && fine == t.fine && numero == t.numero) {
        return true;
    }
    else return false;
}
ostream& operator<<(ostream& s, const telefonata& t) {
    return s << "Inizio " << t.Inizio() << " Fine " << t.Fine() << " Numero " << t.Numero();
}
```

*Problema dell’inclusione multipla di file header*

Il problema è che il file di intestazione è incluso (direttamente e indirettamente) nella stessa unità di traduzione. Si dovrebbe usare un modo per evitare l'inclusione multipla dello stesso file di intestazione nei cpp. Preferisco \#pragma una volta all'inizio del file di intestazione: non è uno standard, ma è supportato da tutti i principali compilatori. Altrimenti si può optare per le buone vecchie protezioni per gli include: *\#ifndef C.h* *\#define C.h*

```
// Il contenuto dell’header è qui
```

*\#endif* o con pragma (serve allo stesso scopo): *\#pragma once*

```
// Il contenuto dell'intestazione qui
```

![Image on page 46, not described yet](images/dba65a660cc9.webp)

![Image on page 46, not described yet](images/144043155f33.webp)

Una buona pratica (inclusa già di default alla creazione dei file header in Qt Creator), quindi, sono le cosiddette *direttive di compilazione*.

Operatore molto utile è il cosiddetto *defined*, che verifica se un simbolo è stato definito o meno.

![Image on page 46, not described yet](images/4ac1e68ef33f.webp)

Le direttive stabiliscono anche specifici comportamenti tra i vari sistemi operativi, ad esempio:

![Image on page 46, not described yet](images/8b87adc6eea6.webp)

Una precisazione importante: nell’esempio di *telefonata*, si ha il concetto di lista di inizializzazione, vale a dire, l’insieme dei parametri (nell’esatto ordine in cui si presentano) del costruttore.

Essa inizia con i due punti e presenta una inizializzazione membro a membro di ogni parametro del costruttore.

![Image on page 47, not described yet](images/e9449d9af900.webp)

La differenza nel costruttore di

![Image on page 47, not described yet](images/61267b19d32f.webp)

*telefonata* con la creazione del costruttore di copia è evidente:

- Creazione safe dei parametri
- Non c’è spreco di memoria con variabili locali
- Va bene perché non ci sono campi costanti

Nel primo costruttore (peggiore):

- 2 costruttori di copia di orario, 1 di copia per int
- 2 costruttori di default per orario, 1 di default per int
- 2 assegnazioni di default di orario, 1 costr. di default tra int

Nel secondo costruttore (migliore):

- 2 costr. di default di orario, 1 di copia di int
- 2 costr. di copia di orario, 1 di copia per int

La cosiddetta lista di inizializzazione viene qui riportata, con la successiva logica di uso e costruzione:

![Image on page 47, not described yet](images/443a915aeaa4.webp)

![Image on page 48, not described yet](images/b57d6f443e36.webp)

Alcune precisazioni da notare:

![Image on page 48, not described yet](images/b449ede5880c.webp)

Un altro esempio pratico con un bel cosa stampa:

![Image on page 49, not described yet](images/cd8c3f6b7d94.webp)

Stampe:

D1 E0 UNO

D1 E0 DO C0 DUE

Ec DO E2 D1 C1 TRE

D1 E0 D1 C2 QUATTRO

Usando invece campi *di tipo riferimento T&*, si verifica sul seguente frammento di codice, la definizione *di* *un costruttore di default legale per C (richiesta).*

![Image on page 49, not described yet](images/e9b817be2d0d.webp)

Soluzione

![Image on page 49, not described yet](images/bed0fbea10b4.webp)

![Image on page 50, not described yet](images/43092f9b60b2.webp)

Stampe:

Codice a sx

C0 D0

Cc

Codice a dx

C0 D0

C0 Dc

La struttura standard di costruttori di copia e standard è quindi:

![Image on page 50, not described yet](images/85066e6b3bba.webp)

Esercizio evergreen: Razionali

![Image on page 51, not described yet](images/968ff38e2c51.webp)

![Image on page 51, not described yet](images/b3792566f7f5.webp)

![Image on page 52, not described yet](images/8b49f8fbb0c7.webp)

![Image on page 52, not described yet](images/099620e4b0e9.webp)

### Container, interferenza, shallow/deep copy, distruttori e distruttori profondi, lifetime, array

In informatica, un *contenitore* è una classe o una struttura di dati le cui istanze sono collezioni di altri oggetti. In altre parole, memorizzano gli oggetti in modo organizzato, seguendo specifiche regole di accesso.

La dimensione del contenitore dipende dal numero di oggetti (elementi) che contiene. Le implementazioni sottostanti (ereditate) dei vari tipi di contenitore possono variare in termini di dimensioni, complessità e tipo di linguaggio, ma in molti casi offrono flessibilità nella scelta dell'implementazione giusta per ogni scenario.

Le strutture dati dei contenitori sono comunemente utilizzate in molti tipi di linguaggi di programmazione. I contenitori possono essere caratterizzati dalle seguenti tre proprietà:

- accesso, ovvero il modo di accedere agli oggetti del contenitore. Nel caso degli array, l'accesso avviene con l'indice dell'array. Nel caso delle pile, l'accesso avviene secondo l'ordine LIFO (last in,

```
    first out) e nel caso delle code secondo l'ordine FIFO (first in, first out);
-  storage, cioè il modo di memorizzare gli oggetti del contenitore;
```

- attraversamento, cioè il modo di attraversare gli oggetti del contenitore.

Le classi di contenitori devono implementare metodi simili a *CRUD* (create, read, update, delete) per fare quanto segue:

```
-  creare un contenitore vuoto (costruttore);
```

- inserire oggetti nel contenitore
- cancellare oggetti dal contenitore;

```
-  cancellare tutti gli oggetti del contenitore (clear);
```

- accedere agli oggetti del contenitore;
- accedere al numero di oggetti presenti nel contenitore (count).

I contenitori sono talvolta implementati insieme agli iteratori (oggetti che li scorrono)

Nella libreria STL ci sono vari tipi di contenitori (per comodità ben riportati):

1) Contenitori di sequenze

I contenitori di sequenze implementano strutture di dati a cui si può accedere in modo sequenziale.

- array: Array contiguo statico (modello di classe).
- vettore: Array contiguo dinamico (modello di classe)
- deque: Coda a doppia estremità (modello di classe)
- forward\_list: Elenco collegato singolarmente (modello di classe)
- list: Lista doppiamente collegata (modello di classe)

2) Contenitori associativi

I contenitori associativi implementano strutture di dati ordinati che possono essere ricercati rapidamente (complessità O(log n)).

- Set: Collezione di chiavi uniche, ordinate per chiavi
- (modello di classe)
- Mappa: Collezione di coppie chiave-valore, ordinate per chiavi, le chiavi sono uniche (modello di classe).
- multiset: Collezione di chiavi, ordinate per chiavi (modello di classe).
- multimap: Raccolta di coppie chiave-valore, ordinate per chiavi (modello di classe)

3) Contenitori associativi non ordinati

I contenitori associativi non ordinati implementano strutture di dati non ordinati (hashed) che possono essere ricercati rapidamente (complessità O(1) ammortizzata, O(n) nel caso peggiore).

- unordered\_set: Collezione di chiavi uniche, con hash per chiavi. (modello di classe)
- unordered\_map: Collezione di coppie chiave-valore, hash per chiavi, le chiavi sono uniche. (modello di classe)
- unordered\_multiset: Collezione di chiavi, con hash per chiavi (modello di classe)
- unordered\_multimap: Collezione di coppie chiave-valore, hash per chiavi (modello di classe) 4) Adattatori di contenitori

Gli adattatori di contenitori forniscono un'interfaccia diversa per i contenitori sequenziali.

- stack: Adatta un contenitore per fornire stack (struttura dati LIFO) (modello di classe).
- coda: Adatta un contenitore per fornire una coda (struttura dati FIFO) (modello di classe).
- priority\_queue: Adatta un contenitore per fornire una coda di priorità (modello di classe).

Possiamo usare queste conoscenze per espandere la classe *bolletta* aggiungendo funzionalità da container (rimozione/aggiunta telefonata, verifica se vuoto, ecc.):

![Image on page 53, not described yet](images/3195d7bf425a.webp)

Proviamo a creare una *linked list,* struttura dati evergreen.

Una linked list è una struttura di dati lineare, in cui gli elementi non sono memorizzati in posizioni di memoria contigue. Gli elementi di un elenco collegato sono collegati mediante puntatore.

In parole povere, un elenco collegato è costituito da nodi in cui ogni nodo contiene un campo dati e un riferimento (link) al nodo successivo dell'elenco.

![Image on page 54, not described yet](images/8aed935ef820.webp)

![Image on page 54, not described yet](images/650b0cd58d27.webp)

![Image on page 55, not described yet](images/ec7466f083f1.webp)

![Image on page 55, not described yet](images/c6764f62abdd.webp)

![Image on page 55, not described yet](images/9eda60140564.webp)

Attenzione:

Aggiungi\_Telefonata() e Togli\_Telefonata() possono provocare side-effects alla bolletta di invocazione.

![Image on page 56, not described yet](images/0694cf6793ce.webp)

![Image on page 56, not described yet](images/d532f819f247.webp)

Si porta all’attenzione del lettore quello che succede qui sotto: il problema dell’aliasing.

L'aliasing dei puntatori è un tipo di dipendenza nascosta dai dati che può verificarsi in C, C++ o in qualsiasi altro linguaggio che utilizza i puntatori per gli indirizzi degli array nelle operazioni aritmetiche. I dati dell'array identificati dai puntatori in C possono sovrapporsi, perché il linguaggio C pone pochissime restrizioni sui puntatori. Due puntatori apparentemente diversi possono puntare a posizioni di memoria dello stesso array (aliasing). Di conseguenza, quando si eseguono calcoli basati su loop utilizzando i puntatori, possono verificarsi dipendenze dai dati, poiché i puntatori possono potenzialmente puntare a regioni della memoria che si sovrappongono.

Tuttavia, affinché la vettorizzazione abbia luogo, il compilatore deve dimostrare che non sono possibili dipendenze di dati (sovrapposizioni). Questo è difficile da fare quando si usano i puntatori, il che significa che il compilatore è spesso costretto a essere conservativo sulla vettorizzazione. (Fortran 90/95 è meno vulnerabile a questo problema perché un puntatore deve essere esplicitamente associato a una variabile di destinazione di dimensioni note prima di poter essere utilizzato).

A titolo di esempio, si consideri la seguente funzione C. È sicuro vettorializzare il ciclo for?

```
void compute(double *a, double *b, double *c) {
     for (i=1; i<N; i++) {
          a[i] = b[i] + c[i];
```

A prima vista, questo sembra essere un ciclo semplice, facilmente vettorializzabile e senza apparenti dipendenze dai dati. Tuttavia, cosa succederebbe se lo invocassimo come segue: */\* Dati gli array p e q \*/*

```
compute(p, p-1, q);
```

Nella nostra funzione compute(), i puntatori a e b si riferiscono entrambi a regioni sovrapposte di p. In effetti, b è solo p sfalsato di un indice di array. L'i-esimo elemento di a corrisponde all'i-esimo elemento di p. L'i-esimo elemento di b corrisponde (e funge da alias) all'i-1esimo elemento di p. Di conseguenza, possiamo sostituire questi valori e costruire un ciclo equivalente:

```
     for (i=1; i<N; i++) {
          p[i] = p[i-1] + q[i];
     }
```

È ora evidente che il ciclo ha una dipendenza di lettura e scrittura. Come abbiamo visto in precedenza, ciò significa che il ciclo non è vettoriale.

I puntatori rendono chiaramente più difficile il lavoro del compilatore nel dedurre la presenza di potenziali dipendenze, a causa dell'effetto aliasing. Come vedremo in una sezione successiva sui suggerimenti (o garanzie) del compilatore, il programmatore può risolvere questo problema contrassegnando il codice con la parola chiave *restrict*, per assicurare al compilatore che gli argomenti dei puntatori non si riferiscano mai a regioni di memoria sovrapposte.

I compilatori moderni sono spesso intelligenti per i cicli semplici come quello sopra descritto. Possono interrogare l'indirizzo iniziale e l'indirizzo finale (ad esempio, a\[1\] e a\[N-1\], e b\[1\] e b\[N-1\], ecc. Il compilatore Intel può persino produrre codice "multiversione" contenente sia versioni vettorizzate che non vettorizzate del ciclo, consentendo di scegliere la variante corretta in fase di esecuzione in base ai valori di input! Tuttavia, se ci sono troppe manipolazioni nell'indicizzazione (ad esempio, a\[i+j\]), i compilatori non cercheranno di approfondire l'analisi e non vettorizzeranno il ciclo.

Sull’esempio del prof:

![Image on page 57, not described yet](images/2fd480199aba.webp)

![Image on page 58, not described yet](images/ae728fd08805.webp)

![Image on page 58, not described yet](images/57d6830b749c.webp)

Chiaro quindi come l’aliasing abbia due cause:

1) condivisione di memoria

2) funzioni con side effects

L’assegnazione standard esegue una *shallow copy*, cioè copiare tutti i valori del campo A che si vuole copiare e anche il suo tipo primitivo. La stessa cosa esegue il costruttore di copia standard.

Le shallow copy duplicano il meno possibile. Una copia superficiale di una collezione è una copia della struttura della collezione, non degli elementi. Con una copia superficiale, due collezioni condividono i singoli elementi.

Una soluzione a questo è la *deep copy*, in grado di duplicare non solo la struttura ma anche ogni singolo elemento (dati). Non si dipende dalla variabile, ma ci si mette di più ed è più costoso.

Segue un esempio su due variabili A e B.

Shallow:

![Image on page 59, not described yet](images/99a8bca17bf7.webp)

Le variabili A e B si riferiscono ad aree di memoria diverse, ma quando B viene assegnata ad A le due variabili si riferiscono alla stessa area di memoria. Le modifiche successive al contenuto di una delle due variabili si riflettono immediatamente sul contenuto dell'altra, poiché ne condividono il contenuto. Deep:

![Image on page 59, not described yet](images/d2a939422cb4.webp)

Le variabili A e B si riferiscono ad aree di memoria diverse, quando B viene assegnata ad A i valori dell'area di memoria a cui punta A vengono copiati nell'area di memoria a cui punta B. Le modifiche successive al contenuto di una delle due variabili rimangono uniche per A o B; il contenuto non viene condiviso. In questo contesto

- si ridefinisce l’operatore di assegnazione (*assegnazione profonda*) per copiare struttura e contenuto, assegnando di copia.

Nella classe *bolletta*:

![Image on page 59, not described yet](images/b974475edfa1.webp)

Ora dobbiamo *copiare* e *distruggere* elemento per elemento (versioni *iterative e ricorsive*):

![Image on page 59, not described yet](images/5ccaa03ea63a.webp)

![Image on page 60, not described yet](images/c6da7381c18f.webp)

![Image on page 60, not described yet](images/537920457163.webp)

![Image on page 60, not described yet](images/b1c8e1b6a890.webp)

![Image on page 61, not described yet](images/acdf6fbc6420.webp)

Problema:

1) Viene puntata la memoria di first prima della sua assegnazione

Soluzione: si pulisce lo *heap* e si copia (ciò permette di evitare la copia di oggetti già presenti oppure, come qui, non ancora presenti)

![Image on page 61, not described yet](images/6aa663063983.webp)

Altro problema: *this* e l’oggetto di copia si riferiscono allo stesso contesto e si può avere un problema di interferenza dell’oggetto puntato.

![Image on page 61, not described yet](images/68622ed2896d.webp)

Soluzione:

![Image on page 61, not described yet](images/9b80fc712f16.webp)

In *bolletta*, il costruttore di copia viene così ridefinito:

![Image on page 61, not described yet](images/178a3ddd755a.webp)

![Image on page 62, not described yet](images/7f353ed21f4c.webp)

![Image on page 62, not described yet](images/f05f3b8a56da.webp)

Con il seguente output:

![Image on page 62, not described yet](images/e1bede6b0c4f.webp)

Cosa succede e perché dà questo output?

![Image on page 62, not described yet](images/7adb3f2e2ea3.webp)

![Image on page 63, not described yet](images/261a8df101fc.webp)

![Image on page 63, not described yet](images/b08437644c69.webp)

![Image on page 63, not described yet](images/06e7f7a4df2a.webp)

![Image on page 64, not described yet](images/11ba3d8bfe93.webp)

Due problemi:

**1)** Memoria di *resto* e *selezionate* non è deallocata

**2)** *return selezionate:* oggetto ritornato costruito di copia, la memoria non viene deallocata

Si introduce il concetto di *lifetime* di un oggetto (vita). Ciò è molto utile per gli oggetti che devono essere eliminati (*garbage collection*).

Durante la creazione di un oggetto, è necessario stabilire la sua posizione in memoria, prima di inizializzarlo. Inizializzare significa inserire un valore nella posizione. La vita di un oggetto inizia subito dopo l'inizializzazione. Quando un oggetto muore, la sua posizione (memoria), che l'oggetto occupava, viene rilasciata e quindi il computer viene spento o la memoria viene occupata (utilizzata) da un altro oggetto. Rilasciare una memoria significa rendere non valido l'identificatore o il puntatore che la occupava. La vita di un oggetto termina quando la sua memoria viene rilasciata.

È necessario un certo tempo per creare un oggetto. È necessario un certo tempo per uccidere un oggetto. Quando si parla di un oggetto, sono coinvolte due cose: la posizione, che è la memoria, e il valore. Il significato di durata e di durata della memorizzazione sono simili, ma la durata è vista più dal punto di vista della posizione che dal punto di vista del valore. La durata della memorizzazione è il tempo che intercorre tra il momento in cui un luogo viene associato a un oggetto e il momento in cui il luogo viene dissociato dall'oggetto.

![Image on page 65, not described yet](images/023a14581415.webp)

Le variabili che rimangono *per* *tutta la durata di un programma* sono le variabili statiche, *che* *rimangono sullo stack* *staticamente*.

Il *tempo di vita delle variabili* è quello riportato. (utile perché serve a capire la logica dei costruttori e distruttori dopo).

Ora, introduciamo uno dei concetti fondamentali di P2: i distruttori.

Il distruttore è una funzione membro dell'istanza che viene invocata automaticamente ogni volta che un oggetto sta per essere distrutto. In altre parole, un distruttore è l'ultima funzione che viene richiamata prima che un oggetto venga distrutto.

- Anche il distruttore è una funzione membro speciale, come il costruttore. Il distruttore distrugge gli oggetti della classe creati dal costruttore.
- Il distruttore ha lo stesso nome del nome della classe preceduto dal simbolo tilde (~) (Alt+0256 in Windows, \<Alt-Gr\> + ì oppure *Pagina Giù* su Linux con layout italiano)
- Non è possibile definire più di un distruttore.
- Il distruttore è solo un modo per distruggere l'oggetto creato dal costruttore. Pertanto, il distruttore non può essere sovraccaricato.
- Il distruttore non richiede alcun argomento né restituisce alcun valore.
- Viene chiamato automaticamente quando l'oggetto esce dall'ambito.
- Il distruttore libera lo spazio di memoria occupato dagli oggetti creati dal costruttore.
- Nel distruttore, gli oggetti vengono distrutti al contrario della loro creazione.

Se l'oggetto viene creato usando new o il costruttore usa new per allocare memoria che risiede nell'heap o nel free store, il distruttore deve usare delete per liberare la memoria.

Come per i costruttori, esiste *sempre* il distruttore standard: l’invocazione procede *nell’ordine inverso* *rispetto alla dichiarazione dei campi*.

È accettabile il distruttore standard dentro bolletta? No, va ridefinito.

![Image on page 65, not described yet](images/8839cb113d82.webp)

*Fondamentale: regole dei distruttori*

![Image on page 66, not described yet](images/3eb5ee07ab34.webp)

![Image on page 66, not described yet](images/b757c5561478.webp)

![Image on page 67, not described yet](images/de3090b9e4e2.webp)

![Image on page 67, not described yet](images/ae4573d0fa15.webp)

![Image on page 68, not described yet](images/e31e8f2f06bd.webp)

Fondamentale il controllo di avere un puntatore valido:

![Image on page 68, not described yet](images/7343e12363f6.webp)

![Image on page 68, not described yet](images/f2df6ba062b2.webp)

Queste sono le premesse giuste per dei cosa stampa (con il flag *-fno-elide-constructors*).

Senza l’opzione produce un output diverso.

![Image on page 69, not described yet](images/98cf642d2ea1.webp)

![Image on page 69, not described yet](images/975d8feb0545.webp)

![Image on page 69, not described yet](images/91f539f35a74.webp)

![Image on page 70, not described yet](images/51a4013ccaea.webp)

Attenzione alla *rule of three* della modellazione di una classe:

- distruttore
- costruttore di copia
- operatore di assegnazione (con parametro const T&)

Breve parentesi sugli *array*:

Un array è una struttura di dati che contiene un gruppo di elementi. In genere questi elementi sono tutti dello stesso tipo di dati, come ad esempio un numero intero o una stringa. Gli array sono comunemente utilizzati nei programmi informatici per organizzare i dati in modo che un insieme di valori correlati possa essere facilmente ordinato o ricercato.

Esistono due tipi principali di array: gli array statici e gli array dinamici.

Gli array statici vengono creati sullo stack e hanno una durata automatica: non è necessario gestire manualmente la memoria, ma vengono distrutti al termine della funzione in cui si trovano. Hanno necessariamente una dimensione fissa al momento della compilazione: *int foo\[10\];*

Gli array creati con l'operatore new\[\] hanno una durata di memoria dinamica e sono memorizzati sull'heap (tecnicamente il "free store"). In fase di esecuzione possono avere qualsiasi dimensione, ma è necessario allocarli e liberarli da soli, poiché non fanno parte dello stack frame:

```
int* foo = new int[10];
delete[] pippo;
```

Anch’essi, chiaramente, devono avere operazioni di costruzione e distruzione.

![Image on page 71, not described yet](images/0aabea6413bb.webp)

Un esempio in codice:

![Image on page 71, not described yet](images/1c6df25d525e.webp)

### Dichiarazioni di classi, friend, nested classes, iteratori ed esempi

Da un punto di vista di programmazione ad oggetti, si intende nascondere la parte privata della dichiarazione di C all’utente finale.

![Image on page 71, not described yet](images/4ff96440d7d1.webp)

Quanto segue sarebbe una dichiarazione incompleta della classe, con un *handle*/*puntatore* ad essa pronta per l’uso:

![Image on page 71, not described yet](images/65b6c6b4ef63.webp)

![Image on page 72, not described yet](images/8eabdb16b43a.webp)

Una classe C può dichiarare ed usare puntatori e riferimenti ad una classe D che viene meramente dichiarata (messa lì, ma poi dovrà essere definita). Tale pratica è la *dichiarazione incompleta* della classe *D*.

![Image on page 72, not described yet](images/59ff10d707da.webp)

L’esempio d’uso è quindi avere un puntatore, per il momento, alla classe che ci interessa privata:

![Image on page 72, not described yet](images/5b82f70105bd.webp)

![Image on page 73, not described yet](images/f6d2c15c7cbe.webp)

![Image on page 73, not described yet](images/08a5321ce7e0.webp)

Quanto presentato non è proprio la scelta migliore; ci potrebbero essere problemi di interferenza (codice riportato). Sarà quindi necessario ridefinire adeguatamente assegnazione, costruttore di copia e distruttore di *orario*.

![Image on page 73, not described yet](images/63100b2aeb10.webp)

Attenzione al comportamento dell’operatore di stampa: deve usare un campo privato e addirittura per valore:

![Image on page 73, not described yet](images/f74551a10351.webp)

Perché si avrebbe un problema?

Il primo parametro è uno stream. Poiché non si ha accesso all'oggetto *stream* (non è possibile modificarlo), questi non possono essere operatori membri, ma devono essere esterni alla classe. Pertanto, devono accessi come *friend* della classe o avere accesso a un metodo pubblico che esegua lo streaming per voi. È inoltre consuetudine che questi oggetti restituiscano un riferimento a un oggetto stream, in modo da poter concatenare le operazioni di stream.

Non è possibile farlo come funzione membro, perché il parametro implicito this è il lato sinistro dell'operatore \<\<.

Una *funzione friend* in C++ è una funzione dichiarata al di fuori di una classe, ma in grado di accedere ai membri privati e protetti della classe. Nella programmazione possono verificarsi situazioni in cui si desidera che due classi condividano i loro membri. Questi membri possono essere membri di dati, funzioni di classe o modelli di funzione.

![Image on page 74, not described yet](images/4ede2c898baf.webp)

*Accesso alle classi annidate/Nested classes access*

Lo standard C++ del 2003 cita che: “I membri di una classe annidata non hanno un accesso speciale ai membri di una classe racchiusa, né alle classi o alle funzioni che hanno concesso l'amicizia a una classe racchiusa; devono essere rispettate le consuete regole di accesso. I membri di una classe racchiusa non hanno accesso speciale ai membri di una classe annidata; devono essere rispettate le consuete regole di accesso”

In C++ 98 si ha che: “I membri di una classe annidata non hanno un accesso speciale ai membri di una classe racchiusa, né alle classi o alle funzioni che hanno concesso l'amicizia a una classe racchiusa; devono essere rispettate le consuete regole di accesso.”

Da C++ 11: “Una classe annidata è un membro e come tale ha gli stessi diritti di accesso di ogni altro membro della classe. I membri di una classe annidata non hanno un accesso speciale ai membri di una classe racchiusa, né alle classi o alle funzioni che hanno concesso l'amicizia a una classe racchiusa; devono essere rispettate le consuete regole di accesso”

Le regole di accesso specificano anche che: “Un membro di una classe può anche accedere a tutti i nomi per cui la classe ha accesso”

In conclusione: i membri come *friend* accedono agli oggetti privati quando dichiarati come tali ed altri oggetti della classe.

Normalmente, la relazione di amicizia non è simmetrica e non è transitiva (quindi *deve essere dichiarata* dalla classe contenuta (iteratore) rispetto alla classe container (contenitore)).

Parliamo ora degli iteratori, che servono a scorrere ed accedere agli elementi di una collezione.

Gli iteratori vengono utilizzati per puntare agli indirizzi di memoria dei contenitori STL. Sono utilizzati principalmente nelle sequenze di numeri, caratteri ecc. Riducono la complessità e il tempo di esecuzione del programma.

Vari tipi di iteratori sono spesso forniti tramite l'interfaccia di un contenitore. Sebbene l'interfaccia e la semantica di un dato iteratore siano fisse, gli iteratori sono spesso implementati in termini di strutture sottostanti all'implementazione di un contenitore e sono spesso strettamente accoppiati al contenitore per consentire la semantica operativa dell'iteratore. Un iteratore esegue la traversata e dà accesso agli elementi dei dati in un contenitore, ma non esegue l'iterazione.

Applicandolo al nostro esempio, abbiamo bisogno di variabili che puntano ai vari oggetti dei vari contenitori definiti:

![Image on page 75, not described yet](images/1c31a28b4f45.webp)

Segue la classe *iteratore* che ha come oggetti gli indici dei nodi della classe *contenitore*.

![Image on page 75, not described yet](images/01ead4590408.webp)

Problema: *nodo* ed i suoi membri non sono accessibili dall’esterno.

![Image on page 76, not described yet](images/e8d29064a09a.webp)

![Image on page 76, not described yet](images/f9df759059ae.webp)

![Image on page 76, not described yet](images/310ce3142a92.webp)

![Image on page 77, not described yet](images/7d9823676a3c.webp)

Esempi utili della creazione della classe *iterator*: i metodi di accesso all’inizio (begin()) e fine (end()) rispetto agli elementi.

![Image on page 77, not described yet](images/053967a4f52d.webp)

![Image on page 77, not described yet](images/0d9e641f1db4.webp)

![Image on page 78, not described yet](images/d0baa52b0991.webp)

![Image on page 78, not described yet](images/6d04dfc74dd1.webp)

![Image on page 79, not described yet](images/a4f538b668e8.webp)

![Image on page 79, not described yet](images/9f9feea8fd1f.webp)

![Image on page 79, not described yet](images/af588e559018.webp)

![Image on page 80, not described yet](images/9978f7dba153.webp)

*telefonata& operator\*(telefonata& t, int n) //OPERATORE \**

```
{
    orario aux;
    aux = t.Inizio() + orario(0, 0, n);
    t.fine = aux;
    return t;
}
```

Prima di descrivere l’operatore di selezione (-\>), descriviamo l’operatore prefisso e l’operatore postfisso *con relativo overloading*:

L'operatore di postfisso decremento significa che l'espressione viene valutata prima utilizzando il valore originale della variabile e poi la variabile viene decrementata (diminuita). L'operatore di incremento del prefisso significa che la variabile viene prima incrementata e poi l'espressione viene valutata utilizzando il nuovo valore della variabile.

In Pre-incremento/Decremento e Post-incremento/Decremento, la differenza si basa solo su un parametro fittizio nella funzione sovraccaricata. *operator++() =\> Incremento prefisso* *operator--() =\> Decremento prefisso* *operator++(int) =\> Incremento postfisso* *operatore--(int) =\> Decremento postfisso*

Un esempio concreto (classe Point):

```
// increment_and_decrement1.cpp
```

*class Point*

*public:*

```
   // Declare prefix and postfix increment operators.
   Point& operator++();       // Prefix increment operator.
   Point operator++(int);     // Postfix increment operator.
   // Declare prefix and postfix decrement operators.
   Point& operator--();       // Prefix decrement operator.
   Point operator--(int);     // Postfix decrement operator.
   // Define default constructor.
   Point() { _x = _y = 0; }
   // Define accessor functions.
   int x() { return _x; }
   int y() { return _y; }
```

*private:* *int \_x, \_y;*

```
};
// Define prefix increment operator.
```

*Point& Point::operator++()*

```
{
   _x++;
   _y++;
   return *this;
}
// Define postfix increment operator.
```

*Point Point::operator++(int)*

```
{
   Point temp = *this;
   ++*this;
   return temp;
}
// Define prefix decrement operator.
```

*Point& Point::operator--()*

```
{
   _x--;
   _y--;
   return *this;
}
// Define postfix decrement operator.
```

*Point Point::operator--(int)*

```
{
   Point temp = *this;
   --*this;
   return temp;
}
int main()
{
}
```

Tornando a noi, *l’operatore di selezione* ritorna un puntatore ad una classe (oppure un oggetto di una classe per cui è stato ridefinito -\>.

![Image on page 82, not described yet](images/7de7a1e9a43d.webp)

*telefonata& bolletta::iteratore::operator-\>(bolletta::iteratore it) const*

```
{
    return (it.p)->info;
}
```

*telefonata\* bolletta::iteratore::operator\*(bolletta::iteratore it) const*

```
{
    return &(it.p)->info;
}
```

![Image on page 82, not described yet](images/660b192a56c9.webp)

![Image on page 83, not described yet](images/98b67394939e.webp)

Answer:

Questi metodo sono di “lettura/scrittura”; conseguentemente, non per forza il tipo sotto deve essere const, devono solo leggerlo e avremo un riferimento const T&, essendo passato per riferimento.

![Image on page 83, not described yet](images/42b2a1df7672.webp)

![Image on page 84, not described yet](images/d2a9dd019bb1.webp)

![Image on page 85, not described yet](images/86810dbe314d.webp)

![Image on page 85, not described yet](images/f711c33103d4.webp)

![Image on page 86, not described yet](images/0a58053e15dc.webp)

![Image on page 86, not described yet](images/2b7db8cd271f.webp)

Visti questi due esercizi, prendiamo un cosa-stampa:

![Image on page 86, not described yet](images/2c27c53ecc91.webp)

![Image on page 86, not described yet](images/92d674758956.webp)

Ci facciamo una domanda → Le copie profonde sono davvero una soluzione ottimale?

Sono una soluzione costosa, talvolta inutile.

![Image on page 87, not described yet](images/a63dc65b962b.webp)

![Image on page 87, not described yet](images/9c6769af7b02.webp)

![Image on page 87, not described yet](images/8bcae6e15435.webp)

![Image on page 88, not described yet](images/ad663efb6069.webp)

Problemi vari delle deep copy:

- Se la struttura dati da copiare può avere dei cicli, un'implementazione di copia profonda deve tenere traccia degli oggetti già copiati per evitare una copia infinita.
- Se non creiamo la copia profonda in modo corretto, la copia punterà all'originale, con conseguenze disastrose (puntatori nulli, oggetti deallocati, pesante computazionalmente se il puntatore nullo è dopo molti elementi, ad esempio).

È quindi utile tenere traccia della vita degli oggetti. Un modo

![Image on page 88, not described yet](images/a5ee2edd50ef.webp)

di farlo è la *reference counting*.

Spesso è difficile tracciare manualmente la vita di un oggetto.

Questo è particolarmente vero quando l'oggetto viene utilizzato ampiamente nel programma. Sarebbe utile avere una gestione della durata di vita in qualche modo automatica.

Una volta terminato l'utilizzo dell'oggetto, questo dovrebbe essere eliminato. Il reference counting è una di queste tecniche.

Questo metodo consiste semplicemente nel mantenere un contatore aggiuntivo insieme a ogni oggetto creato. Il contatore è il numero di riferimenti che esistono all'oggetto, nel caso del C/C++ quanti puntatori fanno riferimento a questo oggetto. Ogni volta che un puntatore viene copiato, il contatore viene incrementato e ogni volta che un puntatore esce dallo scope o viene resettato, il contatore viene decrementato. Quando il conteggio raggiunge lo zero, l'oggetto viene cancellato, poiché non viene più utilizzato.

Quindi:

Si incapsula in una classe il puntatore nodo\* e si ridefinisce assegnazione, costruttore di copia e distruttore. Si definisce un cosiddetto *smart pointer*, i quali dovranno essere dotati di una interfaccia pubblica che permette all’utente di utilizzarli come fossero puntatori ordinari.

Uno Smart Pointer è una classe wrapper su un puntatore con un operatore come \* e -\> overloaded entrambi. Gli oggetti della classe Smart Pointer hanno l'aspetto di normali puntatori. Ma, a differenza dei 88 normali puntatori, possono deallocare e liberare la memoria dell'oggetto distrutto. (essi sono implementati da C++ 11).

L'idea è di prendere una classe con un puntatore, un distruttore e operatori sovraccaricati come \* e -\>. Poiché il distruttore viene chiamato automaticamente quando un oggetto esce dall'ambito, la memoria allocata dinamicamente viene automaticamente cancellata (o il conteggio dei riferimenti può essere decrementato).

Ne esistono di vari tipi (nominati solo a scopo didattico, presenti ad esempio in un insieme di librerie utili C++, come Boost):

- *unique\_ptr*. unique\_ptr memorizza un solo puntatore. È possibile assegnare un oggetto diverso rimuovendo l'oggetto corrente dal puntatore. Notate il codice sottostante. All'inizio, il puntatore unique\_pointer punta a P1. Ma poi si rimuove P1 e si assegna P2, per cui il puntatore ora punta a P2.
- *shared\_ptr*. Usando shared\_ptr, più di un puntatore può puntare a questo oggetto alla volta e manterrà un contatore di riferimenti usando il metodo use\_count().
- *weak\_ptr*. È molto più simile a shared\_ptr, ma non mantiene un contatore di riferimenti. In questo caso, un puntatore non avrà una posizione di forza sull'oggetto. Il motivo è che se più puntatori mantengono l'oggetto e chiedono altri oggetti, possono formare un deadlock.

### Tipi di dati C++, tipi di conversioni, tipi di cast, Template, template di classe, Friend e classi annidate

I tipi di dati di C++ sono i seguenti:

![Image on page 89, not described yet](images/86e8278ee465.webp)

Per esempio, vediamo i *tipi primitivi*, cioè tutti i tipi predefiniti:

![Image on page 90, not described yet](images/b6d7ce095a2e.webp)

Seguono i *tipi integrali*, in grado di gestire tutte le quantità numeriche:

![Image on page 90, not described yet](images/418053140a81.webp)

Successivamente, i tipi a virgola mobile:

![Image on page 90, not described yet](images/8324f671f920.webp)

Spesso serve operare le conversioni di tipo, tale da poter passare facilmente da un tipo all’altro, di qualsiasi natura, per poter avere a che fare in modo vero e proprio con oggetti.

![Image on page 91, not described yet](images/c306ccfc6eac.webp)

La conversione implicita è normalmente una semplice inizializzazione, tale che compili:

![Image on page 91, not described yet](images/5d64f96ff74a.webp)

Vediamo le varie conversioni implicite (safe/castless conversions) (notare che il puntatore generico è void\*)

![Image on page 91, not described yet](images/335831d4a8ca.webp)

![Image on page 91, not described yet](images/ccffb5af39c9.webp)

![Image on page 91, not described yet](images/454b499efd10.webp)

![Image on page 91, not described yet](images/d1eded292447.webp)

![Image on page 91, not described yet](images/025eb7ae3846.webp)

![Image on page 91, not described yet](images/4c20b6b31b2c.webp)

![Image on page 91, not described yet](images/f9f52ede3215.webp)

![Image on page 91, not described yet](images/1d2fc2407ff4.webp)

Esistono due tipi di conversioni: quelle *narrow* (strette) e quelle *wide* (larghe).

- Una conversione wide modifica un valore in un tipo di dati che può consentire qualsiasi valore possibile dei dati originali. Le conversioni di ampliamento conservano il valore di partenza, ma possono modificarne la rappresentazione. Ciò si verifica se si converte da un tipo integrale a Decimale o da Char a String.
- Una conversione narrow cambia un valore in un tipo di dati che potrebbe non essere in grado di contenere alcuni dei valori possibili. Ad esempio, un valore frazionario viene arrotondato quando viene convertito in un tipo integrale e un tipo numerico convertito in booleano viene ridotto a Vero o Falso.

![Image on page 92, not described yet](images/791aa5da8646.webp)

Altri tipi di cast:

![Image on page 92, not described yet](images/2da85c7576bb.webp)

![Image on page 93, not described yet](images/a51e3109735f.webp)

Prima di introdurre il caso d’uso dei template, prendiamo l’esempio di una funzione che ritorna il minimo tra due variabili di un tipo che ammette il test booleano *operator\<*.

![Image on page 93, not described yet](images/0ba8574542eb.webp)

![Image on page 93, not described yet](images/42414899a37c.webp)

![Image on page 94, not described yet](images/cc13823bbdc9.webp)

Il paradigma è quello della programmazione generica; creare degli algoritmi con dei tipi che saranno specificati successivamente (types-to-be-specified-later) e poi istanziati (instantiated).

Qui arrivano i *template*, letteralmente dei modelli.

Un template è uno strumento semplice ma molto potente in C++. L'idea semplice è quella di passare il tipo di dati come parametro, in modo da non dover scrivere lo stesso codice per tipi di dati diversi. Ad esempio, una società di software potrebbe aver bisogno di ordinare() per diversi tipi di dati. Invece di scrivere e mantenere più codici, possiamo scrivere un solo sort() e passare il tipo di dati come parametro.

Il C++ aggiunge due nuove parole chiave per supportare i modelli: 'template' e 'typename'. La seconda parola chiave può sempre essere sostituita dalla parola chiave 'class'.

Ci può essere il tipo a cui si riferisce/che modella il template → istanziazione esplicita oppure potrebbe essere implicito → istanziazione implicita

![Image on page 94, not described yet](images/dc1e620b1c06.webp)

![Image on page 95, not described yet](images/0bc45ae594fe.webp)

![Image on page 95, not described yet](images/1424d6d749e8.webp)

Importante anche l’algoritmo di deduzione dei template e le successive tipologie di conversione operate caso per caso (segue).

![Image on page 96, not described yet](images/fff85164de93.webp)

![Image on page 96, not described yet](images/3127019205f6.webp)

![Image on page 97, not described yet](images/fdf88fc5194b.webp)

![Image on page 97, not described yet](images/e3627b10c405.webp)

![Image on page 98, not described yet](images/64f2d59d19c9.webp)

Come compilare un template:

- Compilazione per inclusione: Definizione del template in un “header file” che deve sempre essere incluso dal codice che necessita di istanziare il template. Non vi è quindi il concetto di compilazione separata di un template.

Problemi:

1) No information hiding → No soluzione

2) Istanze multiple del template → Dichiarazioni esplicite di istanziazione (tipo a cui si riferirà l’intero template)

![Image on page 98, not described yet](images/c06047e431c8.webp)

Per evitare di istanziare implicitamente i template, esiste l’apposito flag:

![Image on page 99, not described yet](images/95d5debd4079.webp)

![Image on page 99, not described yet](images/68af904d01c2.webp)

- Compilazione per separazione: Dichiarazione del template separata dalla sua definizione. Era fattibile attraverso la keyword *export*, oggi non supportata dai compilatori.

Per analizzare il comportamento di template di classe, dunque un intera classe parte di template, prendiamo l’esempio della struttura dati queue/coda.

Una coda è definita come una struttura di dati lineare che è aperta a entrambe le estremità e le operazioni vengono eseguite in ordine First In First Out (FIFO).

Definiamo una coda come un elenco in cui tutte le aggiunte all'elenco vengono effettuate a un'estremità e tutte le cancellazioni dall'elenco vengono effettuate all'altra estremità. L'elemento che viene spinto per primo nell'ordine, l'operazione viene eseguita per prima su di esso.

Se, come si vede di seguito, volessimo usare sia code di interi che code di stringhe, senza i template avremmo bisogno di due classi separate.

![Image on page 100, not described yet](images/eb32444f7dfb.webp)

Qui si ha la potenza del template, con l’uso del *generic*o tipo *T*, tale da poter creare un container con qualsiasi tipo possibile. Di seguito, le caratteristiche che ognuno di questi deve avere:

![Image on page 100, not described yet](images/94171b49163f.webp)

![Image on page 100, not described yet](images/258e746421f0.webp)

![Image on page 100, not described yet](images/f26b9448e62d.webp)

Proseguiamo nella scrittura del template Queue\<T\>:

![Image on page 101, not described yet](images/aa72c6ee3d82.webp)

Nella dichiarazione o definizione di un template (di classe o di funzione), possono comparire sia nomi di istanze di template di classe sia nomi di template di classe.

![Image on page 101, not described yet](images/90d7d73691ff.webp)

NB: Il compilatore genera una istanza di un template (di classe o funzione) solo quando è necessario. Ad esempio, il compilatore non genera l’istanza Queue\<int\> quando incontra le due seguenti occorrenze del nome dell’istanza:

![Image on page 101, not described yet](images/f846055dfaa1.webp)

![Image on page 102, not described yet](images/2f0593d88b22.webp)

![Image on page 102, not described yet](images/7840b6b06e24.webp)

In un template di classe, è possibile definire metodi inline:

![Image on page 102, not described yet](images/480ea94a35b8.webp)

La definizione esterna di un metodo di template richiede come sintassi:

![Image on page 102, not described yet](images/5aa8d7e867aa.webp)

![Image on page 102, not described yet](images/65b2aa0383f1.webp)

Un metodo di un template di classe è un template di funzione. Esso non viene istanziato quando viene istanziata la classe ma *se e solo se* il programma usa effettivamente quel metodo.

![Image on page 103, not described yet](images/f429c1e1a50d.webp)

![Image on page 103, not described yet](images/2eaafd366e9d.webp)

![Image on page 103, not described yet](images/6cf675c281ec.webp)

Viene fatto vedere che per lanciare un errore si può usare *std::cerr*.

Stream di errore standard (cerr): cerr è lo stream di errore standard che viene utilizzato per emettere gli 103 errori. È un'istanza della classe ostream. Poiché lo stream di errore cerr non è bufferizzato, viene utilizzato quando è necessario visualizzare immediatamente il messaggio di errore e non lo si memorizza per visualizzarlo in seguito. L'oggetto della classe ostream rappresenta il flusso di errore standard orientato a caratteri stretti (di tipo char).

La "c" in cerr si riferisce a "carattere" e 'err' significa "errore", quindi cerr significa "errore di carattere". È sempre buona norma utilizzare cerr per visualizzare gli errori.

- Compilazione per inclusione del template di classe

![Image on page 104, not described yet](images/188f26683cfc.webp)

![Image on page 104, not described yet](images/ccfe6ec37814.webp)

*Amicizie in template di classe*

1) Primo modo: le classi/funzioni friend non template (prendono tutte le istanze)

![Image on page 105, not described yet](images/cc6276c6b7b1.webp)

Essa possiede la seguente logica sintattica:

![Image on page 105, not described yet](images/6c32ac7e5a43.webp)

![Image on page 106, not described yet](images/6e056fc72fc5.webp)

**2)** Secondo modo: template di classe/funzione friend *non associato* (quindi, esterna dal template in uso rispetto alla classe considerata).

![Image on page 106, not described yet](images/6c3118d903ed.webp)

![Image on page 107, not described yet](images/2cb833c23c3f.webp)

É naturale associare ad ogni istanza di *QueueItem* una sola istanza amica della classe Queue, ovvero quella associata.

![Image on page 107, not described yet](images/8625f36240b7.webp)

Caso particolare: l’operatore di stampa.

Serve un amicizia con tutti i tipi considerati (tipo container e sottotipo ed operatore di stampa definito sul sottotipo):

![Image on page 107, not described yet](images/7df157edfbb2.webp)

![Image on page 108, not described yet](images/857619c438f1.webp)

![Image on page 108, not described yet](images/3c6f5ea299ff.webp)

*Campi dati statici in template di classe*

Un campo dati statico intero che funzioni da contatore globale degli oggetti *QueueItem* presenti nelle liste di tutti gli oggetti di una certa istanza di *Queue*.

![Image on page 108, not described yet](images/624b0174d32b.webp)

L’inizializzazione esterna ha come forma:

![Image on page 108, not described yet](images/944964c61296.webp)

![Image on page 108, not described yet](images/8db67b8a1c4c.webp)

![Image on page 109, not described yet](images/1bdb733497fe.webp)

![Image on page 109, not described yet](images/15137893c91f.webp)

In merito alle classi annidate, ora si fa riferimento allo stesso discorso di sopra, ma con i template di mezzo. Per esempio, annidiamo nella parte privata del template di classe *Queue* la definizione del template di 109 classe *QueueItem*. *QueueItem \<T\>* è un cosiddetto tipo implicito, in quanto non è un tipo completamente definito ma dipende implicitamente dai parametri di tipo *Queue \<T\>*.

![Image on page 110, not described yet](images/b4d542021507.webp)

![Image on page 110, not described yet](images/032b5d23d63f.webp)

![Image on page 111, not described yet](images/a8c0d585fea4.webp)

In alcuni casi, predichiarare (forward declarations) dei template non è permesso: specie quando si ha a che fare con l’operatore di stampa.

![Image on page 111, not described yet](images/8e19b7f86aa8.webp)

È possibile dichiarare argomenti predefiniti per un modello solo per la prima dichiarazione del modello. Se si vuole consentire agli utenti di inoltrare la dichiarazione di un template di classe, si deve fornire un header 111 di inoltro.

![Image on page 112, not described yet](images/2aa9087e412a.webp)

![Image on page 112, not described yet](images/ade592cd8a55.webp)

![Image on page 113, not described yet](images/183a17f9585c.webp)

![Image on page 113, not described yet](images/a87a64a5c24c.webp)

![Image on page 114, not described yet](images/df6e498bb20b.webp)

### C++ Libreria Standard, vector e metodi, contenitori,

### Ereditarietà, Static Binding, Basi, derivate, costruttori, operatori e loro definizione

Abbiamo introdotto i template non a caso: infatti caratterizziamo una serie di classi container e relativi iteratori. *La Standard Template Library (STL)* è un insieme di classi template del C++ per fornire strutture dati e funzioni comuni nella programmazione, come liste, stack, array e così via. È una libreria di classi contenitore, algoritmi e iteratori. È una libreria generalizzata e quindi i suoi componenti sono parametrizzati. La conoscenza delle classi template è un prerequisito per lavorare con STL.

STL ha 4 componenti:

- Algorithms (template di funzione)
- Containers (template di classe)
- Functions
- Iterators

Una buonissima documentazione su STL è data da: https://www.boost.org/sgi/stl/stl\_introduction.html https://cplusplus.com/reference/stl/ https://www.cppreference.com/Cpp\_STL\_ReferenceManual.pdf

Approfondiamo la classe più importante di STL: il *vector.*

I vectors sono uguali agli array dinamici, con la capacità di ridimensionarsi automaticamente quando un elemento viene inserito o cancellato, e la loro memorizzazione è gestita automaticamente dal contenitore. Gli elementi dei vettori sono collocati in una memoria contigua, in modo che sia possibile accedervi e attraversarli utilizzando gli iteratori. Nei vettori, i dati vengono inseriti alla fine. L'inserimento alla fine richiede un tempo differenziale, poiché a volte è necessario estendere l'array. La rimozione dell'ultimo elemento richiede solo un tempo costante, perché non avviene alcun ridimensionamento. L'inserimento e la cancellazione all'inizio o al centro richiedono un tempo lineare.

- begin() - Restituisce un iteratore che punta al primo elemento del vettore.
- end() - Restituisce un iteratore che punta all'elemento teorico successivo all'ultimo elemento del vettore.
- rbegin() - Restituisce un iteratore inverso che punta all'ultimo elemento del vettore (inizio inverso). Si sposta dall'ultimo al primo elemento
- rend() - Restituisce un iteratore inverso che punta all'elemento teorico che precede il primo elemento del vettore (considerato come fine inverso)
- cbegin() - Restituisce un iteratore costante che punta al primo elemento del vettore.
- cend() - Restituisce un iteratore costante che punta all'elemento teorico che segue l'ultimo elemento del vettore.
- crbegin() - Restituisce un iteratore costante inverso che punta all'ultimo elemento del vettore (inizio inverso). Si sposta dall'ultimo al primo elemento
- crend() - Restituisce un iteratore costante inverso che punta all'elemento teorico che precede il primo elemento del vettore (considerato come fine inverso).

![Image on page 115, not described yet](images/9119dca85d8b.webp)

Ci sono due modi di usare un *vector*: lo stile array ereditato dal C e lo stile STL più costoso del C++.

![Image on page 116, not described yet](images/8583525dc3e7.webp)

Accediamo agli elementi con l’operatore di subscripting (*operator\[\]*).

![Image on page 116, not described yet](images/6bfb2dfb50a7.webp)

![Image on page 116, not described yet](images/0736499eeb51.webp)

- Il costruttore *vector(size\_type*) costruisce un vector in cui gli elementi sono inizializzati con il costruttore di default.
- Il costruttore *vector (size\_type n, const T& t)* permette invece di specificare un valore iniziale *t* da cui sono costruiti di copia tutti gli elementi.

![Image on page 116, not described yet](images/fdd52790d40c.webp)

Vediamo tutti i metodi fondamentali di *vector*:

![Image on page 117, not described yet](images/b0644cb2e776.webp)

**1)** void push\_back(const T&): principale metodo di inserimento in coda ad un vector, inserendo l’elemento con il costruttore di copia

![Image on page 117, not described yet](images/0f7c77c6418c.webp)

La *size* non può differire tra più compilatori. La dimensione di un vettore è il numero di elementi che contiene, controllato direttamente dal numero di elementi inseriti nel vettore.

La *capacity* è la quantità di spazio totale di cui dispone il vettore. Sotto il cofano, un vettore utilizza semplicemente un array. La capacità del vettore è la dimensione dell'array. È sempre uguale o maggiore della dimensione. La differenza tra i due è il numero di elementi che si possono aggiungere al vettore prima che l'array debba essere riallocato.

![Image on page 117, not described yet](images/861e147ac998.webp)

La capacità non dovrebbe quasi mai interessare. Esiste per consentire alle persone con vincoli di prestazioni e di memoria molto specifici di fare esattamente ciò che vogliono.

Similmente, possiamo usare i vector per elaborare stringhe di file, anche separati da spazi, tab, enter:

![Image on page 118, not described yet](images/40982d60ab5f.webp)

Metodi già visti fin qui i successivi:

![Image on page 118, not described yet](images/9bc24db7a5c1.webp)

![Image on page 118, not described yet](images/359b05f15a0f.webp)

Questi sono gli *iteratori*.

Gli iteratori sono oggetti simili a puntatori che vengono utilizzati per iterare su una sequenza e manipolare gli elementi del contenitore. Il vantaggio dell'uso di un iteratore è che riduce le righe di codice a una sola istruzione, in quanto consente di manipolare gli array incorporati nell'STL usando i puntatori come iteratori. Un iteratore può essere costante o non costante/regolare.

Iteratori costanti/const\_iterator:

Un iteratore const punta a un elemento di tipo costante, il che significa che l'elemento a cui punta un iteratore const non può essere modificato. È comunque possibile aggiornare l'iteratore (cioè, l'iteratore può essere incrementato o decrementato, ma l'elemento a cui punta non può essere modificato). Può essere usato solo per l'accesso e non può essere usato per la modifica. Se si cerca di modificare il valore dell'elemento utilizzando l'iteratore const, viene generato un errore.

Iteratori regolari/iterator:

Un iteratore regolare o non const punta a un elemento all'interno del contenitore e può essere usato per modificare l'elemento a cui punta. Gli iteratori regolari svolgono un ruolo fondamentale nel collegare l'algoritmo ai contenitori e nella manipolazione dei dati memorizzati al loro interno. La forma più ovvia di iteratore regolare è il puntatore.

Un puntatore può puntare agli elementi di un array e può iterare attraverso di essi usando l'operatore di incremento (++). Ogni tipo di contenitore ha un tipo di iteratore regolare specifico, progettato per iterare i suoi elementi.

L’esempio che segue mostra una chiara differenza (sempre relativa all’accesso di un elemento che deve o non deve, come qui, essere const):

![Image on page 119, not described yet](images/9369c0875b79.webp)

![Image on page 119, not described yet](images/e47aa5d5f02b.webp)

Piccolo approfondimento per la deque: (Le code a doppia estremità/deque sono contenitori di sequenze con la caratteristica di espansione e contrazione su entrambe le estremità. Sono simili ai vettori, ma sono più efficienti in caso di inserimento e cancellazione di elementi. A differenza dei vettori, l'allocazione di memoria contigua può non essere garantita.

Le code a doppia estremità sono fondamentalmente un'implementazione della struttura dati coda a doppia estremità. Una struttura di dati a coda consente l'inserimento solo alla fine e la cancellazione dalla parte anteriore. È come una coda nella vita reale, in cui le persone vengono rimosse dalla parte anteriore e aggiunte dalla parte posteriore. Le code a doppia estremità sono un caso speciale di code in cui le operazioni di inserimento e cancellazione sono possibili a entrambe le estremità.

Le funzioni di deque sono le stesse di quelle dei vettori, con l'aggiunta delle operazioni di push e pop sia per il fronte che per il retro.

Le complessità temporali per l'esecuzione di varie operazioni su deque sono

- Accesso agli elementi - O(1)
- Inserimento o rimozione di elementi - O(N)
- Inserimento o rimozione di elementi all'inizio o alla fine- O(1))

Contenitori ad accesso casuale permettono di avanzare e retrocedere di un numero arbitrario di elementi in tempo costante.

![Image on page 120, not described yet](images/bffa99d2161b.webp)

Gli iterator normalmente scorrono gli elementi dei container; similmente, nei contenitori usiamo metodi come *empty()* e *size()*.

![Image on page 120, not described yet](images/d56f421f1b92.webp)

![Image on page 121, not described yet](images/17fc1bd52e08.webp)

![Image on page 121, not described yet](images/aa5d9a406027.webp)

Attenzione: Le operazioni di insert() a seconda dell’implementazione della classe vector, possono essere *inefficienti*.

![Image on page 121, not described yet](images/80c3eb79b307.webp)

![Image on page 121, not described yet](images/a21453b43662.webp)

È anche possibile diminuire la capacity di un vector con il metodo apposito *shrink\_to\_fit (diminuisci per* *incastrare).*

Altro metodo ben più utile ed usato di rimozione da un vector (distrugge l’ultimo elemento) è *void pop\_back()*.

![Image on page 122, not described yet](images/53002f934c29.webp)

![Image on page 122, not described yet](images/31501b995e34.webp)

Su tutti i contenitori sono definiti tutti gli operatori di confronto (==, !=, \<, \<=, \>, \>=)

Il metodo di inserimento *insert()* è disponibile nei suoi overloading per ogni contenitore.

Anche per tutti i contenitori sequenziali, è definita l’operazione di inserimento in coda *push\_back*.

![Image on page 122, not described yet](images/9e84e273e64e.webp)

Similmente, il metodo *void pop\_back()* per rimuovere l’ultimo elemento.

Qualsiasi elemento può essere rimosso con il metodo *erase()*.

![Image on page 122, not described yet](images/4970bfef3732.webp)

In ogni contenitore sequenziale possiamo accedere al primo ed all ultimo elemento con

```
const T& front() const;
const T& back() const;
```

L’overloading dell’operatore di subscripting \[\] è disponibile solo per vector e deque; per gli indici è preferibili usare il tipo *size\_type* per prendere l’elemento i-esimo (comunque, non usato da noi).

Ora parliamo del tipo *list*.

![Image on page 123, not described yet](images/c8f041e1a60f.webp)

Le list sono contenitori di sequenze che consentono l'allocazione di memoria non contigua. Rispetto ai vettori, l'elenco ha una traversata lenta, ma una volta trovata una posizione, l'inserimento e la cancellazione sono rapidi.

Normalmente, quando si parla di un elenco, si parla di un elenco doppiamente collegato. Per implementare un elenco collegato singolarmente, utilizziamo una lista forward.

Una parentesi computazionale tra i vari tipi di container (inserimenti nel mezzo, middle inserts):

![Image on page 123, not described yet](images/3585961ec0c6.webp)

![Image on page 123, not described yet](images/935559039a03.webp)

![Image on page 124, not described yet](images/377425d57e75.webp)

In generale: vector

- Memoria contigua.
- Prealloca lo spazio per gli elementi futuri, quindi richiede spazio extra oltre a quello necessario per gli elementi stessi.
- Ogni elemento richiede solo lo spazio per il tipo di elemento stesso (nessun puntatore extra).
- È possibile riallocare la memoria per l'intero vettore ogni volta che si aggiunge un elemento.
- Gli inserimenti alla fine sono costanti, in tempo ammortizzato, ma gli inserimenti altrove sono costosi O(n).
- Le cancellazioni alla fine del vettore sono a tempo costante, ma per il resto è O(n).
- È possibile accedere ai suoi elementi in modo casuale.
- Gli iteratori vengono invalidati se si aggiungono o rimuovono elementi dal vettore.
- È possibile accedere facilmente all'array sottostante se si ha bisogno di un array di elementi. list
- Memoria non contigua.
- Nessuna memoria preallocata. L'overhead di memoria per l'elenco stesso è costante.
- Ogni elemento richiede spazio extra per il nodo che lo contiene, compresi i puntatori agli elementi successivi e precedenti dell'elenco.
- Non è mai necessario riallocare la memoria per l'intero elenco solo perché si aggiunge un elemento.
- Gli inserimenti e le cancellazioni sono economici, indipendentemente dalla posizione nell'elenco.
- È economico combinare gli elenchi con lo splicing.
- Non è possibile accedere agli elementi in modo casuale, quindi raggiungere un elemento particolare dell'elenco può essere costoso.
- Gli iteratori rimangono validi anche quando si aggiungono o rimuovono elementi dall'elenco.
- Se avete bisogno di un array di elementi, dovrete crearne uno nuovo e aggiungervi tutti gli elementi, poiché non esiste un array sottostante.

In generale, si usa il vector quando non interessa il tipo di contenitore sequenziale che si sta usando, ma se si devono fare molti inserimenti o cancellazioni da e verso qualsiasi punto del contenitore che non sia la fine, è meglio usare list. Oppure, se si ha bisogno di un accesso casuale, è meglio usare vettori, non liste. A parte questo, ci sono naturalmente casi in cui si ha bisogno dell'uno o dell'altro in base all'applicazione, ma in generale queste sono buone linee guida.

Ora, la deque, tipicamente implementato come una strutta di dimensione fissa e come sorta di buffer circolare, data la sua natura. Le riallocazioni sono efficienti rispetto al vector.

![Image on page 125, not described yet](images/30cedc6bad7d.webp)

I contenitori associativi permettono di accedere ad un elemento mediante il valore dell’elemento stesso o di una parte di tale valore, cosiddetta *chiave* di accesso all’elemento. Le chiavi sono mantenute ordinate attraverso l’operatore di ordinamento *operator \<*.

Altri esempi di contenitori (citati, ma da noi mai usati):

![Image on page 125, not described yet](images/c05375339a85.webp)

![Image on page 126, not described yet](images/57a73fdf3aff.webp)

![Image on page 126, not described yet](images/5f505391ca4a.webp)

Nella stessa libreria STL sono definiti molti algoritmi generici efficienti, quali count(), equal(), search(), find(), reverse(), copy(), ecc.

L'header \<algorithm\> definisce un insieme di funzioni appositamente studiate per essere utilizzate su intervalli di elementi.

Un intervallo è una qualsiasi sequenza di oggetti a cui si può accedere tramite iteratori o puntatori, come un array o un'istanza di alcuni contenitori STL. Si noti però che gli algoritmi operano tramite iteratori direttamente sui valori, senza influenzare in alcun modo la struttura di un eventuale contenitore (non influenzano mai la dimensione o l'allocazione di memoria del contenitore).

Complessità media → O (nlog(n))

L’esempio che a noi serve è il *for\_each*, iterazione efficiente da C++ 11.

![Image on page 126, not described yet](images/c7657c49bd6f.webp)

![Image on page 126, not described yet](images/cd8effab05be.webp)

Anche in Qt abbiamo molti tipi di iteratori, ma non sono standard, si usano solo in Qt.

![Image on page 126, not described yet](images/1ac999589f29.webp)

![Image on page 127, not described yet](images/028b6cbc7695.webp)

![Image on page 127, not described yet](images/b6f22438ddf5.webp)

![Image on page 128, not described yet](images/04a0bcb5d88b.webp)

![Image on page 129, not described yet](images/884eca72b6dd.webp)

Ora, il concetto più importante visto fino ad ora: *l’ereditarietà.*

La capacità di una classe di derivare proprietà e caratteristiche da un'altra classe si chiama Ereditarietà. L'ereditarietà è una caratteristica o un processo che prevede la creazione di nuove classi a partire da quelle esistenti. La nuova classe creata è chiamata "classe derivata" o "classe figlio" e la classe esistente è nota come "classe base" o "classe genitore". La classe derivata si dice ora ereditata dalla classe base.

Quando diciamo che la classe derivata eredita la classe base, significa che la classe derivata eredita tutte le proprietà della classe base, senza modificare le proprietà della classe base e può aggiungere nuove caratteristiche alla propria. Queste nuove caratteristiche della classe derivata non influiscono sulla classe base. La classe derivata è la classe specializzata per la classe base.

![Image on page 130, not described yet](images/9d884f82e225.webp)

- Classe secondaria: La classe che eredita proprietà da un'altra classe è chiamata sottoclasse o classe derivata.
- Superclasse: La classe le cui proprietà sono ereditate da una sottoclasse è chiamata classe base o superclasse.

Avviciniamoci agli esempi usati fino ad ora: la classe *orario*. Il tipo *dataora* concettualmente **è** un orario.

![Image on page 130, not described yet](images/ebd7091690f4.webp)

![Image on page 130, not described yet](images/bccbda348f7d.webp)

Nella teoria dei linguaggi di programmazione, la *subtyping* è una forma di polimorfismo dei tipi in cui un sottotipo è un tipo di dato che è legato a un altro tipo di dato (il supertipo) da una qualche nozione di sostituibilità, il che significa che gli elementi del programma, tipicamente subroutine o funzioni, scritti per operare su elementi del supertipo possono operare anche su elementi del sottotipo.

È la caratteristica fondamentale dell’ereditarietà. Infatti, ogni oggetto della classe derivata è utilizzabile anche come oggetto della classe base.

![Image on page 131, not described yet](images/100dc7ce01a7.webp)

Concetto decisamente fondamentale: a seconda del contesto di invocazione, il puntatore si riferisce al supertipo o al sottotipo, quindi “cambiando forma”. Intuitivamente, ciò significa polimorfo.

![Image on page 131, not described yet](images/b19530d365b3.webp)

![Image on page 131, not described yet](images/31355e5b1b4a.webp)

Il sottotipo può essere:

- Diretto, se deriva da una classe direttamente (es. D)
- Indiretto, se deriva transitivamente da una classe (es. E)

Casi d’uso dell’ereditarietà: (con \<: che indica “eredita da”):

1) Per estensione → dataora \<: orario

2) Specializzazione → (caso Qt) QButton \<: QComponent

3) Ridefinizione → Queue \<: List

4) Riutilizzo di codice (non è subtyping)

Nel caso di *dataora* si memorizza il giorno della settimana con *enum*, tipo enumerazione anche detto. Un'enumerazione è un tipo di dati definito dall'utente e composto da costanti integrali. Per definire un'enumerazione si usa la parola chiave enum.

Nell’esempio che segue, ogni valore (lun, mar, ecc.), corrisponde ad un numero (1, 2, ecc.)

![Image on page 131, not described yet](images/bc8651e02893.webp)

![Image on page 131, not described yet](images/2aa9aa8552ec.webp)

Data una classe B, per ogni sottotipo D (in generale indiretto) di B, valgono come conversioni implicite:

![Image on page 132, not described yet](images/3a5c4d70c99c.webp)

![Image on page 132, not described yet](images/15d4c4b42682.webp)

Data D una sottoclasse di B (**fondamentale**):

![Image on page 132, not described yet](images/592c22d82232.webp)

![Image on page 132, not described yet](images/51a008241058.webp)

Un esempio diretto:

![Image on page 133, not described yet](images/3e1aed866576.webp)

Il controllo statico dei tipi significa che il controllo dei tipi avviene in fase di compilazione. In questo caso, non vengono utilizzate informazioni sui tipi in fase di esecuzione.

Il controllo dinamico dei tipi avviene quando le informazioni sui tipi vengono utilizzate in fase di esecuzione. Vedremo successivamente queste implicazioni (oggetto di tutti gli esercizi ed esami).

La parte privata della classe base è inaccessibile alla parte privata.

![Image on page 133, not described yet](images/c7db291f4678.webp)

![Image on page 133, not described yet](images/8b7fd25886a7.webp)

Esistono vari tipi di ereditarietà, che seguono i modificatori di accesso, quindi:

- privata (non visibili da nessuno)
- pubblica (visibili da tutti)
- protetta (I membri della classe dichiarati come protetti sono inaccessibili al di fuori della classe, ma possono essere accessibili a qualsiasi sottoclasse (classe derivata) di quella classe).

![Image on page 134, not described yet](images/5ca20e24110d.webp)

I membri protected rappresentano una violazione all’information hiding, come si vede da qui:

Il concetto di ereditarietà privata è un po’ particolare, quando non si è interessati ad una relazione di subtyping e quindi non usare le funzionalità della sottoclasse.

L'ereditarietà privata è uno dei modi per implementare la relazione has-a.

Con l'ereditarietà privata, i membri pubblici e protetti della classe base diventano membri privati della classe derivata. Ciò significa che i metodi della classe base non diventano l'interfaccia pubblica dell'oggetto derivato. Tuttavia, possono essere utilizzati all'interno delle funzioni membro della classe derivata.

Il confronto tra ereditarietà privata e relazione has-a segue:

- has-a usa i metodi direttamente
- Ereditarietà privata significa “usare alla bisogna”

![Image on page 134, not described yet](images/1cf75f8ec36d.webp)

![Image on page 135, not described yet](images/beaecd6f200a.webp)

![Image on page 135, not described yet](images/ab613c1c97c1.webp)

Le conversioni implicite indotte dalla derivazione valgono solamente per la derivazione pubblica che è l’unica tipologia che supporta la relazione “is-a”. La derivazione protetta e privata *non inducono* alcuna conversione implicita.

![Image on page 136, not described yet](images/1aeeb338b11f.webp)

Il ragionamento possibile si articola in due frammenti di codice.

In questo primo, si vede l’oggetto *p* che da oggetto classe Base chiama un metodo della derivata ridefinito; fa un po’ un misto del pattern has- a e l’ereditarietà privata e non ha molto senso.

![Image on page 136, not described yet](images/f853341229f8.webp)

Ben più utile analizzare:

![Image on page 137, not described yet](images/58209d6ed29e.webp)

Attenzione: le amicizie non vengono ereditate. Quindi, non valgono le relazioni friend sui sottotipi:

![Image on page 137, not described yet](images/5b504e94e79b.webp)

![Image on page 137, not described yet](images/62ef44733265.webp)

Alcuni oggetti possono essere inaccessibili a seconda del contesto; l’esempio successivo lo riporta. Usiamo *this* per accedere ad un membro privato, tra le altre cose attraverso 137 un sottooggetto (quindi con D); l’oggetto *i* rimane comunque inaccessibile, per le considerazioni di sopra-

![Image on page 138, not described yet](images/70d6995624e7.webp)

Torniamo sul significato di protected, tale che noi consideriamo un metodo oppure una variabile che viene vista solo dalle sottoclassi. È ciò che accade con *i* e con un metodo protetto di stampa.

![Image on page 138, not described yet](images/f2e460fee667.webp)

Il principale scopo con cui usiamo l’ereditarietà è la possibile *ridefinizione di metodi*, i quali possono richiedere variazioni o adattamenti nella classe derivata.

Ad esempio, la ridefinizione dell’operatore di somma per gli orari:

![Image on page 139, not described yet](images/5a22f6abc1a5.webp)

Invochiamo l’operatore di somma di *orario* oppure *dataora* come segue:

![Image on page 139, not described yet](images/5e623149312d.webp)

![Image on page 139, not described yet](images/30da0b0262c0.webp)

Attenzione: chiamare la somma con *dataora* è illegale per effetto della cosiddetta name hiding rule; quindi, una ridefinizione del metodo *m()* nasconde sempre tutte le versioni sovraccaricate di *m()* disponibili in *B*, che non sono quindi direttamente accessibili in *D* ma solamente tramite l’operatore di scoping *B::*

Con la stessa logica, si assiste alla *ridefinizione dei campi dati*, come nell’esempio che segue, in cui per ereditarietà recupero un campo ridefinendolo nella derivata ed operando modifiche su di esso:

![Image on page 140, not described yet](images/762567bd679b.webp)

Un altro concetto fondamentale della programmazione ad oggetti: lo *static binding***.**

Il binding statico avviene quando tutte le informazioni necessarie per chiamare una funzione sono disponibili al momento della compilazione e può essere ottenuto utilizzando le normali chiamate di funzione, l'overloading delle funzioni e l'overloading degli operatori.

Cosa si intende con questo?

Si intende che il puntatore, qualora il suo comportamento non venga ridefinito da qualche sottotipo, utilizza ciò “che già conosce” a runtime ed utilizza i metodi della propria classe piuttosto che usare quelli *dinamici*, cioè quelli delle sottoclassi.

![Image on page 140, not described yet](images/c82bed81c4a6.webp)

Segue qualche esempio.

Nel primo che vediamo, si hanno tre chiamate illegali, in quanto semplicemente ogni classe ridefinisce il 140 metodo cambiando tipo di ritorno e/o argomenti e per D dovrebbe tornare un intero (viene visto come void nella chiamata) e negli altri due casi è l’opposto (viene visto come una funzione in grado di ritornare un valore ma non ritorna nulla oppure non passa il giusto parametro, caso di *h*).

![Image on page 141, not described yet](images/73ee81940d7a.webp)

![Image on page 141, not described yet](images/5316f49ab19b.webp)

Ulteriore serie di esempi:

![Image on page 141, not described yet](images/6b21603e0c66.webp)

![Image on page 141, not described yet](images/87e2f0ff4407.webp)

![Image on page 142, not described yet](images/d0980762731e.webp)

Un tipico esercizio in cui si verifica se si ha una giusta ridefinizione di puntatori e metodi, commentato dal prof:

![Image on page 142, not described yet](images/6a0e3da24054.webp)

Altra cosa fondamentale: *costruttori, distruttori ed assegnazioni nelle classi derivate*.

Per i primi:

![Image on page 143, not described yet](images/350d2d9dfdd7.webp)

![Image on page 143, not described yet](images/d9daaf3904a4.webp)

È dunque naturale usare il costruttori a più parametri di *orario* di *dataora*:

![Image on page 143, not described yet](images/e6ad1f914412.webp)

Altri due esempi utili di cosa stampa:

![Image on page 144, not described yet](images/979cf73f5eff.webp)

![Image on page 144, not described yet](images/8bf4a5fc3b02.webp)

![Image on page 144, not described yet](images/47e99625f47d.webp)

![Image on page 145, not described yet](images/859766c227a7.webp)

Vediamo l’*assegnazione standard nelle classi derivate*. Funziona esattamente come ogni altro caso; chiaramente, il tipo deve corrispondere e ritorna sempre \*this.

![Image on page 145, not described yet](images/ff6349798a42.webp)

![Image on page 146, not described yet](images/09e203c8578d.webp)

![Image on page 146, not described yet](images/dcce5970f39c.webp)

![Image on page 147, not described yet](images/fe39e339e8b1.webp)

![Image on page 147, not described yet](images/2017413d3b13.webp)

Un esempio di derivazione: la classe *Poligono* (completato con alcune osservazione e riporto l’intero codice).

![Image on page 148, not described yet](images/b5a507a1d9e2.webp)

```
//main.cpp
```

*\#include "Quadrato.h"* *\#include "Pol.h"*

```
#include<iostream>
int main(){
Punto v[2]={Punto(5,1),Punto(0,1)};
Quadrato p(v);
Rettangolo l(p);
std::cerr<<p.area()<<std::endl;
std::cerr<<p.perimetro()<<std::endl;
return 0;
}
//pol.h
```

*/\** *\* Pol.h* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#ifndef POL\_H\_* *\#define POL\_H\_*

```
class Punto{
```

*public:* *double x,y;* *public:*

```
       Punto(double=0,double=0);
        static double Lung(const Punto&,const Punto&);
};
class Poligono{
```

*public:* *unsigned int nvertici;*

*Punto\* p;*

```
static Punto* copia( const Poligono&);
```

*public:*

```
        Poligono(unsigned int, const Punto* );
         virtual  ~Poligono();
        Poligono(const Poligono&);
        Poligono& operator=(const Poligono&);
        virtual double perimetro() const;
        virtual double area() const =0 ;
};
```

*\#endif /\* POL\_H\_ \*/*

```
//pol.cpp
```

*/\** *\* Pol.cpp* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#include "Pol.h"*

```
#include <math.h>
Punto::Punto(double a,double b): x(a),y(b){}
double Punto::Lung(const Punto& a,const Punto& b){
         return sqrt((b.x-a.x)*(b.x-a.x)+(b.y-a.y)*(b.y-a.y));
}
Poligono::Poligono(unsigned int v, const Punto* b): nvertici(v), p(v>0? new Punto[v]: nullptr){
for(unsigned int i=0;i<v;i++)
          p[i]=b[i];
}
Poligono::~Poligono(){
         delete [] p;
}
Poligono::Poligono(const Poligono& l): nvertici(l.nvertici), p(l.nvertici>0 ? new Punto[l.nvertici]: nullptr){
for (unsigned int i=0;i<l.nvertici;i++){
          p[i]=l.p[i];
}
}
Poligono& Poligono::operator=(const Poligono& q){
if(this!=&q){
         delete p;
         nvertici=q.nvertici;
        p= (nvertici==0 ? nullptr: new Punto[nvertici]);
         for(unsigned int i=0;i<nvertici;i++)
                   p[i]=q.p[i];
}
return *this;
}
double Poligono::perimetro() const{
        double s;
         for (unsigned int i=0;i<nvertici; i++){
                 s=Punto::Lung(p[i],p[(i+1)%nvertici]);
```

*return s;*

```
}
//quadrato.h
```

*/\** *\* Quadrato.h* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#ifndef QUADRATO\_H\_* *\#define QUADRATO\_H\_* *\#include "Ret.h"*

```
class Quadrato: public Rettangolo{
```

*public:*

```
        Quadrato(const Punto*);
         double perimetro() const;
          double area() const;
};
```

*\#endif /\* QUADRATO\_H\_ \*/*

```
//quadrato.cpp
```

*/\** *\* Quadrato.cpp* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#include"Quadrato.h"*

```
double Quadrato::perimetro()const{
        return Punto::Lung(p[0],p[1])*4;
}
double Quadrato::area() const{
        return Punto::Lung(p[0],p[1])*Punto::Lung(p[0],p[1]);
}
Quadrato::Quadrato(const Punto v[]):Rettangolo(v){}
//ret.h
```

*/\** *\* Ret.h* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#ifndef RET\_H\_* *\#define RET\_H\_* *\#include"Pol.h"*

```
class Rettangolo: public Poligono{
```

*public:*

```
        Rettangolo(const Punto*);
          double perimetro() const;
          double area() const;
};
```

*\#endif /\* RET\_H\_ \*/*

```
//Rettangolo (Ret).cpp
```

*/\** *\* Rettangolo.cpp* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#include "Ret.h"*

```
Rettangolo::Rettangolo(const Punto* v): Poligono(4,v){}
double Rettangolo::perimetro() const{
         if(!p) return 0;
        return (Punto::Lung(p[0],p[1])+Punto::Lung(p[1],p[2]))*2;
}
double Rettangolo::area() const{
        return (Punto::Lung(p[0], p[1])*Punto::Lung(p[1], p[2]));
}
//Triangolo.h
```

*/\** *\* Triangolo.h* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#include "Pol.h"* *\#ifndef TRIANGOLO\_H\_* *\#define TRIANGOLO\_H\_*

```
class Triangolo: public Poligono{
```

*public:*

```
 Triangolo(const Punto*);
 double area() const;
};
class Tri_Rettangolo: public Triangolo {
```

*public:*

```
        Tri_Rettangolo(const Punto*);
        double area() const;
class Tri_Equi: public Triangolo {
```

*public:*

```
        Tri_Equi(const Punto*);
        double area() const;
        double perimetro()const;
};
```

*\#endif /\* TRIANGOLO\_H\_ \*/*

```
//Triangolo.cpp
```

*/\** *\* Triangolo.cpp* *\** *\* Created on: Nov 16, 2021* *\* Author: marco* *\*/* *\#include "Triangolo.h"*

```
#include <math.h>
Triangolo::Triangolo(const Punto* p): Poligono(3,p){}
double Triangolo::area() const{
        double per=perimetro()/2;
        double a=Punto::Lung(p[0],p[1]), b=Punto::Lung(p[1],p[2]),  c=Punto::Lung(p[2],p[0]);
        return sqrt(per*(per-a)*(per-b)*(per-c));
}
Tri_Rettangolo::Tri_Rettangolo(const Punto* p): Triangolo(p){}
double Tri_Rettangolo::area() const{
return (Punto::Lung(p[0],p[1]) *Punto::Lung(p[1],p[2]))/2;
}
Tri_Equi::Tri_Equi(const Punto* v): Triangolo(v){}
double Tri_Equi::perimetro()const{
        return (Punto::Lung(p[0],p[1]))*3;
}
double Tri_Equi::area() const{
        return ((Punto::Lung(p[0],p[1])/2)*sqrt(3) *Punto::Lung(p[0],p[1]))/2;
}
```

Altro esempio evergreen: ContoBancario.

![Image on page 153, not described yet](images/70d6f9b5dda1.webp)

![Image on page 153, not described yet](images/0839fa735053.webp)

![Image on page 154, not described yet](images/2faa00deb515.webp)

### Polimorfismo, Dynamic binding/lookup, Overriding,

### Distruttori virtuali, RTTI

La differenze tra i due pezzi di F e di G è il *polimorfismo* del parametro interessato:

![Image on page 154, not described yet](images/d37e1dca20f5.webp)

La parola polimorfismo significa avere molte forme. In genere, il polimorfismo si verifica quando c'è una gerarchia di classi e queste sono legate dall'ereditarietà.

Il polimorfismo del C++ significa che una chiamata a una funzione membro causerà l'esecuzione di una funzione diversa a seconda del tipo di oggetto che invoca la funzione. Questo dipende a seconda del contesto di invocazione; infatti, a seconda dei casi, piuttosto che definire altre classi ed appesantire il programma, il polimorfismo consente di chiamare subito con gli strumenti che si possiedono la funzione desiderata.

Per esempio, vorremmo chiamare un metodo *stampa()* su Orario e Dataora in modo polimorfo, quindi in modo che il compilatore capisca chi deve chiamare:

![Image on page 154, not described yet](images/0196949d1684.webp)

È qui che entra in gioco il polimorfismo. Si usa la parola chiave *virtual*, che permette di far capire al compilatore a quale classe ci stiamo riferendo, chiamando dinamicamente la funzione giusta.

Una funzione virtuale è una funzione membro dichiarata in una classe base e ridefinita (sovrascritta) da una classe derivata. Quando si fa riferimento a un oggetto di una classe derivata utilizzando un puntatore o un riferimento alla classe base, è possibile chiamare una funzione virtuale per quell'oggetto ed eseguire la versione della funzione della classe derivata.

- Le funzioni virtuali assicurano che venga richiamata la funzione corretta per un oggetto, indipendentemente dal tipo di riferimento (o puntatore) utilizzato per la chiamata alla funzione.
- Vengono utilizzate principalmente per ottenere il polimorfismo di runtime.
- Le funzioni sono dichiarate con una parola chiave virtuale nella classe base.
- La risoluzione della chiamata di funzione avviene in fase di esecuzione.

Regole per le funzioni virtuali

- Le funzioni virtuali non possono essere statiche.
- Una funzione virtuale può essere una funzione amica di un'altra classe.
- Le funzioni virtuali devono essere accessibili utilizzando un puntatore o un riferimento al tipo di classe base per ottenere il polimorfismo in fase di esecuzione.
- Il prototipo delle funzioni virtuali deve essere lo stesso sia nella classe base che in quella derivata.
- Sono sempre definite nella classe base e sovrascritte in una classe derivata. Non è obbligatorio che la classe derivata sovrascriva (o ridefinisca) la funzione virtuale; in tal caso, viene utilizzata la versione della classe base della funzione.
- Una classe può avere un distruttore virtuale, ma non può avere un costruttore virtuale.

![Image on page 155, not described yet](images/528f9b8ed574.webp)

Un altro concetto principale è il cosiddetto *overriding*, che significa che è un concetto che consente di definire una funzione con lo stesso nome e la stessa firma di funzione (parametri e relativi tipi di dati) sia nella classe base che nella classe derivata con una definizione di funzione diversa. Ridefinisce una funzione della classe base all'interno della classe derivata, che sovrascrive la funzione della classe base. L'override di funzione è un'implementazione del polimorfismo in tempo reale. Pertanto, sovrascrive la funzione in fase di esecuzione del programma.

Si fa riferimento ad un cosiddetto tipo *covariante*, cioè un tipo che può essere rimpiazzato quando chiamato da un altro tipo sullo stesso livello più stretto (significa semplicemente che, avendo più classi 155 virtuali, a seconda del contesto di invocazione chiameremo una piuttosto che un’altra classe).

![Image on page 156, not described yet](images/f2b4a60d42cd.webp)

Grazie all’uso di *virtual*, siamo in grado di risolvere quello che non si poteva fare prima sulla chiamata degli stessi metodi. Segue quell’esempio specifico ma anche altri ancora:

![Image on page 156, not described yet](images/5a4211629818.webp)

![Image on page 157, not described yet](images/185b664a1273.webp)

![Image on page 157, not described yet](images/e01ecd83e7db.webp)

Il polimorfismo in C++ ci permette di riutilizzare il codice creando una funzione utilizzabile per più scopi (semplicemente grazie anche al fatto che il compilatore capisce dinamicamente cosa deve fare). Possiamo 157 anche rendere polimorfi gli operatori e usarli per aggiungere non solo numeri, ma anche per combinare stringhe. In questo modo si risparmia tempo e si ottiene un programma più snello.

Esempio discorsivo ma utile che il prof propone è quello di un Windows Manager:

![Image on page 158, not described yet](images/2ac05c5be2fb.webp)

Quanto visto con virtual viene definito come *dynamic/late binding/lookup*. Il binding dinamico si verifica quando un puntatore o un riferimento viene associato a una funzione membro in base al tipo dinamico dell'oggetto (comprendendo l'istanza della variabile in fase di esecuzione).

Il late binding comporta un overhead importante (approssimativamente 6-13% del tempo di esecuzione con overhead anche fino al 50%). Il prof riporta un esempio del 4% oppure, qualche anno prima, del 15% con *clang*.

*Overhead* “Sono le risorse necessarie per impostare un'operazione. Potrebbe sembrare non correlato, ma necessario. È come quando si deve andare da qualche parte e si ha bisogno di un'auto. Ma sarebbe molto oneroso prendere un'auto per percorrere la strada, quindi è meglio andare a piedi. Tuttavia, il dispendio di tempo ne varrebbe la pena se si dovesse andare dall'altra parte del Paese.

In informatica, a volte usiamo le auto per andare in strada perché non abbiamo un modo migliore o perché non vale la pena di "imparare a camminare".”

Quando si usano i metodi virtuali, si ha a che fare con la *virtual method table*. Nella programmazione informatica, una tabella dei metodi virtuali (VMT), una tabella delle funzioni virtuali, una tabella delle chiamate virtuali, una tabella di dispacciamento, una vtable o una vftable è un meccanismo utilizzato in un linguaggio di programmazione per supportare il dynamic binding/dispatch (o il binding dei metodi a tempo di esecuzione).

Ogni volta che una classe definisce una funzione (o un metodo) virtuale, la maggior parte dei compilatori aggiunge alla classe una variabile membro nascosta che punta a un array di puntatori a funzioni (virtuali) chiamato tabella dei metodi virtuali. Questi puntatori vengono utilizzati in fase di esecuzione per invocare le implementazioni delle funzioni appropriate, perché in fase di compilazione potrebbe non essere ancora noto se deve essere chiamata la funzione di base o una funzione derivata implementata da una classe che eredita dalla classe di base.

Concretamente, se non ben definite le classi virtuali (diverse volte è un errore pesantino in Qt, significa che mancano dei virtual oppure non è ben stata scritta tutta la struttura), si hanno errori proprio di questo tipo. Strutturalmente e con un esempio:

![Image on page 159, not described yet](images/83ad0fed3aa0.webp)

![Image on page 159, not described yet](images/bdb087e9ef24.webp)

Nell’esempio della classe *Poligono*, aggiungiamo il virtual:

![Image on page 160, not described yet](images/0c1c3ab615d5.webp)

![Image on page 160, not described yet](images/6683f2286253.webp)

![Image on page 161, not described yet](images/978bb03cf0e9.webp)

Sia *D* una classe derivata da *B*. Consideriamo come situazione:

![Image on page 161, not described yet](images/6acb3d713d03.webp)

Concretamente, quando si ha di mezzo il polimorfismo, nel caso di deallocazione/distruzione di oggetti usiamo i *distruttori virtuali* come segue nell’esempio.

Un distruttore virtuale viene utilizzato per liberare lo spazio di memoria allocato dall'oggetto o dall'istanza della classe derivata, mentre elimina le istanze della classe derivata utilizzando un oggetto puntatore alla classe base. Un distruttore di classe base o genitore utilizza la parola chiave virtual che assicura che sia il distruttore della classe base che quello della classe derivata vengano chiamati in fase di esecuzione, ma chiama prima la classe derivata e poi la classe base per liberare lo spazio occupato da entrambi i distruttori.

- Perché si usa il distruttore virtuale in C++?

Quando un oggetto della classe esce dallo scope o l'esecuzione della funzione main() sta per terminare, un distruttore viene automaticamente richiamato nel programma per liberare lo spazio occupato dalla funzione distruttore della classe. Quando viene eliminato un oggetto puntatore della classe base che punta alla classe derivata, viene richiamato solo il distruttore della classe madre, grazie al bind anticipato del compilatore. In questo modo, si evita di chiamare il distruttore della classe derivata, con conseguenti perdite di memoria nel programma. Quando si usa la parola chiave virtual preceduta dal segno tilde (~) di distruttore all'interno della classe base, si garantisce che prima venga chiamato il distruttore della classe derivata. Poi viene richiamato il distruttore della classe base per liberare lo spazio occupato da entrambi i distruttori nella classe ereditaria.

![Image on page 162, not described yet](images/5fc29c0380ba.webp)

Torniamo agli esempi visti ed espandiamo il quadro ulteriormente (per esempio, tornando al discorso del window manager).

Introduciamo il concetto di *astratto* in C++, il che significa che esiste un metodo di qualsiasi tipo dichiarato come *virtual (metodo) =0*. Viene anche detto virtuale puro.

Una classe astratta in C++ ha almeno una funzione virtuale pura per definizione. In altre parole, una funzione che non ha definizione. I discendenti della classe astratta devono definire la funzione virtuale pura, altrimenti la sottoclasse diventerebbe una classe astratta a tutti gli effetti.

Le classi astratte sono utilizzate per esprimere concetti ampi da cui possono essere derivate classi più concrete. Un oggetto di tipo classe astratta non può essere creato. Per i tipi di classe astratta, tuttavia, è possibile utilizzare puntatori e riferimenti. Quando si crea una classe astratta, si deve dichiarare almeno una funzione membro virtuale pura. La sintassi dello specificatore puro (= 0) viene utilizzata per dichiarare una funzione virtuale.

![Image on page 162, not described yet](images/cb7638682eb2.webp)

Una classe che ridefinisce un metodo astratto viene definita *concreta* e, a differenza di quella astratta, può essere istanziata. I metodi astratti garantiscono l’idea delle interfacce, quindi dei metodi che possono sempre essere riutilizzati con quella struttura con il vincolo di ridefinizione quando necessario.

![Image on page 163, not described yet](images/dc0ba59a7017.webp)

Vediamo una serie di esempi e anche l’applicazione su Poligono:

![Image on page 163, not described yet](images/dcf29824f6d5.webp)

![Image on page 163, not described yet](images/08698895d38f.webp)

Attenzione, come segue, a non dichiarare/allocare oggetti astratti:

![Image on page 164, not described yet](images/a306a648811a.webp)

Segue l’esempio della classe Lavoratore:

![Image on page 164, not described yet](images/a8574b62aabe.webp)

![Image on page 164, not described yet](images/75228558e4cf.webp)

![Image on page 164, not described yet](images/cf2c868dc4eb.webp)

![Image on page 165, not described yet](images/513fd39fb2f3.webp)

Si specifica che la chiamata superpolimorfa significa semplicemente che, a livello di polimorfismo, può chiamare diverse/più classi virtuali.

![Image on page 165, not described yet](images/95a16286ee18.webp)

Altro concetto molto importante in programmazione ad oggetti: *RTTI: Run-Time Type Information*.

![Image on page 165, not described yet](images/b6758314c08f.webp)

In C++, RTTI (Run-time type information) è un meccanismo che espone informazioni sul tipo di dati di un oggetto in fase di esecuzione ed è disponibile solo per le classi che hanno almeno una funzione virtuale. Consente di determinare il tipo di un oggetto durante l'esecuzione del programma.

Cast a tempo di esecuzione/Runtime casts

Il cast a runtime, che verifica la validità del cast, è l'approccio più semplice per accertare il tipo a runtime di un oggetto che utilizza un puntatore o un riferimento. È particolarmente utile quando si deve eseguire il cast di un puntatore da una classe base a un tipo derivato. Quando si ha a che fare con la gerarchia ereditaria delle classi, di solito è necessario eseguire il casting di un oggetto. Esistono due tipi di fusione:

- Upcasting: Quando un puntatore o un riferimento di un oggetto di classe derivata viene trattato come un puntatore di classe base.
- Downcasting: Quando un puntatore o un riferimento di classe base viene convertito in un puntatore di classe derivata.

*Utilizzo di "dynamic\_cast":* In una gerarchia di ereditarietà, viene utilizzato per il downcasting di un puntatore di classe base a una classe figlia. Se il casting ha successo, restituisce un puntatore del tipo 165 convertito; tuttavia, fallisce se si tenta di eseguire il casting di un tipo non valido, come un puntatore a un oggetto che non è del tipo della sottoclasse desiderata.

Ad esempio, dynamic\_cast utilizza RTTI e il seguente programma fallisce con l'errore "cannot dynamic\_cast \`b' (of type \`class B\*') to type \`class D\*' (source type is not polymorphic)" perché non esiste alcuna funzione virtuale nella classe base B.

Un operatore in grado di determinare il tipo di qualsiasi espressione a runtime è *typeid*, di cui si riportano esempi e comportamento.

![Image on page 166, not described yet](images/f41c93ccf6fe.webp)

![Image on page 166, not described yet](images/2f11b9133252.webp)

![Image on page 166, not described yet](images/c5174e333011.webp)

![Image on page 167, not described yet](images/b8a7728e0039.webp)

Nel seguente esempio, si usa quanto introdotto prima: infatti i tipi non corrispondono e va eseguito un *cast* *a tempo di esecuzione*, *verso l’alto oppure verso il basso*.

![Image on page 167, not described yet](images/a0518427f24b.webp)

Fondamentale in questo è il dynamic\_cast. Normalmente questo viene usato per una conversione verso il basso a runtime, naturalmente quando ciò è possibile.

![Image on page 167, not described yet](images/073de5f0c242.webp)

Quando i cast falliscono, lo standard prevede una apposita eccezione → *bad\_cast*, presente nell’header *typeinfo*. Segue un esempio di bad cast e di downcasting.

![Image on page 168, not described yet](images/e2a0670083c2.webp)

![Image on page 168, not described yet](images/d015c203d005.webp)

Sorgono però varie critiche: infatti, il downcasting è pesante e comunque non ottimale da un punto di vista di design. Infatti

- Il downcasting si usa solo quando necessario
- È meglio non fare type checking dinamico inutile
- Ove possibile, usare metodi virtuali nelle classi base piuttosto che usare type checking dinamico

Un esempio in cui una serie di classi ereditano da una base e si opera una conversione per caso con il dynamic\_cast è poco estensibile, in quanto pesante computazionalmente e una soluzione poco implementabile, specie se si usano molte classi:

![Image on page 169, not described yet](images/f41fd8981c20.webp)

Con una situazione di questo tipo, invece, la cosa migliora decisamente:

![Image on page 169, not described yet](images/67dff545b514.webp)

L’esempio su impiegato che applica il polimorfismo. Molto meglio il cast alla bisogna piuttosto che usare *typeid.*

![Image on page 170, not described yet](images/666c2bfd16d5.webp)

![Image on page 170, not described yet](images/21f58ade3e76.webp)

I principi di design che si seguono in OOP è *SOLID*.

I principi SOLID sono stati introdotti per la prima volta dal famoso scienziato informatico Robert J. Martin (alias Uncle Bob) in un suo articolo del 2000.

Non è quindi una sorpresa che tutti questi concetti di codifica pulita, architettura orientata agli oggetti e design pattern siano in qualche modo collegati e complementari tra loro.

Servono tutti allo stesso scopo: "Creare codice comprensibile, leggibile e testabile su cui molti sviluppatori possano lavorare in modo collaborativo".

Analizziamo ogni principio uno per uno. Seguendo l'acronimo SOLID, essi sono:

- Principio della responsabilità unica/The Single Responsibility Principle
- Principio dell'apertura-chiusura/ The Open-Closed Principle
- Il principio di sostituzione di Liskov/The Liskov Substitution Principle
- Principio della segregazione dell'interfaccia/ The Interface Segregation Principle
- Il principio di inversione delle dipendenze/ The Dependency Inversion Principle

1) Il principio della responsabilità unica afferma che una classe deve fare una sola cosa e quindi deve avere un solo motivo per cambiare.

Per enunciare questo principio in modo più tecnico: Solo un potenziale cambiamento (logica del database, logica di registrazione e così via) nelle specifiche del software dovrebbe essere in grado di influenzare le specifiche della classe.

2) Il principio aperto-chiuso prevede che le classi siano aperte all'estensione e chiuse alla modifica. Modificare significa cambiare il codice di una classe esistente, mentre estendere significa aggiungere nuove funzionalità.

Questo principio vuole dire che: Dovremmo essere in grado di aggiungere nuove funzionalità senza toccare il codice esistente della classe. Questo perché ogni volta che modifichiamo il codice esistente, corriamo il rischio di creare potenziali bug. Quindi, se possibile, dovremmo evitare di toccare il codice di produzione testato e affidabile (per lo più).

Ma come si fa ad aggiungere nuove funzionalità senza toccare la classe? Di solito lo si fa con l'aiuto di interfacce e classi astratte.

3) Il principio di sostituzione di Liskov afferma che le sottoclassi dovrebbero essere sostituibili alle loro classi base.

Ciò significa che, dato che la classe B è una sottoclasse della classe A, dovremmo essere in grado di passare un oggetto della classe B a qualsiasi metodo che si aspetta un oggetto della classe A e il metodo non dovrebbe dare alcun risultato strano in questo caso.

Questo è il comportamento atteso, perché quando si usa l'ereditarietà si assume che la classe figlia erediti tutto ciò che ha la superclasse. La classe figlia estende il comportamento, ma non lo restringe mai.

Pertanto, quando una classe non obbedisce a questo principio, si verificano alcuni bug difficili da rilevare.

4) Segregazione significa mantenere le cose separate e il principio di segregazione delle interfacce riguarda la separazione delle interfacce.

Il principio afferma che molte interfacce specifiche per il client sono meglio di un'unica interfaccia generale. I client non devono essere costretti a implementare una funzione di cui non hanno bisogno.

5) Il principio dell'inversione delle dipendenze afferma che le nostre classi dovrebbero dipendere da interfacce o classi astratte invece che da classi e funzioni concrete.

Qualche esercizio:

![Image on page 172, not described yet](images/961b5697059e.webp)

Stampe:

A::f B::g A::h

B::m B::g B::h

B::k B::g B::h B::m B::g B::h

A::f B::g A::h

B::k B::g B::h B::m B::g B::h

B::n B::g (Le ultime 3 danno errore)

![Image on page 173, not described yet](images/ccd55899f909.webp)

![Image on page 173, not described yet](images/a42a4c74498b.webp)

![Image on page 174, not described yet](images/ccd2bdfed07d.webp)

![Image on page 175, not described yet](images/38a90b5bd25f.webp)

### Gang of Four, MVC (Model View Controller), Qt e classi  175 principali (Widget, QObject), Signals and slots, Ereditarietà

### Multipla, Stream di file e stringhe, Eccezioni

Un accenno più che altro ideale: la GoF (Gang Of Four), così chiamata in quanto è un libro scritto col titolo omonimo da 4 autori diversi, una serie di design pattern suddivisi in 3 principali categorie:

Creational Design Patterns

- Abstract Factory. Consente la creazione di oggetti senza specificarne il tipo concreto.
- Builder. Si usa per creare oggetti complessi.
- Factory Method. Crea oggetti senza specificare la classe esatta da creare.
- Prototype. Crea un nuovo oggetto da un oggetto esistente.
- Singleton. Assicura la creazione di una sola istanza di un oggetto.

Structural Design Patterns

- Adapter. Permette a due classi incompatibili di lavorare insieme avvolgendo un'interfaccia attorno a una delle classi esistenti.
- Bridge. Disaccoppia un'astrazione in modo che due classi possano variare indipendentemente.
- Composite. Trasforma un gruppo di oggetti in un singolo oggetto.
- Decorator. Permette di estendere dinamicamente il comportamento di un oggetto in fase di esecuzione.
- Facade. Fornisce una semplice interfaccia a un oggetto sottostante più complesso.
- Flyweight. Riduce il costo dei modelli di oggetti complessi.
- Proxy. Fornisce un'interfaccia segnaposto a un oggetto sottostante per controllare l'accesso, ridurre i costi o ridurre la complessità.

Behavior Design Patterns

- Chain of Responsibility. Delega i comandi a una catena di oggetti di elaborazione.
- Command. Crea oggetti che incapsulano azioni e parametri.
- Interpreter. Implementa un linguaggio specializzato.
- Iterator. Accede agli elementi di un oggetto in modo sequenziale senza esporre la sua rappresentazione sottostante.
- Mediator. Permette l'accoppiamento libero tra le classi, essendo l'unica classe ad avere una conoscenza dettagliata dei loro metodi.
- Memento. Fornisce la possibilità di ripristinare un oggetto al suo stato precedente.
- Observer. È un modello publish/subscribe che consente a un certo numero di oggetti osservatori di vedere un evento.
- State. Permette a un oggetto di modificare il suo comportamento quando cambia il suo stato interno.
- Strategy. Permette di selezionare al volo, in fase di esecuzione, uno di una famiglia di algoritmi.
- Template Method. Definisce lo scheletro di un algoritmo come classe astratta, consentendo alle sue sottoclassi di fornire un comportamento concreto.
- Visitor. Separa un algoritmo da una struttura di oggetti, spostando la gerarchia dei metodi in un unico oggetto.

Il pattern di progettazione *Model View Controller (MVC)* specifica che un'applicazione consiste in un modello di dati, informazioni di presentazione e informazioni di controllo. Il pattern richiede che ognuno di 176 questi elementi sia separato in oggetti diversi.

MVC è più che altro un modello architetturale, ma non per un'applicazione completa. MVC si riferisce principalmente all'interfaccia utente/livello di interazione di un'applicazione. Avrete comunque bisogno di un livello di logica aziendale, forse di un livello di servizi e di un livello di accesso ai dati.

- Il Modello contiene solo i dati dell'applicazione pura, non contiene la logica che descrive come presentare i dati all'utente.
- La View presenta i dati del modello all'utente. La vista sa come accedere ai dati del modello, ma non sa cosa significhino questi dati o cosa l'utente possa fare per manipolarli.
- Il Controller esiste tra la vista e il modello. Ascolta gli eventi scatenati dalla vista (o da un'altra fonte esterna) ed esegue la reazione appropriata a tali eventi. Nella maggior parte dei casi, la reazione consiste nel chiamare un metodo sul modello. Poiché la vista e il modello sono collegati attraverso un meccanismo di notifica, il risultato di questa azione si riflette automaticamente nella vista.

Vediamo un esempio semplice in codice: class Student

```
{
    private String rollNo;
    private String name;
    public String getRollNo()
    {
        return rollNo;
    }
    public void setRollNo(String rollNo)
    {
        this.rollNo = rollNo;
    }
    public String getName()
    {
        return name;
    }
    public void setName(String name)
    {
        this.name = name;
    }
}
```

class StudentView

```
{
    public void printStudentDetails(String studentName, String studentRollNo)
    {
        System.out.println("Student: ");
        System.out.println("Name: " + studentName);
        System.out.println("Roll No: " + studentRollNo);
```

class StudentController

```
{
    private Student model;
    private StudentView view;
    public StudentController(Student model, StudentView view)
    {
        this.model = model;
        this.view = view;
    }
    public void setStudentName(String name)
    {
        model.setName(name);
    }
    public String getStudentName()
    {
        return model.getName();
    }
    public void setStudentRollNo(String rollNo)
    {
        model.setRollNo(rollNo);
    }
    public String getStudentRollNo()
    {
        return model.getRollNo();
    }
    public void updateView()
    {
        view.printStudentDetails(model.getName(), model.getRollNo());
    }
}
```

class MVCPattern

```
{
    public static void main(String[] args)
    {
        Student model  = retriveStudentFromDatabase();
        StudentView view = new StudentView();
        StudentController controller = new StudentController(model, view);
        controller.updateView();
        controller.setStudentName("Vikram Sharma");
        controller.updateView();
    private static Student retriveStudentFromDatabase()
    {
        Student student = new Student();
        student.setName("Lokesh Sharma");
        student.setRollNo("15UCS157");
        return student;
    }
}
```

*Vantaggi di MVC: vantaggi principali*

- Facilità di manutenzione del codice, facile da estendere e da far crescere.
- Il componente MVC Model può essere testato separatamente dall'utente
- Supporto più semplice per nuovi tipi di client
- Lo sviluppo dei vari componenti può essere eseguito in parallelo.
- Aiuta a evitare la complessità dividendo un'applicazione nelle tre unità. Modello, vista e controllore - Utilizza solo il pattern Front Controller, che elabora le richieste dell'applicazione web attraverso un singolo controller.
- Offre il miglior supporto per lo sviluppo guidato dai test
- Funziona bene per le applicazioni Web che sono supportate da grandi team di progettisti e sviluppatori Web.
- Fornisce una separazione pulita delle preoccupazioni (SoC).
- È compatibile con l'ottimizzazione dei motori di ricerca (SEO).
- Tutte le classi e gli oggetti sono indipendenti l'uno dall'altro, in modo da poterli testare separatamente.
- Il design pattern MVC consente di raggruppare logicamente le azioni correlate su un controllore.

*Svantaggi dell'uso di MVC*

- Difficile leggere, modificare, testare unitariamente e riutilizzare questo modello.
- La navigazione del framework può essere a volte complessa, in quanto introduce nuovi livelli di astrazione che richiedono agli utenti di adattarsi ai criteri di decomposizione di MVC.
- Nessun supporto formale per la validazione
- Aumento della complessità e dell'inefficienza dei dati
- La difficoltà di utilizzare MVC con la moderna interfaccia utente
- È necessario l'intervento di più programmatori per condurre una programmazione parallela.
- È richiesta la conoscenza di più tecnologie.
- Manutenzione di molti codici nel controllore

![Image on page 179, not described yet](images/349a0be84664.webp)

![Image on page 180, not described yet](images/e230c65d0abb.webp)

![Image on page 180, not described yet](images/4de71b50e757.webp)

![Image on page 181, not described yet](images/826e6bdcfed7.webp)

### Qt: Segnali, slot, esempi vari

Il compilatore di Qt è il *Meta-Object Compiler, moc* , è il programma che gestisce le estensioni C++ di Qt. Lo strumento moc legge un file di intestazione C++. Se trova una o più dichiarazioni di classi che contengono la macro Q\_OBJECT, produce un file sorgente C++ contenente il codice dei meta-oggetti per quelle classi. Infatti, in Qt tutti gli oggetti ereditano da QObject. Ogni singolo oggetto possiede relazioni di parentela, tale che esiste sempre un oggetto *parent* (genitore), da cui erediti metodi e caratteristiche.

Similmente, QWidget eredita da QObject. Il main di Qt ha questa struttura.

![Image on page 181, not described yet](images/0d9a57deeff2.webp)

Aggiungiamo per esempio un bottone e lo mostriamo:

![Image on page 182, not described yet](images/423fd5dd9fca.webp)

A questo bottone sono associate delle azioni, per esempio al clic o alla pressione:

- i segnali definiscono il comportamento (che metodo viene chiamato) quando viene eseguita una certa azione.
- gli slot, che sono i metodi chiamati dai segnali.

I segnali connettono gli slot. Ogni oggetto definisce che segnali può emettere e ad ogni slot possono essere connessi vari segnali.

Un esempio semplice di invocazione:

![Image on page 182, not described yet](images/e8137fe156fd.webp)

Altro esempio di connessione tra oggetti, con una successiva finestra parent che ridimensione e gestisce bottoni e applicazione:

![Image on page 183, not described yet](images/0ff7ea471bc9.webp)

![Image on page 183, not described yet](images/ed396b65a0d4.webp)

La gestione di una classe Widget con relative coordinate si ha come segue:

![Image on page 184, not described yet](images/99eedffc5ecb.webp)

La gestione del layout, quindi la grafica che è in grado di gestire (verticalmente, orizzontalmente, a griglia) che con tengono widget e possono impostare un’apposita gestione grafica.

![Image on page 184, not described yet](images/84fffc00c850.webp)

Come detto, gli slot sono metodi ordinari connessi agli oggetti tramite la macro privata QObject::Q\_OBJECT, gestito automaticamente da *qmake*. Un segnale si *dichiara*, non si definisce e *non va implementato*.

![Image on page 185, not described yet](images/f639b8e66501.webp)

### Ereditarietà multipla, ereditarietà a diamante e gestione virtual

*L'ereditarietà multipla* è il concetto di ereditarietà in C++ che consente a una classe figlia di ereditare proprietà o comportamenti da più classi base. Pertanto, possiamo dire che è il processo che consente a una classe derivata di acquisire funzioni membro, proprietà e caratteristiche da più di una classe base. Riprendiamo ora l’esempio di *dataora*, che ora erediterà contemporaneamente da *data* (qui riportata) e da *orario*.

![Image on page 185, not described yet](images/1b05d605c214.webp)

![Image on page 185, not described yet](images/0fb9d6aac6a0.webp)

Supponiamo di avere un metodo *Stampa()* sia in *orario* che in *data*: dataora erediterà due metodi diversi con stesso nome e segnatura! Ciò porta ad ambiguità.

![Image on page 186, not described yet](images/281c44101197.webp)

![Image on page 186, not described yet](images/dadd4510a595.webp)

![Image on page 186, not described yet](images/782856a14273.webp)

![Image on page 187, not described yet](images/0f3e77df48b4.webp)

![Image on page 187, not described yet](images/570cc012edaf.webp)

Il problema più grande con l’ereditarietà multipla è *l’ereditarietà a diamante*. Il problema del diamante si verifica quando una classe figlio eredita da due classi genitore che condividono una classe nonno comune.

![Image on page 187, not described yet](images/ca79a7556a15.webp)

![Image on page 187, not described yet](images/59390d4ec558.webp)

![Image on page 188, not described yet](images/6b00c1cd0f5e.webp)

![Image on page 188, not described yet](images/83bfecd25cf4.webp)

Per risolvere l’ereditarietà a diamante, usiamo la *derivazione virtuale*. Basterà mettere la parola *virtual* davanti alla keyword modificatrice di accesso.

![Image on page 189, not described yet](images/aaa85d416a93.webp)

![Image on page 189, not described yet](images/844497432fa4.webp)

![Image on page 189, not described yet](images/6fe06c81d925.webp)

Ulteriori esempi:

![Image on page 190, not described yet](images/3e5d625ceb63.webp)

![Image on page 190, not described yet](images/215b92a6d963.webp)

La stampa si ha in questo modo dovuto al binding statico di b, in quanto le sottoclassi si riferiscono virtualmente ad A e la variabile a viene inizializzata una volta sola.

*Un problema interessante: unique final overrider*. Innanzitutto, parliamo della keyword *override*.

La parola chiave override ha due scopi:

1) Mostra al lettore del codice che "questo è un metodo virtuale, che sta sovrascrivendo un metodo virtuale della classe base".

**2)** Il compilatore sa anche che si tratta di un override; quindi, può "controllare" che non si stiano modificando/aggiungendo nuovi metodi che si pensa siano override.

In poche parole, il problema che si ha nell’esempio che segue è questo: tutti i metodi ereditano e ridefiniscono virtualmente. Se l’ultima classe in linea ereditaria non ridefinisce il metodo, non si sa quale classe allo stesso livello di gerarchia chiama quel metodo. Da cui l’errore. Seguono un insieme di esempi di questi, i tipi di ereditarietà e ulteriori esempi di codice.

![Image on page 191, not described yet](images/fbe7c5a701df.webp)

![Image on page 192, not described yet](images/07b132459153.webp)

![Image on page 192, not described yet](images/32df81446e98.webp)

![Image on page 193, not described yet](images/02f8202bece0.webp)

![Image on page 193, not described yet](images/c2f421402a40.webp)

![Image on page 194, not described yet](images/a9e8e5ea745f.webp)

![Image on page 194, not described yet](images/20dbb872fef5.webp)

![Image on page 195, not described yet](images/1de6b1bfc234.webp)

![Image on page 195, not described yet](images/ac06ade16cd9.webp)

### Gerarchia delle classi input/output, stream, errori ed eccezioni  195

La classe ios è la classe più alta nella

![Image on page 196, not described yet](images/bf638a90bfef.webp)

gerarchia delle classi di stream. È la classe base per le classi istream, ostream e streambuf. La classe ios è responsabile di fornire tutte le strutture di input e output a tutte le altre classi di stream. La classe ios è ereditata indirettamente dalla classe iostream tramite istream e ostream. istream e ostream sono le classi base della classe iostream (derivano virtualmente da ios). La classe istream viene utilizzata per l'input e ostream per l'output. Questa classe è responsabile della gestione del flusso di input. Fornisce una serie di funzioni per la gestione di caratteri, stringhe e oggetti, come get, getline, read, ignore, putback ecc. La classe ostream: Questa classe è responsabile della gestione dei flussi di uscita. Fornisce una serie di funzioni per la gestione di caratteri, stringhe e oggetti, come write, put ecc.

La classe iostream: Questa classe è responsabile della gestione di entrambi i flussi di input e output, in quanto sia la classe istream che la classe ostream sono ereditate in essa. Fornisce le funzioni della classe istream e della classe ostream per gestire caratteri, stringhe e oggetti, come get, getline, read, ignore, putback, put, write ecc.

Classe istream\_withassign: Questa classe è una variante di istream che consente l'assegnazione di oggetti. L'oggetto predefinito cin è un oggetto di questa classe e può quindi essere riassegnato in fase di esecuzione a un altro oggetto istream.

![Image on page 196, not described yet](images/d46db46c3796.webp)

Esempio di una gerarchia → Missile/Cilicono (altro evergreen)

![Image on page 196, not described yet](images/5659ec22a295.webp)

![Image on page 197, not described yet](images/bba34bb248e9.webp)

![Image on page 197, not described yet](images/a5fca3650146.webp)

![Image on page 197, not described yet](images/f4b0ff08492a.webp)

Alcuni esercizi:

![Image on page 198, not described yet](images/81f03b1338b5.webp)

![Image on page 198, not described yet](images/5e1ff0a93365.webp)

![Image on page 199, not described yet](images/922ae2df6577.webp)

![Image on page 199, not described yet](images/81860abc5d5d.webp)

Abbiamo parlato di classe ios; essa utilizza un’astrazione dei dispositivi di I/O detta *stream*, cosiddetta “sequenza non limitata di celle ciascuna contenente un byte”.

- La posizione delle celle di uno stream parte da 0
- I/O effettivo avviene tramite un buffer associato allo stream
- Uno stream può trovarsi nello stato di end-of-file -

![Image on page 200, not described yet](images/d920e0bc06f3.webp)

![Image on page 200, not described yet](images/2da1be8884d7.webp)

![Image on page 201, not described yet](images/d3e1e34c40c3.webp)

![Image on page 201, not described yet](images/8f11f101ab1f.webp)

Definire un overloading di operator \>\> per qualche classe C significa dare un significato alla conversione, quindi eseguire il *parsing* di una sequenza di byte di input secondo le regole sintattiche del linguaggio. 201 Vediamo esempi di operatori ed un esempio di parsing:

![Image on page 202, not described yet](images/61f965aaf2e9.webp)

![Image on page 202, not described yet](images/746a0e6a37fd.webp)

![Image on page 202, not described yet](images/5f7704d7a2ef.webp)

![Image on page 203, not described yet](images/cb15830b3f2e.webp)

![Image on page 203, not described yet](images/0b0a34e1dcc4.webp)

![Image on page 203, not described yet](images/63ab2e18ed53.webp)

![Image on page 204, not described yet](images/ef0d9e8eefc4.webp)

![Image on page 204, not described yet](images/7421e5aab9e0.webp)

![Image on page 204, not described yet](images/d425acd78022.webp)

![Image on page 205, not described yet](images/8dc6a9d59cb5.webp)

![Image on page 205, not described yet](images/1960ccbfa90b.webp)

![Image on page 206, not described yet](images/e86d459df322.webp)

![Image on page 206, not described yet](images/70b17ad65876.webp)

![Image on page 207, not described yet](images/c7956a65a007.webp)

![Image on page 207, not described yet](images/849026391ba9.webp)

![Image on page 207, not described yet](images/ed962ab4e7d2.webp)

![Image on page 208, not described yet](images/daeeb4866fd1.webp)

![Image on page 208, not described yet](images/60b3f90892a4.webp)

![Image on page 208, not described yet](images/4a9363e79912.webp)

![Image on page 209, not described yet](images/da6b1b3285bf.webp)

Ora abbiamo la gestione delle eccezioni.

Un'eccezione è un problema che si verifica durante l'esecuzione di un programma. Un'eccezione C++ è una risposta a una circostanza eccezionale che si verifica durante l'esecuzione di un programma, come ad esempio il tentativo di dividere per zero.

Le eccezioni forniscono un modo per trasferire il controllo da una parte all'altra del programma. La gestione delle eccezioni in C++ si basa su tre parole chiave: try, catch e throw.

- throw - Un programma lancia un'eccezione quando si presenta un problema. Questo viene fatto utilizzando la parola chiave throw.
- catch - Un programma cattura un'eccezione con un gestore di eccezioni nel punto del programma in cui si desidera gestire il problema. La parola chiave catch indica la cattura di un'eccezione.
- try - Un blocco try identifica un blocco di codice per il quale verranno attivate particolari eccezioni. È seguito da uno o più blocchi catch.

![Image on page 209, not described yet](images/a9abd15e3cc3.webp)

![Image on page 210, not described yet](images/a5596a398319.webp)

Abbiamo poi un esempio di parser non robusto, perché ci sono tante situazioni di possibile errore non gestito, poi sistemato con l’aggiunta delle eccezioni apposite.

![Image on page 210, not described yet](images/57d083e055d2.webp)

![Image on page 211, not described yet](images/c082762583e0.webp)

![Image on page 211, not described yet](images/d008f8326eab.webp)

![Image on page 212, not described yet](images/33f6164bd894.webp)

![Image on page 212, not described yet](images/8b9fff9d8ec1.webp)

![Image on page 213, not described yet](images/218a44f215a4.webp)

![Image on page 213, not described yet](images/759b2800c685.webp)

2 - Poco sensato!

3 - Caso più comune

![Image on page 214, not described yet](images/f29d543f4567.webp)

Un’eccezione può essere lanciata, come segue, bloccando l’ulteriore esecuzione del programma:

![Image on page 214, not described yet](images/79ef9517028e.webp)

![Image on page 214, not described yet](images/1a3c29ca12e4.webp)

![Image on page 215, not described yet](images/8490a50391bd.webp)

![Image on page 215, not described yet](images/9d5ece4099c1.webp)

![Image on page 215, not described yet](images/1c68d86585a3.webp)

![Image on page 216, not described yet](images/ee470be68e41.webp)

![Image on page 216, not described yet](images/3cf7ea1a9291.webp)

![Image on page 216, not described yet](images/a05027d6660b.webp)

Importante: Qt, ad esempio, non possiede le eccezioni di per sé, in quanto già allora presenti per tutti i compilatori. Vanno quindi definite, alla bisogna, dall’utente.

![Image on page 217, not described yet](images/fbff5ded6046.webp)

In C++ si ha la gerarchia *exception.*

L'esperienza ha dimostrato che le eccezioni si suddividono in diverse categorie. La libreria standard del C++ include una gerarchia di classi di eccezioni.

Questa gerarchia è guidata dalla classe base exception (definita nel file di intestazione ), che contiene la funzione virtuale what, che le classi derivate possono sovrascrivere per emettere messaggi di errore appropriati.

Le classi derivate immediate della classe base exception includono runtime\_error e logic\_error (entrambe definite nell'intestazione), ognuna delle quali ha diverse classi derivate. Da exception derivano anche le eccezioni lanciate dagli operatori del C++, ad esempio bad\_alloc è lanciata da new, bad\_cast è lanciata da dynamic\_cast e bad\_typeid è lanciata da typeid. Includere bad\_exception nell'elenco dei lanci di una funzione significa che, se si verifica un'eccezione inattesa, la funzione unexpected può lanciare bad\_exception invece di terminare l'esecuzione del programma (per impostazione predefinita) o chiamare un'altra funzione specificata da set\_unexpected.

Collocare un gestore di catch che cattura un oggetto di classe base prima di un catch che cattura un oggetto di una classe derivata da quella classe base è un errore logico. Il catch della classe base cattura tutti gli oggetti delle classi derivate da quella classe base; quindi, il catch della classe derivata non verrà mai eseguito.

- La classe logic\_error è la classe base di diverse classi di eccezioni standard che indicano errori nella logica del programma. Ad esempio, la classe invalid\_argument indica che è stato passato un argomento non valido a una funzione. (Una corretta codifica può, ovviamente, evitare che argomenti non validi raggiungano una funzione). La classe length\_error indica che è stata utilizzata una lunghezza superiore alla dimensione massima consentita per l'oggetto da manipolare. La classe out\_of\_range indica che un valore, come un pedice in un array, ha superato l'intervallo di valori consentito.
- La classe runtime\_error è la classe base di diverse altre classi di eccezioni standard che indicano errori in fase di esecuzione. Ad esempio, la classe overflow\_error descrive un errore di overflow aritmetico (cioè, il risultato di un'operazione aritmetica è più grande del numero più grande che può essere memorizzato nel computer) e la classe underflow\_error descrive un errore di underflow aritmetico (cioè, il risultato di un'operazione aritmetica è più piccolo del numero più piccolo che può essere memorizzato nel computer).
- Le classi di eccezione definite dal programmatore non devono necessariamente derivare dalla classe exception. Pertanto, scrivendo catch ( exception anyException ) non si garantisce la cattura di tutte le eccezioni che un programma potrebbe incontrare.

Per catturare tutte le eccezioni potenzialmente lanciate in un blocco try, utilizzare catch(...). Un punto debole della cattura delle eccezioni in questo modo è che il tipo di eccezione catturata è sconosciuto al 217 momento della compilazione. Un altro punto debole è che, senza un parametro con nome, non c'è modo di fare riferimento all'oggetto eccezione all'interno del gestore dell'eccezione.

La gerarchia delle eccezioni standard è un buon punto di partenza per la creazione di eccezioni. I programmatori possono creare programmi in grado di lanciare eccezioni standard, lanciare eccezioni derivate dalle eccezioni standard o lanciare eccezioni proprie non derivate dalle eccezioni standard. Usare catch(...) per eseguire un recupero che non dipende dal tipo di eccezione (ad esempio, liberare risorse comuni). L'eccezione può essere rigettata per avvisare gestori di catch più specifici.

![Image on page 218, not described yet](images/d539947b46df.webp)

![Image on page 218, not described yet](images/c969f0a237ed.webp)

Di C++ 11 non consideriamo:

- Puntatori smart (unique\_ptr, shared\_ptr, comunque

![Image on page 219, not described yet](images/a681d04f1e3b.webp)

da me spiegati)

- Multithreading (concorrenza)
- Lambda expressions
- R-value reference type T&& (temporanei modificabili) → se si volesse approfondire su questo (https://www.openstd.org/JTC1/SC22/WG21/docs/papers/2006/n2027.html\#:~:text=An%20rvalue%20reference%20is %20a,lvalue%20reference%20and%20rvalue%20reference)

Cambiamenti utili a noi: inferenza automatica di tipo (deduzione del tipo in base al contesto di invocazione), tramite la keyword auto.

![Image on page 219, not described yet](images/f39d9debc873.webp)

![Image on page 219, not described yet](images/98d866d67f03.webp)

![Image on page 219, not described yet](images/7b2476ad63dd.webp)

La determinazione statica del tipo delle espressioni avviene attraverso la keyword *decltype*. Similmente, l’inizializzazione in linea, alla C, con una serie di graffe dei vari array.

![Image on page 220, not described yet](images/bdb9f405a12a.webp)

![Image on page 220, not described yet](images/d650a31e5739.webp)

![Image on page 220, not described yet](images/35f3a61ff37c.webp)

![Image on page 221, not described yet](images/d9770f378c4f.webp)

![Image on page 221, not described yet](images/48479e29113c.webp)

La dichiarazione di funzione esplicitamente default è una nuova forma di dichiarazione di funzione introdotta nello standard C++11, che consente di aggiungere lo specificatore '=default;' alla fine di una dichiarazione di funzione per dichiararla come funzione esplicitamente predefinita. In questo modo il compilatore genera le implementazioni predefinite per le funzioni esplicitamente predefinite, che sono più efficienti delle implementazioni di funzioni programmate manualmente.

Ad esempio, ogni volta che dichiariamo un costruttore parametrizzato, il compilatore da solo In questo caso, possiamo usare lo specificatore default per crearne uno predefinito.

*Quali sono i vantaggi di '=default' quando si potrebbe semplicemente lasciare un corpo vuoto della funzione* *usando '{}'?*

Anche se i due comportamenti possono essere identici, ci sono comunque dei vantaggi nell'usare default rispetto al lasciare un corpo vuoto del costruttore.

I punti seguenti spiegano come:

- Dare un costruttore definito dall'utente, anche se non fa nulla, rende il tipo non un aggregato e nemmeno banale. Se si vuole che la classe sia un aggregato o un tipo banale (o, per transitività, un tipo POD), è necessario usare '= default'.
- L'uso di '= default' può essere utilizzato anche con i costruttori e i distruttori di copia. Un costruttore di copie vuoto, ad esempio, non farà la stessa cosa di un costruttore di copie predefinito (che eseguirà la copia dei suoi membri). L'uso della sintassi '= default' in modo uniforme per ognuna di queste funzioni membro speciali rende il codice più facile da leggere.

Prima del C++ 11, l'operatore delete aveva un solo scopo, quello di deallocare una memoria allocata dinamicamente.

Lo standard C++ 11 ha introdotto un altro uso di questo operatore, ovvero: Disabilitare l'uso di una funzione membro. Ciò avviene aggiungendo lo specificatore =delete; alla fine della dichiarazione della funzione.

Qualsiasi funzione membro il cui utilizzo è stato disabilitato utilizzando lo specificatore '=delete' è nota come funzione esplicitamente cancellata.

Anche se non si limita a queste, di solito viene fatto per le funzioni implicite.

*Quali sono i vantaggi di delete esplicito delle funzioni?*

- L'eliminazione di funzioni membro speciali fornisce un modo più pulito per evitare che il compilatore generi funzioni membro speciali che non vogliamo. (Come dimostrato nell'esempio "Disabilitazione dei costruttori di copie").
- L'eliminazione di normali funzioni membro o non membro impedisce che promozioni di tipo problematiche causino la chiamata di una funzione non voluta (come dimostrato nell'esempio "Disabilitazione della conversione indesiderata degli argomenti").

La già discussa keyword *override*:

![Image on page 222, not described yet](images/098f914c3bf5.webp)

Per dichiarare l’ultimo overriding, si usa le keyword *final*.

![Image on page 223, not described yet](images/1bb970b8948b.webp)

final non richiede che la funzione sovrascriva qualcosa in primo luogo. Il suo effetto è definito come: “Se una funzione virtuale f in una classe B è marcata con lo specificatore final e in una classe D derivata da B una funzione D::f sovrascrive B::f, il programma è malformato.”

Questo è quanto. Ora override final significherebbe semplicemente "Questa funzione sovrascrive una funzione della classe base (override) e non può essere sovrascritta essa stessa (final)". *final da solo imporrebbe un requisito più debole. override e final hanno un comportamento indipendente.* *Si noti che final può essere usato solo per le funzioni virtuali*

Quindi la dichiarazione:

```
void foo() final;
```

è effettivamente uguale a

```
virtual void foo() final override;
```

Poiché entrambe richiedono che foo sovrascriva qualcosa, la seconda dichiarazione utilizza override, mentre la prima è valida se e solo se foo è implicitamente virtuale, cioè quando foo sovrascrive una funzione virtuale chiamata foo in una classe base, il che rende foo nella classe derivata automaticamente virtuale. Pertanto, l'override sarebbe superfluo nelle dichiarazioni in cui è presente final, ma non virtual. Tuttavia, quest'ultima dichiarazione esprime l'intento in modo molto più chiaro e dovrebbe essere preferita.

![Image on page 223, not described yet](images/af09e781f7af.webp)

*Esercizio: final può permette al compilatore di ottimizzare la devirtualizzazione*. (link di riferimento: https://quuxplusone.github.io/blog/2021/02/15/devirtualization/\#when-we-know-a- 223 proof-of-leafness-for-its-static-type)

Il caso di esempio è:

```
void test() {
    Apple o;
    o.f();
}
```

Non importa se *Apple::f* è virtuale; tutto ciò che il dispatch virtuale fa è invocare il metodo sul tipo dinamico effettivo dell'oggetto, e in questo caso sappiamo che il tipo dinamico effettivo è proprio *Apple*. Il dispatch statico e dinamico dovrebbe dare lo stesso risultato in questo caso.

Un compilatore sufficientemente intelligente userà l'analisi del flusso di dati per ottimizzare casi non banali come:

*Derived d;*

```
Base *p = &d;
p->f();
```

Si scopre che anche questo semplice espediente è sufficiente per ingannare MSVC (compilatore di Microsoft Visual Studio) e ICC (Intel C++ Compiler). Il prossimo caso di test è:

*Derived da, db;*

```
Base *p = cond ? &da : &db;
p->f();
```

Questo è troppo per Clang, ma GCC riesce a sopravvivere... finché non si spostano le conversioni in *Base\** all'interno di una condizione! Qui è dove anche l'analisi di GCC fallisce (analisi con Godbolt/compilatore creato da un dipendente di Google con GCC/Clang supportati (in tutte le versioni ed architetture), dando una documentazione, highlighting del codice e filtri in tempo reale):

*Derived da, db;*

```
Base *p = cond ? (Base*)&da : (Base*)&db;
p->f();
```

Quando conosciamo una "proof of leafness (dimostrazione per ramificazione)" per il suo tipo static Supponiamo di ricevere un puntatore da un'altra parte del sistema. Conosciamo il suo tipo statico (ad esempio *Derived\**), ma non conosciamo il tipo dinamico dell'istanza dell'oggetto a cui punta. Tuttavia, il compilatore può devirtualizzare una chiamata a *Derived::f* se riesce a dimostrare in qualche modo che nessun tipo dell'intero programma può mai sovrascrivere *Derived::f*.

Dimostrazione con *final*

La più semplice "proof of leafness" si ha quando si segna *Derived* come final.

```
struct Base {
    virtual int f();
struct Derived final : public Base {
    int f() override { return 2; }
int test(Derived *p) {
    return p->f();
}
```

Un puntatore di tipo *Derived\** deve puntare a un'istanza di oggetto che sia "almeno Derived", cioè Derived o uno dei suoi figli. Poiché Derived è finale, non può avere figli; pertanto, il tipo dinamico dell'istanza deve essere esattamente Derived e il compilatore può devirtualizzare questa chiamata.

Oppure si può contrassegnare il metodo specifico *Derived::f* come final.

La stessa analisi dovrebbe essere applicata indipendentemente dal fatto che Derived::f sia dichiarato in Derived stesso o ereditato da Base. Quindi, per esempio, il compilatore dovrebbe essere ugualmente in grado di devirtualizzare il metodo.

```
struct Base {
    virtual int f() { return 1; }
};
struct Derived final : public Base {};
int test(Derived *p) {
    return p->f();
}
```

GCC, Clang e MSVC superano questo test (Godbolt, caso uno); ICC 21.1.9 viene ingannato.

Una prova assolutamente bizzarra è quella di osservare che quando il distruttore della classe C è final, C deve essere senza figli, perché se C avesse un figlio, il figlio dovrebbe avere un distruttore (dato che non si può creare una classe senza un distruttore), che quindi sovrascriverebbe il distruttore di C, il che non è consentito. Clang avverte i distruttori finali e li ottimizza.

Prova per collegamento interno

Una classe il cui nome ha un legame interno non può essere chiamata al di fuori dell'unità di traduzione corrente. Pertanto, non può nemmeno essere derivata dall'esterno dell'unità di traduzione corrente! Se non ha figli nell'unità di traduzione corrente - o almeno non ha figli che sovrascrivono i suoi metodi - le chiamate alle sue funzioni virtuali sono devirtualizzabili.

```
namespace {
    class BaseImpl : public Base {};
}
int test(Base *p) {
    return static_cast<BaseImpl*>(p)->f();
}
```

Se p punta davvero a un'istanza di un oggetto che è "almeno BaseImpl", il compilatore può dimostrare che l'istanza deve essere esattamente BaseImpl. (E se p non punta a un'istanza che sia "almeno BaseImpl", il programma ha comunque un comportamento non definito).

Nelle situazioni reali, è comune avere una classe base esposta pubblicamente nel file di intestazione e poi una o più implementazioni derivate strettamente legate a un singolo file .cpp. Se si fa il passo più lungo della gamba e si mettono le implementazioni derivate in namespace anonimi, si può aiutare la logica di devirtualizzazione del compilatore. Naturalmente, per definizione, qualsiasi beneficio sarà limitato a quel singolo file .cpp!

Un altro modo in cui il nome di un tipo può avere un collegamento interno è quando si tratta dell'istanziazione di un modello di classe in cui uno dei parametri del modello coinvolge un nome con 225 collegamento interno. Se il nome T ha un legame interno, allora anche E\<T\> ha un legame interno, anche se E stesso ha un legame esterno, perché non si può nominare E\<T\> senza nominare T. (Si noti che in questo caso T deve essere un "vero nome"; non stiamo parlando di alias di tipo).

È anche possibile creare un tipo il cui nome ha un collegamento esterno, ma in cui il compilatore può dimostrare che il tipo deve essere incompleto in ogni altro TU (Translation Unit/output del preprocessore). Per esempio,

```
namespace {
    class Internal {};
}
class External { Internal m; };
```

Qualsiasi altro TU può dichiarare la classe External; come tipo incompleto, ma questi output non possono mai completare il tipo, perché non possono nominare i tipi dei suoi membri. Non si può derivare da un tipo incompleto. Quindi, tutti i tipi derivati da External (se ce ne sono) devono essere presenti in questo TU; se non ce ne sono, beh, questa è una prova di assenza! Solo GCC rileva questa situazione.

Ulteriore riferimento: https://devblogs.microsoft.com/cppblog/the-performance-benefits-of-final-classes/ Lo specificatore final in C++ indica una classe o una funzione membro virtuale che non può essere derivata o sovrascritta. Ad esempio, si consideri il codice seguente:

```
struct base {
  virtual void f() const = 0;
};
struct derived final : base {
  void f() const override {}
};
```

Se si tenta di scrivere una nuova classe che deriva da \`*derived*\`, si ottiene un errore del compilatore:

```
struct oh_no : derived {
};
```

*\<source\>(9): error C3246: 'oh\_no': cannot inherit from 'derived' as it has been declared as 'final'* *\<source\>(5): note: see declaration of 'derived'*

Lo specificatore *final* è utile per esprimere ai lettori del codice che una classe non deve essere derivata e far sì che il compilatore la faccia rispettare, ma può anche migliorare le prestazioni favorendo la devirtualizzazione.

Devirtualizzazione

Le funzioni virtuali richiedono una chiamata indiretta attraverso la vtable, che è più costosa di una chiamata diretta a causa delle interazioni con la branch prediction (predizione dei salti nella CPU) e la cache delle istruzioni, e dell'impossibilità di effettuare ulteriori ottimizzazioni dopo l'inlining della chiamata.

La devirtualizzazione è un'ottimizzazione del compilatore che cerca di risolvere le chiamate a funzioni virtuali in fase di compilazione anziché in fase di esecuzione. In questo modo si eliminano tutti i problemi sopra descritti e si possono migliorare notevolmente le prestazioni del codice che utilizza molte chiamate virtuali1.

Ecco un esempio minimo di devirtualizzazione:

```
struct dog {
  virtual void speak() {
    std::cout << "woof";
  }
};
int main() {
  dog fido;
  fido.speak();
}
```

In questo codice, anche se dog::speak è una funzione virtuale, l'unico risultato possibile di main è l'emissione di "bau". Se si osserva l'output del compilatore, si noterà che MSVC, GCC e Clang riconoscono questo aspetto e inseriscono la definizione di dog::speak in main, evitando la necessità di una chiamata indiretta.

Il beneficio di final

Lo specificatore *final* può fornire al compilatore maggiori opportunità di devirtualizzazione, aiutandolo a identificare più casi in cui le chiamate virtuali possono essere risolte in fase di compilazione. Torniamo all'esempio iniziale:

```
struct base {
  virtual void f() const = 0;
};
struct derived final : base {
  void f() const override {}
};
```

Si consideri la funzione:

```
void call_f(derived const& d) {
  d.f();
}
```

Poiché *derived* è contrassegnato come *final*, il compilatore sa che non può essere derivato da altri. Ciò significa che la chiamata a f chiamerà sempre e solo derived::f; quindi, la chiamata può essere risolta in fase di compilazione. Come prova, ecco l'output del compilatore per call\_f su MSVC quando derived o derived::f sono contrassegnati come final: *ret 0*

Si può notare che il *derived::f* è stato inserito nella definizione di *call\_f*. Se togliessimo lo specificatore final dalla definizione, l'assembly avrebbe questo aspetto: *mov rax, QWORD PTR \[rcx\]* *rex\_jmp QWORD PTR \[rax\]*

Questo codice carica la vtable da d, quindi effettua una chiamata indiretta a *derived::f* attraverso il puntatore alla funzione memorizzato nella posizione corrispondente.

Il costo del caricamento del puntatore e del salto può sembrare poco, dato che si tratta di due sole istruzioni, ma ricordate che questo potrebbe comportare un errore di predizione del ramo e/o una mancanza di cache delle istruzioni, con conseguente stallo della pipeline. Inoltre, se ci fosse più codice in call\_f o nelle funzioni che la chiamano, il compilatore potrebbe essere in grado di ottimizzarlo in modo molto più aggressivo, data la piena visibilità del codice che verrà eseguito e l'analisi aggiuntiva che ciò consente.

Conclusione

Contrassegnare le classi o le funzioni membro come definitive può migliorare le prestazioni del codice, dando al compilatore più opportunità di risolvere le chiamate virtuali in fase di compilazione.

Valutate se nelle vostre basi di codice ci sono punti che ne trarrebbero beneficio e misuratene l'impatto! Per dichiarare i puntatori nulli, normalmente si usa la keyword *nullptr*.

Nel C++ Standard, ciò corrisponde anche a 0.

![Image on page 228, not described yet](images/4dae822798a3.webp)

![Image on page 228, not described yet](images/9d00ca55f3d5.webp)

![Image on page 229, not described yet](images/c638d0c82a45.webp)

![Image on page 229, not described yet](images/0da09856b3fe.webp)

![Image on page 230, not described yet](images/4810399336b8.webp)

![Image on page 231, not described yet](images/a671e6596e02.webp)

![Image on page 231, not described yet](images/6b2585fb488b.webp)
