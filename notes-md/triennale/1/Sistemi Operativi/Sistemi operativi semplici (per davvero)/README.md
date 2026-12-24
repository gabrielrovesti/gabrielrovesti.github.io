---
title: "Sistemi operativi semplici (per davvero)"
lang: it
pages: 115
---

# Sistemi operativi semplici (per davvero)

![Image on page 1, not described yet](images/c2850142a586.webp)

## Sistemi operativi semplici (per davvero)

### Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

### Introduzione

Si definisce *sistema operativo* un insieme di utilità progettate per:

1) Offrire all’utente un’astrazione più semplice e potente della macchina assembler, dunque una macchina virtuale, definita come ambiente virtuale dove eseguire applicazioni e originariamente per sistemi multiutente. Essa deve essere semplice da usare (senza bisogno di conoscenze di microprogrammazione) e potente (es., usando la memoria secondaria per realizzare una più ampia memoria principale virtuale).

2) Gestire in maniera ottimale le risorse fisiche e logiche dell’elaboratore (definendo l’ottimalità come minimizzazione dei tempi di attesa e la massimizzazione dei lavori svolti per unità di tempo).

Un *processo* è un programma in esecuzione e corrisponde a:

1) L’insieme ordinato di stati assunti dal programma nel corso dell’esecuzione (sulla sua macchina virtuale)

2) L’insieme ordinato delle azioni effettuate dal programma nel corso dell’esecuzione (sulla sua macchina virtuale)

Esso ha un suo spazio di indirizzamento logico, in quanto possiede una parte di memoria della macchina virtuale che può leggere e scrivere, organizzata ad esempio in pagine o segmenti e rappresentano i dati del programma e le sue aree di lavoro.

In un sistema coesistono processi utente e di S/O e possono cooperare tra loro ma hanno privilegi diversi. Avanzano concorrentemente, dato che il S/O assegna loro le risorse necessarie secondo diverse politiche di ordinamento (es. a divisione di tempo/priorità). Spesso hanno bisogno di dover comunicare tra loro e il S/O deve essere in grado di fornire i meccanismi e i servizi necessari.

Un processo può creare processi “figli” (ad esempio, un processo interprete di comandi (shell) lancia un processo figlio per eseguire un comando di utente) ed essi vengono:

- creati per eseguire un lavoro
- sospesi per consentire l’esecuzione di altri processi
- terminati al compimento del lavoro assegnato (un processo figlio che sopravvive alla terminazione del processo padre è detto “orfano” e può essere molto dannoso)

Riporta questi stati di avanzamento:

![Image on page 4, not described yet](images/bfecf3e66903.webp)

Il *gestore dei processi* costituisce il cuore o nucleo del S/O (kernel) e gestisce ed assicura l’avanzamento dei processi (ognuno col suo stato di avanzamento come si vede sopra) e la scelta del processo da eseguire ad un dato istante si chiama ordinamento (scheduling).

Il gestore decide il cambio di stato dei processi, in particolare:

- per divisione di tempo
- per trattamento di eventi (es. risorsa libera/occupata

Esso inoltre ha il compito di gestire il nucleo del S/O e di:

- gestire l’avanzamento dei processi, registrando ogni transizione nel loro stato di attivazione - gestire le interruzioni esterne (all’esecuzione corrente) causate da eventi di I/O o situazioni anomale rilevate da altri processi o componenti del S/O
- consentire ai processi di accedere a risorse di sistema e di attendere eventi

La politica di ordinamento deve essere equa (fair → fairness), perché i processi pronti per eseguire devono avere l'opportunità di farlo e processi in attesa di risorse devono avere l'opportunità di accederle. I meccanismi e servizi di comunicazione e sincronizzazione devono essere efficaci, in quanto il dato (o segnale) inviato da un processo mittente deve raggiungere il destinatario in un tempo breve e in modo sicuro.

Viene definita *risorsa* un qualsiasi elemento fisico (hardware) o logico (realizzato a software) necessario alla creazione, esecuzione e avanzamento di processi.

Le risorse possono essere

- Durevoli (es., CPU)
- Consumabili (es., memoria fisica)
- Ad accesso divisibile o indivisibile
- Divisibile se tollera alternanza con accessi di altri processi
- Indivisibili se non tollera alternanza durante l’uso
- Ad accesso individuale o molteplice
- Molteplicità fisica o logica (virtualizzata)

La *risorsa per la CPU* è risorsa indispensabile per l’avanzamento di tutti i processi.

- A livello fisico (hardware) corrisponde alla CPU
- A livello logico (sotto gestione software) può essere vista come una macchina virtuale (offerta dal S/O alle sue applicazioni)

La *risorsa per la memoria*, invece, in scrittura è una risorsa ad accesso individuale e in lettura è risorsa ad accesso multiplo. La gestione software la virtualizza (usandola insieme alla memoria secondaria) attribuendone l’accesso ai vari processi secondo particolari politiche. Se virtualizzata, diventa riutilizzabile e prerilasciabile e altrimenti consumabile e indivisibile. Si ha una gestione velocizzata con l’utilizzo di supporto hardware.

Le risorse di I/O sono risorse generalmente riutilizzabili, non prerilasciabili, ad accesso individuale. La gestione software ne facilita l’impiego nascondendone le caratteristiche hardware e uniformandone il trattamento. L’accesso fisico ha bisogno di utilizzare programmi proprietari e specifici (es. BIOS). Per quanto riguarda il S/O può risiedere

- Permanentemente in ROM
- Soluzione tipica di sistemi di controllo industriale e di sistemi dedicati
- In memoria secondaria per essere caricato (tutto o in parte) in RAM all’attivazione di sistema (bootstrap) – Adatto a sistemi di elevata complessità oppure predisposti al controllo (alternativo) da parte di più istanze di S/O
- In ROM risiede solo il caricatore di sistema (bootstrap loader)

Di seguito, gli stati di avanzamento di un processo:

![Image on page 5, not described yet](images/d4b3a89d0f8c.webp)

Stati:

- DISATTIVATO
- Il programma è in memoria secondaria. Un supervisore lo carica in memoria mediante una chiamata di sistema che crea una struttura di controllo di processo (Process Control Block, PCB)
- PRONTO
- Il processo, pronto per l’esecuzione, rimane in attesa del suo turno
- ESECUZIONE
- Il processore è stato attribuito al processo selezionato, la cui esecuzione avanza
- ATTESA
- Il processo è sospeso in attesa di una risorsa attualmente non disponibile o di un evento non ancora verificatosi
- TERMINATO
- Il processo ha concluso regolarmente le sue operazioni e si predispone ad abbandonare la sua macchina virtuale

Transizioni:

- Crea()
- Assegna una macchina virtuale a un nuovo processo, aggiornando la lista dei processi pronti (ready list)
- Avvia()
- Manda in esecuzione il primo processo della lista dei pronti
- Sospendi()
- Il processo in esecuzione ha esaurito il suo quanto di tempo e torna in fondo alla lista dei pronti
- Attendi()
- Il processo richiede l’uso di una risorsa o l’arrivo di un evento e viene sospeso se la risorsa è occupata o se l’evento non si è ancora verificato
- Notifica()
- La risorsa richiesta dal processo bloccato è di nuovo libera o l’evento atteso si è verificato.

Il processo ritorna nella lista dei pronti

- Termina()
- Il processo in esecuzione termina il suo lavoro e rilascia la macchina virtuale

Modello di processo realizzato tramite struttura a tabella (Process Table), visto come array di strutture per la gestione dei processi. Ogni processo è rappresentato da un descrittore (Process Control Block) contenente:

- Identificatore del processo
- Contesto di esecuzione (stato interno) del processo
- Stato di avanzamento del processo
- Priorità (iniziale ed attuale)
- Diritti di accesso alle risorse e privilegi
- Puntatore al PCB del processo padre e degli eventuali processi figli
- Puntatore alla lista delle risorse assegnate alla macchina virtuale del processo

La tabella dei processi è un array di PCB, cioè contiene logicamente un PCB per tutti i processi correnti nel sistema. Listiamo completamente tutti i campi della tabella dei processi:

![Image on page 7, not described yet](images/0d311a34466e.webp)

Diversi metodi utili per determinare quando porre un processo in stato di esecuzione in sostituzione di un altro (switch)

- Scambio cooperativo (cooperative o non pre-emptive switching)
- Il processo in esecuzione decide quando passare il controllo al processo successivo
- Windows 3.1
- Scambio a prerilascio: il processo in esecuzione viene rimpiazzata da
- Un processo pronto a priorità maggiore (priority-based pre-emptive switching) → Sistemi detti “a tempo reale”
- All’esaurimento del suo quanto di tempo (time-sharing pre-emptive switching) → Unix, Windows NT Il componente che avvia processi all’esecuzione (ma non il selettore, scheduler!) viene detto *dispatcher*. Deve essere molto efficiente perché gestisce ogni scambio e deve salvare il contesto del processo in uscita, installare quello del processo in entrata (context switch) e affidargli il controllo della CPU.

L’efficienza del dispatcher si misura in

- Percentuale di utilizzo della CPU
- Numero di processi avviati all’esecuzione per unità di tempo
- Durata di permanenza di un processo in stato di pronto

I processi in stato di pronto sono accodati in una struttura detta lista dei pronti (ready list). La più semplice gestione della lista è con tecnica a coda (First-Come-First-Served, FCFS)

- Il primo processo ad entrare in coda sarà anche il primo avviato all’esecuzione
- Facile da realizzare e da gestire
- La garanzia di esecuzione di altri processi (fairness) dipende dalla politica di scambio
- Lo scambio cooperativo non offre garanzie

Le attività di un processo tipicamente comprendono sequenze di azioni eseguibili dalla CPU intervallate da sequenze di azioni di I/O. I processi si possono dunque classificare in

- CPU-bound
- Comprendenti attività sulla CPU e di durata molto lunga
- I/O- bound
- Comprendenti attività di breve durata sulla CPU, intervallate da attività di I/O molto lunghe

La tecnica FCFS penalizza i processi della classe I/O- bound.

Il termine CPU-bound descrive uno scenario in cui l'esecuzione di un'attività o di un programma dipende fortemente dalla CPU. Prima di andare avanti, definiamo cos'è una CPU. La CPU si riferisce solitamente all'unità di elaborazione centrale di un dispositivo informatico, come un computer desktop. È responsabile del controllo dell'esecuzione di attività e programmi in un sistema informatico. In quanto tale, un dispositivo informatico non può funzionare senza di essa.

In un ambiente CPU-bound, il più delle volte il processore è l'unico componente utilizzato per l'esecuzione. Ciò significa che gli altri componenti del sistema informatico sono raramente utilizzati durante l'esecuzione. 7 A causa di questa dipendenza, tutto ciò che riguarda l'esecuzione dei programmi dipende dalla CPU. Di conseguenza, se vogliamo che un programma venga eseguito più velocemente, dobbiamo aumentare la velocità della CPU.

Inoltre, le operazioni legate alla CPU tendono ad avere pochi e lunghi burst della CPU. Il burst della CPU si riferisce alla quantità di tempo impiegata per eseguire un'attività, di solito con la CPU. Di conseguenza, è sempre consigliabile assegnare una priorità più bassa a questi task per evitare di sprecare risorse. Imponendo la suddivisione di tempo (time-sharing) sulla politica FCFS si deriva una tecnica di rotazione detta *round-robin.* Ogni task pronto viene eseguito turno per turno solo in una coda ciclica per una fetta di tempo limitata. Vediamone l’applicazione su tre processi A, B e C con tempi di esecuzione 2, 5 e 10 ms e quanto di tempo 2 ms:

![Image on page 8, not described yet](images/a24c0a52f49b.webp)

Vediamo un’idea di politica a rotazione con priorità, in cui si ha l’inserzione di processo in coda di appartenenza al proprio livello di priorità e un ordinamento in coda per priorità decrescente, con una selezione basata prima di tutto sulla priorità stessa e con una giusta divisione di tempo.

![Image on page 8, not described yet](images/73f29bd23430.webp)

A ogni singolo processo possiamo attribuire una priorità individuale che denota il suo livello di privilegio nel sistema. Processi diversi possono poi essere categorizzati per attributi (p.es., CPU- bound, I/O- bound). Possiamo allora istituire una coda per ciascuna categoria di processo e ordinarla a priorità. Stabiliamo poi una politica di ordinamento tra code (p.es.: round-robin) ed otteniamo una politica di ordinamento a livelli, con rotazione tra code e con priorità entro ciascuna coda.

Possiamo anche facilmente (e utilmente) definire una politica duale alla precedente.

Istituiamo una coda per ogni livello di priorità attribuita ai processi e selezioniamo la coda a priorità più 8 elevata. Applichiamo la politica a rotazione (round-robin) sul processo selezionato. Così otteniamo la politica a priorità con rotazione, con apposita selezione prioritaria tra code e a rotazione equa entro ciascuna coda.

![Image on page 9, not described yet](images/e0a8aaea1818.webp)

### Sincronizzazione

Processi indipendenti possono avanzare concorrentemente senza alcun vincolo di ordinamento reciproco • In realtà molti processi condividono risorse e informazioni funzionali. Per gestire la loro condivisione servono meccanismi di sincronizzazione di accesso.

![Image on page 9, not described yet](images/25e84d19de30.webp)

![Image on page 9, not described yet](images/cbbf8cb54b07.webp)

Questo problema è detto race condition: il risultato finale dell'esecuzione dei processi dipende dalla temporizzazione o dalla sequenza con cui vengono eseguite le loro istruzioni. La sezione critica (o regione 9 critica) è la porzione di codice che delimita l’accesso a una risorsa condivisa tra più flussi di esecuzione di un sistema concorrente ed è dove si determina la race condition.

La modalità di accesso indivisa a una variabile condivisa viene detta “in mutua esclusione”. L’accesso consentito a un processo inibisce quello simultaneo di qualunque altro processo utente fino al rilascio della risorsa. Si utilizza una variabile logica “lucchetto” (lock) che indica se la variabile condivisa è al momento in uso a un altro processo che è anche detta “struttura mutex” (mutual exclusion).

Come viene implementata? Mostriamo prima una soluzione che non funziona.

![Image on page 10, not described yet](images/e41c4b7ad64a.webp)

Ciascuno dei due processi può essere prerilasciato dopo aver letto la variabile lock ma prima di esser riuscito a modificarla.

Questa situazione è ancora una race condition e può generare pesanti inconsistenze. Inoltre, l’algoritmo mostrato richiede attesa attiva (busy wait) che causa spreco di tempo di CPU a scapito di altre attività a maggior valore aggiunto.

Quindi, la busy wait è l’attesa con verifica continua che una variabile cambi valore. Il processore rimane occupato con questa inutile verifica continua, invece che progredire con operazioni che possano far cambiare valore a lock.

Una soluzione al problema della sincronizzazione di processi è ammissibile se soddisfa le seguenti quattro condizioni:

1. Garantire accesso esclusivo

2. Garantire attesa finita

3. Non fare assunzioni sull’ambiente di esecuzione

4. Non subire condizionamenti dai processi esterni alla sezione critica

Possibili soluzioni: 1)

![Image on page 10, not described yet](images/470d50aedb66.webp)

Tre gravi difetti → soluzione non ammissibile!

- Uso di attesa attiva (busy wait)
- Condizionamento esterno alla sezione critica
- Rischio di race condition sulla variabile di controllo 2)

![Image on page 11, not described yet](images/0a9cc53df698.webp)

Proposta da G. L. Peterson, migliore della precedente ma ingenua rispetto al funzionamento dei processori (multicore) di oggi e si applica solo a coppie di processi

Immaginiamo ci siano due processi concorrenti che eseguono esattamente lo stesso codice, alternandosi sul processore

- Ognuno dei due processi vedrà sé stesso come il processo i e l’altro come il processo j
- Potendo essere i uguale solo a 0 o 1 ed essendo la controparte j = 1 – i, allora j è 0 quando i è 1 e viceversa

Ognuno dei due processi lascerà passare avanti l’altro se vede flag\[j\] come 1 e turn come sé stesso (ovvero come i, che per un processo corrisponde a 0 e per l’altro corrisponde a 1)

- Significato semplificato: «anche l’altro processo ha richiesto l’accesso e io sono arrivato per secondo visto che turn ha il mio identificativo (ho quindi sovrascritto l’identificativo dell’altro)»

La condizione di uscita in *IN()* impone che il processo i resti in attesa attiva fin quando il processo j non abbia invocato *OUT()*

- Per cui flag\[j\] = *FALSE*
- Si ha attesa attiva quando non vi sia coerenza tra la richiesta di turn e lo stato dell’altro processo

Su flag\[\] non vi può essere scrittura simultanea che si ha invece su *turn* –La condizione di uscita è però espressa in modo da evitare il rischio di race condition e non viene decisa solo dal valore assunto da *turn*

Esempio:

- Supponiamo vada in esecuzione prima il processo *0 (P0)*
- Esso vedrà i come 0 e j come 1
- flag\[0\] sarà posta a 1
- Supponiamo che ora *P0* sia prerilasciato prima di modificare la variabile *turn* e vada in esecuzione il *processo 1 (P1)*
- Esso vedrà i come 1 e j come 0
- flag\[1\] sarà posta a 1
- *turn* sarà posta a 1 (ovvero sé stesso)

![Image on page 11, not described yet](images/6c32b682295b.webp)

Supponiamo che ora anche P1 sia prerilasciato e torni in esecuzione P0 (continuando l’esecuzione precedente

- *turn* sarà posta a 0 (ovvero sé stesso)
- La condizione while è verificata e P0 si trova in attesa attiva (ripetendo while senza sosta fino al nuovo prerilascio)

A un certo punto P0 sarà prerilasciato a favore di P1

- P1 non soddisfa la condizione while e quindi prosegue nella sezione critica gestita in mutua esclusione
- Se P1 dovesse essere prerilasciato, P0 si troverebbe ancora in attesa attiva fino a rilasciare il processore; potrà entrare in sezione critica solo quando P1 concluderà la sua sezione critica, chiamando *OUT* e ponendo 11 quindi flag\[1\] = *FALSE*

*Tecniche complementari e/o alternative*:

- Disabilitazione delle interruzioni
- Previene il prerilascio dovuto all’esaurimento del quanto di tempo e/o la promozione di processi a più elevata priorità
- Può essere inaccettabile per sistemi soggetti a interruzioni frequenti
- Sconsigliabile lasciare controllo interrupt a utenti (e se non li riattivano?) e inutile con due processori
- Supporto hardware diretto: *Test-and-Set-Lock*
- Cambiare atomicamente valore alla variabile di lock se questa segnala “libero”
- Evita situazioni di race condition ma comporta sempre attesa attiva

![Image on page 12, not described yet](images/05e004c6c193.webp)

Sia la soluzione di Peterson che quella TSL sono corrette ma hanno il difetto di eseguire busy wait . Ulteriore possibile problema: *Inversion priority*.

- Consideriamo due processi: • H (ad alta priorità) e L (a bassa priorità)
- Supponiamo che H prerilasci il processore per eseguire I/O
- Supponiamo che H concluda le operazioni di I/O mentre L si trova nella sua sezione critica - H rimarrà bloccato in busy waiting perché L non avrà più modo di concludere la sezione critica

Il problema del produttore-consumatore (conosciuto anche con il nome di problema del buffer limitato o bounded-buffer problem, presentato sotto) è un esempio classico di sincronizzazione tra processi. Il problema descrive due processi, uno produttore (in inglese producer) ed uno consumatore (consumer), che condividono un buffer comune, di dimensione fissata. Compito del produttore è generare dati e depositarli nel buffer in continuo. Contemporaneamente, il consumatore utilizzerà i dati prodotti, rimuovendoli di volta in volta dal buffer. Il problema è assicurare che il produttore non elabori nuovi dati se il buffer è pieno, e che il consumatore non cerchi dati se il buffer è vuoto.

La soluzione per il produttore è sospendere la propria esecuzione se il buffer è pieno; non appena il consumatore avrà prelevato un elemento dal buffer, esso "sveglierà" il produttore, che ricomincerà quindi 12 a riempire il buffer. Allo stesso modo, il consumatore si sospenderà se il buffer è vuoto; non appena il produttore avrà scaricato dati nel buffer, risveglierà il consumatore. Questa soluzione può essere implementata tramite delle strategie di comunicazione tra processi, tipicamente con dei semafori. Una soluzione errata potrebbe dar luogo ad un *deadlock* (processi bloccati sempre), in cui entrambi i processi aspettano di essere risvegliati. Il problema può anche essere riscritto considerando più produttori e più consumatori distinti.

![Image on page 13, not described yet](images/ac3ce08457d5.webp)

*Soluzione sleep & wakeup*; queste ultime non vengono memorizzate. Se non c’è una sleep in attesa, le wakeup vengono perse

*Rischio race condition su variabile count*

- Il buffer è vuoto e il consumer ha appena letto che count = 0
- Prima che il consumer istanzi la sleep, lo scheduler decide di fermare il consumer e di eseguire il producer – Il producer produce un elemento e imposta count = 1
- Siccome count = 1 il producer emette wakeup (che nessuno ascolta)
- A un certo punto lo scheduler deciderà di eseguire di nuovo il consumer, il quale istanzia finalmente la sleep, ma siccome count è già stato riportato a 1 e la corrispondente wakeup è già stata emessa, il consumer non verrà più risvegliato

Soluzione mediante semaforo, dovuta ad E. W. Dijkstra (1965).

Richiede accesso indiviso (atomico) alla variabile di controllo detta semaforo

- Per questo la struttura semaforo si appoggia sopra una macchina virtuale meno potente che fornisce una modalità di accesso indiviso più primitiva
- Semaforo binario (contatore Booleano che vale 0 o 1)
- Semaforo contatore (consente tanti accessi simultanei quanto il valore iniziale del contatore)

La richiesta di accesso P, oppure down, decrementa il contatore se questo non è già 0, altrimenti accoda il chiamante. L’avviso di rilascio V, oppure up incrementa di 1 il contatore e chiede al dispatcher di porre in stato di “pronto” il primo processo in coda sul semaforo.

L’uso di una risorsa condivisa R

![Image on page 14, not described yet](images/5956fe03bc0f.webp)

è racchiuso entro le chiamate di

P e V sul semaforo associato a

R.

![Image on page 14, not described yet](images/83216494641b.webp)

Il semaforo binario (mutex) è una struttura composta da un campo valore intero e da un campo coda che accoda tutti i PCB dei processi in attesa sul semaforo.

Nel semaforo binario, il valore del semaforo è compreso tra 0 e 1. È simile al blocco mutex, ma il mutex è un meccanismo di blocco, mentre il semaforo è un meccanismo di segnalazione.

Nel semaforo binario, se un processo vuole accedere alla risorsa esegue un’operazione wait() sul semaforo e decrementa il valore del semaforo da 1 a 0. Quando rilascia la risorsa, esegue un’operazione signal() sul semaforo e incrementi il suo valore su 1. Se il valore del semaforo è 0 e un processo desidera accedere alla risorsa, esegue un’operazione wait() e si blocca fino a quando il processo corrente che utilizza le risorse rilascia la risorsa. L’accesso al campo deve essere atomico.

Il semaforo contatore ha la stessa struttura del mutex ma

![Image on page 14, not described yet](images/acdf59814d73.webp)

usa una logica diversa per il campo valore.

- (Valore \> 0) denota disponibilità non esaurita
- (Valore \< 0) denota richieste pendenti

Il valore iniziale denota la capacità massima della risorsa.

L’uso di semafori a livello di programma è ostico e rischioso. Il posizionamento improprio delle P può causare situazioni di blocco infinito (deadlock) o anche esecuzioni erronee di difficile verifica (race condition).

È indesiderabile lasciare all’utente il pieno controllo di strutture così delicate.

![Image on page 15, not described yet](images/c06c38396b76.webp)

Un diverso ordinamento delle P nel codice utente di Esempio 1 potrebbe causare situazioni di blocco infinito (deadlock)

![Image on page 15, not described yet](images/2e8540322f9d.webp)

In questo modo il consumatore non può più accedere al contenitore per prelevarne prodotti, facendo spazio per l’inserzione di nuovi → stallo = deadlock

![Image on page 15, not described yet](images/356495a6b3d4.webp)

Linguaggi evoluti di alto livello offrono strutture esplicite di controllo delle regioni critiche, originariamente dette monitor, che definisce la regione critica. Il compilatore (non il programmatore!) inserisce il codice necessario al controllo degli accessi. Esso è un aggregato di sottoprogrammi, variabili e strutture dati. Solo i sottoprogrammi del monitor possono accederne le variabili interne e solo un processo alla volta può essere attivo entro il monitor. Proprietà garantita dai meccanismi del supporto a tempo di esecuzione del linguaggio di programmazione concorrente e il codice necessario è inserito dal compilatore direttamente nel programma eseguibile.

La garanzia di mutua esclusione da sola può non bastare per consentire sincronizzazione intelligente. Due procedure operanti su variabili speciali (non contatori!) dette condition variables, consentono di modellare condizioni logiche specifiche del problema

- Wait(\< cond\>) // forza l’attesa del chiamante
- Signal(\< cond\>) // risveglia il processo in attesa

Il segnale di risveglio non ha memoria e va perso se nessuno lo attende,

1) La primitiva Wait permette di bloccare il chiamante qualora le condizioni logiche della risorsa non consentano l’esecuzione del 15

![Image on page 16, not described yet](images/d1c92cc87d8a.webp)

servizio

- Contenitore pieno per il produttore
- Contenitore vuoto per il consumatore

2) La primitiva Signal notifica il verificarsi della condizione attesa al (primo) processo bloccato, risvegliandolo – Il processo risvegliato compete con il chiamante della Signal per il possesso della CPU.

3) Wait e Signal sono invocate in mutua esclusione. Non si può verificare race condition ed è diverso dunque da sleep e wakeup visti in precedenza

Monitor e semafori non sono utilizzabili per realizzare scambio di informazione tra elaboratori. Vediamo l’esempio del *message passing/scambio di messaggi*.

![Image on page 16, not described yet](images/65d32c9f32d0.webp)

Il message passing è una tecnica per invocare un comportamento (cioè l'esecuzione di un programma) su un computer. A differenza della tecnica tradizionale di chiamare un programma per nome, il passaggio di messaggi utilizza un modello a oggetti per distinguere la funzione generale dalle implementazioni specifiche. Il programma che invoca invia un messaggio e si affida all'oggetto per selezionare ed eseguire il codice appropriato.

Per sincronizzare gruppi di processi, usiamo le barriere, che sono attività cooperative suddivise in fasi ordinate. La barriera blocca tutti i processi che la raggiungono fino all’arrivo dell’ultimo. Si applica indistintamente ad ambiente locale e distribuito e non comporta scambio di messaggi esplicito. L’avvenuta sincronizzazione dice implicitamente ai processi del gruppo che tutti hanno raggiunto un dato punto della loro esecuzione.

*Metodo per valutare l’efficacia e l’eleganza di modelli e meccanismi per la sincronizzazione tra processi* - Filosofi a cena : accesso esclusivo a risorse limitate

- Lettori e scrittori : accessi concorrenti a basi di dati
- Barbiere che dorme : prevenzione di race condition
- (Produttore e Consumatore)

Problemi pensati per rappresentare tipiche situazioni di rischio

- Stallo con blocco (deadlock)
- Stallo senza blocco (starvation)
- Esecuzioni non predicibili (race condition)

Esaminiamoli singolarmente:

1) Filosofi a cena

![Image on page 17, not described yet](images/d75a40ee47ae.webp)

![Image on page 17, not described yet](images/45f99f5fd8a8.webp)

![Image on page 17, not described yet](images/cc5412aeb7ed.webp)

Il problema ammette diverse soluzioni

1) Utilizzare in soluzione A un semaforo a mutua esclusione per incapsulare gli accessi a entrambe le forchette → Funzionamento garantito

2) In soluzione B, ciascun processo potrebbe attendere un tempo casuale invece che fisso → Funzionamento non garantito

3) Algoritmi sofisticati, con maggiore informazione sullo stato di progresso del vicino e maggior coordinamento delle attività → Funzionamento garantito

*Condizioni necessarie e sufficienti per uno stallo*

- Accesso esclusivo a risorsa condivisa
- Accumulo di risorse • I processi possono accumulare nuove risorse senza doverne rilasciare altre – Inibizione di prerilascio • Il possesso di una risorsa deve essere rilasciato volontariamente
- Condizione di attesa circolare • Un processo attende una risorsa in possesso del successivo processo in catena

*Prevenzione dello stallo*

- Prevenzione
- Impedire almeno una delle condizioni precedenti
- Riconoscimento e recupero
- Ammettere che lo stallo si possa verificare
- Essere in grado di riconoscerlo
- Possedere una procedura di recupero (sblocco)
- Indifferenza
- Considerare trascurabile la probabilità di stallo e non prendere alcuna precauzione contro di esso – Attesa circolare
- Difficile da rilevare e complessa da evitare o sciogliere

Prevenzione sulle richieste di accesso

1) A tempo d’esecuzione

- A ogni richiesta di accesso si verifica se questa possa portare allo stallo

In caso affermativo non è però chiaro cosa convenga fare e la verifica a ogni richiesta è un onere molto pesante

- Assai oneroso → Occorre bloccare periodicamente l’avanzamento del sistema per analizzare lo stato di tutti i processi e verificare se quelli in attesa costituiscono una lista circolare chiusa - Lo sblocco di uno stallo comporta la terminazione forzata di uno dei processi in attesa • Il rilascio delle risorse liberate sblocca la catena di dipendenza circolare

2) Prima dell’esecuzione

- All’avvio di ogni processo si verifica quali risorse essi dovranno utilizzare così da ordinarne l’attività in maniera conveniente

3) Staticamente

- Può essere un problema non risolvibile

### Esercizi sincronizzazione

![Image on page 18, not described yet](images/d39328f92f99.webp)

![Image on page 18, not described yet](images/fbaae79a395c.webp)

![Image on page 18, not described yet](images/512acb51656c.webp)

![Image on page 18, not described yet](images/9c9a25e265e0.webp)

![Image on page 19, not described yet](images/0f12a0edb595.webp)

![Image on page 19, not described yet](images/c6258e560324.webp)

![Image on page 20, not described yet](images/76866898f7d0.webp)

![Image on page 20, not described yet](images/5fc1148e8661.webp)

![Image on page 20, not described yet](images/95e4ecfae061.webp)

![Image on page 20, not described yet](images/c870d3db6cd9.webp)

![Image on page 21, not described yet](images/00d9d639e7ba.webp)

![Image on page 21, not described yet](images/febacb45d55f.webp)

L'algoritmo del banchiere è un

![Image on page 22, not described yet](images/f5733ca35ae6.webp)

algoritmo per l'allocazione delle risorse e per evitare i deadlock che verifica la sicurezza simulando l'allocazione di una quantità massima predeterminata di tutte le risorse; quindi, effettua un controllo dello "stato s" per verificare la presenza di eventuali attività, prima di decidere se l'allocazione deve essere autorizzata a continuare.

L'algoritmo del banchiere si chiama così perché viene utilizzato nel sistema bancario per verificare se un prestito può essere concesso o meno a una persona. Supponiamo che in una banca ci sia un numero n di correntisti e che la somma totale dei loro soldi sia S. Se una persona chiede un prestito, la banca sottrae prima l'importo del prestito dal totale dei soldi che la banca ha e se l'importo rimanente è maggiore di S, allora solo il prestito viene concesso. Questo viene fatto perché se tutti i correntisti vengono a ritirare il loro denaro, la banca può farlo facilmente.

In altre parole, la banca non stanzierebbe mai il proprio denaro in modo tale da non poter più soddisfare le esigenze di tutti i suoi clienti. La banca cercherà di essere sempre al sicuro.

![Image on page 22, not described yet](images/f4cd14bbbe21.webp)

![Image on page 23, not described yet](images/d1dcc37f9c54.webp)

![Image on page 23, not described yet](images/f628b55eab67.webp)

![Image on page 23, not described yet](images/5064382cb247.webp)

![Image on page 23, not described yet](images/fafda505ca6e.webp)

![Image on page 24, not described yet](images/98887bcfd524.webp)

![Image on page 24, not described yet](images/3ea6b58c2555.webp)

![Image on page 24, not described yet](images/3c7ef8c799e3.webp)

![Image on page 24, not described yet](images/8a7910b06d2f.webp)

![Image on page 25, not described yet](images/b87b9f968e06.webp)

![Image on page 25, not described yet](images/bf7c6eee6a2f.webp)

![Image on page 25, not described yet](images/38149d0b6090.webp)

![Image on page 25, not described yet](images/51d6ef02563e.webp)

![Image on page 25, not described yet](images/5ca2be1c5ee7.webp)

![Image on page 25, not described yet](images/8cb45adc65cd.webp)

![Image on page 26, not described yet](images/eb1083cde4fa.webp)

![Image on page 26, not described yet](images/0794f69e0df4.webp)

![Image on page 26, not described yet](images/0fab0aeddb0a.webp)

![Image on page 26, not described yet](images/6444f44859b9.webp)

![Image on page 26, not described yet](images/cf540624d452.webp)

![Image on page 27, not described yet](images/f79146387522.webp)

![Image on page 27, not described yet](images/4fa7597ef523.webp)

![Image on page 27, not described yet](images/84fc676804c5.webp)

![Image on page 27, not described yet](images/41cccfee6c40.webp)

### Politiche di ordinamento

Ogni processo è associato a un descrittore chiamato Process Control Block che ne specifica le caratteristiche distintive e relaziona il processo alla sua macchina virtuale:

- Identificatore del processo
- Contesto di esecuzione del processo (tutte le informazioni necessarie a ripristinarne lo stato d’esecuzione dopo una sospensione o un prerilascio)
- Stato di avanzamento del processo (quindi, puntatore (d)alla lista del processi in quello stato) – Priorità (iniziale, corrente)
- Diritti di accesso alle risorse e altri eventuali privilegi
- Discendenza familiare (puntatore al PCB del processo genitore e degli eventuali processi figli) – Puntatore alla lista delle risorse assegnate al processo

![Image on page 28, not described yet](images/cf019e58b90d.webp)

Una decisione di scheduling è necessaria:

- alla creazione di un processo (processo genitore o figlio?) – alla terminazione di un processo (chi lo sostituisce?) – quando il processo si blocca (in attesa di I/O, o di semaforo,…)

Importante ad esempio per evitare *inversion priority* se un processo importante attende che uno meno importante rilasci sezione critica. Lo scheduler può non avere info necesssarie ad ogni k-esima occorrenza dell’interrupt periodico (50 – 60 Hz)

Diversi metodi per decidere come alternare i processi in esecuzione

- Scambio cooperativo (cooperative / non pre-emptive switch) → Il processo in esecuzione decide da solo quando cedere il controllo
- Scambio a prerilascio (inconsapevole) → Il processo in esecuzione viene rimpiazzato da un processo appena arrivato con maggiore importanza (priority-based pre-emptive → sistemi a tempo reale) o all’esaurimento del quanto di tempo (time-sharing pre-emptive → sistemi interattivi (Unix → Linux, Windows NT). Questo necessita di clock e sincronizzazione.

Il prerilascio si realizza tramite un meccanismo esterno all’esecuzione dei processi (un dispositivo (p.es., orologio) solleva una interruzione ed un gestore software la identifica e, se necessario, la notifica allo scheduler).

Lo scheduler è il componente del nucleo che decide l’ordinamento dei processi. È progettato prima dei processi che è chiamato a governare, adottando metriche diverse per i singoli sistemi (bath, no preemption, interattivi, sì preemption, ecc). Bisogna perciò rendere il suo operato parametrico rispetto a specifici attributi assegnati ai processi per non doverlo cambiare al variare delle applicazioni. Basta configurare opportunamente gli attributi dei processi.

Il dispatcher è il componente del nucleo che attua le scelte di ordinamento dei processi ed opera su mandato dello scheduler. Deve essere molto efficiente perché opera a ogni scambio di contesto (context switch). Salva il contesto del processo in uscita, installa quello del processo in entrata e gli affida il controllo della CPU.

L’applicazione influenza le politiche di ordinamento tramite il valore degli attributi considerati dai meccanismi del nucleo (per determinare l’ordinamento dei processi e per influenzare l’attribuzione delle risorse). L’efficienza delle politiche scelte si misura in termini di

- Percentuale di impiego utile della CPU (spesso con più processi che il kernel e il tempo di esecuzione di scheduler e dispatcher è sottratto ai processi)
- Numero di processi avviati all’esecuzione per unità di tempo (misura di produttività (throughput)) – Durata di permanenza di un processo in stato di pronto (tempo di attesa)
- Tempo di completamento (turn-around)
- Reattività rispetto alla richiesta di avvio di un processo (tempo di risposta)

La garanzia di esecuzione dei processi dipende criticamente dalla politica di scambio adottata (es. lo scambio cooperativo non offre alcuna garanzia e gli utenti in genere richiedono equità di opportunità, 28 cosiddetta fairness). I processi in stato di pronto sono registrati in una struttura detta lista dei pronti (ready list). La più semplice gestione della lista è con tecnica a coda (First-Come-First-Served, FCFS) in cui il primo processo a entrare in coda sarà anche il primo a essere avviato all’esecuzione. È molto facile da realizzare e da gestire.

![Image on page 29, not described yet](images/edc8ec0bf40d.webp)

![Image on page 29, not described yet](images/5000df171ab7.webp)

![Image on page 29, not described yet](images/bcff2cd0fdff.webp)

![Image on page 30, not described yet](images/b6de5b0e66cb.webp)

![Image on page 30, not described yet](images/d08019dcd691.webp)

I meccanismi per realizzare scelte di ordinamento e gestione dei processi risiedono nel nucleo. Le politiche sono determinate fuori dal nucleo e sono decise nello spazio delle applicazioni, scegliendo quali valori assegnare ai parametri di configurazione dei processi considerati dai meccanismi di gestione.

Diverse classi di sistemi concorrenti richiedono politiche di ordinamento di processi specifiche , con tre classi generali

1) Sistemi “a lotti” (batch)

- Ordinamento predeterminato; lavori di lunga durata e limitata urgenza; prerilascio non necessario 2) Sistemi interattivi
- Grande varietà di attività; prerilascio essenziale

3) Sistemi in tempo reale

- Lavori di durata ridotta ma con elevata urgenza; l’ordinamento deve riflettere l’importanza del processo; prerilascio possibile

Per tutti i sistemi, in generale, con le politiche di ordinamento si cerca di avere:

- Equità (fairness) nella distribuzione delle opportunità di esecuzione
- Coerenza (enforcement) nell’applicazione della politica a tutti i processi
- Bilanciamento nell’uso di tutte le risorse del sistema

In generale (si consideri che parliamo di *lavori* quando operiamo *senza prerilascio* e di *processi* quando operiamo *con prerilascio*):

- Per i sistemi a lotti:
- Massimo prodotto per unità di tempo (throughput)
- Massima rapidità di servizio per singolo lavoro (turn-around) – Media statistica
- Massimo utilizzo delle risorse di elaborazione

*Politica di ordinamento FCFS (First Come First Served)*

- Senza prerilascio, senza priorità
- Ordine di esecuzione = ordine di arrivo
- Massima semplicità, basso utilizzo delle risorse

*Politica di ordinamento SJF (Shortest job first)*

- Senza prerilascio, richiede conoscenza dei tempi richiesti di esecuzione
- Esegue prima il lavoro (job) più breve
- Non è equo con i lavori non presenti all’inizio

*Politica di ordinamento SRTN (Shortest Remaining Time Next)*

- Variante di SJF con prerilascio
- Esegue prima il processo più veloce a completare
- Tiene conto di nuovi processi quando essi arrivano
- Per i sistemi interattivi:
- Rapidità di risposta per singolo lavoro rispetto alla percezione dell’utente
- Soddisfazione delle aspettative generali dell’utente

*Politica di ordinamento OQ : Ordinamento a quanti (Round Robin, RR)*

- Con prerilascio, senza priorità
- Ogni processo esegue al più per un quanto alla volta
- Lista circolare di processi

*Politica di ordinamento OQP : Ordinamento a quanti con priorità*

- Quanti diversi per livello di priorità (attribuendo priorità a processi e facendole eventualmente variare)

*Politica di ordinamento GP : Con garanzia per processo*

- Con prerilascio e con promessa di una data quantità di tempo di esecuzione (p.es. 1/n per n processi concorrenti). Le necessità di ciascun processo devono essere note (stimate) a priori
- Esegue prima il lavoro maggiormente penalizzato rispetto alla promessa. Si ha una verifica periodica o a evento (soddisfacimento della promessa)

*Politica di ordinamento SG: Senza garanzia*

- Con prerilascio e priorità, opera sul principio della lotteria
- Ogni processo riceve numeri da giocare
- A priorità più alta corrispondono più numeri da giocare
- A ogni scelta per assegnazione di risorsa, essa va al processo possessore del numero estratto
- Le estrazioni avvengono periodicamente (= quanti) e/o a eventi (p.es. attesa di risorse non disponibili)
- Comportamento impredicibile sul breve periodo, ma tende a stabilizzarsi statisticamente nel tempo

*Politica di ordinamento GU: Con garanzia per utente*

- Come GP ma con garanzia riferita a ciascun utente (possessore di più processi)
- Per i sistemi in tempo reale:
- Rispetto delle scadenze temporali (deadline)
- Predicibilità di comportamento (predictability)

I sistemi in tempo reale sono sistemi concorrenti nei quali il valore corretto deve essere prodotto entro un tempo fissato; oltre tale limite il valore prodotto ha utilità decrescente, nulla o addirittura negativa.

L’ordinamento (scheduling) di processi deve fornire garanzie di completamento adeguate ai processi. Deve essere analizzabile staticamente (predicibile) ed il caso peggiore è sempre quando tutti i processi sono 31 pronti insieme per eseguire all’istante iniziale (critical instant).

- *Politica di ordinamento cyclic executive*
- L’applicazione consiste di un insieme fissato di processi periodici (ripetitivi) ed indipendenti con caratteristiche note
- Ciascun processo è suddiviso in una sequenza ordinata di procedure di durata massima nota
- L’ordinamento è costruito a tavolino come una sequenza di chiamate a procedure di processi fino al loro completamento
- Un ciclo detto maggiore (major cycle) racchiude l’invocazione di tutte le sequenze di tutti i processi
- Il ciclo maggiore è suddiviso in N cicli minori (minor cycle) di durata fissa che racchiude l’invocazione di specifiche sottosequenze

![Image on page 32, not described yet](images/595168255da5.webp)

- *Politica di ordinamento a priorità fissa*
- Preferibilmente con prerilascio (a priorità)
- Processi periodici, indipendenti e noti
- Assegnazione di priorità secondo il periodo (rate monotonic)
- Per scadenza uguale a periodo (D = T), priorità maggiore per periodo più breve
- Test di ammissibilità sufficiente ma non necessario per n processi indipendenti

![Image on page 32, not described yet](images/c330eaee937a.webp)

Dove U è il fattore di utilizzo, Ci è il tempo di calcolo del processo i, Ti è il tempo di rilascio

![Image on page 33, not described yet](images/0dc18e980dce.webp)

- *Politica di ordinamento a priorità fissa con prerilascio e scadenza inferiore a periodo (D \< T)*
- Assegnazione di priorità secondo la scadenza
- Rischio di inversione di priorità
- Processi a priorità maggiore bloccati dall’esecuzione di processi a priorità minore
- Effetto causato dall’accesso esclusivo a risorse condivise
- Può condurre a blocco circolare (deadlock)

![Image on page 33, not described yet](images/f21bdb280dc3.webp)

Esempio IP1

- Consideriamo tre processi L, M, H in ordine di priorità crescente
- Assumiamo che condividano la risorsa R (Mutex)
- Inversione di priorità
- L si aggiudica R
- H diviene attivo e vuole R
- H deve attendere che L rilasci R (il tempo d’uso di R ha durata prevedibile)
- M diviene attivo e blocca L (diverse priorità)
- H deve attendere che M finisca e che L esca dalla sezione critica

Cosa accade se nel frattempo si attivano altri processi a priorità intermedia tra M e H?

*Soluzione: Innalzamento delle priorità*

Versione base (Basic Priority Inheritance)

- La BPI non impedisce il deadlock

1. L’innalzamento avviene solo quando un processo a priorità maggiore si blocca all’ingresso di una risorsa attualmente in possesso di un processo a priorità inferiore 2. Il processo che possiede la risorsa (e che ha avuto l’innalzamento di priorità) può così terminare senza altre interruzioni e l’arrivo di un altro processo di priorità ancora superiore causa prerilascio e riporta la situazione al punto 1

Versione avanzata (Immediate ceiling priority) → Evita il deadlock

- Ogni processo j ha una priorità statica di base PBj
- Ogni risorsa condivisa i ha una priorità (ceiling) PCi pari alla massima priorità dei processi che possono richiedere di usarla
- Ogni processo j ha una priorità dinamica Pj= maxPBj, PCi risorsa condivisa i in suo possesso
- Un processo può acquisire una risorsa solo se la sua priorità dinamica corrente è maggiore del ceiling di tutte le risorse attualmente in possesso di altri processi
- Un processo a priorità maggiore può essere bloccato una sola volta durante l’intera sua esecuzione (solo per la durata della sezione critica del processo a priorità più bassa)

Esempio IP2

- Consideriamo tre processi L, M, H con priorità crescente
- Assumiamo che tutti condividano le risorse R1 e R2 (entrambe Mutex)
- Il priority ceiling di R1 e R2 è superiore alla priorità di H
- L acquisisce R1 e ne assume il ceiling poi si accinge a richiedere R2
- H diventa pronto a questo istante e vorrebbe prerilasciare L
- Ma non può perché la priorità di H non è superiore al ceiling di R1 e R2
- Quindi H resta pronto ma non riesce a prerilasciare L
- L acquisisce anche R2 e poi prosegue fino a rilasciare R1 e R2 ù
- La priorità di L ritorna al valore originale
- H ha ora priorità maggiore di L e di ogni altro eventuale M
- H può acquisire R2 proseguire e completare

La tecnica IPC impedisce il formarsi di catene di blocchi

- I processi Hi subiscono al più 1 blocco da parte di 1 processo L in possesso di risorsa R condivisa con {H}. Blocco = ritardo nel primo prerilascio

![Image on page 34, not described yet](images/cd002986d7bd.webp)

![Image on page 34, not described yet](images/378b373913d3.webp)

### Esercizi ordinamento

![Image on page 35, not described yet](images/553fe66c4b10.webp)

![Image on page 35, not described yet](images/f73bf7c551e0.webp)

![Image on page 35, not described yet](images/f19169aba7e4.webp)

![Image on page 35, not described yet](images/dea72cedf3c8.webp)

![Image on page 35, not described yet](images/b492357501a8.webp)

![Image on page 36, not described yet](images/a401032339e9.webp)

Tempo d'attesa: il tempo in cui un processo pronto per 35 l'esecuzione rimane in attesa della CPU (waiting time).

Tempo di risposta: il tempo che trascorre tra la sottomissione del processo e l'ottenimento della prima risposta.

![Image on page 36, not described yet](images/9e8ebbdae58f.webp)

![Image on page 36, not described yet](images/221a6764d401.webp)

![Image on page 36, not described yet](images/a0fc3d630624.webp)

![Image on page 36, not described yet](images/157a1df4fd97.webp)

![Image on page 37, not described yet](images/309dd0f94786.webp)

![Image on page 37, not described yet](images/049a1aa40293.webp)

![Image on page 37, not described yet](images/9028e0de3599.webp)

![Image on page 37, not described yet](images/6fdccd1a3c1f.webp)

![Image on page 38, not described yet](images/e2f19215b548.webp)

![Image on page 38, not described yet](images/f26d92508da0.webp)

![Image on page 38, not described yet](images/27707e28885c.webp)

![Image on page 38, not described yet](images/1cb8886bd0d5.webp)

![Image on page 38, not described yet](images/15f8a78a122a.webp)

![Image on page 38, not described yet](images/fc37023b34fc.webp)

![Image on page 39, not described yet](images/b959a4c36ea4.webp)

![Image on page 39, not described yet](images/7dae13481600.webp)

![Image on page 39, not described yet](images/2f8f6e253133.webp)

![Image on page 39, not described yet](images/6ac5732b6690.webp)

![Image on page 39, not described yet](images/f3fe231921d7.webp)

![Image on page 39, not described yet](images/4ecf6b964ffe.webp)

![Image on page 39, not described yet](images/eab7a42a9d60.webp)

![Image on page 40, not described yet](images/2d3a0b3683b2.webp)

![Image on page 40, not described yet](images/ba9051c7c20f.webp)

![Image on page 40, not described yet](images/16b8cb4e25e6.webp)

![Image on page 40, not described yet](images/1da7bc275b34.webp)

![Image on page 40, not described yet](images/0a8049ca84d7.webp)

![Image on page 41, not described yet](images/39fffaa34f02.webp)

![Image on page 41, not described yet](images/2aa99b29abdc.webp)

![Image on page 41, not described yet](images/ac7eb182d3c1.webp)

![Image on page 41, not described yet](images/86a631ea9c75.webp)

![Image on page 41, not described yet](images/f85cb81d0f7d.webp)

![Image on page 42, not described yet](images/baf8eaf83b1a.webp)

![Image on page 42, not described yet](images/8b27c0225f5e.webp)

![Image on page 42, not described yet](images/f34043f2fe92.webp)

![Image on page 42, not described yet](images/b61de140ccb9.webp)

![Image on page 42, not described yet](images/e8e604417e14.webp)

![Image on page 43, not described yet](images/e095a543163a.webp)

![Image on page 43, not described yet](images/a3d439304658.webp)

### Ricapitolazione concerti di base

La gerarchia di memoria è così organizzata:

![Image on page 43, not described yet](images/911016bd8c78.webp)

I registri sono interni alla CPU; dimensione:

- 32 bit su processori a 32-bit
- 64 bit su processori a 64-bit
- La cache è controllata dall’hardware ed è suddivisa in blocchi chiamati line con ampiezza tipica 64 B – L1 dentro la CPU, L2 adiacente alla CPU
- L2 condivisa (Intel) o propria di ciascun core (AMD)?
- Hit (2 cicli di clock), miss (memoria)
- Write through, copy back
- I dischi magnetici hanno capienza 100 volte superiore e costo/bit 100 volte inferiore rispetto alla RAM – Ma per tempo di accesso 1000 volte peggiore

HDD è la parte più lenta del PC

![Image on page 44, not described yet](images/d6731c38df5a.webp)

- SSD formati da insieme di chip e non da disco e 43 testina
- Simile a memorie flash come le chiavette USB (ma più veloci)
- Non ha parti fisiche in movimento
- Più solidi di un HDD (no movimento…)
- Più veloci di un HHD (fino anche a 200 volte)
- Non c’è frammentazione (no movimento…)
- Silenziosi (no movimento…)
- Consumo elettricità/batteria inferiore (2W vs 6W come picco)
- Più leggeri di un HDD
- Tipicamente meno capienti di un HDD
- Più costosi
- Continue scritture e riscritture usurano le celle

SSD veloce e poco capiente per software base

- Sistema Operativo e altre applicazioni di uso molto frequente
- HDD molto capiente ed economico per applicazioni di uso infrequente e file
- es. foto, musica, film, ma non solo
- In questo modo si ottiene una macchina molto veloce all’avvio e nella maggior parte dei casi mentre si mantiene comunque un’ampia capacità di immagazzinamento dati

CMOS è una memoria volatile ma alimentata da una piccola batteria. il CMOS può essere inteso anche come una tecnologia utilizzata per la produzione di circuiti integrati. Pur trovando ampio utilizzo nella produzione di microprocessori, microcontroller, memoria RAM statica (SRAM, acronimo di static RAM) e altre tipologie di processori logici digitali, la sigla CMOS ha finito con l'essere legata a doppio filo con un particolare componente delle motherboard.

- Memorizza ora e da quale disco fare boot
- Memorizza impostazioni BIOS diverse da default

Interazione memoria-programmi:

- Come proteggere i programmi tra loro e il kernel dai programmi
- Come gestire la rilocazione
- Quando si compila un programma non si sa in che area della memoria verrà caricato
- Soluzione hardware, due registri (base e limite)
- Verifica e somma base+indirizzo costa qualche ciclo di CPU

![Image on page 44, not described yet](images/f95b5abb8ae4.webp)

Nella sua forma più rudimentale la ripartizione della RAM tra processi distinti utilizza 2 registri speciali – Base e limite, i cui valori formano parte importante del contesto del processo – L’allocazione del processo in RAM richiede rilocazione della sua memoria virtuale

- In generale la gestione dello spazio di memoria virtuale dei processi utilizza un dispositivo di MMU (Memory Management Unit) logicamente interposto tra CPU e memoria
- Sotto la responsabilità del Sistema Operativo
- Attenzione: a ogni context switch la cache è piena di dati del processo precedente

![Image on page 45, not described yet](images/74036916e418.webp)

L’uso delle interruzioni per l’interazione con i dispositivi evita il ricorso al polling

- L’interazione tipica avviene in 4 passi successivi come illustrato in figura

1. Il gestore del dispositivo programma il controllore di dispositivo scrivendo nei suoi registri di interfaccia

2. Il controllore agisce sul dispositivo e poi informa il controllore delle interruzioni 3. Il controllore delle interruzioni asserisce un valore (pin) di notifica verso la CPU

4. Quando la CPU si dispone a ricevere la notifica il controllore delle interruzioni comunica anche l’identità del dispositivo

- Così che il trattamento dell’interruzione sia attribuito al gestore appropriato

All’arrivo di una interruzione

- I registri PC (Program Counter) e PSW (Program Status Word) sono posti sullo stack del processo corrente – La CPU passa al “modo operativo protetto”
- Il parametro principale che denota l’interruzione serve come indice nel *vettore delle interruzioni*
- Così si individua il gestore designato a servire l’interruzione
- La parte *immediata* del gestore esegue nel contesto del processo interrotto
- La parte del servizio meno urgente può essere invece *differita* e demandata a un processo dedicato Prima ogni scheda I/O aveva un livello di interrupt fisso e un indirizzo fisso per i registri.
- Se si acquistavano due dispositivi con lo stesso valore di interrupt?
- Con Plug & Play, il sistema assegna centralmente i livelli di interrupt e gli indirizzi di I/O e poi li rivela alle schede

*BIOS (Basic Input Output System)*

- Contiene sw a basso livello per la gestione di I/O
- Viene caricato all’avvio del computer
- Verifica quanta RAM e quali dispositivi base (tastiera,ecc) sono presenti
- Fa scan dei bus ISA e PCI per rilevare dispositivi ad essi connessi
- I dispositivi vecchi (prima di plug & play, detti legacy) sono rilevati e registrati
- Vengono registrati anche i dispositivi plug & play
- Se ci sono nuovi dispositivi dall’ultimo avvio, questi vengono configurati (assegnati livelli di interrupt e indirizzi I/O)
- Determina il dispositivo di boot dalla lista in memoria CMOS

Il primo settore del dispositivo di boot viene letto in memoria ed eseguito

- Contiene un programma che esamina la tabella di partizione e determina quale partizione sia attiva – Da tale tabella, viene caricato un secondo boot loader
- Legge il sistema operativo dalla partizione attiva e lo esegue
- Il sistema operativo interroga il BIOS per ottenere informazioni sulla configurazione del sistema
- Per ogni dispositivo controlla l’esistenza del driver
- Se non c’è chiede di inserire CD o Floppy
- Se ci sono li carica nel kernel
- Poi, esegue varie inizializzazioni ed esegue programma iniziale (login, GUI)

La maggior parte dei servizi del Sistema Operativo sono eseguiti in risposta a invocazioni esplicite di processi (chiamata di sistema). Le chiamate di sistema sono nascoste in procedure di libreria predefinite 45 – L’applicazione non effettua direttamente chiamate di sistema

- La procedura di libreria svolge il lavoro di preparazione necessario ad assicurare la corretta invocazione della chiamata di sistema

La prima istruzione di una chiamata di sistema (trap) deve attivare il modo operativo privilegiato

- Inizia esecuzione ad un indirizzo prefissato del kernel
- Il parametro della chiamata designa l’azione da svolgere e la convenzione per trovare gli altri eventuali parametri
- Il meccanismo complessivo è simile a quello già visto per il trattamento delle interruzioni
- Le interruzioni sono asincrone
- Le chiamate di sistema invece sono sincrone

![Image on page 46, not described yet](images/43ca09632157.webp)

1. Il programma applicativo effettua una chiamata di sistema

- (2.-3.) Prima pone sullo stack i parametri secondo una antica convenzione C/UNIX

4. Poi invoca la procedura di libreria corrispondente alla chiamata

5. Questa pone l’ID della chiamata in un luogo noto al S/O

6. Poi esegue l’istruzione trap per passare all’esecuzione in modo operativo privilegiato

7. Il S/O individua la chiamata da eseguire

8. La esegue

9. Poi ritorna al chiamante oppure a un nuovo processo

10. Ritorna come farebbe da return di procedura

11. Cancella dati nello stack facendo avanzare il puntatore

![Image on page 46, not described yet](images/f61ab3a1aa61.webp)

Un’architettura monolitica non ha struttura

![Image on page 47, not described yet](images/6e81e04671cf.webp)

- Il S/O è una collezione “piatta” di procedure
- Ognuna delle quali può chiamarne qualunque altra
- Nessuna forma di information hiding – Il S/O è un singolo .o che collega tutte le procedure che lo compongono
- L’unica struttura riconoscibile in essa è data dalla convenzione di attivazione delle chiamate di sistema
- Parametri messi in un posto preciso (stack) e poi esegue trap

Organizzazione di base:

1. Programma principale che invoca le procedure di servizio richieste;

2. Insieme di procedure che eseguono le system call;

3. Insieme di procedure di utilità che sono di ausilio per le procedure di servizio

Generalizzazione è la struttura a strati (layers), creata da Dijkstra.

![Image on page 47, not described yet](images/018ce815c7b5.webp)

Un primo esempio di questo sistema si ebbe negli anni’ 70 con VM/370 sviluppato da IBM Scientific Center, Cambridge, Massachusetts per fornire time sharing su sistemi batch dell’azienda

- Basato sull’intuizione che un S/O a divisione di tempo in realtà realizza 2 fondamentali funzioni

1. Multiprogrammazione

2. Virtualizzazione dell’elaboratore fisico

- Separandole e ponendo 2. alla base si possono offrire copie identiche di “macchine virtuali” (copie dell’hardware) a S/O distinti che realizzano la multiprogrammazione secondo un criterio loro proprio Da qui si ebbe l’idea per un CMS (Conversational Monitor System), quindi un S/O interattivo a divisione di tempo mono-utente. Esegue sopra una macchina virtuale realizzata da VM/370. Da qui l’idea della virtualizzazione di elaboratori logici o fisici ha avuto notevole seguito

![Image on page 48, not described yet](images/b41f9beeca02.webp)

L'architettura client-server, alternativamente chiamata modello client-server, è un'applicazione di rete che suddivide le attività e i carichi di lavoro tra client e server che risiedono sullo stesso sistema o sono collegati da una rete di computer. Essa è tipicamente caratterizzata da postazioni di lavoro, PC o altri dispositivi di più utenti, collegati a un server centrale tramite una connessione Internet o un'altra rete. Il client invia una richiesta di dati e il server accetta e soddisfa la richiesta, inviando i pacchetti di dati all'utente che ne ha bisogno. Questo modello è chiamato anche rete client-server o modello di network computing.

Per riassumere brevemente:

- In primo luogo, il cliente invia la sua richiesta tramite un dispositivo abilitato alla rete.
- Il server di rete accetta ed elabora la richiesta dell'utente.
- Infine, il server invia la risposta al cliente.

![Image on page 48, not described yet](images/fc7ce1d2d52e.webp)

Un sistema operativo distribuito (DOS) è un tipo essenziale di sistema operativo. I sistemi distribuiti utilizzano molti processori centrali per servire più applicazioni e utenti in tempo reale. Di conseguenza, i lavori di elaborazione dei dati sono distribuiti tra i processori.

Il sistema collega più computer attraverso un unico canale di comunicazione. Inoltre, ognuno di questi sistemi dispone di un proprio processore e di una propria memoria. Inoltre, queste CPU comunicano tramite bus ad alta velocità o linee telefoniche. I singoli sistemi che comunicano attraverso un unico canale sono considerati come un'unica entità. Sono anche noti come sistemi ad accoppiamento libero.

L’architettura di S/O a modello cliente-servente è anche detta a micro-kernel

- L’idea portante è di limitare al solo essenziale le responsabilità del nucleo delegando le altre a processi di sistema nello spazio di utente
- I processi di sistema sono visti come serventi
- I processi utenti sono visti come clienti
- Il ruolo del nucleo di S/O è di gestire i processi e supportare le loro comunicazioni
- Se un servizio va in crash difficilmente lo farà tutto il sistema
- Idea “pulita” ma prestazioni generalmente scadenti

Il modello di architettura microkernel (a volte indicato come modello di architettura plug-in) è un modello naturale per l'implementazione di applicazioni basate su prodotti. Un'applicazione basata sul prodotto è 48 quella che viene confezionata e resa disponibile per il download in versioni come un tipico prodotto di terze parti. Tuttavia, molte aziende sviluppano e rilasciano le loro applicazioni aziendali interne come prodotti software, con tanto di versioni, note di rilascio e funzionalità collegabili. Anche queste applicazioni si adattano naturalmente a questo pattern. Il pattern dell'architettura microkernel consente di aggiungere ulteriori funzionalità dell'applicazione come plug-in all'applicazione principale, garantendo l'estensibilità e la separazione e l'isolamento delle funzionalità.

#### Features

#### Microkernel

#### Monolithic Kernel

**Definizione** È un tipo di kernel che

È un tipo di kernel in cui l'intero sistema implementa un sistema operativo viene eseguito alla velocità operativo fornendo una del kernel.

gestione dello spazio degli indirizzi a basso livello, IPC e gestione dei thread.

**Dimensione** È di dimensioni ridotte. È più grande del microkernel.

L'esecuzione dei L'esecuzione dei processi è più veloce.

**Velocità** processi è più lenta.

**Basic** Implementa i servizi del Implementa i servizi utente e kernel kernel e dell'utente in nello stesso spazio di indirizzi. spazi di indirizzi diversi.

**Sicurezza** È più sicuro del kernel È meno sicuro del microkernel.

monolitico.

**Stabilità** Il fallimento di un In un kernel monolitico, se un servizio si singolo processo non guasta, si guasta l'intero sistema.

influisce sugli altri processi.

**Estensibilità** È facile da estendere.

È difficile da estendere.

**Codice** È necessario più codice È necessario meno codice per scrivere un kernel monolitico.

per scrivere un microkernel.

**Elaborazione** Comunicazione I I kernel monolitici utilizzano segnali e socket per ottenere l'IPC.

microkernel utilizzano le code di messaggistica per ottenere IPC.

**Maintainability** La manutenzione

È facilmente manutenibile richiede tempo e risorse supplementari.

**Debug** È facile da debuggare.

È difficile da debuggare.

**Esempio** Symbian, L4Linux, K42, Linux, BSD, Solaris, OS-9, DOS,

OpenVMS, ecc.

Mac OS X, PikeOS,

HURD, ecc.

### Gestione della memoria

Nell’ottica degli utenti applicativi la memoria deve essere

- Capiente
- Veloce
- Permanente (non volatile)

Solo l’intera gerarchia di memoria nel suo insieme possiede tutte queste caratteristiche. Il gestore della memoria è la componente di S/O incaricata di soddisfare le esigenze di memoria dei processi.

Esistono due classi fondamentali di sistemi di gestione della memoria

1. Per processi allocati in modo fisso

2. Orientate a processi soggetti a migrazione da memoria principale a disco durante l’esecuzione

La memoria disponibile è in generale inferiore a quella necessaria per tutti i processi attivi simultaneamente.

![Image on page 50, not described yet](images/6b6b4cf643dc.webp)

Prendiamo i *sistemi monoprogrammati*:

- Esegue un solo processo alla volta
- La memoria disponibile è ripartita solo tra quel processo e il S/O
- L’unica scelta progettuale rilevante in questo caso è decidere dove allocare la memoria (dati e programmi) del S/O
- La parte di S/O ospitata in RAM è però solo quella che contiene l’ultimo comando invocato dall’utente

La *frammentazione* indica la suddivisione di dati in più parti. Ne abbiamo di due tipi:

- Frammentazione interna
- Con la memoria divisa in blocchi di dimensione uguale, alcuni blocchi rimangono riempiti solo in parte
- Frammentazione esterna
- Con la memoria divisa in blocchi di dimensione variabile, rimangono delle aree di memoria sparse e libere non copribili da blocchi
- Conseguenza: spreco di memoria

La forma più rudimentale di gestione della memoria per questi sistemi crea una partizione per ogni processo staticamente all’avvio del sistema. Le partizioni possono avere dimensione diversa. Il problema diventa assegnare dinamicamente processi a partizioni, cercando di minimizzare la frammentazione interna.

A ogni nuovo processo (o lavoro) viene assegnata la partizione di dimensione più appropriata

- Una coda di processi per partizione
- Scarsa efficacia nell’uso della memoria disponibile

In generale, si ha un’assegnazione

![Image on page 51, not described yet](images/03a7319ccd03.webp)

opportunistica, con una sola coda per tutte le partizioni.

- Quando si libera una partizione, viene assegnata al processo a essa più adatto e più avanti nella coda
- Oppure assegnata al “miglior” processo scandendo l’intera coda
- I processi più “piccoli” sono discriminati quando invece meriterebbero di essere privilegiati in quanto più interattivi

![Image on page 51, not described yet](images/9e33a8f08ff7.webp)

*Valutazione dei vantaggi della multiprogrammazione* Valutazione probabilistica di quanti processi debbano eseguire in parallelo per massimizzare l’utilizzazione della CPU sotto l’ipotesi che :

- Ogni processo impegni il P% del suo tempo in attività di I/O
- N processi simultaneamente in memoria
- L’utilizzo stimato della CPU allora è 1 – PN

*Esempio Progettazione Memoria*

![Image on page 51, not described yet](images/a2e1fb88bd14.webp)

*Rilocazione*

- Interpretazione degli indirizzi emessi da un processo in relazione alla sua collocazione corrente in memoria. Occorre distinguere tra riferimenti assoluti permissibili al programma e riferimenti relativi da rilocare

*Protezione*

- Assicurazione che ogni processo operi soltanto nello spazio di memoria a esso permissibile. Soluzione storica adottata da IBM
- Memoria divisa in blocchi (2 KB) con codice di protezione per blocco (4 bit)
- La PSW di ogni processo indica il suo codice di protezione
- Il S/O blocca ogni tentativo di accedere a blocchi con codice di protezione diverso da quello della PSW corrente

*Soluzione combinata (rilocazione + protezione)*

- Un processo può accedere memoria solo tra la base e il limite della partizione a esso assegnata – Valore base aggiunto al valore di ogni indirizzo riferito (operazione costosa)
- Il risultato confrontato con il valore limite (operazione veloce

La tecnica più rudimentale per alternare processi in memoria principale senza garantire allocazione fissa è lo *swapping*. Trasferisce processi interi e assegna partizioni diverse nel tempo ed il processo rimosso viene salvato su memoria secondaria; ovviamente solo le parti modificate.

Processi diversi richiedono partizioni di

![Image on page 52, not described yet](images/0154cf6f7e77.webp)

ampiezze diverse assegnate ad hoc

- Rischio di frammentazione esterna
- Occorre ricompattare periodicamente la memoria principale, pagando un costo temporale importante (spostando 4 B in 40 ns., servono 5.37 s. per una RAM ampia 512 MB).

Le dimensioni di memoria di un processo possono variare nel tempo. Difficile ampliare dinamicamente l’ampiezza della partizione assegnata. Meglio assegnare con margine.

![Image on page 52, not described yet](images/857fdbe8113f.webp)

Con memoria principale allocata dinamicamente è essenziale tenere traccia del suo stato d’uso. Due strategie principali 1) Mappe di bit

- Memoria vista come insieme di unità di allocazione (1 bit per unità)
- Unità piccole → struttura di gestione grande » Esempio: Unità da 32 bit e RAM ampia 512 MB → struttura ampia 128 M bit = 16 MB → 3.1 % (= 1/32)

La strategia alternativa usa *liste collegate*.

Nella sua versione più semplice la memoria

![Image on page 52, not described yet](images/62645ffd0304.webp)

è vista a segmenti (segmento = processo \| spazio libero tra processi)

Ogni elemento di lista rappresenta un segmento

- Ne specifica punto di inizio, ampiezza e successore
- Liste ordinate per indirizzo di base

Varie strategie di allocazione

- First fit : il primo segmento libero ampio abbastanza
- Next fit : come First fit ma cercando sempre avanti
- Best fit : il segmento libero più adatto
- Worst fit : sempre il segmento libero più ampio
- Quick fit : liste diverse di ricerca per ampiezze “tipiche”

Una singola partizione o anche l’intera RAM sono presto divenute insufficienti per ospitare un intero processo. La prima soluzione fu di suddividere il processo in parti chiamate *overlay*. 52 – Veniva caricata in RAM una parte alla volta

- Non appena “consumata” le veniva sovrapposta la parte successiva
- Suddivisione a cura del programmatore

L’idea di memoria virtuale nasce nel ’61. Il principio cardine è che un singolo processo può liberamente avere ampiezza maggiore della RAM disponibile. Basta caricarne in RAM solo la parte strettamente necessaria lasciando il resto su disco

- Senza intervento del programmatore
- Ogni processo ha un suo proprio spazio di memoria virtuale

Gli indirizzi generati dal processo non denotano più direttamente una locazione in RAM

- Ma vengono interpretati da un’unità detta MMU che li mappa verso indirizzi fisici reali, prima di essere emessi sul bus
- Il tipo di interpretazione a carico della MMU dipende dalla tecnica usata per la gestione della memoria virtuale

![Image on page 53, not described yet](images/8e9e7054b421.webp)

Per realizzare la memoria virtuale ci sono due tecniche principali:

1) Paginazione

La memoria virtuale è suddivisa in unità a dimensione fissa dette pagine. La RAM è suddivisa in unità “cornici” ampie come le pagine (page frame). II trasferimento da e verso disco avvengono sempre in pagine. Di ogni pagina occorre sapere se sia presente in RAM oppure no.

- Bit di presenza
- Se una pagina è assente quando riferita si genera un evento page fault gestito dal S/O tramite trap

![Image on page 53, not described yet](images/4820f8b0b1f7.webp)

La traduzione da indirizzo virtuale a fisico avviene tramite una tabella delle pagine – Indicizzata per numero di pagina

- Indirizzo fisico = φ (indirizzo virtuale)
- La tabella può essere molto grande – Indirizzi virtuali da 32 bit e pagine da 4 KB → memoria virtuale da 4 GB = 1 M pagine!
- Ciascun processo ha la sua (grande) tabella delle pagine
- Poiché ha il suo spazio di indirizzamento virtuale

La traduzione deve essere molto *veloce*

- Ogni istruzione potrebbe fare riferimento più volte alla tabella delle pagine
- Dunque, se un’istruzione impiega ad es. 4 ns, allora il riferimento alla page table deve avvenire in circa 1 ns, viceversa sarà un bottleneck del sistema

![Image on page 54, not described yet](images/7a2bb2331e47.webp)

- Ogni indirizzo emesso dal processo (istruzione o operando) deve essere tradotto
- Semplicemente (e concettualmente) potrebbe utilizzare un vettore di registri (uno per ogni pagina virtuale) caricato a ogni cambio di contesto (vedi figura nella slide seguente)
- Lineare e non si rischia di dover accedere a memoria per scoprire il riferimento, ma costoso cambiare tutti i registri ad ogni context switch
- Oppure come una struttura sempre residente in RAM
- Un singolo registro punta all’inizio della page table
- Difficile che sia usato come soluzione in modo puro

![Image on page 54, not described yet](images/83dea35fa076.webp)

![Image on page 54, not described yet](images/a1d1f5c80ac2.webp)

L’indirizzo di disco ove la pagina si trova quando non è in RAM non è nella tabella

- La tabella delle pagine serve alla MMU (hardware) – Il caricamento della pagina da disco viene effettuato dal S/O (software) all’occorrenza di un page fault
- L’informazione dell’uno non serve all’altro

La tabella delle pagine è così grande che non può risiedere su registri

- Dunque, deve stare in RAM
- Riferirla per ogni indirizzo emesso (istruzioni e operandi) ha un impatto devastante sulle prestazioni
- Serve una struttura supplementare (HW) più agile che ne sia come una cache
- Piccola memoria associativa che consente scansione parallela (translation lookaside buffer, TLB)
- Solitamente interna alla MMU
- Ricerca su tutte le righe simultaneamente
- Basata sull’osservazione che un processo in genere usa più frequentemente poche pagine
- Località spaziale e temporale dei riferimenti

Ogni indirizzo emesso verso la MMU viene prima trattato con la TLB

- Se la sua pagina è presente e l’accesso richiesto è permesso la traduzione avviene tramite TLB
- Senza accedere alla tabelle delle pagine
- Se non presente si ha l’equivalente di una cache miss e le informazioni richieste vengono caricate in TLB dalla tabella delle pagine
- Rimpiazzando una cella in TLB e riflettendone il valore nella tabella delle pagine, ma solo se cambiato.

Oggi le TLB sono prevalentemente realizzate in software invece che in hardware nelle MMU

- Le prestazioni sono accettabili
- La MMU ne guadagna in semplicità e riduzione di spazio che viene dedicato ad altri usi ritenuti più vantaggiosi (cache)

Con le architetture a 64 bit però le tabelle delle pagine assumono dimensioni proibitive

- 64 bit → memoria virtuale da 16 EB (Exabyte) • (1 E = 1 G = 1 G)
- Pagine da 4 KB → 4 P pagine • (1 P = 1 M = 1 G)
- 32 bit per pagina in tabella → ampiezza 16 PB (Petabyte)

Serve un’altra soluzione, che impiega una *tabella invertita*.

- Non più una riga per pagina ma per page frame in RAM, con considerevole risparmio di spazio
- La traduzione da virtuale a fisico diventa però molto più complessa
- Poiché la pagina potrebbe risiedere in qualunque page frame bisognerebbe scandire l’intera tabella per trovarla
- Per ogni indirizzo emesso dal processo!
- Grande dispendio di tempo
- Ricerca velocizzata dall’uso di TLB
- E anche realizzando la tabella invertita come una tabella hash indicizzata da f Hash (indirizzo virtuale) I dati relativi alle pagine i cui indirizzi virtuali indicizzino una stessa riga di tabella vengono collegati in lista

![Image on page 55, not described yet](images/5debed0519bb.webp)

![Image on page 55, not described yet](images/e72a54a02ed9.webp)

Quando si produce un page fault il S/O deve rimpiazzare una pagina

- Salvando su disco la pagina rimossa, ma solo se modificata nell’uso
- Inopportuno rimpiazzare pagine in uso frequente
- Altrimenti si paga prezzo doppio dovendole riportare troppo presto in RAM
- Problema del tutto analogo a quello della cache
- Anche di quelle emulate a software per la gestione di informazioni logiche

*Rimpiazzo ottimale (optimal replacement)*

- Rimpiazza la pagina in memoria che non sarà usata per maggior tempo
- La scelta perfetta non è realizzabile
- Perché il S/O non ha modo di sapere quali pagine il processo accederà in futuro
- Un po' come scegliere il processo più breve
- Le scelte realizzabili sono sempre e solo approssimazioni sotto-ottimali
- Sulla base di osservazioni empiriche sull’uso recente delle pagine attualmente in RAM

*NRU (Not Recently Used)*

- Per ogni page frame vengono aggiornati
- Bit M (modified), inizializzato a 0 dal S/0
- Bit R (referenced), posto a 0 periodicamente dal S/O per stimare la frequenza d’uso
- Le pagine nei page frame sono classificate in
- Classe 0: non riferita, non modificata
- Classe 1: non riferita, modificata
- Classe 2: riferita, non modificata
- Classe 3: riferita, modificata
- NRU sceglie una pagina a caso nella classe non vuota a indice più basso

*FIFO*

- Rimuove la pagina di ingresso più antico in RAM
- Basta una lista ordinata di page frame
- Ogni inserimento viene marcato in coda e la rimozione avviene dalla testa

*Second chance*

- Corregge FIFO rimpiazzando solo le pagine con bit R 0
- Altrimenti il page frame viene considerato appena caricato, posto in fondo alla coda e R viene posto a 0
- Degenera in FIFO quando tutti i page frame siano stati recentemente riferiti

*Orologio*

- Come SC ma i page frame sono mantenuti in una lista circolare
- L’indice di ricerca si muove come una lancetta

*LRU (Least Recently Used)*

- Approssima l’algoritmo ottimale
- Richiede lista aggiornata ad ogni riferimento a memoria
- Necessita di hardware dedicato

*NFU (Not Frequently Used)*

- Realizzabile a software
- Per ogni page frame aggiorna periodicamente un “contatore” C che cresce di più se R 1
- Richiede l'implementazione di una struttura dati aggiuntiva.
- L'assistenza hardware è elevata.
- In LRU il rilevamento degli errori è difficile rispetto ad altri algoritmi.
- Ha un'accettabilità limitata.
- LRU è molto costoso da gestire.

*Aging (not frequently used modificato)*

- Realizzabile a software
- Per ogni page frame aggiorna periodicamente un “contatore” C che cresce di più se R 1
- Non incrementa C con R ma gli

![Image on page 56, not described yet](images/485c729ff0bc.webp)

inserisce R a sinistra

- Approssima LRU con differenze importanti
- Valuta solo periodicamente (a grana grossa)
- Usando N bit per C perde memoria dopo N aggiornamenti

Invece di incrementare semplicemente i contatori delle pagine referenziate, dando la stessa importanza ai riferimenti di pagina indipendentemente dal tempo, il contatore di riferimento di una pagina viene prima spostato a destra (diviso per 2), prima di aggiungere il bit referenziato a sinistra di quel numero binario. Ad esempio, se una pagina ha fatto riferimento ai bit 1,0,0,1,1,0 negli ultimi 6 tick di orologio, il suo 56 contatore di riferimento avrà il seguente aspetto: 10000000, 01000000, 00100000, 10010000, 11001000, 01100100. I riferimenti alle pagine più vicine al momento attuale hanno un impatto maggiore rispetto ai riferimenti alle pagine di molto tempo fa. Ciò garantisce che le pagine a cui si fa riferimento più di recente, anche se meno frequentemente, abbiano una priorità maggiore rispetto alle pagine a cui si fa riferimento più frequentemente in passato. In questo modo, quando una pagina deve essere sostituita, viene scelta quella con il contatore più basso.

Studi accurati mostrano come i processi

![Image on page 57, not described yet](images/01976a04679b.webp)

emettano la maggior parte dei loro riferimento entro un ristretto spazio locale (località dei riferimenti)

- Working set (WS) è l’insieme di pagine che un processo ha in uso a un dato istante
- Se la memoria non basta ad accogliere il

WS si crea il fenomeno di thrashing

- Se il WS viene caricato prima dell’esecuzione si ha prepaging (evitando page fault)
- w(k, t) è l’insieme di pagine che soddisfano i k riferimenti emessi al tempo t
- Funzione monotonica crescente

Se si conoscesse il WS dei processi le pagine da rimpiazzare sarebbero quelle che non vi fossero comprese

- Conoscere precisamente il WS dei processi a tempo d’esecuzione è però troppo costoso
- Quanto deve valere k?
- Più facile fissare t come (t, t + Δt)
- Considerando t come valore dell’effettivo tempo di esecuzione di quel processo (tempo virtuale corrente e non del tempo trascorso
- WS è fatto dalle pagine riferite dal processo nell’ultimo Δt

*WS approssimato*

- Simile all’Aging
- Ogni page frame in RAM ha un attributo

![Image on page 57, not described yet](images/ee2292c31b53.webp)

temporale usato insieme all’attributo riferito (R = 1)

- Tale attributo prende il valore t del tempo virtuale corrente all’arrivo di un page fault
- R e M sono posti a 1 dall’hardware
- R è posto a 0 (se non in uso) da un controllo periodico e al page fault
- Al page fault sono rimpiazzabili le pagine con R = 0 e attributo antecedente all’intervallo (t − Δt, t)
- Se non ci sono, si prende la più vecchia con R = 0
- Se all’istante t tutti i page frame avessero R = 1 verrebbe rimpiazzata una pagina scelta a caso, con

M = 0

- Nel caso peggiore bisogna scandire l’intera RAM!

*WS approssimato con orologio*

![Image on page 58, not described yet](images/f5d02f9c654d.webp)

- Page frame organizzati in lista circolare
- Come per l’orologio semplice
- Ma con le informazioni del WS approssimato
- Una “lancetta” indica il page frame corrente
- Al page fault se R = 1 la lancetta avanza e R = 0
- Se R = 0 si valuta l’attributo temporale
- Se fuori da w(k, t) e con M = 0 allora rimpiazzo
- Altrimenti il page frame va in una coda di trasferimento su disco e la lancetta avanza alla ricerca di un page frame rimpiazzabile direttamente. Quando N pagine in coda si trasferisce su disco
- Se nessun page frame è rimpiazzabile allora si sceglie una pagina con M = 0 altrimenti quella cui punta la lancetta

![Image on page 58, not described yet](images/014416d1b62a.webp)

Nel 1969 Lazlo Belady mostrò che la

![Image on page 58, not described yet](images/2370d9814ce0.webp)

frequenza di page fault non sempre decresce al crescere dall’ampiezza della RAM

- Un semplice contro-esempio usando

FIFO come strategia di rimpiazzo

- Sequenza di riferimenti: 0 1 2 3 0 1 4 0 1 2 3 4
- RAM con 3 page frame : 9 page fault
- RAM con 4 page frame : 10 page fault
- LRU è immune dall’anomalia di

Belady

- Ma la sua forma “pura” è irrealizzabile

Una classe di algoritmi particolarmente interessante è quella che soddisfa la proprietà:

![Formula, read automatically: – M(m, r) ⊆M(m+ 1, r)](images/2ee5ee3083f9.webp)

dove m rappresenta il numero di page frame, mentre r sono i riferimenti

- “assumendo gli stessi riferimenti, le pagine caricate con m page frame sono un sottoinsieme di quelle caricate con m+ 1 page frame”
- Detti *stack algorithms*
- Sono immuni dall’anomalia di Belady (LRU, Optimal Replacement)

![Image on page 59, not described yet](images/7bdd772f79c8.webp)

Nel rimpiazzare una pagina occorre scegliere consapevolmente tra:

*Politiche locali*

- Rimpiazzo nel WS del processo che ha causato il page fault
- In tal caso ogni processo conserva una quota fissa di RAM

*Politiche globali*

- La scelta avviene tra page frame senza distinzione di processo
- L’allocazione di RAM a disposizione di ogni processo varia dinamicamente nel tempo

Le politiche globali sono più efficaci

![Image on page 59, not described yet](images/efa642592340.webp)

- Specialmente se l’ampiezza del WS può variare durante l’esecuzione
- Però bisogna decidere quanti page frame assegnare a ogni singolo processo
- Le politiche locali hanno prestazioni inferiori
- Se il WS di un processo cresce l’allocazione fissa causa rimpiazzi indesiderati
- Thrashing
- Anche con RAM disponibile non usata da altri processi
- Se il WS si riduce si ha invece spreco di memoria
- Non tutte le politiche si adattano all’uso in entrambe le varianti

*Controllo del carico*

- Anche con le migliori politiche può accadere che a volte il sistema subisca thrashing
- Se i WS di tutti i processi eccedono la capacità di memoria
- PFF (Page Fault Frequency) indica che alcuni hanno bisogno di più memoria ma nessuno ha bisogno di meno memoria
- SWAP!
- Rimuoviamo in successione alcuni processi finché il thrashing si ferma

Quale dimensione di pagina?

- Pagine ampie
- Maggiore rischio di frammentazione interna
- In media ogni processo lascia inutilizzata metà del suo ultimo page frame
- Pagine piccole

![Image on page 60, not described yet](images/eef86c853e1d.webp)

- Maggiore ampiezza della tabella delle pagine

![Image on page 60, not described yet](images/509485ccae3e.webp)

Per σ = 1 MB e ε = 8 B si ha π = 4 KB

- Per RAM di ampiezza crescente può convenire un valore di π maggiore
- Ma di certo non linearmente
- In generale la memoria virtuale non è distinta per dati e istruzioni
- Nella prima metà del ’70 vi sono stati elaboratori importanti (PDP-11) che fornivano invece spazi di indirizzamento distinti
- Programmed Data Processor (2 KB cache, 2 MB RAM)

Il S/O compie azioni chiave

- A ogni creazione di processo
- Per determinare l’ampiezza della sua allocazione
- Per creare la tabella delle pagine corrispondente
- A ogni cambio di contesto
- Per caricare la MMU e “pulire” la TLB
- A ogni page fault
- Per analizzare il problema e operare il rimpiazzo
- A ogni terminazione di processo
- Per rilasciarne i page frame
- Per rimuoverne la tabella delle pagine

Per trattare un page fault bisogna capire quale riferimento è fallito

- Per poter completare correttamente l’istruzione interrotta
- Il Program Counter dice a quale indirizzo il problema si è verificato
- Ma non sa distinguere tra istruzione e operando
- Capirlo è compito del S/O
- Orrendamente complicato dai molti effetti laterali causati dagli “acceleratori” hardware – Il S/O deve annullare lo stato erroneo e ripetere daccapo l’istruzione fallita

*Realizzazione della paginazione*

- Page fault: l’hw fa trap al kernel e salva il PC sullo stack
- Un programma assembler salva i dati nei registri e poi chiama il sistema operativo
- Il S.O. scopre il page fault e cerca di capire di quale pagina si tratti (visionando i registri o recuperando il PC e simulando l’istruzione)
- Ottenuto l’indirizzo virtuale causa del page fault, il S.O. verifica che si tratti di indirizzo valido (altrimenti *kill* del processo) e cerca un page frame vuoto o con pagina rimpiazzabile
- Se la pagina da rimpiazzare è dirty (M=1), si imposta il suo spostamento su disco (il processo corrente viene sospeso nel frattempo) e il frame viene bloccato
- Quando il page frame è libero, vi copia la pagina richiesta (il processo viene di nuovo sospeso nel frattempo)
- All’arrivo dell’interrupt del disco, la page table è aggiornata e il frame è indicato come normale
- Il PC viene reimpostato per puntare all’istruzione causa del page fault
- Il processo causa del page fault è pronto per esecuzione e il S.O. ritorna al programma assembler che lo aveva chiamato
- Il programma assembler ricarica i registri e altre info; poi torna in user space per continuare l’esecuzione

![Image on page 61, not described yet](images/72a395273b96.webp)

Un’area del disco può essere riservata per ospitare le pagine temporaneamente rimpiazzate

- Area di swap
- Ogni processo ne riceve in dote una frazione
- Che rilascia alla sua terminazione
- I puntatori (base, ampiezza) a questa zona devono essere mantenuti nella tabella delle pagine del processo
- Ogni indirizzo virtuale mappa nell’area di swap direttamente rispetto alla sua base
- Idealmente
- L’intera immagine del processo potrebbe andare subito nell’area di swap alla creazione del processo – Altrimenti potrebbe andare tutta in RAM e spostarsi nell’area di swap quando necessario
- Però sappiamo che i processi non hanno dimensione costante
- Allora è meglio che l’area di swap sia frazionata per codice e dati
- Se l’area di swap non fosse riservata allora occorrerebbe ricordare in RAM l’indirizzo su disco di ogni pagina rimpiazzata
- Informazione associata alla tabella delle pagine

![Image on page 61, not described yet](images/3e46ec1dc379.webp)

LINUX

- Partizione dedicata allo SWAP, con file system apposito
- Consumo una delle possibili partizioni del disco
- Dimensione impostabile dall’utente in fase di installazione
- Almeno la stessa dimensione della RAM se si vuole gestire l’ibernazione (copia di tutto il contenuto della RAM nell’area di SWAP e ricaricamento in fase di riattivazione)

Windows (2000, XP, …)

- Uso di file di swap
- hiberfil.sys (usato per copiare la RAM in caso di ibernazione del sistema)
- pagefile.sys (usato quando la memoria RAM non è sufficiente)
- Se il file viene frammentato, le prestazioni calano

Per separare le politiche dai meccanismi

- Conviene svolgere nel nucleo del S/O solo le azioni più delicate
- Gestione della MMU
- Specifica dell’architettura hardware
- Trattamento immediato del page fault
- Largamente indipendente dall’hardware
- Demandando il resto della gestione a un processo esterno al nucleo
- Scelta delle pagine e loro trasferimento
- Trattamento differito del page fault
- Spazi di indirizzamento completamente indipendenti gli uni dagli altri
- Per dimensione e posizione in RAM
- Entrambe possono variare dinamicamente
- Entità logica nota al programmatore e destinata a contenere informazioni coese
- Codice di una procedura
- Dati di inizializzazione di un processo
- Stack di processo
- Si presta a schemi di protezione specifica
- Perché il tipo del suo contenuto può essere stabilito a priori
- Ciò che non si può fare con la paginazione
- Causa frammentazione esterna

![Image on page 62, not described yet](images/f7b68e10ecbc.webp)

![Image on page 63, not described yet](images/fac23fb70fe7.webp)

Vista la grande ampiezza potenziale i segmenti sono spesso paginati

- Nel caso del Pentium di Intel
- Fino a 16 K segmenti indipendenti di ampiezza massima 4 GB (32 bit)
- Una LDT per processo
- Local Descriptor Table, che descrive i segmenti del processo
- Una singola GDT per l’intero sistema
- Global Descriptor Table, che descrive i segmenti del S/O

![Image on page 63, not described yet](images/dfe4a72f8ca4.webp)

![Image on page 63, not described yet](images/8b5f8b990727.webp)

![Image on page 64, not described yet](images/b9cba45d3b2e.webp)

![Image on page 64, not described yet](images/8038281de5da.webp)

![Image on page 64, not described yet](images/faa2a22af43c.webp)

### Esercizi gestione memoria

![Image on page 64, not described yet](images/e52191b10445.webp)

![Image on page 64, not described yet](images/dc53964bf34d.webp)

![Image on page 65, not described yet](images/c841947640a2.webp)

![Image on page 65, not described yet](images/659668ac6678.webp)

![Image on page 65, not described yet](images/791820d798a3.webp)

![Image on page 65, not described yet](images/b17ea4615d90.webp)

![Image on page 65, not described yet](images/e56021622106.webp)

![Image on page 66, not described yet](images/f95934010131.webp)

![Image on page 66, not described yet](images/1914b4723f50.webp)

![Image on page 66, not described yet](images/cd1177776a3b.webp)

![Image on page 66, not described yet](images/9ac170da6aed.webp)

![Image on page 66, not described yet](images/a485d9100c95.webp)

![Image on page 66, not described yet](images/e9c33d73b493.webp)

![Image on page 67, not described yet](images/049406ad18cc.webp)

![Image on page 67, not described yet](images/fcc26da9114a.webp)

![Image on page 67, not described yet](images/9dd93085ef8d.webp)

![Image on page 67, not described yet](images/18fcae81bade.webp)

![Image on page 67, not described yet](images/841b41de83f3.webp)

![Image on page 68, not described yet](images/11a66c2a6f1c.webp)

![Image on page 68, not described yet](images/c097364b00be.webp)

### File system

La maggior parte dell’informazione applicativa(i dati) ha durata, ambito e dimensione più ampi della vita delle applicazioni che la usano. Queste sono le 3 esigenze principali

- Persistenza dei dati
- Possibilità di condivisione dei dati tra applicazioni distinte
- Nessun limite di dimensione fissato a priori
- Il file system è il servizio di S/O progettato per soddisfare questi bisogni

Il termine *file* designa un insieme di dati correlati, residenti in memoria secondaria e trattati unitariamente Il termine *file system (FS)* designa la parte di S/O che si occupa di file in termini di

- Organizzazione
- Gestione
- Realizzazione
- Accesso

La progettazione di FS affronta 2 problemi chiave

- Cosa occorre offrire all’utente applicativo e secondo quali forme concrete
- Modalità di accesso a file
- Struttura logica e fisica di file
- Operazioni ammissibili su file
- Come ciò possa essere realizzato in modo pratico ed economico
- Garantendo la massima indipendenza dall’architettura fisica di supporto

Il file è un concetto logico realizzato tramite meccanismi di astrazione

- Per salvare informazione su memoria secondaria e potendola ritrovare in seguito senza conoscerne né la struttura logica e fisica né il funzionamento
- All’utente non interessa come ciò avviene
- Interessa invece poter designare le proprie unità di informazione mediante nomi logici unici e distinti – L’utente vede e tratta solo nomi di file
- Le caratteristiche distintive di un file sono
- Attributi (tra cui il nome)
- Struttura interna
- Operazioni ammesse

Vediamo nel dettaglio *gli attributi* di un file:

Nome

- Stringa composta da 8 – 255 caratteri, inclusi numeri e caratteri speciali
- Con ≥ 1 estensioni che possono designare il “tipo” di file come visto dall’utente
- MS-DOS (base di Windows 95 e Windows 98)
- Nomi da 1 – 8 caratteri, con 1 estensione da 1 – 3 caratteri, designante, senza distinzione tra maiuscolo e minuscolo (case insensitive)
- UNIX (base di GNU/Linux)
- Nomi fino a 14 (ora 255) caratteri, case sensitive, con estensioni, solo informative, senza limite di numero e di ampiezza
- In generale, l’utente può configurare presso il S/O l’associazione tra l’ultima estensione del file ed il tipo applicativo corrispondente
- Dimensione corrente

![Image on page 69, not described yet](images/31b8b0bdefb1.webp)

- Data di creazione
- Può non essere mostrata
- Data di ultima modifica
- Indica la “freschezza” del contenuto
- Creatore e possessore
- Possono essere distinti
- P.es.: il compilatore crea file di proprietà dell’utente
- Permessi di accesso
- Lettura, scrittura, esecuzione

La struttura dei dati all’interno di un file può essere considerata da 3 punti di vista distinti

- Livello utente
- Il programma applicativo associa autonomamente significato al contenuto grezzo del file – Livello di struttura logica

![Image on page 70, not described yet](images/1406951fb989.webp)

- A monte dell’interpretazione dell’utente il

S/O organizza i dati grezzi in strutture logiche per facilitarne il trattamento

- Livello di struttura fisica
- Il S/O mappa le strutture logiche sulle strutture fisiche della memoria secondaria disponibile (p.es.: settori o blocchi su disco)
- Le possibili strutture logiche di un file sono:
- A sequenza di byte
- A record di lunghezza e struttura interna fissa
- A record di lunghezza e struttura interna variabile

*Sequenza di byte (byte stream)*

- La strutturazione logica più rudimentale e flessibile
- La scelta di UNIX (→ GNU/Linux) e MS Windows
- Il programma applicativo sa come dare significato al contenuto informativo del file
- Minimo sforzo per il S/O
- L’accesso ai dati utilizza un puntatore relativo all’inizio del file
- Lettura e scrittura operano a blocchi di byte

*Record di lunghezza e struttura fissa*

- Gli spazi non utilizzati sono riempiti da caratteri speciali (p.es.: NULL o SPACE)
- Il S/O deve conoscere la struttura interna del file
- Per muoversi al suo interno
- L’accesso ai dati è sequenziale e utilizza un puntatore al record corrente
- Lettura e scrittura operano su record singoli
- Scelta ormai obsoleta e legata a specifiche limitazioni dell’architettura di sistema

*Accesso sequenziale*

- Viene trattato un gruppo di byte (oppure un record) alla volta
- Un puntatore indirizza il record (o gruppo) corrente e avanza a ogni lettura o scrittura
- La lettura può avvenire in qualunque posizione del file, la quale però deve essere raggiunta sequenzialmente
- Come su un nastro
- La scrittura può avvenire solo in coda al file (Append)
- Sul file si può operare solo sequenzialmente
- Ogni nuova operazione fa ripartire il puntatore dall’inizio

*Accesso diretto*

- Opera su record di dati posti in posizione arbitraria nel file
- Posizione determinata rispetto alla base (offset = 0)
- Accesso indicizzato
- Per ogni file una tabella di chiavi ordinate contenenti gli offset dei rispettivi record nel file
- Informazione di navigazione non più nei record ma in una struttura ad accesso veloce (hash) – Ricerca binaria della chiave e poi accesso diretto
- Denominato ISAM (indexed sequential access method) da IBM
- Consente accesso sia indicizzato che sequenziale

Il FS può trattare diversi tipi di file, con classificazione distinta da quella dell’utente

- File regolari (regular)
- Sui quali l’utente può operare normalmente (contenuto ASCII (testo) o binario (eseguibile)) – File catalogo (directory)
- Tramite i quali il FS permette di descrivere l’organizzazione di gruppi di file
- File speciali
- Con i quali il FS rappresenta logicamente dispositivi orientati a carattere (p.es.: terminale) o a blocco (p.es.: disco)

![Image on page 71, not described yet](images/4a1cbbf19109.webp)

Le operazioni ammesse sono:

- Creazione
- File inizialmente vuoto; inizializzazione attributi
- Apertura
- Deve precedere il 1° uso; predispone le informazioni utili all’accesso
- Cerca posizione (seek)
- Solo per accesso casuale
- Cambia nome
- Rename (può implicare spostamento nella struttura logica del FS)
- Distruzione
- Rilascio della memoria occupata
- Chiusura
- Rilascio delle strutture di controllo usate per l’accesso ed il salvataggio dei dati
- Lettura. Scrittura
- Read, write, append
- Trova attributi (per make)
- Modifica attributi (permessi)
- Sessione d’uso di un file
- Si può accedere in uso solo a un file già aperto
- All’apertura del file il S/O ne predispone uno specifico strumento di accesso (handle)
- Dopo l’uso il file dovrà essere chiuso
- UNIX (→ GNU/Linux) mantiene una tabella dei file aperti a due livelli
- Livello I: informazioni sul file comuni a “famiglie” di processi
- Livello II: dati specifici del particolare processo

![Image on page 72, not described yet](images/36b698f977b2.webp)

Il S/O può mappare un file in memoria virtuale

- Il file continua a risiedere in memoria secondaria
- All’indirizzo di ogni suo dato corrisponde un indirizzo di memoria virtuale (base + offset)
- Con segmentazione si potrebbe avere (file = segmento) potendo così usare lo stesso offset per entrambi – Le operazioni su file avvengono in memoria principale
- Chiamata di indirizzo → page fault → caricamento → operazione → rimpiazzo di pagina → salvataggio in memoria secondaria
- A fine sessione tutte le modifiche effettuate in memoria primaria devono essere riportate in memoria secondaria
- Riduce gli accessi a disco ma comporta problemi con la condivisione e con i file di enorme dimensione – Dove trovare la versione corrente dei dati: RAM o disco?

Ogni FS usa directory (catalogo) o folder(cartella) per tener traccia dei suoi file regolari.

Le *directory* possono essere classificate rispetto all’organizzazione di file che esse consentono

- A livello singolo
- A due livelli
- Ad albero
- A grafo aperto
- A grafo generalizzato (con cicli)

*Requisiti fondamentali a livello utente*

- Efficienza
- Realizzare un file deve essere semplice
- Trovare un file deve essere facile e veloce
- Libertà di denominazione
- Più utenti devono poter ciascuno usare lo stesso nome per un file loro proprio
- Lo stesso file deve poter essere “chiamato” con nomi diversi da utenti diversi
- Libertà di raggruppamento
- Creare gruppi logici di file sulla base di proprietà significative per l’utente

*Directory a livello singolo*

- Tutti i file sono elencati su un’unica lista lineare (“root directory” ?), ciascuno con il proprio nome
- I nomi dei file devono pertanto essere unici
- Semplice da capire e da realizzare
- File facili da trovare
- Gestione onerosa all’aumentare dei file

![Image on page 73, not described yet](images/156e615b9447.webp)

*Directory a due livelli*

- Una Root Directory contiene una User File Directory (UFD) per ciascun utente di sistema
- L’utente registrato può vedere solo la propria UFD
- Le UFD di altri solo se esplicitamente autorizzato
- Buona soluzione per isolare utenti in sistemi multiprogrammati
- I file sono localizzati tramite percorso (path name)
- I programmi di sistema possono essere copiati su tutte le UFD, oppure (meglio) posti in una directory di sistema condivisa e lì localizzati mediante cammini di ricerca predefiniti (search path)

![Image on page 73, not described yet](images/ca0fa4522192.webp)

Requisiti parzialmente soddisfatti

- Efficienza di ricerca – Libertà di denominazione, ma non di riferimenti multipli allo stesso file

Requisiti non soddisfatti – Libertà di raggruppamento

*Directory ad albero*

- Numero arbitrario di livelli
- Il livello superiore viene detto radice (root)
- Ogni directory può contenere file regolari o directory di livello inferiore
- Ogni utente ha la sua directory corrente che può cambiare con comandi di sistema
- Se non si specifica il cammino (path) si assume come riferimento la directory corrente
- Il cammino può essere assoluto
- Espresso rispetto alla radice del FS
- Oppure relativo
- Rispetto alla posizione corrente

![Image on page 73, not described yet](images/3ca8b910e3a7.webp)

Requisiti parzialmente soddisfatti

- Ricerca efficiente – Libertà di denominazione
- Ma non di riferimenti multipli allo stesso file – Libertà di raggruppamento

![Image on page 74, not described yet](images/db554f2ff1a8.webp)

*Directory a grafo*

- Aciclico oppure ciclico (generalizzato)

![Image on page 74, not described yet](images/9709e4662a3b.webp)

- L’albero diventa grafo consentendo allo stesso file di appartenere simultaneamente a più directory
- UNIX e GNU/Linux utilizzano collegamenti simbolici (link) tra il nome reale del file e la sua presenza virtuale
- La forma generalizzata consente collegamenti ciclici e dunque riferimenti circolari
- Un S/O potrebbe duplicare gli identificatori di accesso al file (handle) → nomi distinti
- Questo però rende più difficile assicurare la coerenza del file

![Image on page 74, not described yet](images/e2e3aea6c2c8.webp)

![Image on page 74, not described yet](images/9ec008ebe755.webp)

*Hard link*

- Un puntatore diretto a un file regolare viene inserito in una directory a esso remota
- Che deve risiedere nello stesso FS del file
- Questo crea 2 vie d’accesso distinte dirette a uno stesso file

*Symbolic (soft) link*

- Viene creato un file speciale il cui contenuto è il cammino del file originario
- Il file originario può avere qualunque tipo e risiedere anche in un FS remoto
- Questo riferimento mantiene 1 sola via d’accesso al file originario

![Image on page 75, not described yet](images/83dcc25d93c8.webp)

I file system (FS) sono memorizzati su disco

- I dischi possono essere partizionati
- Ogni partizione può contenere un FS distinto
- Il settore 0 del disco contiene le informazioni di inizializzazione del sistema
- Master Boot Record
- L’inizializzazione è eseguita dal BIOS
- L’MBR contiene (in 512 B) una descrizione delle partizioni che identifica quella attiva
- Il primo blocco di informazione di ogni partizione contiene le sue specifiche informazioni di inizializzazione (boot block)

L’unità informativa su disco è il *settore*

- I dischi vengono però letti e scritti a blocchi (cluster per Microsoft)
- 1 blocco = N settori (N ≥ 1)
- Rischio consapevole di frammentazione interna
- La struttura interna di partizione è specifica del FS

![Image on page 75, not described yet](images/8b70d088f684.webp)

A livello fisico un file è un insieme di blocchi di disco ed occorre decidere quali blocchi assegnare a quale file e come tenerne traccia. 3 strategie di allocazione di blocchi a file

- Allocazione contigua
- Allocazione a lista concatenata (linked list)
- Allocazione a lista indicizzata

*Allocazione contigua*

- Cerca di memorizzare i file su blocchi consecutivi
- Ogni file è descritto dall’indirizzo del suo primo blocco e dal numero di blocchi utilizzati
- Consente sia accesso sequenziale che diretto
- Un file può essere letto e scritto con un solo accesso al disco
- Ideale per CD-ROM e DVD
- Ogni modifica di file comporta il rischio di frammentazione esterna
- Ricompattazione periodica molto costosa
- L’alternativa richiede l’utilizzo dei gruppi di blocchi liberi
- Mantenere la lista dei blocchi liberi e la loro dimensione » Possibile ma oneroso
- Conoscere in anticipo la dimensione massima dei nuovi file per farli stare in un blocco libero » Stima difficile e rischiosa

![Image on page 76, not described yet](images/d1e50836f668.webp)

*Allocazione a lista concatenata*

![Image on page 76, not described yet](images/fda8b929acd8.webp)

- File come lista concatenata di blocchi
- File identificato dal puntatore al suo primo blocco
- Per alcuni S/O anche dal puntatore all’ultimo blocco del file
- Ciascun blocco di file deve contenere il puntatore al blocco successivo (o un marcatore di fine lista)
- Questo sottrae spazio ai dati
- L’accesso sequenziale resta semplice ma può richiedere molte operazioni su disco
- Accesso diretto molto più complesso e oneroso (lento)
- Un solo blocco guasto corrompe l’intero file

*Allocazione a lista indicizzata*

- Si pongono i puntatori ai blocchi in strutture apposite
- Ciascun blocco contiene solo dati
- Il file è descritto dall’insieme dei suoi puntatori
- 2 strategie di organizzazione
- Forma tabulare (FAT, File Allocation Table)
- Forma indicizzata (nodo indice, i-node)
- Non causa frammentazione esterna
- Consente accesso sequenziale e diretto
- Non richiede di conoscere preventivamente la dimensione massima di ogni nuovo file
- File Allocation Table
- La scelta progettuale di MS-DOS, base di MS Windows
- FAT = tabella ordinata di puntatori
- Un puntatore ∀ blocco (cluster) del disco
- La tabella cresce con l’ampiezza della partizione
- La porzione di FAT relativa ai file in uso deve sempre risiedere interamente in RAM
- Accesso diretto ai dati seguendo sequenzialmente i collegamenti ma senza accessi a disco – Es. disco da 200 GB, blocchi da 1 KB, serve FAT di 200 M righe ciascuna di 3-4 Bytes: 6-800 MB di memoria impiegati!
- Un file è una catena di indici, infatti.

![Image on page 77, not described yet](images/2d9c8ee120e3.webp)

*Nodi indice (UNIX* → *GNU/Linux)*

- Una struttura indice (i-node) ∀ file con gli attributi del file e i puntatori ai suoi blocchi
- L’i-node è contenuto in un blocco dedicato
- In RAM una tabella di i-node per i soli file in uso
- La dimensione massima di tabella dipende dal massimo numeri di file apribili simultaneamente – Non più dalla capacità della partizione
- Un *i-node* contiene un numero limitato di puntatori a blocchi

Quale soluzione per file composti da un numero maggiore di blocchi?

- File di piccola dimensione
- Gli indirizzi dei blocchi dei dati sono ampiamente contenuti in un singolo i-node
- Tipicamente con un po’ di frammentazione interna
- File di media dimensione
- Un campo dell’i-node punta a un nuovo blocco i-node
- File di grandi dimensioni
- Un campo dell’i-node principale punta a un livello di blocchi inode intermedi che a loro volta puntano ai blocchi dei dati
- Per file di dimensioni ancora maggior basta aggiungere un ulteriore livello di indirezione

![Image on page 78, not described yet](images/01448f0bf575.webp)

![Image on page 78, not described yet](images/668d42b8c379.webp)

Gestione dei file condivisi

- Come preservarne la consistenza senza costi eccessivi
- Non porre blocchi di dati nella directory di residenza del file
- ∀ file condiviso porre nella directory remota un symbolic link verso il file originale
- Esiste così 1 solo descrittore (i-node) del file originale
- L’accesso condiviso avviene tramite cammino sul FS
- Altrimenti si può porre nella directory remota il puntatore diretto (hard link) al descrittore (i-node) del file originale
- Più possessori di descrittori dello stesso file condiviso
- Un solo proprietario effettivo del file condiviso
- Il file condiviso non può più essere distrutto fin quando esistano suoi descrittori remoti anche se il suo proprietario avesse inteso cancellarlo

![Image on page 78, not described yet](images/365880bb1819.webp)

![Image on page 79, not described yet](images/ccd77880a6a6.webp)

*Gestione dei blocchi liberi*

- Vettore di bit (bitmap) dove ogni bit indica lo stato del corrispondente blocco
- 0 = libero
- 1 = occupato
- Lista concatenata di blocchi sfruttando i campi puntatore al successivo
- Questa è la scelta nell’architettura FAT

![Image on page 79, not described yet](images/9cada850f74c.webp)

La directory fornisce informazioni su

![Image on page 79, not described yet](images/ce2f30e6ee2a.webp)

- Nome
- Collocazione
- Attributi
- Di file appartenenti a quel particolare catalogo
- File e directory risiedono in aree logiche distinte
- Conviene minimizzare la complessità gestionale della struttura interna di directory
- Meglio una struttura a lunghezza fissa
- Per quanto il suo contenuto sia di ampiezza intrinsecamente variabile
- \[Nome + attributi\] oppure
- \[Nome + puntatore a nodo indice con attributi\]
- Frammentazione interna trascurabile per nomi di file fino a 8 caratteri + 3 di estensione
- Il problema diventa però più serio per nomi lunghi

Diamo una prospettiva storica, con:

- CP/M (1973-1981)

![Image on page 80, not described yet](images/472fef4e75f5.webp)

- MS-DOS & Windows 95 (1981 → 1997)

![Image on page 80, not described yet](images/ce64a01d54a2.webp)

![Image on page 81, not described yet](images/f8631db0a753.webp)

- Windows 98 (1998-1999)
- UNIX v7 (1979)

![Image on page 81, not described yet](images/4f7778338657.webp)

![Image on page 81, not described yet](images/58330a2f51f4.webp)

In merito invece all’*integrità del File System*, si hanno varie tecniche:

*Gestione dei blocchi danneggiati*

- Via hardware
- Creando e mantenendo in un settore del disco un elenco di blocchi danneggiati e dei loro sostituti – Via software
- Ricorrendo a un falso file che occupi tutti i blocchi danneggiati

*Salvataggio del FS*

- Su nastro
- Tempi lunghi, anche per incrementi
- Su disco
- Con partizione di back-up
- Oppure mediante architettura RAID, che è una tecnica che utilizza una combinazione di più dischi invece di un singolo disco per aumentare le prestazioni, la ridondanza dei dati o entrambi.

*Consistenza del FS*

- Un file viene aperto, modificato e poi salvato
- Se il sistema cade tra la modifica e il salvataggio il contenuto del file su disco diventa inconsistente

*Consistenza dei blocchi*

- 2 liste di blocchi con un contatore ∀ blocco
- Lista dei blocchi in uso dei file
- Lista dei blocchi liberi
- Consistenza
- Ciascun blocco appartiene a una e una sola lista
- Perdita
- Un blocco non appartiene ad alcuna lista
- Duplicazione
- Il contatore del blocco è \>1 in una delle due liste

Una porzione di memoria principale viene usata come cache di (alcune migliaia di) blocchi

- Per ridurre la frequenza di accesso ai dischi
- L’accesso ai blocchi localizzati in “cache” avviene tramite ricerca hash
- La gestione richiede specifica politica di rimpiazzo blocchi
- Occorre però garantire la consistenza dei dati su disco
- MS-DOS
- I blocchi modificati vengono copiati immediatamente su disco (Write through)
- Alto costo ma consistenza sicura (specie con dischi rimovibili)
- UNIX → GNU/Linux
- Un processo periodico (sync) effettua l’aggiornamento dei blocchi su disco
- Basso costo e basso rischio con dischi fissi affidabili

### Esercizi file system

![Image on page 83, not described yet](images/3960236e2c52.webp)

![Image on page 83, not described yet](images/027253384f0a.webp)

![Image on page 83, not described yet](images/a6d1563df61a.webp)

![Image on page 84, not described yet](images/a32a305ff814.webp)

![Image on page 84, not described yet](images/a8dddb7b657d.webp)

![Image on page 85, not described yet](images/b99f0df1a831.webp)

![Image on page 85, not described yet](images/9d70c943fa63.webp)

![Image on page 85, not described yet](images/269ce54d79f1.webp)

![Image on page 85, not described yet](images/38529e83a283.webp)

### UNIX-Linux

Il sistema operativo Unix è un sistema operativo multitasking e multiutente sviluppato alla fine degli anni Sessanta. AT&T Bell Labs è lo sviluppatore del sistema operativo Unix. Originariamente progettato per l'uso esclusivo da parte dei programmatori grazie alla sua flessibilità, potenza e portabilità, Unix è stato ampiamente utilizzato in vari sistemi informatici, tra cui desktop, server e computer portatili. Questo lo ha reso anche il sistema operativo che è stato maggiormente portato su più famiglie di macchine, con conseguente identificazione con il concetto di sistemi aperti. Unix coordina l'utilizzo delle risorse del computer, stabilendo una sorta di "divisione del lavoro". Ad esempio, mentre una persona esegue un programma di controllo ortografico, un'altra può creare un documento, mentre un'altra persona modifica il documento, un'altra formatta il documento e così via, contemporaneamente, senza che ciascuno debba sapere cosa sta facendo l'altro.

Questo è possibile perché Unix controlla tutti i comandi del computer, dalle tastiere ai dati generati, ecc. e quindi ogni utente crede di essere l'unico a lavorare sul computer in quel momento. Questa capacità è chiamata condivisione in tempo reale e ha probabilmente reso Unix il sistema operativo più potente in assoluto. Unix è stato inizialmente progettato per computer di medie dimensioni, ma sin dalla sua creazione è stato utilizzato in computer mainframe più potenti e più grandi e persino in personal computer.

Le caratteristiche principali del sistema operativo Unix sono la portabilità, la flessibilità, il multitasking e la multiutenza. È inoltre dotato di un file system gerarchico e di un'ampia libreria di software.

Ci furono molte versioni di UNIX nel corso del tempo, ma la standardizzazione si ebbe nel 1986 con POSIX (Portable Operating System Interface for UNIX) , che definisce l’insieme standard di procedure di libreria utili per operare su S/O compatibili. La maggior parte contiene chiamate di sistema e ha servizi utilizzabili da linguaggi ad alto livello.

- Scelte architetturali per cloni UNIX
- Micro-kernel : MINIX (Tanenbaum, 1987)
- Nel nucleo solo processi e comunicazione (affidabile e efficiente)
- Il resto dei servizi (p.es. : FS) realizzato in processi utente
- MINIX non copre tutti i servizi UNIX
- Nucleo monolitico : GNU/Linux (Linus Torvalds, da v0.01 nel maggio 1991 a v3.8 di oggi)
- Clone completo aderente a POSIX con qualche libertà
- Modello open-source (scritto nel C compilato da gcc – GNU C compiler

In generale, UNIX è un sistema multi-programmato multi-utente con un’architettura a livelli gerarchici.

![Image on page 86, not described yet](images/ccdcf765f2bb.webp)

UNIX nasce con I/F per linea di comando (shell)

- Più potente e flessibile di GUI ma destinato a utenti esperti
- Una shell per ogni terminale utente (xterm)
- Lettura dal file “standard input”
- Scrittura sul file “standard output ” o “standard error ”
- Inizialmente associati al terminale stesso (visto come file)
- Possono essere re-diretti
- \< per stdin, \> per stdout (linguaggio C)
- Caratteri di prompt (%, \$) indicano dove editare il comando
- Comandi compositi possono associare uscita di comandi ad ingresso di altri mediante \| (pipe) e combinati in sequenze interpretate (script)
- In modalità normale la shell esegue un comando alla volta
- Comandi possono essere inviati all’esecuzione liberando la shell(&, background)

La principale entità attiva nel sistema UNIX è il *processo*

- Inizialmente definito come sequenziale
- Ossia dotato di un singolo flusso di controllo interno
- Concorrenza a livello di processi
- Molti processi attivati direttamente dal sistema (daemon)
- Creazione mediante fork()
- Clone con stessa memoria all’inizio e accesso a file aperti
- La discendenza di un processo costituisce un “gruppo”
- Comunicazione mediante scambio messaggi (pipe) e invio di segnali (signal) entro un gruppo – Processi figli hanno memoria identica quella del processo genitore solo all’inizio
- Poi indipendente alla prima modifica

Ci sono processi con più flussi di controllo interni, detti *thread.*

La creazione di un thread gli assegna identità, attributi, compito e argomenti e ciascun thread condividono tutte le risorse logiche e fisiche del processo genitore (inclusi valori di variabili in uso).

- Completato il proprio lavoro il thread termina sé stesso volontariamente
- Invocando la procedura *pthread\_exit*
- Un thread può sincronizzarsi con la terminazione di un suo simile
- Invocando la procedura *pthread\_join*
- L’accesso a risorse condivise viene sincronizzato mediante semafori a mutua esclusione

```
– Tramite le procedure pthread_mutex{_init, _destroy}
```

- L’attesa su condizioni logiche (p.es. : risorsa libera) avviene mediante variabili speciali simili a condition variables (ma senza monitor)

Le gestione dei processi avviene con una tabella dei processi, che sta permanentemente in RAM e per tutti i processi.

- Parametri di ordinamento (es. priorità, tempo di esecuzione cumulato, tempo di sospensione in corso, …)
- Descrittore della memoria virtuale del processo
- Lista dei segnali significativi e del loro stato
- Stato, identità, relazioni di parentela, gruppo di appartenenza

![Image on page 87, not described yet](images/9f8beb75efb2.webp)

![Image on page 87, not described yet](images/e099c81ca952.webp)

![Image on page 87, not described yet](images/282ced6859bd.webp)

- fork() duplica il processo chiamante creando un processo figlio uguale ma distinto
- Che accade se questi include più thread?
- Vi sono 2 possibilità

1) Tutti i thread del padre vengono clonati

- Difficile gestire il loro accesso concorrente ai dati e alle risorse condivise con thread del padre

2) Solo un thread del padre viene clonato

- Possibile sorgente di inconsistenza rispetto alle esigenze di cooperazione con le thread non clonate
- Dunque, il multi-threading aggiunge gradi di complessità
- Al FS
- Più difficile assicurare consistenza nell’uso concorrente di file

Maggior granularità nel trattamento della condivisione di strutture di controllo nella creazione di processi e thread figli

- Chiamata di sistema alternativa a fork()

```
pid = clone(function, stack_ptr, ctrl, arg);
```

- function → programma da eseguire nel nuovo “task” (processo o thread) con argomento par – Stack\_ptr → indirizzo dello stack assegnato al nuovo task
- ctrl → grado di condivisione desiderato tra il nuovo task e l’ambiente del chiamante
- Spazio di memoria, FS, file, segnali, identità
- Es. Solo copia o stesso address space?
- I thread sono gestiti direttamente dal nucleo
- Ordinamento per task (thread o processo indistintamente)
- Selezione distinta tra classi distinte
- Prerilascio per fine quanto o per attesa di evento
- 3 classi di priorità di task
- Tempo reale con politica FCFS a priorità senza prerilascio
- A priorità uguale viene scelto il task in attesa da più tempo
- Tempo reale con politica RR a priorità
- Prerilascio per quanti con ritorno in fondo alla coda
- Divisione di tempo RR a priorità (Timesharing)
- Priorità dinamica con premio o penalità rispetto al grado di interattività con I/O (alta → premio, bassa → penalità)
- Nuovo valore assegnato al task all’esaurimento del suo quanto corrente

![Image on page 88, not described yet](images/8f49ca648d7f.webp)

![Image on page 88, not described yet](images/3addd4ac991e.webp)

Per versione \< 2.6 l’attività dei processi in modo nucleo non ammetteva prerilascio

- Ma questo naturalmente causava pesanti problemi di inversione di priorità
- Con versione ≥ 2.6 si usa granularità più fine
- Inibizione selettiva di prerilascio
- Per sezioni critiche corte
- Uso di semafori convenzionali
- Per sezioni critiche lunghe
- Uso minimale di disabilitazione delle interruzioni
- La parte immediata (top half) dei gestori disabilita
- La parte differita (bottom half) non disabilita ma il completamento della sua esecuzione viene preferito a ogni altra
- Tranne che di altre parti immediate

![Image on page 89, not described yet](images/66668242da87.webp)

L’inizializzazione di GNU/Linux è composta in questo modo:

- BIOS carica l’MBR (Master Boot Record) da primo settore su disco di boot in RAM e lo “esegue” – MBR = 1 settore di disco = 512 B
- L’MBR carica il programma di boot dal corrispondente blocco della partizione attiva
- Lettura della struttura di FS, localizzazione e caricamento del nucleo di S/O
- Il programma di inizializzazione del nucleo è scritto in assembler (specifico per l’elaboratore!)
- Poche azioni di configurazione di CPU e RAM
- Il controllo passa poi al main di nucleo
- Configurazione del sistema con caricamento dinamico dei gestori dei dispositivi rilevati
- Inizializzazione e attivazione del processo 0

![Image on page 89, not described yet](images/bd5d6049542b.webp)

![Image on page 89, not described yet](images/b393c236e288.webp)

![Image on page 90, not described yet](images/6c968bfc5294.webp)

- Il segmento dati varia in dimensione a seconda delle attività del programma (cf. malloc() di C)
- POSIX non definisce queste chiamate di sistema
- Una parte del segmento dati può ospitare file mappati in memoria
- Il segmento stack contiene l’ambiente d’esecuzione corrente (record di attivazione) e cresce in direzione opposta al segmento dati
- Il segmento codice può essere condiviso tra più processi
- Ma non gli altri segmenti tranne per processi duplicati da fork() finché non vengono modificati
- Copy-on-write
- contiene linguaggio macchina (da compilazione)

In origine l’allocazione di memoria principale avveniva mediante swap di processi

- Rimpiazzo di interi processi quando una particolare esecuzione rilevava mancanza di memoria
- A seguito di fork()
- A causa di allocazione esplicita richiesta dal programma
- Per allocazione implicita conseguente a chiamata di procedura
- Il gestore (swapper) creava lo spazio necessario salvando su disco i processi sospesi con più tempo d’esecuzione recente e minor priorità

In seguito, fu introdotta paginazione con modalità a richiesta (paging on demand)

- Un processo è eseguibile se il suo descrittore e la sua tabella delle pagine si trovano in RAM
- Il suo spazio di indirizzamento è caricato da disco per ogni riferimento che richiede dati non presenti in RAM

![Image on page 90, not described yet](images/90a9b4d6bf21.webp)

- Nessun caricamento anticipato di pagine (no working set)
- Il processo “2” gestisce lo stato dei page frame in RAM
- Page daemon
- Tenendo nucleo di S/O e “mappa delle pagine” (core map) sempre in RAM
- Il resto è paginato e ciascuna page frame indica il proprio uso
- Codice, dati, stack, tabella delle pagine (altrimenti in lista pagine libere)

*Page daemon* verifica con periodico 1/4 s che in RAM vi siano ≥ *lotsfree* pagine libere

- Se ne mancano ne libera quante ne servono salvandone il contenuto corrente su un’area di disco specifica per pagina
- La selezione delle pagine in uscita usa un algoritmo “a doppia passata”
- Two-handed clock algorithm
- Lista circolare delle pagine
- La 1a passata pone a 0 il bit di riferimento
- La 2a passata, a distanza programmabile, rimuove le pagine nel frattempo, non riferite (bit vale 1 altrimenti)

![Image on page 91, not described yet](images/0497af1f7246.webp)

Se vi è spazio libero il page daemon riporta in RAM processi pronti selezionati con una euristica di “valore” – Caricando solo il descrittore di processo e la sua tabella delle pagine

- Lasciando che il resto sia caricato via paging on demand

Per architetture a 32 bit la memoria virtuale di processo è ampia 4 GB

- 1 GB riservato e invisibile al modo operativo normale (user mode) per la tabella delle pagine del processo e per altri dati di controllo a uso del nucleo
- Spazio suddiviso in regioni = sequenze contigue di pagine
- Ogni regione ha un descrittore noto al nucleo
- Info su contenuto, pagine attive/inattive, aree libere

La fork() di GNU/Linux replica per il figlio l’intera lista di descrittori del padre. Le pagine del figlio sono fisicamente duplicate solo in caso di modifica (copy on write)

- La regione è marcata R/W
- Le sue pagine dati sono inizialmente marcate R
- Ogni richiesta di scrittura causa eccezione così il nucleo duplica la pagina richiesta e marca la copia come R/W

![Image on page 91, not described yet](images/535e8feb9766.webp)

- Il nucleo rimane sempre in RAM
- Ad ogni istante nella RAM rimanente possono trovarsi:
- Le pagine attive dei processi utente
- Un insieme di pagine utente inattive ma presenti
- Una cache di blocchi di file usata dal file system
- Dimensione variabile organizzata per pagine
- *kswapd* è il page daemon (periodo 1 s) che cerca pagine da spostare su disco
- Il daemon *bdflush* gestisce la riscrittura delle pagine modificate

La RAM è allocata in maniera dinamica e variabile e si usa un algoritmo di allocazione primario (buddy). Gli schemi di partizione statici soffrono della limitazione di avere un numero fisso di processi attivi e l'utilizzo dello spazio può anche non essere ottimale. Il sistema buddy è un algoritmo di allocazione e gestione della memoria che gestisce la memoria in incrementi di due. Supponiamo che la dimensione della memoria sia 2U, supponiamo che sia richiesta una dimensione S.

- Se 2U-1 \< S \< =2U: Allocare l'intero blocco
- Altrimenti: Dividere ricorsivamente il blocco in parti uguali e testare la condizione ogni volta; quando è soddisfatta, allocare il blocco e uscire dal ciclo.

Il sistema tiene anche traccia di tutti i blocchi non allocati e può unire questi blocchi di dimensioni diverse per creare un unico grande blocco.

![Image on page 92, not described yet](images/ebb2ef459009.webp)

Vantaggi:

- Facile implementazione del sistema buddy
- Allocazione di blocchi di dimensioni corrette
- È facile unire blocchi adiacenti
- Veloce nell'allocare e deallocare la memoria

Svantaggi:

- Richiede che tutte le unità di allocazione siano potenze di due
- Porta alla frammentazione interna

UNIX tratta i dispositivi di I/O come file di tipo speciale, ciascun con posizione specifica nel FS

- Per esempio /dev/…
- Un gestore (device driver) è associato in modo esclusivo a ciascun dispositivo o a famiglia di dispositivi dello stesso tipo
- Una coppia di indici \<maggiore, minore\> identifica precisamente ciascun dispositivo di I/O
- Maggiore: tipologia
- Minore: specifico di quel dispositivo

GNU/Linux consente invece caricamento dinamico dei moduli di gestione dei dispositivi

- Soluzione molto preferibile alla configurazione statica che richiede ogni volta una nuova compilazione dell’intero nucleo
- Inevitabile a fronte della grande varietà di hardware attuale
- Il caricamento dinamico richiede al nucleo di effettuare diverse azioni di configurazione
- \[1\] Rilocazione dello spazio di indirizzamento del modulo
- \[1-2\] Allocazione delle risorse necessarie
- P. es.: interruzione assegnata al dispositivo
- \[2\] Configurazione del vettore delle interruzioni
- \[2\] Attivazione e inizializzazione del gestore
- Un file speciale (detto socket) viene utilizzato per la connessione di rete e i relativi protocolli
- Può essere creato e distrutto dinamicamente
- Un socket è associato a uno specifico indirizzo di rete
- Tre tipi di connessione con scelta alla creazione
- Connessione affidabile a flusso di caratteri (~ TCP)
- Il gestore garantisce la correttezza della trasmissione
- Invio e ricezione per blocchi di dimensione variabile
- Connessione affidabile a flusso di pacchetti (TCP)
- Come sopra, ma con invio e ricezione solo per pacchetti
- Trasmissione inaffidabile di pacchetti (UDP)
- L’utente deve occuparsi di trattare gli eventuali errori

Per quanto riguarda il *file system*, con le seguenti caratteristiche:

- File visto da FS come sequenza di byte di significato arbitrario
- Fissato dal programma applicativo
- File regolari, file repertorio (directory) e file speciali che mappano dispositivi di I/O
- Nome inizialmente limitato a 14 caratteri (UNIX v7)
- Poi esteso fino a 255 (UNIX BSD GNU/Linux)
- Estensione non obbligatoria
- Convenzione di estensione a scelta del programma applicativo e/o dell’utente
- File designato mediante cammino (path) assoluto o relativo
- Il cammino relativo richiede la nozione di directory di lavoro corrente
- *pwd* per visualizzarne la posizione assoluta
- *cd* per cambiare posizione
- Un intero FS B posto su una partizione visibile può essere ritenuto come parte di un FS A mediante mount
- La radice di B viene designata con un nome (cammino) specifico in A detto mount point

Controllo di accessi concorrenti (locking) - POSIX

- A grana grossa (per directory o per file)
- Mediante uso esplicito di semafori convenzionali
- A grana fine (per gruppi di byte in un file)
- Mediante meccanismi dedicati

Due distinte modalità d’uso

- Accesso simultaneo condiviso (shared lock)
- Più accessi R alla stessa zona ma anche a zone solo parzialmente sovrapposte
- Accesso esclusivo (exclusive lock)
- Consente un solo accesso per zona selezionata

![Image on page 93, not described yet](images/7a8de47cdb21.webp)

Disponibili all’utente solo indirettamente tramite incapsulazione in procedure di libreria

- *lseek*
- Fissa l’indice di posizione all’interno di un file
- Come offset espresso in byte rispetto ad un riferimento dato
- Accesso diretto
- *stat*
- Fornisce informazioni su file prelevandole dall’i-node corrispondente
- Chiamata incapsulata dal comando stat di shell
- Struttura di partizione secondo UNIX v7
- Il super-blocco (1) indica tra l’altro il \# di i-node e di blocchi nel FS e fornisce il puntatore alla lista dei blocchi liberi (2)
- Gli i-node (3) sono numerati 1..N
- Directory come insieme variabile e non ordinato di unità informative (entry)
- Ampie 16 B
- 14 B (codifica ASCII) per nome di file
- 2 B per numero di i-node

![Image on page 94, not described yet](images/d2866ba79f84.webp)

In nucleo usa due strutture di controllo

- Un insieme di tabelle di processo contiene “descrittori utente” dei file attualmente in uso a ciascun processo
- A ogni descrittore utente deve corrispondere l’attuale posizione di R/W
- Però ogni processo deve avere il suo proprio indice di posizione sui propri file aperti
- Possono esistere più posizioni di R/W su uno stesso file condiviso
- L’indice non può essere ritenuto nell’i-node che è unico per file !
- Una tabella globale mantiene la corrispondenza tra tutti i file aperti e i loro i-node
- Ciascuna voce nella tabella di processo punta a una voce nella tabella globale che specifica diritti e posizione di R/W corrente nel file
- La stessa voce file condiviso da processi di una stessa famiglia
- Voce diversa per stesso file per processi non apparentati

![Image on page 94, not described yet](images/48f1cad7b0b4.webp)

- L’i-node principale del file contiene (tra l’altro) l’indirizzo dei suoi primi 12 blocchi dati
- 1 i-node ha la dimensione di 1 frazione di blocco (64 B)
- Per file più grandi 1 campo dell’i-node principale punta a 1 i-node secondario che contiene puntatori ad altri blocchi dati
- I-node principale con campo single-indirect
- Per file ancora più grandi l’i-node secondario contiene puntatori a nodi single-indirect
- I-node principale con campo double-indirect
- È previsto anche un campo triple-indirect

![Image on page 95, not described yet](images/47ef0a54ec4c.webp)

- La versione BSD (è la variante originaria del sistema operativo Unix, sviluppata presso l'Università di Berkeley in California, alla base di una delle due famiglie principali di sistemi operativi liberi attualmente più diffusi, tra cui gli esponenti più noti sono FreeBSD, OpenBSD, ecc.) introduce alcune migliorie importanti – Estensione del nome di file fino a 255 caratteri
- Directory di dimensione multipla di blocco
- Facilita e velocizza la scrittura su disco
- Comporta frammentazione interna

![Image on page 95, not described yet](images/cfcee37c283f.webp)

Inizialmente basato sul FS di MINIX però subito abbandonato per le eccessive limitazioni

- Limitazioni imposte da MINIX
- Nomi ≤ 14 caratteri
- Indirizzi di blocco su 2 B per blocchi ampi 1 KB
- Ampiezza massima di file ≤ 64 MB (perché?) *ext2* diviene presto la versione di riferimento
- Basata sulle scelte BSD con diversa struttura fisica
- La maggiore innovazione è stata la suddivisione della partizione in gruppi di blocchi
- Distribuzione uniforme delle directory su disco
- i-node e relativi blocchi dati sono tenuti vicini tramite preallocazione di alcuni blocchi al momento della creazione di un file
- Riduce frammentazione

![Image on page 96, not described yet](images/93a195e8b462.webp)

- Dimensione di i-node estesa a 128 B
- Indirizzi di blocco ampi 4 B
- Per denotare fino a 232 = 4 G blocchi
- Blocchi di dimensione 1, 2, 4 KB scelta in fase di configurazione del FS
- Partizione di dimensione ≥ 4 TB
- 12 indirizzi diretti + 3 indiretti (single, double, triple)
- Informazioni di controllo
- Una parte riservata per uso futuro
- Ogni aggiunta a file viene realizzata quanto più localmente possibile entro lo stesso gruppo – Località tra file correlati tramite gruppi
- Località entro file mediante preallocazione di N ≤ 8 blocchi contigui

### Microsoft Windows

Parentesi storica:

- MS-DOS (Microsoft Disk Operating System)
- Mono-utente in modalità command line
- Non multi-programmato
- Inizialmente ispirato a CP/M
- 1981 : 1.0 (8 KB codice) PC IBM 8088 (16 bit)
- 1986 : 3.0 (36 KB) PC IBM/AT (i286 @ 8 MHz, 16 MB)
- Windows 1a generazione
- Modalità GUI solo come rivestimento di MS-DOS
- Interfaccia copia del 1o modello Macintosh di Apple
- 1990 - 1993 : 3.0, 3.1, 3.11 i386 (32 bit)
- GUI (Graphical User Interface)
- Introdotto dal modello Macintosh di Apple il 24 gennaio 1984
- Finestre (windows), icone (icons), menu e dispositivi di puntamento (pointing)
- Realizzabile
- Sia come programma in spazio utente (GNU/Linux)
- Che come parte del S/O (Windows)
- Windows 2a generazione
- Vero e proprio S/O multiprogrammato ma sempre mono-utente con FS su modello FAT
- 1995 : Windows 95 (MS-DOS 7.0)
- 1998 : Windows 98 (MS-DOS 7.1)
- Nucleo a procedure Incapaci di più esecuzioni simultanee
- Ogni accesso a nucleo protetto da semaforo a mutua esclusione » Scarsissimi benefici di multiprogrammazione
- ¼ dello spazio di indirizzamento di processo (4 GB totali) condiviso R/W con gli altri processi; ¼ condiviso R/W con il nucleo » Scarsissima integrità dei dati critici
- 2000 : Windows ME (ancora MS-DOS)
- Windows 3a generazione
- Progetto NT: abbandono della base MS-DOS
- Architettura a 16 bit
- Enfasi su sicurezza e affidabilità
- FS di nuova concezione (NTFS)
- 1993 : Windows NT 3.1 → fiasco commerciale per la mancanza di programmi di utilità
- 1996 : Windows NT 4.0 → reintroduzione di interfaccia e programmi Windows 95
- Scritto in C e C++ per massima portabilità al costo di grande complessità (16 M linee di codice!)
- Molto superiore a Windows 95/98 ma privo di supporto per plug-and-play gestione batterie e emulatore MS-DOS
- Architettura di NT 3.1 a microkernel e modello client-server
- La maggior parte dei servizi è incapsulata in processi di sistema eseguiti in modo utente e offerti ai processi applicativi tramite scambio messaggi
- Elevata portabilità
- Dipendenze hardware localizzate nel nucleo
- Bassa velocità
- Più costosa l’esecuzione in modo privilegiato
- Architettura di NT 4.0 a nucleo monolitico
- Servizi di sistema riposizionati entro il nucleo
- 1999 : Windows 2000 (alias di NT 5.0)
- Il S/O esegue in modo nucleo
- Lo spazio di indirizzamento dei processi è interamente privato e distinto dal modo nucleo
- Periferiche rimuovibili
- Plug-and-play
- Internazionalizzazione (configurabile per lingua nazionale)
- Alcune migliorie a ntfs
- MS-DOS completamente rimpiazzato da una shell di comandi che ne riproduce e estende le funzionalità
- Enorme complessità: oltre 29 M linee di codice C\[++\]
- 2001: Windows XP
- Migliorie grafiche rispetto a Windows 98 da cui ci si vuole definitivamente staccare
- Un successo
- Non è previsto utilizzo come tipo server
- 2007: Windows Vista
- Windows Aero
- Flop (lento e pesante)
- Seppure più sicuro e con meno buffer overflow
- Supporto WinXP esteso fino ad aprile 2014
- 2009: Windows 7
- A meno di 3 anni dall’uscita del predecessore
- Corsa ai ripari per insuccesso Vista
- Miglioramenti in efficienza e interfaccia grafica
- Supporto multitouch
- In alcune versioni include un emulatore di XP
- Per assicurare assoluta compatibilità e facilitare transizione
- 2012: Windows 8
- Integrazione PC, Smartphone, Tablet
- Windows Store per distribuzione app
- Interfaccia con Tiles
- Efficienza energetica (consumo batteria dispositivi mobili

Basato su principio speculare a quello adottato da UNIX e GNU/Linux

- Interfaccia di sistema non pubblica
- Procedure di libreria pubblicate in Win32 API (Application Programming Interface) a uso del programmatore ma controllata da Microsoft
- Alcune procedure includono chiamate di sistema
- Altre svolgono servizi di utilità eseguiti interamente in modo utente
- Nessun sforzo di evitare ridondanza o rigore gerarchico

![Image on page 98, not described yet](images/f50f6c7f578f.webp)

Tutte le informazioni vitali di configurazione

![Image on page 98, not described yet](images/a77b5bda369f.webp)

del sistema sono raccolte in una specie di FS detto *registry* salvato su disco in file speciali detti *hives*

- Directory → key

```
– File → entry = {nome, tipo, dati}
```

- 6 directory principali con prefisso *HKEY\_*
- Per esempio:

HKEY\_LOCAL\_MACHINE con entry descrittive dell’hardware e delle sue periferiche (HARDWARE) dei programmi installati (SOFTWARE) e con informazioni utili per l’inizializzazione (SYSTEM)

Per quanto riguarda la *gestione dei processi,* facciamo le opportune distinzioni:

![Image on page 99, not described yet](images/0d2b759eda05.webp)

I thread hanno vari modi per sincronizzarsi tra loro tramite oggetti di ordinamento

- Semafori binari (mutex) o contatori
- Sezioni critiche limitate allo spazio di indirizzamento del thread che le crea
- Eventi (oggetti del kernel)
- Thread attendono che si verifichino certi eventi
- Manual-reset events (rilasci manuali)
- Auto-reset events (al verificarsi dell’evento uno e uno solo viene rilasciato)

I thread hanno vari modi per comunicare senza bisogno di sincronizzarsi:

- Pipe : canali bidirezionali come in UNIX e GNU/Linux a sequenza di byte senza struttura oppure per messaggi (sequenze con struttura)
- Mailslot : canali unidirezionali anche su rete
- Socket : come pipe ma per comunicazioni remote
- RPC (chiamata di procedura remota) : per invocare procedure nello spazio di altri processi e riceverne il risultato localmente
- Condivisione di memoria : usando (porzioni di) file mappati in memoria

A loro volta, occorre un’opportuna *politica di ordinamento*.

- Ordinamento con prerilascio a priorità
- Effettuato da azioni esplicite del thread eseguite in modo nucleo → nessuna entità attiva dedicata di sistema
- Thread si blocca ad un semaforo, I/O, etc.
- Già in nucleo
- Thread segnala un oggetto (es. fa up di semaforo)
- Già in nucleo
- Al completamento del proprio quanto di tempo
- passa in modo nucleo tramite DPC per concludere l’interrupt handler
- Causato da attività esterne eseguite nel contesto del thread corrente
- Azioni di ordinamento programmate come DPC (Deferred Procedure Call) associate al trattamento di eventi asincroni
- Completamento operazione I/O
- Scadenza timer
- 6 classi di priorità per processo
- Realtime, high, above-normal, normal, below-normal, idle
- 7 classi di priorità per thread

![Image on page 100, not described yet](images/8abf718285dc.webp)

- Time-critical, highest, above-normal, normal, below-normal, lowest, idle
- 32 livelli di priorità (31 .. 0)
- Ciascuno associato a una coda di thread pronti
- Thread non distinti per processo di appartenenza
- 31 .. 16 priorità di sistema; 15 .. 0 priorità ordinarie
- Ricerca per priorità decrescente
- Selezione dalla testa della coda
- Priorità più elevate per processi I/O bound e interattivi

![Image on page 100, not described yet](images/3faca9768573.webp)

- Ciascun thread ha una priorità base iniziale e una corrente che varia nel corso dell’esecuzione
- Entro la fascia della classe di priorità del processo di appartenenza
- La priorità corrente si eleva quando il thread
- Completa un’operazione di I/O
- Per favorire maggior utilizzazione delle periferiche
- Insieme a un ampliamento temporaneo della durata del quanto
- Ottiene un semaforo o riceve un segnale d’evento
- Per ridurre il tempo di attesa dei processi interattivi
- La priorità corrente decresce a ogni quanto consumato
- Il quanto può essere più ampio se è riferito alla finestra in primo piano
- Usa una tecnica brutale per mitigare il problema di inversione di priorità
- Un thread pronto non selezionato per un certo tempo riceve un incremento di priorità per 2 quanti

![Image on page 100, not described yet](images/36adb94ee210.webp)

In merito alla *gestione della* *memoria*, ogni processo dispone di uno spazio di indirizzamento virtuale paginato ampio 4 GB e suddiviso in 2 zone adiacenti ampie 2 GB ciascuna, con indirizzi virtuali espressi su 32 bit.

![Image on page 101, not described yet](images/4355613d76e5.webp)

![Image on page 101, not described yet](images/df07bd2d1feb.webp)

Una pagina virtuale può essere

- R (lettura) / W (scrittura) / E (esecuzione)
- Libera (free): non riferita da alcun PTE
- Tutte le pagine di un processo sono inizialmente libere (pagingon-demand)
- Page fault
- Assegnata (committed): in uso per codice o dati
- Viene riferita tramite indirizzo virtuale e caricata da disco ove non fosse già presente in RAM
- Prenotata (reserved): non ancora in uso, ma non libera
- Per agevolare l’assegnazione di pagine contigue a processi
- Alla creazione di un nuovo processo 1MB è riservato per lo stack

Più processi possono condividere l’accesso a pagine di uno stesso file mappato in memoria – Un libreria condivisa DLL (Dynamic Link Library) è un tipico esempio di file mappato in memoria

- Codice condiviso in sola lettura
- Dati statici R/W copiati per ciascun processo (copy-on-write)
- Ogni processo che accede a un file possiede specifici diritti di accesso che il S/O si preoccupa di far rispettare

La stessa posizione nel file può corrispondere ad indirizzi virtuali diversi per processi distinti – Gli indirizzi riferiti nel codice condiviso di DLL devono pertanto, essere espressi in modo relativo – A cura del compilatore

![Image on page 101, not described yet](images/2a8819deb4e3.webp)

- Il caricamento di una nuova pagina in RAM può richiedere il rimpiazzo locale di un pagina “vecchia” – Solo se non vi sono abbastanza pagine libere
- Il sistema mantiene una lista delle pagine libere
- A ogni processo i si associa l’insieme delle sue pagine attualmente in RAM (Working Set), la cui ampiezza può variare solo entro limiti prefissati
- Politica di rimpiazzo locale
- Si ha rimpiazzo globale se e solo se un particolare processo deve scambiare proprie pagine tra RAM e disco troppo spesso
- Anche il S/O stesso è visto come un processo con un proprio WS con pagine rimpiazzabili
- Min set iniziale nell’ordine di 20-50 pagine
- Max set iniziale nell’ordine di 45-345 pagine
- Solo alcune pagine del S/O sono inamovibili
- Un daemon di kernel con periodo 1 s accerta che vi siano sufficienti pagine libere
- Balance set manager
- Se insufficienti il daemon attiva un thread del Memory manager che esamina con una euristica i WS dei processi per rilasciarne pagine
- Working set manager
- Processi non recentemente attivi con WS ampi vengono scrutinati prima degli altri
- Le pagine necessarie si prelevano dagli WS di ampiezza vicina al massimo e con scarso uso recente
- Ciascuna page frame in RAM può essere
- In uso e appartenere a 1 WS (≥1 se condivisa)
- Rilasciata e appartenere a 1 e 1 sola lista tra:
- \[A\] In attesa: pagina recentemente rimossa dal WS di un processo ma ancora associata a esso e non modificata
- Può essere riassegnata e sovrascritta senza problemi
- \[B\] Da copiare su disco: ~ A ma se rimpiazzata deve essere riportata su disco
- \[C\] Libera: ~ A ma non più associata ad alcun processo
- \[D\] Azzerata: ~ C ma con contenuto obliterato a zero per consentire riassegnazione senza travaso di info privata
- \[E\] Difettosa: pagina che non può più essere utilizzata a causa di difetti nella zona di memoria fisica

Lo swapper thread (daemon) del Memory manager porta in \[A\] o \[B\] le pagine dello stack dei processi i cui thread siano stati tutti recentemente inattivi. Altri 2 daemon assicurano che vi siano abbastanza pagine in \[C\] salvando su disco quelle in \[B\] e poi accodandole in \[A\]. Un WS che cresce preleva pagine libere da \[C\] se le sovrascrive interamente (senza conservare dati precedenti) da \[D\] altrimenti.

Un daemon dedicato che opera per conto del kernel azzera periodicamente il contenuto di pagine in \[C\] e le pone in \[D\].

![Image on page 102, not described yet](images/571ae2dd343a.webp)

- Euristiche complesse e non garantite governano le scelte effettuate dalle varie attività di gestione delle liste \[A\] – \[D\]
- L’amministratore di sistema può influenzare alcune euristiche mediante parametri di configurazione
- Lo stato della RAM viene mantenuto in una tabella dedicata acceduta per indice di pagina fisica (page frame database)
- Pagina valida/invalida, contatore dei riferimenti, WS di appartenenza, lista di appartenenza, etc.

Il file system di Windows NT (NTFS) offre una combinazione di prestazioni, affidabilità e compatibilità non riscontrabile nel file system FAT. È stato progettato per eseguire rapidamente operazioni di file standard 102 come lettura, scrittura e ricerca, e anche operazioni avanzate come il ripristino del file system, su dischi rigidi molto grandi.

![Image on page 103, not described yet](images/c83c9f2a14d8.webp)

La formattazione di un volume con il file system NTFS comporta la creazione di diversi file di sistema e della Master

File Table (MFT), che contiene informazioni su tutti i file e le cartelle del volume NTFS.

La prima informazione su un volume

NTFS è il settore di avvio della partizione, che inizia dal settore 0 e può essere lungo fino a 16 settori.

Il file system NTFS include le caratteristiche di sicurezza necessarie per i file server e i personal computer di fascia alta in un ambiente aziendale. Il file system NTFS supporta anche il controllo dell'accesso ai dati e i privilegi di proprietà, importanti per l'integrità dei dati critici.

Mentre alle cartelle condivise su un computer Windows NT vengono assegnate particolari autorizzazioni, ai file e alle cartelle NTFS possono essere assegnate autorizzazioni indipendentemente dal fatto che siano condivise o meno. NTFS è l'unico file system di Windows NT che consente di assegnare autorizzazioni a singoli file.

Il file system NTFS ha un design semplice ma molto potente. Fondamentalmente, tutto ciò che si trova sul volume è un file e tutto ciò che si trova in un file è un attributo, dall'attributo dei dati, all'attributo della sicurezza, all'attributo del nome del file.

Ogni settore allocato su un volume NTFS appartiene a un file. Anche i metadati del file system (informazioni che descrivono il file system stesso) fanno parte di un file.

Nome di file fino a 255 caratteri in codifica UNICODE (2– 4 B/carattere)

- Un nome espresso come cammino (relativo o assoluto) non può eccedere (32 K – 1) caratteri – Distinzione tra maiuscolo e minuscolo, ma senza effetto per buona parte di Win32 API (backward compatibility)
- File come aggregato di attributi rappresentati come sequenza di caratteri (byte stream)
- Esempio: sequenza breve contenente il nome del file e l’indirizzo dell’oggetto associato (+ thumbnail preview) + sequenza lunga (fino a 264 B !) contenente i dati del file
- FS ad architettura gerarchica (come ext2)
- \\ invece di / come separatore nelle espressioni di cammino
- Supporto per entrambe le forme di link
- Servizi di FS resi tramite procedure di libreria Win32 API

NTFS è una collezione di volumi logici

- Un volume logico può mappare su più partizioni e anche su più dischi
- Volume = sequenza lineare di blocchi (cluster) di ampiezza fissa
- Volumi diversi possono avere dimensione di blocco diverse
- Tra 512 B e 4 KB
- Teoricamente fino a 64 KB
- Blocco piccolo ridotta frammentazione interna
- Blocco grande meno accessi a disco ma più frammentazione

La principale struttura dati è la MFT (Master File Table)

- Una per volume
- Fisicamente realizzata come un file
- Perciò può essere salvata ovunque nel volume
- Soluzione più robusta
- Logicamente strutturata come una sequenza lineare di ≤ 248 record di ampiezza da 1 a 4 KB
- Ciascun record descrive 1 file identificato da un indice ampio 48 bit
- Gli altri 16 bit servono come numero di sequenza (contatore di riuso)

Ciascun record contiene un numero variabile di coppie *\<descrittore di attributo, valore\>*

- Il 1o campo della coppia specifica la struttura dell’attributo (che tipo di attributo è, quanto è lungo il suo valore)
- Esistono 13 attributi di base con struttura predefinita
- Possono esistere altri attributi aggiuntivi a struttura libera
- Il 2o campo denota il valore dell’attributo
- Se possibile il valore è rappresentato interamente nel record
- Attributo residente
- Altrimenti rappresentato da un puntatore al suo record remoto
- Attributo non residente
- Il valore dell’attributo dati rappresenta il contenuto effettivo del file
- I primi 16 record dell’MFT sono riservati per “file trascendenti” di sistema (metadata)
- Questi record descrivono l’organizzazione dell’intero volume
- Il 1o record (0) descrive l’MFT stesso
- Il 2o (1) replica i primi 16 record in modo non residente ponendone il contenuto in fondo al volume (mirror file)
- Facilita il ripristino del volume in caso di corruzione dell’MFT
- Il 4o (3) caratterizza il volume (nome logico, versione di FS, data di creazione, etc.)
- Il 5o (4) descrive gli attributi usati nel volume
- Gli attributi non residenti sono denotati da un puntatore di 48 bit a un record remoto e un codice di controllo di 16 bit che deve coincidere con quello del record di base in MFT (64 bit in tutto)

![Image on page 104, not described yet](images/1fc888425b54.webp)

Inoltre: puntatore alla radice del FS; bitmap dei blocchi liberi; copia del codice di boot di volume o suo puntatore; etc.

- Il campo *\<descrittore di attributo\>* per attributi residenti ha ampiezza 24 B
- Quello per attributi non residenti è più ampio
- Non tutti i 13 attributi di sistema applicano a tutti i file
- Gli attributi previsti per i file corrispondono a quelli che GNU/Linux pone negli i-node con l’aggiunta dell’identificatore dell’oggetto corrispondente
- Il contenuto dati di file di ampiezza \< 1 KB viene memorizzato interamente entro un record di MFT
- Immediate file (rari)
- Per file più grandi il valore dell’attributo dati diventa la lista ordinata dei corrispondenti blocchi su disco
- NTFS cerca di assegnare allo stesso file sequenze di blocchi contigui piuttosto che singoli blocchi isolati – Strategia analoga a quella di ext2fs
- Nel caso peggiore i dati di un file possono trovarsi su sequenze di blocchi singoli non adiacenti
- Esiste 1 record base in MFT ∀ file sequenziale presente nel volume
- La struttura interna del record dipende dalla dimensione del file e dalla contiguità dei suoi blocchi – File con zone interne non utilizzate (e.g. poste a 0 e riservate per uso futuro) sono chiamati file sparsi e sono gestiti diversamente

![Image on page 105, not described yet](images/898d9e918482.webp)

Nella figura un singolo descrittore basta a contenere l’intera lista di sequenze (run) di blocchi contigui di dati del file

- 9 blocchi dati in totale suddivisi in 3 sequenze ciascuna descritta come :
- Indirizzo su disco del 1o blocco della sequenza
- Ampiezza in blocchi della sequenza
- L’intestazione dell’attributo dati specifica il \# di sequenze presenti nel descrittore (3 in questo caso) – La prima coppia di attributi dati specifica l’offset entro il file del 1o blocco coperto dal descrittore e l’offset del 1o blocco non coperto (= ampiezza)

La strategia NTFS consente di rappresentare file di ampiezza virtualmente illimitata. Il numero di record necessari per i dati di 1 singolo file dipende dalla contiguità dei suoi blocchi piuttosto che dalla sua ampiezza

- 1 file da 20 GB costituito da 20 sequenze di 1 M blocchi da 1 KB ciascuno richiede 20+1 coppie di valori espressi su 64 bit ovvero 21 x 2 x 8 B x 336 B
- 1 file da 64 KB costituito da 64 sequenze di 1 blocco ciascuna richiede (64+1) x 2 x 8 B x 1040 B

![Image on page 106, not described yet](images/d9907e8b76be.webp)

Per il *record con estensioni*, la rappresentazione di file può richiedere più record

- NTFS usa per questo una tecnica a continuazioni analoga a quella usata dagli i-node di UNIX e GNU/Linux – Il record base in MFT contiene un puntatore a N 1 record secondari in MFT che descrivono la sequenza di blocchi del file
- Lo spazio rimanente del record base può descrivere le prime sequenze di blocchi dati del file
- Se non vi fosse abbastanza spazio in MFT per i record secondari di un dato file la loro intera lista verrebbe trattata come un attributo non residente e posta in un file dedicato denotato da un record posto in MFT

![Image on page 106, not described yet](images/8e37de0a4a08.webp)

### Esercizi ricapitolazione

![Image on page 107, not described yet](images/407ec2d8a807.webp)

![Image on page 107, not described yet](images/c18990e1aaed.webp)

![Image on page 107, not described yet](images/e1ca1c878d54.webp)

![Image on page 108, not described yet](images/3dd46c6200ef.webp)

![Image on page 108, not described yet](images/ecd0feaff9f4.webp)

![Image on page 108, not described yet](images/dc6150307002.webp)

![Image on page 109, not described yet](images/5ab4d0c91b72.webp)

![Image on page 109, not described yet](images/5210ed3033f9.webp)

![Image on page 109, not described yet](images/b13e5bb10ed2.webp)

![Image on page 109, not described yet](images/b06c19f1d9c5.webp)

![Image on page 110, not described yet](images/43805bfd863f.webp)

![Image on page 110, not described yet](images/c177f2ec0bc3.webp)

![Image on page 110, not described yet](images/b0278b1b5712.webp)

![Image on page 110, not described yet](images/5b73e6c7dcdf.webp)

![Image on page 111, not described yet](images/20a71e8c5737.webp)

![Image on page 111, not described yet](images/001d2035b544.webp)

![Image on page 111, not described yet](images/6e4e2cf4783c.webp)

![Image on page 111, not described yet](images/d00e20f4711b.webp)

![Image on page 111, not described yet](images/427362228a1c.webp)

![Image on page 111, not described yet](images/f34adea484cc.webp)

![Image on page 112, not described yet](images/333032333c76.webp)

![Image on page 112, not described yet](images/ba4a3617cdb5.webp)

![Image on page 112, not described yet](images/863b71bc3307.webp)

![Image on page 112, not described yet](images/5193213091de.webp)

![Image on page 113, not described yet](images/4a66cb624a20.webp)

![Image on page 113, not described yet](images/dfc2099ac832.webp)

![Image on page 113, not described yet](images/882991131c4a.webp)

![Image on page 113, not described yet](images/722088214fbd.webp)

![Image on page 113, not described yet](images/fa472644a0bd.webp)

![Image on page 114, not described yet](images/bdabf1b93b11.webp)

![Image on page 114, not described yet](images/8128a8795c1b.webp)

![Image on page 114, not described yet](images/40920b7e7e95.webp)

![Image on page 115, not described yet](images/0a4bcc1b7cbb.webp)

![Image on page 115, not described yet](images/385eed4a06a9.webp)

![Image on page 115, not described yet](images/6d6f214829a8.webp)

![Image on page 115, not described yet](images/8fbc1d66e51f.webp)
