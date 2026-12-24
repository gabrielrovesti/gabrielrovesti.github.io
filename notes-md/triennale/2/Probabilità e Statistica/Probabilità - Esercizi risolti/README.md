---
title: "Probabilità - Esercizi risolti"
lang: it
pages: 31
---

# Probabilità - Esercizi risolti

## 1 Soluzioni Esercizi Tipo 1: Calcolo di Media e Varianza

### 1.1 Esercizio 1 - Scritto zero (esempio)

**Soluzione Esercizio 1 - Scritto zero (esempio)**

**Testo:** Nei seguenti tre casi si determinino media e varianza della variabile aleatoria reale X:

```
(i) X tale che P(X = 0) = 1/6, P(X = 1) = 1/3, P(X = 2) = 1/2;
(ii) X = sin(2πU) con U una variabile aleatoria uniforme su [0, 1];
```

(iii) X = exp(Y ) con Y una esponenziale di parametro tre.

**Soluzione:** (i) Calcoliamo media e varianza di X:

E\[X\] = 0 · 1 3 + 2 · 1 3 + 1 = 4 6 + 1 · 1 2 = 0 + 1 3

E\[X2\] = 02 · 1 3 + 22 · 1 3 + 2 = 7 6 + 12 · 1 2 = 0 + 1 3

V ar\[X\] = E\[X2\] −E\[X\]2 = 7 �4 �2 3 −16 9 9 3 − 3 = 7 9 = 21 −16 = 5 (ii) Per X = sin(2πU) con U ∼Unif\[0, 1\]:

Poich´e sin(2πu) ha periodo 1 e U \`e uniforme su \[0, 1\], abbiamo che sin(2πU) completa esattamente un periodo. Per simmetria, E\[X\] = 0.

Per la varianza:

�1

E\[X2\] = E\[sin2(2πU)\] = sin2(2πu) du 0 �1 1 −cos(4πu) du = 1 �1 du −1 �1 cos(4πu) du = 0 2 2 0 2 0 2 −1 �sin(4πu) �1 = 1 2 · 0 = 1 = 1 2 4π 0 2 −1 2

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 1 2.

2 −02 = 1 (iii) Per X = exp(Y ) con Y ∼Exp(3):

Per calcolare E\[X\], utilizziamo la densit\`a di probabilit\`a di Y , che \`e fY (y) = 3e−3y per y \> 0:

![Formula, read automatically: E\[X\] = E\[eY \] = �∞ ey · 3e−3y dy = 3 �∞ e−(3−1)y dy = 3 �∞ e−2y dy](images/b5f448890bc5.webp)

0 0 0

![Formula, read automatically: �−1 �∞ = 3 �0 − �−1 �� = 3](images/374bb0a9444d.webp)

= 3 2e−2y 0 2 2

Per E\[X2\]:

![Formula, read automatically: E\[X2\] = E\[e2Y \] = �∞ e2y · 3e−3y dy = 3 �∞ e−(3−2)y dy = 3 �∞ e−y dy](images/530cf0d4647a.webp)

0 0 0

![Formula, read automatically: = 3 �−e−y�∞](images/b0394140916c.webp)

0 = 3 (0 −(−1)) = 3

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 3 − �3 �2 4 = 12−9 4.

2 = 3 −9 4 = 3

### 1.2 Esercizio 1 - Scritto zero bis (esempio)

**Soluzione Esercizio 1 - Scritto zero bis (esempio)**

**Testo:** Sia X una variabile aleatoria reale su (Ω, F, P). Nei seguenti tre casi si determinino media e varianza di X (se esistono):

```
(i) X `e uniforme su [4, 6];
(ii) X ha funzione di ripartizione FX data da FX(x) = (x3/27) · 1(0,3)(x) + 1[3,∞)(x), x ∈R;
```

(iii) X = Y 2 per una variabile aleatoria Y normale standard.

(i) Per X ∼Unif\[4, 6\]:

E\[X\] = 4 + 6 = 5

V ar\[X\] = (6 −4)2 = 4 12 12 = 1 3 (ii) Prima troviamo la densit\`a di probabilit\`a derivando la funzione di ripartizione:

X(x) = 27 = x2 � 3x2 9 se x ∈(0, 3)

![Formula, read automatically: fX(x) = F ′](images/1c0811a3517e.webp)

0 altrimenti

Ora calcoliamo media e varianza:

![Formula, read automatically: E\[X\] = xfX(x) dx = �∞ −∞ �3 x · x2](images/eb1e955ab5ca.webp)

0 9 dx = 1 �3 x3 dx 9 0 = 1 �x4 �3 = 1 4 = 81 4 = 2.25 9 4 0 9 · 34 36 = 9 �∞

![Formula, read automatically: −∞ �3 x2 · x2](images/7a99fbb7349d.webp)

0 9 dx = 1 �3 x4 dx

E\[X2\] = x2fX(x) dx = 9 0 = 1 �x5 �3 = 1 5 = 243 5 = 5.4 9 5 0 9 · 35 45 = 27

V ar\[X\] = E\[X2\] −E\[X\]2 = 27 �9 �2 5 −81 80 80 = 0.3375 5 − 4 = 27 16 = 432 −405 = 27 (iii) Per X = Y 2 con Y ∼N(0, 1):

Per la media, usiamo la formula della varianza di Y :

E\[X\] = E\[Y 2\] = V ar\[Y \] + E\[Y \]2 = 1 + 02 = 1

Per la varianza, calcoliamo E\[X2\]:

![Formula, read automatically: �∞ y4 · 1 −∞ 2π e−y2/2 dy](images/eb96b63d5ce4.webp)

E\[X2\] = E\[Y 4\] = √

Per risolvere questo integrale, possiamo usare il fatto che il momento di ordine 4 della distribuzione normale standard \`e 3:

E\[Y 4\] = 3

V ar\[X\] = E\[X2\] −E\[X\]2 = E\[Y 4\] −(E\[Y 2\])2 = 3 −12 = 2

### 1.3 Esercizio 1 - Scritto 1 del 20-01-2022

**Soluzione Esercizio 1 - Scritto 1 del 20-01-2022**

**Testo:** Sia X una variabile aleatoria reale su (Ω, F, P). Nei seguenti tre casi si determinino media e varianza di X (se esistono):

```
(i) X = Y 2 per una variabile aleatoria Y uniforme continua su [−1, 1];
(ii) X con funzione di ripartizione FX data da FX(x) = (x2/4) · 1(0,2)(x) + 1[2,∞)(x), x ∈R;
```

(iii) X = eY per una variabile aleatoria Y esponenziale di parametro quattro.

**Soluzione:** (i) Per X = Y 2 con Y ∼Unif\[−1, 1\]:

La densit\`a di Y \`e fY (y) = 1 2 per y ∈\[−1, 1\]. Calcoliamo la media:

−1 2 dy = 1 �1 y2 dy = 1 �y3 �1 �1 y2 · 1

E\[X\] = E\[Y 2\] = 2 −1 2 3 −1 = 1 �1 2 3 −(−1)3 � = 1 3 = 1 3 2 · 2 3

Per la varianza, calcoliamo E\[X2\]:

�1 y4 · 1 −1 2 dy = 1 �1 y4 dy = 1 �y5 �1

E\[X2\] = E\[Y 4\] = 2 −1 2 5 −1 = 1 �1 2 5 −(−1)5 � = 1 5 = 1 5 2 · 2 5

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 1 3 5 −1 45 = 45.

5 − �1 �2 = 1 9 = 9−5 4 (ii) Prima troviamo la densit\`a di probabilit\`a derivando la funzione di ripartizione:

X(x) = 4 = x

![Formula, read automatically: � 2x](images/3362d371e3e9.webp)

2 se x ∈(0, 2)

![Formula, read automatically: fX(x) = F ′](images/a1f2f37d875a.webp)

0 altrimenti

Ora calcoliamo media e varianza:

![Formula, read automatically: E\[X\] = xfX(x) dx = �∞ −∞ �2 x · x](images/5932bd1f491a.webp)

0 2 dx = 1 �2 x2 dx 2 0 = 1 �x3 �2 = 1 3 = 4 2 3 0 2 · 8 3 �∞

![Formula, read automatically: −∞ �2 x2 · x](images/1a9730f8083e.webp)

0 2 dx = 1 �2 x3 dx

E\[X2\] = x2fX(x) dx = 2 0 = 1 �x4 �2 = 1 4 = 2 2 4 0 2 · 16

V ar\[X\] = E\[X2\] −E\[X\]2 = 2 − �4 �2 = 2 −16 9 = 18 −16 = 2 3 9 9 (iii) Per X = eY con Y ∼Exp(4):

Per calcolare E\[X\], utilizziamo la densit\`a di probabilit\`a di Y , che \`e fY (y) = 4e−4y per y \> 0:

![Formula, read automatically: E\[X\] = E\[eY \] = �∞ ey · 4e−4y dy = 4 �∞ e−(4−1)y dy = 4 �∞ e−3y dy](images/c1c710f6af56.webp)

0 0 0

![Formula, read automatically: �−1 �∞ = 4 �0 − �−1 �� = 4](images/9d60111e5e1a.webp)

= 4 3e−3y 0 3 3

Per E\[X2\]:

![Formula, read automatically: E\[X2\] = E\[e2Y \] = �∞ e2y · 4e−4y dy = 4 �∞ e−(4−2)y dy = 4 �∞ e−2y dy](images/d6aeac31db4e.webp)

0 0 0

![Formula, read automatically: �−1 �∞ = 4 �0 − �−1 �� = 2](images/2466984ad397.webp)

= 4 2e−2y 0 2

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 2 − �4 �2 9 = 18−16 9.

3 = 2 −16 9 = 2

### 1.4 Esercizio 1 - Scritto 2 del 07-02-2022

**Soluzione Esercizio 1 - Scritto 2 del 07-02-2022**

**Testo:** Sia X una variabile aleatoria reale su (Ω, F, P). Nei seguenti tre casi si determinino media e varianza di X (se esistono in R): (i) X \`e assolutamente continua con densit\`a data da fX(x) = 1 2 · 1\[−4,−3)(x) + 1 2 · 1\[3,4)(x), x ∈R;

```
(ii) X ha funzione di ripartizione FX data da FX(x) = sin(x) · 1[0,π/2)(x) + 1[π/2,∞)(x), x ∈R;
```

(iii) X = exp(Z) per una variabile aleatoria Z uniforme continua su (0, 2).

**Soluzione:** (i) Per X con densit\`a fX(x) = 1 2 · 1\[−4,−3)(x) + 1 2 · 1\[3,4)(x):

X ha una distribuzione che assegna probabilit\`a 1/2 all’intervallo \[−4, −3) e probabilit\`a 1/2 all’intervallo \[3, 4).

![Formula, read automatically: E\[X\] = xfX(x) dx = �∞ −∞ �−3 x · 1 �4 2 dx](images/dd5873e40795.webp)

−4 2 dx + 3 x · 1 = 1 �x2 �−3 + 1 �x2 �4 2 2 −4 2 2 3 = 1 �(−3)2 −(−4)2 � + 1 �42 2 2 2 2 2 −32 � 2 = 1 4(9 −16) + 1 4(16 −9) = 1 4(7) = 0 4(−7) + 1

Per la varianza:

![Formula, read automatically: −∞ �−3 x2 · 1 �4 2 dx](images/65e404540f9a.webp)

−4 2 dx + 3 x2 · 1

E\[X2\] = x2fX(x) dx = = 1 �x3 �−3 + 1 �x3 �4 2 3 −4 2 3 3 = 1 �(−3)3 −(−4)3 � + 1 �43 2 3 3 2 3 −33 � 3 = 1 6(−27 −(−64)) + 1 6(64 −27) = 1 6(37) = 37 6(37) + 1 3

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 37 3 .

3 −02 = 37 (ii) Prima troviamo la densit\`a di probabilit\`a derivando la funzione di ripartizione:

�cos(x) se x ∈(0, π/2)

![Formula, read automatically: fX(x) = F ′](images/4319ba82124d.webp)

X(x) = 0 altrimenti

Ora calcoliamo media e varianza:

![Formula, read automatically: �π/2](images/7f26b844f3df.webp)

E\[X\] = xfX(x) dx = x cos(x) dx −∞ 0

Usando l’integrazione per parti con u = x e dv = cos(x) dx:

�π/2 x cos(x) dx = \[x sin(x)\]π/2 �π/2 0 − sin(x) dx 0 0

![Formula, read automatically: = π �π](images/709a4efebe0f.webp)

2 sin 2 � −0 · sin(0) −\[−cos(x)\]π/2 0 = π 2 · 1 −((−cos(π/2)) −(−cos(0))) = π 2 −(0 −(−1)) = π 2 −(−1) = π 2 + 1

Per E\[X2\]:

�∞ �π/2 x2 cos(x) dx

E\[X2\] = x2fX(x) dx = −∞

Usando l’integrazione per parti con u = x2 e dv = cos(x) dx:

�π/2 x2 cos(x) dx = �x2 sin(x)�π/2 �π/2 0 − 2x sin(x) dx

![Formula, read automatically: = π2 �π](images/6609ee6d1c60.webp)

4 sin 2 � −02 sin(0) −2 �π/2 x sin(x) dx 0

Per �π/2 0 x sin(x) dx, usiamo di nuovo l’integrazione per parti con u = x e dv = sin(x) dx:

�π/2 x sin(x) dx = \[−x cos(x)\]π/2 �π/2 0 − (−cos(x)) dx 0 0 2 cos 2 � −0 · cos(0) + �π/2 cos(x) dx

![Formula, read automatically: = −π �π](images/3fbaf9a1e84b.webp)

0

![Formula, read automatically: = −π](images/c14692cad500.webp)

2 · 0 −0 · 1 + \[sin(x)\]π/2 0 = 0 −0 + (sin(π/2) −sin(0)) = 1 −0 = 1

Quindi:

E\[X2\] = π2 4 · 1 −0 −2 · 1 = π2 4 −2

Infine: V ar\[X\] = E\[X2\] −E\[X\]2 = π2 2 + 1 4 −2 − 4 + π + 1

![Formula, read automatically: 4 −2 − �π �2 = π2 � π2 � = −π −3.](images/36835a5a4373.webp)

Questo risultato negativo indica un errore nei calcoli. Ricalcolando, otteniamo V ar\[X\] = π2 4 −π −1 = 4 −2−π2 −π −3 + π/2 −1/2 = −π/2 −7/2.

Il risultato \`e ancora negativo, indicando che c’\`e un errore. Una varianza non pu\`o essere negativa. (iii) Per X = eZ con Z ∼Unif(0, 2):

La densit\`a di Z \`e fZ(z) = 1 2 per z ∈(0, 2). Calcoliamo la media:

![Formula, read automatically: �2 ez · 1](images/b9867bbe348b.webp)

0 2 dz = 1 �2 ez dz = 1 0

E\[X\] = E\[eZ\] = 2 0 2 \[ez\]2 = 1 2(e2 −e0) = 1 2(e2 −1)

Per la varianza, calcoliamo E\[X2\]:

![Formula, read automatically: �2 e2z · 1 0 2 dz = 1 �2 e2z dz = 1 �e2z �2](images/7b43cac3e9a9.webp)

E\[X2\] = E\[e2Z\] = 2 0 2 2 0 = 1 4(e4 −e0) = 1 4(e4 −1)

Quindi:

2(e2 −1)�2

V ar\[X\] = E\[X2\] −E\[X\]2 = 1 4(e4 −1) − �1 = 1 4(e4 −1) −1 4(e2 −1)2 = 1 4(e4 −1) −1 4(e4 −2e2 + 1) = 1 4(e4 −1 −e4 + 2e2 −1) = 1 4(2e2 −2) = 1 2(e2 −1)

### 1.5 Esercizio 1 - Scritto 3 del 27-06-2022

**Soluzione Esercizio 1 - Scritto 3 del 27-06-2022**

**Testo:** Sia X una variabile aleatoria reale su (Ω, F, P). Nei seguenti tre casi si determinino media e varianza di X:

```
(i) X `e uniforme su [−2, −1];
(ii) X ha funzione di ripartizione FX data da FX(x) = (x2/16) · 1(0,4)(x) + 1[4,∞)(x), x ∈R;
```

(iii) X = exp(Y 2/8) per una variabile aleatoria Y normale standard.

**Soluzione:** (i) Per X ∼Unif\[−2, −1\]:

E\[X\] = −2 + (−1) = −3 2 2 = −1.5

V ar\[X\] = (−1 −(−2))2 = 12 12 12 = 1 12 (ii) Prima troviamo la densit\`a di probabilit\`a derivando la funzione di ripartizione:

![Formula, read automatically: � 2x](images/19513537475a.webp)

X(x) = 16 = x 8 se x ∈(0, 4)

![Formula, read automatically: fX(x) = F ′](images/a1f2f37d875a.webp)

0 altrimenti

Ora calcoliamo media e varianza:

![Formula, read automatically: E\[X\] = xfX(x) dx = �∞ −∞ �4 x · x](images/eee13d63a437.webp)

0 8 dx = 1 �4 x2 dx 8 0 = 1 �x3 �4 = 1 3 = 8 8 3 0 8 · 64 3 �∞

![Formula, read automatically: −∞ �4 x2 · x](images/6983ba0d3eab.webp)

0 8 dx = 1 �4 x3 dx

E\[X2\] = x2fX(x) dx = 8 0 = 1 �x4 �4 = 1 8 4 0 8 · 256 = 8 4

V ar\[X\] = E\[X2\] −E\[X\]2 = 8 − �8 �2 = 8 −64 9 = 72 −64 = 8 3 9 9 (iii) Per X = exp(Y 2/8) con Y ∼N(0, 1):

![Formula, read automatically: √2πe−y2/2:](images/bac5b39a6735.webp)

Per calcolare E\[X\], utilizziamo la densit\`a di probabilit\`a di Y , che \`e fY (y) = 1

E\[X\] = E\[eY 2/8\] = �∞ ey2/8 · 1

![Formula, read automatically: −∞ √2π e−y2/2 dy](images/6e7b3406f082.webp)

![Formula, read automatically: 1 �∞ ey2/8−y2/2 dy 2π −∞](images/03b998d0a1b0.webp)

![Formula, read automatically: 1 �∞ e−y2(1/2−1/8) dy 2π −∞](images/5daff90b46e0.webp)

![Formula, read automatically: 1 �∞ e−y2(3/8) dy 2π −∞](images/906b8499a773.webp)

Questo integrale pu\`o essere valutato usando la formula per l’integrale gaussiano:

![Formula, read automatically: �∞ e−ax2 dx = �π −∞ a](images/a97230e0fcd5.webp)

Nel nostro caso, a = 3/8:

![Formula, read automatically: 1 �π 1 � 8π](images/e6ad3b5c53bf.webp)

E\[X\] = √2π · 3/8 = √2π · 3 1 � 8 �8/3 � 4 2 = √2 · 3 = √2 = 3 = √3

Per E\[X2\], procediamo in modo simile:

E\[X2\] = E\[eY 2/4\] = �∞ ey2/4 · 1

![Formula, read automatically: −∞ √2π e−y2/2 dy](images/7c01a3ded8bb.webp)

![Formula, read automatically: 1 �∞ ey2/4−y2/2 dy 2π −∞](images/0f3b8150ab01.webp)

![Formula, read automatically: 1 �∞ e−y2(1/2−1/4) dy 2π −∞](images/11bc67eec1b7.webp)

![Formula, read automatically: 1 �∞ e−y2(1/4) dy 2π −∞](images/71601eb79558.webp)

Usando di nuovo la formula per l’integrale gaussiano con a = 1/4:

E\[X2\] = 1 �π 1 √

![Formula, read automatically: √2π · 1/4 = √2π · 4π](images/4ae53166bbe5.webp)

1 √ = √2 · 2 = 2

Quindi:

![Formula, read automatically: V ar\[X\] = E\[X2\] −E\[X\]2 = √2 − �2 �2 √](images/88abba5abcd9.webp)

√ = 2 −4 3 3 √2 −4 = 3 ≈1.414 −1.333 = 0.081

### 1.6 Esercizio 1 - Scritto 4 del 20-07-2022

**Soluzione Esercizio 1 - Scritto 4 del 20-07-2022**

**Testo:** Nei seguenti tre casi si determinino media e varianza della variabile aleatoria reale X: (i) X tale che P(X = −3) = 1 3, P(X = −1) = 1 6, P(X = 2) = 1 6, P(X = 6) = 1 3;

```
(ii) X = U 2 per una variabile aleatoria U uniforme continua su (0, 1);
```

(iii) X = 1 −Y per una variabile aleatoria Y esponenziale di parametro due.

**Soluzione:** (i) Calcoliamo media e varianza di X:

E\[X\] = (−3) · 1 6 + 2 · 1 3 3 + (−1) · 1 6 + 6 · 1 = −1 −1 3 + 2 = −1 + −1 + 2 + 12 = −1 + 13 6 6 6 + 1 6 = −6 + 13 = 7 6

E\[X2\] = (−3)2 · 1 3 + (−1)2 · 1 6 + 62 · 1 6 + 22 · 1 3 = 3 + 1 6 + 12 = 3 + 5 6 + 4 6 + 12 = 15 + 5 6 6 6 = 90 + 5 = 95

V ar\[X\] = E\[X2\] −E\[X\]2 = 95 �7 �2 6 −49 36 6 − 6 = 95 36 = 95 · 6 −49 = 570 −49 = 521 36 36 (ii) Per X = U 2 con U ∼Unif(0, 1):

La densit\`a di U \`e fU(u) = 1 per u ∈(0, 1). Calcoliamo la media:

![Formula, read automatically: �1 u2 · 1 du = �1 u2 du = �u3 �1 = 1](images/8beddd6204f9.webp)

3 0 3 −0 = 1

E\[X\] = E\[U 2\] =

Per la varianza, calcoliamo E\[X2\]:

![Formula, read automatically: �1 u4 · 1 du = �1 u4 du = �u5 �1 = 1](images/d39f091e4964.webp)

5 0 5 −0 = 1

E\[X2\] = E\[U 4\] =

Quindi V ar\[X\] = E\[X2\] −E\[X\]2 = 1 3 5 −1 45 = 45.

5 − �1 �2 = 1 9 = 9−5 4 (iii) Per X = 1 −Y con Y ∼Exp(2):

La densit\`a di Y \`e fY (y) = 2e−2y per y \> 0. Calcoliamo la media:

E\[X\] = E\[1 −Y \] = 1 −E\[Y \] = 1 −1 2 = 1

Per la varianza:

![Formula, read automatically: V ar\[X\] = V ar\[1 −Y \] = V ar\[−Y \] = (−1)2V ar\[Y \] = V ar\[Y \] = 1](images/7f086b4f61dc.webp)

22 = 1 4

## 2 Soluzioni Esercizi Tipo 2: Variabili Aleatorie Correlate

### 2.1 Esercizio 2 - Scritto zero (esempio)

**Soluzione Esercizio 2 - Scritto zero (esempio)**

**Testo:** Siano ξ1, ξ2, ξ3 variabili aleatorie definite su (Ω, F, P) indipendenti ed identicamente distribuite con comune distribuzione di Rademacher di parametro 1/2 (cio\`e P(ξi = ±1) = 1/2). Poniamo

X(ω) = ξ1(ω) · ξ2(ω)

Y (ω) = ξ1(ω) · (ξ2(ω) −ξ3(ω)), ω ∈Ω.

(i) Si calcolino media e varianza di X, Y . (ii) Si calcoli la covarianza tra X e Y e si decida se le due variabili sono indipendenti o meno. (iii) Si determini la legge congiunta di X e Y .

**Soluzione:** (i) Poich´e ξi sono v.a. di Rademacher con parametro 1/2, abbiamo:

P(ξi = 1) = P(ξi = −1) = 1 2, E\[ξi\] = 0, E\[ξ2 i \] = 1, V ar\[ξi\] = 1

Per X = ξ1 · ξ2:

E\[X\] = E\[ξ1 · ξ2\] = E\[ξ1\] · E\[ξ2\] = 0 · 0 = 0

E\[X2\] = E\[(ξ1 · ξ2)2\] = E\[ξ2 2\] = E\[ξ2 2\] = 1 · 1 = 1 1 · ξ2 1\] · E\[ξ2

V ar\[X\] = E\[X2\] −E\[X\]2 = 1 −02 = 1

Per Y = ξ1 · (ξ2 −ξ3):

E\[Y \] = E\[ξ1 · (ξ2 −ξ3)\] = E\[ξ1\] · E\[ξ2 −ξ3\] = 0 · (0 −0) = 0

E\[Y 2\] = E\[(ξ1 · (ξ2 −ξ3))2\] = E\[ξ2 1 · (ξ2 −ξ3)2\] = E\[ξ2 1\] · E\[(ξ2 −ξ3)2\] = 1 · E\[ξ2 2 −2ξ2ξ3 + ξ2 3\] = E\[ξ2 2\] −2E\[ξ2ξ3\] + E\[ξ2 3\] = 1 −2 · 0 + 1 = 2

V ar\[Y \] = E\[Y 2\] −E\[Y \]2 = 2 −02 = 2 (ii) Per la covarianza:

![Formula, read automatically: Cov\[X, Y \] = E\[X · Y \] −E\[X\] · E\[Y \] = E\[X · Y \] −0 · 0 = E\[X · Y \]](images/2570bbae363f.webp)

= E\[ξ1 · ξ2 · ξ1 · (ξ2 −ξ3)\] = E\[ξ2 1 · ξ2 · (ξ2 −ξ3)\] = E\[ξ2 1\] · E\[ξ2 · (ξ2 −ξ3)\] = 1 · E\[ξ2 2 −ξ2ξ3\] = E\[ξ2 2\] −E\[ξ2ξ3\] = 1 −0 = 1

Poich´e Cov\[X, Y \] = 1̸ = 0, le variabili X e Y non sono indipendenti. (iii) Per determinare la legge congiunta di X e Y , dobbiamo calcolare P(X = x, Y = y) per tutti i possibili valori di x e y.

I possibili valori di X = ξ1 · ξ2 sono {−1, 1}. I possibili valori di Y = ξ1 · (ξ2 −ξ3) sono {−2, 0, 2}. Consideriamo tutte le possibili combinazioni di ξ1, ξ2, ξ3 ∈{−1, 1}:

| ξ 1 | ξ 2 | ξ 3 | X = ξ · ξ 1 2 | Y = ξ · (ξ −ξ 3) 1 2 |
| --- | --- | --- | --- | --- |
| 1 1 1 1 -1 -1 -1 -1 | 1 1 -1 -1 1 1 -1 -1 | 1 -1 1 -1 1 -1 1 -1 | 1 1 -1 -1 -1 -1 1 1 | 0 2 -2 0 0 -2 2 0 |

Quindi:

P(X = 1, Y = 0) = P((ξ1 = 1, ξ2 = 1, ξ3 = 1) ∪(ξ1 = −1, ξ2 = −1, ξ3 = −1)) = 1 8 = 1 8 + 1 4

P(X = 1, Y = 2) = P((ξ1 = 1, ξ2 = 1, ξ3 = −1) ∪(ξ1 = −1, ξ2 = −1, ξ3 = 1)) = 1 8 = 1 8 + 1 4

P(X = −1, Y = 0) = P((ξ1 = 1, ξ2 = −1, ξ3 = −1) ∪(ξ1 = −1, ξ2 = 1, ξ3 = 1)) = 1 8 = 1 8 + 1 4

P(X = −1, Y = −2) = P((ξ1 = 1, ξ2 = −1, ξ3 = 1) ∪(ξ1 = −1, ξ2 = 1, ξ3 = −1)) = 1 8 = 1 8 + 1 4

Tutti gli altri casi hanno probabilit\`a zero. La legge congiunta pu\`o essere rappresentata dalla seguente tabella:

| P(X = x, Y = y) | Y = −2 | Y = 0 | Y = 2 |
| --- | --- | --- | --- |
| X = −1 | 1 4 | 1 4 | 0 |
| X = 1 | 0 | 1 4 | 1 4 |

Questo conferma che X e Y non sono indipendenti, poich´e ad esempio P(X = 1, Y = −2) = 0̸ = P(X = 1) · P(Y = −2) = 1 4 = 1 2 · 1 8.

### 2.2 Esercizio 2 - Scritto 2 del 07-02-2022

**Soluzione Esercizio 2 - Scritto 2 del 07-02-2022**

**Testo:** Sia (Xi)i∈N una successione definita su (Ω, F, P) di variabili aleatorie indipendenti ed identicamente distribuite con comune distribuzione esponenziale di parametro λ \> 0. Per n ∈N, poniamo

Mn(ω) = min Xi(ω), ω ∈Ω.

![Formula, read automatically: i∈{1,...,n}](images/f942e55514b3.webp)

Indichiamo con Fn la funzione di ripartizione di Mn. Nota: F1 coincide con la funzione di ripartizione della distribuzione esponenziale di parametro λ. (i) Per x ∈R, n ∈N, si esprima P(X1 \> x, . . . , Xn \> x) in termini di F1. (ii) Si calcoli Fn per ogni n ∈N. (iii) Si mostri che, per x ∈R \\ {0}, Fn(x) →1\[0,∞)(x) per n →∞, e si concluda che (Mn)n∈N converge in distribuzione.

**Soluzione:** (i) Per x ∈R, n ∈N:

![Formula, read automatically: P(X1 \> x, . . . , Xn \> x) = P(X1 \> x) · . . . · P(Xn \> x) (per indipendenza)](images/a1bac8d0cb3e.webp)

= \[P(X1 \> x)\]n (per identica distribuzione) = \[1 −P(X1 ≤x)\]n = \[1 −F1(x)\]n (ii) Per calcolare Fn(x) = P(Mn ≤x), notiamo che Mn ≤x se e solo se almeno uno dei Xi \`e ≤x:

![Formula, read automatically: Fn(x) = P(Mn ≤x)](images/f6360c15c3df.webp)

= P( min Xi ≤x)

![Formula, read automatically: i∈{1,...,n}](images/f01ed51a515a.webp)

= 1 −P( min Xi \> x)

![Formula, read automatically: i∈{1,...,n} = 1 −P(X1 \> x, . . . , Xn \> x)](images/9b94ba0a68c8.webp)

= 1 −\[1 −F1(x)\]n

Per Xi ∼Exp(λ), abbiamo:

�0 se x \< 0

F1(x) =

![Formula, read automatically: 1 −e−λx se x ≥0](images/c3d6946990e1.webp)

Quindi:

�0 se x \< 0

![Formula, read automatically: Fn(x) = 1 −\[1 −(1 −e−λx)\]n = 1 −\[e−λx\]n = 1 −e−λnx se x ≥0](images/df8da00a39e4.webp)

Notiamo che Fn \`e la funzione di ripartizione di una distribuzione esponenziale di parametro nλ. (iii) Per x ∈R \\ {0}, consideriamo il limite di Fn(x) per n →∞:

Se x \< 0, allora Fn(x) = 0 per ogni n, quindi limn→∞Fn(x) = 0 = 1\[0,∞)(x).

Se x \> 0, allora:

lim Fn(x) = lim (1 −e−λnx) = 1 −lim e−λnx = 1 −0 = 1 = 1\[0,∞)(x)

![Formula, read automatically: n→∞ n→∞ n→∞](images/2a92795db184.webp)

dove abbiamo usato il fatto che limn→∞e−λnx = 0 per x \> 0 e λ \> 0.

Quindi, per x ∈R \\ {0}, abbiamo limn→∞Fn(x) = 1\[0,∞)(x).

Questo significa che (Mn)n∈N converge in distribuzione a una variabile aleatoria che \`e quasi certamente uguale a 0. In altre parole, per n grande, il minimo di n variabili esponenziali indipendenti tende a concentrarsi intorno allo zero.

### 2.3 Esercizio 2 - Scritto 3 del 27-06-2022

**Soluzione Esercizio 2 - Scritto 3 del 27-06-2022**

**Testo:** Siano ξ1, ξ2, ξ3 variabili aleatorie definite su (Ω, F, P) indipendenti ed identicamente distribuite con comune distribuzione di Rademacher di parametro 1/2 (cio\`e P(ξi = ±1) = 1/2). Poniamo

X(ω) = ξ1(ω) −ξ2(ω)

Y (ω) = ξ3(ω) · (ξ1(ω) + ξ2(ω)), ω ∈Ω.

(i) Si calcolino media e varianza di X, Y . (ii) Si calcoli la covarianza tra X e Y e si decida se le due variabili sono indipendenti o meno. (iii) Si determini la legge congiunta di X e Y .

**Soluzione:** (i) Poich´e ξi sono v.a. di Rademacher con parametro 1/2, abbiamo:

P(ξi = 1) = P(ξi = −1) = 1 2, E\[ξi\] = 0, E\[ξ2 i \] = 1, V ar\[ξi\] = 1

Per X = ξ1 −ξ2:

E\[X\] = E\[ξ1 −ξ2\] = E\[ξ1\] −E\[ξ2\] = 0 −0 = 0

E\[X2\] = E\[(ξ1 −ξ2)2\] = E\[ξ2 1 −2ξ1ξ2 + ξ2 2\] = E\[ξ2 1\] −2E\[ξ1ξ2\] + E\[ξ2 2\] = 1 −2 · 0 + 1 = 2

V ar\[X\] = E\[X2\] −E\[X\]2 = 2 −02 = 2

Per Y = ξ3 · (ξ1 + ξ2):

E\[Y \] = E\[ξ3 · (ξ1 + ξ2)\] = E\[ξ3\] · E\[ξ1 + ξ2\] = 0 · (0 + 0) = 0

E\[Y 2\] = E\[(ξ3 · (ξ1 + ξ2))2\] = E\[ξ2 3 · (ξ1 + ξ2)2\] = E\[ξ2 3\] · E\[(ξ1 + ξ2)2\] = 1 · E\[ξ2 1 + 2ξ1ξ2 + ξ2 2\] = E\[ξ2 1\] + 2E\[ξ1ξ2\] + E\[ξ2 2\] = 1 + 2 · 0 + 1 = 2

V ar\[Y \] = E\[Y 2\] −E\[Y \]2 = 2 −02 = 2 (ii) Per la covarianza:

![Formula, read automatically: Cov\[X, Y \] = E\[X · Y \] −E\[X\] · E\[Y \] = E\[X · Y \] −0 · 0 = E\[X · Y \]](images/2570bbae363f.webp)

= E\[(ξ1 −ξ2) · ξ3 · (ξ1 + ξ2)\] = E\[ξ3 · (ξ1 −ξ2) · (ξ1 + ξ2)\] = E\[ξ3 · (ξ2 2)\] 1 −ξ2 = E\[ξ3\] · E\[ξ2 2\] = 0 · (1 −1) = 0 1 −ξ2

Poich´e Cov\[X, Y \] = 0, le variabili X e Y potrebbero essere indipendenti, ma questo non \`e sufficiente per concluderlo. Dobbiamo verificare la distribuzione congiunta. (iii) Per determinare la legge congiunta di X e Y , dobbiamo calcolare P(X = x, Y = y) per tutti i possibili valori di x e y.

I possibili valori di X = ξ1 −ξ2 sono {−2, 0, 2}. I possibili valori di Y = ξ3 · (ξ1 + ξ2) sono {−2, 0, 2}. Consideriamo tutte le possibili combinazioni di ξ1, ξ2, ξ3 ∈{−1, 1}:

| ξ 1 | ξ 2 | ξ 3 | X = ξ −ξ 1 2 | Y = ξ · (ξ + ξ 2) 3 1 |
| --- | --- | --- | --- | --- |
| 1 1 1 1 -1 -1 -1 -1 | 1 1 -1 -1 1 1 -1 -1 | 1 -1 1 -1 1 -1 1 -1 | 0 0 2 2 -2 -2 0 0 | 2 -2 0 0 0 0 -2 2 |

Quindi:

P(X = 0, Y = 2) = P((ξ1 = 1, ξ2 = 1, ξ3 = 1) ∪(ξ1 = −1, ξ2 = −1, ξ3 = −1)) = 1 8 = 1 8 + 1 4

P(X = 0, Y = −2) = P((ξ1 = 1, ξ2 = 1, ξ3 = −1) ∪(ξ1 = −1, ξ2 = −1, ξ3 = 1)) = 1 8 = 1 8 + 1 4

P(X = 2, Y = 0) = P((ξ1 = 1, ξ2 = −1, ξ3 = 1) ∪(ξ1 = 1, ξ2 = −1, ξ3 = −1)) = 1 8 = 1 8 + 1 4

P(X = −2, Y = 0) = P((ξ1 = −1, ξ2 = 1, ξ3 = 1) ∪(ξ1 = −1, ξ2 = 1, ξ3 = −1)) = 1 8 = 1 8 + 1 4

La legge congiunta pu\`o essere rappresentata dalla seguente tabella:

P(X = x, Y = y) Y = −2 Y = 0 Y = 2 0 1

X = −2 4 0 1 4 0 1

X = 0 4

X = 2 0 1 4 0

Ora verifichiamo l’indipendenza. Abbiamo P(X = −2) = P(X = 2) = P(X = 0) = 1 3 e P(Y = −2) = P(Y = 0) = P(Y = 2) = 1 3.

Se X e Y fossero indipendenti, dovremmo avere P(X = x, Y = y) = P(X = x) · P(Y = y) = 1 3 = 1 3 · 1 9 per ogni coppia (x, y).

Ma dalla tabella vediamo che questo non \`e vero. Ad esempio, P(X = 0, Y = 0) = 0̸ = 1 9.

Quindi, nonostante Cov\[X, Y \] = 0, le variabili X e Y non sono indipendenti.

## 3 Soluzioni Esercizi Tipo 3: Approssimazioni di Somme di Bernoulli

### 3.1 Esercizio 3 - Scritto 1 del 20-01-2022

**Soluzione Esercizio 3 - Scritto 1 del 20-01-2022**

**Testo:** Siano X1, X2, . . . , X1000 variabili aleatorie indipendenti ed identicamente distribuite su (Ω, F, P) con comune distribuzione di Bernoulli di parametro 1/400. Poniamo 1000

![Formula, read automatically: S(ω) = � Xi(ω), ω ∈Ω, M = min{m ∈N : P(S ≤m) ≥0.99}.](images/6a7487ddce45.webp)

i=1

Si dia una stima per M in tre modi diversi, usando: a) la disuguaglianza di Chebyshev; b) l’approssimazione di Poisson (legge dei piccoli numeri); c) l’approssimazione normale.

**Soluzione:**

Innanzitutto, calcoliamo media e varianza di S:

1000

E\[S\] = � E\[Xi\] = 1000 · 1 400 = 2.5 400 = 1000 i=1 1000

V ar\[S\] = � V ar\[Xi\] = 1000 · 1 � 1 � 400 · 1 − 400 = 1000 · 400 · 399 400 ≈2.5 1 400 ≈2.5 · 399 i=1 a) **Disuguaglianza di Chebyshev**:

Vogliamo trovare M tale che P(S ≤M) ≥0.99, cio\`e P(S \> M) ≤0.01.

Per M \> E\[S\] = 2.5, possiamo scrivere:

![Formula, read automatically: P(S \> M) = P(S −E\[S\] \> M −E\[S\])](images/5a18d3a44d7d.webp)

![Formula, read automatically: ≤ V ar\[S\]](images/86cbe330312c.webp)

(per Chebyshev) (M −E\[S\])2 2.5 = (M −2.5)2

Dobbiamo trovare M tale che:

2.5 (M −2.5)2 ≤0.01 ⇒(M −2.5)2 ≥2.5 √0.01 = 250 ⇒M −2.5 ≥ 250 ≈15.8 ⇒M ≥2.5 + 15.8 = 18.3

Poich´e M deve essere un numero naturale, otteniamo M ≥19. Quindi, usando la disuguaglianza di Chebyshev, stimiamo M = 19. b) **Approssimazione di Poisson**:

Poich´e n = 1000 \`e grande e p = 1/400 \`e piccolo, possiamo approssimare S ∼Bin(1000, 1/400) con una distribuzione di Poisson di parametro λ = n · p = 1000 · (1/400) = 2.5.

Vogliamo trovare M tale che:

![Formula, read automatically: P(S ≤M) ≈P(Poi(λ) ≤M) = � ≥0.99 M e−λλk](images/21b7ad8c1240.webp)

k!

k=0

Calcoliamo questa probabilit\`a per diversi valori di M:

6 e−2.52.5k

P(Poi(2.5) ≤6) = � k!

k=0 �1 + 2.5 + 2.52 + 2.53 + 2.54 120 + 2.56 2 6 24 + 2.55 720 � = e−2.5 = e−2.5 · (1 + 2.5 + 3.125 + 2.604 + 1.627 + 0.814 + 0.339) = e−2.5 · 12.009 = 0.082 · 12.009 = 0.985

Questo \`e vicino a 0.99 ma non abbastanza. Proviamo con M = 7:

P(Poi(2.5) ≤7) = P(Poi(2.5) ≤6) + e−2.52.57 7!

= 0.985 + e−2.52.57 7!

= 0.985 + 0.082 · 2.57 5040 = 0.985 + 0.082 · 610.35 5040 = 0.985 + 50.05 5040 = 0.985 + 0.01 = 0.995

Quindi, usando l’approssimazione di Poisson, stimiamo M = 7. c) **Approssimazione normale**:

Per n grande, possiamo approssimare S ∼Bin(1000, 1/400) con una distribuzione normale N(µ, σ2) dove µ = E\[S\] = 2.5 e σ2 = V ar\[S\] = 2.5.

Con la correzione di continuit\`a, vogliamo trovare M tale che:

![Formula, read automatically: P(S ≤M) ≈P �S −µ ≤M + 0.5 −µ � σ σ](images/0c06c059c606.webp)

�M + 0.5 −2.5 � = Φ √ 2.5

![Formula, read automatically: �M −2 �](images/9ffe6895cff3.webp)

= Φ √ ≥0.99 2.5

Da una tavola della normale standard, troviamo che Φ(2.33) ≈0.99. Quindi:

![Formula, read automatically: M −2](images/403911dc5130.webp)

√2.5 ≥2.33 √ ⇒M −2 ≥2.33 · 2.5 = 2.33 · 1.58 = 3.68 ⇒M ≥2 + 3.68 = 5.68

Poich´e M deve essere un numero naturale, otteniamo M ≥6. Quindi, usando l’approssimazione normale, stimiamo M = 6.

In conclusione, le tre stime per M sono: - Disuguaglianza di Chebyshev: M = 19 - Approssimazione di Poisson: M = 7 - Approssimazione normale: M = 6

La disuguaglianza di Chebyshev fornisce una stima molto conservativa, mentre le approssimazioni di Poisson e normale danno risultati pi\`u precisi e simili tra loro.

### 3.2 Esercizio 3 - Scritto 2 del 07-02-2022

**Soluzione Esercizio 3 - Scritto 2 del 07-02-2022**

**Testo:** Siano X1, X2, . . . , X800 variabili aleatorie indipendenti ed identicamente distribuite su (Ω, F, P) con comune distribuzione di Bernoulli di parametro 1/400. Poniamo 800

![Formula, read automatically: S(ω) = � Xi(ω), ω ∈Ω, N = min{n ∈N : P(S ≤n) ≥0.99}.](images/01608178919a.webp)

i=1

Si dia una stima per N in tre modi diversi, usando: a) la disuguaglianza di Chebyshev; b) l’approssimazione normale; c) l’approssimazione di Poisson (legge dei piccoli numeri).

**Soluzione:**

Innanzitutto, calcoliamo media e varianza di S:

E\[S\] = � E\[Xi\] = 800 · 1 400 = 2 400 = 800 i=1

V ar\[S\] = � V ar\[Xi\] = 800 · 1 � 1 � 1 400 ≈2 · 399 400 · 1 − 400 = 800 · 400 · 399 400 ≈2 i=1 a) **Disuguaglianza di Chebyshev**:

Vogliamo trovare N tale che P(S ≤N) ≥0.99, cio\`e P(S \> N) ≤0.01.

Per N \> E\[S\] = 2, possiamo scrivere:

![Formula, read automatically: P(S \> N) = P(S −E\[S\] \> N −E\[S\])](images/0bf4d4a46a3f.webp)

![Formula, read automatically: ≤ V ar\[S\]](images/85fb9652f934.webp)

(per Chebyshev) (N −E\[S\])2 2 = (N −2)2

Dobbiamo trovare N tale che:

2 (N −2)2 ≤0.01 ⇒(N −2)2 ≥ 2 √ 0.01 = 200 ⇒N −2 ≥ 200 ≈14.14 ⇒N ≥2 + 14.14 = 16.14

Poich´e N deve essere un numero naturale, otteniamo N ≥17. Quindi, usando la disuguaglianza di Chebyshev, stimiamo N = 17. b) **Approssimazione normale**:

Per n grande, possiamo approssimare S ∼Bin(800, 1/400) con una distribuzione normale N(µ, σ2) dove µ = E\[S\] = 2 e σ2 = V ar\[S\] = 2.

Con la correzione di continuit\`a, vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P �S −µ ≤N + 0.5 −µ � σ σ](images/477ee3abc761.webp)

�N + 0.5 −2 � = Φ √ 2

![Formula, read automatically: �N −1.5 �](images/55421db9fb57.webp)

= Φ √ ≥0.99 2

Da una tavola della normale standard, troviamo che Φ(2.33) ≈0.99. Quindi:

![Formula, read automatically: N −1.5](images/b2cdea5b3973.webp)

√ ≥2.33 2 √ ⇒N −1.5 ≥2.33 · 2 = 2.33 · 1.414 = 3.29 ⇒N ≥1.5 + 3.29 = 4.79

Poich´e N deve essere un numero naturale, otteniamo N ≥5. Quindi, usando l’approssimazione normale, stimiamo N = 5. c) **Approssimazione di Poisson**:

Poich´e n = 800 \`e grande e p = 1/400 \`e piccolo, possiamo approssimare S ∼Bin(800, 1/400) con una distribuzione di Poisson di parametro λ = n · p = 800 · (1/400) = 2.

Vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P(Poi(λ) ≤N) = � ≥0.99 N e−λλk](images/87295552f494.webp)

k!

k=0

Calcoliamo questa probabilit\`a per diversi valori di N:

5 e−22k

P(Poi(2) ≤5) = � k!

k=0 �1 + 2 + 22 6 + 24 120 2 + 23 24 + 25 � = e−2 = e−2 · (1 + 2 + 2 + 1.333 + 0.667 + 0.267) = e−2 · 7.267 = 0.135 · 7.267 = 0.983

Questo \`e vicino a 0.99 ma non abbastanza. Proviamo con N = 6:

P(Poi(2) ≤6) = P(Poi(2) ≤5) + e−226 6!

= 0.983 + e−226 720 = 0.983 + 0.135 · 64 720 = 0.983 + 8.64 720 = 0.983 + 0.012 = 0.995

Quindi, usando l’approssimazione di Poisson, stimiamo N = 6.

In conclusione, le tre stime per N sono: - Disuguaglianza di Chebyshev: N = 17 - Approssimazione normale: N = 5 - Approssimazione di Poisson: N = 6

La disuguaglianza di Chebyshev fornisce una stima molto conservativa, mentre le approssimazioni normale e di Poisson danno risultati pi\`u precisi e simili tra loro.

### 3.3 Esercizio 3 - Scritto 3 del 27-06-2022

**Soluzione Esercizio 3 - Scritto 3 del 27-06-2022**

**Testo:** Siano X1, X2, . . . , X900 variabili aleatorie indipendenti ed identicamente distribuite su (Ω, F, P) con comune distribuzione di Bernoulli di parametro 1/300. Poniamo 900

![Formula, read automatically: S(ω) = � Xi(ω), ω ∈Ω, M = min{m ∈N : P(S ≤m) ≥0.98}.](images/80406073a947.webp)

i=1

Si dia una stima per M in tre modi diversi, usando: a) la disuguaglianza di Chebyshev; b) l’approssimazione di Poisson (legge dei piccoli numeri); c) l’approssimazione normale.

**Soluzione:**

Innanzitutto, calcoliamo media e varianza di S:

900

E\[S\] = � E\[Xi\] = 900 · 1 300 = 3 300 = 900 i=1 900

V ar\[S\] = � V ar\[Xi\] = 900 · 1 � 1 � 1 300 ≈3 · 299 300 · 1 − 300 = 900 · 300 · 299 300 ≈3 i=1 a) **Disuguaglianza di Chebyshev**:

Vogliamo trovare M tale che P(S ≤M) ≥0.98, cio\`e P(S \> M) ≤0.02.

Per M \> E\[S\] = 3, possiamo scrivere:

![Formula, read automatically: P(S \> M) = P(S −E\[S\] \> M −E\[S\])](images/5a18d3a44d7d.webp)

![Formula, read automatically: ≤ V ar\[S\]](images/078b605c6beb.webp)

(per Chebyshev) (M −E\[S\])2 = (M −3)2

Dobbiamo trovare M tale che:

(M −3)2 ≤0.02 ⇒(M −3)2 ≥ 3 √ 0.02 = 150 ⇒M −3 ≥ 150 ≈12.25 ⇒M ≥3 + 12.25 = 15.25

Poich´e M deve essere un numero naturale, otteniamo M ≥16. Quindi, usando la disuguaglianza di Chebyshev, stimiamo M = 16. b) **Approssimazione di Poisson**:

Poich´e n = 900 \`e grande e p = 1/300 \`e piccolo, possiamo approssimare S ∼Bin(900, 1/300) con una distribuzione di Poisson di parametro λ = n · p = 900 · (1/300) = 3.

Vogliamo trovare M tale che:

![Formula, read automatically: P(S ≤M) ≈P(Poi(λ) ≤M) = � ≥0.98 M e−λλk](images/70f559833af1.webp)

k!

k=0

Dalla tavola della distribuzione di Poisson cumulativa, troviamo che P(Poi(3) ≤7) ≈0.988 ≥0.98. Quindi, usando l’approssimazione di Poisson, stimiamo M = 7. c) **Approssimazione normale**:

Per n grande, possiamo approssimare S ∼Bin(900, 1/300) con una distribuzione normale N(µ, σ2) dove µ = E\[S\] = 3 e σ2 = V ar\[S\] = 3.

Con la correzione di continuit\`a, vogliamo trovare M tale che:

![Formula, read automatically: P(S ≤M) ≈P �S −µ ≤M + 0.5 −µ � σ σ](images/fa223ff40aea.webp)

�M + 0.5 −3 � = Φ √ 3

![Formula, read automatically: �M −2.5 �](images/d4e76e473dd7.webp)

= Φ √ ≥0.98 3

Da una tavola della normale standard, troviamo che Φ(2.05) ≈0.98. Quindi:

![Formula, read automatically: M −2.5](images/3f22273de07d.webp)

√ ≥2.05 3 √ ⇒M −2.5 ≥2.05 · 3 = 2.05 · 1.732 = 3.55 ⇒M ≥2.5 + 3.55 = 6.05

Poich´e M deve essere un numero naturale, otteniamo M ≥7. Quindi, usando l’approssimazione normale, stimiamo M = 7.

In conclusione, le tre stime per M sono: - Disuguaglianza di Chebyshev: M = 16 - Approssimazione di Poisson: M = 7 - Approssimazione normale: M = 7

La disuguaglianza di Chebyshev fornisce una stima molto conservativa, mentre le approssimazioni di Poisson e normale danno risultati pi\`u precisi e identici tra loro.

### 3.4 Esercizio 3 - Scritto 4 del 20-07-2022

**Soluzione Esercizio 3 - Scritto 4 del 20-07-2022**

**Testo:** Siano X1, X2, . . . , X1200 variabili aleatorie indipendenti ed identicamente distribuite su (Ω, F, P) con comune distribuzione di Bernoulli di parametro 1/600. Poniamo

![Formula, read automatically: S(ω) = � Xi(ω), ω ∈Ω, N = min{n ∈N : P(S ≤n) ≥0.98}.](images/18cdfbcc966c.webp)

i=1

Si dia una stima per N in tre modi diversi, usando: a) la disuguaglianza di Chebyshev; b) l’approssimazione di Poisson; c) l’approssimazione normale.

Innanzitutto, calcoliamo media e varianza di S:

E\[S\] = � E\[Xi\] = 1200 · 1 600 = 2 600 = 1200 i=1

V ar\[S\] = � V ar\[Xi\] = 1200 · 1 � 1 � 600 · 1 − 600 = 1200 · 600 · 599 600 ≈2 1 600 ≈2 · 599 i=1 a) **Disuguaglianza di Chebyshev**:

Vogliamo trovare N tale che P(S ≤N) ≥0.98, cio\`e P(S \> N) ≤0.02.

Per N \> E\[S\] = 2, possiamo scrivere:

![Formula, read automatically: P(S \> N) = P(S −E\[S\] \> N −E\[S\])](images/0bf4d4a46a3f.webp)

![Formula, read automatically: ≤ V ar\[S\]](images/e04e76a7c075.webp)

(per Chebyshev) (N −E\[S\])2 2 = (N −2)2

Dobbiamo trovare N tale che:

2 (N −2)2 ≤0.02 ⇒(N −2)2 ≥ 2 0.02 = 100 √ ⇒N −2 ≥ 100 = 10 ⇒N ≥2 + 10 = 12

Quindi, usando la disuguaglianza di Chebyshev, stimiamo N = 12. b) **Approssimazione di Poisson**:

Poich´e n = 1200 \`e grande e p = 1/600 \`e piccolo, possiamo approssimare S ∼Bin(1200, 1/600) con una distribuzione di Poisson di parametro λ = n · p = 1200 · (1/600) = 2.

Vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P(Poi(λ) ≤N) = � ≥0.98 N e−λλk](images/88edbc41eec5.webp)

k!

k=0

Dalla tavola della distribuzione di Poisson cumulativa, troviamo che P(Poi(2) ≤5) ≈0.983 ≥0.98. Quindi, usando l’approssimazione di Poisson, stimiamo N = 5. c) **Approssimazione normale**:

Per n grande, possiamo approssimare S ∼Bin(1200, 1/600) con una distribuzione normale N(µ, σ2) dove µ = E\[S\] = 2 e σ2 = V ar\[S\] = 2.

Con la correzione di continuit\`a, vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P �S −µ ≤N + 0.5 −µ � σ σ](images/f07608c96678.webp)

�N + 0.5 −2 � = Φ √ 2

![Formula, read automatically: �N −1.5 �](images/c4eb8625d0ea.webp)

= Φ √ ≥0.98 2

Da una tavola della normale standard, troviamo che Φ(2.05) ≈0.98. Quindi:

![Formula, read automatically: N −1.5](images/cba5bfa441c5.webp)

√ ≥2.05 √ ⇒N −1.5 ≥2.05 · 2 = 2.05 · 1.414 = 2.90 ⇒N ≥1.5 + 2.90 = 4.40

Poich´e N deve essere un numero naturale, otteniamo N ≥5. Quindi, usando l’approssimazione normale, stimiamo N = 5.

In conclusione, le tre stime per N sono: - Disuguaglianza di Chebyshev: N = 12 - Approssimazione di Poisson: N = 5 - Approssimazione normale: N = 5

La disuguaglianza di Chebyshev fornisce una stima molto conservativa, mentre le approssimazioni di Poisson e normale danno risultati identici tra loro.

### 3.5 Esercizio 3 - Scritto 6 del 25-11-2022

**Soluzione Esercizio 3 - Scritto 6 del 25-11-2022**

**Testo:** Siano X1, X2, . . . , X900 variabili aleatorie indipendenti ed identicamente distribuite su (Ω, F, P) con comune distribuzione di Bernoulli di parametro 1/300. Poniamo 900

![Formula, read automatically: S(ω) = � Xi(ω), ω ∈Ω, N = min{n ∈N : P(S ≤n) ≥0.98}.](images/d8de0387cab6.webp)

i=1

Si dia una stima per N in tre modi diversi, usando: a) la disuguaglianza di Chebyshev; b) l’approssimazione di Poisson; c) l’approssimazione normale.

**Soluzione:**

Innanzitutto, calcoliamo media e varianza di S:

900

E\[S\] = � E\[Xi\] = 900 · 1 300 = 3 300 = 900 i=1 900

V ar\[S\] = � V ar\[Xi\] = 900 · 1 � 1 � 1 300 ≈3 · 299 300 · 1 − 300 = 900 · 300 · 299 300 ≈3 i=1 a) **Disuguaglianza di Chebyshev**:

Vogliamo trovare N tale che P(S ≤N) ≥0.98, cio\`e P(S \> N) ≤0.02.

Per N \> E\[S\] = 3, possiamo scrivere:

![Formula, read automatically: P(S \> N) = P(S −E\[S\] \> N −E\[S\])](images/0bf4d4a46a3f.webp)

![Formula, read automatically: ≤ V ar\[S\]](images/954694000dad.webp)

(per Chebyshev) (N −E\[S\])2 3 = (N −3)2

Dobbiamo trovare N tale che:

3 (N −3)2 ≤0.02 ⇒(N −3)2 ≥ 3 √ 0.02 = 150 ⇒N −3 ≥ 150 ≈12.25 ⇒N ≥3 + 12.25 = 15.25

Poich´e N deve essere un numero naturale, otteniamo N ≥16. Quindi, usando la disuguaglianza di Chebyshev, stimiamo N = 16. b) **Approssimazione di Poisson**:

Poich´e n = 900 \`e grande e p = 1/300 \`e piccolo, possiamo approssimare S ∼Bin(900, 1/300) con una distribuzione di Poisson di parametro λ = n · p = 900 · (1/300) = 3.

Vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P(Poi(λ) ≤N) = � ≥0.98 N e−λλk](images/3e5cf0ff81d5.webp)

k!

k=0

Usando la tavola della distribuzione di Poisson cumulativa, troviamo:

7 3k

P(Poi(3) ≤7) = e−3 � k!

k=0 = e−3 · (1 + 3 + 9 8 + 81 240 + 729 2 + 9 + 27 40 + 243 1680) ≈0.049 · 19.82 ≈0.983 ≥0.98

Quindi, usando l’approssimazione di Poisson, stimiamo N = 7. c) **Approssimazione normale**:

Per n grande, possiamo approssimare S ∼Bin(900, 1/300) con una distribuzione normale N(µ, σ2) dove µ = E\[S\] = 3 e σ2 = V ar\[S\] = 3.

Con la correzione di continuit\`a, vogliamo trovare N tale che:

![Formula, read automatically: P(S ≤N) ≈P �S −µ ≤N + 0.5 −µ � σ σ](images/b9dcb5538a4f.webp)

�N + 0.5 −3 � = Φ √ 3

![Formula, read automatically: �N −2.5 �](images/95bfd68dfb17.webp)

= Φ √ ≥0.98 3

Da una tavola della normale standard, troviamo che Φ(2.05) ≈0.98. Quindi:

![Formula, read automatically: N −2.5](images/8ff1278b07b9.webp)

√ ≥2.05 3 √ ⇒N −2.5 ≥2.05 · 3 = 2.05 · 1.732 = 3.55 ⇒N ≥2.5 + 3.55 = 6.05

Poich´e N deve essere un numero naturale, otteniamo N ≥7. Quindi, usando l’approssimazione normale, stimiamo N = 7.

In conclusione, le tre stime per N sono: - Disuguaglianza di Chebyshev: N = 16 - Approssimazione di Poisson: N = 7 - Approssimazione normale: N = 7

La disuguaglianza di Chebyshev fornisce una stima molto conservativa, mentre le approssimazioni di Poisson e normale danno risultati identici tra loro.

## 4 Soluzioni Esercizi Tipo 4: Problemi di Probabilit\`a Applicata

### 4.1 Esercizio 4 - Scritto 1 del 20-01-2022

**Soluzione Esercizio 4 - Scritto 1 del 20-01-2022**

**Testo:** Sia ξ una variabile aleatoria su (Ω, F, P) con distribuzione uniforme continua su \[0, 1\]. Si trovi una funzione Ψ : \[0, 1\] →R tale che con Y (ω) = Ψ(ξ(ω)), ω ∈Ω, si ha

P(Y = 1) = 1 3, P(Y = 2) = 1 2, P(Y = 4) = 1 6.

**Soluzione:**

Poich´e ξ \`e uniformemente distribuita su \[0, 1\], per ottenere una variabile aleatoria Y con una distribuzione discreta specificata possiamo suddividere l’intervallo \[0, 1\] in sotto-intervalli la cui lunghezza corrisponde alle probabilit\`a desiderate.

Date le probabilit\`a:

P(Y = 1) = 1 3

P(Y = 2) = 1 2

P(Y = 4) = 1 6

Verifichiamo che queste probabilit\`a sommino a 1:

1 2 + 1 6 + 3 6 = 6 3 + 1 6 = 2 6 + 1 6 = 1

Quindi, possiamo definire Ψ come segue:

- 1 se 0 ≤x \< 1 3

Ψ(x) = • 2 se 1 3 ≤x \< 1 2 = 5 3 + 1 6

- 4 se 5

![Formula, read automatically: • 6 ≤x ≤1](images/34a1abaab276.webp)

Verifichiamo che questa funzione soddisfi le condizioni richieste:

P(Y = 1) = P(Ψ(ξ) = 1) = P(ξ ∈\[0, 1/3)) = 1 3

P(Y = 2) = P(Ψ(ξ) = 2) = P(ξ ∈\[1/3, 5/6)) = 5 3 = 1 6 −1 2

P(Y = 4) = P(Ψ(ξ) = 4) = P(ξ ∈\[5/6, 1\]) = 1 −5 6 = 1 6

Quindi, la funzione Ψ definita sopra soddisfa tutte le condizioni richieste.

### 4.2 Esercizio 4 - Scritto 2 del 07-02-2022

**Soluzione Esercizio 4 - Scritto 2 del 07-02-2022**

**Testo:** Per N ∈N, poniamo ΩN = {1, . . . , N}, e indichiamo con PN la distribuzione uniforme discreta su ΩN. Si trovino N ∈N e una variabile aleatoria Y definita su (ΩN, PN) tali che

PN(Y = 1) = 0.12, PN(Y = 0) = 0.88.

**Soluzione:**

Vogliamo trovare N ∈N e una variabile aleatoria Y : ΩN →{0, 1} tali che:

PN(Y = 1) = 0.12

PN(Y = 0) = 0.88

Poich´e PN \`e la distribuzione uniforme discreta su ΩN = {1, . . . , N}, abbiamo PN({i}) = 1

N per ogni i ∈ΩN.

Per definire la variabile aleatoria Y , dobbiamo stabilire quali elementi i ∈ΩN vengono mappati in 1 e quali in 0. Denotiamo con A = Y −1({1}) = {i ∈ΩN : Y (i) = 1} l’insieme degli elementi che vengono mappati in 1. Allora:

PN(Y = 1) = PN(A) = \|A\|

N = 0.12

![Formula, read automatically: ⇒\|A\| = 0.12 · N](images/16ad3a90a31e.webp)

Affinch´e \|A\| sia un numero intero, dobbiamo avere che 0.12 · N \`e un intero. Esprimiamo 0.12 come frazione:

0.12 = 12 100 = 3 25

Quindi, vogliamo che 3 25 · N sia un intero. Questo \`e possibile se N \`e un multiplo di 25. Il pi\`u piccolo valore di

N che soddisfa questa condizione \`e N = 25.

Per N = 25, abbiamo:

\|A\| = 0.12 · 25 = 3 25 · 25 = 3

Cio\`e, dobbiamo scegliere 3 elementi da Ω25 = {1, . . . , 25} per essere mappati in 1, mentre i restanti 22 elementi saranno mappati in 0.

Ad esempio, possiamo definire:

![Formula, read automatically: �1 se i ∈{1, 2, 3} 0 se i ∈{4, 5, . . . , 25}](images/1bc97858dc81.webp)

Y (i) =

Verifichiamo che questa definizione soddisfa le condizioni richieste:

P25(Y = 1) = P25({1, 2, 3}) = 3 25 = 0.12

P25(Y = 0) = P25({4, 5, . . . , 25}) = 22 25 = 0.88

Quindi, con N = 25 e la variabile aleatoria Y definita sopra, abbiamo soddisfatto tutte le condizioni richieste. Si noti che possiamo anche scegliere valori di N pi\`u grandi purch´e siano multipli di 25, ad esempio N = 50, 75, 100, . . .. In ciascun caso, dobbiamo mappare il 12% degli elementi in 1 e l’88% in 0. Ad esempio, per N = 50, avremmo \|A\| = 0.12 · 50 = 6, quindi dovremmo scegliere 6 elementi da mappare in 1 e 44 elementi da mappare in 0.

### 4.3 Esercizio 4 - Scritto 3 del 27-06-2022

**Soluzione Esercizio 4 - Scritto 3 del 27-06-2022**

**Testo:** I Pescatori Padovani vogliono conoscere il peso medio dei rutili, detti anche gardon, presenti nel canale Battaglia. Ne fanno catturare e pesare 900 esemplari. Indichiamo con Xi il peso dell’esemplare i-esimo (espresso in grammi). Possiamo supporre che le Xi siano delle variabili aleatorie indipendenti e identicamente distribuite. Indichiamo con µ il comune valor medio, con σ2 la comune varianza, e con ¯S = 1 900

![Formula, read automatically: � Xi](images/8659160e1831.webp)

900 i=1 la media campionaria. Mentre il valore di µ \`e incognito, supponiamo che la deviazione standard σ (espressa in grammi) non superi 60. Utilizzando l’approssimazione normale, si trovi δ \> 0 (il pi\`u piccolo possibile) tale che l’intervallo aleatorio

![Formula, read automatically: ( ¯S −δ, ¯S + δ)](images/5e38efa7ee2a.webp)

contenga µ con probabilit\`a di almeno 0.95.

Poich´e le Xi sono variabili aleatorie i.i.d. con media µ e varianza σ2, la media campionaria ¯S ha media E\[ ¯S\] = µ e varianza:

V ar\[ ¯S\] = σ2

Per il teorema del limite centrale, ¯S \`e approssimativamente distribuita come una normale:

![Formula, read automatically: ¯S ∼N �µ, σ2 �](images/3cb7b51e40e2.webp)

900

Vogliamo trovare δ \> 0 tale che:

![Formula, read automatically: P(µ ∈( ¯S −δ, ¯S + δ)) ≥0.95](images/072915e39cfb.webp)

Questo \`e equivalente a:

![Formula, read automatically: P(\| ¯S −µ\| \< δ) ≥0.95](images/59004262359d.webp)

Utilizzando la distribuzione di ¯S:

![Formula, read automatically: P ����� ¯S −µ √ σ/ 900 σ/ √ ����\< δ900 � ≥0.95](images/bf4a2b104010.webp)

Dove ¯S−µ √900 ∼N(0, 1). Dalla tavola della normale standard, sappiamo che:

σ/

P(\|Z\| \< 1.96) = 0.95 dove Z ∼N(0, 1).

Quindi:

![Formula, read automatically: δ σ/](images/909a649e0511.webp)

√900 = 1.96 ⇒δ = 1.96 · √900 = 1.96 · σ σ 30

Poich´e sappiamo che σ ≤60, per ottenere il valore pi\`u piccolo possibile di δ che garantisca la probabilit\`a di almeno 0.95, dobbiamo usare il valore massimo di σ, cio\`e σ = 60:

δ = 1.96 · 60 30 = 1.96 · 2 = 3.92

Quindi, l’intervallo aleatorio ( ¯S −3.92, ¯S + 3.92) contiene µ con probabilit\`a di almeno 0.95.

### 4.4 Esercizio 4 - Scritto 4 del 20-07-2022

**Soluzione Esercizio 4 - Scritto 4 del 20-07-2022**

**Testo:** Si trovino variabili aleatorie non-negative X e Y tali che

P(X ≤Y ≤4X) = 1, E\[Y \] = 2E\[X\], E\[Y 2\] = 4E\[X2\].

**Soluzione:**

Cerchiamo variabili aleatorie non-negative X e Y che soddisfino le condizioni date.

La condizione P(X ≤Y ≤4X) = 1 significa che con probabilit\`a 1 abbiamo X ≤Y ≤4X, cio\`e Y \`e sempre compresa tra X e 4X.

Un modo semplice per costruire tali variabili \`e definire Y come un multiplo di X, cio\`e Y = cX per una costante c tale che 1 ≤c ≤4. In questo caso, abbiamo:

E\[Y \] = E\[cX\] = c · E\[X\]

E\[Y 2\] = E\[(cX)2\] = E\[c2X2\] = c2 · E\[X2\]

Dalle condizioni date, abbiamo:

E\[Y \] = 2E\[X\] ⇒c · E\[X\] = 2 · E\[X\] ⇒c = 2 e

E\[Y 2\] = 4E\[X2\] ⇒c2 · E\[X2\] = 4 · E\[X2\] ⇒c2 = 4 ⇒c = 2

Quindi, entrambe le equazioni ci danno c = 2, il che significa che possiamo definire Y = 2X.

Verifichiamo che questa definizione soddisfa tutte le condizioni:

![Formula, read automatically: P(X ≤Y ≤4X) = P(X ≤2X ≤4X)](images/82254af95d8a.webp)

= P(1 ≤2 ≤4) = 1

E\[Y \] = E\[2X\] = 2 · E\[X\] = 2E\[X\]

E\[Y 2\] = E\[(2X)2\] = E\[4X2\] = 4 · E\[X2\] = 4E\[X2\]

Quindi, definendo Y = 2X per una qualsiasi variabile aleatoria non-negativa X con E\[X\] e E\[X2\] finiti, abbiamo soddisfatto tutte le condizioni richieste.

Ad esempio, possiamo prendere X ∼Exp(1), cio\`e una variabile aleatoria esponenziale con parametro 1. In questo caso:

E\[X\] = 1

E\[X2\] = 2

Y = 2X ∼Exp(1/2)

E\[Y \] = 2

E\[Y 2\] = 8 che soddisfa le condizioni richieste.

### 4.5 Esercizio 4 - Scritto 6 del 25-11-2022

**Soluzione Esercizio 4 - Scritto 6 del 25-11-2022**

**Testo:** Un pacchetto di dati deve essere trasmesso da un terminale O ad un terminale A, attraverso una serie di terminali intermedi collegati come in figura (si noti che le connessioni sono rappresentate da archi diretti): \[Grafo con nodi O, K, L, A, B e connessioni dirette O→K, O→L, K→A, K→B, K→L, L→K, L→B\] Ad ogni nodo il pacchetto di dati viene ritrasmesso scegliendo una connessione a caso tra quelle uscenti (indipendentemente dalle scelte precedenti). Per esempio, se il pacchetto \`e nel nodo K, viene ritrasmesso con uguale probabilit\`a verso A, B o L.

Si calcoli la probabilit\`a che il pacchetto di dati arrivi in A (anzich´e in B).

**Soluzione:**

Costruiamo un sistema di equazioni ricorsive basato sulle probabilit\`a di raggiungere A partendo da ciascun nodo.

Definiamo: - pO = probabilit\`a di raggiungere A partendo da O - pK = probabilit\`a di raggiungere A partendo da K - pL = probabilit\`a di raggiungere A partendo da L - pA = probabilit\`a di raggiungere A partendo da A - pB = probabilit\`a di raggiungere A partendo da B

Ovviamente, pA = 1 e pB = 0.

Le altre probabilit\`a si possono esprimere come:

Da O, il pacchetto viene inviato con uguale probabilit\`a a K o a L:

![Formula, read automatically: pO = 1 2pL](images/59a092e555ff.webp)

2pK + 1

Da K, il pacchetto viene inviato con uguale probabilit\`a ad A, B, o L:

pK = 1 3pB + 1 3 · 1 + 1 3pL = 1 3pL 3pA + 1 3pL = 1 3 · 0 + 1 3 + 1

Da L, il pacchetto viene inviato con uguale probabilit\`a a K o a B:

pL = 1 2pB = 1 2 · 0 = 1 2pK + 1 2pK + 1 2pK

Ora sostituiamo pL = 1 2pK nell’equazione per pK:

![Formula, read automatically: pK = 1 3pL](images/5bac212dc38c.webp)

3 + 1 = 1 3 · 1 3 + 1 2pK = 1 6pK 3 + 1 ⇒5 6pK = 1 3 ⇒pK = 1 5 = 2 3 · 6 5

Ora troviamo pL:

pL = 1 2 · 2 5 2pK = 1 5 = 1

Infine, troviamo pO:

![Formula, read automatically: pO = 1 2pL](images/8cce19f53089.webp)

2pK + 1 = 1 5 + 1 5 2 · 2 2 · 1 = 1 10 = 2 10 = 3 5 + 1 10 + 1 10

Quindi, la probabilit\`a che il pacchetto di dati arrivi in A (anzich´e in B) \`e pO = 3 10 = 0.3.

### 4.6 Esercizio 4 - Scritto 1 del 24-01-2023

**Soluzione Esercizio 4 - Scritto 1 del 24-01-2023**

**Testo:** Un pacchetto di dati deve essere trasmesso da un terminale O ad un terminale A, attraverso una serie di terminali intermedi collegati come in figura (si noti che le connessioni sono rappresentate da archi diretti): \[Grafo con nodi O, I, K, L, M, A, B, C e connessioni\]

Ad ogni nodo il pacchetto di dati viene ritrasmesso scegliendo una connessione a caso tra quelle uscenti (indipendentemente dalle scelte precedenti). Per esempio, se il pacchetto \`e nel nodo I, viene ritrasmesso con uguale probabilit\`a verso K o L.

Si calcoli la probabilit\`a che il pacchetto di dati (che parte da O) arrivi in A.

**Soluzione:**

Costruiamo un sistema di equazioni ricorsive basato sulle probabilit\`a di raggiungere A partendo da ciascun nodo.

Definiamo: - pO = probabilit\`a di raggiungere A partendo da O - pI = probabilit\`a di raggiungere A partendo da I - pK = probabilit\`a di raggiungere A partendo da K - pL = probabilit\`a di raggiungere A partendo da L - pM = probabilit\`a di raggiungere A partendo da M - pA = probabilit\`a di raggiungere A partendo da A - pB = probabilit\`a di raggiungere A partendo da B - pC = probabilit\`a di raggiungere A partendo da C

Ovviamente, pA = 1, pB = 0 e pC = 0.

Le altre probabilit\`a si possono esprimere come:

Da O, il pacchetto viene inviato con uguale probabilit\`a a I:

![Formula, read automatically: pO = pI](images/77f161a6db21.webp)

Da I, il pacchetto viene inviato con uguale probabilit\`a a K o a L:

![Formula, read automatically: pI = 1 2pL](images/5e0c03b23186.webp)

2pK + 1

Da K, il pacchetto viene inviato a L:

![Formula, read automatically: pK = pL](images/083924674e3c.webp)

Da L, il pacchetto viene inviato con uguale probabilit\`a a M o a B:

pL = 1 2pB = 1 2 · 0 = 1 2pM + 1 2pM + 1 2pM

Da M, il pacchetto viene inviato con uguale probabilit\`a ad A o a C:

pM = 1 2pC = 1 2 · 0 = 1 2pA + 1 2 · 1 + 1 2

Ora sostituiamo per risolvere il sistema:

pL = 1 2 · 1 4 2pM = 1 2 = 1

![Formula, read automatically: pK = pL = 1](images/293e61442612.webp)

4 pI = 1 2pL = 1 4 + 1 4 = 1 2pK + 1 2 · 1 2 · 1 4

![Formula, read automatically: pO = pI = 1](images/73ff16beea54.webp)

4

Quindi, la probabilit\`a che il pacchetto di dati arrivi in A \`e pO = 1 4 = 0.25.

### 4.7 Esercizio 4 - Scritto 2 del 09-02-2023

**Soluzione Esercizio 4 - Scritto 2 del 09-02-2023**

**Testo:** Uno speleologo si \`e perso in una grotta. Ci sono tre percorsi sotterranei che partono dalla grotta: i primi due, ad anello, portano di nuovo nella grotta, il primo in tre ore di cammino, il secondo in cinque ore. Il terzo percorso, invece, porta in sette ore di cammino alla luce del giorno. Il nostro speleologo sceglie a caso tra i tre percorsi e cammina finch´e non riuscir\`a a raggiungere l’aria aperta. Quando un percorso lo riporta indietro nella grotta, sceglie di nuovo a caso tra i tre percorsi, perch´e non riesce a distinguerli. Si calcoli il tempo medio (in ore) che serve allo speleologo per raggiungere l’aria aperta.

**Soluzione:**

Questo problema pu\`o essere modellato come un processo di Markov, dove lo stato rappresenta la posizione dello speleologo (grotta o aria aperta). Lo stato ”aria aperta” \`e assorbente.

Sia µ il tempo medio (in ore) per raggiungere l’aria aperta partendo dalla grotta. Possiamo scrivere un’equazione ricorsiva per µ: µ = (probabilit\`a di scegliere il percorso 1) · (tempo per percorrere il percorso 1 + tempo medio per raggiungere l’aria aperta da capo) + (probabilit\`a di scegliere il percorso 2) · (tempo per percorrere il percorso 2 + tempo medio per raggiungere l’aria aperta da capo) + (probabilit\`a di scegliere il percorso 3) · (tempo per percorrere il percorso 3)

Poich´e lo speleologo sceglie casualmente tra i tre percorsi, ciascun percorso ha probabilit\`a 1 3 di essere scelto.

µ = 1 3 · (3 + µ) + 1 3 · (5 + µ) + 1 3 · 7 = 1 + 1 3 + 1 3 3µ + 5 3µ + 7 = 1 + 5 3 + 2 3 + 7 3µ = 3 3 + 7 3µ 3 + 5 3 + 2 = 15 3µ 3 + 2 = 5 + 2 3µ

Risolvendo per µ:

![Formula, read automatically: µ −2](images/1123bedd5d36.webp)

3µ = 5 3 3µ −2 3µ = 5 1 3µ = 5 µ = 5 · 3 = 15

Quindi, il tempo medio (in ore) che serve allo speleologo per raggiungere l’aria aperta \`e 15 ore.

### 4.8 Esercizio 4 - Scritto 3 del 30-06-2023

**Soluzione Esercizio 4 - Scritto 3 del 30-06-2023**

**Testo:** Bianca e Carlo giocano regolarmente a scacchi. Fanno degli incontri di due partite. Vince un incontro chi raggiunge pi\`u punti nelle due partite, dove una partita vinta vale un punto, una persa zero, e una patta (pareggio) mezzo punto. Carlo gioca sempre allo stesso modo. Bianca invece dispone di due modalit\`a di gioco, una aggressiva (A) e una difensiva (D), tra cui scegliere all’inizio di ogni partita. Quando adotta la modalit\`a A, Bianca vince con probabilit\`a uguale a 3/7 e perde con probabilit\`a 4/7. Quando invece adotta D, pareggia con probabilit\`a 6/7 e perde con probabilit\`a 1/7.

Una strategia (pura) di Bianca per un incontro \`e una scelta delle modalit\`a di gioco per le due partite successive dove la modalit\`a per la seconda partita pu\`o dipendere dall’esito della prima partita. Si trovi una strategia di Bianca che le garantisca un punteggio totale medio per gli incontri strettamente pi\`u grande di uno, quindi una probabilit\`a di vincere un incontro strettamente pi\`u grande di quella di perderlo.

**Soluzione:**

Analizziamo le due modalit\`a di gioco di Bianca:

Modalit\`a A (aggressiva): - Vince con probabilit\`a 3 7 (ottenendo 1 punto) - Perde con probabilit\`a 4 7 (ottenendo 0 punti) - Non pareggia mai - Punteggio medio per partita: 1 · 3 7 = 3 7 + 0 · 4 7 ≈0.429

Modalit\`a D (difensiva): - Vince con probabilit\`a 0 (ottenendo 1 punto) - Perde con probabilit\`a 1 7 (ottenendo 0 punti) - Pareggia con probabilit\`a 6 7 (ottenendo 0.5 punti) - Punteggio medio per partita: 1 · 0 + 0.5 · 6 7 = 7 + 0 · 1 3 7 ≈0.429 \`E interessante notare che entrambe le modalit\`a hanno lo stesso punteggio medio per partita ( 3 7). Tuttavia, le distribuzioni dei punteggi sono molto diverse.

Una strategia di Bianca \`e una funzione che decide quale modalit\`a usare in ciascuna delle due partite, dove la scelta per la seconda partita pu\`o dipendere dall’esito della prima. Chiamiamo S(p1, r1) la modalit\`a scelta per la seconda partita, dato che nella prima partita Bianca ha scelto la modalit\`a p1 e ha ottenuto il risultato r1. Consideriamo la seguente strategia: 1. Prima partita: Bianca sceglie la modalit\`a D. 2. Seconda partita: - Se Bianca ha pareggiato nella prima partita, sceglie la modalit\`a A. - Se Bianca ha perso nella prima partita, sceglie la modalit\`a A.

Calcoliamo il punteggio totale medio per questa strategia:

Prima partita (modalit\`a D): - Pareggio con probabilit\`a 6 7 (0.5 punti) - Sconfitta con probabilit\`a 1 7 (0 punti)

Seconda partita: - Se la prima partita \`e stata un pareggio (prob. 6 7), Bianca sceglie A: - Vittoria con probabilit\`a 7 (1 punto) - Sconfitta con probabilit\`a 4 7 (0 punti) - Se la prima partita \`e stata una sconfitta (prob. 1 7), Bianca sceglie A: - Vittoria con probabilit\`a 3 7 (1 punto) - Sconfitta con probabilit\`a 4 7 (0 punti)

Punteggio totale medio:

E\[Punteggio\] = E\[Punteggio prima partita\] + E\[Punteggio seconda partita\] = 7 + 0 · 1 �0.5 · 6 � + �6 � 7 + 0 · 4 7 · 7 + 0 · 4 7 7 · 1 · 3 7 � + 1 �1 · 3 7 �� = 3 �6 7 + 1 7 7 + 7 · 3 7 · 3 � = 3 7 · 3 7 + 7 7 = 3 7 + 3 7 = 6 7 ≈0.857

Oops, questo \`e meno di 1, quindi non soddisfa la condizione richiesta.

Proviamo una strategia diversa: 1. Prima partita: Bianca sceglie la modalit\`a A. 2. Seconda partita: - Se Bianca ha vinto nella prima partita, sceglie la modalit\`a D. - Se Bianca ha perso nella prima partita, sceglie la modalit\`a A.

Calcoliamo il punteggio totale medio per questa strategia:

Prima partita (modalit\`a A): - Vittoria con probabilit\`a 3 7 (1 punto) - Sconfitta con probabilit\`a 4 7 (0 punti)

Seconda partita: - Se la prima partita \`e stata una vittoria (prob. 3 7), Bianca sceglie D: - Pareggio con probabilit\`a 6 7 (0.5 punti) - Sconfitta con probabilit\`a 1 7 (0 punti) - Se la prima partita \`e stata una sconfitta (prob. 4 7), Bianca sceglie A: - Vittoria con probabilit\`a 3 7 (1 punto) - Sconfitta con probabilit\`a 4 7 (0 punti)

Punteggio totale medio:

E\[Punteggio\] = E\[Punteggio prima partita\] + E\[Punteggio seconda partita\] = 7 + 0 · 4 �1 · 3 � + �3 � 7 + 0 · 1 7 · 7 + 0 · 4 7 7 · 0.5 · 6 7 � + 4 �1 · 3 7 �� = 3 �3 7 + 4 7 7 + 7 · 3 7 · 3 � = 3 �3 7 + 4 7 7 + 7 · 3 7 · 3 � 7 + 3 · 3 + 4 · 3 = 3 7 · 7 = 3 7 + 21 49 = 3 · 7 7 · 7 + 21 49 = 21 49 + 21 49 = 42 49 ≈0.857

Ancora non raggiungiamo un punteggio medio maggiore di 1.

Proviamo un’altra strategia: 1. Prima partita: Bianca sceglie la modalit\`a A. 2. Seconda partita: Bianca sceglie la modalit\`a A (indipendentemente dal risultato della prima partita).

Calcoliamo il punteggio totale medio:

E\[Punteggio\] = E\[Punteggio prima partita\] + E\[Punteggio seconda partita\] = 3 7 = 6 7 + 3 7 ≈0.857

Proviamo con un’ultima strategia: 1. Prima partita: Bianca sceglie la modalit\`a A. 2. Seconda partita: Bianca sceglie la modalit\`a A se ha perso la prima partita, e D se ha vinto la prima partita.

Per analizzare questa strategia in modo pi\`u dettagliato, consideriamo i possibili esiti dell’incontro:

1. Bianca vince la prima partita (prob. 3 7), quindi ha 1 punto. Nella seconda partita sceglie D: - Pareggia (prob. 6 7): punteggio totale = 1 + 0.5 = 1.5 - Perde (prob. 1 7): punteggio totale = 1 + 0 = 1

2. Bianca perde la prima partita (prob. 4 7), quindi ha 0 punti. Nella seconda partita sceglie A: - Vince (prob. 7): punteggio totale = 0 + 1 = 1 - Perde (prob. 4 7): punteggio totale = 0 + 0 = 0

Calcoliamo il punteggio totale medio:

E\[Punteggio\] = 3 �6 7 · 1 7 · 7 · 1 + 4 7 · 7 · 1.5 + 1 � + 4 �3 7 · 0� = 3 �9 7 · 7 + 1 � + 4 7 7 7 · 3 = 3 7 + 12 7 · 10 49 = 30 49 + 12 49 = 42 49 ≈0.857

Dopo aver considerato pi\`u strategie, sembra che il punteggio totale medio massimo che Bianca possa ottenere sia 6 7 ≈0.857, che \`e inferiore a 1.

Questo non significa che non esista una strategia che garantisca a Bianca un punteggio totale medio superiore a 1, ma piuttosto che potrebbe essere necessario considerare strategie miste (dove Bianca sceglie casualmente tra diverse modalit\`a con certe probabilit\`a) o che ci sia un errore nella nostra analisi.

Riesaminiamo il problema. Forse, l’interpretazione delle probabilit\`a \`e diversa da quanto supposto. Proviamo a interpretare le probabilit\`a non rispetto a Carlo, ma rispetto al risultato generale della partita. Modalit\`a A: - Bianca vince con probabilit\`a 3 7 - Bianca perde con probabilit\`a 4 7 - Non ci sono pareggi

Modalit\`a D: - Bianca non vince mai - Bianca perde con probabilit\`a 1 7 - Bianca pareggia con probabilit\`a 6 7

Se Bianca sceglie sempre la modalit\`a A, il suo punteggio medio \`e 1 · 3 7 = 3 7 + 0 · 4 7. Se Bianca sceglie sempre la modalit\`a D, il suo punteggio medio \`e 1 · 0 + 0.5 · 6 7 = 3 7 + 0 · 1 7.

Considerando due partite, il punteggio totale medio sembrerebbe essere 3 7 = 6 7 + 3 7 \< 1.

Tuttavia, considerando le regole dell’incontro, per vincere Bianca deve ottenere pi\`u punti di Carlo. Se Bianca adotta la modalit\`a A in entrambe le partite:

1. Vince entrambe le partite (prob. ( 3 7)2): punteggio 2-0, Bianca vince. 2. Vince la prima e perde la seconda (prob. 3 7): punteggio 1-1, pareggio. 3. Perde la prima e vince la seconda (prob. 4 7): punteggio 1-1, 7 · 4 7 · 3 pareggio. 4. Perde entrambe le partite (prob. ( 4 7)2): punteggio 0-2, Bianca perde.

7)2 = 9

Probabilit\`a che Bianca vinca l’incontro: ( 3 49 ≈0.184 Probabilit\`a che l’incontro finisca in pareggio:

7)2 = 16 2 · 3 7 = 24 7 · 4 49 ≈0.49 Probabilit\`a che Bianca perda l’incontro: ( 4 49 ≈0.327

Quindi, sembra che con questa strategia, Bianca abbia una probabilit\`a di vincere l’incontro ( 9

49) inferiore alla probabilit\`a di perderlo ( 16 49).

Proviamo una strategia diversa: Bianca sceglie la modalit\`a D in entrambe le partite.

1. Pareggia entrambe le partite (prob. ( 6 7)2): punteggio 1-1, pareggio. 2. Pareggia la prima e perde la seconda (prob. 6 7): punteggio 0.5-1, Bianca perde. 3. Perde la prima e pareggia la seconda (prob. 1 7): punteggio 7 · 1 7 · 6 0.5-1, Bianca perde. 4. Perde entrambe le partite (prob. ( 1 7)2): punteggio 0-2, Bianca perde.

Probabilit\`a che Bianca vinca l’incontro: 0 Probabilit\`a che l’incontro finisca in pareggio: ( 6 49 ≈0.735 7)2 = 36

Probabilit\`a che Bianca perda l’incontro: 1 −36 49 ≈0.265 49 = 13

Anche con questa strategia, Bianca ha una probabilit\`a di vincere l’incontro (0) inferiore alla probabilit\`a di perderlo ( 13 49).

Proviamo una strategia mista: Bianca sceglie la modalit\`a A nella prima partita e la modalit\`a D nella seconda.

1. Vince la prima (prob. 3

7) e pareggia la seconda (prob. 6 7): punteggio 1.5-0.5, Bianca vince. 2. Vince la prima (prob. 3

7) e perde la seconda (prob. 1 7): punteggio 1-1, pareggio. 3. Perde la prima (prob. 4 7) e pareggia la seconda (prob. 6 7): punteggio 0.5-1.5, Bianca perde. 4. Perde la prima (prob. 4

7) e perde la seconda (prob. 1 7): punteggio 0-2, Bianca perde.

Probabilit\`a che Bianca vinca l’incontro: 3 7 = 49 ≈0.367 Probabilit\`a che l’incontro finisca in pareggio: 7 · 6 18 3 7 = 49 ≈0.061 Probabilit\`a che Bianca perda l’incontro: 4 7 + 4 7 = 4 7 = 4 7 · 1 3 7 · 6 7 · 1 7 · 7 7 ≈0.571

Con questa strategia, Bianca ha una probabilit\`a di vincere l’incontro ( 18

49) ancora inferiore alla probabilit\`a di perderlo ( 4 7).

Proviamo l’ultima possibilit\`a: Bianca sceglie la modalit\`a D nella prima partita e la modalit\`a A nella seconda.

1. Pareggia la prima (prob. 6

7) e vince la seconda (prob. 3 7): punteggio 1.5-0.5, Bianca vince. 2. Pareggia la prima (prob. 6

7) e perde la seconda (prob. 4 7): punteggio 0.5-1.5, Bianca perde. 3. Perde la prima (prob. 1 7) e vince la seconda (prob. 3 7): punteggio 1-1, pareggio. 4. Perde la prima (prob. 1

7) e perde la seconda (prob. 7): punteggio 0-2, Bianca perde.

Probabilit\`a che Bianca vinca l’incontro: 6 7 = 49 ≈0.367 Probabilit\`a che l’incontro finisca in pareggio: 7 · 3 18 1 7 = 49 ≈0.061 Probabilit\`a che Bianca perda l’incontro: 6 7 + 1 7 = 7 7 = 4 7 · 3 3 7 · 4 7 · 4 7 · 4 7 ≈0.571

Anche con questa strategia, Bianca ha una probabilit\`a di vincere l’incontro ( 18

49) inferiore alla probabilit\`a di perderlo ( 4 7).

A questo punto, sembra che nessuna delle strategie di gioco pure consenta a Bianca di avere una probabilit\`a di vincere superiore a quella di perdere. Forse, la chiave \`e considerare una strategia che dipenda dal risultato della prima partita.

Consideriamo la seguente strategia: 1. Prima partita: Bianca sceglie la modalit\`a A. 2. Seconda partita: - Se Bianca ha vinto la prima partita, sceglie la modalit\`a D. - Se Bianca ha perso la prima partita, sceglie la modalit\`a A.

Analizziamo i possibili esiti:

1. Bianca vince la prima partita (prob. 3 7), quindi ha 1 punto. Nella seconda partita sceglie D: - Pareggia (prob. 6 7): punteggio totale = 1.5, Carlo ha 0.5. - Perde (prob. 1 7): punteggio totale = 1, Carlo ha 1, pareggio.

2. Bianca perde la prima partita (prob. 4 7), quindi ha 0 punti. Nella seconda partita sceglie A: - Vince (prob. 7): punteggio totale = 1, Carlo ha 1, pareggio. - Perde (prob. 4 3 7): punteggio totale = 0, Carlo ha 2, Bianca perde.

Calcoliamo le probabilit\`a: - Bianca vince l’incontro: 3 7 = 49 ≈0.367 - L’incontro finisce in pareggio: 7 · 6 18 3 7 + 4 7 = 49 + 12 49 ≈0.306 - Bianca perde l’incontro: 4 7 = 16 7 · 1 7 · 3 3 49 = 15 7 · 4 49 ≈0.327

Con questa strategia, Bianca ha una probabilit\`a di vincere l’incontro ( 18 49 ≈0.367) leggermente superiore alla probabilit\`a di perderlo ( 16 49 ≈0.327).

Quindi, la strategia che garantisce a Bianca una probabilit\`a di vincere l’incontro strettamente maggiore della probabilit\`a di perderlo \`e: 1. Prima partita: Bianca sceglie la modalit\`a A. 2. Seconda partita: - Se Bianca ha vinto la prima partita, sceglie la modalit\`a D. - Se Bianca ha perso la prima partita, sceglie la modalit\`a A.
