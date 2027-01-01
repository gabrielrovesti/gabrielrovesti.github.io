"""Builds it.html, the Italian home page, from index.html.

Drawings, layout and links come from index.html, so they are never edited twice.
After changing a text in index.html, change its line below and run, from the main folder:

    python -X utf8 tools/italian.py

It stops and names the text if something is missing a translation.
"""
import re
import sys
from html.parser import HTMLParser

# Names and code that stay the same in both languages.
SAME = """Groovy|OAuth|Writing|Michael A.|Stefano I.|Angela G.|CV (PDF)|Menu|Wikipedia|YouTube|DEV|light dark|width=device-width, initial-scale=1|Gabriel Rovesti|EN|IT|EN, English|IT, Italiano|Email|GitHub|LinkedIn|Play|g|a|b|r|i|e|l|Technology Reply|10|2.7|3|4|2023|350+
fixpoint|AccessibleHub|ctrl-verify|spring-boot-migration-guide|web-sentinel|TinyML-Interpreter|mltt-padova|mini-compiler|weepingcan|modpwn|mini_astarte|spotify-to-ytmusic-transfer
javax|jakarta|VerifiedMovies|Pop Tech|Accattivante Accessibile|104/110|98/110|100/100|Neo4j Certified Professional|Neo4j|MongoDB Java Developer Path|MongoDB
Introduction to Kubernetes|Linux Foundation|Reactive Architecture|Lightbend|Accessible Technology Design|AccessibleEU|Claude Code Partner Badge|Anthropic|Claude Developer|Claude Architect|?
Java|Spring Boot|Angular|Oracle SQL|Docker|Kubernetes|Jenkins|AWS|Grafana|Splunk|Instana|Python|TypeScript|React Native|Flutter|F#|Elixir|Agda|C|Redis
Programmazione semplice (per davvero)|Ciao!|Hello!|Salut !|¡Hola!|Hallo!|C1, IELTS 7.5|B1|StarUML|CPLEX|React Native APK|Scegli con Noi, on the TV news|Blog|Karate|2026|rovestigabriel@gmail.com
Super Metroid|EarthBound|Chrono Trigger|Donkey Kong Country|Banjo-Kazooie|A Link to the Past|Ocarina of Time|Castlevania: Symphony of the Night|Final Fantasy VIII|Spyro the Dragon|Crash Bandicoot|Crash Team Racing|Ratchet & Clank|GTA III|Vice City|San Andreas|IV|Red Dead Redemption|Half-Life|Super Mario Odyssey|misto mare, ibrido Toyota"""

# English, then Italian on the next line.
TEXT = r"""
Gabriel Rovesti, IT consultant in Padua
Gabriel Rovesti, consulente IT a Padova
IT consultant at Technology Reply in Padua and application lead for three Generali systems. Previously a networking teacher and university tutor.
Consulente IT in Technology Reply a Padova e referente applicativo di tre sistemi Generali. In passato docente di Sistemi e Reti e tutor universitario.
I make complex software simple (for real). Java and Spring Boot, formal methods, accessibility and teaching.
Rendo semplice il software complesso (per davvero). Java e Spring Boot, metodi formali, accessibilità e insegnamento.
Gabriel written in braille dots. I make complex software simple (for real).
Gabriel scritto in braille, con la frase in inglese: rendo semplice il software complesso (per davvero).
Skip to content
Vai al contenuto
Main
Principale
Work
Esperienza
Projects
Progetti
Accessibility
Accessibilità
Background
Formazione
These dots spell "Gabriel" in braille. I used to set up braille displays for blind students.
Questi punti scrivono "Gabriel" in braille. Ho configurato display braille per studenti non vedenti.
I make complex software simple <span class="real">(for real)</span>.
Rendo semplice il software complesso <span class="real">(per davvero)</span>.
CV in Italian
CV in italiano
Why "for real"?
Perché "per davvero"?
My first programming professor had a title that promised <i>simple</i> programming. The exam was anything but, and many people failed it.
Il mio primo professore di programmazione prometteva, già dal titolo, una programmazione <i>semplice</i>. L'esame era tutt'altro, e molti non lo passavano.
So I collected ten years of past exams, worked through them and explained them in plain words. I called the file
Così ho raccolto dieci anni di temi d'esame, li ho svolti e li ho spiegati con parole semplici. Ho chiamato il file
: simple programming, for real this time. I passed.
. L'esame l'ho passato.
Most of my course notes have carried that name since, and it became how I work: go deep until I really understand something, then explain it my own way.
Da allora quasi tutti i miei appunti portano quel nome, ed è diventato il mio modo di lavorare: andare a fondo finché non capisco davvero, poi spiegarlo a modo mio.
Portrait of Gabriel Rovesti
Ritratto di Gabriel Rovesti
What I can do
Cosa so fare
Build and run business software
Sviluppare e gestire software aziendale
Move it to the cloud
Portarlo sul cloud
I moved an insurance portal to Kubernetes on my own.
Ho portato da solo un portale assicurativo su Kubernetes.
Make it accessible
Renderlo accessibile
WCAG 2.2, screen readers and a thesis on mobile apps.
WCAG 2.2, screen reader e una tesi sulle app mobili.
Explain it clearly
Spiegarlo con chiarezza
Ten years of lessons, from middle school to university.
Dieci anni di lezioni, dalle medie all'università.
Sep 2025 to now
Da set 2025 a oggi
IT Consultant, Technology Reply
Consulente IT, Technology Reply
2024 to 2025
2024 - 2025
Networking teacher, ITI Galileo Ferraris
Docente di Sistemi e Reti, ITI Galileo Ferraris
Networks and security for two classes, plus individual learning plans.
Reti e sicurezza per due classi, con piani didattici personalizzati.
Course material
Materiale del corso
2023 to 2025
2023 - 2025
hours
ore
Tutor, University of Padua
Tutor, Università di Padova
Object-Oriented Programming
Programmazione ad Oggetti
Automata
Automi
and, in English,
e, in inglese,
Computability
Computabilità
. I also coordinated the computer science tutors, and spent over 350 hours supporting students with disabilities and learning disorders.
. Ho anche coordinato i tutor di Informatica e dedicato oltre 350 ore a studenti con disabilità e DSA.
Blockchain intern, Sync Lab
Stage in ambito blockchain, Sync Lab
, my bachelor's thesis: a film booking app that checks your age without learning who you are.
, la mia tesi triennale: un'app per prenotare film che verifica la tua età senza sapere chi sei.
2020 to 2021
2020 - 2021
Customer service lead, Clesp
Responsabile servizio clienti, Clesp
Seasonal work at a schoolbook distributor, coordinating the support team.
Lavoro stagionale in un distributore di libri scolastici, alla guida del team di supporto.
2016 to 2026
2016 - 2026
years
anni
Private tutor and freelance consultant
Insegnante privato e consulente freelance
10 to 15 students a week, from middle school to university, and technical planning for two startups.
Da 10 a 15 studenti a settimana, dalle medie all'università, e progettazione tecnica per due startup.
Used at work
Usati al lavoro
Used in projects
Usati nei progetti
What people say
Dicono di me
Software developer and teammate, on LinkedIn
Sviluppatore e compagno di team, su LinkedIn (tradotto)
A professional in every aspect, both human and professional, open to dialogue and collaboration. I have worked with Gabriel many times and he is a precise person who completes every challenge regardless of its complexity.
Un professionista sotto ogni aspetto, umano e professionale, aperto al dialogo e alla collaborazione. Ho lavorato con Gabriel molte volte: è una persona precisa, che porta a termine ogni sfida, qualunque sia la sua complessità.
Former CEO, learning IT with me, on Superprof
Ex CEO, a lezione di informatica da me, su Superprof
Very professional and knowledgeable! Great empathy and education in the approach with pupils! Definitely great satisfaction in learning with such a competent person, professional and also with great availability! Thank you Gabriel.
Molto professionale e competente! Grande empatia e formazione nell'approccio con gli allievi! Sicuramente grande soddisfazione nell'apprendere con una persona così competente, professionale e anche con grande disponibilità! Grazie Gabriel.
Mother of a student, on Superprof
Mamma di uno studente, su Superprof
Gabriel empathized with my son and helped him catch up in computer science with just a few lessons, avoiding the risk of a resit in September! Highly recommended!
Gabriel ha empatizzato con mio figlio e lo ha aiutato a recuperare in informatica con poche lezioni, evitando il rischio di debito a settembre! Altamente raccomandato!
Knows what a program can do without running it.
Sa cosa può fare un programma senza eseguirlo.
Input program
Programma di partenza
Inferred values
Valori dedotti
{x ∈ 10}
{x ∈ [0, 10]}   loop head
{x ∈ [1, 10]}
{x ∈ [0, 9]}
{x ∈ 0}         exit
=
{x ∈ 10}
{x ∈ [0, 10]}   inizio ciclo
{x ∈ [1, 10]}
{x ∈ [0, 9]}
{x ∈ 0}         uscita
A program, then the values the interpreter infers for x at each point in it.
Un programma, poi i valori che l'interprete deduce per x in ogni punto.
How it handles a loop
Come gestisce un ciclo
A loop could run forever, so the interpreter can't just follow it. It tracks a range for each variable and goes round until the ranges stop changing: a fixed point.
Un ciclo potrebbe non finire mai, quindi l'interprete non può limitarsi a seguirlo. Tiene un intervallo per ogni variabile e continua finché gli intervalli non cambiano più: un punto fisso.
To be sure of getting there, it first overshoots (widening), then tightens the result (narrowing). That is how it proves that x is exactly 0 at the end. Written in Python for a software verification course, with the proofs alongside.
Per essere certo di arrivarci, prima esagera (widening), poi stringe il risultato (narrowing). Così dimostra che alla fine x vale esattamente 0. È scritto in Python per un corso di verifica del software, con le dimostrazioni accanto.
Teaches mobile developers accessibility by example.
Insegna l'accessibilità a chi sviluppa app, con esempi.
What the thesis behind it found
Cosa ha scoperto la tesi
I compared React Native and Flutter with VoiceOver and TalkBack. By the thesis's measure, only 38% of components in React Native and 32% in Flutter were accessible without extra work. The app shows how to do that work, with components you can run and copy.
Ho confrontato React Native e Flutter con VoiceOver e TalkBack. Secondo la misura usata nella tesi, solo il 38% dei componenti in React Native e il 32% in Flutter era accessibile senza lavoro aggiuntivo. L'app mostra come farlo, con componenti da provare e copiare.
TypeScript and WCAG 2.2.
TypeScript e WCAG 2.2.
Read the thesis
Leggi la tesi (in inglese)
Checks that a system never goes wrong, or shows exactly how it does.
Verifica che un sistema non sbagli mai, o mostra esattamente come sbaglia.
How it finds the failure
Come trova l'errore
It explores states in layers, each one step further from the start, and stores whole sets of them as binary decision diagrams instead of listing them. The first layer containing a bad state gives the shortest route to it, rebuilt by walking backwards.
Esplora gli stati a strati, ognuno un passo più lontano dall'inizio, e invece di elencarli ne memorizza interi insiemi come diagrammi di decisione binari. Il primo strato con uno stato d'errore dà la strada più breve per arrivarci, ricostruita all'indietro.
A second part generates a controller for two factory rovers that can never collide. University assignments, in Python with NuSMV, and CIF.
Una seconda parte genera un controllore per due rover industriali che non possono mai scontrarsi. Progetti universitari, in Python con NuSMV, e CIF.
What breaks between Spring Boot 2.7, 3 and 4.
Cosa si rompe tra Spring Boot 2.7, 3 e 4.
Why the compiler is not enough
Perché il compilatore non basta
The <code>javax</code> to <code>jakarta</code> rename fails loudly. Other changes compile and then bite: trailing slashes stop matching in 3, and CSRF protection reaches API endpoints in 4. The guide separates the two kinds, and migrates one small service across three git tags so you can read each step as a diff.
Il passaggio da <code>javax</code> a <code>jakarta</code> dà subito errore. Altri cambiamenti compilano e poi fanno male: nella 3 gli URL con la barra finale non corrispondono più, e nella 4 la protezione CSRF arriva agli endpoint delle API. La guida separa i due casi e migra un piccolo servizio in tre tag git, così ogni passo si legge come un diff.
Audits a web page without sending it anywhere.
Analizza una pagina web senza inviarla da nessuna parte.
What it checks
Cosa controlla
Nine security checks, such as mixed content and unsandboxed iframes, and fifteen for accessibility, such as contrast, labels and heading order. Each finding highlights the element at fault. It is a Chrome extension in plain JavaScript.
Nove controlli di sicurezza, come contenuti misti e iframe senza sandbox, e quindici di accessibilità, come contrasto, etichette e ordine dei titoli. Ogni segnalazione evidenzia l'elemento responsabile. È un'estensione per Chrome in puro JavaScript.
Seven more
Altri sette
Small languages, attacks, proofs and one playlist mover.
Piccoli linguaggi, attacchi, dimostrazioni e un trasloco di playlist.
: an ML interpreter in F# with Hindley-Milner type inference
: un interprete ML in F# con inferenza dei tipi Hindley-Milner
: Martin-Löf type theory, formalised in Agda
: la teoria dei tipi di Martin-Löf, formalizzata in Agda
: a compiler and interpreter for a small language, in C
: compilatore e interprete per un piccolo linguaggio, in C
: a bus-off attack on a simulated car network, and a detector for it
: un attacco bus-off alla rete simulata di un'auto, e il modo di rilevarlo
: six attacks on a simulated Modbus industrial controller
: sei attacchi a un controllore industriale Modbus simulato
: a local IoT platform in Elixir, with MQTT and SQLite
: una piattaforma IoT locale in Elixir, con MQTT e SQLite
: moves playlists between the two services; it matched 2,151 of 2,205 tracks
: sposta le playlist da un servizio all'altro; ha riconosciuto 2.151 brani su 2.205
All repositories on GitHub
Tutti i repository su GitHub
I set up screen readers and braille displays for blind students at the University of Padua, and advised its admission test committees. What I learned is public.
Ho configurato screen reader e display braille per studenti non vedenti dell'Università di Padova e ho affiancato le commissioni delle prove di ammissione. Quello che ho imparato è pubblico.
Accessible admission tests
Prove di ammissione accessibili
Guides, checklists and templates for university exam committees, in Italian.
Guide, checklist e modelli per le commissioni d'esame universitarie.
Trusted Tester study kit
Kit di studio Trusted Tester
Notes and practice tests for the US DHS accessibility testing exam.
Appunti e simulazioni, in inglese, per l'esame di accessibilità del DHS americano.
Thesis sources
Sorgenti della tesi
The full React Native and Flutter comparison.
Il confronto completo tra React Native e Flutter, in inglese.
Degrees, certificates and awards. The shiny ones are awards, and I'm studying for the last one.
Titoli, certificazioni e premi. Quelli lucidi sono premi, e per l'ultima sto studiando.
M.Sc. in Computer Science
Laurea magistrale in Informatica
B.Sc. in Computer Science
Laurea triennale in Informatica
University of Padua, 2025
Università di Padova, 2025
University of Padua, 2023
Università di Padova, 2023
Technical diploma in IT
Diploma tecnico informatico
Polo Tecnico di Adria, 2020
Polo Tecnico di Adria, 2020
39th
39°
Top 100 STEM students
Top 100 studenti STEM
University of Padua, 2024/25
Università di Padova, 2024/25
2nd
2°
2023, with
2023, con
, a comic shop
, una fumetteria
DHS Certified Trusted Tester
DHS Certified Trusted Tester
Section 508, web. US Department of Homeland Security, 2026
Section 508, web. Dipartimento della Sicurezza Interna USA, 2026
AI
IA
Claude, MCP and the Claude Code Partner Badge (Anthropic), LangChain, LangGraph, deep agents, LangSmith, agent observability and evaluation (LangChain Academy), Building with AI (Saylor University), Artificial Intelligence A-Z and GitHub Copilot (Udemy)
Claude, MCP e il Claude Code Partner Badge (Anthropic), LangChain, LangGraph, deep agents, LangSmith, osservabilità e valutazione degli agenti (LangChain Academy), Building with AI (Saylor University), Artificial Intelligence A-Z e GitHub Copilot (Udemy)
Programming
Programmazione
Reactive Architecture (Lightbend), FastAPI (Udemy), Bitcoin for Developers (Saylor University)
Reactive Architecture (Lightbend), FastAPI (Udemy), Bitcoin for Developers (Saylor University)
Data and cloud
Dati e cloud
Stream processing with Apache Flink and Flink SQL (Ververica), Java Developer Path and index design (MongoDB), Kubernetes and Cilium (Linux Foundation), Kubernetes monitoring (Datadog)
Stream processing con Apache Flink e Flink SQL (Ververica), Java Developer Path e progettazione degli indici (MongoDB), Kubernetes e Cilium (Linux Foundation), monitoraggio di Kubernetes (Datadog)
Accessibility and inclusion
Accessibilità e inclusione
Accessible public transport in Europe (AccessibleEU), equity and inclusion (University of Padua)
Trasporto pubblico accessibile in Europa (AccessibleEU), equità e inclusione (Università di Padova)
I have always loved English: Trinity in middle school, B2 First from Cambridge in 2019, IELTS in 2026. It was also the first subject I ever taught.
L'inglese mi è sempre piaciuto: Trinity alle medie, B2 First di Cambridge nel 2019, IELTS nel 2026. È stata anche la prima materia che ho insegnato.
See certificates and short courses
Vedi attestati e corsi brevi
Security and networks
Sicurezza e reti
NSE 1 and 2, next generation firewalls, cybersecurity and cloud fundamentals (Fortinet), Ethical Hacker, Introduction to Cybersecurity, Networking Basics (Cisco)
NSE 1 e 2, firewall di nuova generazione, fondamenti di cybersecurity e cloud (Fortinet), Ethical Hacker, Introduction to Cybersecurity, Networking Basics (Cisco)
Design, maths and marketing
Design, matematica e marketing
User Experience Design Fundamentals (IBM SkillsBuild), MATLAB Onramp (MathWorks, summer 2023), digital marketing and Google Ads (Google) and HubSpot Academy, all in summer 2020
User Experience Design Fundamentals (IBM SkillsBuild), MATLAB Onramp (MathWorks, estate 2023), marketing digitale e Google Ads (Google) e HubSpot Academy, tutti nell'estate 2020
Next exam.
Prossimo esame.
Studying for it
Sto studiando
Claude Certified Developer, Professional
Claude Certified Developer, Professional
Anthropic.
Anthropic.
See the badge
Vedi il badge
See the badge: Claude Certified Developer, Professional
Vedi il badge: Claude Certified Developer, Professional
See my badges on Credly
Vedi i miei badge su Credly
Studying for Claude Architect
Sto studiando per Claude Architect
Employee management
Gestione del personale
I handle all of it on my own, from back end to front end, tickets included.
Seguo tutto da solo, dal back end al front end, ticket compresi.
Insurance portal
Portale assicurativo
I look after it by myself. That included moving it from Docker Swarm to Kubernetes, with its proxies and DNS.
Lo curo da solo. Ho anche portato tutto da Docker Swarm a Kubernetes, proxy e DNS compresi.
Call-centre commissions
Provvigioni dei call center
I build new features, write the documentation and handle maintenance, through its whole life cycle.
Sviluppo nuove funzionalità, scrivo la documentazione e seguo la manutenzione, in tutto il ciclo di vita.
AccessibleHub is my master's thesis, and it took months. The others are university work and weekend experiments, often built with AI models. I like trying things early: blockchain for my bachelor's thesis, AI models since they first came out. That is the fun of computer science.
AccessibleHub è la mia tesi magistrale e ha richiesto mesi. Gli altri sono lavori universitari ed esperimenti del fine settimana, spesso fatti con modelli di IA. Mi piace provare presto le cose nuove: la blockchain per la tesi triennale, i modelli di IA da quando sono usciti. È il bello dell'informatica.
I'm Gabriel, an IT consultant at Technology Reply in Padua. I have worked with a bit of everything, and I go deepest in Java, Spring Boot and AI. I lead three Generali systems, from the code to the infrastructure. Before that I taught networking and the theory of computation.
Sono Gabriel, consulente IT in Technology Reply a Padova. Ho lavorato un po' con tutto, e vado più a fondo in Java, Spring Boot e IA. Seguo tre sistemi Generali, dal codice all'infrastruttura. Prima ho insegnato reti e teoria della computazione.
Java 8 to 21, Spring Boot 2 to 4. I lead three systems for Generali.
Da Java 8 a 21, da Spring Boot 2 a 4. Sono referente di tre sistemi per Generali.
Java and Spring Boot, old and new
Java e Spring Boot, vecchi e nuovi
Documentation and AI
Documentazione e IA
My own initiative: the full documentation for these systems, and AI agents that help maintain them. I also build generative AI prototypes for claims assessment and Jira.
Una mia iniziativa: tutta la documentazione di questi sistemi e agenti IA che aiutano a mantenerli. Creo anche prototipi di IA generativa per le perizie assicurative e per Jira.
Safe and on call
Sicurezza e reperibilità
Early on AI
IA, da subito
I have used ChatGPT since it launched and Claude since version 3, in 2024. Now I am certified on it.
Uso ChatGPT da quando è uscito e Claude dalla versione 3, nel 2024. Ora sono anche certificato.
Words
Parole
In 2015 I wondered on my blog what I would create "when I'm a programmer". Then came years of poems, each paired with music.
Nel 2015 mi chiedevo sul mio blog cosa avrei creato "quando sarò programmatore". Poi sono arrivati anni di poesie, ognuna abbinata a una musica.
Application lead of three Generali systems, for their whole life cycle.
Referente applicativo di tre sistemi Generali, in tutto il loro ciclo di vita.
I started on Spring Boot 2 and now work up to Spring Boot 4, the latest. I have also migrated code from Java 8 to 17 and 21.
Sono partito da Spring Boot 2 e oggi lavoro fino a Spring Boot 4, il più recente. Ho anche migrato codice da Java 8 a 17 e 21.
CVE fixes, OAuth and DORA, the EU rules on digital resilience in finance. Incidents and on-call support, at second and third level.
Correzione di CVE, OAuth e DORA, le regole europee sulla resilienza digitale nella finanza. Incident e reperibilità, di secondo e terzo livello.
New technologies
Nuove tecnologie
I assess them and study how to move from one to another, including from one CMS to another. I learn what is missing on my own, with AI and the documentation.
Le valuto e studio come passare da una all'altra, anche da un CMS a un altro. Quello che non so lo imparo da solo, con l'IA e la documentazione.
Pipelines and containers
Pipeline e container
Jenkins pipelines in Groovy, Docker, proxies and networks.
Pipeline Jenkins in Groovy, Docker, proxy e reti.
Languages I speak
Lingue che parlo
Italian
Italiano
Native
Madrelingua
English
Inglese
French
Francese
Spanish
Spagnolo
German
Tedesco
Basic
Base
More on LinkedIn
Altro su LinkedIn
Watch and listen
Guarda e ascolta
Radio, television, two thesis defences and a few tutorials.
Radio, televisione, due discussioni di tesi e qualche tutorial.
Storytime, a radio interview
Storytime, un'intervista in radio
On computer science education, peer tutoring and students with learning disorders.
Sulla didattica dell'informatica, il tutorato tra pari e gli studenti con DSA.
Italian, 10 minutes, 2024
In italiano, 10 minuti, 2024
Radio interview
Intervista in radio
Scegli con Noi, on the TV news
Scegli con Noi, al telegiornale
A regional news report from the university orientation event, where I talked to incoming students about choosing a degree.
Un servizio del TG regionale sull'evento di orientamento dell'università, dove ho parlato ai futuri studenti della scelta del corso.
Italian, 55 seconds, 2024
In italiano, 55 secondi, 2024
On the news
Al telegiornale
My master&#x27;s thesis defence
La discussione della mia tesi magistrale
AccessibleHub: teaching mobile accessibility by example.
AccessibleHub: insegnare l'accessibilità mobile con esempi.
English, 26 minutes
In inglese, 26 minuti
Master's defence
Tesi magistrale
My bachelor&#x27;s thesis defence
La discussione della mia tesi triennale
VerifiedMovies: showing you are old enough for a film, without showing who you are.
VerifiedMovies: dimostrare di avere l'età per un film, senza dire chi sei.
Italian, 20 minutes
In italiano, 20 minuti
Bachelor's defence
Tesi triennale
How to add kits to Qt on Windows
Come aggiungere i kit a Qt su Windows
I found no useful guide, so I made one. It is my most watched video, with over 17,000 views.
Non trovavo una guida utile, così l'ho fatta io. È il mio video più visto, con oltre 17.000 visualizzazioni.
English, 5 minutes
In inglese, 5 minuti
Kits for Qt
Kit per Qt
Building a React Native APK on your own machine
Creare un APK React Native sul proprio computer
With Expo EAS, but without relying on its build service. Over 7,000 views.
Con Expo EAS, ma senza dipendere dal suo servizio di build. Oltre 7.000 visualizzazioni.
English, 17 minutes
In inglese, 17 minuti
Class and use case diagrams in StarUML
Diagrammi delle classi e dei casi d'uso in StarUML
From the first steps in the program to finished diagrams.
Dai primi passi nel programma ai diagrammi finiti.
Italian, 45 minutes
In italiano, 45 minuti
CPLEX and Docplex on Windows
CPLEX e Docplex su Windows
How to make them work, and get past the usual installation problems.
Come farli funzionare e superare i soliti problemi di installazione.
English, 15 minutes
In inglese, 15 minuti
Canonical cover in databases
La copertura canonica nei database
Third normal form, BCNF and the minimal cover, with an example.
Terza forma normale, BCNF e copertura minimale, con un esempio.
Italian, 13 minutes
In italiano, 13 minuti
Canonical cover
Copertura canonica
The computer science master&#x27;s in Padua
La magistrale in Informatica a Padova
The courses, how to get in and what to expect.
I corsi, come entrare e cosa aspettarsi.
English, 32 minutes
In inglese, 32 minuti
Master's guide
Guida magistrale
The computer science bachelor&#x27;s in Padua
La triennale in Informatica a Padova
What to know before you start.
Cosa sapere prima di iniziare.
Italian, 49 minutes
In italiano, 49 minuti
Bachelor's guide
Guida triennale
My YouTube channel
Il mio canale YouTube
The YouTube videos have automatic captions. The radio interview and the news report don't have any yet.
I video su YouTube hanno i sottotitoli automatici. L'intervista e il servizio del TG non li hanno ancora.
Notes
Appunti
Teaching
Lezioni
649 lessons, 44 tutorials, ten years
649 lezioni, 44 tutorati, dieci anni
Every dot is a lesson I gave. See the blackboard, and the questions that always come back.
Ogni punto è una lezione che ho fatto. Guarda la lavagna e le domande che tornano sempre.
On this page
In questa pagina
All my teaching
Tutte le mie lezioni
7,310 pages, 90 PDFs, two degrees
7.310 pagine, 90 PDF, due lauree
All my university notes, free for students. Browse by year and course.
Tutti i miei appunti universitari, gratis per gli studenti. Per anno e per corso.
Fun facts
Curiosità
Here for fun?
Vuoi divertirti?
Mix a spritz
Prepara uno spritz
Switch on a game
Accendi un gioco
Put a record on
Metti un disco
Shuffle my playlist
Mescola la mia playlist
Games
Giochi
Mostly retro, on emulators. Also a Switch Lite and, somehow, a Switch 2.
Soprattutto retro, su emulatore. Più una Switch Lite e, chissà come, una Switch 2.
All-time favourites
I preferiti di sempre
. The rest are on the shelf.
. Gli altri sono sullo scaffale.
Switch one on
Accendine uno
Exams
Esami
12 of my master's 13 exams in the first year, none failed. That's how I came 39th in the Top 100 STEM students.
12 dei 13 esami della magistrale nel primo anno, nessuna bocciatura. Così sono arrivato 39° tra i Top 100 studenti STEM.
Read my poems
Leggi le mie poesie
Poems
Poesie, in italiano
Nine years of Shotokan, a brown belt and a few competition wins.
Nove anni di Shotokan, cintura marrone e qualche gara vinta.
I write and translate articles, from small Italian towns to
Scrivo e traduco voci, dai piccoli paesi italiani al
Rice's theorem
teorema di Rice
Music
Musica
Break a board
Rompi una tavoletta
Where else I write
Dove altro scrivo
Michael Jackson, Sade, James Brown, Zucchero, MF DOOM, Fleetwood Mac, Radiohead and Luigi Tenco, to name a few.
Michael Jackson, Sade, James Brown, Zucchero, MF DOOM, Fleetwood Mac, Radiohead e Luigi Tenco, per dirne alcuni.
Home
Casa
Bologna, then Serravalle, by the Po near Ferrara, then Padua. SPAL supporter and
Bologna, poi Serravalle, sul Po vicino a Ferrara, poi Padova. Tifoso della SPAL e
: mixed seafood, hybrid engine.
.
Mix the three cities
Mescola le tre città
Let's talk
Parliamone
About a job, a project, accessibility or a note that doesn't add up. I read everything.
Di un lavoro, un progetto, accessibilità o un appunto che non torna. Leggo tutto.
Profiles and CV
Profili e CV
Find me
Dove trovarmi
Pages
Pagine
Look around
Il resto, in inglese
Records
Dischi
Gabriel Rovesti. Drawn above: Padua, the Po, Ferrara and Bologna.
Gabriel Rovesti. Nel disegno: Padova, il Po, Ferrara e Bologna.
"""

# Changes to links and labels rather than to text: exact, and each must be found once.
SWAP = [
    ('<html lang="en">', '<html lang="it">'),
    ('rel="canonical" href="https://gabrielrovesti.github.io/"', 'rel="canonical" href="https://gabrielrovesti.github.io/it.html"'),
    ('property="og:url" content="https://gabrielrovesti.github.io/"', 'property="og:url" content="https://gabrielrovesti.github.io/it.html"'),
    ('<a class="name" href="./index.html">', '<a class="name" href="./it.html">'),
    ('aria-label="EN, English" aria-current="true"', 'aria-label="EN, English"'),
    ('aria-label="IT, Italiano"', 'aria-label="IT, Italiano" aria-current="true"'),
    ('_English.pdf">CV (PDF)</a> <a href="./docs/CV Gabriel Rovesti.pdf" hreflang="it">CV in Italian', '.pdf">CV (PDF)</a> <a href="./docs/CV Gabriel Rovesti_English.pdf" hreflang="en">CV in inglese'),
    ('_English.pdf">CV in English', '_English.pdf" hreflang="en">CV in inglese'),
    ('<li><a href="./index.html">Home</a></li>', ''),
    ('<li><a href="./index.html" aria-current="page">Home<', '<li><a href="./it.html" aria-current="page">Inizio<'),
    ('<i>Hello!</i>', '<i lang="en">Hello!</i>'),
    ('en.wikipedia.org/wiki/Rice%27s_theorem', 'it.wikipedia.org/wiki/Teorema_di_Rice'),
]


def pairs():
    code = re.search(r'\n(\{x.*?exit)\n=\n(\{x.*?uscita)\n', TEXT, re.S)
    lines = TEXT.replace(code[0], '\n').strip().split('\n')
    assert len(lines) % 2 == 0, 'A line in TEXT has no translation'
    return [(code[1], code[2]), *zip(lines[::2], lines[1::2])]


class Texts(HTMLParser):
    """Collects everything a visitor can read or hear."""

    def __init__(self, page):
        super().__init__()
        self.found, self.skip = set(), None
        self.feed(page)

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'pre'):
            self.skip = tag
        for name, value in attrs:
            if name in ('alt', 'aria-label') or name.startswith('data-') or (name == 'content' and ' ' in value):
                self.found.add(value)

    def handle_endtag(self, tag):
        if tag == self.skip:
            self.skip = None

    def handle_data(self, data):
        if not self.skip and re.search(r'\w', data):
            self.found.add(data.strip())


english = open('index.html', encoding='utf-8').read()
page = english
problems = []
for old, new in SWAP:
    if page.count(old) != 1:
        problems.append(f'Link or label found {page.count(old)} times: {old}')
    page = page.replace(old, new)
done = []
for old, new in sorted(pairs(), key=lambda p: -len(p[0])):
    # Whole texts only: between tags or quotes, so short words can't change longer ones.
    page, count = re.subn(rf'(?<=[>"])(\s*(?:©.*?</span> )?){re.escape(old)}(?=\s*[<"])', lambda m: f'{m[1]}\0{len(done)}\0', page)
    done.append(new)
    if not count:
        problems.append(f'No longer in index.html: {old}')
page = re.sub(r'\0(\d+)\0', lambda m: done[int(m[1])], page)
page = page.replace('</i> ,', '</i>,')
same = set(SAME.replace('\n', '|').split('|')) | {new for _, new in pairs()}
problems += [f'Not translated: {t}' for t in sorted((Texts(english).found & Texts(page).found) - same)]
if problems:
    sys.exit('\n'.join(problems))
open('it.html', 'w', encoding='utf-8', newline='\n').write(page)
print('it.html is up to date')
