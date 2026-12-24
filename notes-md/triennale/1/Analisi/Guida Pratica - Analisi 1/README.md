---
title: "Guida Pratica - Analisi 1"
lang: it
pages: 16
---

# Guida Pratica - Analisi 1

## 1 Quick Reference delle Funzioni

### 1.1 Funzioni elementari e loro proprietà

**Funzioni algebriche**

**Funzioni trigonometriche inverse** (x) D = \[−1, 1\], I = �−π

![Formula, read automatically: 2 , π �](images/7ddfb90142f4.webp)

Potenza: f(x) = xn D = R se n ∈N

Arcoseno:

2

![Formula, read automatically: D = R+ se n ∈R \\ N](images/e6c1c63d6edf.webp)

Arcocoseno: arccos(x) D = \[−1, 1\], I = \[0, π\]

Radice: f(x) = n√x D = R+ se n pari

Arcotangente: arctg(x) D = R, I = �−π

![Formula, read automatically: 2 , π �](images/c699ec364a6e.webp)

D = R se n dispari 2

Arcocotangente: arccotg(x) D = R, I = (0, π)

Razionale: f(x) = P(x) D = {x ∈R : Q(x)̸ = 0}

Q(x)

![Image on page 2, not described yet](images/871c81439364.webp)

**Funzioni trascendenti**

Esponenziale: f(x) = ax D = R, I = R+

D = R, I = \[1, +∞

Logaritmo: f(x) = loga(x) D = R+, I = R

Esp. naturale: f(x) = ex D = R, I = R+

D = R, I = (−1, 1)

Log. naturale: f(x) = ln(x) D = R+, I = R

**Funzioni iperboliche inverse**

**Funzioni trigonometriche**

Arcoseno iperbolico: arcsinh(x) = ln(x + �x2 + 1) D =

Seno: sen(x) D = R, I = \[−1, 1\]

Arcocoseno iperbolico: arccosh(x) = ln(x + �x2 −1) D =

Coseno: cos(x) D = R, I = \[−1, 1\]

Tangente: tg(x) = sen(x) D = R \\ �π

Arcotangente iperbolica: arctanh(x) = 1 �1 + x �

![Formula, read automatically: 2 + kπ� , I = R](images/ce35d515f6fe.webp)

2 ln 1 −x D = cos(x)

Cotangente: cotg(x) = cos(x) D = R \\ {kπ}, I = R sen(x)

### 1.2 Proprietà fondamentali delle funzioni

![Image on page 2, not described yet](images/91ed7ad8c9bc.webp)

**Proprietà dei logaritmi** loga(1) = 0 loga(a) = 1 loga(an) = n loga(m · n) = loga(m) + loga(n) loga �m � = loga(m) −loga(n) n loga(mn) = n · loga(m) loga(n) = logb(n) logb(a)

**Formule trigonometriche** sen2(x) + cos2(x) = 1 tg(x) = sen(x) cos(x) cotg(x) = cos(x) 1 sen(x) = tg(x) sen(x ± y) = sen(x) cos(y) ± cos(x)sen(y) cos(x ± y) = cos(x) cos(y) ∓sen(x)sen(y) tg(x ± y) = tg(x) ± tg(y) 1 ∓tg(x)tg(y) sen(2x) = 2sen(x) cos(x) cos(2x) = cos2(x) −sen2(x) = 2 cos2(x) −1 = 1 −2sen2(x) 2tg(x) tg(2x) = 1 −tg2(x)

**Formule di bisezione** sen2(x) = 1 −cos(2x) 2 cos2(x) = 1 + cos(2x) 2

![Formula, read automatically: �x + y � �x −y �](images/0d4c15cafe7d.webp)

sen(x) + sen(y) = 2sen cos 2 2

![Formula, read automatically: �x + y � �x −y �](images/8d187233a2c7.webp)

sen(x) −sen(y) = 2 cos sen 2 2

![Formula, read automatically: �x + y � �x −y �](images/d606a7901313.webp)

cos(x) + cos(y) = 2 cos cos 2 2

![Formula, read automatically: �x + y � �x −y �](images/eaecd5c0daa5.webp)

cos(x) −cos(y) = −2sen sen 2 2

## 2 Limiti

### 2.1 Limiti notevoli

**Limiti fondamentali** sen(x) lim = 1

![Formula, read automatically: x→0 x](images/3d80e9ae11a8.webp)

1 −cos(x) = 1 lim x→0 x2 2 tg(x) lim = 1

![Formula, read automatically: x→0 x](images/bd5e76701a24.webp)

(x) x→0 x = 1 lim arctg(x) lim = 1

![Formula, read automatically: x→0 x](images/43b89a2af820.webp)

�1 + 1 �x = e lim

![Formula, read automatically: x→+∞ x](images/325f5c3893f8.webp)

lim (1 + x)1/x = e

![Formula, read automatically: x→0](images/8367d422a7b8.webp)

ln(1 + x) lim = 1

![Formula, read automatically: x→0 x](images/c84d17189ec7.webp)

ex −1 lim = 1

![Formula, read automatically: x→0 x](images/0c01daa11808.webp)

ln(x) lim = 0

![Formula, read automatically: x→+∞ x](images/56c12a219e5c.webp)

lim xα ln(x) = 0 per α \> 0

![Formula, read automatically: x→0](images/92d90d0dbbc8.webp)

### 2.2 Tecniche per il calcolo dei limiti

![Image on page 4, not described yet](images/aff191c47d66.webp)

| Forma indeterminata | Esempi | Strategia |
| --- | --- | --- |
| 0 0 ∞ ∞ 0 · ∞ | lim sin(x) x→0 x lim 3x2+x x→∞ 2x2−1 lim x ln(x) x→0+ | Raccogliere, fattorizzare, limiti notevoli Dividere per la potenza più alta Trasformare in 0 o ∞ 0 ∞ |
| ∞−∞ 00, 1∞, ∞0 | √ lim ( x2 + x −x) x→∞ lim xx x→0+ | Razionalizzare o denominatore comune Passare ai logaritmi (es: eln(xx) = ex ln(x)) |

**Procedura generale**

1. **Sostituzione diretta**: prova prima a sostituire il valore a cui tende la variabile.

2. **Identificare la forma indeterminata**: se ottieni una forma indeterminata, identifica quale tipo è.

3. **Manipolazione algebrica**:

- Semplificare frazioni (raccogliere, fattorizzare, razionalizzare)
- Applicare i limiti notevoli
- Per ∞ ∞: dividere numeratore e denominatore per la potenza più alta
- Per forma 1∞: usare limx→a\[f(x)\]g(x) = elimx→a g(x) ln(f(x))

4. **Teorema di de l’Hôpital**: per forme 0 ∞, derivare numeratore e denominatore. 0 o ∞

5. **Sviluppi di Taylor**: utili per forme 0/0 quando altri metodi sono complicati.

**Esempio 1: Forma** 0

![Formula, read automatically: x→0 x2 x→0 x2 ex −1 −x ex −1 −x](images/38ce4e48bb32.webp)

lim = lim

Utilizziamo lo sviluppo di Taylor di ex:

ex = 1 + x + x2 2 + o(x2) ex −1 −x = 1 + x + x2 2 + o(x2) −1 −x x2 x2 = 2 + o(x2) x2 x2 2 + o(x2) = 1 x2 ex −1 −x = 1 lim x→0 x2 2

![Image on page 5, not described yet](images/cd76f2fac3fd.webp)

**Esempio 3: Forma** 1∞ �1 + 2 �x = lim ex ln(1+ 2 x) lim

![Formula, read automatically: x→+∞ x x→+∞](images/67b7b1142d70.webp)

Analizziamo l’esponente:

�1 + 2 � = lim ln �1 + 2 � lim x ln x

![Formula, read automatically: x→+∞ x x→+∞ 1](images/179715a96006.webp)

x

Applicando de l’Hôpital o il limite notevole limt→0 ln(1+t) t = 1 con t = 2 x:

�1 + 2 � = lim 2 ln �1 + 2 � lim x ln x

![Formula, read automatically: x→+∞ x x→+∞ 2](images/416f0dceb08e.webp)

x ln(1 + t) = 2 · lim = 2 · 1 = 2

![Formula, read automatically: t→0 t](images/fdd20cc4c5e7.webp)

Quindi:

�1 + 2 �x = e2 lim

![Formula, read automatically: x→+∞ x](images/09c2ec87084f.webp)

## 3 Derivate

### 3.1 Derivate fondamentali

**Tabella delle derivate fondamentali** d dx(c) = 0 (costante) d dx(x) = 1 (identità)

![Formula, read automatically: d dx(xn) = nxn−1](images/bf52ae1c385d.webp)

(potenza con n ∈R) d dx(ex) = ex (esponenziale naturale) d dx(ax) = ax ln(a) (esponenziale con base a \> 0) dx(ln(x)) = 1 d (logaritmo naturale) x d 1 dx(loga(x)) = x ln(a) (logaritmo in base a \> 0) d dx(sen(x)) = cos(x) (seno) d dx(cos(x)) = −sen(x) (coseno) d 1 dx(tg(x)) = cos2(x) = 1 + tg2(x) (tangente) d 1 dx(cotg(x)) = − sen2(x) = −(1 + cotg2(x)) (cotangente) d 1 dx((x)) = √1 −x2 (arcoseno) d 1 dx(arccos(x)) = − √1 −x2 (arcocoseno) d 1 dx(arctg(x)) = 1 + x2 (arcotangente) d dx(sinh(x)) = cosh(x) (seno iperbolico) d dx(cosh(x)) = sinh(x) (coseno iperbolico) d 1 dx(tanh(x)) = cosh2(x) = 1 −tanh2(x) (tangente iperbolica)

### 3.2 Regole di derivazione

**Regole di derivazione**

![Formula, read automatically: d dx(f(x) ± g(x)) = d dxg(x) dxf(x) ± d](images/ef505ee4fb5b.webp)

(somma e differenza)

![Formula, read automatically: d dx(c · f(x)) = c · d dxf(x)](images/be54c5611ec7.webp)

(prodotto per costante)

![Formula, read automatically: d dx(f(x) · g(x)) = f ′(x) · g(x) + f(x) · g′(x)](images/5ed30275f004.webp)

(prodotto)

![Formula, read automatically: d �f(x) � = f ′(x)g(x) −f(x)g′(x) dx g(x)](images/26b579542404.webp)

(quoziente) \[g(x)\]2 d dx(f(g(x))) = f ′(g(x)) · g′(x) (composizione) dx(f −1(x)) = 1 d (funzione inversa) f ′(f −1(x))

**Esempi di calcolo delle derivate** d dx(x2ex) = 2xex + x2ex = xex(2 + x) (prodotto) d �ln(x) � 1 = x · x2 −ln(x) · 2x = 1 −2x ln(x) (quoziente)

![Formula, read automatically: dx x2](images/f6c24b5f9bb4.webp)

x4 x3 d dx(ln(cos(x))) = cos(x) · (−sen(x)) = −tg(x) (composizione) d dx(ex2) = ex2 · 2x = 2xex2 (composizione) d dx(sen2(x)) = 2sen(x) · cos(x) = sen(2x) (composizione)

## 4 Sviluppi in Serie di Taylor/MacLaurin

### 4.1 Sviluppi fondamentali

**Sviluppi di Taylor in** x

![Formula, read automatically: 2! + x3 4! + · · · = ∞ xn](images/d596a6bdef21.webp)

ex = 1 + x + x2 3! + x4 � n!

n=0 3! + x5 7! + · · · = ∞ (−1)n x2n+1 sen(x) = x −x3 5! −x7 � (2n + 1)!

n=0 2! + x4 6! + · · · = ∞ (−1)n x2n cos(x) = 1 −x2 4! −x6 � (2n)!

n=0 2 + x3 4 + · · · = ∞ (−1)n+1 xn per \|x\| \< 1 ln(1 + x) = x −x2 3 −x4 � n n=1

![Formula, read automatically: 1 −x = 1 + x + x2 + x3 + · · · = � xn per \|x\| \< 1 ∞](images/bb975613a8ee.webp)

1 n=0 (1 + x)α = 1 + αx + α(α −1) x2 + α(α −1)(α −2) x3 + · · · per \|x\| \< 1 2!

3!

3 + x5 7 + · · · = ∞ (−1)n x2n+1 per \|x\| ≤1 arctg(x) = x −x3 5 −x7 � 2n + 1 n=0 3! + x5 ∞ x2n+1 sinh(x) = x + x3 5! + · · · = � (2n + 1)!

n=0 2! + x4 ∞ x2n cosh(x) = 1 + x2 4! + · · · = � (2n)!

n=0

### 4.2 Come calcolare lo sviluppo di Taylor

**Metodo diretto**

Per calcolare lo sviluppo di Taylor di una funzione f(x) centrato in x = a fino all’ordine n:

1. Calcola le derivate successive: f ′(x), f ′′(x), f (3)(x), . . . , f (n)(x)

2. Valuta le derivate nel punto a: f(a), f ′(a), f ′′(a), . . . , f (n)(a)

3. Applica la formula:

![Formula, read automatically: n f (k)(a) (x −a)k + o((x −a)n)](images/59241c1e2316.webp)

f(x) = � k!

k=0

**Sviluppi mediante manipolazione**

1. **Sostituzione**: per f(g(x)), sostituisci g(x) nello sviluppo di f(y).

2. **Prodotto**: moltiplica gli sviluppi di f(x) e g(x).

3. **Quoziente**: dividi gli sviluppi (metodo della divisione lunga).

4. **Composizione**: per funzioni composte complesse, usa tecniche algebriche.

**Esempio: Calcolo dello sviluppo di** ln(1 + sin(x))

Conosciamo gli sviluppi:

sin(x) = x −x3 120 + o(x5) 6 + x5 ln(1 + y) = y −y2 3 −y4 5 + o(y5) 2 + y3 4 + y5

Sostituiamo y = sin(x):

ln(1 + sin(x)) = sin(x) −sin2(x) + sin3(x) −sin4(x) + sin5(x) + o(x5) 2 3 4 5

Sostituiamo lo sviluppo di sin(x) e calcoliamo le potenze:

sin2(x) = x2 + o(x3) sin3(x) = x3 + o(x4) sin4(x) = x4 + o(x5) sin5(x) = x5 + o(x6)

Quindi:

�x −x3 120 + o(x5)� −x2 + o(x3) + x3 + o(x4) −x4 + o(x5) + o(x5) ln(1 + sin(x)) = 6 + x5 2 3 4 = x −x2 3 −x3 4 + x5 120 + o(x5) 2 + x3 6 −x4 5 + x5 = x −x2 6 −x4 4 + o(x5) 2 + x3 4 + x5

## 5 Integrali

### 5.1 Integrali fondamentali

**Integrali immediati**

![Formula, read automatically: � xndx = xn+1](images/35f1e966910e.webp)

n + 1 + C (n̸ = −1)

![Formula, read automatically: �dx](images/d84fce211cf5.webp)

x = ln \|x\| + C

![Formula, read automatically: � exdx = ex + C](images/96ea818a5158.webp)

![Formula, read automatically: � axdx = ax](images/50eb19b04533.webp)

ln a + C � sen(x)dx = −cos(x) + C � cos(x)dx = sen(x) + C � tg(x)dx = −ln \| cos(x)\| + C = ln \| sec(x)\| + C � cotg(x)dx = ln \|sen(x)\| + C � sec(x)dx = ln \| sec(x) + tg(x)\| + C � cosec(x)dx = ln \|cosec(x) −cotg(x)\| + C

![Formula, read automatically: � dx](images/a6b343c9f211.webp)

√1 −x2 = (x) + C

![Formula, read automatically: � dx](images/8eb6761b40b9.webp)

1 + x2 = arctg(x) + C

![Formula, read automatically: � dx](images/dddb5c59b770.webp)

x2 + a2 = 1 �x aarctg a � + C

![Formula, read automatically: � dx](images/8c0aa3d5d7b9.webp)

![Formula, read automatically: 2a ln ���� x −a ����+ C � dx √x2 ± a2 = ln \|x + �x2 ± a2\| + C � dx √a2 −x2 = �x � + C a](images/afabcee10ac4.webp)

x2 −a2 = 1 x + a

### 5.2 Metodi di integrazione

**Integrazione per sostituzione**

Per calcolare � f(g(x))g′(x)dx:

1. Poni t = g(x), da cui dt = g′(x)dx

2. Riscrivi l’integrale come � f(t)dt

3. Calcola l’integrale rispetto a t

4. Sostituisci t = g(x) nel risultato

**Esempio:** � x cos(x2)dx

![Formula, read automatically: Poniamo t = x2 ⇒dt = 2xdx ⇒xdx = dt](images/762d98ccb54c.webp)

� x cos(x2)dx = � cos(t) · dt 2 = 1 � cos(t)dt = 1 2sen(t) + C = 1 2sen(x2) + C

**Integrazione per parti**

Formula: � u(x)v′(x)dx = u(x)v(x) − � v(x)u′(x)dx

Strategia:

1. Scegli u(x) e v′(x) in modo che � v(x)u′(x)dx sia più semplice dell’integrale originale 2. In generale, scegli u(x) come la funzione che diventa più semplice quando derivata

**Esempio:** � xexdx

![Formula, read automatically: v′(x) = ex](images/5e01125a2d4c.webp)

u(x) = x u′(x) = 1 v(x) = ex

![Formula, read automatically: � xexdx = xex − � exdx = xex −ex + C = ex(x −1) + C](images/b7a46125c80f.webp)

**Suggerimenti per la scelta di** u (in ordine di priorità):

- Funzioni polinomiali
- Funzioni logaritmiche
- Funzioni trigonometriche inverse
- Funzioni trigonometriche
- Funzioni esponenziali

**Integrazione di funzioni razionali**

Per integrare �P (x)

Q(x)dx dove P(x) e Q(x) sono polinomi:

1. Se deg(P) ≥deg(Q), dividi P per Q per ottenere P (x)

Q(x) = S(x) + R(x)

Q(x)

2. Scomponi R(x)

Q(x) in frazioni parziali

3. Integra ogni frazione parziale separatamente

**Esempio:** �2x+1

![Formula, read automatically: x2−1dx](images/cc79fd717189.webp)

2x + 1 2x + 1 A B x2 −1 = (x −1)(x + 1) = x −1 + x + 1 2x + 1 = A(x + 1) + B(x −1)

Per x = 1 : 3 = 2A ⇒A = 3 2

Per x = −1 : −1 = −2B ⇒B = 1 2 �2x + 1 ��3/2

![Formula, read automatically: x2 −1dx = x −1 + 1/2 � dx = 3](images/07a5a6963cc8.webp)

x + 1 2 ln \|x −1\| + 1 2 ln \|x + 1\| + C = ln \|x −1\|3/2 · \|x + 1\|1/2 + C

**Integrazione di funzioni trigonometriche**

1. **Prodotti di seni e coseni:** Usa le formule di bisezione sin(mx) sin(nx) = 1 2\[cos((m −n)x) −cos((m + n)x)\] cos(mx) cos(nx) = 1 2\[cos((m −n)x) + cos((m + n)x)\] sin(mx) cos(nx) = 1 2\[sin((m + n)x) + sin((m −n)x)\] 2. **Potenze di seni e coseni:**

- Per � sinn(x)dx e � cosn(x)dx con n dispari, isola un fattore e usa sostituzioni
- Per � sinn(x)dx e � cosn(x)dx con n pari, usa le formule di bisezione:

sin2(x) = 1 −cos(2x) 2 cos2(x) = 1 + cos(2x) 2

3. **Funzioni razionali in** sin(x) **e** cos(x)**:** Usa la sostituzione t = tg(x/2) 2t cos(x) = 1 −t2

![Formula, read automatically: dx = 2dt](images/109499e4fc28.webp)

sin(x) = 1 + t2 1 + t2 1 + t2

**Esempio:** � sin2(x)dx � sin2(x)dx = �1 −cos(2x) dx = 1 � dx −1 � cos(2x)dx 2 2 2 = x 2 · sin(2x) 2 −sin(2x) 2 −1 2 + C = x 4 + C

### 5.3 Integrali impropri

**Integrali impropri**

1. **Integrale improprio di prima specie** (intervallo illimitato):

![Formula, read automatically: �+∞](images/afc53d6c7cfd.webp)

![Formula, read automatically: b→+∞ a �b �b](images/549c7c26e06d.webp)

f(x)dx = lim f(x)dx a

![Formula, read automatically: a→−∞ a �b �+∞](images/0d62016b9509.webp)

f(x)dx = lim f(x)dx −∞

![Formula, read automatically: −∞ f(x)dx = f(x)dx + f(x)dx �c −∞ �+∞ c](images/43b0cc35b982.webp)

2. **Integrale improprio di seconda specie** (funzione non limitata): Se f ha una singolarità in c ∈\[a, b\]:

�b

![Formula, read automatically: ε→0+ a �c−ε ε→0+ c+ε �b](images/dcd6e5d165f3.webp)

f(x)dx = lim f(x)dx + lim f(x)dx a

**Criterio del confronto:** Se 0 ≤f(x) ≤g(x) per x ≥a:

- Se �+∞ a g(x)dx converge, allora �+∞ a f(x)dx converge
- Se �+∞ a f(x)dx diverge, allora �+∞ a g(x)dx diverge

**Integrali di riferimento:**

![Formula, read automatically: �+∞ dx](images/9c0ea516542b.webp)

1 xp converge sse p \> 1

![Formula, read automatically: �1 dx](images/9fa151642c84.webp)

0 xp converge sse p \< 1

**Esempio: Integrale improprio**

Studiare la convergenza di �+∞ dx 1 x ln2(x)

![Formula, read automatically: �+∞ dx](images/adc8323268a8.webp)

![Formula, read automatically: �b dx](images/415b4a6a6a38.webp)

1 x ln2(x) = lim b→+∞ 1 x ln2(x)

Poniamo t = ln(x) ⇒dt = dx x ⇒dx = x dt. Quando x = 1, t = 0; quando x = b, t = ln(b).

1 x ln2(x) = 0 x ln2(x) = 0 t2 = −1 �ln(b) = − 1 � 0

![Formula, read automatically: �b dx �ln(b) x dt �ln(b) dt �](images/c0a619ccdcbc.webp)

t 0 ln(b) − −1 �

Il termine −1 0 indica che l’integrale diverge in 0, quindi l’integrale improprio è divergente.

## 6 Serie

### 6.1 Criteri di convergenza

**Criteri per serie a termini positivi**

| Criterio | Condizione di convergenza |
| --- | --- |
| Necessario Serie geometrica Serie armonica Rapporto | l Pim n→∞a = 0 (ma non sufficiente) n P∞ qn converge sse \|q\| \< 1 (a 1−1 q) n=0 ∞ 1 converge sse p \> 1 n=1 np lim an+1 = ρ \< 1 n→∞ an |
| Radice Confronto Confronto asintotico Criterio integrale | √ lim na = ρ P\< 1 n→∞ n P Se 0 ≤a ≤b e b converge, allora a converge n n n n Se a ∼cb (stesso comporta Pm ento asintotico), a ∞llora le serie hanno lo stesso carattere n n R Se f(n) = a è decrescente, a converge sse f(x)dx converge n n 1 |

**Criteri per serie a termini di segno variabile**

**Criterio**

**Condizione**

Convergenza assoluta Se �\|an\| converge, allora �an converge

Leibniz (serie alternata) Se an \> 0, an ↘0, allora �(−1)nan converge

**Esempio: Studio di convergenza**

Studiare la convergenza di �∞ n2 n=1 3n

Applichiamo il criterio del rapporto:

(n+1)2 (n + 1)2 an+1 3n+1 = lim lim = lim

![Formula, read automatically: n→∞ an n→∞ n2 n→∞ 3 · n2](images/34e05aa9d12f.webp)

3n (n + 1)2 n2 + 2n + 1 �1 = lim 3 + 2 1 � = 1 = lim

![Formula, read automatically: n→∞ 3n2 n→∞ 3n2 n→∞ 3n + 3n2 3 \< 1](images/76827bb12aac.webp)

= lim

Poiché il limite del rapporto è 1 3 \< 1, la serie converge.

## 7 Equazioni Differenziali

### 7.1 Equazioni differenziali del primo ordine

**Equazioni a variabili separabili**

Equazione nella forma: y′ = g(x) · h(y)

Procedura:

1. Riscrivere come dy

![Formula, read automatically: dx = g(x) · h(y)](images/ba7644f04915.webp)

2. Riorganizzare come dy

![Formula, read automatically: h(y) = g(x) dx](images/d73f9a2f6d5e.webp)

3. Integrare entrambi i lati: � dy

![Formula, read automatically: h(y) = � g(x) dx + C](images/36d3a91d01ed.webp)

**Esempio:** y′ = xy2

![Formula, read automatically: dy dx = xy2 dy y2 = x dx �dy � y2 = x dx + C](images/1e40c28d5145.webp)

−1 2 + C y = x2 1 −2 y = − x2 = 2 + C x2 + 2C

**Equazioni lineari del primo ordine**

Equazione nella forma: y′ + P(x)y = Q(x)

Procedura (metodo del fattore integrante):

1. Calcola il fattore integrante µ(x) = e� P (x) dx

2. Moltiplica l’equazione per µ(x): µ(x)y′ + µ(x)P(x)y = µ(x)Q(x) 3. Riscrivi il lato sinistro come derivata: d dx\[µ(x)y\] = µ(x)Q(x) 4. Integra entrambi i lati: µ(x)y = � µ(x)Q(x) dx + C

5. Risolvi per y: y = 1 ��

![Formula, read automatically: µ(x) µ(x)Q(x) dx + C�](images/c274410a9c9c.webp)

**Esempio:** y′ + 2y = ex

P(x) = 2, Q(x) = ex

![Formula, read automatically: µ(x) = e� 2 dx = e2x e2xy′ + 2e2xy = e2x · ex = e3x d dx\[e2xy\] = e3x e2xy = � e3x dx + C = e3x](images/9422c38d014b.webp)

3 + C

![Formula, read automatically: 1 �e3x � e2x 3 + C = ex 3 + Ce−2x](images/cc2e45923c4d.webp)

y =

### 7.2 Equazioni differenziali del secondo ordine

**Equazioni lineari del secondo ordine a coefficienti costanti**

Equazione nella forma: ay′′ + by′ + cy = 0 (omogenea)

Procedura:

1. Trova le radici del polinomio caratteristico ar2 + br + c = 0

2. A seconda delle radici r1 e r2:

- Se r1̸ = r2 entrambe reali: y = C1er1x + C2er2x
- Se r1 = r2 (radice doppia): y = (C1 + C2x)er1x
- Se r1,2 = α ± iβ (complesse coniugate): y = eαx(C1 cos(βx) + C2 sin(βx))

**Esempio:** y′′ −4y′ + 4y = 0 r2 −4r + 4 = 0 (r −2)2 = 0 r1 = r2 = 2

Radice doppia r = 2, quindi la soluzione generale è:

y = (C1 + C2x)e2x

**Equazioni lineari non omogenee**

Equazione nella forma: ay′′ + by′ + cy = f(x)

Procedura:

1. Trova la soluzione generale yc dell’equazione omogenea ay′′ + by′ + cy = 0

2. Trova una soluzione particolare yp dell’equazione completa:

- Se f(x) = Pn(x) (polinomio): prova yp = Qn(x)
- Se f(x) = eαx: prova yp = Aeαx
- Se f(x) = sin(βx) o cos(βx): prova yp = A sin(βx) + B cos(βx)
- Se f(x) è una combinazione: somma le soluzioni particolari

3. La soluzione generale è y = yc + yp

**Esempio:** y′′ −4y′ + 4y = 2e2x

Abbiamo già trovato yc = (C1 + C2x)e2x. Poiché f(x) = 2e2x contiene e2x che è soluzione dell’omogenea, proviamo yp = Ax2e2x.

![Formula, read automatically: yp = Ax2e2x](images/be71d47f1a14.webp)

y′p = 2Axe2x + 2Ax2e2x = 2Ae2x(x + x2)

![Formula, read automatically: y′′](images/a68c623d975a.webp)

p = 2Ae2x(1 + 2x) + 2Ae2x(2x + 2x2) = 2Ae2x(1 + 4x + 2x2)

Sostituendo nell’equazione:

![Formula, read automatically: y′′](images/a6a00efb909c.webp)

p −4y′p + 4yp = 2Ae2x(1 + 4x + 2x2) −4 · 2Ae2x(x + x2) + 4 · Ax2e2x

![Formula, read automatically: = 2Ae2x + 8Axe2x + 4Ax2e2x −8Axe2x −8Ax2e2x + 4Ax2e2x](images/3a984c0463d2.webp)

= 2Ae2x

Quindi 2Ae2x = 2e2x ⇒A = 1. La soluzione particolare è yp = x2e2x e la soluzione generale è:

y = yc + yp = (C1 + C2x)e2x + x2e2x = (C1 + C2x + x2)e2x

## 8 Consigli pratici e strategie di approccio

**Strategie generali**

1. **Analisi preliminare**: Identifica il tipo di problema (calcolo limite, studio di funzione, integrazione, ecc.) 2. **Riconoscimento di pattern**: Cerca se il problema può essere ricondotto a casi noti

3. **Scomposizione**: Dividi problemi complessi in parti più semplici

4. **Manipolazione algebrica**: Semplifica le espressioni prima di applicare tecniche specifiche 5. **Verifica**: Controlla la soluzione, anche con metodi alternativi quando possibile

**Errori comuni da evitare**

- **Errori di segno**: Controlla attentamente i segni nelle manipolazioni algebriche
- **Errori di derivazione/integrazione**: Verifica le formule delle derivate e degli integrali
- **Omissione della costante di integrazione**: Ricorda sempre +C negli integrali indefiniti
- **Definizione incorretta del dominio**: Verifica sempre il dominio delle funzioni
- **Divisione per zero**: Attenzione a espressioni che possono annullarsi al denominatore
- **Semplificazione errata**: Non semplificare prima di sostituire i valori nelle forme indeterminate

**Procedura per lo studio di funzione**

1. **Dominio**: Determina l’insieme dei valori di x per cui la funzione è definita

2. **Simmetrie**: Verifica se la funzione è pari, dispari o periodica

3. **Intersezioni con gli assi**: Calcola f(0) e risolvi f(x) = 0

4. **Segno**: Determina dove f(x) \> 0 e dove f(x) \< 0

5. **Limiti agli estremi del dominio**: Calcola il comportamento asintotico

6. **Asintoti**: Verifica l’esistenza di asintoti verticali, orizzontali e obliqui

7. **Derivata prima**: Calcola f ′(x), determina punti stazionari e intervalli di crescenza/decrescenza 8. **Derivata seconda**: Calcola f ′′(x), determina punti di flesso e intervalli di concavità

9. **Grafico**: Combina tutte le informazioni per tracciare il grafico

**Procedura per problemi di ottimizzazione**

1. **Comprensione del problema**: Identifica la quantità da ottimizzare

2. **Modellizzazione**: Esprimi la quantità da ottimizzare in funzione di una sola variabile 3. **Dominio**: Determina il dominio della funzione nel contesto del problema

4. **Calcolo dei punti critici**: Trova i punti dove la derivata si annulla

5. **Analisi dei punti critici**: Usa la derivata seconda o il test della derivata prima per verificare se si tratta di massimi o minimi

6. **Verifica agli estremi**: Controlla il valore della funzione agli estremi del dominio

7. **Conclusione**: Identifica l’ottimo globale e interpreta il risultato nel contesto del problema
