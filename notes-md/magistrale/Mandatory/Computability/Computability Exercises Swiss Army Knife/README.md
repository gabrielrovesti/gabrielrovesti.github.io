---
title: "Computability Exercises Swiss Army Knife"
lang: en
pages: 16
---

# Computability Exercises Swiss Army Knife

## Definitions

### Reduction

![Image on page 2, not described yet](images/53c93158b22b.webp)

### Recursive Set

![Image on page 2, not described yet](images/66527268b906.webp)

### Recursively Enumerable Set

![Image on page 2, not described yet](images/ea95102d5849.webp)

Specifically:

- A set is r.e. if I can check a property on a finite number of points
- A set is not r.e. if I have to check the property on an infinite number of points

### Decidable Predicate

![Image on page 2, not described yet](images/45338011466f.webp)

### Semi-decidable predicate

![Image on page 2, not described yet](images/ccee643da7eb.webp)

### Structure Theorem

Let P(x⃗) ⊆ℕk a predicate. Then P(x⃗) is semidecidable iff there is a dedicable predicate Q(t, x⃗) ⊆

![Formula, read automatically: ℕk+1 s.t. P(x⃗) = ∃t. Q(t, x⃗)](images/1e008c19955a.webp)

![Image on page 3, not described yet](images/e7c36ca677e7.webp)

Note: in the “notes.pdf” the predicate is written as “decidable”, but prof. says it’s semidecidable like written here. Keep this in mind.

This reasoning is useful inside theoretical exercises about decidability/semidecidability because it’s literally the same reasoning, reported here for the sake of completeness.

![Image on page 3, not described yet](images/abf612e2672a.webp)

The converse does not hold, for example P(x⃗, y) ≡(x∈Wx) ∃x. P(x, y⃗)

Alternatively:

![Formula, read automatically: - P(x, y) ≡(y= 1) ∧(x∉Wx) Q(y) ≡∃x. P(x, y) ≡(y= 1)](images/e30a4ecf2473.webp)

- Suppose P(x, y) holds if ϕx(x) ↑, P(x, y) non-semi-decidable, otherwise K would be r.e.. We know there are programs inside K, e.g. the ones calculating the always undefined function, but then ∃x. P(x⃗, y) always holds and so it would always be inevitably undecidable

### Projection Theorem

![Image on page 4, not described yet](images/8eaec71f0daa.webp)

This reasoning is useful inside theoretical exercises about decidability/semidecidability because it’s literally the same reasoning, reported here for the sake of completeness.

*Proof*

Let P(x, y⃗) ⊆ℕk+1 semi-decidable. Hence, by the structure theorem, there is Q(t, x, y⃗) ⊆ℕk+2

![Formula, read automatically: decidable s.t. P(x, y⃗) ≡∃t. Q(t, x, y⃗).](images/4a7093019102.webp)

![Formula, read automatically: Now R(y⃗) ≡∃x. P(x, y⃗) ≡∃x. ∃t. Q(t, x, y⃗) ≡∃w. Q((w)1, (w)2, y⃗) is decidable.](images/b073fe847d73.webp)

Hence, R is the existential quantification of a decidable predicate and by the structure theorem is semi-decidable.

### Primitive Recursive Functions

![Image on page 4, not described yet](images/4acb70a8e193.webp)

### Smn-Theorem

Given m, n≥1 there is a total computable function sm,n:ℕm+1 →ℕ s.t. ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗](images/7a3237298bb8.webp)

### Saturated set

![Image on page 4, not described yet](images/a9523ef43a2a.webp)

### Rice’s Theorem

![Image on page 5, not described yet](images/417ff1141fb2.webp)

### Rice-Shapiro’s Theorem

Let A⊆C (where A is a property of functions) be a set of computable functions and let A= {x\| φx∈ A} Then if A is r.e. then

![Formula, read automatically: ∀f (f∈A⇔∃θ⊆f, θ finite s.t. θ∈A)](images/0e8282ce6f4b.webp)

Generally, it can be used in two ways:

![Formula, read automatically: - ∃f∈C. f∉A∧∃θ⊆f finite, θ∈A⇒A not r. e. - ∃f∈C. f∈A∧∀θ⊆f finite, θ∉A⇒A not r. e.](images/e26d70fd3e2f.webp)

### Second Recursion Theorem

![Image on page 5, not described yet](images/93963a14373b.webp)

## Exercises

### URM-Machines

This kind of exercises was mainly present only inside partial exams.

- The exercise gives us a variant of the normal URM model which these basic instructions:
- *zero* Z(n), which sets the content of register Rn to zero: rn←0
- *successor* S(n), which increments by 1 the content of register Rn: rn←rn+ 1
- *transfer* T(m, n), which transfers the content of register Rm into Rn, which Rm staying untouched: rn←rm
- *conditional jump*: J(m, n, t), which compares the content of register Rm and Rn, so:
- if rm= rn then jumps to It (jumps to t-th instruction)
- otherwise, it will continue with the next instruction
- We have to prove the inclusion of the computable sets in both ways
- From modified URM to normal URM
- From normal URM to modified URM
- Define C for URM-machine and C′ (for example) the set of the model you have to show - First step is showing C′ ⊆C
- Not necessarily the new machine is more powerful, infact it may be even less powerful
- Informally, we simply can code the “new” instruction/s in normal URM machine using a routine of some existing instructions (jump/transfer/successor/jump)
- This is typically done considering say i the index of an unused register by the program and a subroutine
- Formally, we prove C′ ⊆C showing that, for each number of arguments k and for each program P using both sets of instructions we can obtain a URM program P′ which

![Formula, read automatically: ′(k) = fP(k)](images/23b45ad640a9.webp)

computes the same function i.e. such that fP′

- The proof goes on by induction on the number of instructions ℎ
- (ℎ= 0), usually trivial, it’s already a URM program
- (ℎ→ℎ+ 1), basically I will describe the logic
- Describe as j for instance the index of instruction you want to replace and l(P) the length of computed program
- We can build a program P′′ using a register not referenced in P, for instance q= max{ρ(P), k} + 1 (ρ is the largest unused register)
- Show that for the whole length of program, the jump to the subroutine can successfully replace the instruction wanted (k) = fP(k)and it contains ℎ instructions. By inductive
- The program P′′ is s.t. fP′′ (k) = fP(k), which is the desired hypothesis, there exists a URM program P′ s.t. fP′ program
- Second step is showing C⊆C′
- The usual question is if inclusion holds both ways or if it is strict
- If this second part does not hold, then it is not strict
- Usually, this is similar to the one before, but this time around, instructions of normal URM have to be encoded using only the new machine
- This one follows, if formally, exactly the same steps as before

### Smn-theorem

- Give a function of two arguments g(x, y)
- Define a case for set definition
- Define a case for otherwise
- In this case, with smn-theorem exercises, it helps creating a function s.t.
- the domain is where the values exist
- so, the positive case condition is the domain or less than the domain and has to include that case inside condition
- the codomain is the output we want to reach
- after having written the cases, we see if the output/the computable function respects said condition
- It is computable, since it is defined by cases
- By the smn-theorem, there is s: ℕ→ℕ s. t. ∀x, y∈ℕ
- Write φs(x)(y) = g(x, y) and rewrite the function defined initially again
- As observed above
- Ws(x) = domain given by definition

![Formula, read automatically: ▪ Wx= {y \| g(x, y) ↓}](images/9d6172a55890.webp)

- Es(x) = codomain given by definition

![Formula, read automatically: ▪ Ex= {g(x, y) \| condition of defined case)](images/428cd7951768.webp)

In case you have Ek(n) and Wk(n) inside the function definition (just notation here, folks, the concept holds the same way, you simply have n in place of x):

- simply use a function f(n, x)
- by the smn theorem, there is a total computable function k: ℕ→ℕ s. t. φk(n)(x) =

![Formula, read automatically: f(n, x) ∀n, x∈ℕ](images/7b5d0df62e68.webp)

- As observed above
- Wk(x) = domain given by definition
- Ek(x) = codomain given by definition

### Primitive recursive functions

- Write the ℙℝ class definition present above
- Carefully read the problem definition and write it using a combination of known functions

Consider, just for reference, these basic functions are primitive recursive functions:

- *sum* x+ y

![Image on page 9, not described yet](images/bec9f5a6a49c.webp)

- *product* x∗y

![Image on page 9, not described yet](images/eedecbeb718e.webp)

- *exponential* xy

![Image on page 9, not described yet](images/6c6f9ddbebde.webp)

- *predecessor* y−1

![Image on page 9, not described yet](images/f0f399e07db3.webp)

![Image on page 9, not described yet](images/99e2a47f21c3.webp)

- *difference*

![Image on page 9, not described yet](images/fa5ce795a711.webp)

![Image on page 9, not described yet](images/a98f8f9131b7.webp)

- *sign*

![Image on page 9, not described yet](images/1d516d53776b.webp)

- *negative sign* (or *complement sign*)

![Image on page 10, not described yet](images/6aa11b28a889.webp)

![Image on page 10, not described yet](images/53f5ed066807.webp)

- *minimum*

![Image on page 10, not described yet](images/a0ebd7631bb7.webp)

- *maximum*

![Image on page 10, not described yet](images/1fa18ea442c0.webp)

- *remainder*

![Image on page 10, not described yet](images/4a0dd0d1bdf3.webp)

![Image on page 10, not described yet](images/b97ae5fa056e.webp)

![Image on page 10, not described yet](images/eb80b86b3797.webp)

- *quotient*,

![Image on page 10, not described yet](images/1b12cba09a84.webp)

![Image on page 10, not described yet](images/d5d4dc3f1fdf.webp)

For completeness sake, always assume the sum and product are bounded, so they are primitive recursive (bounded sum and product)

- You define the function of the problem as a combination of base case and recursive case of the base functions and also some like the ones presented here

### Functions and computability

- In this case, consider the function are total
- So, they have to define and handle all cases by definition (by construction you write)

We have different choices to follow:

- diagonalization (subsection ahead)
- use a known non computable function, like χK
- conditions are dependent on exercise, here reported just as an example

![Formula, read automatically: f(x) = { 0, if x≤1 χK(x), otℎerwise](images/cc1fa0bf25ff.webp)

- the general structure would be using χK somewhere, it can be both on positive/otherwise case
- sometimes, it happens that we use functions and subfunctions

![Formula, read automatically: θ(x) = {f(x), general condition (e. g. if x\< x0) ↑, otℎerwise](images/23b9b7ec351f.webp)

![Formula, read automatically: f(x) = { θ(x), general condition (e. g. if x\< x0) value (e. g. 0, k), otℎerwise](images/e4d225d19472.webp)

- since the subfunction is finite, the function is too, and one can write it as a computable function

#### Diagonalization

- In this case, there are notable total non-computable functions; the function is built to differ from its own values by recursion
- We then say f(x) ≠φx(x) since this holds by construction (just use the problem conditions replacing f(x) with φx(x))

Consider (conditions are dependent on exercise, here reported just as an example):

![Formula, read automatically: g(x) = {φx(x) + 1, x∈Wx 0, otℎerwise](images/de398d12238f.webp)

More generally, it might be something like:

![Formula, read automatically: f(x) = {sometℎing involving φx(x), x∈Wx 0, otℎerwise (so, x∉Wx)](images/eb2b77a05098.webp)

The good proof (extended by this) would be:

- f is total by construction
- f is not computable since ∀x∈N, f(x) ≠φx(x)
- infact, if φx(x) ↓ then f(x) ≠sometℎing involving φx(x) ≠φx(x)

![Formula, read automatically: • if φx(x) ↑ then f(x) = 0 ≠φx(x)](images/ae26fea10fbf.webp)

- the specified exercise property holds
- Consider the following notable examples from the course:

![Image on page 12, not described yet](images/b428b874c74d.webp)

![Image on page 12, not described yet](images/541dc6ccdcf6.webp)

![Image on page 12, not described yet](images/87d37ebdace2.webp)

- Other cases, more similar to what we saw in the course, involve multiple cases, usually three, with small variations of the condition but with the same concept

![Formula, read automatically: x 2 , x even](images/897d68e90c7c.webp)

![Formula, read automatically: f(x) = φx−1(x) + 1, if x odd and x∈Wx−1](images/90f37c286d51.webp)

![Formula, read automatically: 0, otℎerwise](images/8f2e54a76020.webp)

The same observations about using φx hold.

### Recursiveness of sets

It’s better to start seeing if a set is not r.e. then it will be also not recursive. In words, one could show:

- r.e. you can write a semicharacteristic function
- not r.e. you use a reduction from the complement of halting set/you use Rice-Shapiro - recursive (usually it never happens in this exercises) you can write a characteristic function - not recursive you use a reduction from the halting set/you use Rice’s Theorem formally

#### Rice-Shapiro

I suggest understanding exactly what this theorem is saying.

Practically:

#### -  find a function which is in the set/a subfunction not in the set

#### •  alternatively

#### -  find a function which is not in the set/a subfunction which is in the set

Then:

- if something is in the normal set, normally it is not in the complement

#### •  write the complement set so you exactly see what you are looking for

Use same reasoning for complement:

#### -  find a function which is in the set/a subfunction not in the set

#### •  alternatively

#### -  find a function which is not in the set/a subfunction which is in the set

More specifically:

- We use this one if A is saturated
- This usually happens when the exercises gives Wx, Ex or both of them
- A set is saturated if there is a non-trivial property (finitely characterizable)

![Formula, read automatically: • A= {x ∈ℕ \| φx∈A} and A= {f \| … }](images/48fdea2a8f9d.webp)

- You replace Wx with dom(f) and Ex with cod(f) (also φx(x) with f(x))
- This way, we show A and A are not r.e.
- This may not always be the case; sometimes a set is saturated, but the set is r.e. (it means you can write a semicharacteristic function χA)
- In this case, if A is r.e. A is not r.e (hence not recursive)
- Conversely, if A is r.e., A not r.e. (hence not recursive)
- Applying the definition it means either:
- we have a function which is in the set but a finite subfunction not in the set
- we have a function which is not in the set but a finite subfunction which is in the set - Usually, we use id and ∅
- identity = defined for all natural numbers
- if you use this one, possibly you have a function inside/not inside the set
- always undefined function = undefined for all natural numbers
- this one is often used as a subfunction to prove is inside the complement
- many other times, it can simply be a function inside the normal set - Sometimes, one can use the constant 1 function (or constant 0)
- It usually works showing you have (as above, but replace f with a logically correlated function to the exercise definition of specified set)
- f∉A, but θ∈A
- f∈A, but θ ∉A
- This usually holds for both sets
- If both sets are not r.e. they are not recursive either

There are the following implications:

- if A is r.e. but not recursive, also A is not r.e. (also not recursive, otherwise they would be both recursive)
- if A is recursive, then χA is computable. We have A is r.e. and:
- if K≤mA, then A is not recursive
- if χA is computable then A is recursive
- If A r.e., then A is not – if A is r.e., it means scA exists, but is not recursive
- If A r.e. then A is not – if A is r.e., it means scA exists, but is not recursive

Side note (important):

- One can show a set is not recursive by using Rice’s theorem
- This occurs when the set is saturated and maybe is r.e. but we ask if it is recursive
- Then, you use e0 ∈id/1 and ei∈∅ to prove e0 ∈A, e1 ∉A hence A≠∅, ℕ

![Formula, read automatically: ▪ for example e0 s. t. φe0 = id/1 or e1s. t. φe1 = ∅](images/ad9437ae6179.webp)

Usually, if the set is not r.e. it is also not recursive.

#### Reduction

To note:

- K≤mA: to prove a set is not recursive
- K≤mA: to prove a set is not r.e.
- We use this one if A is not recursive (K≤mA)
- usually something like g(x, y) = {y (or value), x∈K

![Formula, read automatically: ↑, otℎerwise](images/204dd008ebc7.webp)

- a variant with the same meaning is g(x, y) = {1 (or value), x∈Wx

![Formula, read automatically: ↑, otℎerwise](images/cbdfd42c0fcd.webp)

- sometimes, consider there is also: g(x, y) = {φx(x), x∈Wx

![Formula, read automatically: ↑, otℎerwise](images/48956499794e.webp)

- this one occurs in case of both domain and codomain over index x
- it is computable and thus, by the smn theorem, we deduce that there is a total computable function s: ℕ→ℕ such that, for each x, y∈ℕ, g(x, y) = φs(x)(y) - It can be shown to be the correct reduction function

![Formula, read automatically: • if x∈K, φs(x)(y) = g(x, y) = y (or value) ∀y∈ℕ. Therefore s(x) ∈Ws(x) = ℕ and φs(x)(s(x)) = s(x). Therefore, s(x) ∈A](images/cbbb824f7137.webp)

- the function here is the value; if we had y2 it would have been (s(x))2

![Formula, read automatically: • if x∉K, φs(x)(y) = g(x, y) ↑∀ y∈N. Therefore s(x) ∉Ws(x) = ∅ and so s(x) ∉A](images/840df8410f21.webp)

- Note: if K\<mA, then A usually is r.e.
- We can also use the complement of the same set (K≤mA)
- usually something like g(x, y) = {y (or value, usually 0), ¬H(x, x, y)

![Formula, read automatically: ↑, otℎerwise](images/6775848b3f21.webp)

- this starts from a computable function, like g(x, y) = {1 (or value), x∈K

![Formula, read automatically: ↑, otℎerwise](images/d28f7f14fdad.webp)

- it is computable since we have g(x, y) = value∗scK(x) and thus, by the smn theorem, we deduce that there is a total computable function s: ℕ→ℕ such that, for

![Formula, read automatically: each x, y∈ℕ, g(x, y) = φs(x)(y)](images/40367c3a27a5.webp)

- It can be shown to be the correct reduction function
- if x∈K, φs(x)(y) = g(x, y) = y (or value) ∀y∈ℕ. Also, we can say H(x, x, y) is false ∀y∈ℕ. Therefore s(x) ∈Ws(x) = ℕ and φs(x)(s(x)) = s(x). Therefore, s(x) ∈A
- if x∉K, φs(x)(y) = g(x, y) ↑∀ y∈N. Also, we can say H(x, x, y) is true ∀y∈ℕ

![Formula, read automatically: Therefore s(x) ∉Ws(x) = ∅ and so s(x) ∉A](images/95c0e61e75f1.webp)

- If this reduction from complement holds, A is not r.e.
- It can also happen K ≤mA and so A is not r.e.
- If both are valid (so K≤mA and K ≤mA), both sets (A, A) are not r.e.

### Second Recursion Theorem

#### Show there exist an index s.t. function is total/computable

- Give the theorem definition
- Give a function of two arguments g(x, y) for instance defined by cases
- case for the normal condition
- case for otherwise
- Since it is defined by cases, it's computable (since it is total, holds)
- By the smn-theorem, there exists a total computable function s: N→N s. t. φs(x)(y) = g(x, y) - By the Second Recursion Theorem, there exists e∈ℕ such that φe= φs(e)
- You use the function previously defined and replace g(x, y) with φe(y) = φs(e)(y) = g(e, y)
- inside the function, replace x with e
- You conclude since you fixed the point in which all the conditions you posed hold (simply use second recursion theorem definition)

#### Show there exist an index s.t. function is not computable

- Give the theorem definition
- Note the function is computable but it is usually total, so you have say φx≠φℎ(x) - By the Second Recursion Theorem, there exists e∈ℕ such that φe≠φs(e)
- So, the original function cannot be computable

#### Show that a set A is not saturated

- Give the theorem definition
- Give a function of two arguments g(x, y) for instance defined by cases
- case for the normal condition
- case for otherwise
- Since it is defined by cases, it's computable
- By the smn-theorem, there exists a total computable function s: N→N s. t. φs(x)(y) = g(x, y) - By the Second Recursion Theorem, there exists e such that φe= φs(e)
- You use the function previously defined and replace g(x, y) with φe(y) = φs(e)(y) = g(e, y)
- inside the function, replace x with e
- Now, just take e′ ≠e such that φe′ = φe (which exists since there are infinitely many indices for the same computable function)
- So, we have e in A and e′ ∉A So, A is not saturated
