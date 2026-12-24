---
title: "Analisi 1 - Teoria"
lang: it
pages: 41
---

# Analisi 1 - Teoria

## Appunti di Analisi Matematica

Gabriel Rovesti 21 aprile 2025

### Capitolo 1

## Elementi introduttivi

### 1.1 Numeri razionali

**Definizione 1.1.** *I numeri razionali formano l’insieme* Q *definito come:*

![Formula, read automatically: Q = �m n : m, n ∈Z, n̸ = 0�](images/ae7d9e1eab96.webp)

(1.1)

**Proprietà 1.2** (Proprietà di densità dei razionali)**.** *Dati due numeri razionali* a, b ∈Q *con* a \< b*,* *esiste sempre un numero razionale* c ∈Q *tale che* a \< c \< b*.*

*Dimostrazione.* Dato a, b ∈Q con a \< b, possiamo considerare c = a+b 2 . Poiché Q è chiuso rispetto alle operazioni di somma e divisione per un numero intero non nullo, abbiamo che c ∈Q. Inoltre, è immediato verificare che a \< c \< b, infatti:

![Formula, read automatically: a \< c ⇐⇒a \< a + b ⇐⇒2a \< a + b ⇐⇒a \< b](images/b018907f357f.webp)

(1.2) 2

![Formula, read automatically: c \< b ⇐⇒a + b \< b ⇐⇒a + b \< 2b ⇐⇒a \< b](images/8e7919ccc626.webp)

(1.3) 2

Entrambe le disuguaglianze sono vere per ipotesi, quindi a \< c \< b.

√2)**.** *Non esiste alcun numero razionale* r ∈Q *tale che* r2 = 2*.*

**Teorema 1.3** (Irrazionalità di

*Dimostrazione.* Procediamo per assurdo. Supponiamo che esista r ∈Q tale che r2 = 2. Allora esitono p, q ∈Z con q̸ = 0 e MCD(p, q) = 1 (ovvero p e q sono coprimi) tali che r = p q.

Sostituendo otteniamo:

![Formula, read automatically: �p �2 = 2 ⇐⇒p2 q](images/fadf548d9331.webp)

q2 = 2 ⇐⇒p2 = 2q2 (1.4)

Da p2 = 2q2 deduciamo che p2 è pari, e quindi anche p è pari (poiché il quadrato di un numero dispari è sempre dispari). Quindi esiste k ∈Z tale che p = 2k.

Sostituendo:

(2k)2 = 2q2 ⇐⇒4k2 = 2q2 ⇐⇒2k2 = q2 (1.5)

Quindi q2 è pari, e di conseguenza anche q è pari. Ma questo contraddice l’ipotesi che p e q siano coprimi (poiché avrebbero 2 come divisore comune).

Questa contraddizione dimostra che non può esistere un numero razionale il cui quadrato è 2.

### 1.2 Numeri reali

**Definizione 1.4.** *I numeri reali formano l’insieme* R*, che può essere definito come il completa-* *mento metrico di* Q *rispetto alla distanza euclidea.*

**Teorema 1.5** (Teorema di completezza)**.** *Ogni sottoinsieme non vuoto di* R *superiormente* *limitato ammette un estremo superiore in* R*.*

**Definizione 1.6.** *Un intervallo in* R *è un sottoinsieme di* R *della forma:*

- *Intervallo chiuso:* \[a, b\] = {x ∈R : a ≤x ≤b}
- *Intervallo aperto:* (a, b) = {x ∈R : a \< x \< b}
- *Intervallo semiaperto a destra:* \[a, b) = {x ∈R : a ≤x \< b}
- *Intervallo semiaperto a sinistra:* (a, b\] = {x ∈R : a \< x ≤b}

**Definizione 1.7.** *La retta reale estesa si ottiene aggiungendo a* R *i simboli* −∞*e* +∞*, e viene* *indicata con* R ∪{−∞, +∞} *o* R*.*

**Definizione 1.8.** *Il modulo o valore assoluto di un numero reale* x ∈R *è definito come:*

![Formula, read automatically: \|x\| = �x, se x ≥0 −x, se x \< 0](images/cb7d48de3445.webp)

(1.6)

**Proprietà 1.9** (Disuguaglianza triangolare)**.** *Per ogni* x, y ∈R *vale:*

![Formula, read automatically: \|x + y\| ≤\|x\| + \|y\|](images/4fe299365542.webp)

(1.7)

*Dimostrazione.* Abbiamo:

![Formula, read automatically: −(\|x\| + \|y\|) ≤x + y ≤\|x\| + \|y\|](images/f2bf7534c7fb.webp)

(1.8)

Da cui segue immediatamente che \|x + y\| ≤\|x\| + \|y\|.

**Definizione 1.10.** *Un insieme* A ⊆R *si dice:*

- *Limitato superiormente se esiste* M ∈R *tale che* x ≤M *per ogni* x ∈A*. In tal caso* M *si* *dice maggiorante di* A*.*
- *Limitato inferiormente se esiste* m ∈R *tale che* m ≤x *per ogni* x ∈A*. In tal caso* m *si* *dice minorante di* A*.*
- *Limitato se è sia limitato superiormente che inferiormente.*

**Definizione 1.11.** *Dato un insieme* A ⊆R*:*

- *Si dice massimo di* A*, e si indica con* max A*, un elemento* M ∈A *tale che* x ≤M *per ogni*

![Formula, read automatically: x ∈A.](images/2732f53a5e0b.webp)

- *Si dice minimo di* A*, e si indica con* min A*, un elemento* m ∈A *tale che* m ≤x *per ogni*

![Formula, read automatically: x ∈A.](images/2732f53a5e0b.webp)

**Definizione 1.12.** *Dato un insieme* A ⊆R*:*

- *Si dice estremo superiore di* A*, e si indica con* sup A*, il più piccolo dei maggioranti di* A*.*
- *Si dice estremo inferiore di* A*, e si indica con* inf A*, il più grande dei minoranti di* A*.*

*1.3. NUMERI COMPLESSI*

**Teorema 1.13** (Caratterizzazione dell’estremo superiore)**.** *Sia* A ⊆R *un insieme non vuoto* *limitato superiormente. Un numero* α ∈R *è l’estremo superiore di* A *se e solo se:*

*1.* x ≤α *per ogni* x ∈A *(cioè* α *è un maggiorante di* A*)*

*2. Per ogni* ε \> 0 *esiste* x ∈A *tale che* x \> α −ε *(cioè* α *è il più piccolo maggiorante)*

**Proprietà 1.14** (Proprietà di Archimede)**.** *Per ogni numero reale* x ∈R*, esiste un numero* *naturale* n ∈N *tale che* n \> x*.*

**Teorema 1.15** (Densità di Q in R)**.** *Per ogni* x, y ∈R *con* x \< y*, esiste un numero razionale*

![Formula, read automatically: q ∈Q tale che x \< q \< y.](images/7ea5b5c811a1.webp)

### 1.3 Numeri complessi

**Definizione 1.16.** *L’unità immaginaria, indicata con* i*, è definita come la radice quadrata di* −1*, cioè un numero tale che* i2 = −1*.*

**Definizione 1.17.** *Un numero complesso è un’espressione della forma* z = a + bi *dove* a, b ∈R*.* *L’insieme dei numeri complessi è indicato con* C*.*

**Definizione 1.18.** *Dato un numero complesso* z = a + bi*:*

- a *è detto parte reale di* z *e si denota con* ℜ(z)
- b *è detta parte immaginaria di* z *e si denota con* ℑ(z) √
- *Il modulo di* z *è definito come* \|z\| = a2 + b2
- *Il coniugato di* z *è definito come* z = a −bi

**Definizione 1.19.** *Dati due numeri complessi* z1 = a1 + b1i *e* z2 = a2 + b2i*, si definiscono:*

- *Somma:* z1 + z2 = (a1 + a2) + (b1 + b2)i
- *Sottrazione:* z1 −z2 = (a1 −a2) + (b1 −b2)i
- *Moltiplicazione:* z1 · z2 = (a1a2 −b1b2) + (a1b2 + a2b1)i
- *Divisione:* z1 \|z2\|2 = a1a2+b1b2 2+b2 z2 = z1·z2 a2 2 + a2b1−a1b2 2+b2 a2 2 i *(per* z2̸ = 0*)*

**Definizione 1.20** (Forma trigonometrica)**.** *Ogni numero complesso* z = a + bi̸ = 0 *può essere* *scritto nella forma trigonometrica:*

z = \|z\|(cos θ + i sin θ) (1.9) *dove* θ *è l’argomento di* z*, ovvero l’angolo che il vettore* (a, b) *forma con l’asse reale positivo.*

**Teorema 1.21** (Moltiplicazione in forma trigonometrica)**.** *Dati due numeri complessi* z1 = \|z1\|(cos θ1 + i sin θ1) *e* z2 = \|z2\|(cos θ2 + i sin θ2)*, il loro prodotto è:*

z1 · z2 = \|z1\|\|z2\|\[cos(θ1 + θ2) + i sin(θ1 + θ2)\] (1.10)

*Dimostrazione.*

(1.11) z1 · z2 = \|z1\|(cos θ1 + i sin θ1) · \|z2\|(cos θ2 + i sin θ2) = \|z1\|\|z2\|\[(cos θ1 cos θ2 −sin θ1 sin θ2) + i(cos θ1 sin θ2 + sin θ1 cos θ2)\] (1.12) = \|z1\|\|z2\|\[cos(θ1 + θ2) + i sin(θ1 + θ2)\] (1.13) dove abbiamo usato le formule di addizione del seno e del coseno.

**Teorema 1.22** (Divisione in forma trigonometrica)**.** *Dati due numeri complessi* z1 = \|z1\|(cos θ1+ i sin θ1) *e* z2 = \|z2\|(cos θ2 + i sin θ2) *con* z2̸ = 0*, il loro quoziente è:*

![Formula, read automatically: z1 = \|z1\|](images/88e85cb70b78.webp)

z2 \|z2\|\[cos(θ1 −θ2) + i sin(θ1 −θ2)\] (1.14)

**Teorema 1.23** (Formula di De Moivre)**.** *Per ogni* θ ∈R *e* n ∈Z*:*

(cos θ + i sin θ)n = cos(nθ) + i sin(nθ) (1.15)

*Dimostrazione.* La dimostrazione procede per induzione su n.

Base: Per n = 1 l’uguaglianza è banalmente verificata.

Passo induttivo: Supponiamo che la formula sia vera per un certo n ≥1, cioè:

(cos θ + i sin θ)n = cos(nθ) + i sin(nθ) (1.16)

Dobbiamo dimostrare che vale anche per n + 1:

(cos θ + i sin θ)n+1 = (cos θ + i sin θ)n · (cos θ + i sin θ) (1.17) = \[cos(nθ) + i sin(nθ)\] · (cos θ + i sin θ) (1.18) = cos(nθ) cos θ −sin(nθ) sin θ + i\[sin(nθ) cos θ + cos(nθ) sin θ\] (1.19) = cos(nθ + θ) + i sin(nθ + θ) (1.20) = cos((n + 1)θ) + i sin((n + 1)θ) (1.21)

Quindi la formula è valida per ogni n ∈N. Per n = 0 si verifica facilmente che entrambi i membri sono uguali a 1. Per n \< 0, si utilizza la relazione:

(cos θ + i sin θ)−n = 1 1 (cos θ + i sin θ)n = cos(nθ) + i sin(nθ) = cos(−nθ) + i sin(−nθ) (1.22) completando così la dimostrazione.

**Definizione 1.24** (Esponenziale complesso)**.** *Per ogni* z = a + bi ∈C*, l’esponenziale complesso* *è definito come:*

ez = ea(cos b + i sin b) (1.23)

**Teorema 1.25** (Calcolo delle radici n-esime)**.** *Le radici n-esime di un numero complesso* z = \|z\|(cos θ + i sin θ) *sono date da:*

![Formula, read automatically: zk = n �\|z\| cos � �θ + 2πk � �θ + 2πk �� n](images/0fcf7cd96845.webp)

+ i sin

![Formula, read automatically: n , k = 0, 1, . . . , n −1 (1.24)](images/7ee9e4019e18.webp)

### 1.4 Principio di induzione

**Teorema 1.26** (Principio di induzione matematica - Prima forma)**.** *Sia* P(n) *una proprietà* *relativa ai numeri naturali. Se:*

*1.* P(1) *è vera (base dell’induzione)*

*2. Per ogni* k ∈N*, se* P(k) *è vera allora anche* P(k + 1) *è vera (passo induttivo)*

*Allora* P(n) *è vera per ogni* n ∈N*.*

**Teorema 1.27** (Principio di induzione matematica - Seconda forma)**.** *Sia* P(n) *una proprietà* *relativa ai numeri naturali. Se:*

*1.* P(1) *è vera (base dell’induzione)* *1.4. PRINCIPIO DI INDUZIONE*

*2. Per ogni* k ∈N*, se* P(j) *è vera per ogni* j ≤k*, allora anche* P(k+1) *è vera (passo induttivo)*

*Allora* P(n) *è vera per ogni* n ∈N*.*

**Teorema 1.28** (Formula della somma dei primi n numeri interi positivi)**.** *Per ogni* n ∈N*:*

n � i = n(n + 1) (1.25) 2 i=1

*Dimostrazione.* Dimostriamo la formula per induzione su n.

Base: Per n = 1 abbiamo:

1 � i = 1 = 1 · (1 + 1) = 2 2 2 = 1 (1.26) i=1

Quindi la formula è vera per n = 1.

Passo induttivo: Supponiamo che la formula sia vera per un certo k ∈N, cioè:

k � i = k(k + 1) (1.27) 2 i=1

Dobbiamo dimostrare che è vera anche per n = k + 1:

k+1 k � i = � i + (k + 1) (1.28) i=1 i=1 = k(k + 1) + (k + 1) (1.29) 2

![Formula, read automatically: �k �](images/174a1285ca90.webp)

= (k + 1) 2 + 1 (1.30) = (k + 1)k + 2 (1.31) 2 = (k + 1)(k + 2) (1.32) 2 = (k + 1)((k + 1) + 1) (1.33) 2

Quindi la formula è valida per ogni n ∈N.

**Definizione 1.29.** *Il fattoriale di un numero naturale* n*, indicato con* n!*, è definito ricorsiva-* *mente come:*

![Formula, read automatically: �1,](images/35ca87c463ef.webp)

*se* n = 0 n! = (1.34) n · (n −1)!, *se* n ≥1

**Definizione 1.30.** *I coefficienti binomiali sono definiti come:*

![Formula, read automatically: �n� n! k = k!(n −k)!, 0 ≤k ≤n](images/a1b10ed8c1b2.webp)

(1.35)

**Teorema 1.31** (Formula del binomio di Newton)**.** *Per ogni* a, b ∈R *e* n ∈N*:*

![Formula, read automatically: (a + b)n = � an−kbk n �n�](images/afcd422258b3.webp)

k k=0

*Dimostrazione.* Dimostriamo la formula per induzione su n.

Base: Per n = 1 abbiamo:

(a + b)1 = a + b = �1�a1b0 + �1�a0b1 = a + b (1.37)

Quindi la formula è vera per n = 1.

Passo induttivo: Supponiamo che la formula sia vera per un certo n ∈N:

![Formula, read automatically: (a + b)n = � an−kbk n �n�](images/afcd422258b3.webp)

(1.38) k k=0

Dimostriamo che è vera per n + 1:

(a + b)n+1 = (a + b) · (a + b)n (1.39)

![Formula, read automatically: = (a + b) · � an−kbk n �n�](images/6ea54c623e73.webp)

(1.40) k k=0

![Formula, read automatically: = a · � n �n�an−kbk + b · n](images/14e591fbae52.webp)

![Formula, read automatically: k � �n�an−kbk](images/7eb9949a71b3.webp)

(1.41) k k=0 k=0

![Formula, read automatically: n �n�an+1−kbk + n](images/48a82fc139d8.webp)

![Formula, read automatically: k � �n�an−kbk+1](images/4cc2c4d7f0b2.webp)

= � (1.42) k k=0 k=0

![Formula, read automatically: n �n�an+1−kbk + n+1](images/d8bc8e921ac6.webp)

![Formula, read automatically: k � � n �an+1−kbk](images/24c58e8188de.webp)

= � (1.43)

![Formula, read automatically: k −1](images/8cd70532369a.webp)

k=0 k=1

![Formula, read automatically: �n�an+1b0 + n](images/84d63780ea2f.webp)

![Formula, read automatically: � �n�an+1−kbk + n](images/a305bfbf9e41.webp)

![Formula, read automatically: k � � n �an+1−kbk + �n�a0bn+1 (1.44)](images/819e664e2cf9.webp)

= 0

![Formula, read automatically: k −1 n](images/3586fb4ae705.webp)

k=1 k=1

![Formula, read automatically: n ��n� � n �� an+1−kbk + bn+1](images/b45b5deb0ed4.webp)

= an+1 + � + (1.45)

![Formula, read automatically: k k −1](images/3840ff6b0413.webp)

k=1

![Formula, read automatically: n �n + 1�an+1−kbk + bn+1](images/74668a4ef99a.webp)

= an+1 + � (1.46) k k=1 �n + 1�an+1b0 + n

![Formula, read automatically: � �n + 1�an+1−kbk + �n + 1�a0bn+1](images/9afcf80a45b2.webp)

(1.47) = 0 k n + 1 k=1 n+1 �n + 1�

![Formula, read automatically: = � an+1−kbk](images/a2ef06bd4fc6.webp)

(1.48) k k=0

Nell’ultima parte abbiamo usato la relazione �n� k−1 k k + �n � = �n+1�, che è la ben nota relazione ricorsiva per i coefficienti binomiali.

Quindi la formula è valida per ogni n ∈N.

### Capitolo 2

## Funzioni

### 2.1 Definizioni fondamentali

**Definizione 2.1.** *Una funzione* f *da un insieme* A *a un insieme* B*, indicata con* f : A →B*,* *è una relazione che associa a ogni elemento* x ∈A *uno e un solo elemento* y ∈B*, indicato con* f(x)*.*

**Definizione 2.2.** *Il grafico di una funzione* f : A →B *è l’insieme di tutte le coppie ordinate* (x, f(x)) *dove* x ∈A*:*

*Graf*(f) = {(x, f(x)) : x ∈A} (2.1)

**Definizione 2.3.** *Data una funzione* f : A →B *e un sottoinsieme* E ⊆A*, l’immagine di* E *mediante* f *è:*

![Formula, read automatically: f(E) = {f(x) : x ∈E}](images/2292bdcc3bb6.webp)

(2.2)

*Analogamente, dato un sottoinsieme* F ⊆B*, la controimmagine di* F *mediante* f *è:*

![Formula, read automatically: f−1(F) = {x ∈A : f(x) ∈F}](images/e1de26f9382d.webp)

(2.3)

### 2.2 Composizione e invertibilità

**Definizione 2.4.** *Date due funzioni* f : A →B *e* g : B →C*, la composizione di* g *con* f *è la* *funzione* g ◦f : A →C *definita da:*

(g ◦f)(x) = g(f(x)) *per ogni* x ∈A (2.4)

**Definizione 2.5.** *Una funzione* f : A →B *si dice iniettiva se per ogni* x1, x2 ∈A *con* x1̸ = x2 *si ha* f(x1)̸ = f(x2)*.*

**Definizione 2.6.** *Una funzione* f : A →B *si dice suriettiva se per ogni* y ∈B *esiste almeno un* x ∈A *tale che* f(x) = y*.*

**Definizione 2.7.** *Una funzione* f : A →B *si dice biiettiva se è sia iniettiva che suriettiva.*

**Definizione 2.8.** *Se* f : A →B *è biiettiva, allora esiste ed è unica la funzione inversa* f−1 : B →A *definita da:*

f−1(y) = x ⇐⇒f(x) = y

*CAPITOLO 2. FUNZIONI*

### 2.3 Proprietà delle funzioni

**Definizione 2.9.** *Data una funzione* f : A →R *con* A ⊆R*, si dice:*

- *Funzione pari se per ogni* x ∈A *si ha* −x ∈A *e* f(−x) = f(x)
- *Funzione dispari se per ogni* x ∈A *si ha* −x ∈A *e* f(−x) = −f(x)

**Definizione 2.10.** *Una funzione* f : A →R *con* A ⊆R *si dice:*

- *Crescente se per ogni* x1, x2 ∈A *con* x1 \< x2 *si ha* f(x1) \< f(x2)
- *Decrescente se per ogni* x1, x2 ∈A *con* x1 \< x2 *si ha* f(x1) \> f(x2)
- *Monotona se è crescente o decrescente*

**Definizione 2.11.** *Una funzione* f : A →R *con* A ⊆R *si dice periodica se esiste un numero* T \> 0 *tale che per ogni* x ∈A *si ha* x + T ∈A *e* f(x + T) = f(x)*. Il più piccolo valore positivo* *di* T *per cui vale questa proprietà è detto periodo di* f*.*

### 2.4 Funzioni elementari

**Definizione 2.12** (Funzioni trigonometriche)**.** *Le principali funzioni trigonometriche sono:*

sin : R →\[−1, 1\], sin(x) = sin(x) (2.6) cos : R →\[−1, 1\], cos(x) = cos(x) (2.7) tan : R \\ {(2k + 1)π/2 : k ∈Z} →R, tan(x) = sin(x) (2.8) cos(x) cot : R \\ {kπ : k ∈Z} →R, cot(x) = cos(x) (2.9) sin(x)

**Definizione 2.13** (Funzioni trigonometriche inverse)**.** *Le principali funzioni trigonometriche* *inverse sono:*

arcsin : \[−1, 1\] → �−π 2 , π � , arcsin(y) = x ⇐⇒sin(x) = y (2.10) 2 arccos : \[−1, 1\] →\[0, π\], arccos(y) = x ⇐⇒cos(x) = y (2.11) arctan : R → �−π 2 , π � , arctan(y) = x ⇐⇒tan(x) = y (2.12) 2 *arccot* : R →(0, π), *arccot*(y) = x ⇐⇒cot(x) = y (2.13)

**Definizione 2.14** (Funzioni iperboliche)**.** *Le principali funzioni iperboliche sono:*

sinh : R →R, sinh(x) = ex −e−x (2.14) 2 cosh : R →\[1, +∞), cosh(x) = ex + e−x (2.15) 2 cosh(x) = ex −e−x tanh : R →(−1, 1), tanh(x) = sinh(x) (2.16)

![Formula, read automatically: ex + e−x](images/107777b454fc.webp)

**Definizione 2.15** (Funzioni iperboliche inverse)**.** *Le principali funzioni iperboliche inverse sono:*

*arcsinh* : R →R, *arcsinh*(y) = ln(y + �y2 + 1) (2.17) *arccosh* : \[1, +∞) →\[0, +∞), *arccosh*(y) = ln(y + �y2 −1) (2.18) *arctanh* : (−1, 1) →R, *arctanh*(y) = 1 �1 + y � 2 ln 1 −y

### Capitolo 3

## Limiti di funzioni di una variabile reale

### 3.1 Topologia della retta reale

**Definizione 3.1.** *Dato* x0 ∈R *e* r \> 0*, l’intorno sferico (o semplicemente intorno) di centro* x0 *e raggio* r *è l’insieme:*

![Formula, read automatically: Ir(x0) = {x ∈R : \|x −x0\| \< r} = (x0 −r, x0 + r)](images/09c216fce4a6.webp)

(3.1)

**Proprietà 3.2.** *L’intersezione di due intorni di uno stesso punto è ancora un intorno di quel* *punto.*

**Proprietà 3.3** (Proprietà di separazione)**.** *Dati due punti distinti* x1, x2 ∈R*, esistono due* *intorni* I1 *di* x1 *e* I2 *di* x2 *tali che* I1 ∩I2 = ∅*.*

**Definizione 3.4.** *Sia* A ⊆R *e sia* x0 ∈R*. Si dice che* x0 *è:*

- *Punto di accumulazione per* A *se per ogni* r \> 0 *l’insieme* (x0 −r, x0 + r) ∩(A \\ {x0}) *è* *non vuoto.*
- *Punto isolato di* A *se* x0 ∈A *e esiste* r \> 0 *tale che* (x0 −r, x0 + r) ∩A = {x0}*.*

### 3.2 Limiti

**Definizione 3.5.** *Sia* f : A →R *una funzione definita su un sottoinsieme* A ⊆R*, e sia* x0 *un* *punto di accumulazione per* A*. Si dice che* f *ha limite* L ∈R *per* x *che tende a* x0*, e si scrive:*

lim f(x) = L (3.2)

![Formula, read automatically: x→x0](images/986386f3d0fc.webp)

*se per ogni* ε \> 0 *esiste* δ \> 0 *tale che per ogni* x ∈A *con* 0 \< \|x −x0\| \< δ *si ha* \|f(x) −L\| \< ε*.*

**Teorema 3.6** (Teorema di unicità del limite)**.** *Sia* f : A →R *una funzione e sia* x0 *un punto di* *accumulazione per* A*. Se esistono* L1, L2 ∈R *tali che* limx→x0 f(x) = L1 *e* limx→x0 f(x) = L2*,* *allora* L1 = L2*.*

*Dimostrazione.* Procediamo per assurdo. Supponiamo che L1̸ = L2 e sia ε = \|L1−L2\| 3 \> 0.

Per la definizione di limite, esistono δ1, δ2 \> 0 tali che:

![Formula, read automatically: per ogni x ∈A con 0 \< \|x −x0\| \< δ1 si ha \|f(x) −L1\| \< ε per ogni x ∈A con 0 \< \|x −x0\| \< δ2 si ha \|f(x) −L2\| \< ε](images/73cb368f5f5c.webp)

*CAPITOLO 3. LIMITI DI FUNZIONI DI UNA VARIABILE REALE*

Sia δ = min{δ1, δ2}. Per ogni x ∈A con 0 \< \|x −x0\| \< δ valgono entrambe le disuguaglianze precedenti. Usando la disuguaglianza triangolare otteniamo:

![Formula, read automatically: \|L1 −L2\| = \|L1 −f(x) + f(x) −L2\|](images/bc0a254b99ed.webp)

(3.5)

![Formula, read automatically: ≤\|L1 −f(x)\| + \|f(x) −L2\|](images/e7c737fe6a59.webp)

(3.6)

![Formula, read automatically: \< ε + ε](images/29d32270be94.webp)

(3.7)

![Formula, read automatically: = 2\|L1 −L2\|](images/05d07fff4ae6.webp)

(3.8) 3

Quindi \|L1 −L2\| \< 2\|L1−L2\| 3 , che è una contraddizione poiché \|L1 −L2\| \> 0. Pertanto deve essere L1 = L2.

**Definizione 3.7.** *Sia* f : A →R *una funzione e sia* x0 *un punto di accumulazione per* A*. Si* *definiscono:*

- *Limite destro:* limx→x+ f(x) = L *se per ogni* ε \> 0 *esiste* δ \> 0 *tale che per ogni* x ∈A 0

![Formula, read automatically: con x0 \< x \< x0 + δ si ha \|f(x) −L\| \< ε.](images/32b8c31012f2.webp)

- *Limite sinistro:* limx→x− f(x) = L *se per ogni* ε \> 0 *esiste* δ \> 0 *tale che per ogni* x ∈A 0

![Formula, read automatically: con x0 −δ \< x \< x0 si ha \|f(x) −L\| \< ε.](images/752a14396cfa.webp)

**Teorema 3.8.** *Sia* f : A →R *una funzione e sia* x0 *un punto di accumulazione per* A*. Allora* limx→x0 f(x) = L *se e solo se* limx→x+ 0 f(x) = L *e* limx→x− f(x) = L*.*

0

**Teorema 3.9** (Teorema della permanenza del segno)**.** *Sia* f : A →R *una funzione e sia* x0 *un* *punto di accumulazione per* A*. Se* limx→x0 f(x) = L *e* L \> 0 *(risp.* L \< 0*), allora esiste* δ \> 0 *tale che per ogni* x ∈A *con* 0 \< \|x −x0\| \< δ *si ha* f(x) \> 0 *(risp.* f(x) \< 0*).*

*Dimostrazione.* Sia ε = L 2 \> 0 (assumendo L \> 0). Per la definizione di limite, esiste δ \> 0 tale che per ogni x ∈A con 0 \< \|x −x0\| \< δ si ha \|f(x) −L\| \< ε = L 2 .

Quindi:

![Formula, read automatically: \|f(x) −L\| \< L 2 \< f(x) −L \< L 2 \< f(x) \< 3L 2 ⇐⇒−L 2 ⇐⇒L](images/f5529fb717eb.webp)

(3.9) 2

In particolare, f(x) \> L 2 \> 0 per ogni x ∈A con 0 \< \|x −x0\| \< δ.

Il caso L \< 0 si dimostra in modo analogo.

**Teorema 3.10** (Teorema del confronto)**.** *Siano* f, g, h : A →R *tre funzioni e sia* x0 *un punto* *di accumulazione per* A*. Se esiste* δ \> 0 *tale che per ogni* x ∈A *con* 0 \< \|x −x0\| \< δ *si ha* f(x) ≤g(x) ≤h(x)*, e se* limx→x0 f(x) = limx→x0 h(x) = L*, allora anche* limx→x0 g(x) = L*.*

**Teorema 3.11** (Teorema dei due carabinieri)**.** *Siano* f, g, h : A →R *tre funzioni e sia* x0 *un* *punto di accumulazione per* A*. Se esiste* δ \> 0 *tale che per ogni* x ∈A *con* 0 \< \|x −x0\| \< δ *si* *ha* f(x) ≤g(x) ≤h(x)*, e se* limx→x0 f(x) = limx→x0 h(x) = L*, allora anche* limx→x0 g(x) = L*.*

*Dimostrazione.* Sia ε \> 0. Poiché limx→x0 f(x) = limx→x0 h(x) = L, esistono δ1, δ2 \> 0 tali che:

![Formula, read automatically: per ogni x ∈A con 0 \< \|x −x0\| \< δ1 si ha \|f(x) −L\| \< ε](images/42b3de0d0d1e.webp)

(3.10)

![Formula, read automatically: per ogni x ∈A con 0 \< \|x −x0\| \< δ2 si ha \|h(x) −L\| \< ε](images/497efcbcabc3.webp)

(3.11)

Sia δ3 il δ dell’ipotesi e sia δ = min{δ1, δ2, δ3}. Per ogni x ∈A con 0 \< \|x −x0\| \< δ valgono tutte le disuguaglianze precedenti. Quindi:

![Formula, read automatically: f(x) \< L + ε h(x) \> L −ε](images/1261faa7cacb.webp)

*3.3. CONFRONTO TRA INFINITI E INFINITESIMI*

Poiché f(x) ≤g(x) ≤h(x), abbiamo:

![Formula, read automatically: L −ε \< f(x) ≤g(x) ≤h(x) \< L + ε](images/6cac926c124d.webp)

(3.14)

Quindi \|g(x) −L\| \< ε per ogni x ∈A con 0 \< \|x −x0\| \< δ, il che prova che limx→x0 g(x) =

L.

**Teorema 3.12** (Limite fondamentale)**.**

sin x lim = 1 (3.15)

![Formula, read automatically: x→0 x](images/cf7d01e00113.webp)

**Teorema 3.13** (Algebra dei limiti)**.** *Siano* f, g : A →R *due funzioni e sia* x0 *un punto di* *accumulazione per* A*. Se* limx→x0 f(x) = L *e* limx→x0 g(x) = M*, allora:*

lim \[f(x) + g(x)\] = L + M (3.16)

![Formula, read automatically: x→x0](images/2a6b859501d4.webp)

lim \[f(x) · g(x)\] = L · M (3.17)

![Formula, read automatically: x→x0](images/094d8ed945db.webp)

x→x0 g(x) = L *se* M̸ = 0 f(x) lim (3.18)

M

**Definizione 3.14** (Numero di Nepero)**.** *Il numero di Nepero, denotato con* e*, è definito come:*

�1 + 1 �x e = lim (3.19)

![Formula, read automatically: x→+∞ x](images/9a28a82c5790.webp)

### 3.3 Confronto tra infiniti e infinitesimi

**Definizione 3.15.** *Siano* f, g : A →R *due funzioni e sia* x0 *un punto di accumulazione per* A*.* *Si dice che:*

- f *è un infinitesimo rispetto a* g *per* x →x0 *se* limx→x0 f(x) g(x) = 0*. Si scrive* f(x) = o(g(x)) *per* x →x0*.*
- f *e* g *sono infinitesimi dello stesso ordine per* x →x0 *se* limx→x0 f(x) g(x) = c̸ = 0*.*
- f *è un infinito rispetto a* g *per* x →x0 *se* limx→x0 f(x) g(x) = ∞*.*

**Teorema 3.16** (Principio di sostituzione degli infinitesimi)**.** *Siano* f, g, h : A →R *tre funzioni* *e sia* x0 *un punto di accumulazione per* A*. Se* f(x) ∼g(x) *per* x →x0 *(cioè* limx→x0 f(x) g(x) = 1*) e* *se esiste* limx→x0 h(x) g(x) = L*, allora esiste anche* limx→x0 h(x) f(x) = L*.*

*Dimostrazione.* Osserviamo che:

f(x) = h(x) f(x)

![Formula, read automatically: h(x) g(x) · g(x)](images/4628afc47b89.webp)

(3.20)

Per ipotesi, limx→x0 h(x) g(x) = L e limx→x0 f(x) g(x) = 1, quindi limx→x0 g(x) f(x) = 1. Per il teorema sul limite del prodotto:

h(x) h(x) g(x) x→x0 f(x) = lim x→x0 lim x→x0 g(x) · lim f(x) = L · 1 = L (3.21)

*CAPITOLO 3. LIMITI DI FUNZIONI DI UNA VARIABILE REALE*

### Capitolo 4

## Successioni

### 4.1 Definizioni e proprietà

**Definizione 4.1.** *Una successione di numeri reali è una funzione* a : N →R *che associa ad ogni* *numero naturale* n *un numero reale* an*. Si indica con* (an)n∈N *o semplicemente* (an)*.*

**Definizione 4.2.** *Una successione* (an) *si dice:*

- *Convergente a* L ∈R *se* limn→∞an = L*, cioè se per ogni* ε \> 0 *esiste* n0 ∈N *tale che per*

![Formula, read automatically: ogni n \> n0 si ha \|an −L\| \< ε.](images/254af536f28f.webp)

- *Divergente a* +∞*se* limn→∞an = +∞*, cioè se per ogni* M \> 0 *esiste* n0 ∈N *tale che per* *ogni* n \> n0 *si ha* an \> M*.*
- *Divergente a* −∞*se* limn→∞an = −∞*, cioè se per ogni* M \< 0 *esiste* n0 ∈N *tale che per* *ogni* n \> n0 *si ha* an \< M*.*
- *Indeterminata se non è né convergente né divergente.*

**Teorema 4.3.** *Se una successione* (an) *è convergente, allora è limitata, cioè esiste* M \> 0 *tale* *che* \|an\| ≤M *per ogni* n ∈N*.*

**Teorema 4.4** (Teorema della permanenza del segno)**.** *Se* limn→∞an = L *e* L \> 0 *(risp.* L \< 0*),* *allora esiste* n0 ∈N *tale che per ogni* n \> n0 *si ha* an \> 0 *(risp.* an \< 0*).*

**Teorema 4.5** (Teorema del confronto)**.** *Siano* (an)*,* (bn) *e* (cn) *tre successioni tali che* an ≤ bn ≤cn *per ogni* n *maggiore di un certo* n0*. Se* limn→∞an = limn→∞cn = L*, allora anche*

![Formula, read automatically: limn→∞bn = L.](images/0ff75f7bb2e6.webp)

**Teorema 4.6** (Teorema dei due carabinieri)**.** *Siano* (an)*,* (bn) *e* (cn) *tre successioni tali che* an ≤bn ≤cn *per ogni* n *maggiore di un certo* n0*. Se* limn→∞an = limn→∞cn = L*, allora anche*

![Formula, read automatically: limn→∞bn = L.](images/133c033185cb.webp)

**Teorema 4.7** (Teorema delle successioni monotone)**.** *Sia* (an) *una successione monotona, cioè* *crescente o decrescente.*

- *Se* (an) *è crescente ed è superiormente limitata, allora è convergente e* limn→∞an =

![Formula, read automatically: sup{an : n ∈N}.](images/cc31167d6e4e.webp)

- *Se* (an) *è decrescente ed è inferiormente limitata, allora è convergente e* limn→∞an =

![Formula, read automatically: inf{an : n ∈N}.](images/75d0e107ecbe.webp)

*CAPITOLO 4. SUCCESSIONI*

### 4.2 Sottosuccessioni e criterio di Cauchy

**Definizione 4.8.** *Data una successione* (an)*, una sottosuccessione è una successione* (ank) *dove* (nk) *è una successione strettamente crescente di indici.*

**Teorema 4.9** (Teorema di Bolzano-Weierstrass)**.** *Ogni successione limitata ammette una sotto-* *successione convergente.*

**Teorema 4.10** (Caratterizzazione del limite mediante sottosuccessioni)**.** *Una successione* (an) *converge a* L *se e solo se ogni sua sottosuccessione converge a* L*.*

**Definizione 4.11** (Successione di Cauchy)**.** *Una successione* (an) *si dice di Cauchy se per ogni* ε \> 0 *esiste* n0 ∈N *tale che per ogni* n, m \> n0 *si ha* \|an −am\| \< ε*.*

**Teorema 4.12** (Criterio di Cauchy)**.** *Una successione è convergente se e solo se è di Cauchy.*

**Teorema 4.13** (Caratterizzazione del limite di funzioni mediante successioni)**.** *Sia* f : A →R *una funzione e sia* x0 *un punto di accumulazione per* A*. Allora* limx→x0 f(x) = L *se e solo se* *per ogni successione* (xn) *di elementi di* A \\ {x0} *che converge a* x0 *si ha* limn→∞f(xn) = L*.*

### Capitolo 5

## Funzioni continue di una variabile reale

### 5.1 Definizioni e proprietà

**Definizione 5.1.** *Una funzione* f : A →R *si dice continua in un punto* x0 ∈A *se:*

lim f(x) = f(x0) (5.1)

![Formula, read automatically: x→x0](images/e5a9f0d33362.webp)

*La funzione* f *si dice continua su* A *se è continua in ogni punto di* A*.*

**Teorema 5.2.** *Siano* f, g : A →R *due funzioni continue in* x0 ∈A*. Allora:*

*1.* f + g *è continua in* x0

*2.* f · g *è continua in* x0

*3.* f g *è continua in* x0 *se* g(x0)̸ = 0

**Teorema 5.3.** *Se* f : A →B *è continua in* x0 ∈A *e* g : B →R *è continua in* f(x0)*, allora la* *funzione composta* g ◦f : A →R *è continua in* x0*.*

### 5.2 Teoremi fondamentali

**Teorema 5.4** (Teorema di Weierstrass)**.** *Sia* f : \[a, b\] →R *una funzione continua su un intervallo* *chiuso e limitato* \[a, b\]*. Allora* f *ammette massimo e minimo assoluti, cioè esistono* x1, x2 ∈\[a, b\] *tali che per ogni* x ∈\[a, b\] *si ha:*

f(x1) ≤f(x) ≤f(x2) (5.2)

*Dimostrazione.* Dimostriamo l’esistenza del massimo assoluto (per il minimo la dimostrazione è analoga).

Poiché f è continua su \[a, b\], l’insieme f(\[a, b\]) = {f(x) : x ∈\[a, b\]} è limitato. Sia M = sup f(\[a, b\]).

Per definizione di estremo superiore, per ogni n ∈N esiste xn ∈\[a, b\] tale che:

![Formula, read automatically: M −1 n \< f(xn) ≤M](images/e7f7e0f55aa8.webp)

(5.3)

Abbiamo così costruito una successione (xn) di elementi di \[a, b\]. Poiché \[a, b\] è compatto, per il teorema di Bolzano-Weierstrass esiste una sottosuccessione (xnk) che converge a un punto

![Formula, read automatically: x0 ∈\[a, b\].](images/abceeb9325ed.webp)

Per la continuità di f, abbiamo:

lim f(xnk) = f(x0)

![Formula, read automatically: k→∞](images/ecb74758b6b9.webp)

*CAPITOLO 5. FUNZIONI CONTINUE DI UNA VARIABILE REALE*

D’altra parte, per costruzione:

![Formula, read automatically: k→∞ k→∞ nk �M −1 � = M](images/79c328513b0e.webp)

lim f(xnk) = lim (5.5)

Quindi f(x0) = M, il che prova che M è il valore massimo di f e che è raggiunto nel punto

![Formula, read automatically: x0 ∈\[a, b\].](images/05f5322e37c4.webp)

**Teorema 5.5** (Teorema di Bolzano o degli zeri)**.** *Sia* f : \[a, b\] →R *una funzione continua su un* *intervallo chiuso e limitato* \[a, b\]*. Se* f(a) · f(b) \< 0*, allora esiste almeno un punto* c ∈(a, b) *tale* *che* f(c) = 0*.*

*Dimostrazione.* Senza perdere di generalità, supponiamo che f(a) \< 0 e f(b) \> 0.

Definiamo la successione di intervalli \[an, bn\] nel modo seguente:

- \[a1, b1\] = \[a, b\]
- Per n ≥1, sia cn = an+bn 2 il punto medio dell’intervallo \[an, bn\].
- Se f(cn) = 0, allora abbiamo trovato il punto cercato e la dimostrazione termina.
- Se f(cn) \< 0, poniamo an+1 = cn e bn+1 = bn.
- Se f(cn) \> 0, poniamo an+1 = an e bn+1 = cn.

Osserviamo che per costruzione:

![Formula, read automatically: • a ≤an \< bn ≤b per ogni n ∈N](images/bac8b9a3304e.webp)

- f(an) \< 0 e f(bn) \> 0 per ogni n ∈N 2n−1 per ogni n ∈N

![Formula, read automatically: • bn −an = b−a](images/f9fc2ad87505.webp)

Quindi limn→∞(bn −an) = 0, il che implica che le successioni (an) e (bn) convergono allo stesso limite c ∈\[a, b\].

Poiché f è continua, abbiamo:

(5.6) lim f(an) = f(c)

![Formula, read automatically: n→∞](images/141327bc7eb3.webp)

lim f(bn) = f(c) (5.7)

![Formula, read automatically: n→∞](images/23b9ce0d41ed.webp)

Ma sappiamo che f(an) \< 0 e f(bn) \> 0 per ogni n ∈N, quindi per il teorema della permanenza del segno dovremmo avere f(c) ≤0 e f(c) ≥0, il che è possibile solo se f(c) = 0.

**Teorema 5.6** (Teorema dei valori intermedi)**.** *Sia* f : \[a, b\] →R *una funzione continua su un* *intervallo chiuso e limitato* \[a, b\]*. Se* f(a)̸ = f(b)*, allora per ogni valore* y *compreso tra* f(a) *e* f(b) *esiste almeno un punto* c ∈(a, b) *tale che* f(c) = y*.*

*Dimostrazione.* Senza perdere di generalità, supponiamo che f(a) \< f(b) e sia y ∈(f(a), f(b)).

Consideriamo la funzione g : \[a, b\] →R definita da g(x) = f(x) −y. Allora:

g(a) = f(a) −y \< 0 (5.8) g(b) = f(b) −y \> 0 (5.9)

Quindi g(a) · g(b) \< 0. Poiché g è continua (in quanto differenza di funzioni continue), per il teorema di Bolzano esiste c ∈(a, b) tale che g(c) = 0, cioè f(c) = y.

**Teorema 5.7** (Continuità dell’inversa)**.** *Sia* f : \[a, b\] →R *una funzione continua e strettamente* *monotona. Allora la funzione inversa* f−1 : f(\[a, b\]) →\[a, b\] *è continua.*

### Capitolo 6

## Calcolo differenziale per funzioni di una variabile reale

### 6.1 Definizione di derivata

**Definizione 6.1.** *Sia* f : (a, b) →R *una funzione e sia* x0 ∈(a, b)*. La derivata di* f *in* x0*,* *indicata con* f′(x0)*, è il limite (se esiste finito):*

f′(x0) = lim f(x0 + h) −f(x0) = lim f(x) −f(x0) (6.1)

![Formula, read automatically: h→0 h x→x0 x −x0](images/d6c184c2b4b8.webp)

**Teorema 6.2.** *Se una funzione* f : (a, b) →R *è derivabile in* x0 ∈(a, b)*, allora è anche continua* *in* x0*.*

*Dimostrazione.* Dobbiamo dimostrare che limx→x0 f(x) = f(x0).

Osserviamo che:

![Formula, read automatically: x→x0 x→x0 x −x0 �f(x) −f(x0) · (x −x0) �](images/ad634c19c684.webp)

lim \[f(x) −f(x0)\] = lim (6.2) f(x) −f(x0)

- lim (x −x0) (6.3) = lim

![Formula, read automatically: x→x0 x −x0 x→x0](images/59c3b0167b0a.webp)

= f′(x0) · 0 (6.4) (6.5) = 0

Quindi limx→x0 f(x) −f(x0) = 0, cioè limx→x0 f(x) = f(x0), il che dimostra la continuità di f in x0.

**Definizione 6.3.** *Sia* f : (a, b) →R *una funzione e sia* x0 ∈(a, b)*. Si definiscono:*

- *Derivata destra:* f′ +(x0) = limh→0+ f(x0+h)−f(x0) h −(x0) = limh→0− f(x0+h)−f(x0)
- *Derivata sinistra:* f′ h

**Teorema 6.4.** *Una funzione* f : (a, b) →R *è derivabile in* x0 ∈(a, b) *se e solo se esistono finite* *le derivate destra e sinistra in* x0 *e sono uguali, cioè:*

![Formula, read automatically: f′ −(x0)](images/23219aea435a.webp)

+(x0) = f′ (6.6)

*In tal caso,* f′(x0) = f′ −(x0)*.*

+(x0) = f′

### 6.2 Regole di derivazione

**Teorema 6.5.** *Siano* f, g : (a, b) →R *due funzioni derivabili in* x0 ∈(a, b) *e sia* c ∈R *una* *costante. Allora:*

*1.* f + g *è derivabile in* x0 *e* (f + g)′(x0) = f′(x0) + g′(x0)

*2.* c · f *è derivabile in* x0 *e* (c · f)′(x0) = c · f′(x0)

*3.* f · g *è derivabile in* x0 *e* (f · g)′(x0) = f′(x0) · g(x0) + f(x0) · g′(x0) g *è derivabile in* x0 *e* � f �′

*4. Se* g(x0)̸ = 0*, allora* f g (x0) = f′(x0)·g(x0)−f(x0)·g′(x0) \[g(x0)\]2

**Teorema 6.6** (Derivata della funzione composta)**.** *Siano* f : (a, b) →R *e* g : I →R *due funzioni* *tali che* f((a, b)) ⊆I*. Se* f *è derivabile in* x0 ∈(a, b) *e* g *è derivabile in* f(x0)*, allora la funzione* *composta* g ◦f *è derivabile in* x0 *e:*

(g ◦f)′(x0) = g′(f(x0)) · f′(x0) (6.7)

**Teorema 6.7** (Derivata della funzione inversa)**.** *Sia* f : (a, b) →R *una funzione strettamente* *monotona e derivabile in* x0 ∈(a, b) *con* f′(x0)̸ = 0*. Allora la funzione inversa* f−1 *è derivabile* *in* y0 = f(x0) *e:*

(f−1)′(y0) = 1 (6.8) f′(x0)

### 6.3 Teoremi fondamentali del calcolo differenziale

**Teorema 6.8** (Teorema di Fermat)**.** *Sia* f : (a, b) →R *una funzione derivabile in* x0 ∈(a, b)*.* *Se* x0 *è un punto di massimo o minimo relativo per* f*, allora* f′(x0) = 0*.*

*Dimostrazione.* Supponiamo che x0 sia un punto di massimo relativo per f (il caso del minimo è analogo). Allora esiste δ \> 0 tale che per ogni x ∈(a, b) con \|x −x0\| \< δ si ha f(x) ≤f(x0).

Consideriamo i rapporti incrementali:

f(x0 + h) −f(x0) (6.9) h

Se h \> 0 è abbastanza piccolo, allora f(x0 + h) ≤f(x0), quindi:

f(x0 + h) −f(x0) ≤0 (6.10) h

Passando al limite per h →0+, otteniamo f′ +(x0) ≤0.

Analogamente, se h \< 0 è abbastanza piccolo in valore assoluto, allora f(x0 + h) ≤f(x0), quindi:

f(x0 + h) −f(x0) ≥0 (6.11) h

Passando al limite per h →0−, otteniamo f′ −(x0) ≥0.

Poiché f è derivabile in x0, si ha f′ −(x0) = f′(x0). Dalle disuguaglianze precedenti, +(x0) = f′ concludiamo che f′(x0) = 0.

**Teorema 6.9** (Teorema di Rolle)**.** *Sia* f : \[a, b\] →R *una funzione continua su* \[a, b\] *e derivabile* *in* (a, b)*. Se* f(a) = f(b)*, allora esiste almeno un punto* c ∈(a, b) *tale che* f′(c) = 0*.*

*6.4. STUDIO DI FUNZIONE*

*Dimostrazione.* Se f è costante su \[a, b\], allora f′(x) = 0 per ogni x ∈(a, b) e la tesi è banalmente verificata.

Supponiamo quindi che f non sia costante su \[a, b\]. Poiché f è continua su \[a, b\], per il teorema di Weierstrass essa ammette massimo e minimo assoluti. Dato che f(a) = f(b) e f non è costante, almeno uno tra massimo e minimo deve essere assunto in un punto interno a (a, b).

Sia c ∈(a, b) un punto in cui f assume un massimo o un minimo relativo. Per il teorema di

Fermat, si ha f′(c) = 0.

**Teorema 6.10** (Teorema di Lagrange)**.** *Sia* f : \[a, b\] →R *una funzione continua su* \[a, b\] *e* *derivabile in* (a, b)*. Allora esiste almeno un punto* c ∈(a, b) *tale che:*

f′(c) = f(b) −f(a) (6.12)

![Formula, read automatically: b −a](images/5ebae4e403d4.webp)

**Teorema 6.11** (Teorema di Cauchy)**.** *Siano* f, g : \[a, b\] →R *due funzioni continue su* \[a, b\] *e* *derivabili in* (a, b)*. Se* g′(x)̸ = 0 *per ogni* x ∈(a, b)*, allora esiste almeno un punto* c ∈(a, b) *tale* *che:*

![Formula, read automatically: f′(c) g′(c) = f(b) −f(a) g(b) −g(a)](images/abe817580933.webp)

(6.13)

**Teorema 6.12** (Teorema di De L’Hôpital)**.** *Siano* f, g : (a, b) →R *due funzioni derivabili,* *con* g′(x)̸ = 0 *per ogni* x ∈(a, b)*. Supponiamo che* limx→x0 f(x) = limx→x0 g(x) = 0 *oppure* limx→x0 f(x) = limx→x0 g(x) = ±∞*(forma indeterminata). Se esiste* limx→x0 f′(x) g′(x) = L*, allora:*

f(x)

![Formula, read automatically: x→x0 g(x) = L](images/2ebf5bd90b48.webp)

lim (6.14)

### 6.4 Studio di funzione

**Teorema 6.13** (Legame tra monotonia e derivata prima)**.** *Sia* f : (a, b) →R *una funzione* *derivabile.*

*1. Se* f′(x) \> 0 *per ogni* x ∈(a, b)*, allora* f *è strettamente crescente su* (a, b)*.*

*2. Se* f′(x) \< 0 *per ogni* x ∈(a, b)*, allora* f *è strettamente decrescente su* (a, b)*.*

*Dimostrazione.* Dimostriamo il punto 1 (il punto 2 è analogo). Siano x1, x2 ∈(a, b) con x1 \< x2. Per il teorema di Lagrange, esiste c ∈(x1, x2) tale che:

f′(c) = f(x2) −f(x1) (6.15)

![Formula, read automatically: x2 −x1](images/ea68f65e402d.webp)

Poiché f′(c) \> 0 per ipotesi e x2 −x1 \> 0, si ha:

f(x2) −f(x1) = f′(c) · (x2 −x1) \> 0 (6.16)

Quindi f(x2) \> f(x1), il che dimostra che f è strettamente crescente.

**Definizione 6.14.** *Sia* f : (a, b) →R *una funzione. Si dice che* f *è:*

- *Convessa su* (a, b) *se per ogni* x1, x2 ∈(a, b) *e per ogni* t ∈\[0, 1\] *si ha:*

f(tx1 + (1 −t)x2) ≤tf(x1) + (1 −t)f(x2) (6.17)

- *Concava su* (a, b) *se per ogni* x1, x2 ∈(a, b) *e per ogni* t ∈\[0, 1\] *si ha:*

f(tx1 + (1 −t)x2) ≥tf(x1) + (1 −t)f(x2)

**Teorema 6.15** (Legame tra convessità e derivata seconda)**.** *Sia* f : (a, b) →R *una funzione due* *volte derivabile.*

*1. Se* f′′(x) \> 0 *per ogni* x ∈(a, b)*, allora* f *è strettamente convessa su* (a, b)*.*

*2. Se* f′′(x) \< 0 *per ogni* x ∈(a, b)*, allora* f *è strettamente concava su* (a, b)*.*

**Definizione 6.16.** *Un punto* x0 ∈(a, b) *si dice punto di flesso per una funzione* f : (a, b) →R *se* f *è derivabile in* x0 *e se* f *passa da concava a convessa o viceversa in* x0*.*

**Teorema 6.17** (Legame tra punti di flesso e derivata seconda)**.** *Se* f : (a, b) →R *è due volte* *derivabile in* x0 ∈(a, b) *e* f′′(x0) = 0*, e se* f′′ *cambia segno in* x0*, allora* x0 *è un punto di flesso* *per* f*.*

### 6.5 Formula di Taylor

**Teorema 6.18** (Polinomio di Taylor)**.** *Sia* f : (a, b) →R *una funzione* n + 1 *volte derivabile in* *un punto* x0 ∈(a, b)*. Allora, per ogni* x ∈(a, b)*, si ha:*

![Formula, read automatically: n f(k)(x0) (x −x0)k + Rn(x, x0)](images/39faa02bf528.webp)

f(x) = � (6.19) k!

k=0 *dove* Rn(x, x0) *è il resto di Lagrange:*

Rn(x, x0) = f(n+1)(ξ) (n + 1)! (x −x0)n+1 (6.20) *con* ξ *un punto compreso tra* x0 *e* x*.*

**Teorema 6.19** (Formula di Taylor con il resto di Peano)**.** *Sia* f : (a, b) →R *una funzione* n + 1 *volte derivabile in un punto* x0 ∈(a, b)*. Allora, per ogni* x ∈(a, b)*, si ha:*

n f(k)(x0) (x −x0)k + o((x −x0)n) f(x) = � (6.21) k!

k=0 *dove* o((x −x0)n) *è un infinitesimo di ordine superiore a* (x −x0)n *per* x →x0*.*

*Dimostrazione.* Per induzione su n.

Base: Per n = 0, la formula diventa:

f(x) = f(x0) + o(1) (6.22) che è vera per la definizione di continuità (che segue dalla derivabilità).

Passo induttivo: Supponiamo che la formula sia vera per un certo n ≥0:

n f(k)(x0) (x −x0)k + o((x −x0)n) f(x) = � (6.23) k!

k=0

Sia φ(x) = f(x) −�n f(k)(x0) k=0 k! (x −x0)k. Allora:

φ(x) = o((x −x0)n) (6.24) e φ(x0) = φ′(x0) = . . . = φ(n)(x0) = 0.

Consideriamo:

(x −x0)n = o((x −x0)n) = o(1) φ(x)

![Formula, read automatically: (x −x0)n](images/b7b95affb1dd.webp)

*6.5. FORMULA DI TAYLOR*

Per la regola di de l’Hôpital, applicata n volte:

![Formula, read automatically: x→x0 (x −x0)n = 1 x→x0](images/50036bd8677a.webp)

φ(x) n! lim φ(n)(x) = φ(n)(x0) = 0 lim (6.26) n!

Derivando φ otteniamo:

n f(k)(x0) n−1 f(j+1)(x0) φ′(x) = f′(x) − � (k −1)! (x −x0)k−1 = f′(x) − � j! (x −x0)j (6.27) k=1 j=0

Per l’ipotesi induttiva applicata a f′:

n f(j+1)(x0) (x −x0)j + o((x −x0)n) f′(x) = � (6.28) j!

j=0

Quindi:

φ′(x) = f(n+1)(x0) (x −x0)n + o((x −x0)n) (6.29) n!

Integrando da x0 a x:

φ(x) = f(n+1)(x0) (n + 1)! (x −x0)n+1 + o((x −x0)n+1) (6.30)

Sostituendo:

n f(k)(x0) (x −x0)k + φ(x) f(x) = � (6.31) k!

k=0 n f(k)(x0) (x −x0)k + f(n+1)(x0) (n + 1)! (x −x0)n+1 + o((x −x0)n+1) (6.32) = � k!

k=0 n+1 f(k)(x0) (x −x0)k + o((x −x0)n+1) = � (6.33) k!

k=0 completando così la dimostrazione.

**Esempio 6.20** (Sviluppi di Taylor per funzioni elementari)**.**

ex = 1 + x + x2 3! + . . . + xn 2! + x3 n! + o(xn) (6.34) sin x = x −x3 5! −. . . + (−1)k x2k+1 3! + x5 (2k + 1)! + o(x2k+1) (6.35) cos x = 1 −x2 4! −. . . + (−1)k x2k 2! + x4 (2k)! + o(x2k) (6.36) ln(1 + x) = x −x2 3 −. . . + (−1)k+1 xk 2 + x3

![Formula, read automatically: k + o(xk) per \|x\| \< 1](images/9ff72c0aef29.webp)

(6.37) arctan x = x −x3 5 −. . . + (−1)k x2k+1 3 + x5 2k + 1 + o(x2k+1) *per* \|x\| \< 1 (6.38)

### Capitolo 7

## Serie numeriche

### 7.1 Definizioni e proprietà

**Definizione 7.1.** *Data una successione* (an) *di numeri reali, si definisce la successione delle* *somme parziali* (Sn) *come:*

![Formula, read automatically: Sn = � ak = a1 + a2 + . . . + an n](images/e6dd20cd2376.webp)

(7.1) k=1

*La serie associata a* (an) *è la successione* (Sn) *e si denota con* �∞ n=1 an*.*

**Definizione 7.2.** *Una serie* �∞ n=1 an *si dice:*

- *Convergente se esiste ed è finito* limn→∞Sn = S*. In tal caso,* S *si dice somma della serie.*
- *Divergente a* +∞*se* limn→∞Sn = +∞*.*
- *Divergente a* −∞*se* limn→∞Sn = −∞*.*
- *Indeterminata se* limn→∞Sn *non esiste.*

**Definizione 7.3.** *Data una serie* �∞ n=1 an *con somme parziali* (Sn)*, si definisce il resto* n*-esimo* *come:*

![Formula, read automatically: Rn = S −Sn = � ak ∞](images/eb65fea09dc0.webp)

(7.2) k=n+1 *dove* S *è la somma della serie (se convergente).*

### 7.2 Serie geometrica

n=0 qn *è:*

**Teorema 7.4** (Serie geometrica)**.** *La serie geometrica* �∞

- *Convergente a* 1

![Formula, read automatically: 1−q se \|q\| \< 1.](images/9e28e5116008.webp)

- *Divergente se* \|q\| ≥1*.*

*Continuazione della dimostrazione del Teorema sulla serie geometrica.* Le somme parziali della serie geometrica sono:

![Formula, read automatically: Sn = � qk = 1 + q + q2 + . . . + qn n](images/867aa05c7ead.webp)

(7.3) k=0

Moltiplicando entrambi i membri per q otteniamo:

![Formula, read automatically: q · Sn = q + q2 + q3 + . . . + qn+1](images/759507e6aa0f.webp)

Sottraendo membro a membro:

![Formula, read automatically: Sn −q · Sn = 1 −qn+1](images/4a4a7a4bd1db.webp)

(7.5)

Sn(1 −q) = 1 −qn+1 (7.6)

![Formula, read automatically: Sn = 1 −qn+1 1 −q](images/89febfdeef51.webp)

(7.7)

Se \|q\| \< 1, allora limn→∞qn+1 = 0, quindi:

1 lim Sn = (7.8)

![Formula, read automatically: n→∞ 1 −q](images/321bcdc80f5b.webp)

Se q = 1, allora Sn = n + 1 →∞per n →∞, quindi la serie diverge.

Se q \> 1, allora qn+1 →∞per n →∞, quindi la serie diverge.

Se q = −1, allora Sn = 1−(−1)n+1 2 che non ha limite per n →∞, quindi la serie è indeterminata.

Se q \< −1, allora \|qn+1\| →∞per n →∞e qn+1 cambia di segno ad ogni incremento di n, quindi la serie è indeterminata.

### 7.3 Criteri di convergenza

**Teorema 7.5** (Condizione necessaria per la convergenza)**.** *Se la serie* �∞ n=1 an *è convergente,* *allora* limn→∞an = 0*.*

*Dimostrazione.* Sia S = limn→∞Sn la somma della serie. Allora:

![Formula, read automatically: an = Sn −Sn−1](images/ebba8828aa76.webp)

(7.9) lim an = lim (Sn −Sn−1) (7.10)

![Formula, read automatically: n→∞ n→∞](images/0cedf6f539f8.webp)

= lim Sn −lim Sn−1 (7.11)

![Formula, read automatically: n→∞ n→∞](images/f2698f6735eb.webp)

![Formula, read automatically: = S −S](images/6b70b10c4234.webp)

(7.12) = 0 (7.13)

**Teorema 7.6** (Serie armonica)**.** *La serie armonica* �∞ 1 n=1 n *è divergente.*

*Dimostrazione.* Consideriamo le somme parziali:

n 1

![Formula, read automatically: Sn = �](images/e8b6477303a0.webp)

(7.14) k k=1

S2m = 1 + 1 3 + . . . + 1 2 + 1 2m (7.15)

Raggruppiamo i termini:

S2m = 1 + 1 �1 2 + 3 + 1 � + �1 6 + 1 8 4 5 + 1 7 + 1 � + . . .

(7.16) = 1 + 1 �1 2 + 3 + 1 � + �1 23

![Formula, read automatically: 4 5 + . . . + 1 � + . . . + � 1](images/b4674d3f8820.webp)

2m−1 + 1 + . . . + 1 � (7.17) 2m *7.3. CRITERI DI CONVERGENZA*

Per ogni gruppo � 1

![Formula, read automatically: 2k−1+1 + . . . + 1 �](images/3f285bd389bb.webp)

2k con k ≥2, abbiamo 2k−1 termini, ciascuno maggiore o uguale a 1 2k . Quindi:

2k−1 + 1 + . . . + 1

![Formula, read automatically: 2k ≥2k−1 · 1](images/fda6f6311872.webp)

(7.18) 2k = 2k−1 (7.19) 2k = 1 (7.20) 2

Pertanto:

S2m ≥1 + 1 2 + . . . + 1 2 + 1 2 (7.21) = 1 + (m −1) · 1 (7.22) 2 = 1 + m −1 (7.23) 2

Poiché limm→∞ �1 + m−1 � 2 = ∞, la serie armonica diverge.

**Teorema 7.7** (Criterio del confronto)**.** *Siano* �∞

![Formula, read automatically: n=1 an e �∞](images/21a2fd374d76.webp)

n=1 bn *due serie a termini non* *negativi.*

*1. Se* 0 ≤an ≤bn *per ogni* n *sufficientemente grande e* �∞ n=1 bn *è convergente, allora anche* �∞ n=1 an *è convergente.*

*2. Se* 0 ≤bn ≤an *per ogni* n *sufficientemente grande e* �∞ n=1 bn *è divergente, allora anche* �∞ n=1 an *è divergente.*

**Teorema 7.8** (Criterio asintotico del confronto)**.** *Siano* �∞ n=1 bn *due serie a termini*

![Formula, read automatically: n=1 an e �∞](images/e1ffde035e2c.webp)

*positivi. Se esiste* limn→∞an bn = L *con* 0 \< L \< ∞*, allora le due serie hanno lo stesso carattere,* *cioè o convergono entrambe o divergono entrambe.*

**Teorema 7.9** (Criterio del rapporto)**.** *Sia* �∞ n=1 an *una serie a termini positivi. Se esiste* ρ = limn→∞ an+1 an *, allora:*

*1. Se* ρ \< 1*, la serie è convergente.*

*2. Se* ρ \> 1 *o* ρ = ∞*, la serie è divergente.*

*3. Se* ρ = 1*, il criterio non è conclusivo.*

*Dimostrazione.* Supponiamo che ρ \< 1 e scegliamo q tale che ρ \< q \< 1. Per la definizione di limite, esiste n0 ∈N tale che per ogni n ≥n0 si ha an+1

![Formula, read automatically: an \< q.](images/da7157b6295b.webp)

Da ciò segue che:

![Formula, read automatically: an0+1 \< q · an0](images/30d9859eb118.webp)

(7.24)

![Formula, read automatically: an0+2 \< q · an0+1 \< q2 · an0](images/6dc05dc51649.webp)

(7.25)

![Formula, read automatically: an0+3 \< q · an0+2 \< q3 · an0](images/cf1b83987314.webp)

(7.26) ... (7.27)

In generale, per ogni k ≥1:

![Formula, read automatically: an0+k \< qk · an0](images/cc96269cc2a3.webp)

Quindi:

![Formula, read automatically: ∞ ∞ � an = � an0+k](images/3f3c819597f7.webp)

(7.29) n=n0+1 k=1

![Formula, read automatically: \< � qk · an0 ∞](images/ab23bc1acab9.webp)

(7.30) k=1

![Formula, read automatically: = an0 · � qk ∞](images/e6bfadbadd36.webp)

(7.31) k=1

![Formula, read automatically: = an0 · 1 −q q](images/4295fbdca6b5.webp)

(7.32)

Poiché la somma è finita, la serie �∞ n=n0+1 an è convergente, e quindi anche la serie originale �∞ n=1 an è convergente.

Il caso ρ \> 1 si dimostra analogamente, osservando che se ρ \> 1 allora an non tende a 0 per n →∞, il che viola la condizione necessaria per la convergenza.

**Teorema 7.10** (Criterio della radice)**.** *Sia* �∞ n=1 an *una serie a termini positivi. Se esiste* ρ = limn→∞ n√an*, allora:*

*1. Se* ρ \< 1*, la serie è convergente.*

*2. Se* ρ \> 1 *o* ρ = ∞*, la serie è divergente.*

*3. Se* ρ = 1*, il criterio non è conclusivo.*

*Dimostrazione.* La dimostrazione è analoga a quella del criterio del rapporto. Se ρ \< 1, scegliamo q tale che ρ \< q \< 1. Esiste n0 ∈N tale che per ogni n ≥n0 si ha n√an \< q, cioè an \< qn. Quindi:

![Formula, read automatically: ∞ ∞ � an \< � qn](images/af9009e8d7bd.webp)

(7.33) n=n0 n=n0

![Formula, read automatically: = qn0 · � qk ∞](images/7eb1b4d3a93a.webp)

(7.34) k=0 = qn0 · 1 (7.35)

![Formula, read automatically: 1 −q](images/0d8d1cb5d11b.webp)

Poiché la somma è finita, la serie �∞ n=n0 an è convergente, e quindi anche la serie originale �∞ n=1 an è convergente.

Il caso ρ \> 1 si dimostra analogamente, osservando che se ρ \> 1 allora an non tende a 0 per

![Formula, read automatically: n →∞.](images/3afdcea16e83.webp)

**Teorema 7.11** (Criterio di Leibniz per le serie a segni alterni)**.** *Sia* �∞ n=1(−1)n+1an *una serie* *a segni alterni, con* (an) *successione di termini positivi. Se:*

*1.* (an) *è monotona decrescente, cioè* an ≥an+1 *per ogni* n ∈N

*2.* limn→∞an = 0

*Allora la serie è convergente.*

*7.4. CONVERGENZA ASSOLUTA*

### 7.4 Convergenza assoluta

**Definizione 7.12.** *Una serie* �∞ n=1 an *si dice assolutamente convergente se la serie dei valori* *assoluti* �∞ n=1 \|an\| *è convergente.*

**Teorema 7.13.** *Se una serie è assolutamente convergente, allora è anche convergente.*

*Dimostrazione.* Sia �∞ n=1 an una serie assolutamente convergente. Definiamo:

a+ n = max{an, 0} (7.36)

![Formula, read automatically: a− n = max{−an, 0}](images/40116936c144.webp)

(7.37)

Allora an = a+ n e \|an\| = a+ n . Poiché 0 ≤a+

![Formula, read automatically: n −a− n + a− n ≤\|an\| e 0 ≤a− n ≤\|an\|, e �∞ n=1 \|an\| è](images/1c7e2fadb3db.webp)

convergente, per il criterio del confronto anche �∞ n e �∞ n sono convergenti.

n=1 a+ n=1 a−

Quindi:

![Formula, read automatically: ∞ ∞ � an = �(a+ n )](images/c71cae03562a.webp)

![Formula, read automatically: n −a−](images/d61c6ac58c5f.webp)

(7.38) n=1 n=1

![Formula, read automatically: = � a+ n ∞ ∞](images/ad9676966c85.webp)

![Formula, read automatically: n − � a−](images/7868aae2303a.webp)

(7.39) n=1 n=1

Poiché entrambe le serie a destra sono convergenti, anche �∞ n=1 an è convergente.

### Capitolo 8

## Calcolo integrale per funzioni di una variabile reale

### 8.1 Integrale di Cauchy-Riemann

**Definizione 8.1.** *Una partizione di un intervallo* \[a, b\] *è un insieme finito di punti* P = {x0, x1, . . . , xn}

![Formula, read automatically: tali che a = x0 \< x1 \< . . . \< xn = b.](images/c4f9646353d4.webp)

**Definizione 8.2.** *L’ampiezza di una partizione* P = {x0, x1, . . . , xn} *è il massimo tra le lunghezze* *dei sottointervalli:*

![Formula, read automatically: \|P\| = max (xi −xi−1) i=1,...,n](images/29ec465696d7.webp)

(8.1)

**Definizione 8.3.** *Una partizione puntata di un intervallo* \[a, b\] *è una coppia* (P, ξ) *dove* P = {x0, x1, . . . , xn} *è una partizione di* \[a, b\] *e* ξ = (ξ1, . . . , ξn) *è una* n*-upla di punti tali che* ξi ∈

![Formula, read automatically: \[xi−1, xi\] per ogni i = 1, . . . , n.](images/6c593f26ef5b.webp)

**Definizione 8.4.** *Data una funzione* f : \[a, b\] →R *e una partizione puntata* (P, ξ) *di* \[a, b\]*, la* *somma di Cauchy (o somma di Riemann) associata è:*

![Formula, read automatically: S(f, P, ξ) = � f(ξi) · (xi −xi−1) n](images/7d2c3bd61c70.webp)

(8.2) i=1

**Definizione 8.5.** *Una funzione* f : \[a, b\] →R *si dice integrabile secondo Cauchy-Riemann se* *esiste un numero* I ∈R *tale che per ogni* ε \> 0 *esiste* δ \> 0 *tale che per ogni partizione puntata* (P, ξ) *con* \|P\| \< δ *si ha:*

![Formula, read automatically: \|S(f, P, ξ) −I\| \< ε](images/13e0d517001b.webp)

(8.3)

*Il numero* I *si chiama integrale di* f *su* \[a, b\] *e si indica con* �b

![Formula, read automatically: a f(x) dx.](images/f1a81c882347.webp)

### 8.2 Classi di funzioni integrabili

**Teorema 8.6.** *Ogni funzione continua* f : \[a, b\] →R *è integrabile secondo Cauchy-Riemann.*

**Teorema 8.7.** *Ogni funzione monotona* f : \[a, b\] →R *è integrabile secondo Cauchy-Riemann.*

**Teorema 8.8.** *Ogni funzione limitata* f : \[a, b\] →R *che è continua tranne che in un numero* *finito di punti è integrabile secondo Cauchy-Riemann.*

### 8.3 Proprietà dell’integrale

**Teorema 8.9** (Linearità dell’integrale)**.** *Siano* f, g : \[a, b\] →R *due funzioni integrabili e sia* c ∈R*. Allora:*

�b �b �b \[f(x) + g(x)\] dx = f(x) dx + g(x) dx (8.4) a a a �b

![Formula, read automatically: a c · f(x) dx = c · f(x) dx �b a](images/10d0915c97a8.webp)

(8.5)

**Teorema 8.10** (Additività rispetto all’intervallo)**.** *Sia* f : \[a, c\] →R *una funzione integrabile,* *con* a \< b \< c*. Allora* f *è integrabile anche sugli intervalli* \[a, b\] *e* \[b, c\]*, e:*

�c

![Formula, read automatically: a f(x) dx = f(x) dx + f(x) dx �b a �c b](images/d28ef736ee74.webp)

(8.6)

**Teorema 8.11** (Monotonia dell’integrale)**.** *Siano* f, g : \[a, b\] →R *due funzioni integrabili tali* *che* f(x) ≤g(x) *per ogni* x ∈\[a, b\]*. Allora:*

�b

![Formula, read automatically: a f(x) dx ≤ g(x) dx �b a](images/d8e2caa24993.webp)

(8.7)

**Teorema 8.12** (Integrabilità del modulo)**.** *Se* f : \[a, b\] →R *è integrabile, allora anche* \|f\| : \[a, b\] →R *è integrabile.*

**Teorema 8.13** (Teorema della media integrale)**.** *Sia* f : \[a, b\] →R *una funzione continua.* *Allora esiste un punto* c ∈\[a, b\] *tale che:*

�b

![Formula, read automatically: a f(x) dx = f(c) · (b −a)](images/7834f3b64b1a.webp)

(8.8)

*Dimostrazione.* Poiché f è continua su \[a, b\], per il teorema di Weierstrass esistono m, M ∈R tali che m ≤f(x) ≤M per ogni x ∈\[a, b\], dove m = minx∈\[a,b\] f(x) e M = maxx∈\[a,b\] f(x).

Per la monotonia dell’integrale:

![Formula, read automatically: m · (b −a) = m dx ≤ f(x) dx ≤ M dx = M · (b −a) �b �b a a �b a](images/00d23be69777.webp)

(8.9)

Quindi:

![Formula, read automatically: m ≤ 1 �b b −a a f(x) dx ≤M](images/700e9d293c27.webp)

(8.10)

Poniamo µ = 1 �b b−a a f(x) dx. Per il teorema dei valori intermedi, esiste c ∈\[a, b\] tale che f(c) = µ, cioè:

![Formula, read automatically: 1 �b b −a a f(x) dx](images/bcea6779af65.webp)

f(c) = (8.11)

Da cui:

�b

![Formula, read automatically: a f(x) dx = f(c) · (b −a)](images/28cdb6ce3fcb.webp)

(8.12) *8.4. CALCOLO DELL’INTEGRALE*

### 8.4 Calcolo dell’integrale

**Definizione 8.14.** *Una funzione* F : \[a, b\] →R *si dice primitiva di* f : \[a, b\] →R *se* F *è* *derivabile in* (a, b) *e* F ′(x) = f(x) *per ogni* x ∈(a, b)*.*

**Teorema 8.15.** *Se* F1 *e* F2 *sono due primitive della stessa funzione* f *su un intervallo* \[a, b\]*,* *allora esiste una costante* C ∈R *tale che* F2(x) = F1(x) + C *per ogni* x ∈\[a, b\]*.*

*Dimostrazione.* Sia φ(x) = F2(x) −F1(x). Allora φ′(x) = F ′ 1(x) = f(x) −f(x) = 0 per

![Formula, read automatically: 2(x) −F ′](images/5c2c77e568c6.webp)

ogni x ∈(a, b).

Per il teorema di Lagrange, se x1, x2 ∈\[a, b\] con x1 \< x2, esiste c ∈(x1, x2) tale che:

φ(x2) −φ(x1) = φ′(c) · (x2 −x1) = 0 · (x2 −x1) = 0 (8.13)

Quindi φ(x2) = φ(x1) per ogni x1, x2 ∈\[a, b\], il che significa che φ è costante su \[a, b\], cioè esiste C ∈R tale che φ(x) = C per ogni x ∈\[a, b\].

Pertanto, F2(x) = F1(x) + C per ogni x ∈\[a, b\].

**Teorema 8.16** (Teorema fondamentale del calcolo - Prima forma)**.** *Sia* f : \[a, b\] →R *una* *funzione continua e sia* F *una sua primitiva. Allora:*

�b

![Formula, read automatically: a f(x) dx = F(b) −F(a)](images/9de86e343ccf.webp)

(8.14)

*Dimostrazione.* Sia P = {x0, x1, . . . , xn} una partizione di \[a, b\] con a = x0 \< x1 \< . . . \< xn = b. Per il teorema della media integrale, per ogni i = 1, . . . , n esiste ξi ∈\[xi−1, xi\] tale che:

![Formula, read automatically: �xi](images/ba7f3b018761.webp)

![Formula, read automatically: xi−1 f(x) dx = f(ξi) · (xi −xi−1)](images/118ae613dbfb.webp)

(8.15)

Quindi:

�b

![Formula, read automatically: a f(x) dx = � f(x) dx n �xi i=1 xi−1](images/d6b8b6a0c9ea.webp)

(8.16)

![Formula, read automatically: = � f(ξi) · (xi −xi−1) n](images/152385fee58f.webp)

(8.17) i=1

D’altra parte, per il teorema di Lagrange, per ogni i = 1, . . . , n esiste ηi ∈(xi−1, xi) tale che:

![Formula, read automatically: F(xi) −F(xi−1) = F ′(ηi) · (xi −xi−1) = f(ηi) · (xi −xi−1)](images/54e32d50010c.webp)

(8.18)

Sommando su tutti gli intervalli:

![Formula, read automatically: F(b) −F(a) = �\[F(xi) −F(xi−1)\] n](images/7a44ebae21bc.webp)

(8.19) i=1

![Formula, read automatically: = � f(ηi) · (xi −xi−1) n](images/d3928bf1594f.webp)

(8.20) i=1

Poiché f è continua, per \|P\| →0 si ha:

n n lim � f(ξi) · (xi −xi−1) = lim �

![Formula, read automatically: f(ηi) · (xi −xi−1)](images/cad6a92291b7.webp)

(8.21)

![Formula, read automatically: \|P\|→0](images/e309490d74cc.webp)

![Formula, read automatically: \|P\|→0](images/f25393d3b9bd.webp)

i=1 i=1

Quindi:

�b

![Formula, read automatically: a f(x) dx = F(b) −F(a)](images/9de86e343ccf.webp)

(8.22)

**Definizione 8.17** (Funzione integrale)**.** *Sia* f : \[a, b\] →R *una funzione integrabile. La funzione* *integrale di* f *è la funzione* F : \[a, b\] →R *definita da:*

�x

F(x) = f(t) dt (8.23) a

**Teorema 8.18** (Teorema fondamentale del calcolo - Seconda forma)**.** *Sia* f : \[a, b\] →R *una* *funzione continua e sia* F *la sua funzione integrale. Allora* F *è derivabile in* (a, b) *e* F ′(x) = f(x) *per ogni* x ∈(a, b)*.*

### 8.5 Metodi di integrazione

**Teorema 8.19** (Integrazione per parti)**.** *Siano* u, v : \[a, b\] →R *due funzioni derivabili con* *derivate continue. Allora:*

�b

![Formula, read automatically: a − u′(x)v(x) dx �b a](images/54fc5fde6829.webp)

u(x)v′(x) dx = \[u(x)v(x)\]b (8.24) a *dove* \[u(x)v(x)\]b a = u(b)v(b) −u(a)v(a)*.*

**Teorema 8.20** (Integrazione per sostituzione)**.** *Sia* f : \[a, b\] →R *una funzione continua e sia* φ : \[α, β\] →\[a, b\] *una funzione derivabile con derivata continua, tale che* φ(α) = a *e* φ(β) = b*.* *Allora:*

�b

![Formula, read automatically: a f(x) dx = f(φ(t)) · φ′(t) dt �β α](images/d3837c41aaba.webp)

(8.25)

### 8.6 Integrali generalizzati

**Definizione 8.21.** *Sia* f : \[a, +∞) →R *una funzione localmente integrabile, cioè integrabile su* *ogni intervallo* \[a, c\] *con* c \> a*. Si definisce l’integrale improprio di prima specie di* f *come:*

![Formula, read automatically: �+∞](images/7a25eec1f1c1.webp)

![Formula, read automatically: c→+∞ a �c](images/728ecb4bc36f.webp)

f(x) dx = lim f(x) dx (8.26) a *se tale limite esiste finito.*

**Definizione 8.22.** *Sia* f : (a, b\] →R *una funzione localmente integrabile, cioè integrabile su* *ogni intervallo* \[c, b\] *con* c \> a*. Si definisce l’integrale improprio di seconda specie di* f *come:*

�b

![Formula, read automatically: c→a+ c �b](images/1fcf5ebea7be.webp)

f(x) dx = lim f(x) dx (8.27) a *se tale limite esiste finito.*

**Definizione 8.23.** *Un integrale improprio si dice assolutamente convergente se l’integrale im-* *proprio del valore assoluto della funzione è convergente.*

**Teorema 8.24.** *Se un integrale improprio è assolutamente convergente, allora è anche conver-* *gente.*

**Teorema 8.25** (Integrabilità di 1 tα )**.** *Sia* α \> 0*. Allora:*

*1. L’integrale* �+∞ 1 1 tα dt *converge se e solo se* α \> 1*.*

*2. L’integrale* �1 1 0 tα dt *converge se e solo se* α \< 1*.*

*8.6. INTEGRALI GENERALIZZATI*

*Dimostrazione.* Per il primo punto, calcoliamo:

![Formula, read automatically: �c 1 �c 1 tα dt = 1 t−α dt](images/aa6b4b630440.webp)

(8.28)

![Formula, read automatically: �t−α+1 �c](images/6160e9dae051.webp)

= (8.29) −α + 1 1 = c−α+1 −1 (8.30) −α + 1 = 1 −c−α+1 (8.31)

![Formula, read automatically: α −1](images/f173b8951012.webp)

Se α \> 1, allora −α + 1 \< 0 e limc→+∞c−α+1 = 0. Quindi:

�c 1 1

![Formula, read automatically: c→+∞ 1 tα dt = α −1](images/14411bef74e0.webp)

lim (8.32)

Se α ≤1, allora −α + 1 ≥0 e limc→+∞c−α+1 = +∞(se α \< 1) o limc→+∞c−α+1 = 1 (se α = 1). In entrambi i casi, l’integrale diverge.

La dimostrazione del secondo punto è analoga.

**Teorema 8.26** (Criterio del confronto per integrali impropri)**.** *Siano* f, g : \[a, +∞) →R *due* *funzioni tali che* 0 ≤f(x) ≤g(x) *per ogni* x ≥a*.*

*1. Se* �+∞ a g(x) dx *converge, allora anche* �+∞ a f(x) dx *converge.*

*2. Se* �+∞ a f(x) dx *diverge, allora anche* �+∞ a g(x) dx *diverge.*

**Teorema 8.27** (Criterio asintotico del confronto per integrali impropri)**.** *Siano* f, g : \[a, +∞) → R *due funzioni tali che* f(x), g(x) \> 0 *per ogni* x ≥a*. Se esiste* limx→+∞ f(x)

![Formula, read automatically: g(x) = L con 0 \< L \<](images/24f0935101a3.webp)

+∞*, allora gli integrali* �+∞

![Formula, read automatically: a f(x) dx e �+∞](images/aef29579a700.webp)

a g(x) dx *hanno lo stesso carattere, cioè o convergono* *entrambi o divergono entrambi.*

**Teorema 8.28** (Criterio integrale per le serie)**.** *Sia* f : \[1, +∞) →R *una funzione continua e* *decrescente tale che* f(n) = an *per ogni* n ∈N*. Allora la serie* �∞ n=1 an *e l’integrale* �+∞

![Formula, read automatically: 1 f(x) dx](images/712db29cc9e4.webp)

*hanno lo stesso carattere, cioè o convergono entrambi o divergono entrambi.*

### Capitolo 9

## Equazioni differenziali del primo ordine

### 9.1 Introduzione

**Definizione 9.1.** *Un’equazione differenziale ordinaria del primo ordine è un’equazione del tipo:*

![Formula, read automatically: y′ = f(x, y)](images/5872f4120a3b.webp)

(9.1) *dove* f : D →R *è una funzione definita su un dominio* D ⊆R2*.*

**Definizione 9.2.** *Una soluzione dell’equazione differenziale* y′ = f(x, y) *su un intervallo* I *è* *una funzione derivabile* φ : I →R *tale che:*

*1. Per ogni* x ∈I*, il punto* (x, φ(x)) *appartiene al dominio* D *di* f*.*

*2. Per ogni* x ∈I*, si ha* φ′(x) = f(x, φ(x))*.*

**Definizione 9.3.** *Si chiama problema di Cauchy il problema di trovare una soluzione* φ : I →R *dell’equazione differenziale* y′ = f(x, y) *che soddisfi la condizione iniziale* φ(x0) = y0*, dove* (x0, y0) ∈D *è un punto fissato.*

### 9.2 Equazioni a variabili separabili

**Definizione 9.4.** *Un’equazione differenziale del tipo:*

![Formula, read automatically: y′ = g(x) · h(y)](images/03e41d62e39f.webp)

(9.2) *dove* g : I →R *e* h : J →R *sono funzioni continue, si dice a variabili separabili.*

**Teorema 9.5.** *Le soluzioni di un’equazione a variabili separabili* y′ = g(x) · h(y) *sono:*

*1. Le funzioni costanti* y(x) ≡c *dove* c *è tale che* h(c) = 0*.*

*2. Le funzioni* φ : I →R *che soddisfano:*

![Formula, read automatically: � 1 � h(y) dy = g(x) dx + C](images/661b1dd1752d.webp)

(9.3) *dove* C *è una costante arbitraria.*

*CAPITOLO 9. EQUAZIONI DIFFERENZIALI DEL PRIMO ORDINE*

### 9.3 Equazioni lineari del primo ordine

**Definizione 9.6.** *Un’equazione differenziale del tipo:*

![Formula, read automatically: y′ + a(x) · y = b(x)](images/f3b0a683e139.webp)

(9.4) *dove* a, b : I →R *sono funzioni continue, si dice lineare del primo ordine.*

**Teorema 9.7.** *Le soluzioni dell’equazione lineare del primo ordine* y′ + a(x) · y = b(x) *sono le* *funzioni:*

![Formula, read automatically: y(x) = e−A(x) �� b(x)eA(x) dx + C�](images/3109510e925a.webp)

(9.5) *dove* A(x) = � a(x) dx *è una primitiva di* a(x) *e* C *è una costante arbitraria.*

### 9.4 Equazioni lineari del secondo ordine a coefficienti costanti

**Definizione 9.8.** *Un’equazione differenziale del tipo:*

![Formula, read automatically: ay′′ + by′ + cy = 0](images/c85b911e5f19.webp)

(9.6) *dove* a, b, c ∈R *sono costanti con* a̸ = 0*, si dice lineare del secondo ordine a coefficienti costanti* *omogenea.*

**Teorema 9.9.** *Le soluzioni dell’equazione lineare del secondo ordine a coefficienti costanti omo-* *genea* ay′′ + by′ + cy = 0 *dipendono dalle radici del polinomio caratteristico* P(r) = ar2 + br + c*:*

*1. Se* P(r) *ha due radici reali e distinte* r1̸ = r2*, le soluzioni sono:*

![Formula, read automatically: y(x) = C1er1x + C2er2x](images/3abaf5b552cf.webp)

(9.7) *dove* C1, C2 ∈R *sono costanti arbitrarie.*

*2. Se* P(r) *ha una radice reale doppia* r1 = r2 = r*, le soluzioni sono:*

y(x) = (C1 + C2x)erx (9.8) *dove* C1, C2 ∈R *sono costanti arbitrarie.*

*3. Se* P(r) *ha due radici complesse coniugate* r1,2 = α ± iβ *con* β̸ = 0*, le soluzioni sono:*

y(x) = eαx(C1 cos(βx) + C2 sin(βx)) (9.9) *dove* C1, C2 ∈R *sono costanti arbitrarie.*

### Capitolo 10

## Cenni su alcune generalizzazioni dell’Analisi

### 10.1 Calcolo differenziale in più variabili

**Definizione 10.1.** *Lo spazio* Rn *è l’insieme delle* n*-uple ordinate di numeri reali:*

![Formula, read automatically: Rn = {(x1, x2, . . . , xn) : xi ∈R per ogni i = 1, 2, . . . , n}](images/83476f933579.webp)

(10.1)

**Definizione 10.2.** *La norma euclidea di un vettore* x = (x1, x2, . . . , xn) ∈Rn *è:*

![Formula, read automatically: ∥x∥= �x2 2 + . . . + x2n](images/53e88faaa1e7.webp)

1 + x2 (10.2)

**Definizione 10.3.** *Siano* A ⊆Rn *un insieme aperto,* f : A →R *una funzione e* x0 ∈A*. Si dice* *che* f *ha limite* L ∈R *per* x *che tende a* x0*, e si scrive:*

lim f(x) = L (10.3)

![Formula, read automatically: x→x0](images/aebb99e950ea.webp)

*se per ogni* ε \> 0 *esiste* δ \> 0 *tale che per ogni* x ∈A *con* 0 \< ∥x −x0∥\< δ *si ha* \|f(x) −L\| \< ε*.*

**Definizione 10.4.** *Siano* A ⊆Rn *un insieme aperto,* f : A →R *una funzione e* x0 ∈A*. Si dice* *che* f *è continua in* x0 *se:*

lim f(x) = f(x0) (10.4)

![Formula, read automatically: x→x0](images/bf544736b498.webp)

**Definizione 10.5.** *Siano* A ⊆Rn *un insieme aperto,* f : A →R *una funzione e* x0 =

![Formula, read automatically: (x1 0, . . . , xn](images/f3fa88c10b55.webp)

0, x2 0) ∈A*. La derivata parziale di* f *rispetto alla* i*-esima variabile nel punto* x0*,* *indicata con* ∂f ∂xi (x0)*, è il limite (se esiste):*

f(x1 0

![Formula, read automatically: 0, . . . , xi−1, xi0 + h, xi+1 0) −f(x0) 0 , . . . , xn h](images/824748467f0a.webp)

![Formula, read automatically: ∂f ∂xi h→0](images/1d8da970a0bb.webp)

(x0) = lim (10.5)

**Definizione 10.6.** *Siano* A ⊆Rn *un insieme aperto e* f : A →R *una funzione. Il gradiente di* f *nel punto* x0 ∈A*, indicato con* ∇f(x0)*, è il vettore delle derivate parziali:*

![Formula, read automatically: �∂f (x0), ∂f (x0), . . . , ∂f (x0)� ∂x1 ∂x2 ∂xn](images/6329b278a546.webp)

∇f(x0) = (10.6)
