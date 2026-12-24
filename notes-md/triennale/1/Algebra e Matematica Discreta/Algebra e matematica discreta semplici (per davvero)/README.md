---
title: "Algebra e matematica discreta semplici (per davvero)"
lang: it
pages: 51
---

# Algebra e matematica discreta semplici (per davvero)

## Algebra e Matematica Discreta Semplici (per davvero)

Gabriel Rovesti 20 aprile 2025

## Prefazione

Questi appunti coprono gli argomenti trattati nel corso di Algebra e Matematica Discreta per il Corso di Laurea in Informatica. Il documento è diviso in due parti principali:

- La prima parte tratta l’Algebra, dove verranno affrontati argomenti come numeri complessi, congruenze, polinomi, matrici, spazi vettoriali, determinanti e autosistemi.
- La seconda parte tratta la Matematica Discreta, dove verranno affrontati argomenti come teoria dei grafi, combinatoria e relazioni di ricorrenza.

Questi appunti sono progettati per servire come guida allo studio, fornendo una presentazione formale e completa degli argomenti trattati nel corso.

### Parte I

## Algebra

### Capitolo 1

## Numeri complessi

### 1.1 Definizione e rappresentazione

**Definizione 1.1.** Un numero complesso è un numero che può essere espresso nella forma a + bi dove a e b sono numeri reali e i è l’unità immaginaria che soddisfa i2 = −1.

- a è detto parte reale del numero complesso e si indica con ℜ(z).
- b è detto parte immaginaria del numero complesso e si indica con ℑ(z).

**Definizione 1.2.** L’insieme dei numeri complessi, indicato con C, è l’insieme di tutte le espressioni della forma a + bi con a, b ∈R.

#### 1.1.1 Rappresentazione geometrica

Un numero complesso z = a + bi può essere rappresentato come un punto (a, b) nel piano cartesiano, chiamato piano complesso:

- L’asse x rappresenta la parte reale.
- L’asse y rappresenta la parte immaginaria.

#### 1.1.2 Forma polare

Un numero complesso z = a + bi può essere scritto in forma polare come:

z = r(cos θ + i sin θ) = reiθ dove:

- r = \|z\| = a2 + b2 è il modulo di z.
- θ = arg(z) è l’argomento di z, cioè l’angolo che il vettore da origine a z forma con l’asse reale positivo.

### 1.2 Operazioni con i numeri complessi

#### 1.2.1 Operazioni algebriche

Siano z1 = a + bi e z2 = c + di due numeri complessi. Le operazioni fondamentali sono:

- Somma: z1 + z2 = (a + c) + (b + d)i
- Sottrazione: z1 −z2 = (a −c) + (b −d)i
- Prodotto: z1 · z2 = (ac −bd) + (ad + bc)i
- Divisione: z1 c2+d2 + bc−ad z2 = ac+bd c2+d2 i per z2̸ = 0

*CAPITOLO 1. NUMERI COMPLESSI*

#### 1.2.2 Coniugato di un numero complesso

**Definizione 1.3.** Il coniugato di un numero complesso z = a + bi è z = a −bi.

**Teorema 1.1.** *Per ogni numero complesso* z*:*

![Formula, read automatically: • z · z = \|z\|2](images/606e0fb53ef4.webp)

- z1 + z2 = z1 + z2
- z1 · z2 = z1 · z2

#### 1.2.3 Modulo di un numero complesso

**Definizione 1.4.** Il modulo di un numero complesso z = a + bi è \|z\| = a2 + b2.

**Teorema 1.2.** *Per ogni numero complesso* z1, z2*:*

![Formula, read automatically: • \|z1 · z2\| = \|z1\| · \|z2\|](images/ca2c6821bb2c.webp)

- \|z1 + z2\| ≤\|z1\| + \|z2\| *(disuguaglianza triangolare)*

### 1.3 Formula di Eulero e applicazioni

**Teorema 1.3** (Formula di Eulero)**.** *Per ogni angolo* θ *in radianti:*

eiθ = cos θ + i sin θ

**Corollario 1.1.** *Per* θ = π*, otteniamo l’identità di Eulero:*

eiπ + 1 = 0

**Teorema 1.4.** *Per ogni numero complesso in forma polare* z = reiθ*:*

![Formula, read automatically: • zn = rneinθ](images/4b5f3be3478d.webp)

- *L’equazione* zn = w *ha esattamente* n *soluzioni distinte date da:*

![Formula, read automatically: zk = n �\|w\| · ei( arg(w)+2πk](images/657829c6dcd6.webp)

n )

![Formula, read automatically: per k = 0, 1, 2, . . . , n −1.](images/94409aadf3ab.webp)

### Capitolo 2

## Polinomi

### 2.1 Definizioni e proprietà di base

**Definizione 2.1.** Un polinomio in una variabile x a coefficienti in un campo K è un’espressione della forma:

![Formula, read automatically: P(x) = anxn + an−1xn−1 + · · · + a1x + a0](images/11d856ac4c91.webp)

![Formula, read automatically: dove a0, a1, . . . , an ∈K e an̸ = 0.](images/05bc206f78d6.webp)

- n è il grado del polinomio, indicato con deg(P).
- an è il coefficiente direttivo.
- a0 è il termine noto.

**Definizione 2.2.** L’insieme di tutti i polinomi a coefficienti in K si indica con K\[x\].

#### 2.1.1 Operazioni sui polinomi

Siano P(x) = �n

![Formula, read automatically: i=0 aixi e Q(x) = �m](images/fdf14414862c.webp)

j=0 bjxj due polinomi:

- Somma: P(x) + Q(x) = �max(n,m) k=0 (ak + bk)xk, dove ak = 0 per k \> n e bk = 0 per k \> m.
- Prodotto: P(x) · Q(x) = �n+m

![Formula, read automatically: k=0 ckxk, dove ck = �i+j=k aibj.](images/95d5a1a52146.webp)

**Teorema 2.1.** *Siano* P(x) *e* Q(x) *due polinomi non nulli:*

- deg(P + Q) ≤max(deg(P), deg(Q))
- deg(P · Q) = deg(P) + deg(Q)

### 2.2 Divisione tra polinomi

**Teorema 2.2** (Algoritmo della divisione)**.** *Dati due polinomi* P(x) *e* Q(x) *con* Q(x)̸ = 0*, esistono* *unici polinomi* S(x) *e* R(x) *tali che:*

P(x) = Q(x) · S(x) + R(x) *dove* R(x) = 0 *oppure* deg(R) \< deg(Q)*.*

**Definizione 2.3.** Se R(x) = 0, si dice che Q(x) divide P(x), o che P(x) è divisibile per Q(x), e si scrive Q(x)\|P(x).

*CAPITOLO 2. POLINOMI*

#### 2.2.1 Regola di Ruffini

**Teorema 2.3** (Teorema del resto)**.** *Il resto della divisione di un polinomio* P(x) *per* (x −a) *è* P(a)*.*

**Corollario 2.1.** a *è una radice di* P(x) *se e solo se* (x −a) *divide* P(x)*.*

**Teorema 2.4** (Regola di Ruffini)**.** *Per dividere un polinomio* P(x) = anxn +· · ·+a1x+a0 *per* (x−a)*,* *si procede come segue:*

*1. Si scrivono in sequenza i coefficienti di* P(x)*:* an, an−1, . . . , a1, a0*.*

*2. Si moltiplica il primo coefficiente per* a *e si somma al secondo:* a · an + an−1 = bn−1*.*

*3. Si continua moltiplicando ogni risultato ottenuto per* a *e sommandolo al coefficiente successivo.*

*4. L’ultimo valore ottenuto è il resto* R*, e i valori precedenti sono i coefficienti del quoziente.*

### 2.3 Radici e fattorizzazione

**Definizione 2.4.** Un numero a ∈K è detto radice o zero di un polinomio P(x) se P(a) = 0.

**Teorema 2.5.** *Un polinomio di grado* n *ha al più* n *radici distinte.*

**Teorema 2.6** (Teorema fondamentale dell’algebra)**.** *Ogni polinomio non costante a coefficienti com-* *plessi ha almeno una radice complessa.*

**Corollario 2.2.** *Ogni polinomio* P(x) *di grado* n ≥1 *a coefficienti complessi può essere fattorizzato* *come:*

![Formula, read automatically: P(x) = an(x −r1)(x −r2) · · · (x −rn)](images/fab750207470.webp)

*dove* r1, r2, . . . , rn *sono le radici di* P(x) *(non necessariamente distinte).*

#### 2.3.1 Polinomi irriducibili

**Definizione 2.5.** Un polinomio P(x) a coefficienti in un campo K si dice irriducibile su K se non può essere espresso come prodotto di polinomi di grado inferiore a coefficienti in K.

**Teorema 2.7.** *Ogni polinomio a coefficienti in un campo* K *può essere espresso in modo unico (a* *meno di fattori costanti) come prodotto di polinomi irriducibili su* K*.*

**Teorema 2.8.** *Sui numeri reali, i polinomi irriducibili sono solo di primo o secondo grado.*

#### 2.3.2 Molteplicità di una radice

**Definizione 2.6.** Se un polinomio P(x) può essere scritto come P(x) = (x−a)m·Q(x) dove Q(a)̸ = 0, allora a è una radice di P(x) con molteplicità m.

### 2.4 Polinomi a coefficienti reali

**Teorema 2.9.** *Se* P(x) *è un polinomio a coefficienti reali e* a + bi *(con* b̸ = 0*) è una sua radice, allora* *anche* a −bi *è una radice.*

**Corollario 2.3.** *Ogni polinomio a coefficienti reali di grado dispari ha almeno una radice reale.*

**Teorema 2.10.** *Un polinomio di secondo grado* ax2 + bx + c *con* a̸ = 0 *e a coefficienti reali ha:*

- *Due radici reali distinte se* ∆= b2 −4ac \> 0
- *Una radice reale doppia se* ∆= 0
- *Due radici complesse coniugate se* ∆\< 0 *dove* ∆*è detto discriminante.*

### Capitolo 3

## Congruenze

### 3.1 Divisibilità e MCD

**Definizione 3.1.** Dati a, b ∈Z con b̸ = 0, si dice che b divide a (in simboli b\|a) se esiste c ∈Z tale che a = bc.

**Definizione 3.2.** Dati a, b ∈Z non entrambi nulli, si dice Massimo Comun Divisore di a e b, indicato con MCD(a, b), il più grande intero positivo che divide sia a che b.

**Teorema 3.1** (Identità di Bézout)**.** *Dati* a, b ∈Z*, sia* d = *MCD*(a, b)*. Allora esistono* m, n ∈Z *tali* *che:*

![Formula, read automatically: d = m · a + n · b](images/3e92c4fecdd2.webp)

### 3.2 Congruenza modulo n

**Definizione 3.3.** Dati a, b ∈Z e n ∈N con n \> 0, si dice che a è congruente a b modulo n (in simboli a ≡b mod n) se n\|(a −b), cioè se a e b danno lo stesso resto quando divisi per n.

**Esempio 3.1.** 17 ≡2 mod 5 perché 17 = 3 · 5 + 2 e 2 = 0 · 5 + 2.

**Proposizione 3.1.** *La relazione di congruenza modulo* n *è una relazione di equivalenza, cioè gode* *delle proprietà:*

- *Riflessiva:* a ≡a mod n
- *Simmetrica: se* a ≡b mod n *allora* b ≡a mod n
- *Transitiva: se* a ≡b mod n *e* b ≡c mod n *allora* a ≡c mod n

#### 3.2.1 Sistemi di congruenze

**Teorema 3.2.** *Sia data l’equazione* ax ≡b mod n *e sia* d = *MCD*(a, n)*:*

- *L’equazione ha soluzioni se e solo se* d\|b
- *Se ha soluzioni, allora per l’identità di Bézout* d = αa + βn *e* b = dq*. Quindi* x0 = b dα *è una* *soluzione.*
- *L’insieme di tutte le soluzioni è* x = x0 + k n d *al variare di* k ∈Z*.*

**Teorema 3.3** (Teorema cinese del resto)**.** *Sia dato il sistema di congruenze:*

a1x ≡b1 mod n1 *...*

![Formula, read automatically: akx ≡bk mod nk](images/34b39a48b4c3.webp)

*Una condizione sufficiente perché il sistema abbia soluzioni è che* n1, n2, . . . , nk *siano a due a* *due coprimi. In tal caso, tutte le soluzioni appartengono alla stessa classe di congruenza modulo*

![Formula, read automatically: n1 · n2 · . . . · nk.](images/87d075a84310.webp)

*CAPITOLO 3. CONGRUENZE*

#### 3.2.2 Metodi di risoluzione

**Teorema di Newton**

Per risolvere un sistema di congruenze del tipo:

x ≡b1 mod n1 x ≡b2 mod n2

Si procede ponendo x1 = b1 e x2 = x1 + t2n1, e si risolve l’equazione n1t2 ≡(b2 −b1) mod n2 per trovare t2. Quindi x2 è la soluzione cercata.

**Metodo di Lagrange**

Per risolvere un sistema di congruenze del tipo:

x ≡b1 mod n1 x ≡b2 mod n2

Se 1 = α1n1 + α2n2, allora z = b2α1n1 + b1α2n2 è una soluzione.

#### 3.2.3 Semplificazione di congruenze

Data la congruenza ax ≡b mod n con d = MCD(a, n), possiamo semplificarla come:

![Formula, read automatically: a dx ≡b mod n d d](images/96a5026942e6.webp)

Se una soluzione è c, allora la congruenza equivalente è x ≡c mod n d.

### Capitolo 4

## Matrici

### 4.1 Definizione e notazioni

**Definizione 4.1.** Una matrice A di dimensione m × n è una tabella rettangolare di elementi disposti in m righe e n colonne. Se m = n, la matrice si dice quadrata di ordine n.

**Definizione 4.2.** La matrice identità di ordine n, indicata con In, è una matrice quadrata con elementi

![Formula, read automatically: aii = 1 per i = 1, 2, . . . , n e aij = 0 per i̸ = j.](images/ac93dc1790d9.webp)

Indicheremo con ei l’i-esima colonna della matrice identità.

### 4.2 Operazioni con le matrici

#### 4.2.1 Somma di matrici

Date due matrici A e B di dimensione m × n, la loro somma A + B è una matrice di dimensione m × n i cui elementi sono la somma degli elementi corrispondenti di A e B:

![Formula, read automatically: (A + B)ij = Aij + Bij](images/1fc021f6178f.webp)

#### 4.2.2 Prodotto per uno scalare

Dato uno scalare α e una matrice A di dimensione m × n, il prodotto αA è una matrice di dimensione m × n i cui elementi sono il prodotto di α per gli elementi corrispondenti di A:

![Formula, read automatically: (αA)ij = α · Aij](images/9d7136af7115.webp)

#### 4.2.3 Prodotto di matrici

Date due matrici A di dimensione m × n e B di dimensione n × p, il loro prodotto AB è una matrice di dimensione m × p i cui elementi sono:

![Formula, read automatically: (AB)ij = � Aik · Bkj n](images/a65e2ecc7131.webp)

k=1

### 4.3 Proprietà delle matrici

#### 4.3.1 Proprietà algebriche di base

![Formula, read automatically: • αA = Aα](images/24106180aae5.webp)

- 1A = A
- 0A = **0**

*CAPITOLO 4. MATRICI*

- (αβ)A = α(βA)
- (−1)A = −A

#### 4.3.2 Proprietà della somma

- (A + B) + C = A + (B + C)
- A + B = B + A
- A + **0** = A
- A + (−A) = **0**
- α(A + B) = αA + αB

![Formula, read automatically: • (α + β)A = αA + βA](images/2ada8d087e63.webp)

#### 4.3.3 Proprietà del prodotto

- (AB)C = A(BC)
- **0**A = **0**
- Se A è quadrata di ordine n, allora InA = A = AIn
- A(B + C) = AB + AC

![Formula, read automatically: • (A + B)C = AC + BC](images/fa2e064906f9.webp)

- α(AB) = (αA)B = A(αB)

### 4.4 Matrici trasposte e coniugate

**Definizione 4.3.** La trasposta di una matrice A di dimensione m×n è una matrice AT di dimensione n × m i cui elementi sono AT

![Formula, read automatically: ij = Aji.](images/a7bebd48097f.webp)

**Definizione 4.4.** La coniugata di una matrice A di dimensione m × n è una matrice A i cui elementi sono Aij = Aij, dove Aij è il coniugato complesso di Aij.

**Definizione 4.5.** La trasposta coniugata (o hermitiana) di una matrice A è indicata con AH = AT .

#### 4.4.1 Proprietà delle trasposte e coniugate

![Formula, read automatically: • αAT = (αA)T](images/5ebdad6da132.webp)

![Formula, read automatically: • (A + B)T = AT + BT](images/7132751a98b0.webp)

- (AT )T = A

![Formula, read automatically: • (AB)T = BT AT](images/e98469eb6e54.webp)

![Formula, read automatically: • (αA)H = αAH](images/faf126b2b307.webp)

![Formula, read automatically: • (A + B)H = AH + BH](images/10381ec31947.webp)

- (AH)H = A

![Formula, read automatically: • (AB)H = BHAH](images/ff3f21a7bbb2.webp)

*4.5. TIPI PARTICOLARI DI MATRICI*

### 4.5 Tipi particolari di matrici

**Definizione 4.6.** Una matrice A si dice simmetrica se AT = A.

**Definizione 4.7.** Una matrice A si dice antisimmetrica se AT = −A.

**Definizione 4.8.** Una matrice A si dice hermitiana se AH = A.

**Definizione 4.9.** Una matrice A si dice antihermitiana se AH = −A.

### 4.6 Forma ridotta di Gauss

**Definizione 4.10.** Una matrice si dice in forma ridotta di Gauss se:

- È "a gradini", cioè sotto ogni elemento non nullo di una riga ci sono tutti zeri.
- Ogni riga non nulla inizia con un 1 (detto elemento dominante).
- Ogni colonna che contiene un elemento dominante ha tutti gli altri elementi pari a zero.

Le colonne contenenti gli elementi dominanti si chiamano colonne dominanti o pivot.

#### 4.6.1 Eliminazione di Gauss

Per ottenere la forma ridotta di Gauss di una matrice si applicano ripetutamente le operazioni elementari di riga:

- Eij(c): Somma alla i-esima riga la j-esima riga moltiplicata per uno scalare c.
- Ei(c): Moltiplica la i-esima riga per uno scalare c̸ = 0.
- Eij: Scambia la i-esima e la j-esima riga.

#### 4.6.2 Forma ridotta di Gauss-Jordan

Una forma ridotta di Gauss-Jordan è una forma ridotta di Gauss dove le colonne dominanti sono esattamente le colonne della matrice identità.

### 4.7 Matrici invertibili

**Definizione 4.11.** Una matrice quadrata A di ordine n si dice invertibile se esiste una matrice B tale che AB = In. In tal caso, B è l’inversa di A e si indica con A−1.

**Teorema 4.1.** *Una matrice quadrata* A *è invertibile se e solo se la sua forma ridotta di Gauss è la* *matrice identità.*

**Teorema 4.2.** *Se* A *è invertibile, allora* AA−1 = In = A−1A*.*

Per trovare l’inversa di una matrice A, si applica l’eliminazione di Gauss alla matrice aumentata \[A\|In\] fino a ottenere \[In\|A−1\].

*CAPITOLO 4. MATRICI*

### Capitolo 5

## Spazi vettoriali

### 5.1 Definizione di spazio vettoriale

**Definizione 5.1.** Uno spazio vettoriale V su un campo K ∈{R, C} è un insieme non vuoto con due operazioni:

- Addizione: (u, v) �→u + v per u, v ∈V
- Prodotto per scalare: (α, v) �→αv per α ∈K, v ∈V che soddisfano le seguenti proprietà:

1. (u + v) + w = u + (v + w) per ogni u, v, w ∈V

2. u + v = v + u per ogni u, v ∈V

3. Esiste un elemento 0 ∈V tale che v + 0 = v per ogni v ∈V

4. Per ogni v ∈V esiste −v ∈V tale che v + (−v) = 0

5. α(βv) = (αβ)v per ogni α, β ∈K, v ∈V

6. 1v = v per ogni v ∈V

![Formula, read automatically: 7. (α + β)v = αv + βv per ogni α, β ∈K, v ∈V](images/5c4cb306e3e3.webp)

8. α(u + v) = αu + αv per ogni α ∈K, u, v ∈V

### 5.2 Sottospazi

**Definizione 5.2.** Sia V uno spazio vettoriale su K ∈{R, C}. Un sottoinsieme U ⊆V è un sottospazio di V se e solo se:

- 0 ∈U (o equivalentemente U̸ = ∅)
- u1 + u2 ∈U per ogni u1, u2 ∈U (chiusura rispetto all’addizione)
- αu ∈U per ogni α ∈K, u ∈U (chiusura rispetto al prodotto per scalare)

#### 5.2.1 Insieme dei multipli di un vettore

**Definizione 5.3.** Sia V uno spazio vettoriale su K ∈{R, C} e v ∈V . L’insieme dei multipli di v è:

![Formula, read automatically: ⟨v⟩= span v = {αv\|α ∈K}](images/63a4d4c8c39c.webp)

Questo è un sottospazio di V .

*CAPITOLO 5. SPAZI VETTORIALI*

#### 5.2.2 Combinazioni lineari

**Definizione 5.4.** Sia V uno spazio vettoriale su K ∈{R, C} e v1, . . . , vn ∈V . Una combinazione lineare di questi vettori è un vettore della forma:

![Formula, read automatically: α1v1 + . . . + αnvn](images/ab42bab55d24.webp)

dove α1, . . . , αn ∈K sono scalari.

**Definizione 5.5.** Il sottospazio generato da v1, . . . , vn è:

![Formula, read automatically: ⟨v1, . . . , vn⟩= span(v1, . . . , vn) = {α1v1 + . . . + αnvn\|α1, . . . , αn ∈K}](images/f57d444e5554.webp)

### 5.3 Sistemi di generatori e basi

**Definizione 5.6.** Sia V uno spazio vettoriale su K ∈{R, C} e v1, . . . , vn ∈V . Se ⟨v1, . . . , vn⟩= V , allora {v1, . . . , vn} è un sistema di generatori di V .

**Definizione 5.7.** Un insieme di vettori A = {v1, . . . , vn} in uno spazio vettoriale V è linearmente indipendente se l’unica combinazione lineare che dà come risultato il vettore nullo è quella con tutti i coefficienti nulli, ovvero:

![Formula, read automatically: α1v1 + . . . + αnvn = 0 ⇐⇒α1 = . . . = αn = 0](images/c9987007f3db.webp)

**Definizione 5.8.** Un insieme di vettori A = {v1, . . . , vn} in uno spazio vettoriale V è linearmente dipendente se non è linearmente indipendente, cioè se esiste una combinazione lineare non banale che dà come risultato il vettore nullo.

*Osservazione* 5.1*.* Per convenzione, l’insieme vuoto ∅è linearmente indipendente. Un insieme formato da un solo vettore {v} è linearmente dipendente se e solo se v = 0.

**Definizione 5.9.** Una base di uno spazio vettoriale V è un insieme di generatori linearmente indipendente.

**Teorema 5.1.** *Ogni spazio vettoriale ha almeno una base. Inoltre, tutte le basi di uno spazio vettoriale* *hanno lo stesso numero di elementi, che definisce la dimensione dello spazio.*

**Definizione 5.10.** La dimensione di uno spazio vettoriale V , indicata con dim V , è il numero di elementi di una sua base. Per convenzione, dim{0} = \|∅\| = 0.

### 5.4 Somma e somma diretta di sottospazi

**Definizione 5.11.** Sia V uno spazio vettoriale e U1, U2, . . . , Un sottospazi di V . La somma dei sottospazi è:

![Formula, read automatically: U1 + U2 + . . . + Un = {u1 + u2 + . . . + un\|ui ∈Ui} = � Ui n](images/3a8cc5615823.webp)

i=1

**Definizione 5.12.** Se Ui ∩ ��j̸=i Uj� = {0} per ogni i = 1, . . . , n, allora la somma è detta diretta e si indica con:

![Formula, read automatically: U1 ⊕U2 ⊕. . . ⊕Un = � Ui n](images/3a1d32cd6e48.webp)

i=1

**Teorema 5.2** (Teorema di Grassmann)**.** *La dimensione della somma di due sottospazi è la somma* *delle loro dimensioni meno la dimensione della loro intersezione:*

dim(U1 + U2) = dim U1 + dim U2 −dim(U1 ∩U2)

*In particolare, se* U1 ∩U2 = {0}*, allora:*

dim(U1 ⊕U2) = dim U1 + dim U2 *5.5. SPAZIO DELLE COLONNE E SPAZIO NULLO DI UNA MATRICE*

### 5.5 Spazio delle colonne e spazio nullo di una matrice

**Definizione 5.13.** Sia A una matrice m × n a coefficienti in K ∈{R, C}, con A = \[a1, . . . , an\] dove ai ∈Km sono le colonne di A. Lo spazio delle colonne di A è:

![Formula, read automatically: C(A) = ⟨a1, . . . , an⟩](images/ea0e2d4ebd66.webp)

**Definizione 5.14.** Lo spazio nullo di una matrice A è l’insieme delle soluzioni dell’equazione Ax = 0:

![Formula, read automatically: N(A) = {v ∈Kn\|Av = 0}](images/dd72b34055c3.webp)

**Teorema 5.3.** *Sia* A *una matrice* m × n *e sia rk*A = k *il suo rango. Allora:*

dim N(A) = n −k

**Teorema 5.4** (Teorema di Rouché-Capelli)**.** *Sia* Ax = b *un sistema di equazioni lineari. Allora:*

- *Il sistema ha soluzioni se e solo se rk*\[A\|b\] = *rk*A
- *Il sistema ha un’unica soluzione se e solo se rk*A = n*, dove* n *è il numero di incognite*

#### 5.5.1 Basi dello spazio delle colonne e dello spazio nullo

Per trovare una base dello spazio delle colonne di una matrice A, si applica l’eliminazione di Gauss ad A per ottenere la forma ridotta di Gauss U. Se le colonne dominanti di U sono ui1, . . . , uik, allora

![Formula, read automatically: {ai1, . . . , aik} è una base di C(A).](images/47f319fd57a2.webp)

Per trovare una base dello spazio nullo di A, si risolve il sistema omogeneo Ax = 0. Se dim N(A) = n −k, si ottengono n −k vettori linearmente indipendenti che formano una base di N(A).

### 5.6 Coordinate rispetto a una base

**Definizione 5.15.** Sia B = {v1, . . . , vn} una base ordinata di uno spazio vettoriale V su K e sia v ∈V . Il vettore delle coordinate di v rispetto a B è:

![Formula, read automatically: • α1• • • ∈Kn αn](images/b786b5e6c680.webp)

CB(v) = • ... •

![Formula, read automatically: dove v = α1v1 + . . . + αnvn = �n i=1 αivi.](images/2eb079472b86.webp)

**Definizione 5.16.** La mappa delle coordinate è la funzione:

![Formula, read automatically: CB : V →Kn, v �→CB(v)](images/227c86c81484.webp)

**Teorema 5.5.** *La mappa delle coordinate* CB *gode delle seguenti proprietà:*

- CB(v + w) = CB(v) + CB(w) *per ogni* v, w ∈V
- CB(αv) = αCB(v) *per ogni* α ∈K*,* v ∈V
- *È suriettiva*
- *È iniettiva*

*Quindi* CB *è un isomorfismo tra spazi vettoriali.*

*CAPITOLO 5. SPAZI VETTORIALI*

### 5.7 Applicazioni lineari

**Definizione 5.17.** Siano V e W due spazi vettoriali su K. Una funzione T : V →W è un’applicazione lineare se:

- T(v1 + v2) = T(v1) + T(v2) per ogni v1, v2 ∈V
- T(αv) = αT(v) per ogni α ∈K, v ∈V

*Osservazione* 5.2*.* Da queste proprietà segue che T(0V ) = 0W .

#### 5.7.1 Nucleo e immagine

**Definizione 5.18.** Sia T : V →W un’applicazione lineare. Il nucleo di T è:

KerT = {v ∈V \|T(v) = 0W }

**Definizione 5.19.** Sia T : V →W un’applicazione lineare. L’immagine di T è:

![Formula, read automatically: ImT = {T(v)\|v ∈V }](images/a16690828a9f.webp)

**Teorema 5.6.** *Sia* T : V →W *un’applicazione lineare. Allora:*

- *Ker*T *è un sottospazio di* V
- *Im*T *è un sottospazio di* W

```
• T è iniettiva se e solo se KerT = {0}
```

#### 5.7.2 Applicazione lineare indotta da una matrice

**Definizione 5.20.** Sia A una matrice m × n su K ∈{R, C}. L’applicazione lineare indotta da A è:

![Formula, read automatically: LA : Kn →Km, v �→LA(v) = Av](images/3ac64602c76e.webp)

**Teorema 5.7.** *Sia* LA *l’applicazione lineare indotta da una matrice* A*. Allora:*

- *Ker*LA = N(A)
- *Im*LA = C(A)

#### 5.7.3 Matrice associata a un’applicazione lineare

**Teorema 5.8.** *Siano* V *e* W *due spazi vettoriali su* K*,* T : V →W *un’applicazione lineare,* B = {b1, . . . , bn} *una base di* V *e* D = {d1, . . . , dm} *una base di* W*. Allora esiste un’unica matrice* Am×n *associata all’applicazione lineare* T *rispetto alle basi* B *e* D *tale che il seguente diagramma commuta:*

![Formula, read automatically: V @ \> T \>\> W@V CBV V @V V CDV Kn@ \> LA \>\> Km](images/e2d1cf77cef9.webp)

*Cioè* CD ◦T = LA ◦CB*, quindi* CD(T(v)) = LA(CB(v)) = ACB(v)*.*

La matrice A si ottiene come:

![Formula, read automatically: A = \[CD(T(b1)), . . . , CD(T(bn))\]](images/41903c025f8c.webp)

#### 5.7.4 Matrice di passaggio tra basi

**Definizione 5.21.** Sia V uno spazio vettoriale su K con basi ordinate B e B′. La matrice di passaggio da B′ a B è:

![Formula, read automatically: MB←B′ = \[CB(b′1), . . . , CB(b′n)\]](images/342b216bee4d.webp)

**Teorema 5.9.** *Sia* MB←B′ *la matrice di passaggio da* B′ *a* B*. Allora:*

![Formula, read automatically: MB←B′ = M−1 B′←B](images/bdea278150e7.webp)

### Capitolo 6

## Spazi metrici

### 6.1 Norme

**Definizione 6.1.** Una norma su uno spazio vettoriale V è una funzione ∥· ∥: V →R≥0 che soddisfa:

- ∥v∥≥0 per ogni v ∈V e ∥v∥= 0 se e solo se v = 0

![Formula, read automatically: • ∥αv∥= \|α\| · ∥v∥per ogni v ∈V , α ∈K](images/ae0c322a2815.webp)

- ∥v + w∥≤∥v∥+ ∥w∥per ogni v, w ∈V (disuguaglianza triangolare)

#### 6.1.1 Esempi di norme

**Esempio 6.1** (Norma euclidea)**.** La norma euclidea su Kn è:

![Formula, read automatically: ∥v∥2 = vHv = �\|v1\|2 + . . . + \|vn\|2 √](images/b2f625985305.webp)

**Esempio 6.2** (Norma di Manhattan)**.** La norma di Manhattan (o taxi-driver) su Cn è:

![Formula, read automatically: ∥v∥1 = \|v1\| + . . . + \|vn\|](images/4dd528b22e9b.webp)

**Esempio 6.3** (Norma infinito)**.** La norma infinito su Cn è:

![Formula, read automatically: ∥v∥∞= max(\|v1\|, . . . , \|vn\|)](images/f52850382307.webp)

### 6.2 Prodotto scalare

**Definizione 6.2.** Un prodotto scalare su uno spazio vettoriale V su K è una funzione:

![Formula, read automatically: (·\|·) : V × V →K](images/5d107c2d4dd6.webp)

che soddisfa:

- (v\|w) = (w\|v) per ogni v, w ∈V

![Formula, read automatically: • (v\|αw + βz) = α(v\|w) + β(v\|z) per ogni v, w, z ∈V , α, β ∈K](images/dd9b0442ad09.webp)

- (v\|v) ∈R e (v\|v) \> 0 per ogni v̸ = 0, (0\|0) = 0

**Esempio 6.4** (Prodotto scalare canonico)**.** Il prodotto scalare canonico su Kn è:

![Formula, read automatically: (v\|w) = vHw = � viwi n](images/f5761e6106ef.webp)

i=1

**Definizione 6.3.** Uno spazio vettoriale dotato di un prodotto scalare si chiama spazio metrico (o spazio con prodotto interno).

*CAPITOLO 6. SPAZI METRICI*

#### 6.2.1 Norma indotta

**Definizione 6.4.** Dato uno spazio vettoriale V su K con un prodotto scalare (·\|·), la norma indotta è:

![Formula, read automatically: ∥v∥= �(v\|v)](images/1542b69aa0dc.webp)

#### 6.2.2 Angolo tra vettori

**Definizione 6.5.** Dato uno spazio vettoriale V su K con un prodotto scalare (·\|·) e norma indotta ∥· ∥, il coseno dell’angolo � vw tra due vettori non nulli v e w è:

![Formula, read automatically: cos � ∥v∥· ∥w∥ vw = \|(v\|w)\|](images/daae6c729922.webp)

### 6.3 Ortogonalità

**Definizione 6.6.** Dato uno spazio vettoriale V su K con un prodotto scalare (·\|·), due vettori v e w sono ortogonali se (v\|w) = 0, e si scrive v ⊥w.

**Definizione 6.7.** Un insieme di vettori si dice ortogonale se i vettori sono a due a due ortogonali.

**Definizione 6.8.** Un vettore v si dice normalizzato se ∥v∥= 1. Normalizzare un vettore significa considerare il vettore v

![Formula, read automatically: ∥v∥.](images/88b3d5e98fca.webp)

**Definizione 6.9.** Un insieme di vettori si dice ortonormale se è ortogonale e tutti i vettori hanno norma 1.

#### 6.3.1 Algoritmo di Gram-Schmidt

*Algoritmo* 6.1 (Algoritmo di Gram-Schmidt)*.* Dato uno spazio vettoriale V su K con un prodotto scalare (·\|·) e norma indotta ∥· ∥, sia S = {v1, . . . , vn} un insieme di generatori di V . L’algoritmo permette di costruire un insieme di generatori ortogonali S′ = {u1, . . . , un} come segue:

1. u1 = v1

![Formula, read automatically: 2. Per j = 2, . . . , n:](images/70c29680ca19.webp)

![Formula, read automatically: uj = vj − � αijui j−1](images/5f00f2f661d2.webp)

i=1 �0 se ui = 0

![Formula, read automatically: dove αij = (ui\|vj)](images/c37bebd2a127.webp)

![Formula, read automatically: (ui\|ui) se ui̸ = 0](images/6602d05a3421.webp)

Per ottenere un insieme ortonormale, si normalizzano i vettori ui ottenuti.

### 6.4 Complemento ortogonale

**Definizione 6.10.** Sia V uno spazio metrico su K con un prodotto scalare (·\|·) e U ≤V un sottospazio. Il complemento ortogonale U⊥di U è:

U⊥= {v ∈V \|(u\|v) = 0 per ogni u ∈U}

**Teorema 6.1.** *Sia* U *un sottospazio di uno spazio metrico* V *. Allora:*

![Formula, read automatically: • U ∩U⊥= {0}](images/a19442323731.webp)

![Formula, read automatically: • U ⊕U⊥= V](images/254c7115e2bc.webp)

- dim U⊥= dim V −dim U

**Teorema 6.2.** *Sia* V ∈{Rn, Cn} *e* U ≤V *. Se* U = ⟨u1, . . . , uk⟩*, allora:*

![Formula, read automatically: U⊥= C(A)⊥= N(AH)](images/699a1abe5f90.webp)

![Formula, read automatically: dove A = \[u1, . . . , uk\].](images/a30c07a23ce2.webp)

*6.5. PROIEZIONE ORTOGONALE*

### 6.5 Proiezione ortogonale

**Teorema 6.3.** *Sia* V *uno spazio metrico su* K *con un prodotto scalare* (·\|·) *e* U ≤V *un sottospazio.* *Allora, per ogni* v ∈V *, esistono unici* u ∈U *e* w ∈U⊥*tali che* v = u + w*.*

**Definizione 6.11.** Nelle ipotesi del teorema precedente, u = PU(v) si chiama proiezione ortogonale di v su U.

**Teorema 6.4.** *Se* {u∗ k} *è una base ortonormale di* U*, allora:*

![Formula, read automatically: 1, . . . , u∗](images/ada28b8c9a44.webp)

![Formula, read automatically: PU(v) = �(u∗ i k](images/f42a4e30220e.webp)

![Formula, read automatically: i \|v)u∗](images/d91c9a82a57c.webp)

i=1

#### 6.5.1 Matrici di proiezione

**Definizione 6.12.** Sia V uno spazio metrico su K con un prodotto scalare (·\|·), U ≤V e {u∗ k}

![Formula, read automatically: 1, . . . , u∗](images/3a2f9fc28407.webp)

una base ortonormale di U. Allora si definiscono le matrici Qn×k = \[u∗ k\] e Pn×n = QQH. La

![Formula, read automatically: 1, . . . , u∗](images/6e48650de487.webp)

matrice P si chiama matrice di proiezione di V su U ed è tale che PU(v) = Pv.

**Teorema 6.5.** *La matrice di proiezione su* U⊥*è* In −P*.*

*CAPITOLO 6. SPAZI METRICI*

### Capitolo 7

## Determinanti

### 7.1 Definizione e calcolo

**Definizione 7.1.** Sia A = (aij) una matrice quadrata n×n. Il determinante di A, indicato con det A, è definito come segue:

- Se n = 1, allora det A = a11.
- Se n \> 1, sia Cij la matrice che si ottiene da A eliminando la i-esima riga e la j-esima colonna, e sia Aij = (−1)i+j det Cij. Allora:

![Formula, read automatically: det A = � aijAij n](images/9fe85aaf0845.webp)

j=1 per qualsiasi riga i, oppure:

![Formula, read automatically: det A = � aijAij n](images/42b5fa3e0473.webp)

i=1 per qualsiasi colonna j.

### 7.2 Proprietà dei determinanti

**Teorema 7.1.** *Sia* A *una matrice quadrata. Allora:*

- det A = det AT
- det AH = det A
- det(AB) = det A · det B
- A *è non singolare (invertibile) se e solo se* det A̸ = 0
- *Se* A *è invertibile, allora* det(A−1) = 1 det A

### 7.3 Determinanti di matrici particolari

**Teorema 7.2.** *Il determinante di una matrice triangolare è il prodotto degli elementi sulla diagonale* *principale.*

**Corollario 7.1.** *Il determinante di una matrice diagonale è il prodotto degli elementi sulla diagonale.* *In particolare,* det(αIn) = αn*.*

*CAPITOLO 7. DETERMINANTI*

### Capitolo 8

## Autosistemi

### 8.1 Autovalori, autospazi e autovettori

**Definizione 8.1.** Sia A una matrice quadrata n × n su K e λ ∈K. Si definisce:

![Formula, read automatically: EA(λ) = {v ∈Kn\|Av = λv} = N(A −λIn)](images/1d7a07f308e9.webp)

Se EA(λ)̸ = {0}, allora λ è un autovalore di A, EA(λ) è l’autospazio di A relativo all’autovalore λ, e ogni vettore non nullo in EA(λ) è un autovettore di A relativo all’autovalore λ.

### 8.2 Spettro e molteplicità

**Definizione 8.2.** L’insieme di tutti gli autovalori di una matrice A si chiama spettro e si indica con SpecA.

**Definizione 8.3.** La molteplicità geometrica di un autovalore λ di una matrice A è la dimensione dell’autospazio relativo a λ:

d(λ) = dim EA(λ) = n −rk(A −λIn)

#### 8.2.1 Polinomio caratteristico

**Definizione 8.4.** Sia A una matrice quadrata n × n. Il polinomio caratteristico di A è:

PA(x) = det(A −xIn)

L’equazione caratteristica di A è PA(x) = 0.

**Teorema 8.1.** *Un numero* λ ∈K *è un autovalore di una matrice* A *se e solo se* PA(λ) = 0*.*

**Teorema 8.2.** *Gli autovalori di una matrice triangolare sono gli elementi della sua diagonale princi-* *pale.*

#### 8.2.2 Molteplicità algebrica

**Definizione 8.5.** Sia A una matrice n × n e SpecA = {λ1, . . . , λk}. Allora:

![Formula, read automatically: PA(x) = (−1)n(x −λ1)m1 · . . . · (x −λk)mk](images/b0181a8a833b.webp)

![Formula, read automatically: dove n = m1 + . . . + mk = �k](images/827bb65f20f9.webp)

i=1 mi. mi è la molteplicità algebrica dell’autovalore λi di A e si indica con m(λi).

**Teorema 8.3.** *Sia* A *una matrice* n × n *e* λ *un autovalore di* A*. Allora:*

![Formula, read automatically: 1 ≤d(λ) ≤m(λ)](images/b1e9f947b166.webp)

*In particolare, se* m(λ) = 1*, allora* d(λ) = 1*.*

*CAPITOLO 8. AUTOSISTEMI*

### 8.3 Proprietà degli autospazi

**Teorema 8.4.** *Sia* A *una matrice* n × n *e Spec*A = {λ1, . . . , λk}*. Allora:*

![Formula, read automatically: EA(λ1) + . . . + EA(λk) = EA(λ1) ⊕. . . ⊕EA(λk)](images/e29e8ce7c351.webp)

*Inoltre, se* Bi *è una base di* EA(λi)*, allora* B = B1 ∪. . . ∪Bk *è una base di* EA(λ1) ⊕. . . ⊕EA(λk)*.*

### 8.4 Matrici simili

**Definizione 8.6.** Due matrici A e B di dimensione n×n si dicono simili se esiste una matrice invertibile S tale che A = SBS−1.

**Teorema 8.5.** *Se* A *e* B *sono matrici simili, allora:*

- PA(x) = PB(x)
- *Spec*A = *Spec*B
- *Un autovalore* λ ∈*Spec*A *ha la stessa molteplicità algebrica e geometrica di* λ ∈*Spec*B
- *Se* v ∈EB(λ)*, allora* Sv ∈EA(λ)

### 8.5 Matrici diagonalizzabili

**Definizione 8.7.** Una matrice A si dice diagonalizzabile se esiste una matrice diagonale D simile ad A, cioè se esistono una matrice invertibile S e una matrice diagonale D tali che A = SDS−1.

**Teorema 8.6.** *Sia* A *una matrice* n×n *e* λ1, . . . , λk *i suoi autovalori. Sia* mi *la molteplicità algebrica e* di *la molteplicità geometrica di* λi*. Allora* A *è diagonalizzabile se e solo se* mi = di *per ogni* i = 1, . . . , k*.*

#### 8.5.1 Diagonalizzazione di una matrice

Se una matrice A è diagonalizzabile, allora:

- D è una matrice diagonale che ha come elementi della diagonale gli autovalori di A ripetuti con la loro molteplicità algebrica
- S è una matrice le cui colonne sono autovettori di A, in modo che la j-esima colonna di S sia un autovettore relativo all’autovalore che compare nella j-esima posizione della diagonale di D

### 8.6 Matrici unitariamente diagonalizzabili

**Definizione 8.8.** Una matrice A si dice unitariamente diagonalizzabile se esistono una matrice unitaria U e una matrice diagonale D tali che A = UDUH = UDU−1.

**Definizione 8.9.** Una matrice U si dice unitaria se U−1 = UH.

**Definizione 8.10.** Una matrice U si dice ortogonale se U−1 = UT .

**Definizione 8.11.** Una matrice A si dice normale se AAH = AHA.

**Teorema 8.7** (Teorema spettrale (versione moltiplicativa))**.** *Una matrice* A *è unitariamente diagona-* *lizzabile se e solo se* A *è normale.*

*8.7. MATRICI HERMITIANE E SIMMETRICHE*

#### 8.6.1 Diagonalizzazione unitaria

Per calcolare una diagonalizzazione unitaria di una matrice A normale:

- D si ottiene con lo stesso procedimento usato per una matrice diagonalizzabile
- U si ottiene prendendo basi ortonormali Qi degli autospazi di A

**Teorema 8.8** (Teorema spettrale (versione additiva))**.** *Sia* A *una matrice unitariamente diagonaliz-* *zabile e sia* Pi *la matrice di proiezione di* Cn *su* EA(λi)*. Allora:*

![Formula, read automatically: A = λ1P1 + . . . + λkPk = � λiPi k](images/640b7d3c53b7.webp)

i=1

### 8.7 Matrici hermitiane e simmetriche

**Teorema 8.9.** *Data una matrice* A *hermitiana, cioè con* A = AH*, allora tutti i suoi autovalori sono* *reali ed essa è unitariamente diagonalizzabile.*

**Teorema 8.10.** *Data una matrice* A *reale simmetrica, cioè con* A = AT *, allora esiste una matrice* *ortogonale reale* U *e una matrice diagonale reale* D *tali che* A = UDUT *.*

*CAPITOLO 8. AUTOSISTEMI*

### Parte II

## Matematica Discreta

### Capitolo 9

## Teoria dei grafi

### 9.1 Definizioni di base

**Definizione 9.1.** Un grafo non orientato G(V, E) è una coppia di insiemi dove:

- V = {v1, . . . , vn} è un insieme finito di vertici (o nodi)
- E è un insieme di archi che sono coppie non ordinate di vertici

**Definizione 9.2.** Un grafo orientato D(V, A) è una coppia di insiemi dove:

- V = {v1, . . . , vn} è un insieme finito di vertici (o nodi)
- A è un insieme di archi che sono coppie ordinate di vertici

#### 9.1.1 Terminologia di base

**Definizione 9.3.** Gli estremi di un arco sono i due vertici della coppia che lo definisce.

**Definizione 9.4.** Un arco è incidente a un vertice se il vertice è un estremo dell’arco.

**Definizione 9.5.** Due vertici sono adiacenti se esiste un arco che li ha come estremi.

**Definizione 9.6.** Il grado di un vertice v in un grafo non orientato, indicato con d(v), è il numero di archi incidenti in v.

**Definizione 9.7.** In un grafo orientato, il grado entrante di un vertice v, indicato con din(v), è il numero di archi che terminano in v. Il grado uscente, indicato con dout(v), è il numero di archi che partono da v.

#### 9.1.2 Proprietà fondamentali

**Teorema 9.1.** *In un grafo non orientato* G(V, E)*, la somma dei gradi dei vertici è uguale al doppio* *del numero degli archi:* � d(v) = 2\|E\|

![Formula, read automatically: v∈V](images/963cc9c93d42.webp)

**Corollario 9.1.** *In un grafo non orientato, il numero di vertici con grado dispari è sempre pari.*

**Teorema 9.2.** *In un grafo orientato* D(V, A)*, la somma dei gradi entranti è uguale alla somma dei* *gradi uscenti, che è uguale al numero degli archi:*

![Formula, read automatically: � din(v) = � dout(v) = \|A\| v∈V v∈V](images/c19332563a1e.webp)

**Teorema 9.3.** *Un grafo non orientato semplice con* n *vertici ha al massimo* �n� 2 2 = n(n−1) *archi.*

### 9.2 Cammini e cicli

**Definizione 9.8.** Un cammino in un grafo non orientato è una sequenza di vertici distinti dove ogni coppia consecutiva di vertici è adiacente.

**Definizione 9.9.** Un ciclo è un cammino dove il primo e l’ultimo vertice sono coincidenti.

**Definizione 9.10.** Un percorso è una sequenza di vertici non necessariamente distinti dove ogni coppia consecutiva di vertici è adiacente. Un percorso si dice chiuso se le estremità coincidono.

**Teorema 9.4.** *Dato un percorso con estremità* v1 *e* vn*, esiste un cammino da* v1 *a* vn*.*

**Teorema 9.5.** *Ogni percorso chiuso di lunghezza dispari contiene un ciclo di lunghezza dispari.*

**Definizione 9.11.** Un cammino orientato in un grafo orientato è una sequenza di vertici distinti dove ogni coppia consecutiva di vertici è collegata da un arco nella direzione del cammino.

**Definizione 9.12.** Un circuito o ciclo orientato è un cammino orientato dove il primo e l’ultimo vertice sono coincidenti.

### 9.3 Tipi particolari di grafi

**Definizione 9.13.** Un grafo completo con n vertici, indicato con Kn, è un grafo in cui ogni coppia di vertici è adiacente.

**Definizione 9.14.** Un grafo bipartito è un grafo i cui vertici possono essere partizionati in due sottoinsiemi U e W tali che ogni arco collega un vertice di U con un vertice di W.

**Definizione 9.15.** Un grafo bipartito completo, indicato con Kn1,n2, è un grafo bipartito dove ogni vertice del primo insieme è adiacente a ogni vertice del secondo insieme.

**Definizione 9.16.** Una foresta è un grafo senza cicli (aciclico).

**Definizione 9.17.** Un albero è una foresta connessa.

**Definizione 9.18.** Un grafo k-regolare è un grafo in cui ogni vertice ha grado k. I grafi 3-regolari si chiamano grafi cubici.

**Definizione 9.19.** Un grafo si dice semplice se non ha archi multipli (più di un arco tra la stessa coppia di vertici) e non ha cappi (archi che collegano un vertice a se stesso).

**Definizione 9.20.** Un multigrafo è un grafo che può avere archi multipli e cappi.

**Definizione 9.21.** Un torneo è un grafo orientato in cui per ogni coppia di vertici esiste esattamente uno dei due possibili archi orientati.

### 9.4 Rappresentazione dei grafi

#### 9.4.1 Matrici di incidenza e adiacenza

**Definizione 9.22.** La matrice di incidenza vertici-archi di un grafo non orientato è una matrice con tante righe quanti sono i vertici e tante colonne quanti sono gli archi, dove l’elemento (i, j) è 1 se il vertice i è un estremo dell’arco j, 0 altrimenti.

**Definizione 9.23.** La matrice di incidenza vertici-archi di un grafo orientato è una matrice con tante righe quanti sono i vertici e tante colonne quanti sono gli archi, dove l’elemento (i, j) è 1 se il vertice i è l’origine dell’arco j, -1 se è la destinazione, 0 altrimenti.

**Definizione 9.24.** La matrice di adiacenza di un grafo è una matrice quadrata con tante righe e colonne quanti sono i vertici, dove l’elemento (i, j) è 1 se esiste un arco dal vertice i al vertice j, 0 altrimenti.

*9.5. CONNETTIVITÀ*

#### 9.4.2 Grafo complementare

**Definizione 9.25.** Dato un grafo non orientato semplice G(V, E), il suo complementare è il grafo

![Formula, read automatically: GC(V, EC) dove EC = {(vi, vj)\|(vi, vj) /∈E, i̸ = j}.](images/8ab3800065f7.webp)

### 9.5 Connettività

**Definizione 9.26.** Un grafo non orientato si dice connesso se per ogni coppia di vertici esiste un cammino che li collega.

**Definizione 9.27.** Un grafo orientato si dice fortemente connesso se per ogni coppia di vertici u e v esiste un cammino orientato da u a v e un cammino orientato da v a u.

**Definizione 9.28.** Una componente connessa di un grafo non orientato è un sottografo connesso massimale.

**Teorema 9.6.** *Due vertici* u *e* v *di un grafo non orientato sono connessi se e solo se esiste un cammino* *che li collega.*

#### 9.5.1 Tagli

**Definizione 9.29.** Dato un grafo G(V, E) e un sottoinsieme S ⊆V , il taglio associato a S è:

![Formula, read automatically: δ(S) = {uv ∈E\|\|S ∩{u, v}\| = 1}](images/243ad1c376e7.webp)

Ovvero è l’insieme degli archi con una sola estremità in S.

**Definizione 9.30.** Si dice che un taglio δ(S) separa due vertici u e v se uno dei due appartiene a S e l’altro no.

**Teorema 9.7.** *Dato un taglio* δ(S) *che separa due vertici* u *e* v*, e dato un cammino* P *tra* u *e* v*, allora* δ(S) *e* P *hanno almeno un arco in comune, cioè* \|P ∩δ(S)\| ≥1*.*

**Teorema 9.8.** *Due vertici* u *e* v *stanno nella stessa componente connessa di un grafo* G *se e solo se* *non esiste un taglio* δ(S) = ∅*che li separa.*

#### 9.5.2 Algoritmo per trovare una componente connessa

*Algoritmo* 9.1*.* Per trovare la componente connessa di un grafo G(V, E) contenente un vertice v:

1. Inizializza C = {v} e marca v come non esaminato.

2. Finché ci sono vertici non esaminati in C:

(a) Scegli un vertice non esaminato x ∈C.

(b) Aggiungi a C tutti i vertici adiacenti a x che non sono già in C.

(c) Marca x come esaminato.

3. Al termine, C è la componente connessa contenente v.

#### 9.5.3 Connettività sugli archi e sui vertici

**Definizione 9.31.** L’arcoconnettività tra due vertici u e v di un grafo G, indicata con kE uv(G), è la cardinalità minima di un taglio che separa u e v.

**Definizione 9.32.** L’arcoconnettività di un grafo G, indicata con kE(G), è il minimo di kE uv(G) su tutte le coppie di vertici.

**Teorema 9.9.** *L’arcoconnettività tra due vertici* u *e* v *è il numero minimo di archi da rimuovere* *affinché* u *e* v *si trovino in componenti connesse distinte.*

**Teorema 9.10.** *L’arcoconnettività tra due vertici* u *e* v *è il numero massimo di cammini con estremità* u *e* v *che non hanno archi in comune.*

**Definizione 9.33.** La connettività sui vertici di un grafo connesso, semplice e non completo G, indicata con k(G), è il numero minimo di vertici la cui rimozione rende G non connesso. Per convenzione, la connettività sui vertici di un grafo completo Kn è n −1.

**Definizione 9.34.** Un separatore di un grafo G è un insieme S ⊆V tale che G \\ S è un grafo non connesso.

**Definizione 9.35.** Dati due vertici non adiacenti u e v, kuv(G) è la cardinalità minima di un separatore S tale che u e v sono in componenti connesse distinte di G \\ S.

**Teorema 9.11.** *La connettività sui vertici di un grafo è il minimo di* kuv(G) *su tutte le coppie di* *vertici non adiacenti:*

k(G) = min kuv(G) u,v *non adiacenti*

**Teorema 9.12.** *Dati due vertici non adiacenti* u *e* v*, un cammino* P *tra* u *e* v *e un separatore* S *che* *separa* u *e* v*, allora* S *contiene almeno un vertice intermedio di* P*.*

**Teorema 9.13.** *La connettività* kuv(G) *tra due vertici non adiacenti è il numero massimo di cammini* *internamente disgiunti (cioè che non hanno vertici interni in comune) con estremità* u *e* v*.*

**Teorema 9.14.** *In un grafo* G*, vale la relazione:*

![Formula, read automatically: k(G) ≤kE(G) ≤δ(G)](images/6619f62a65be.webp)

*dove* δ(G) *è il grado minimo dei vertici di* G*.*

### 9.6 Alberi e foreste

**Teorema 9.15.** *Se* F(V, E) *è una foresta con* n *componenti connesse, allora* \|E\| = \|V \| −n*.*

**Corollario 9.2.** *Se* T(V, E) *è un albero, allora* \|E\| = \|V \| −1*.*

**Teorema 9.16.** *Un albero con almeno due vertici ha almeno due vertici di grado 1.*

**Teorema 9.17.** *Le seguenti affermazioni sono equivalenti per un grafo connesso* T*:*

*1.* T *è un albero (cioè è connesso e senza cicli)*

*2. Per ogni coppia di vertici distinti, esiste un unico cammino che li collega*

*3.* T *è minimamente connesso, cioè la rimozione di un qualsiasi arco lo rende non connesso*

#### 9.6.1 Algoritmo di Kruskal

*Algoritmo* 9.2 (Algoritmo di Kruskal)*.* Per trovare un albero di peso minimo in un grafo connesso G(V, E) con pesi sugli archi:

1. Ordina gli archi in ordine non decrescente di peso: w(e1) ≤w(e2) ≤. . . ≤w(em).

2. Inizializza T = ∅.

![Formula, read automatically: 3. Per i = 1, 2, . . . , m:](images/2993f01dba78.webp)

(a) Se l’aggiunta dell’arco ei a T non crea cicli, allora T ←T ∪{ei}.

4. Al termine, il grafo (V, T) è un albero di peso minimo.

*9.7. GRAFI BIPARTITI*

#### 9.6.2 Algoritmo di Dijkstra

*Algoritmo* 9.3 (Algoritmo di Dijkstra)*.* Per trovare i cammini minimi da un vertice r a tutti gli altri vertici in un grafo con pesi non negativi l(e) sugli archi:

1. Inizializza d(r) = 0, d(v) = ∞per ogni v ∈V \\ {r}, i = 0 e S0 = {r}.

2. Mentre i \< \|V \| −1:

(a) Per ogni v ∈V \\ Si, aggiorna d(v) = min{d(v), d(u) + l(uv)\|u ∈Si, uv ∈E}.

(b) Sia v il vertice di V \\ Si con d(v) minimo.

![Formula, read automatically: (c) i ←i + 1, Si ←Si−1 ∪{v}.](images/4768112216ac.webp)

3. Al termine, d(v) è la distanza minima da r a v per ogni v ∈V .

### 9.7 Grafi bipartiti

**Teorema 9.18.** *Un grafo* G(V, E) *è bipartito se e solo se non contiene cicli di lunghezza dispari.*

*Algoritmo* 9.4*.* Per verificare se un grafo G(V, E) è bipartito e trovare una bipartizione:

1. Scegli un vertice v ∈V e assegnalo all’insieme R.

2. Per ogni vertice u adiacente a v, assegnalo all’insieme B.

3. Continua questo processo: per ogni vertice già assegnato, assegna i suoi vicini non ancora assegnati all’insieme opposto.

4. Se a un certo punto un vertice dovrebbe essere assegnato a entrambi gli insiemi, allora il grafo non è bipartito.

5. Altrimenti, al termine R e B formano una bipartizione del grafo.

### 9.8 Isomorfismo di grafi

**Definizione 9.36.** Due grafi G(V, E) e G′(V ′, E′) sono isomorfi se esiste una biezione f : V →V ′ tale che (u, v) ∈E se e solo se (f(u), f(v)) ∈E′.

**Teorema 9.19.** *Se due grafi sono isomorfi, allora:*

- *Hanno lo stesso numero di vertici*
- *Hanno lo stesso numero di archi*
- *Hanno lo stesso numero di vertici con lo stesso grado*
- *I loro complementari sono isomorfi*
- *Hanno gli stessi sottografi indotti da vertici corrispondenti*

### 9.9 Grafi planari

**Definizione 9.37.** Un grafo si dice planare se può essere disegnato sul piano senza intersezioni tra gli archi. Tale disegno si dice rappresentazione piana del grafo.

**Definizione 9.38.** Un minore di un grafo G è un grafo ottenuto da G mediante una sequenza di operazioni di rimozione di archi, rimozione di vertici isolati e contrazione di archi.

**Teorema 9.20.** *Se un grafo* G *è planare e* G′ *è un suo minore, allora anche* G′ *è planare.*

**Teorema 9.21** (Teorema di Kuratowski)**.** *Un grafo è planare se e solo se non contiene* K5 *o* K3,3 *come minore.*

**Definizione 9.39.** Ogni rappresentazione piana di un grafo divide il piano in regioni o facce. La frontiera di una faccia è l’insieme degli archi che la delimitano, mentre il perimetro è il percorso chiuso che percorre la frontiera.

**Teorema 9.22** (Formula di Eulero)**.** *Sia* G(V, E) *un grafo connesso e planare con* r *facce. Allora:*

![Formula, read automatically: r = \|E\| −\|V \| + 2](images/da69db7c980e.webp)

**Corollario 9.3.** *Se* G(V, E) *è un grafo semplice, planare con* \|V \| ≥3*, allora:*

![Formula, read automatically: \|E\| ≤3\|V \| −6](images/9a56c2e0e72d.webp)

**Corollario 9.4.** *Se* G(V, E) *è un grafo semplice, planare e bipartito, allora:*

![Formula, read automatically: \|E\| ≤2\|V \| −4](images/d4b30d503240.webp)

**Corollario 9.5.** *Ogni grafo planare contiene almeno un vertice con grado* ≤5*.*

#### 9.9.1 Metodo del cerchio e delle corde

*Algoritmo* 9.5 (Metodo del cerchio e delle corde)*.* Per stabilire se un grafo G che contiene un ciclo hamiltoniano è planare:

1. Disegna il ciclo hamiltoniano come un cerchio.

2. Disegna gli archi che non fanno parte del ciclo (detti corde) all’interno o all’esterno del cerchio.

3. Se una corda ne incrocia un’altra, prova a disegnare una delle due all’esterno e l’altra all’interno.

4. Se è possibile disegnare tutte le corde senza incroci, il grafo è planare. Altrimenti non lo è.

### 9.10 Cicli hamiltoniani e percorsi euleriani

**Definizione 9.40.** Un ciclo hamiltoniano in un grafo G(V, E) è un ciclo che visita ogni vertice esattamente una volta. Un grafo che contiene un ciclo hamiltoniano si dice hamiltoniano.

**Teorema 9.23.** *Condizioni necessarie affinché un grafo* G(V, E) *sia hamiltoniano:*

- *Il grado di ogni vertice è almeno 2:* d(v) ≥2 *per ogni* v ∈V
- *La connettività del grafo è almeno 2:* k(G) ≥2
- *Per ogni sottoinsieme* S *di* V *, il numero di componenti connesse di* G \\ S *è minore o uguale a*

![Formula, read automatically: \|S\|](images/6ba7e0a66bfc.webp)

**Teorema 9.24** (Teorema di Dirac)**.** *Sia* G(V, E) *un grafo semplice con* n \> 2 *vertici. Se* d(v) ≥n 2 *per* *ogni vertice* v ∈V *, allora* G *è hamiltoniano.*

**Definizione 9.41.** Un percorso euleriano in un grafo G(V, E) è un percorso chiuso che contiene ogni arco esattamente una volta. Un grafo che contiene un percorso euleriano si dice euleriano.

**Teorema 9.25** (Teorema di Eulero)**.** *Un grafo* G(V, E) *è euleriano se e solo se è connesso e ogni* *vertice ha grado pari.*

*9.11. COLORAZIONE DEI GRAFI*

### 9.11 Colorazione dei grafi

**Definizione 9.42.** Il numero arcromatico χ′(G) di un grafo G(V, E) è il minimo numero di colori necessari a colorare gli archi di G in modo che archi incidenti in uno stesso vertice abbiano colori diversi.

**Teorema 9.26.** *Se* G(V, E) *è un grafo bipartito, allora* χ′(G) = dmax(G)*, dove* dmax(G) *è il grado* *massimo dei vertici di* G*.*

**Teorema 9.27** (Teorema di Vizing)**.** *Se* G(V, E) *è un grafo semplice, allora:*

![Formula, read automatically: dmax(G) ≤χ′(G) ≤dmax(G) + 1](images/a9de7b2ef18a.webp)

**Definizione 9.43.** Il numero cromatico χ(G) di un grafo G(V, E) è il minimo numero di colori necessari a colorare i vertici di G in modo che vertici adiacenti abbiano colori diversi.

**Teorema 9.28.** *Se* G(V, E) *è un grafo, allora* χ(G) ≤dmax(G) + 1*.*

**Teorema 9.29** (Teorema dei quattro colori)**.** *Se* G(V, E) *è un grafo planare, allora* χ(G) ≤4*.*

*Algoritmo* 9.6 (Colorazione sequenziale)*.* Per colorare i vertici di un grafo:

1. Ordina i vertici del grafo v1, v2, . . . , vn.

2. Per i = 1, 2, . . . , n, assegna a vi il colore con indice minimo che non è già stato assegnato ai suoi vicini già colorati.

Questo metodo non garantisce l’uso del numero minimo di colori.

### Capitolo 10

## Calcolo combinatorio

### 10.1 Principi fondamentali

**Teorema 10.1** (Principio di addizione)**.** *Se si hanno* n *insiemi disgiunti, dove l’insieme* i *ha* ri *ele-* *menti, allora il numero totale di modi per scegliere un elemento da uno di questi insiemi è* r1 + r2 +

![Formula, read automatically: . . . + rn.](images/17469e08a299.webp)

**Teorema 10.2** (Principio di moltiplicazione)**.** *Se una procedura consiste di* n *fasi, dove la fase* i *può* *essere eseguita in* ri *modi, indipendentemente dalle scelte fatte nelle altre fasi, allora il numero totale* *di modi per eseguire l’intera procedura è* r1 · r2 · . . . · rn*.*

### 10.2 Permutazioni e combinazioni

**Definizione 10.1.** Una permutazione di n oggetti distinti è un ordinamento di questi oggetti. Il numero di permutazioni di n oggetti è P(n, n) = n!.

**Definizione 10.2.** Una r-permutazione di n oggetti distinti è un ordinamento di r degli n oggetti. Il numero di r-permutazioni di n oggetti è P(n, r) = n! (n−r)!.

**Definizione 10.3.** Una r-combinazione di n oggetti distinti è un sottoinsieme non ordinato di r degli n oggetti. Il numero di r-combinazioni di n oggetti è C(n, r) = �n� r!(n−r)!.

r = n!

### 10.3 Coefficienti binomiali

**Definizione 10.4.** Il coefficiente binomiale �n� k , dove n e k sono numeri naturali con k ≤n, è definito come:

![Formula, read automatically: �n� n! k k!(n −k)!](images/0b9e81c94cf5.webp)

Se k \> n, allora �n� k = 0.

**Teorema 10.3** (Teorema binomiale)**.** *Per ogni* n ∈N*:*

![Formula, read automatically: (a + b)n = � an−kbk n �n�](images/b11abe91225e.webp)

k k=0

**Corollario 10.1.**

![Formula, read automatically: n �n�](images/e8a422ae9a73.webp)

(1 + x)n = � xk k=0

*CAPITOLO 10. CALCOLO COMBINATORIO*

#### 10.3.1 Identità binomiali

**Teorema 10.4.** *Per i coefficienti binomiali valgono le seguenti identità:*

![Formula, read automatically: • �n� n−k k = �n � per k ≤n](images/e8619ddefd2f.webp)

![Formula, read automatically: • �n� k k−1 k = �n−1� + �n−1� per k ≤n](images/e2b7f2351da1.webp)

![Formula, read automatically: • �n��k � m n−k k m = �n ��n−m� per m ≤k ≤n](images/03128c711b5c.webp)

![Formula, read automatically: • �n k](images/4e39399b2c34.webp)

k=0 �n� = 2n

![Formula, read automatically: • �n+1� k=r r r r r+1 = �n �k� = �r� + �r+1� + . . . + �n� r • �n� k k−2 k−1 k = �n−2� + �n−2� + 2�n−2�](images/b1c7edd8b39f.webp)

#### 10.3.2 Triangolo di Pascal

Il triangolo di Pascal è una rappresentazione grafica dei coefficienti binomiali dove il (k + 1)-esimo elemento della (n + 1)-esima riga è �n� k .

### 10.4 Disposizioni con ripetizione e altre configurazioni

**Definizione 10.5.** Supponiamo di avere n oggetti di k tipi, con ri oggetti di tipo i (con r1 +r2 +. . .+ rk = n). Il numero di possibili disposizioni è:

![Formula, read automatically: � n � n! r1, r2, . . . , rk r1!r2! . . . rk!](images/a87c377700b6.webp)

**Definizione 10.6.** Supponiamo di voler selezionare r oggetti identici da distribuire in n gruppi distinti. Il numero di possibili selezioni è:

![Formula, read automatically: �r + n −1� �r + n −1� r](images/d8f8e6d5cce8.webp)

![Formula, read automatically: n −1](images/e70647fab24c.webp)

#### 10.4.1 Distribuzione di oggetti

**Teorema 10.5.** *Il numero di modi per distribuire* r *oggetti distinti in* n *scatole distinte è* nr*.*

**Teorema 10.6.** *Il numero di modi per distribuire* r *oggetti distinti in* n *scatole distinte, con* ri *oggetti* *nella scatola* i *(con* r1 + r2 + . . . + rn = r*) è:*

![Formula, read automatically: � r � r! r1, r2, . . . , rn r1!r2! . . . rn!](images/63f5e9d1d3da.webp)

**Teorema 10.7.** *Il numero di modi per distribuire* r *oggetti identici in* n *scatole distinte è* �r+n−1� r =

![Formula, read automatically: �r+n−1�](images/bdf2e53de7a2.webp)

n−1 *.*

### Capitolo 11

## Relazioni di ricorrenza

### 11.1 Definizione e tipi

**Definizione 11.1.** Una relazione di ricorrenza per una successione {an} è una formula che esprime an in funzione di uno o più termini precedenti della successione, per n ≥n0.

**Definizione 11.2.** La soluzione di una relazione di ricorrenza è la formula esplicita di an che dipende solo da n.

### 11.2 Relazioni lineari omogenee

**Definizione 11.3.** Una relazione di ricorrenza lineare omogenea di ordine r è una relazione della forma:

![Formula, read automatically: an = c1an−1 + c2an−2 + . . . + cran−r](images/dc6e36d99191.webp)

con r condizioni iniziali.

**Teorema 11.1.** *Per risolvere una relazione di ricorrenza lineare omogenea di ordine* r*, si pone* an = αn *e si risolve l’equazione caratteristica:*

![Formula, read automatically: αr −c1αr−1 −c2αr−2 −. . . −cr = 0](images/843830d8d7d3.webp)

*Se* α1, α2, . . . , αr *sono le* r *radici (possibilmente ripetute) dell’equazione caratteristica, allora la solu-* *zione generale è:*

![Formula, read automatically: an = d1αn 2 + . . . + drαn](images/cc020284037c.webp)

1 + d2αn r *dove i coefficienti* d1, d2, . . . , dr *si determinano usando le condizioni iniziali.*

**Teorema 11.2.** *Se una radice* α *dell’equazione caratteristica ha molteplicità* m*, allora la parte della* *soluzione generale corrispondente a questa radice è:*

![Formula, read automatically: (d1 + d2n + d3n2 + . . . + dmnm−1)αn](images/8761ed7d728d.webp)

### 11.3 Relazioni lineari non omogenee

**Definizione 11.4.** Una relazione lineare non omogenea di ordine r è una relazione della forma:

![Formula, read automatically: an = c1an−1 + c2an−2 + . . . + cran−r + f(n)](images/29fc0cd92f99.webp)

con r condizioni iniziali.

**Teorema 11.3.** *La soluzione generale di una relazione lineare non omogenea è la somma della soluzione* *generale dell’equazione omogenea associata e di una soluzione particolare dell’equazione non omogenea.*

*CAPITOLO 11. RELAZIONI DI RICORRENZA*

#### 11.3.1 Relazioni lineari non omogenee del primo ordine

**Teorema 11.4.** *Per risolvere una relazione del tipo* an = c · an−1 + f(n) *con condizione iniziale* a0*:*

- *Se* c = 1*, allora* an = a0 + �n k=1 f(k)*.*
- *Se* c̸ = 1*, allora:*

![Formula, read automatically: an = cna0 + � cn−kf(k) n](images/d13f37d55bf3.webp)

k=1

### 11.4 Casi particolari di relazioni di ricorrenza

#### 11.4.1 Successione di Fibonacci

**Definizione 11.5.** La successione di Fibonacci è definita dalla relazione di ricorrenza:

![Formula, read automatically: Fn = Fn−1 + Fn−2, per n ≥2](images/f5b83990bfcb.webp)

con condizioni iniziali F0 = 0 e F1 = 1.

**Teorema 11.5.** *La soluzione esplicita della successione di Fibonacci è:*

![Formula, read automatically: √ �n � 1 − √5 �n� −](images/a534f504cc8b.webp)

1 �� 1 + 5

![Formula, read automatically: Fn = √](images/0c819f4d9d43.webp)

5 2 2

#### 11.4.2 Relazioni di tipo "divide et impera"

**Definizione 11.6.** Una relazione di ricorrenza di tipo "divide et impera" ha la forma:

![Formula, read automatically: T(n) = a · T �n � + f(n) b](images/03d32e8eb452.webp)

dove a ≥1, b \> 1 e f(n) è una funzione data.

**Teorema 11.6** (Teorema Master)**.** *Sia* T(n) = a · T �n � b + f(n) *con* a ≥1*,* b \> 1*, e* f(n) = Θ(nd)*:*

- *Se* a \> bd*, allora* T(n) = Θ(nlogb a)*.*
- *Se* a = bd*, allora* T(n) = Θ(nlogb a log n)*.*
- *Se* a \< bd*, allora* T(n) = Θ(nd)*.*

### 11.5 Esempi e applicazioni

**Esempio 11.1** (Torre di Hanoi)**.** Il numero minimo di mosse Tn per spostare n dischi dalla prima piolo alla terza secondo le regole della Torre di Hanoi soddisfa la relazione:

Tn = 2Tn−1 + 1, T1 = 1

La soluzione è Tn = 2n −1.

**Esempio 11.2** (Problema dei conigli di Fibonacci)**.** Il numero di coppie di conigli Fn dopo n mesi, supponendo che inizialmente ci sia una coppia di conigli appena nati, che i conigli diventino fertili a due mesi e che ogni mese ogni coppia fertile generi una nuova coppia, soddisfa la relazione:

Fn = Fn−1 + Fn−2, F1 = 1, F2 = 1

Questa è proprio la successione di Fibonacci.

**Esempio 11.3** (Coefficienti binomiali)**.** I coefficienti binomiali soddisfano la relazione di ricorrenza:

![Formula, read automatically: �n� �n −1� �n −1� �n� �n� k k −1 k 0 n](images/bd89c8db07a8.webp)

= + , = = 1 *11.6. METODI DI SOLUZIONE PER CASI PARTICOLARI*

### 11.6 Metodi di soluzione per casi particolari

#### 11.6.1 Metodo delle iterazioni successive

Per risolvere relazioni di ricorrenza lineari non omogenee del primo ordine, possiamo applicare il metodo delle iterazioni successive:

Dato an = c · an−1 + f(n) con a0 dato, calcoliamo a1, a2, . . . iterativamente fino a identificare un pattern:

a1 = c · a0 + f(1) (11.1) a2 = c · a1 + f(2) = c2 · a0 + c · f(1) + f(2) (11.2) a3 = c · a2 + f(3) = c3 · a0 + c2 · f(1) + c · f(2) + f(3) (11.3)

Da cui si deduce il pattern generale:

![Formula, read automatically: an = cn · a0 + � cn−k · f(k) n](images/666901e8381d.webp)

k=1

#### 11.6.2 Metodo della funzione generatrice

Un altro potente strumento per risolvere relazioni di ricorrenza è l’uso delle funzioni generatrici:

**Definizione 11.7.** La funzione generatrice ordinaria di una successione {an}n≥0 è la serie di potenze:

![Formula, read automatically: G(x) = � anxn ∞](images/4bdf56112957.webp)

n=0

**Esempio 11.4.** Per la successione di Fibonacci, si ottiene:

![Formula, read automatically: x 1 −x −x2](images/1f2e9612b807.webp)

G(x) =

*Osservazione* 11.1*.* Le funzioni generatrici permettono di trasformare una relazione di ricorrenza in un’equazione algebrica, semplificando la ricerca della soluzione.

**Esempio 11.5.** Per risolvere la ricorrenza an = 2an−1 + 3n con a0 = 1, si può usare la funzione generatrice:

1 −3x

![Formula, read automatically: A B](images/df3620d86f6a.webp)

G(x) = (1 −2x)(1 −3x) = 1 −2x + 1 −3x dove A = 2 e B = −1, quindi an = 2 · 2n −3n.

### 11.7 Applicazioni in informatica

Le relazioni di ricorrenza trovano numerose applicazioni in informatica, specialmente nell’analisi degli algoritmi:

- Analisi della complessità degli algoritmi ricorsivi (es. mergesort, quicksort)
- Calcolo dei coefficienti binomiali per il triangolo di Pascal
- Risoluzione di problemi di programmazione dinamica
- Modellazione di processi stocastici e sistemi dinamici

**Esempio 11.6** (Complessità del Mergesort)**.** L’algoritmo Mergesort ha una complessità temporale che soddisfa la relazione:

T(n) = 2T �n � + Θ(n)

Applicando il Teorema Master con a = 2, b = 2 e d = 1, si ha a = bd, quindi T(n) = Θ(n log n).

*CAPITOLO 11. RELAZIONI DI RICORRENZA*

**Esempio 11.7** (Complessità della ricerca binaria)**.** L’algoritmo di ricerca binaria ha una complessità temporale che soddisfa la relazione:

T(n) = T �n � + Θ(1)

Applicando il Teorema Master con a = 1, b = 2 e d = 0, si ha a = bd, quindi T(n) = Θ(log n).

## Bibliografia

\[1\] Cormen, T.H., Leiserson, C.E., Rivest, R.L., Stein, C. (2009). *Introduction to Algorithms*. MIT Press.

\[2\] Kleinberg, J., Tardos, É. (2005). *Algorithm Design*. Pearson Education.

\[3\] Rosen, K.H. (2011). *Discrete Mathematics and Its Applications*. McGraw-Hill.

\[4\] Graham, R.L., Knuth, D.E., Patashnik, O. (1994). *Concrete Mathematics: A Foundation for* *Computer Science*. Addison-Wesley.

\[5\] Sedgewick, R., Flajolet, P. (2013). *An Introduction to the Analysis of Algorithms*. Addison-Wesley.
