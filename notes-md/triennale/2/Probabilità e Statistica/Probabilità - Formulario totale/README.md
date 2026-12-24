---
title: "Probabilità - Formulario totale"
lang: it
pages: 16
---

# Probabilità - Formulario totale

## 1 Schemi per la Risoluzione degli Esercizi

### 1.1 Esercizio Tipo 1: Calcolo di Media e Varianza

Schema di Risoluzione - Esercizio 1

Questo esercizio richiede il calcolo di media e varianza di diverse variabili aleatorie. La metodologia varia in base al tipo di distribuzione.

**Caso 1: Variabile aleatoria discreta con distribuzione esplicitata**

![Formula, read automatically: • E\[X\] = �i xiP(X = xi)](images/5ed7f9d4260a.webp)

- V ar\[X\] = E\[X2\] −E\[X\]2 = �i x2

![Formula, read automatically: i P(X = xi) −E\[X\]2](images/1eb57c170fe4.webp)

**Caso 2: Variabile aleatoria uniforme continua su** \[a, b\]

- E\[X\] = a+b 2
- V ar\[X\] = (b−a)2 12

**Caso 3: Variabile aleatoria con funzione di ripartizione data**

- Derivare per ottenere la densit\`a: fX(x) = F ′

X(x)

- Calcolare: E\[X\] = �+∞

![Formula, read automatically: −∞xfX(x)dx](images/e830fd38ef9b.webp)

- Calcolare: V ar\[X\] = �+∞

![Formula, read automatically: −∞x2fX(x)dx −E\[X\]2](images/1342465d4dee.webp)

**Caso 4: Variabile aleatoria trasformata** X = g(Y )

- Se Y \`e discreta: E\[X\] = E\[g(Y )\] = �i g(yi)P(Y = yi)
- Se Y \`e continua: E\[X\] = E\[g(Y )\] = �+∞

![Formula, read automatically: −∞g(y)fY (y)dy](images/291da1d249c3.webp)

- Calcolare E\[X2\] sostituendo g(y) con g(y)2 nelle formule precedenti
- V ar\[X\] = E\[X2\] −E\[X\]2

Esempio - Esercizio 1

**Problema:** Sia X = eZ dove Z ∼Exp(2). Calcolare E\[X\] e V ar\[X\].

**Soluzione:** Per Z ∼Exp(2), abbiamo fZ(z) = 2e−2z per z \> 0

![Formula, read automatically: �∞ ez · 2e−2zdz = �∞ 2e−zdz = 2 · �∞ e−zdz = 2](images/d446e90c82db.webp)

E\[X\] = E\[eZ\] = 0 0 0

![Formula, read automatically: �∞ e2z · 2e−2zdz = �∞ 2dz](images/bc9f4a9d567b.webp)

E\[X2\] = E\[e2Z\] = 0 0

L’integrale diverge, quindi V ar\[X\] = ∞

### 1.2 Esercizio Tipo 2: Analisi di Variabili Aleatorie Correlate

Questo esercizio analizza due variabili aleatorie correlate, spesso definite a partire da v.a. Rademacher o Bernoulli.

**Passo 1: Calcolare** E\[X\] **e** E\[Y \]

- Per v.a. composte, usare linearit\`a: E\[aU + bV \] = aE\[U\] + bE\[V \]
- Per prodotti di v.a. indipendenti: E\[UV \] = E\[U\]E\[V \]

**Passo 2: Calcolare** V ar\[X\] **e** V ar\[Y \]

- V ar\[X\] = E\[X2\] −E\[X\]2
- Calcolare E\[X2\] usando la definizione di X

**Passo 3: Calcolare** Cov\[X, Y \]

![Formula, read automatically: • Cov\[X, Y \] = E\[XY \] −E\[X\]E\[Y \]](images/067ef4073571.webp)

- Calcolare E\[XY \] sostituendo le definizioni di X e Y

**Passo 4: Analizzare l’indipendenza**

- Se Cov\[X, Y \]̸ = 0, allora X e Y non sono indipendenti
- Se Cov\[X, Y \] = 0, verificare la distribuzione congiunta per confermare l’indipendenza

**Passo 5: Determinare la legge congiunta**

- Per ogni coppia di valori (x, y) che X e Y possono assumere, calcolare P(X = x, Y = y)
- Costruire una tabella con tutti i valori possibili

**Casi frequenti:**

- Se ξi ∼Rad(1/2) allora P(ξi = 1) = P(ξi = −1) = 1/2, E\[ξi\] = 0, V ar\[ξi\] = 1
- Se ξi ∼Ber(1/2) allora P(ξi = 1) = P(ξi = 0) = 1/2, E\[ξi\] = 1/2, V ar\[ξi\] = 1/4

Esempio - Esercizio 2

**Problema:** Siano ξ1, ξ2, ξ3 v.a. indipendenti con distribuzione di Rademacher di parametro 1/2. Definiamo X = ξ1 · (ξ1 −ξ2) e Y = ξ3 · (ξ1 + ξ2). Determinare media, varianza, covarianza e stabilire se sono indipendenti. **Soluzione:**

E\[X\] = E\[ξ1 · (ξ1 −ξ2)\] = E\[ξ2 1 −ξ1ξ2\] = E\[ξ2 1\] −E\[ξ1\]E\[ξ2\] = 1 −0 = 1

E\[Y \] = E\[ξ3 · (ξ1 + ξ2)\] = E\[ξ3\]E\[ξ1 + ξ2\] = 0 · (0 + 0) = 0

E\[X2\] = E\[(ξ1(ξ1 −ξ2))2\] = E\[ξ2 1(ξ1 −ξ2)2\] = E\[ξ2 1\]E\[(ξ1 −ξ2)2\] = 1 · (E\[ξ2 2\] −2E\[ξ1ξ2\]) = 1 · (1 + 1 −0) = 2 1\] + E\[ξ2

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 2 −1 = 1

Analogamente, si pu\`o calcolare V ar\[Y \] = 2

Per la covarianza:

Cov\[X, Y \] = E\[XY \] −E\[X\]E\[Y \] = E\[ξ1(ξ1 −ξ2)ξ3(ξ1 + ξ2)\] −1 · 0 = E\[ξ1ξ3(ξ1 −ξ2)(ξ1 + ξ2)\] = E\[ξ1ξ3(ξ2 2)\] 1 −ξ2 = E\[ξ1ξ3\]E\[ξ2 2\] = 0 · 0 = 0 1 −ξ2

Anche se Cov\[X, Y \] = 0, per verificare l’indipendenza dobbiamo analizzare la distribuzione congiunta.

### 1.3 Esercizio Tipo 3: Approssimazioni di Somme di Bernoulli

Questo esercizio riguarda somme di variabili aleatorie di Bernoulli e richiede l’uso di diverse approssimazioni per stimare una probabilit\`a.

**Passo 1: Identificare i parametri**

- X1, X2, . . . , Xn sono v.a. Bernoulli i.i.d. con P(Xi = 1) = p

![Formula, read automatically: • S = �n](images/fdd549f06002.webp)

i=1 Xi \`e la somma

- E\[S\] = np e V ar\[S\] = np(1 −p)
- Si vuole stimare N = min{n ∈N : P(S ≤n) ≥α} per un dato α (tipicamente 0.95, 0.98 o 0.99)

**Passo 2: Applicare la disuguaglianza di Chebyshev**

![Formula, read automatically: • P(\|S −E\[S\]\| ≥t) ≤V ar\[S\]](images/c2e9e4722eb2.webp)

t2

- Per ottenere P(S ≤N) ≥α, dobbiamo avere P(S \> N) ≤1 −α
- Se N −E\[S\] = t, allora P(S −E\[S\] \> t) ≤V ar\[S\]

![Formula, read automatically: t2 ≤1 −α](images/0a0c2827a1b2.webp)

- Risolvere per t: t ≥ � V ar\[S\]

![Formula, read automatically: 1−α](images/b33219846d3f.webp)

- Quindi N ≥E\[S\] + � V ar\[S\]

![Formula, read automatically: 1−α](images/c07ff7d5adf7.webp)

**Passo 3: Applicare l’approssimazione normale**

![Formula, read automatically: • S ≈N(E\[S\], V ar\[S\])](images/8f4bd9af75fa.webp)

![Formula, read automatically: � N+0.5−E\[S\] � V ar\[S\]](images/caeda39447e6.webp)

- Con correzione di continuit\`a: P(S ≤N) ≈P(S \< N + 0.5) = Φ √

![Formula, read automatically: � N+0.5−E\[S\] � V ar\[S\]](images/f00f9a1bc808.webp)

- Dobbiamo avere Φ √ ≥α
- Dalla tabella della normale standard, troviamo zα tale che Φ(zα) = α
- Quindi N+0.5−E\[S\]

![Formula, read automatically: √ ≥zα V ar\[S\]](images/166226c88d8f.webp)

- Risolvendo per N: N ≥E\[S\] −0.5 + zα�V ar\[S\]

**Passo 4: Applicare l’approssimazione di Poisson**

- Se n \`e grande e p \`e piccolo (tipicamente n ≥20 e np ≤10)

![Formula, read automatically: • S ≈Poi(λ) con λ = np](images/4fb86e5d3bf6.webp)

- Calcolare P(S ≤N) = �N e−λλk k=0 k!
- Trovare il minimo N tale che P(S ≤N) ≥α usando le tavole di Poisson

Esempio - Esercizio 3

**Problema:** Siano X1, X2, . . . , X900 v.a. indipendenti e identicamente distribuite con comune distribuzione di Bernoulli di parametro 1/300. Poniamo S = �900 i=1 Xi e N = min{n ∈N : P(S ≤n) ≥0.98}. Stimare N.

**Soluzione:** E\[S\] = 900 · 1 300 = 3 e V ar\[S\] = 900 · 1 300) ≈3 300 · (1 − 1 a) Disuguaglianza di Chebyshev:

![Formula, read automatically: P(\|S −3\| ≥t) ≤3](images/c6262c97f445.webp)

t2 t2 ≤0.02 ⇒t2 ≥ 3 3 0.02 = 150 ⇒t ≥12.25

N ≥3 + 12.25 ≈16 b) Approssimazione di Poisson:

![Formula, read automatically: S ≈Poi(3)](images/cc5d68c5a157.webp)

![Formula, read automatically: N e−33k](images/25043f5f731d.webp)

P(S ≤N) = � ≥0.98 k!

k=0

Dalla tabella di Poisson con λ = 3, troviamo che N = 7 d\`a P(S ≤7) ≈0.9888 ≥0.98 c) Approssimazione normale:

�N + 0.5 −3 �

![Formula, read automatically: P(S ≤N) ≈Φ √ ≥0.98](images/eea0c179f637.webp)

3

![Formula, read automatically: �N −2.5 �](images/1a703d5fec40.webp)

Φ √ ≥0.98 3

Dalla tabella della normale standard, Φ(2.05) ≈0.98 √

![Formula, read automatically: N −2.5](images/10e390cde440.webp)

√ ≥2.05 ⇒N ≥2.5 + 2.05 3 ≈6.05 3

Arrotondando, N ≥7

Quindi la stima pi\`u accurata \`e N = 7 (usando Poisson o normale).

### 1.4 Esercizio Tipo 4: Problemi Vari di Probabilit\`a Applicata

Il quarto esercizio varia maggiormente ma segue alcuni pattern ricorrenti:

**Categoria 1: Problemi su grafi direzionati**

- Identificare i nodi e le probabilit\`a di transizione
- Per ogni nodo i, definire pi = probabilit\`a di raggiungere il nodo obiettivo
- Scrivere equazioni ricorsive: pi = �j pij · pj dove pij \`e la probabilit\`a di andare da i a j
- Risolvere il sistema di equazioni lineari

**Categoria 2: Trasformazioni di variabili aleatorie**

- Trovare ϕ : \[0, 1\] →R tale che Y = ϕ(ξ) abbia una distribuzione specificata
- Se Y \`e discreta con P(Y = yi) = pi:

(a) Dividere \[0, 1\] in intervalli di lunghezza pi (b) Definire ϕ(x) = yi quando x \`e nell’intervallo corrispondente

- Se Y \`e continua con funzione di ripartizione FY , usare ϕ = F −1

Y

**Categoria 3: Problemi di intervalli di confidenza**

- Per stimare δ tale che P(\| ¯S −µ\| \< δ) ≥1 −α:

(a) Usare l’approssimazione normale: ¯S ≈N(µ, σ2/n)

![Formula, read automatically: (b) P(\| ¯S −µ\| \< δ) = P �\| ¯S−µ σ/√n σ/√n σ/√n\| \< δ � = 2Φ � δ � −1](images/9d86d451666b.webp)

(c) Trovare zα/2 tale che Φ(zα/2) = 1 −α/2 (d) Quindi δ = zα/2 · σ √n

**Categoria 4: Problemi di tempo di attesa (catene di Markov)**

- Definire µi = tempo medio per raggiungere lo stato obiettivo da i
- Scrivere equazioni ricorsive: µi = 1 + �j pijµj
- Risolvere il sistema di equazioni lineari

Esempio - Esercizio 4 (Grafi direzionati)

**Problema:** Un pacchetto di dati deve essere trasmesso da un terminale O ad un terminale A. Ad ogni nodo, il pacchetto viene ritrasmesso scegliendo una connessione casuale tra quelle uscenti. Calcolare la probabilit\`a che il pacchetto arrivi in A.

**Soluzione:** Definiamo pX = probabilit\`a di raggiungere A partendo dal nodo X.

Sappiamo che pA = 1 e pB = 0 (se B \`e un terminale diverso da A).

Se O ha connessioni a K e L con probabilit\`a 1/2 ciascuna:

![Formula, read automatically: pO = 1 2pL](images/b15964ad84ce.webp)

2pK + 1

Se K ha connessioni verso A, B e L con probabilit\`a 1/3 ciascuna:

pK = 1 3 · 0 + 1 3 + 1 3 · 1 + 1 3 · pL = 1 3pL

Se L ha connessioni verso K e B con probabilit\`a 1/2 ciascuna:

pL = 1 2 · 0 = 1 2pK + 1 2pK

Risolvendo il sistema:

pL = 1

![Formula, read automatically: 2pK](images/d7794a6b2477.webp)

pK = 1 3pL = 1 3 · 1 3 + 1 3 + 1 3 + 1 2pK = 1 6pK 5 3 ⇒pK = 2 6pK = 1 5 pL = 1 5 = 1 2 · 2 5 pO = 1 5 + 1 5 = 1 10 = 3 2 · 2 2 · 1 5 + 1 10

La probabilit\`a che il pacchetto arrivi in A \`e 3 10.

Esempio - Esercizio 4 (Trasformazione di variabili aleatorie)

**Problema:** Sia ξ una v.a. con distribuzione uniforme continua su (0, 1). Trovare una funzione ϕ : (0, 1) →N tale che Y = ϕ(ξ) abbia la distribuzione P(Y = 1) = 1/12, P(Y = 2) = 1/6, P(Y = 3) = 1/4, P(Y = 4) = 1/12, P(Y = 5) = 1/4, P(Y = 6) = 1/6.

**Soluzione:** Dividiamo (0, 1) in intervalli di lunghezza corrispondente alle probabilit\`a desiderate:

![Formula, read automatically: • • • • • • • • • •](images/d25803f802a8.webp)

1 se 0 \< x ≤ 1 12 2 se 1 12 + 1 12 12 \< x ≤ 1 6 = 3 3 se 3 12 + 1 12 12 \< x ≤ 3 4 = 6 ϕ(x) = 4 se 6 12 + 1 12 12 \< x ≤ 6 12 = 7

![Formula, read automatically: • • • • • • • • •](images/26264296f2f9.webp)

5 se 7 12 + 1 12 12 \< x ≤ 7 4 = 10 6 se 10

![Formula, read automatically: 12 \< x \< 1](images/559b079675dc.webp)

## 2 Lettura delle Tavole Statistiche

### 2.1 Tavola della Distribuzione Normale Standard

Lettura della Tavola della Normale Standard

La tavola della normale standard riporta i valori Φ(z) = P(Z ≤z) dove Z ∼N(0, 1).

**Procedura per leggere la tavola:**

1. Individuare il valore z desiderato combinando la riga (primo decimale) e la colonna (secondo decimale) 2. Il valore nella cella corrispondente \`e Φ(z)

**Per trovare un valore** z **dato** Φ(z) = α**:**

1. Cercare nella tavola il valore pi\`u vicino a α

2. Leggere il corrispondente valore z combinando riga e colonna

**Propriet\`a utili:**

- Φ(−z) = 1 −Φ(z)
- P(a \< Z \< b) = Φ(b) −Φ(a)
- P(\|Z\| \< a) = 2Φ(a) −1
- P(\|Z\| \> a) = 2(1 −Φ(a))

Esempio - Uso della Tavola Normale

**Problema:** Trovare z tale che Φ(z) = 0.98.

**Soluzione:** Cerchiamo nella tavola il valore 0.98 o il pi\`u vicino. Troviamo 0.9798 nella riga 2.0 e colonna 0.06, quindi z ≈2.06.

**Problema:** Calcolare P(−1.5 \< Z \< 2.3).

**Soluzione:** P(−1.5 \< Z \< 2.3) = Φ(2.3) −Φ(−1.5) = Φ(2.3) −(1 −Φ(1.5))

Dalla tavola: Φ(2.3) ≈0.9893 e Φ(1.5) ≈0.9332

Quindi P(−1.5 \< Z \< 2.3) = 0.9893 −(1 −0.9332) = 0.9893 −0.0668 = 0.9225

Importante

Per calcolare P(S ≤n) utilizzando l’approssimazione normale:

- Se S \`e una somma di variabili discrete, applicare la correzione di continuit\`a:

![Formula, read automatically: � n + 0.5 −E\[S\] � �V ar\[S\]](images/7dfaec14e501.webp)

P(S ≤n) ≈P(S \< n + 0.5) = Φ

- Cercare nella tavola il valore di Φ(z) dove z = n+0.5−E\[S\]

![Formula, read automatically: √ V ar\[S\]](images/1e18760a325d.webp)

### 2.2 Tavola della Distribuzione di Poisson

Lettura della Tavola di Poisson

La tavola della distribuzione di Poisson riporta i valori della funzione di ripartizione FP oi(λ)(x) = P(X ≤x) dove X ∼Poi(λ).

**Procedura per leggere la tavola:**

1. Individuare il parametro λ nella prima colonna

2. Leggere sulla riga corrispondente fino alla colonna x desiderata

3. Il valore nella cella \`e P(X ≤x)

**Per trovare un valore** x **dato** P(X ≤x) = α **per un** λ **fisso:**

1. Individuare la riga corrispondente al parametro λ

2. Cercare il primo valore ≥α muovendosi da sinistra a destra

3. Il numero della colonna corrispondente \`e il valore x cercato

Esempio - Uso della Tavola di Poisson

**Problema:** Per X ∼Poi(2), trovare il minimo k tale che P(X ≤k) ≥0.98.

**Soluzione:** Nella riga corrispondente a λ = 2, cerchiamo il primo valore ≥0.98. Troviamo 0.983 nella colonna 5, quindi k = 5.

**Problema:** Per X ∼Poi(3.5), calcolare P(X = 3).

**Soluzione:** P(X = 3) = P(X ≤3)−P(X ≤2) Dalla tavola: P(X ≤3) ≈0.6472 e P(X ≤2) ≈0.3212 Quindi P(X = 3) = 0.6472 −0.3212 = 0.326

Importante

Per approssimare una distribuzione binomiale con Poisson:

- Bin(n, p) ≈Poi(np) quando n \`e grande, p \`e piccolo e np \`e moderato (tipicamente n ≥20 e np ≤10)
- La condizione \`e che limn→∞npn = λ (costante finita)

## 3 Distribuzioni Notevoli

### 3.1 Distribuzione di Bernoulli

Distribuzione di Bernoulli - Ber(p)

Una v.a. X ha distribuzione di Bernoulli di parametro p ∈\[0, 1\] se:

P(X = 1) = p, P(X = 0) = 1 −p

**Propriet\`a:**

- E\[X\] = p
- V ar\[X\] = p(1 −p)
- Funzione generatrice dei momenti: MX(t) = (1 −p) + pet

### 3.2 Distribuzione di Rademacher

Distribuzione di Rademacher - Rad(p)

Una v.a. X ha distribuzione di Rademacher di parametro p ∈\[0, 1\] se:

P(X = 1) = p, P(X = −1) = 1 −p

**Propriet\`a:**

- E\[X\] = 2p −1
- V ar\[X\] = 4p(1 −p)
- Per p = 1/2: E\[X\] = 0, V ar\[X\] = 1, E\[X2\] = 1

### 3.3 Distribuzione Binomiale

Distribuzione Binomiale - Bin(n, p)

Una v.a. X ha distribuzione binomiale di parametri n ∈N e p ∈\[0, 1\] se:

![Formula, read automatically: �n�pk(1 −p)n−k, k ∈{0, 1, . . . , n} k](images/40e352cc6657.webp)

P(X = k) =

**Propriet\`a:**

- E\[X\] = np

![Formula, read automatically: • V ar\[X\] = np(1 −p)](images/4ed053c236ba.webp)

- Relazione ricorsiva: P(X = k + 1) = p k+1 · P(X = k)

![Formula, read automatically: 1−p · n−k](images/988d308796b0.webp)

- Simmetria: PBin(n,p)(k) = PBin(n,1−p)(n −k)
- Somma di binomiali con stesso p: Bin(n1, p) + Bin(n2, p) = Bin(n1 + n2, p)

### 3.4 Distribuzione di Poisson

Distribuzione di Poisson - Poi(λ)

Una v.a. X ha distribuzione di Poisson di parametro λ \> 0 se:

![Formula, read automatically: P(X = k) = e−λλk , k ∈{0, 1, 2, . . .}](images/fa6452303c83.webp)

k!

**Propriet\`a:**

- E\[X\] = λ

![Formula, read automatically: • V ar\[X\] = λ](images/63eb8ababc34.webp)

- Funzione di ripartizione: FX(x) = P(X ≤x) = �⌊x⌋ e−λλk k=0 k!
- Somma di Poisson indipendenti: Poi(λ1) + Poi(λ2) = Poi(λ1 + λ2)
- Approssimazione della binomiale: Bin(n, p) ≈Poi(np) per n grande e p piccolo

### 3.5 Distribuzione Uniforme Discreta

Distribuzione Uniforme Discreta - Unif{a, a + 1, . . . , b}

Una v.a. X ha distribuzione uniforme discreta su {a, a + 1, . . . , b} se:

1

![Formula, read automatically: P(X = k) = b −a + 1, k ∈{a, a + 1, . . . , b}](images/91b00bba9e45.webp)

**Propriet\`a:**

- E\[X\] = a+b 2
- V ar\[X\] = (b−a+1)2−1 12

### 3.6 Distribuzione Uniforme Continua

Distribuzione Uniforme Continua - Unif\[a, b\]

Una v.a. X ha distribuzione uniforme continua su \[a, b\] se ha densit\`a:

1

![Formula, read automatically: fX(x) = b −a1\[a,b\](x)](images/4a2e0ba915bf.webp)

**Propriet\`a:**

- E\[X\] = a+b 2
- V ar\[X\] = (b−a)2 12

![Formula, read automatically: • 0 se x \< a • x−a se a ≤x \< b • • 1 se x ≥b](images/7eee32ec2be1.webp)

- Funzione di ripartizione: FX(x) = • b−a

![Formula, read automatically: • P(X ∈\[c, d\]) = d−c b−a per \[c, d\] ⊂\[a, b\]](images/06e187cd2939.webp)

### 3.7 Distribuzione Esponenziale

Distribuzione Esponenziale - Exp(λ)

Una v.a. X ha distribuzione esponenziale di parametro λ \> 0 se ha densit\`a:

![Formula, read automatically: fX(x) = λe−λx1\[0,∞)(x)](images/65fab9e12a94.webp)

**Propriet\`a:**

- E\[X\] = 1 λ
- V ar\[X\] = 1 λ2 �0 se x \< 0
- Funzione di ripartizione: FX(x) =

![Formula, read automatically: 1 −e−λx se x ≥0](images/b551dd97aca3.webp)

- Propriet\`a di assenza di memoria: P(X \> s + t\|X \> s) = P(X \> t)

![Formula, read automatically: • P(X \> t) = e−λt per t ≥0](images/bc91dba1ffb3.webp)

- Se X1, X2, . . . , Xn sono v.a. esponenziali indipendenti di parametri λ1, λ2, . . . , λn, allora

![Formula, read automatically: min{X1, X2, . . . , Xn} ∼Exp(λ1 + λ2 + . . . + λn)](images/984966a31c1b.webp)

### 3.8 Distribuzione Normale

Distribuzione Normale - N(µ, σ2)

Una v.a. X ha distribuzione normale di parametri µ ∈R e σ2 \> 0 se ha densit\`a:

![Formula, read automatically: σ 2π e−(x−µ)2](images/15bac1a13bcc.webp)

1 fX(x) = √ 2σ2

**Propriet\`a:**

- E\[X\] = µ
- V ar\[X\] = σ2
- Se X ∼N(µ, σ2), allora Z = X−µ σ ∼N(0, 1)
- Se X ∼N(0, 1), allora Φ(x) = P(X ≤x) = �x 1

![Formula, read automatically: −∞ 2 dt √2πe−t2](images/f955c6f0cde7.webp)

- Simmetria: Φ(−x) = 1 −Φ(x)
- Combinazione lineare: Se X ∼N(µX, σ2

![Formula, read automatically: X) e Y ∼N(µY , σ2](images/7a758549ae8a.webp)

Y ) sono indipendenti, allora aX + bY ∼

![Formula, read automatically: N(aµX + bµY , a2σ2 Y )](images/72fb4420215b.webp)

X + b2σ2

- Somma: Se X1, X2, . . . , Xn sono v.a. normali indipendenti con Xi ∼N(µi, σ2 i ), allora �n

![Formula, read automatically: i=1 Xi ∼ N(�n i=1 σ2 i=1 µi, �n i )](images/2816df4cc95f.webp)

## 4 Teoremi e Formule Fondamentali

### 4.1 Valore Atteso e Varianza

Propriet\`a del Valore Atteso

- Linearit\`a: E\[aX + bY \] = aE\[X\] + bE\[Y \]
- Costanti: E\[c\] = c
- Indipendenza: Se X e Y sono indipendenti, allora E\[XY \] = E\[X\]E\[Y \]
- Funzioni: E\[g(X)\] = �x g(x)P(X = x) (caso discreto) o E\[g(X)\] = � g(x)fX(x)dx (caso continuo)

Propriet\`a della Varianza

- Definizione: V ar\[X\] = E\[(X −E\[X\])2\] = E\[X2\] −E\[X\]2
- Costanti: V ar\[c\] = 0, V ar\[aX + b\] = a2V ar\[X\]
- Somma: V ar\[X + Y \] = V ar\[X\] + V ar\[Y \] + 2Cov\[X, Y \]
- Indipendenza: Se X e Y sono indipendenti, allora V ar\[X + Y \] = V ar\[X\] + V ar\[Y \]

### 4.2 Covarianza e Correlazione

Covarianza e Correlazione

- Covarianza: Cov\[X, Y \] = E\[(X −E\[X\])(Y −E\[Y \])\] = E\[XY \] −E\[X\]E\[Y \]
- Propriet\`a della covarianza:

![Formula, read automatically: – Cov\[X, X\] = V ar\[X\] – Cov\[aX + b, cY + d\] = ac · Cov\[X, Y \] – Cov\[X + Y, Z\] = Cov\[X, Z\] + Cov\[Y, Z\]](images/44d69026efba.webp)

- Coefficiente di correlazione: ρ(X, Y ) = Cov\[X,Y \]

![Formula, read automatically: √ V ar\[X\]V ar\[Y \]](images/88518671d515.webp)

![Formula, read automatically: • −1 ≤ρ(X, Y ) ≤1](images/fa0a227ab3ad.webp)

- ρ(X, Y ) = ±1 se e solo se esiste una relazione lineare Y = aX + b con a̸ = 0

### 4.3 Disuguaglianze

Disuguaglianze Probabilistiche

- Disuguaglianza di Markov: Se X ≥0, allora P(X ≥a) ≤E\[X\] a per ogni a \> 0
- Disuguaglianza di Chebyshev: P(\|X −E\[X\]\| ≥a) ≤V ar\[X\] a2 per ogni a \> 0 k2 dove σ2 = V ar\[X\]
- Versione con deviazione standard: P(\|X −E\[X\]\| ≥kσ) ≤ 1
- Disuguaglianza di Chernoff (per X ∼Bin(n, p)): Per t \> 0

![Formula, read automatically: � eδ �np](images/2e2de98704d6.webp)

P(X ≥(1 + δ)np) ≤ (1 + δ)1+δ

![Formula, read automatically: P(X ≤(1 −δ)np) ≤e−δ2np/2 per 0 \< δ \< 1](images/ec209d0a2280.webp)

### 4.4 Teoremi Limite

Legge dei Grandi Numeri e Teorema del Limite Centrale

- Legge dei grandi numeri (debole): Se X1, X2, . . . sono v.a. i.i.d. con E\[Xi\] = µ, allora per ogni ε \> 0

![Formula, read automatically: n→∞ ������ 1 n Xi −µ n i=1 �����\< ε� = 1](images/633451010e49.webp)

lim P �

- Teorema del limite centrale: Se X1, X2, . . . sono v.a. i.i.d. con E\[Xi\] = µ e V ar\[Xi\] = σ2 \< ∞, allora

![Formula, read automatically: �n i=1 Xi −nµ −→N(0, 1) σ√n d](images/8ad7bba3f7fa.webp)

o in forma equivalente, per ogni a \< b

![Formula, read automatically: lim P a \< i=1 Xi −nµ � n→∞ � �n σ√n \< b = Φ(b) −Φ(a)](images/556e55e2a351.webp)

### 4.5 Trasformazioni di Variabili Aleatorie

Trasformazione di Variabili Aleatorie

- Se Y = g(X) con g strettamente monotona e X continua con densit\`a fX:

![Formula, read automatically: fY (y) = fX(g−1(y)) · ���� d dy g−1(y)����](images/53ee6e231a06.webp)

- Funzione di ripartizione: FY (y) = P(Y ≤y) = P(g(X) ≤y) �FX(g−1(y)) se g \`e crescente

FY (y) = 1 −FX(g−1(y)) se g \`e decrescente

- Metodo della funzione di ripartizione: Per trovare fY (y), calcolare FY (y) e poi derivare

Massimo e Minimo di Variabili Aleatorie

Se X1, X2, . . . , Xn sono v.a. indipendenti con funzioni di ripartizione FX1, FX2, . . . , FXn, allora:

![Formula, read automatically: • Fmin{X1,X2,...,Xn}(x) = 1 −�n](images/df7c034fdd24.webp)

i=1(1 −FXi(x))

![Formula, read automatically: • Fmax{X1,X2,...,Xn}(x) = �n i=1 FXi(x)](images/1a6190f74683.webp)

Se le Xi sono i.i.d. con funzione di ripartizione F:

![Formula, read automatically: • Fmin{X1,X2,...,Xn}(x) = 1 −(1 −F(x))n](images/580431326e3c.webp)

![Formula, read automatically: • Fmax{X1,X2,...,Xn}(x) = F(x)n](images/0ee67bfacb88.webp)

### 4.6 Probabilit\`a Condizionata e Indipendenza

Probabilit\`a Condizionata

- Definizione: P(A\|B) = P (A∩B)

P (B) per P(B) \> 0

- Formula di Bayes: P(A\|B) = P (B\|A)P (A)

P (B)

- Probabilit\`a totali: P(B) = �i P(B\|Ai)P(Ai) dove {Ai} \`e una partizione di Ω

Indipendenza

- Eventi A e B sono indipendenti se P(A ∩B) = P(A)P(B)
- Variabili aleatorie X e Y sono indipendenti se:
- Per v.a. discrete: P(X = x, Y = y) = P(X = x)P(Y = y) per ogni x, y
- Per v.a. continue: fX,Y (x, y) = fX(x)fY (y) per ogni x, y
- In generale: FX,Y (x, y) = FX(x)FY (y) per ogni x, y
- Se X e Y sono indipendenti, allora E\[XY \] = E\[X\]E\[Y \] e Cov\[X, Y \] = 0
- Attenzione: Cov\[X, Y \] = 0 non implica indipendenza (solo il viceversa)

## 5 Appendice: Formule di Regressione e Ottimizzazione

### 5.1 Minimizzazione dell’Errore Quadratico Medio

Regressione Lineare

Per trovare a, b che minimizzano E\[(Y −(aX + b))2\]:

![Formula, read automatically: a∗= Cov\[X, Y \] V ar\[X\] b∗= E\[Y \] −a∗E\[X\] = E\[Y \] −Cov\[X, Y \] V ar\[X\] E\[X\]](images/91606e0aeba0.webp)

Il valore minimo dell’errore quadratico medio \`e:

min E\[(Y −(aX + b))2\] = V ar\[Y \] · (1 −ρ2(X, Y ))

![Formula, read automatically: a,b](images/4ecf81e59361.webp)

dove ρ(X, Y ) \`e il coefficiente di correlazione.

### 5.2 Intervalli di Confidenza

Intervallo di Confidenza per la Media

Per stimare µ con un intervallo di confidenza di livello 1 −α a partire da un campione X1, X2, . . . , Xn i.i.d.:

![Formula, read automatically: �¯X −zα/2 · σ √n, ¯X + zα/2 · σ � √n](images/2488eb798c34.webp)

dove ¯X = 1 i=1 Xi \`e la media campionaria, σ \`e la deviazione standard (nota) e zα/2 \`e tale che Φ(zα/2) =

![Formula, read automatically: n �n](images/1bf72d2f34ee.webp)

1 −α/2.

Se σ \`e incognita, si usa la deviazione standard campionaria s e la distribuzione t di Student:

![Formula, read automatically: �¯X −tn−1,α/2 · s √n, ¯X + tn−1,α/2 · s � √n](images/e8371fe18415.webp)

dove s2 = 1 i=1(Xi −¯X)2 e tn−1,α/2 \`e il quantile della distribuzione t di Student con n−1 gradi di libert\`a.

![Formula, read automatically: n−1 �n](images/c427c9a4ce85.webp)
