---
title: "Software Verification"
lang: en
pages: 98
---

# Software Verification

## Software Verification

Gabriel Rovesti April 20, 2025 **Abstract**

This comprehensive guide covers the fundamentals of software verification, structured around four main pillars: program semantics, abstract interpretation, dataflow analysis, and verification tools. The material progresses from theoretical foundations of program behavior modeling through practical applications in static analysis and verification. Formal definitions and theorems are complemented with examples and exercises to facilitate deeper understanding of these essential topics in computer science.

## Chapter 1

## Program Semantics

### 1.1 Introduction to Software Verification

Software verification encompasses formal techniques for proving or disproving the correctness of software systems with respect to specified properties. Unlike testing, which can only demonstrate the presence of bugs but not their absence, formal verification aims to mathematically prove that a system satisfies its requirements under all possible scenarios.

The field combines theoretical computer science with practical engineering concerns, addressing questions such as:

- Does the program terminate for all valid inputs?
- Does the program correctly implement its specification?
- Are there any inputs that could cause unexpected behavior?
- Can we guarantee the absence of certain classes of errors?

This course focuses on four interconnected areas:

1. **Program Semantics**: Mathematical models that precisely define the meaning and behavior of programs.

2. **Abstract Interpretation**: A framework for approximating program semantics to make analysis computationally feasible.

3. **Dataflow Analysis**: Techniques to determine information about program states at different program points.

4. **Verification Tools**: Practical implementations of these theories to verify real-world software.

### 1.2 Program Semantics

Program semantics provides formal, mathematical models of the meaning of programs. These models allow us to reason rigorously about program behavior, establish equivalence between programs, and verify correctness properties.

#### 1.2.1 Approaches to Semantics

There are three main approaches to defining program semantics:

- **Operational Semantics**: Describes program execution as step-bystep state transitions.
- **Denotational Semantics**: Maps programs directly to mathematical functions representing their input-output behavior.
- **Axiomatic Semantics**: Focuses on logical assertions about program states before and after execution.

The choice of semantic approach depends on the properties we wish to analyze and the level of abstraction appropriate for our goals.

#### 1.2.2 Syntax of the While Language

Throughout this course, we’ll use a simple imperative language called While as our primary example. The While language has the following syntax:

S ::= x := a \| skip \| S1; S2 \| if b then S1 else S2 \| while b do S

Where:

- a represents arithmetic expressions
- b represents boolean expressions
- x represents variables

**Syntactic Categories**

The complete syntactic categories for While are:

- Numerals: n ∈Num
- Variables: x ∈Var
- Arithmetic expressions: a ∈Aexp

![Formula, read automatically: a ::= n \| x \| a1 + a2 \| a1 ∗a2 \| a1 −a2](images/974ff6fd496b.webp)

- Boolean expressions: b ∈Bexp b ::= true \| false \| a1 = a2 \| a1 ≤a2 \| ¬b \| b1 ∧b2
- Statements: S ∈Stm

S ::= x := a \| skip \| S1; S2 \| if b then S1 else S2 \| while b do S

#### 1.2.3 Semantic Categories

To define the meaning of programs, we need to establish mathematical structures that represent the computational concepts:

- Natural numbers: N = {0, 1, 2, . . .}

```
• Truth values: T = {tt, ff}
```

- States: State = Var →N

A state s ∈State is a function that maps variables to their values. We use the notation:

- s x to look up the value of variable x in state s
- s\[y �→v\] to denote state update, creating a new state that is like s except that variable y is mapped to value v

Formally, state update is defined as:

![Formula, read automatically: (s\[y �→v\]) x = �v if x = y s x if x̸ = y](images/d77403006ae7.webp)

#### 1.2.4 Operational Semantics

Operational semantics focuses on modeling how programs execute step by step. There are two main approaches:

- Natural semantics (big-step semantics): Describes how the overall result of computation is obtained
- Structural operational semantics (small-step semantics): Describes individual steps of computation

**Natural Semantics**

Natural semantics describes the overall input-output relation of program execution. It is defined by a transition system (, T, →) where:

- = {(S, s) \| S ∈While, s ∈State} ∪State
- T = State
- →⊆{(S, s) \| S ∈While, s ∈State} × State

A typical transition has the form (S, s) →s′ where S is the program, s is the initial state, and s′ is the final state.

The transition relation is defined inductively with the following rules:

![Formula, read automatically: (x := a, s) →s\[x �→A\[\[a\]\]s\]](images/e2483e86ff29.webp)

(skip, s) →s

![Formula, read automatically: (S1, s) →s′ (S2, s′) →s′′ (S1; S2, s) →s′′](images/b8de0f7ceb73.webp)

(S1, s) →s′ B\[\[b\]\]s = tt (if b then S1 else S2, s) →s′ (S2, s) →s′ B\[\[b\]\]s = ff (if b then S1 else S2, s) →s′

![Formula, read automatically: (S, s) →s′ (while b do S, s′) →s′′ B\[\[b\]\]s = tt](images/c791faebe722.webp)

(while b do S, s) →s′′

B\[\[b\]\]s = ff (while b do S, s) →s

**Structural Operational Semantics (SOS)**

SOS describes how individual steps of computation take place. It is defined by a transition system (, T, ⇒) where:

- = {(S, s) \| S ∈While, s ∈State} ∪State
- T = State
- ⇒⊆{(S, s) \| S ∈While, s ∈State}×

The transition relation is defined with the following rules:

![Formula, read automatically: (x := a, s) ⇒s\[x �→A\[\[a\]\]s\]](images/98d057a50012.webp)

(skip, s) ⇒s

![Formula, read automatically: (S1, s) ⇒(S′1, s′) (S1; S2, s) ⇒(S′1; S2, s′)](images/8a8507ef271d.webp)

![Formula, read automatically: (S1, s) ⇒s′ (S1; S2, s) ⇒(S2, s′)](images/d01f60693dde.webp)

B\[\[b\]\]s = tt (if b then S1 else S2, s) ⇒(S1, s)

B\[\[b\]\]s = ff (if b then S1 else S2, s) ⇒(S2, s) (while b do S, s) ⇒(if b then (S; while b do S) else skip, s)

**Termination and Looping Programs**

With operational semantics, we can formally define what it means for a program to terminate or loop:

- In natural semantics, a program S terminates on state s if there exists a derivation tree for (S, s) →s′ for some s′. Otherwise, it loops or is stuck.
- In SOS, a program S terminates on state s if there exists a finite derivation sequence starting with (S, s) and ending in a state. It loops if there exists an infinite derivation sequence.

#### 1.2.5 Denotational Semantics

Denotational semantics defines the meaning of programs directly as mathematical functions that map input states to output states.

**Semantic Functions**

The denotational semantics of While uses the following semantic functions:

- A : Aexp →(State →N) for arithmetic expressions
- B : Bexp →(State →T) for boolean expressions
- S : Stm →(State →State) for statements

The semantic function for arithmetic expressions is defined compositionally:

A\[\[n\]\]s = N\[\[n\]\]

![Formula, read automatically: A\[\[x\]\]s = s x](images/ccb2d6e47b2d.webp)

A\[\[a1 + a2\]\]s = A\[\[a1\]\]s + A\[\[a2\]\]s

A\[\[a1 ∗a2\]\]s = A\[\[a1\]\]s ∗A\[\[a2\]\]s

A\[\[a1 −a2\]\]s = A\[\[a1\]\]s −A\[\[a2\]\]s

Similarly, for boolean expressions:

B\[\[true\]\]s = tt

B\[\[false\]\]s = ff �tt if A\[\[a1\]\]s = A\[\[a2\]\]s

B\[\[a1 = a2\]\]s = ff if A\[\[a1\]\]s̸ = A\[\[a2\]\]s �tt if A\[\[a1\]\]s ≤A\[\[a2\]\]s

B\[\[a1 ≤a2\]\]s = ff if A\[\[a1\]\]s \> A\[\[a2\]\]s �tt if B\[\[b\]\]s = ff

B\[\[¬b\]\]s = ff if B\[\[b\]\]s = tt �tt if B\[\[b1\]\]s = tt and B\[\[b2\]\]s = tt

B\[\[b1 ∧b2\]\]s = ff if B\[\[b1\]\]s = ff or B\[\[b2\]\]s = ff

**Fixed Point Semantics for Loops**

For iteration constructs like while loops, denotational semantics uses fixed point theory. For the while statement, we define:

S\[\[while b do S\]\] = fix(F)

Where F is the functional:

�s if B\[\[b\]\]s = ff

F(f)(s) = f(S\[\[S\]\]s) if B\[\[b\]\]s = tt

And fix(F) is the least fixed point of F.

#### 1.2.6 Semantic Properties and Equivalence

**Free Variables**

The free variables of an expression are the variables that occur in it. Formally, for arithmetic expressions:

FV (n) = ∅

![Formula, read automatically: FV (x) = {x}](images/6a9b4f3d28ce.webp)

FV (a1 + a2) = FV (a1) ∪FV (a2)

FV (a1 ∗a2) = FV (a1) ∪FV (a2)

FV (a1 −a2) = FV (a1) ∪FV (a2)

A key property is that the value of an expression depends only on the values of its free variables:

**Lemma 1.** Let s and s′ be two states satisfying that s x = s′ x for all x ∈FV (a). Then A\[\[a\]\]s = A\[\[a\]\]s′.

**Substitutions**

Substitution replaces occurrences of a variable with an expression. For arithmetic expressions:

![Formula, read automatically: n\[y �→a0\] = n](images/68ffa94be348.webp)

�a0 if x = y x\[y �→a0\] =

![Formula, read automatically: x if x̸ = y](images/7b935c1ea0c3.webp)

(a1 + a2)\[y �→a0\] = (a1\[y �→a0\]) + (a2\[y �→a0\]) (a1 ∗a2)\[y �→a0\] = (a1\[y �→a0\]) ∗(a2\[y �→a0\]) (a1 −a2)\[y �→a0\] = (a1\[y �→a0\]) −(a2\[y �→a0\])

An important property relates substitution to state update:

**Lemma 2.** A\[\[a\[y �→a0\]\]\]s = A\[\[a\]\](s\[y �→A\[\[a0\]\]s\]) for all states s.

**Semantic Equivalence**

Two statements S1 and S2 are semantically equivalent if they have the same input-output behavior. Formally:

- In natural semantics: S1 and S2 are equivalent if for all states s and s′, (S1, s) →s′ if and only if (S2, s) →s′.
- In SOS: S1 and S2 are equivalent if for all states s, they either both terminate with the same final state or both loop.

Examples of equivalent statements:

- S; skip and S
- while b do S and if b then (S; while b do S) else skip
- S1; (S2; S3) and (S1; S2); S3

#### 1.2.7 Extensions to the While Language

Several extensions to the While language can be considered to model additional programming features:

**Abortion**

Adding the abort statement allows modeling of program errors:

S ::= . . . \| abort

**Non-determinism**

Non-deterministic choice can be modeled with the or operator:

![Formula, read automatically: S ::= . . . \| S1 or S2](images/8435bc78bba6.webp)

With operational semantics rules:

![Formula, read automatically: (S1, s) →s′ (S1 or S2, s) →s′](images/74e075853707.webp)

![Formula, read automatically: (S2, s) →s′ (S1 or S2, s) →s′](images/8fafa430f627.webp)

![Formula, read automatically: (S1 or S2, s) ⇒(S1, s)](images/62a78b53405b.webp)

![Formula, read automatically: (S1 or S2, s) ⇒(S2, s)](images/06a32dd14882.webp)

**Parallelism**

Parallelism can be modeled with the par operator:

![Formula, read automatically: S ::= . . . \| S1 par S2](images/063401058b53.webp)

With SOS rules:

![Formula, read automatically: (S1, s) ⇒(S′1, s′)](images/bf2c11c21767.webp)

(S1 par S2, s) ⇒(S′1 par S2, s′)

![Formula, read automatically: (S1, s) ⇒s′ (S1 par S2, s) ⇒(S2, s′)](images/ddedc9afd414.webp)

![Formula, read automatically: (S2, s) ⇒(S′2, s′)](images/115ee9d7b610.webp)

(S1 par S2, s) ⇒(S1 par S′2, s′)

![Formula, read automatically: (S2, s) ⇒s′ (S1 par S2, s) ⇒(S1, s′)](images/b7686e007a5c.webp)

### 1.3 Abstract Interpretation

Abstract interpretation provides a framework for approximating program semantics to make analysis tractable. It allows us to derive sound (though potentially incomplete) information about program behavior.

#### 1.3.1 Introduction to Abstract Interpretation

Concrete program semantics is often too complex to compute exactly. Abstract interpretation approximates concrete semantics by mapping concrete values and operations to abstract domains that capture properties of interest.

The key insight is that we can work with abstract representations that preserve the properties we care about while discarding irrelevant details.

#### 1.3.2 Galois Connections

The formal foundation of abstract interpretation is the Galois connection, which relates concrete and abstract domains.

**Definition 1** (Galois Connection)**.** A Galois connection between two partially ordered sets (C, ≤C) and (A, ≤A) consists of two functions α : C →A (abstraction) and γ : A →C (concretization) such that:

![Formula, read automatically: ∀c ∈C, a ∈A : α(c) ≤A a ⇐⇒c ≤C γ(a)](images/3e65b0d2203d.webp)

In this context:

- C is the concrete domain (e.g., sets of states)
- A is the abstract domain (e.g., interval constraints on variables)
- α abstracts concrete values
- γ gives concrete meaning to abstract values

#### 1.3.3 Abstract Domains

Abstract domains represent properties of interest about program values. Common abstract domains include:

**Sign Domain**

The sign domain tracks whether values are positive, negative, or zero:

![Formula, read automatically: Sign = {+, −, 0, ⊤, ⊥}](images/0de1b03f5ad8.webp)

With ordering ⊥≤{+, −, 0} ≤⊤, and abstraction function:

- + if n \> 0
- αSign(n) = • 0 if n = 0

![Formula, read automatically: • • − if n \< 0](images/ab44b15fbb19.webp)

**Interval Domain**

The interval domain represents ranges of possible values:

![Formula, read automatically: Interval = {\[a, b\] \| a, b ∈Z ∪{−∞, +∞}, a ≤b} ∪{⊥}](images/3a193dd19d35.webp)

With abstraction function:

�⊥ if S = ∅ αInterval(S) = \[min(S), max(S)\] otherwise

**Parity Domain**

The parity domain tracks whether values are even or odd:

Parity = {even, odd, ⊤, ⊥}

With ordering ⊥≤{even, odd} ≤⊤, and abstraction function:

�even if n mod 2 = 0 αParity(n) = odd if n mod 2 = 1

#### 1.3.4 Abstract Semantics

Abstract semantics defines the meaning of program constructs in terms of abstract domains. It approximates concrete semantics while preserving soundness.

**Abstract Operations**

For the interval domain, abstract operations include:

![Formula, read automatically: \[a, b\]ˆ+\[c, d\] = \[a + c, b + d\] \[a, b\]ˆ−\[c, d\] = \[a −d, b −c\] \[a, b\]ˆ×\[c, d\] = \[min(ac, ad, bc, bd), max(ac, ad, bc, bd)\]](images/7d559857463e.webp)

**Abstract Transfer Functions**

Abstract transfer functions model the effect of statements on abstract states:

ˆS\[\[x := a\]\](ˆs) = ˆs\[x �→ˆ

A\[\[a\]\](ˆs)\] ˆS\[\[skip\]\](ˆs) = ˆs ˆS\[\[S1; S2\]\](ˆs) = ˆS\[\[S2\]\]( ˆS\[\[S1\]\](ˆs)) ˆS\[\[if b then S1 else S2\]\](ˆs) = ˆS\[\[S1\]\](ˆs ⊓ˆB\[\[b\]\]) ⊔ˆS\[\[S2\]\](ˆs ⊓ˆB\[\[¬b\]\])

For loops, we use a fixpoint computation with widening:

ˆS\[\[while b do S\]\](ˆs) = lfp∇ ˆs (λX.(ˆs ⊓ˆB\[\[¬b\]\]) ⊔( ˆS\[\[S\]\](X ⊓ˆB\[\[b\]\])))

#### 1.3.5 Widening and Narrowing

To ensure termination of fixpoint computations for abstract semantics, we use widening and narrowing operators.

**Definition 2** (Widening Operator)**.** A widening operator ∇: A × A →A satisfies:

- ∀x, y ∈A : x ⊔y ≤x∇y (over-approximation)
- For any ascending chain x0 ≤x1 ≤x2 ≤. . ., the sequence y0 = x0, yi+1 = yi∇xi+1 eventually stabilizes (termination)

For intervals, a common widening operator is:

![Formula, read automatically: \[a, b\]∇\[c, d\] = • (−∞, b\] if c \< a • \[a, +∞) if d \> b • •](images/7715a1c87788.webp)

- \[a, b\] otherwise

**Definition 3** (Narrowing Operator)**.** A narrowing operator ∆: A × A →A helps refine results after widening:

![Formula, read automatically: • ∀x, y ∈A : y ≤x =⇒y ≤x∆y ≤x (refinement)](images/b7aa53914d79.webp)

- For any descending chain x0 ≥x1 ≥x2 ≥. . ., the sequence y0 = x0, yi+1 = yi∆xi+1 eventually stabilizes (termination)

#### 1.3.6 Soundness and Completeness

A key property of abstract interpretation is soundness, which ensures that the abstract semantics correctly approximates concrete behavior.

**Definition 4** (Soundness)**.** An abstract semantics ˆS is sound with respect to concrete semantics S if:

∀S ∈Stm, s ∈State, ˆs ∈ ˆ

State : s ∈γ(ˆs) =⇒S\[\[S\]\](s) ∈γ( ˆS\[\[S\]\](ˆs))

Abstract interpretation may sacrifice completeness (precision) for decidability and efficiency. The abstract results may be sound but conservative, reporting potential errors that cannot actually occur.

### 1.4 Dataflow Analysis

Dataflow analysis is a technique for computing information about the possible set of values at different program points. It’s widely used in compilers for optimization and in static analyzers for detecting potential errors.

#### 1.4.1 Control Flow Graphs

Dataflow analysis operates on control flow graphs (CFGs), which represent the flow of control in a program.

**Definition 5** (Control Flow Graph)**.** A control flow graph G = (N, E, n0, nf) consists of:

- A set of nodes N representing program points
- A set of edges E ⊆N × N representing possible control flows
- An entry node n0 ∈N
- An exit node nf ∈N

#### 1.4.2 Dataflow Equations

Dataflow analysis defines a set of equations that relate information at different program points. For each node n in the CFG:

IN\[n\] = ⊓p∈pred(n)OUT\[p\]

OUT\[n\] = fn(IN\[n\])

Where:

- IN\[n\] is the information at the entry to node n
- OUT\[n\] is the information at the exit from node n
- pred(n) is the set of predecessors of node n
- fn is the transfer function for node n
- ⊓represents the meet operator (often set union or intersection)

#### 1.4.3 Forward and Backward Analysis

Dataflow analyses can be categorized as forward or backward:

- **Forward Analysis**: Information flows in the direction of program execution. Used for reaching definitions, available expressions, etc.

IN\[n\] = ⊓p∈pred(n)OUT\[p\]

OUT\[n\] = fn(IN\[n\])

- **Backward Analysis**: Information flows opposite to the direction of program execution. Used for live variables, etc.

OUT\[n\] = ⊓s∈succ(n)IN\[s\]

IN\[n\] = fn(OUT\[n\])

#### 1.4.4 May and Must Analysis

Dataflow analyses can also be categorized based on their certainty:

- **May Analysis**: Computes information that may be true along some execution path. Uses union (∪) as the meet operator. Examples: reaching definitions, available expressions.
- **Must Analysis**: Computes information that must be true along all execution paths. Uses intersection (∩) as the meet operator. Examples: very busy expressions, live variables.

#### 1.4.5 Common Dataflow Analyses

**Reaching Definitions**

Determines which definitions (assignments) may reach a program point.

- Domain: 2D where D is the set of all definition sites
- Direction: Forward
- Meet operator: Union (∪)
- Transfer function: fn(x) = genn ∪(x −killn)
- genn: Definitions generated at node n
- killn: Definitions killed at node n (by redefining variables)

**Live Variables**

Determines which variables may be used before their next definition.

- Domain: 2V where V is the set of all variables
- Direction: Backward
- Meet operator: Union (∪)
- Transfer function: fn(x) = usen ∪(x −defn)
- usen: Variables used at node n
- defn: Variables defined at node n

**Available Expressions**

Determines which expressions have been computed and not invalidated.

- Domain: 2E where E is the set of all expressions
- Direction: Forward
- Meet operator: Intersection (∩)
- Transfer function: fn(x) = genn ∪(x −killn)
- genn: Expressions computed at node n
- killn: Expressions invalidated at node n (by redefining variables)

#### 1.4.6 Solving Dataflow Equations

Dataflow equations can be solved using iterative methods:

1. Initialize all IN\[\] and OUT\[\] sets based on boundary conditions 2. Repeatedly apply the transfer functions until a fixed point is reached The iterative algorithm is guaranteed to terminate if:

- The domain has finite height or we use widening
- Transfer functions are monotonic

#### 1.4.7 Monotone Frameworks

Most dataflow analyses can be formulated within a general monotone framework:

**Definition 6** (Monotone Framework)**.** A monotone framework consists of:

- A semi-lattice (L, ⊓) with a top element ⊤
- A set of monotone transfer functions F : L →L
- A control flow graph G
- Boundary conditions

The framework guarantees that the iterative solution method converges to the meet-over-all-paths (MOP) solution for distributive transfer functions.

### 1.5 Verification Tools

Software verification tools apply the theoretical concepts of semantics, abstract interpretation, and dataflow analysis to verify properties of real-world programs.

#### 1.5.1 Categories of Verification Tools

**Static Analyzers**

Static analyzers examine program code without execution to identify potential issues:

- **Abstract Interpretation Tools**: Tools like Astr´ee, Polyspace, and InterProc analyze programs using abstract interpretation to verify absence of runtime errors.
- **Dataflow Analyzers**: Compilers like GCC and LLVM include dataflow analysis for optimization and some error detection.
- **Type-based Analyzers**: Tools that extend type systems to catch more errors at compile time.

**Model Checkers**

Model checkers verify that a system meets specified properties by exploring all possible states:

- **Explicit-state Model Checkers**: Tools like SPIN explore the concrete state space.
- **Symbolic Model Checkers**: Tools like NuSMV use symbolic representations of states (e.g., BDDs) to handle larger state spaces.
- **Bounded Model Checkers**: Tools like CBMC unroll loops to a bounded depth and convert the program to a satisfiability problem.

**Theorem Provers**

Theorem provers assist in developing formal proofs of program correctness:

- **Interactive Theorem Provers**: Tools like Coq, Isabelle, and PVS require user guidance to develop proofs.
- **Automatic Theorem Provers**: Tools like Z3, CVC4, and Vampire attempt to find proofs automatically.
- **Program Verifiers**: Tools like Frama-C, Why3, and Dafny combine programming languages with specification and verification capabilities.

#### 1.5.2 Specific Verification Tools

**Clousot**

Clousot is a static analyzer developed by Microsoft Research that uses abstract interpretation to verify .NET programs:

- Focuses on verifying absence of null dereferences, array bounds violations, and arithmetic overflows
- Uses a combination of abstract domains, including numerical domains and heap analysis
- Integrated with Visual Studio and the Code Contracts framework

**InterProc**

InterProc is an abstract interpretation-based analyzer for a simple imperative language:

- Supports various abstract domains: intervals, octagons, polyhedra, etc.
- Provides a web interface for interactive analysis
- Developed by INRIA (French National Institute for Research in Computer Science)
- Educational tool that demonstrates the principles of abstract interpretation

**Jandom**

Jandom is a framework for static analysis based on abstract interpretation:

- Focuses on numerical properties of Java and bytecode programs
- Developed at the University of Pescara
- Implements various abstract domains and fixpoint algorithms
- Available as an API for integration with other tools

#### 1.5.3 Practical Verification Example

Let’s consider a simple program analysis using InterProc:

```
var x, y: int;
begin
  x := 0;
  y := 0;
  while x < 10 do
    x := x + 1;
    y := y + x;
  done
end
```

InterProc with the interval domain would analyze this program as follows:

1. Initialize: x ∈\[−∞, +∞\], y ∈\[−∞, +∞\]

2. After x := 0: x ∈\[0, 0\], y ∈\[−∞, +∞\]

3. After y := 0: x ∈\[0, 0\], y ∈\[0, 0\]

4. Loop entry first iteration: x ∈\[0, 0\], y ∈\[0, 0\] with condition x \< 10 5. After x := x + 1: x ∈\[1, 1\], y ∈\[0, 0\]

6. After y := y + x: x ∈\[1, 1\], y ∈\[1, 1\]

7. Loop entry second iteration: x ∈\[1, 1\], y ∈\[1, 1\] with condition x \< 10 8. After several iterations and applying widening: x ∈\[0, 10\], y ∈\[0, 55\] 9. After the loop (with x ≥10): x ∈\[10, 10\], y ∈\[55, 55\]

This analysis proves that at the end of the program, x = 10 and y = 55 (which is the sum of integers from 1 to 10).

#### 1.5.4 Challenges and Limitations

Verification tools face several challenges:

- **Scalability**: Analysis of large, complex programs can be computationally expensive.
- **Precision vs. Efficiency**: More precise analyses generally require more computational resources.
- **False Positives**: Static analyzers may report potential errors that cannot actually occur.
- **Undecidability**: Some properties are fundamentally undecidable, limiting what can be automatically verified.
- **Complex Language Features**: Features like dynamic dispatch, reflection, and concurrency complicate analysis.

### 1.6 Conclusion

Software verification represents a critical intersection of theoretical computer science and practical software engineering. By formalizing program semantics, applying abstract interpretation, and implementing dataflow analyses, we can develop tools that help ensure software reliability.

The field continues to evolve, with ongoing research addressing challenges in scalability, precision, and applicability to modern programming languages and paradigms. As software systems grow more complex and are deployed in increasingly critical contexts, the importance of rigorous verification approaches will only increase.

### Chapter 2

## Denotational Semantics

### 2.1 Introduction to Denotational Semantics

Denotational semantics is a mathematical approach to modeling the meaning of programs through mapping program phrases to mathematical objects that represent their behavior. Unlike operational semantics, which describes how programs execute, denotational semantics directly relates program constructs to their mathematical meaning, focusing on the input-output relationship rather than execution steps.

#### 2.1.1 Key Principles of Denotational Semantics

Denotational semantics is characterized by several core principles:

- **Compositionality**: The meaning of a compound expression is determined by the meanings of its parts and the rules for combining them.
- **Mathematical functions**: Programs and their components are interpreted as mathematical functions.
- **Order theory and fixed points**: Programs with iteration or recursion are defined using fixed point theory.
- **Abstraction**: Details of actual execution are abstracted away, focusing on input-output behavior.

### 2.2 Direct Style Denotational Semantics for While

We define a denotational semantics for the While language as a mapping from programs to partial functions on states. This is often called ”direct style” because it directly maps statements to their state transformation functions.

#### 2.2.1 Basic Semantic Function

The primary semantic function is:

Sds : Stm →(State ⇀State) (2.1)

Here Sds\[S\] is a partial function on states, meaning it may be undefined for some states (representing non-termination). The notation ⇀indicates that this is a partial function.

#### 2.2.2 Semantic Equations

The semantic function is defined inductively by the following equations:

![Formula, read automatically: Sds\[x := a\]s = s\[x �→A\[a\]s\]](images/7c632f93ccf6.webp)

(2.2)

Sds\[skip\] = id (2.3)

![Formula, read automatically: Sds\[S1; S2\] = Sds\[S2\] ◦Sds\[S1\]](images/d6182af54b4b.webp)

(2.4)

Sds\[if b then S1 else S2\] = cond(B\[b\], Sds\[S1\], Sds\[S2\]) (2.5) Sds\[while b do S\] = FIX F (2.6) where F is the functional defined by:

Fg = cond(B\[b\], g ◦Sds\[S\], id) (2.7)

#### 2.2.3 Helper Notations

In these equations, we use the following notation:

id s = s (2.8) �f(g s) if g s̸ = undef and f(g s)̸ = undef

![Formula, read automatically: (f ◦g)s =](images/d664f6dbea24.webp)

(2.9) undef otherwise

- g1 s if p s = tt and g1 s̸ = undef
- cond(p, g1, g2)s = • g2 s if p s = ff and g2 s̸ = undef (2.10)
- undef otherwise

### 2.3 Fixed Points and While Loops

The meaning of while loops is given using fixed points. When we define:

Sds\[while b do S\] = FIX F (2.11)

The meaning of FIX F requires explanation.

#### 2.3.1 The Fixed Point Problem

When analyzing a while loop:

while b do S (2.12)

We can rewrite it as:

if b then (S; while b do S) else skip (2.13)

This gives us a recursive equation:

Sds\[while b do S\] = Sds\[if b then (S; while b do S) else skip\] (2.14) This leads to:

Sds\[while b do S\] = cond(B\[b\], Sds\[S; while b do S\], Sds\[skip\]) (2.15) = cond(B\[b\], Sds\[while b do S\] ◦Sds\[S\], id) (2.16) = F(Sds\[while b do S\]) (2.17) where Fg = cond(B\[b\], g ◦Sds\[S\], id).

This shows that Sds\[while b do S\] is a fixed point of F, meaning F(Sds\[while b do S\]) =

Sds\[while b do S\].

#### 2.3.2 Requirements for FIX

The desired fixed point FIX F should be some partial function g0 : State ⇀ State satisfying:

- g0 is a fixed point of F: F g0 = g0
- If g is another fixed point of F, then g is at least as defined as g0: if F g = g and g0 s = s′, then g s = s′ for all choices of s and s′

In other words, FIX F should be the least fixed point of F.

### 2.4 Order Theory and Fixed Points

To formalize the concept of least fixed points, we need mathematical machinery from order theory.

#### 2.4.1 Partially Ordered Sets

A set D with an ordering ⊑is a partially ordered set (poset) if ⊑is:

- **Reflexive**: d ⊑d
- **Transitive**: d1 ⊑d2 and d2 ⊑d3 imply d1 ⊑d3
- **Anti-symmetric**: d1 ⊑d2 and d2 ⊑d1 imply d1 = d2

An element d is a **least element** of (D, ⊑) if d ⊑d′ for all d′ ∈D. If it exists, the least element is unique and denoted ⊥(bottom).

#### 2.4.2 Ordering on Partial Functions

For partial functions, we define the ordering ⊑as:

g1 ⊑g2 if and only if ∀s, s′ : if g1 s = s′ then g2 s = s′ (2.18)

This means g1 is less defined than g2 (or equally defined). The partial function defined by ⊥s = undef for all s is the least element in this ordering.

**Lemma 3.** (State ⇀State, ⊑) is a partially ordered set with least element ⊥.

#### 2.4.3 Chains and Upper Bounds

A subset Y of D is called a **chain** if for any two elements d1 and d2 in Y , either d1 ⊑d2 or d2 ⊑d1.

An element d is an **upper bound** of Y if d′ ⊑d for all d′ ∈Y . It is a **least upper bound** of Y if it is an upper bound, and for any other upper bound d′ of Y , we have d ⊑d′. The least upper bound of Y , if it exists, is denoted �Y .

#### 2.4.4 Chain Complete Partial Orders

A partially ordered set (D, ⊑) is a **chain complete partial order** (ccpo) if every chain in D has a least upper bound.

**Lemma 4.** (State ⇀State, ⊑) is a chain complete partially ordered set. For a chain Y , the least upper bound �Y is given by:

�g s if g s̸ = undef for some g ∈Y (� Y )s = (2.19) undef otherwise

### 2.5 Continuous Functions and Fixed Point Theorem

#### 2.5.1 Monotone and Continuous Functions

A function f : D →D′ between ccpos is **monotone** if whenever d1 ⊑d2, we have f d1 ⊑′ f d2.

A function f : D →D′ is **continuous** if:

- f is monotone
- �′{f d \| d ∈Y } = f(�Y ) for all non-empty chains Y of D

#### 2.5.2 The Fixed Point Theorem

**Theorem 1** (Fixed Point Theorem)**.** Let f : D →D be a continuous function on a ccpo (D, ⊑) with least element ⊥. Then:

![Formula, read automatically: FIX f = �{fn⊥\| n ≥0}](images/85311ddb6076.webp)

(2.20) defines an element of D, and this element is the least fixed point of f.

Here, we use the notation f0 = id and fn+1 = f ◦fn for n ≥0.

#### 2.5.3 Auxiliary Lemmas for Continuity

For the semantics of While, we need to ensure that the functionals used are continuous. Key lemmas include:

**Lemma 5.** Let g0 : State ⇀State, p : State →T and define F g = cond(p, g, g0). Then F is continuous.

**Lemma 6.** Let g0 : State ⇀State and define F g = g ◦g0. Then F is continuous.

**Lemma 7.** If f : D →D′ and f′ : D′ →D′′ are continuous functions, then f′ ◦f is a continuous function.

### 2.6 Well-definedness of Denotational Semantics

These theoretical tools allow us to formally establish the well-definedness of our denotational semantics.

The semantic equations for Sds define a total function in Stm →(State ⇀

State).

The proof relies on showing that all functionals used in the semantic equations are continuous, allowing us to apply the Fixed Point Theorem to define the semantics of while loops.

### 2.7 Equivalence of Semantic Approaches

One fundamental result is the equivalence between operational and denotational semantics for the While language.

**Theorem 2.** For every statement S of While, we have Ssos\[S\] = Sds\[S\], where:

![Formula, read automatically: Ssos\[S\]s = �s′ if (S, s) ⇒∗s′](images/b0433e2915a4.webp)

(2.21) undefined otherwise

The proof involves showing both directions of the inclusion:

**Lemma 8.** For every statement S of While, we have Ssos\[S\] ⊑Sds\[S\].

**Lemma 9.** For every statement S of While, we have Sds\[S\] ⊑Ssos\[S\].

### 2.8 Program Equivalence in Denotational Semantics

Denotational semantics provides a powerful framework for establishing program equivalence. Two programs P and Q are equivalent, denoted P ∼= Q, when Sds\[P\] = Sds\[Q\].

Examples of equivalent programs include:

- S; skip ∼= S
- S1; (S2; S3) ∼= (S1; S2); S3
- while b do S ∼= if b then (S; while b do S) else skip

More complex equivalences, like repeat S until b ∼= S; while ¬b do S, require careful reasoning using fixed point theory.

### 2.9 Extensions and Applications

#### 2.9.1 Denotational Semantics of Additional Constructs

The approach can be extended to additional language constructs:

**Repeat-Until Loops** repeat S until b ∼= S; if b then skip else repeat S until b (2.22)

This leads to the equation:

Sds\[repeat S until b\] = cond(B\[b\], id, Sds\[repeat S until b\]) ◦Sds\[S\] (2.23) **For Loops**

```
for x := a1 to a2 do S ∼= x := a1; while x ≤a2 do (S; x := x + 1) (2.24)
```

#### 2.9.2 Example: Factorial Program

Consider the factorial program:

y := 1; while ¬(x = 1) do (y := y ∗x; x := x −1) (2.25)

Its denotational semantics is:

Sds\[y := 1; while ¬(x = 1) do (y := y ∗x; x := x −1)\]s = (FIX F)(s\[y �→1\]) (2.26) where:

![Formula, read automatically: �g(s\[y �→(s y ∗s x)\]\[x �→(s x) −1\]) if s x̸ = 1 s](images/f17e37751440.webp)

(F g) s = (2.27) if s x = 1

Using the Fixed Point Theorem, we can show that:

�undef

![Formula, read automatically: if s x \< 1 s\[y �→(s y) ∗n ∗. . . ∗2 ∗1\]\[x �→1\] if s x = n and n ≥1](images/ea4b4b396d1f.webp)

(FIX F)s = (2.28)

### 2.10 Conclusion and Further Readings

Denotational semantics offers a powerful mathematical framework for understanding program meaning and proving program properties. Its focus on mathematical functions and fixed point theory provides a rigorous foundation for program analysis and verification.

The topics covered in this chapter form the basis for more advanced topics such as abstract interpretation, dataflow analysis, and the development of software verification tools, which we will explore in subsequent chapters.

### Chapter 3

## Static Program Analysis

### 3.1 Introduction to Static Program Analysis

Static program analysis comprises automatic techniques designed to infer approximate information about run-time program behaviors at compile-time without executing the program. Unlike dynamic analysis, which examines programs during execution, static analysis works by examining the source code or other artifacts derived from it.

#### 3.1.1 Definition and Applications

Static program analysis can be formally defined as a set of techniques that compute conservative approximations of possible program behaviors. These techniques reason about the program state at various program points without executing the program itself.

The applications of static program analysis include:

- **Bug detection**: Identifying potential runtime errors such as null pointer dereferences, buffer overflows, and memory leaks.
- **Program verification**: Proving that a program satisfies certain properties or specifications.
- **Code optimization**: Identifying redundancies, dead code, and optimization opportunities.
- **Program parallelization**: Determining which parts of a program can be safely executed in parallel.
- **Type inference**: Deducing types of expressions in programming languages with implicit typing.

### 3.2 Program Representation

To perform static analysis, programs are typically represented in forms amenable to systematic examination, such as program points, control flow graphs, and abstract syntax trees.

#### 3.2.1 Program Points

Program points are locations in a program where the program state may change. They provide reference points for analysis to track information flow through the program.

**Example 1.** Consider the following program that computes the double factorial of a non-negative number n:

```
{n = k n 0}
input n;
m := 2;
while n > 1 do
    m := m * n;
    n := n - 1;
output m;
{m = 2(k!)}
```

The same program with program points identified:

```
(1) input n;
(2) m := 2;
while (3) n > 1 do
    (4) m := m * n;
    (5) n := n - 1;
(6) output m;
```

These numbered locations allow us to reason about program states at specific points in the execution.

#### 3.2.2 Control Flow Graph

A control flow graph (CFG) is a directed graph representation of a program where:

- Nodes represent program points or basic blocks (sequences of instructions without branching).
- Edges represent possible control flow transitions between program points.

Formally, a control flow graph G is a tuple (N, E, n0) where:

- N is a set of nodes representing program points.
- E ⊆N × N is a set of directed edges representing control flow.
- n0 ∈N is the entry node.

**Example 2.** For the program above, the control flow graph would be:

```
input n (1)
   ↓
m := 2 (2)
   ↓
  n > 1 (3) →No → output m (6)
   ↓Yes
m := m * n (4)
   ↓
n := n - 1 (5)
   ↑
```

### 3.3 Static Analysis Principles

#### 3.3.1 Parity Analysis Example

To illustrate the concepts of static analysis, let us consider a simple parity analysis of the factorial program. The goal is to determine whether variables have even or odd values at different program points.

**Example 3.** For the factorial program, our parity domain has the values:

- Even: the value is even
- Odd: the value is odd
- DontKnow: the value can be either even or odd

The analysis would propagate these values through the control flow graph:

```
(1) n: DontKnow, m: DontKnow
(2) n: DontKnow, m: DontKnow
(3) n: DontKnow, m: Even (since m := 2)
(4) n: DontKnow, m: Even
(5) n: DontKnow, m: Even
(6) n: DontKnow, m: Even
```

From this analysis, we can infer that at program point (6), the value of variable m will be even for any input value of n. This is because m is initialized to 2 (an even number) and multiplying an even number by any integer always yields an even number.

Note that for the exact factorial program (without the multiplication by 2), the analysis would provide no useful information on the parity of m at point (6), since factorial values can be either even or odd depending on the input.

#### 3.3.2 Precision and Correctness

A fundamental aspect of static analysis is the trade-off between precision and decidability.

**Undecidability and Approximation**

Due to Rice’s Theorem, most interesting dynamic properties of programs are undecidable. This means that we cannot automatically infer them with complete precision. As a result, static analyses must make approximations.

**Theorem 3** (Rice’s Theorem)**.** Any non-trivial semantic property of programs is undecidable.

**Soundness**

Despite approximations, we need to ensure the correctness (soundness) of static analysis:

- If the analysis outputs a positive result (YES), then the property is certainly verified.
- If the analysis does not output a positive result, then it may happen that the property is not verified (DontKnow).

This leads to the concept of sound versus unsound analyses:

- **Sound analysis**: Never produces false negatives (may have false positives).
- **Unsound analysis**: May produce false negatives, which are particularly dangerous for verification.

**Example 4.** Consider the halting problem, which is undecidable. A sound termination analysis would only claim a program terminates when it can prove it. In contrast, an unsound analysis might incorrectly classify some non-terminating programs as terminating.

**Example 5.** Imagine a static analysis that attempts to detect divisions by zero by searching for string patterns ”/0” in the code. This would generate:

```
• True alarm: x = 100/0;
• False alarm (false positive): print(”25/09/2016”);
• False alarm (false positive): y = 100/02;
• False negative (missed error): z = 0; print(5/z);
```

The presence of false negatives makes this analysis unsound and unsuitable for verification purposes.

### 3.4 Static Analysis and Compiler Optimization

One important application of static analysis is in optimizing compilers, which transform program code to improve efficiency without changing the program’s input/output behavior.

#### 3.4.1 Optimization Techniques

Common optimization techniques enabled by static analysis include:

- **Common subexpression elimination**: If an expression is computed multiple times, compute it once and reuse the result.
- **Dead code elimination**: Remove code that has no effect on the program’s output.
- **Constant folding**: Evaluate constant expressions at compile time.
- **Loop invariant code motion**: Move operations outside of loops when their results don’t change within the loop.

#### 3.4.2 Limitations of Optimization

A ”fully optimizing compiler” that produces the smallest equivalent program is theoretically impossible due to undecidability constraints. If such a compiler existed, it could solve the halting problem—an undecidable problem—by determining if a program has the same behavior as an infinite loop.

### 3.5 Designing Static Analyses

To design a sound static analysis, we need:

1. A well-defined reference program semantics

2. A precise specification of what the static analysis computes and how 3. A proof of correctness with respect to the semantics

4. An efficient implementation

#### 3.5.1 Static Analysis Techniques

Several techniques provide frameworks for static analysis:

- **Abstract Interpretation**: A theoretical framework for approximating program semantics.
- **Dataflow Analysis**: A technique for gathering information about the possible values at different points in a program.
- **Model Checking**: Verification of whether a model meets a given specification.
- **Logical Deductive Systems**: Program logics and SMT/SAT solvers.
- **Type Systems**: Formal systems that assign types to expressions to prevent errors.

### 3.6 Mathematical Foundations: Lattices and Fixpoints

Static analysis techniques, particularly abstract interpretation and dataflow analysis, rely heavily on concepts from order theory such as lattices and fixpoints.

#### 3.6.1 Lattices

**Definition 7** (Partially Ordered Set)**.** A partially ordered set (poset) is a pair (L, ≤) where L is a set and ≤is a relation on L that is:

- Reflexive: ∀x ∈L, x ≤x

![Formula, read automatically: • Antisymmetric: ∀x, y ∈L, x ≤y ∧y ≤x ⇒x = y](images/5be6d2eebb95.webp)

![Formula, read automatically: • Transitive: ∀x, y, z ∈L, x ≤y ∧y ≤z ⇒x ≤z](images/c88423249797.webp)

**Definition 8** (Least Upper Bound and Greatest Lower Bound)**.** For a subset Y ⊆L of a poset (L, ≤):

- An element u ∈L is an upper bound of Y if ∀y ∈Y, y ≤u.
- The least upper bound (lub) of Y , denoted �Y , is an upper bound u of Y such that ∀u′ ∈L where u′ is an upper bound of Y , u ≤u′.
- Similarly, a greatest lower bound (glb) of Y , denoted �Y , is defined.

**Definition 9** (Lattice)**.** A lattice is a poset (L, ≤) such that for any pair of elements x, y ∈L, both �{x, y} (typically written as x ⊔y) and �{x, y} (typically written as x ⊓y) exist.

**Example 6.** The powerset of a set with the subset relation, (P(S), ⊆), forms a lattice where:

- The lub is the union: A ⊔B = A ∪B
- The glb is the intersection: A ⊓B = A ∩B

#### 3.6.2 Complete Lattices and CPOs

**Definition 10** (Complete Lattice)**.** A lattice (L, ≤) is complete if every subset of L (including the empty set) has both a lub and a glb.

**Definition 11** (Chain)**.** A subset Y ⊆L of a poset (L, ≤) is a chain if ∀y1, y2 ∈Y, y1 ≤y2 ∨y2 ≤y1 (i.e., Y is totally ordered).

**Definition 12** (CPO)**.** A poset (L, ≤) is a chain-complete partial order (CPO) if every chain in L has a lub.

**Definition 13** (Ascending Chain)**.** A sequence (yn)n∈N of elements in L is an ascending chain if n ≤m ⇒yn ≤ym.

**Definition 14** (Ascending Chain Condition)**.** A poset (L, ≤) satisfies the Ascending Chain Condition (ACC) if every ascending chain in L eventually stabilizes (i.e., becomes constant).

#### 3.6.3 Fixpoints

**Definition 15** (Fixpoint)**.** For a function f : L →L on a poset (L, ≤), a fixpoint of f is an element x ∈L such that f(x) = x. The set of all fixpoints of f is denoted Fix(f) = {x ∈L \| f(x) = x}.

**Definition 16** (Least Fixpoint)**.** The least fixpoint of f, denoted lfp(f), if it exists, is the least element in Fix(f) with respect to ≤.

**Definition 17** (Pre-Fixpoint and Post-Fixpoint)**.** For a function f : L →L:

- A pre-fixpoint of f is an element x ∈L such that f(x) ≤x.
- A post-fixpoint of f is an element x ∈L such that x ≤f(x).

**Theorem 4** (Fixpoint Theorem for Complete Lattices)**.** Let f : L →L be a monotonic function on a complete lattice (L, ≤). Then:

- lfp(f) = �{x ∈L \| f(x) ≤x} (the glb of all pre-fixpoints)
- gfp(f) = �{x ∈L \| x ≤f(x)} (the lub of all post-fixpoints)

**Theorem 5** (Kleene Fixpoint Theorem)**.** Let f : L →L be a continuous function on a CPO (L, ≤) with a least element ⊥. Then the least fixpoint of f exists and is given by:

lfp(f) = �{fn(⊥) \| n ≥0} where f0(x) = x and fn+1(x) = f(fn(x)) for n ≥0.

### 3.7 Abstract Interpretation

Abstract interpretation is a theoretical framework for approximating program semantics. It was formalized by Patrick and Radhia Cousot in 1977 and has since become a fundamental approach in static program analysis.

#### 3.7.1 Basic Concepts

Abstract interpretation involves:

- A concrete domain representing the actual program behaviors
- An abstract domain representing the properties of interest
- Mappings between the concrete and abstract domains
- Abstract operations that approximate concrete operations

#### 3.7.2 Abstraction and Concretization

The relationship between concrete and abstract domains is formalized through:

**Definition 18** (Abstraction and Concretization Functions)**.** Given a concrete domain C and an abstract domain A:

- The abstraction function α : C →A maps concrete values to their abstract representations.
- The concretization function γ : A →C maps abstract values to the set of concrete values they represent.

**Definition 19** (Galois Connection)**.** A Galois connection between posets (C, ≤C) and (A, ≤A) is a pair of functions α : C →A and γ : A →C such that:

![Formula, read automatically: ∀c ∈C, a ∈A : α(c) ≤A a ⇐⇒c ≤C γ(a)](images/3e65b0d2203d.webp)

**Definition 20** (Galois Insertion)**.** A Galois connection (α, C, A, γ) is a Galois insertion if α is surjective (or equivalently, γ is injective), which means that:

![Formula, read automatically: ∀a ∈A : α(γ(a)) = a](images/2c5ae07b43d6.webp)

#### 3.7.3 Sign Domain Example

The sign domain is a simple abstract domain that tracks whether values are positive, negative, or zero.

**Example 7.** Consider the sign domain for integer values:

```
• Abstract domain: Sign = {+, −, 0, ⊤, ⊥}
```

- Ordering: ⊥≤{+, −, 0} ≤⊤
- Abstraction function:
- + if n \> 0
- αSign(n) = • 0 if n = 0

![Formula, read automatically: • • − if n \< 0](images/74d787dd5133.webp)

- Concretization function:

γSign(⊥) = ∅, γSign(+) = {n ∈Z \| n \> 0}, γSign(0) = {0}, γSign(−) = {n ∈Z \| n \< 0}, γSign(⊤)

Multiplication in the sign domain is defined as:

![Image on page 41, not described yet](images/74d520c4985b.webp)

This example illustrates how concrete operations (integer multiplication) can be approximated by abstract operations (sign multiplication).

#### 3.7.4 Correctness of Abstract Operations

**Definition 21** (Correct Abstract Operation)**.** Let op : Cn →C be a concrete operation and opa : An →A be a corresponding abstract operation.

The abstract operation opa is correct with respect to op if:

![Formula, read automatically: ∀a1, . . . , an ∈A : op(γ(a1), . . . , γ(an)) ⊆γ(opa(a1, . . . , an))](images/a63ef4eabca6.webp)

**Definition 22** (Best Correct Approximation)**.** For any concrete operation op : Cn →C, the best correct approximation opA of op on abstract domain

A is:

![Formula, read automatically: opA(a1, . . . , an) = α(op(γ(a1), . . . , γ(an)))](images/c1365b78a054.webp)

### 3.8 Abstract Denotational Semantics

We can apply abstract interpretation to denotational semantics to create an abstract denotational semantics for program analysis.

#### 3.8.1 Collecting Semantics

The collecting semantics lifts the standard denotational semantics to operate on sets of states, representing state properties.

**Definition 23** (Collecting Denotational Semantics)**.** For a language with arithmetic expressions (Aexp), boolean expressions (Bexp), and statements (While), the collecting semantics are:

Ac : Aexp →P(State) →P(Z)

![Formula, read automatically: Ac\[\[e\]\]T = {A\[\[e\]\]s \| s ∈T}](images/40418ca3f2d0.webp)

Bc : Bexp →P(State) →P(State)

Bc\[\[b\]\]T = {s ∈T \| B\[\[b\]\]s = tt}

D : While →P(State) →P(State)

For statements, D is defined as:

![Formula, read automatically: D\[\[x := e\]\]T = {s\[x �→A\[\[e\]\]s\] \| s ∈T}](images/b459626ff92b.webp)

D\[\[skip\]\]T = T

D\[\[S1; S2\]\]T = (D\[\[S2\]\] ◦D\[\[S1\]\])T

D\[\[if b then S1 else S2\]\]T = (D\[\[S1\]\] ◦Bc\[\[b\]\])T ∪(D\[\[S2\]\] ◦Bc\[\[¬b\]\])T For while loops, we use a fixpoint:

D\[\[while b do S\]\]T = Bc\[\[¬b\]\](lfp(λT ′.T ∪(D\[\[S\]\] ◦Bc\[\[b\]\])T ′))

#### 3.8.2 Abstract Domains

To perform abstract interpretation, we need abstract domains that represent properties of concrete values and states.

**Definition 24** (Abstract Domains for Denotational Semantics)**.** Given a Galois connection (αA, P(Z), A, γA) for values and (αS, P(State), S, γS) for states, we define abstract semantics:

A\# : Aexp →S →A

B\# : Bexp →S →S

D\# : While →S →S

#### 3.8.3 Correctness of Abstract Semantics

**Theorem 6** (Soundness of Abstract Semantics)**.** The abstract semantics is sound if for all programs S ∈While and all abstract states s\# ∈S:

D\[\[S\]\](γS(s\#)) ⊆γS(D\#\[\[S\]\]s\#)

#### 3.8.4 Sign Domain Example

**Example 8.** For the sign domain, abstract arithmetic expressions are defined as:

A\#\[\[n\]\]s\# = α({n})

A\#\[\[x\]\]s\# = s\#(x)

A\#\[\[e1 op e2\]\]s\# = A\#\[\[e1\]\]s\# opSignA\#\[\[e2\]\]s\#

For boolean expressions, the abstract semantics handles operations like equality, inequality, and comparison by determining when abstract values definitely satisfy or definitely don’t satisfy the condition.

For statements, the abstract semantics follows the structure of the concrete collecting semantics, but operates on abstract states.

### 3.9 Interval Analysis

Interval analysis is a classic abstract interpretation technique that approximates numeric values using intervals.

#### 3.9.1 Interval Domain

**Definition 25** (Interval Domain)**.** The interval domain Int consists of:

- Elements of the form \[a, b\] where a, b ∈Z ∪{−∞, +∞} and a ≤b
- A special element ⊥representing the empty set
- Ordering: \[a, b\] ≤\[c, d\] iff c ≤a and b ≤d
- Abstraction function: α(S) = \[min(S), max(S)\] if S̸ = ∅, and α(∅) = ⊥
- Concretization function: γ(\[a, b\]) = {n ∈Z \| a ≤n ≤b} and γ(⊥) = ∅

#### 3.9.2 Widening for Interval Analysis

A key challenge in interval analysis is handling loops, which can lead to unbounded growth of intervals. Widening operators address this problem.

**Definition 26** (Widening Operator)**.** A widening operator ∇: L × L →L on a complete lattice (L, ≤L) satisfies:

- ∀x, y ∈L : x ⊔y ≤L x∇y (over-approximation)
- For any ascending chain (xn)n≥0, the sequence y0 = x0, yi+1 = yi∇xi+1 eventually stabilizes (termination)

A standard widening operator for intervals is:

![Formula, read automatically: \[a, b\]∇\[c, d\] = • (−∞, b\] if c \< a • \[a, +∞) if d \> b • •](images/9bca6971f5c6.webp)

- \[a, b\] otherwise

**Example 9.** Consider the program:

```
int x = 1;
while (x <= 100) do
    x := x + 1;
```

Without widening, interval analysis would require 101 iterations to reach the fixpoint \[1, 101\]. With widening, we might compute:

X0 = ⊥

X1 = X0∇Fa(X0) = ⊥∇\[1, 1\] = \[1, 1\]

X2 = X1∇Fa(X1) = \[1, 1\]∇\[1, 2\] = \[1, +∞)

After applying the loop condition, we conclude x ∈\[101, +∞) after the loop, correctly indicating that x \> 100.

#### 3.9.3 Practical Applications of Abstract Interpretation

Abstract interpretation has been successfully applied in various tools:

- **Astr´ee**: An abstract interpretation-based static analyzer that proved the absence of runtime errors in the Airbus A380 fly-by-wire system.
- **Frama-C**: A platform for analyzing C programs using abstract interpretation.
- **Clang Static Analyzer**: Uses abstract interpretation techniques to find bugs in C, C++, and Objective-C programs.
- **IKOS**: An open-source framework for static analysis based on abstract interpretation.

### 3.10 Conclusion

Static program analysis provides powerful techniques to reason about program behaviors without execution. Through abstract interpretation and related approaches, we can develop sound analyses that identify potential issues, verify properties, and guide optimizations. While the fundamental limitations of undecidability mean that these analyses must make approximations, carefully designed abstract domains and operations allow us to extract valuable information about programs at compile time.

The fields of abstract interpretation and static analysis continue to evolve, with ongoing research addressing challenges in scalability, precision, and applicability to modern programming languages and paradigms.

### Chapter 4

## Abstract Interpretation with

## Control Flow Graphs

### 4.1 Introduction

Abstract interpretation is a theoretical framework for constructing sound approximations of program semantics. It provides a formal basis for static analysis, allowing us to derive information about program behavior without executing the program itself. This chapter focuses on abstract interpretation techniques applied to control flow graphs, specifically for numerical programs.

The key insight of abstract interpretation is that we can work with abstract representations of program states that preserve the properties we care about while discarding irrelevant details. This allows us to make analysis tractable, even when the concrete semantics is undecidable or computationally infeasible to analyze fully.

### 4.2 Generalities and Notations

#### 4.2.1 Syntax

We begin by defining a simple toy language that we’ll use throughout this chapter:

- Fixed, finite set of variables V
- One datatype: scalars in I, with I ∈{Z, Q, R} (and later, floating-point numbers F)
- No procedures

**Expression Syntax**

Arithmetic expressions in our language are defined by the following grammar:

*exp* ::= V variable V ∈V (4.1) \| −*exp* negation (4.2) \|*exp* ⊙*exp* binary operation: ⊙∈{+, −, ×, /} (4.3) \|\[c, c′\] constant range, c, c′ ∈I ∪{±∞} (4.4)

Note that c is a shorthand for \[c, c\].

**Programs as Structured Syntax**

Programs can be represented as syntax trees:

*prog* ::= V := *exp* assignment (4.5) \|*if exp* ▷◁0 *then prog else prog fi* test (4.6) \|*while exp* ▷◁0 *do prog done* loop (4.7) \|*prog*; *prog* sequence (4.8) \|ϵ no-op (4.9)

Where comparison operators: ▷◁∈{=, \<, \>, ≤, ≥,̸ =}.

**Programs as Control Flow Graphs**

Alternatively, programs can be represented as control flow graphs. The commands in this representation are:

*com* ::= V := *exp* assignment into V ∈V (4.10)

![Formula, read automatically: \|exp ▷◁0 test, ▷◁∈{=, \<, \>, ≤, ≥,̸ =} (4.11)](images/a2268f0defa0.webp)

Programs as control flow graphs are formally defined as:

![Formula, read automatically: P = (L, e, x, A) def](images/ee5094465357.webp)

(4.12)

Where:

- L are program points (labels)
- e is the entry point: e ∈L
- x is the exit point: x ∈L
- A are arcs: A ⊆L × *com* × L

**Example**

Consider the following program:

```
X:=[0,10];
Y:=100;
while X>=0 do
    X:=X-1;
    Y:=Y+10
done
```

This program can be represented as a control flow graph:

![Image on page 48, not described yet](images/a85e6160dade.webp)

X := \[0, 10\]

Y := 100

![Formula, read automatically: X \< 0](images/09f9855012f5.webp)

X := X −1

Figure 4.1: Control flow graph example

### 4.3 Concrete Semantics

#### 4.3.1 Forward Concrete Semantics

The semantics of expressions E�e�: (V →I) →P(I) gives a set of values when evaluating an expression e in an environment ρ:

![Formula, read automatically: E�\[c, c′\]�ρ def = {x ∈I \| c ≤x ≤c′}](images/ac12221cf07d.webp)

(4.13)

![Formula, read automatically: E�V �ρ = {ρ(V )} def](images/4c02d297ad27.webp)

(4.14)

![Formula, read automatically: E�−e�ρ = {−v \| v ∈E�e�ρ} def](images/05f286c76a01.webp)

(4.15)

![Formula, read automatically: E�e1 + e2�ρ = {v1 + v2 \| v1 ∈E�e1�ρ, v2 ∈E�e2�ρ} def](images/ec66ccb32fc0.webp)

(4.16)

![Formula, read automatically: E�e1 −e2�ρ = {v1 −v2 \| v1 ∈E�e1�ρ, v2 ∈E�e2�ρ} def](images/3c98b18a4094.webp)

(4.17)

![Formula, read automatically: E�e1 × e2�ρ = {v1 × v2 \| v1 ∈E�e1�ρ, v2 ∈E�e2�ρ} def](images/da172685983b.webp)

(4.18)

![Formula, read automatically: E�e1/e2�ρ = {v1/v2 \| v1 ∈E�e1�ρ, v2 ∈E�e2�ρ, v2̸ = 0} (4.19) def](images/cb255aa5461f.webp)

Note that E�ei�= ∅⇒E�e1 ⊙e2�= ∅, where the empty set models run-time errors or non-termination.

The semantics of commands C�c�: P(V →I) →P(V →I) defines a transfer function for commands:

![Formula, read automatically: C�V := e�X = {ρ\[V �→v\] \| ρ ∈X, v ∈E�e�ρ} (4.20) def C�e ▷◁0�X = {ρ \| ρ ∈X, ∃v ∈E�e�ρ, v ▷◁0} (4.21) def](images/04a813baefbc.webp)

This is a complete join morphism: C�c�X = �ρ∈X C�c�{ρ}.

Note that:

C�x := 1/0�X = ∅ (4.22)

C�1/0 \< 1�X = ∅ (4.23) where ∅models run-time error or non-termination. Also,

C�\[2, 2\] \> 0�X = X (4.24)

The semantics of programs P�(L, e, x, A)�: L →P(V →I) computes the most precise invariant at each program point ℓ∈L.

This is the smallest solution of a recursive equation system (Xℓ)ℓ∈L:

Xe = (given initial state) (4.25)

![Formula, read automatically: Xℓ̸=e = �](images/87fd14067033.webp)

(ℓ′,c,ℓ)∈A C�c�Xℓ′ (transfer function) (4.26)

By Tarski’s Theorem, this smallest solution exists and is unique. The domain D = (P(V →I), ⊆, ∪, ∩, ∅, (V →I)) is a complete lattice, and each

![Formula, read automatically: def](images/f890509baf1b.webp)

![Formula, read automatically: Mℓ: Xℓ�→�(ℓ′,c,ℓ)∈A C�c�Xℓ′ is monotonic in D.](images/fcc87ca5c6b1.webp)

Therefore, the solution is the least fixpoint of (Mℓ)ℓ∈L.

#### 4.3.2 Resolution

Resolution by increasing iterations:

![Formula, read automatically: • • X0 def • X0 def e = Xe ℓ̸=e = ∅](images/62bd739ca4bd.webp)

(4.27)

![Formula, read automatically: • • Xn+1 def • Xn+1 def e = Xe ℓ̸=e = �(ℓ′,c,ℓ)∈A C�c�Xn ℓ′](images/600a6af680d2.webp)

(4.28)

This converges in ω iterations to a least solution because each C�c�is continuous in the CPO D (by the Kleene-Knaster-Tarski theorem).

#### 4.3.3 Resolution Example

For our example program, we get the following equation system:

![Formula, read automatically: • • • • • • • • • • •](images/4a2c6b38dba0.webp)

X1 = ({X, Y} →Z)

X2 = C�X := \[0, 10\]�X1

X3 = C�Y := 100�X2 ∪C�Y := Y + 10�X5 (4.29)

X4 = C�X ≥0�X3

![Formula, read automatically: • • • • • • • • •](images/d7fa68894dc4.webp)

X5 = C�X := X −1�X4

- X6 = C�X \< 0�X3

After iteration, the loop invariant is:

X3 = {ρ \| ρ(X) ∈\[0, 10\], 10ρ(X) + ρ(Y) ∈\[100, 200\] ∩10Z} (4.30)

#### 4.3.4 Limit to Automation

We would like to perform automatic numerical invariant discovery, but face theoretical and practical problems:

- Elements of P(V →I) are not computer-representable
- Transfer functions C�c�, C�c�are not computable
- Lattice iterations in P(V →I) are transfinite
- Finding the best invariant is an undecidable problem

Note that even when I is finite, a concrete analysis is not tractable:

- Representing elements in P(V →I) in extension is expensive
- Computing C�c�, C�c�explicitly is expensive
- The lattice P(V →I) has a large height ( many iterations)

### 4.4 Abstraction

#### 4.4.1 Numerical Abstract Domains

A numerical abstract domain is given by:

- A subset of P(V →I) (a set of environment sets)
- Together with a machine encoding
- Effective and sound abstract operators
- An iteration strategy ensuring convergence in finite time

**Numerical Abstract Domain Examples**

Abstract domains can be classified by their expressiveness:

signs congruencesintervals non-relational relational linear equalities octagons polyhedra

Figure 4.2: Hierarchy of numerical abstract domains

**Representation**

An abstract domain is given by:

- A set D♯of machine-representable abstract values
- A partial order (D♯, ⊑, ⊥♯, ⊤♯) relating the amount of information given by abstract values
- A concretization function γ : D♯→P(V →I) giving a concrete meaning to each abstract element

Required algebraic properties:

- γ should be monotonic for ⊑: X♯⊑Y ♯⇒γ(X♯) ⊆γ(Y ♯)
- γ(⊥♯) = ∅

![Formula, read automatically: • γ(⊤♯) = V →I](images/ebc77eedef08.webp)

Note: γ need not be one-to-one.

**Abstract Operators**

We require:

- Sound, effective, abstract transfer functions C♯�c�, C♯�c�for all commands c
- Sound, effective, abstract set operators ⊔♯, ⊓♯
- An algorithm to decide the ordering ⊑

Soundness criterion: F ♯is a sound abstraction of a n-ary operator F if:

![Formula, read automatically: ∀X♯ n ∈D♯, F(γ(X♯ 1, . . . , X♯ 1), . . . , γ(X♯ n)) ⊆γ(F ♯(X♯ n)) 1, . . . , X♯ (4.31)](images/ecd6edddf73e.webp)

This concerns both semantic and algorithmic aspects.

#### 4.4.2 Abstract Semantics

The abstract semantic equation system is:

![Formula, read automatically: X♯: L →D♯](images/b7915c2e4df7.webp)

(4.32)

![Formula, read automatically: X♯ e ℓ⊒ �♯ �X♯](images/5d8e86813f83.webp)

if ℓ= e (where Xe ⊆γ(X♯ e)) (4.33)

![Formula, read automatically: (ℓ′,c,ℓ)∈A C♯�c�X♯](images/5ad7c347a912.webp)

ℓ′ if ℓ̸ = e (abstract transfer function)

**Soundness Theorem:** Any solution (X♯ ℓ)ℓ∈L is a sound over-approximation of the concrete collecting semantics:

![Formula, read automatically: ∀ℓ∈L, γ(X♯ ℓ) ⊇Xℓ](images/3a9a7f5f48cc.webp)

(4.34) where Xℓis the smallest solution of

![Formula, read automatically: �Xe](images/2b2a3f38f4f5.webp)

given (4.35)

![Formula, read automatically: Xℓ= �(ℓ′,c,ℓ)∈A C�c�Xℓ′ if ℓ̸ = e](images/20821dda3ac7.webp)

#### 4.4.3 Iteration Strategy

To effectively solve the abstract system, we require:

- An iteration ordering on abstract equations (which equation(s) are applied at a given iteration)
- A widening operator ∇to speed up the convergence, if there are infinite strictly increasing chains in D♯ ∇: (D♯× D♯) →D♯is a widening if:
- It is sound: γ(X♯) ∪γ(Y ♯) ⊆γ(X♯∇Y ♯)
- It enforces termination: ∀sequence (Y ♯ i )i∈N the sequence X♯ 0 , 0 = Y ♯

![Formula, read automatically: X♯ i ∇Y ♯](images/797a3c992135.webp)

i+1 = X♯ i+1 stabilizes in finite time: ∃n \< ω, X♯ n (note:

n+1 = X♯ ∃n, ∀m ≤n, X♯ m is not required) m+1 = X♯

#### 4.4.4 Abstract Analysis

W ⊆L is a set of widening points if every CFG cycle has a point in W.

Forward analysis:

X♯0 def e given, such that Xe ⊆γ(X♯

![Formula, read automatically: e = X♯](images/4614b9668464.webp)

e) (4.36)

![Formula, read automatically: X♯0 def ℓ̸=e = ⊥♯](images/b90b285c3092.webp)

(4.37)

![Formula, read automatically: X♯n+1 def • ℓ = • • X♯ • e • (ℓ′,c,ℓ)∈A C♯�c�X♯n • ℓ∇�♯ • X♯n (ℓ′,c,ℓ)∈A C♯�c�X♯n](images/82b2e4a06dfd.webp)

if ℓ= e

![Formula, read automatically: �♯ ℓ′ if ℓ/∈W, ℓ̸ = e (4.38) ℓ′ if ℓ∈W, ℓ̸ = e](images/99ca78a9f61d.webp)

Termination: for some ω, ∀ℓ, X♯ω+1 ℓ

![Formula, read automatically: ℓ = X♯ω Soundness: ∀ℓ∈L, Xℓ⊆γ(X♯ω](images/8d3b56b7fb91.webp)

ℓ)

This can be refined by decreasing iterations with narrowing △(presented later).

Here, we apply every equation at each step, but other iteration schemes are possible (worklist, chaotic iterations).

#### 4.4.5 Exact and Best Abstractions

![Formula, read automatically: γ →](images/c55fe4b779d2.webp)

Galois connection: (D, ⊆) ←α (D♯, ⊑)

![Formula, read automatically: α, γ monotonic and ∀X, Y ♯, α(X) ⊑Y ♯⇔X ⊆γ(Y ♯)](images/70d52c7143a2.webp)

This implies elements X have a best abstraction: α(X), and operators

F have a best abstraction: F ♯= α ◦F ◦γ.

Sometimes, no α exists:

- {γ(Y ♯) \| X ⊆γ(Y ♯)} has no greatest lower bound
- Abstract elements with the same γ have no best representation
- α ◦F ◦γ may still be defined for some F (partial α)

Concretization-based optimality:

- Sound abstraction: γ ◦F ♯⊇F ◦γ
- Exact abstraction: γ ◦F ♯= F ◦γ

```
• Optimal abstraction: γ(X♯) minimal in {γ(Y ♯) | X ⊆γ(Y ♯)}
```

### 4.5 Non-Relational Domains

Non-relational domains ”forget” all relationships between variables. They cannot distinguish between sets with the same variable projections.

#### 4.5.1 Value Abstraction

The idea is to start from an abstraction of values P(I).

A numerical value abstract domain consists of:

- B♯abstract values, machine-representable
- γb : B♯→P(I) concretization
- ⊑b partial order
- ⊥♯ b represent ∅and I

![Formula, read automatically: b, ⊤♯](images/47f57bfa29e1.webp)

- ⊔♯ b abstractions of ∪and ∩

![Formula, read automatically: b, ⊓♯](images/419b115c47ab.webp)

- ∇b extrapolation operator (widening)
- αb : P(I) →B♯abstraction (optional)

**Derived Abstract Domain**

We define D♯def

![Formula, read automatically: = (V →(B♯\\ {⊥♯ b})) ∪{⊥♯}](images/3c5fb4f968c1.webp)

This is a point-wise extension: X♯∈D♯is a vector of elements in B♯ (e.g., using arrays of size \|V\|) with a smashed ⊥♯(to avoid redundant representations of ∅).

Definitions on D♯derived from B♯:

![Formula, read automatically: �∅ if X♯= ⊥♯ {ρ \| ∀V, ρ(V ) ∈γb(X♯(V ))} otherwise](images/00b86550f51f.webp)

![Formula, read automatically: γ(X♯) def](images/cd0bef066ff3.webp)

= (4.39)

![Formula, read automatically: def �⊥♯](images/8212f15039c9.webp)

if X = ∅ α(X) = (4.40)

V.αb({ρ(V ) \| ρ ∈X}) otherwise

![Formula, read automatically: ⊤♯def b = V.⊤♯](images/614d91049483.webp)

(4.41)

![Formula, read automatically: X♯⊑Y ♯def ⇔X♯= ⊥♯∨(X♯, Y ♯̸ = ⊥♯∧∀V, X♯(V ) ⊑b Y ♯(V )) (4.42)](images/fad5a4c022c6.webp)

![Formula, read automatically: X♯⊔♯Y ♯def • = • X♯ • Y ♯ • • V.X♯(V ) ⊔♯ if X♯= ⊥♯](images/c9b82a8c977e.webp)

if Y ♯= ⊥♯ (4.43) b Y ♯(V ) otherwise

![Formula, read automatically: X♯∇Y ♯def • = • X♯ • Y ♯ •](images/a19509edc7db.webp)

![Formula, read automatically: if X♯= ⊥♯ if Y ♯= ⊥♯](images/703c632499ec.webp)

(4.44)

- V.X♯(V )∇bY ♯(V ) otherwise

![Formula, read automatically: X♯⊓♯Y ♯def • = • ⊥♯ • ⊥♯ • • V.X♯(V ) ⊓♯ if X♯= ⊥♯or Y ♯= ⊥♯ if ∃V, X♯(V ) ⊓♯ b Y ♯(V ) = ⊥♯](images/26ee788c63c7.webp)

b (4.45) b Y ♯(V ) otherwise

**Cartesian Abstraction**

Non-relational domains ”forget” all relationships between variables. This can be formalized with the Cartesian abstraction:

Upper closure operator ρc : P(V →I) →P(V →I):

![Formula, read automatically: ρc(X) = {ρ ∈V →I \| ∀V ∈V, ∃ρ′ ∈X, ρ(V ) = ρ′(V )} (4.46) def](images/f974f14be0e7.webp)

A domain is non-relational if ρ◦γ = γ, i.e., it cannot distinguish between

X and X′ if ρc(X) = ρc(X′).

![Formula, read automatically: Example: ρc({(X, Y ) \| X ∈{0, 2}, Y ∈{0, 2}, X + Y ≤2}) = {0, 2} × {0, 2}](images/d43a064ff8ce.webp)

**Generic Non-Relational Abstract Assignments**

Given sound abstract versions in B♯of all arithmetic operators:

![Formula, read automatically: \[c, c′\]♯ b : {x \| c ≤x ≤c′} ⊆γb(\[c, c′\]♯](images/1ba68006d5f1.webp)

b) (4.47)

![Formula, read automatically: −♯ b : {−x \| x ∈γb(X♯ b)} ⊆γb(−♯ b) bX♯](images/3580edee85bd.webp)

(4.48) +♯

![Formula, read automatically: b : {x + y \| x ∈γb(X♯ b), y ∈γb(Y ♯ b )} ⊆γb(X♯ b Y ♯](images/9622aca4effe.webp)

b +♯ b ) (4.49)

![Formula, read automatically: . . .](images/025e75a2b355.webp)

(4.50)

We can define an abstract semantics of expressions E♯�e�: D♯→B♯:

![Formula, read automatically: E♯�e�⊥♯def b = ⊥♯](images/f45099563f2d.webp)

(4.51)

![Formula, read automatically: If X♯̸ = ⊥♯:](images/d71e592dfbab.webp)

![Formula, read automatically: E♯�\[c, c′\]�X♯def b = \[c, c′\]♯](images/6f5e403b4df4.webp)

(4.52)

![Formula, read automatically: E♯�V �X♯def](images/1fa47f300d35.webp)

= X♯(V ) (4.53)

![Formula, read automatically: E♯�−e�X♯def bE♯�e�X♯ = −♯](images/e235b2abd3c7.webp)

(4.54)

![Formula, read automatically: E♯�e1 + e2�X♯def = E♯�e1�X♯+♯ b E♯�e2�X♯](images/4cc1f7b315d5.webp)

(4.55)

![Formula, read automatically: . . .](images/138e469ae8b1.webp)

(4.56)

We can then define an abstract assignment:

![Formula, read automatically: �⊥♯ if V ♯ b b = ⊥♯](images/bb200ad579c1.webp)

![Formula, read automatically: C♯�V := e�X♯def X♯\[V �→V ♯](images/6baf3fa6bb9c.webp)

= (4.57) b \] otherwise where V ♯

![Formula, read automatically: b = E♯�e�X♯](images/c8a04b6c2941.webp)

Using a Galois connection (αb, γb), we can define best abstract arithmetic operators:

![Formula, read automatically: \[c, c′\]♯ def b = αb({x \| c ≤x ≤c′})](images/35b985f5b2ab.webp)

(4.58)

![Formula, read automatically: −♯ b = αb({−x \| x ∈γ(X♯ bX♯ def](images/60dc5c2555b1.webp)

b)}) (4.59)

![Formula, read automatically: X♯ b Y ♯ = αb({x + y \| x ∈γ(X♯ b +♯ b def b), y ∈γ(Y ♯](images/aea77e8bde9c.webp)

b )}) (4.60)

![Formula, read automatically: . . .](images/7f86f1542336.webp)

(4.61)

Note: in general, E♯�e�is less precise than αb ◦E�e�◦γ. For example, with e = V −V and γb(X♯(V )) = \[0, 1\], we have E♯�V −V �X♯= \[−1, 1\] while E�V −V �γb(X♯(V )) = \[0, 0\].

Simple Signs⊤

Extended Signs ≤0 ≥0 ≤0 ≥0

![Image on page 57, not described yet](images/4a527773ac9f.webp)

= 0 \< 0 \> 0 = 0 \< 0 \> 0 = 0 ⊥ ⊥

Figure 4.3: Sign lattices

#### 4.5.2 The Sign Domain

The sign domain tracks whether values are positive, negative, or zero. There are two variants:

The extended sign domain is a refinement of the simple sign domain. The diagram implicitly defines ⊔♯and ⊓♯as the least upper bound and greatest lower bound for ⊑.

**Operations on Simple Signs**

Abstraction α forms a Galois connection between B♯and P(I):

![Formula, read automatically: • • • • • • •](images/e5ad339660e6.webp)

⊥♯ b if S = ∅ = 0 if S = {0}

![Formula, read automatically: def •](images/6935954912db.webp)

αb(S) =

![Formula, read automatically: ≤0 else if ∀s ∈S, s ≤0 ≥0 else if ∀s ∈S, s ≥0](images/2a3993bf9630.webp)

(4.62)

![Formula, read automatically: • • • • • • • ⊤♯](images/e21740a1dce4.webp)

b otherwise

Derived abstract arithmetic operators:

- = 0 if c = 0

![Formula, read automatically: c♯ def b = αb({c}) = • \< 0 if c \< 0](images/bcf38bedcaf0.webp)

(4.63)

![Formula, read automatically: • • \> 0 if c \> 0](images/2ee37f3ca269.webp)

![Formula, read automatically: ⊥♯ b if X♯or Y ♯= ⊥♯ b](images/0b4597b5d2b6.webp)

![Formula, read automatically: • • • • • • • •](images/cc166ff86167.webp)

= 0 if X♯= Y ♯== 0

![Formula, read automatically: X♯+♯ = αb({x + y \| x ∈γb(X♯), y ∈γb(Y ♯)}) = b Y ♯def](images/7121cd612c12.webp)

≤0 else if X♯and Y ♯∈{= 0, ≤0}

![Formula, read automatically: • • • • • • •](images/9ac64a735cdf.webp)

≥0 else if X♯and Y ♯∈{= 0, ≥0} ⊤♯ b otherwise (4.64)

**Abstract Test Examples**

![Formula, read automatically: �X♯\[X �→= 0\] if X♯(X) ∈{= 0, ≤0, ≥0, ⊤♯](images/cb2904b358d2.webp)

b} (4.65)

![Formula, read automatically: C♯�X = 0�X♯def ⊥♯](images/195dfa01a180.webp)

= otherwise �C♯�X = 0�X♯ if c = 0

![Formula, read automatically: C♯�X −c = 0�X♯def X♯](images/d3ebae93fc17.webp)

= (4.66) otherwise �C♯�X = 0�X♯ if X♯(Y ) ∈{= 0, ≤0, ≥0} (4.67)

![Formula, read automatically: C♯�X −Y = 0�X♯def X♯](images/216a6dda79fb.webp)

= otherwise

![Formula, read automatically: ⊓♯ �C♯�Y = 0�X♯ if X♯(X) ∈{= 0, ≤0, ≥0} X♯](images/8e88c940ff11.webp)

otherwise (4.68)

Other cases: C♯�expr ▷◁0�X♯def = X♯is always a sound abstraction.

**Simple Sign Analysis Example**

Example analysis using the simple sign domain:

```
X:=0;
while X<40 do
    X:=X+1
done
```

Program rewritten as a control flow graph:

With the sign domain, the iterations will produce the following:

After several iterations, we derive that at program point 2, X ≥0.

#### 4.5.3 The Constant Domain

The constant domain tracks when variables have specific constant values.

The lattice is flat but infinite:

![Formula, read automatically: B♯= I ∪{⊤♯ b} b, ⊥♯](images/00dc5b2d9a45.webp)

(4.69)

![Image on page 59, not described yet](images/2012c5b3c03a.webp)

X := 0

X ≥40

![Image on page 59, not described yet](images/a932ad01ca06.webp)

Table 4.1: Sign domain iterations

**Operations on Constants**

Abstraction α forms a Galois connection:

![Formula, read automatically: αb(S) = • c if S = {c} def • b • ⊥♯ if S = ∅ • • ⊤♯](images/fe2c10752b16.webp)

(4.70) b otherwise

Derived abstract arithmetic operators:

![Formula, read automatically: c♯ def b = c](images/b3b03565cefc.webp)

(4.71)

![Formula, read automatically: γ(X♯) +♯ = • ⊤♯ b γ(Y ♯) def • b • ⊥♯ if X♯or Y ♯= ⊥♯ •](images/7deaf8f2a3d1.webp)

b b else if X♯or Y ♯= ⊤♯ b (4.72)

- X♯+ Y ♯ otherwise

![Formula, read automatically: • • • •](images/2060012be968.webp)

![Formula, read automatically: ⊥♯ b if X♯or Y ♯= ⊥♯ b](images/fba33094fca9.webp)

else if X♯or Y ♯= 0

![Formula, read automatically: γ(X♯) ×♯ = • b γ(Y ♯) def •](images/2a1bfdb9cac9.webp)

0 (4.73) ⊤♯ b else if X♯or Y ♯= ⊤♯

![Formula, read automatically: • • • • •](images/97b386e3f621.webp)

b

X♯× Y ♯ otherwise ⊤

![Formula, read automatically: . . . −99 −1 0 1 99 . . . ⊥](images/e73eefa78b76.webp)

Figure 4.4: Constant domain lattice

**Abstract Test Examples**

![Formula, read automatically: �⊥♯ if X♯(X) /∈{c, ⊤♯](images/ae986df0dec8.webp)

b} (4.74)

C♯�X −c = 0�X♯def X♯\[X �→c\] otherwise =

![Formula, read automatically: �C♯�X −(X♯(Y ) + c) = 0�X♯ if X♯(Y ) /∈{⊥♯ b} b, ⊤♯](images/1953b145792f.webp)

![Formula, read automatically: C♯�X −Y −c = 0�X♯def X♯](images/a7ad0d752d93.webp)

= otherwise (4.75)

![Formula, read automatically: ⊓♯ �C♯�Y −(X♯(X) −c) = 0�X♯ if X♯(X) /∈{⊥♯ b} b, ⊤♯ X♯](images/fd7d2366b06c.webp)

otherwise (4.76)

**Constant Analysis Example**

B♯has finite height, so the iterations (X♯i ℓ) converge in finite time (even though B♯is infinite).

Analysis example:

```
X:=0; Y:=10;
while X<100 do
    Y:=Y-3;
    X:=X+Y;
    Y:=Y+3
done
```

The constant analysis finds, at the point marked •, the invariant:

![Formula, read automatically: �X = ⊤♯ b](images/e61a45bde807.webp)

(4.77)

Y = 7

Note: the analysis can find constants that do not appear syntactically in the program.

#### 4.5.4 The Interval Domain

The interval domain tracks ranges of possible values for each variable. It was introduced by \[**?**\].

![Formula, read automatically: B♯def = {\[a, b\] \| a ∈I ∪{−∞}, b ∈I ∪{+∞}, a ≤b} ∪{⊥♯](images/7255be147400.webp)

b} (4.78)

The partial ordering is:

![Formula, read automatically: \[a, b\] ⊑b \[c, d\] ⇔a ≤c and b ≤d def](images/3e5546413f8e.webp)

(4.79)

The least upper bound and greatest lower bound are:

![Formula, read automatically: \[a, b\] ⊔♯ def](images/38589096f762.webp)

b \[c, d\] = \[min(a, c), max(b, d)\] (4.80) �\[max(a, c), min(b, d)\] if max(a, c) ≤min(b, d)

![Formula, read automatically: \[a, b\] ⊓♯ def b \[c, d\] = ⊥♯](images/d463b0a1ac1e.webp)

(4.81) otherwise b

The top element is ⊤♯ def b = \[−∞, +∞\].

Note: intervals are open at infinite bounds +∞, −∞.

**Interval Abstract Arithmetic Operators**

![Formula, read automatically: \[c, c′\]♯ def b = \[c, c′\]](images/0b304a7a57f3.webp)

(4.82)

![Formula, read automatically: −♯ def b\[a, b\] = \[−b, −a\]](images/88309036649a.webp)

(4.83)

![Formula, read automatically: \[a, b\] +♯ def b \[c, d\] = \[a + c, b + d\]](images/308f8609dc50.webp)

(4.84)

![Formula, read automatically: \[a, b\] −♯ def b \[c, d\] = \[a −d, b −c\]](images/d2ab297bd76a.webp)

(4.85)

![Formula, read automatically: \[a, b\] ×♯ def b \[c, d\] = \[min(ac, ad, bc, bd), max(ac, ad, bc, bd)\] (4.86)](images/0f3a9c188475.webp)

Division requires special care to handle division by zero:

![Formula, read automatically: • • • • • • • •](images/0079445e3d35.webp)

![Formula, read automatically: ⊥♯ b](images/fab3bff7e2ed.webp)

if c = d = 0

![Formula, read automatically: \[min(a/c, a/d, b/c, b/d), else if 0 ≤c max(a/c, a/d, b/c, b/d)\] \[−b, −a\]/♯ b\[−d, −c\]](images/85d2887753a4.webp)

![Formula, read automatically: \[a, b\]/♯ def b\[c, d\] =](images/608d88813933.webp)

(4.87)

![Formula, read automatically: • • • • • • •](images/a210528d0a1b.webp)

else if d ≤0

![Formula, read automatically: (\[a, b\]/♯ b (\[a, b\]/♯](images/ecd39620224a.webp)

b\[c, 0\]) ⊔♯ b\[0, d\]) otherwise where ±∞× 0 = 0, 0/0 = 0, ∀x, x/ ± ∞= 0, ∀x \> 0, x/0 = +∞,

![Formula, read automatically: ∀x \< 0, x/0 = −∞.](images/3b422ca95c40.webp)

Operators are strict: −♯ b = ⊥♯ b ⊥♯ b, etc.

![Formula, read automatically: b⊥♯ b, \[a, b\] +♯ b = ⊥♯](images/dbf32a56771f.webp)

**Interval Abstract Tests**

If X♯(X) = \[a, b\] and X♯(Y ) = \[c, d\], we can define:

![Formula, read automatically: �⊥♯ if a \> c](images/4c19adfe343f.webp)

C♯�X −c ≤0�X♯def X♯\[X �→\[a, min(b, c)\]\] otherwise (4.88) =

![Formula, read automatically: �⊥♯ if a \> d](images/6ecb6797ec65.webp)

![Formula, read automatically: C♯�X −Y ≤0�X♯def X♯\[X �→\[a, min(b, d)\], Y �→\[max(c, a), d\]\] otherwise](images/fda988f26d73.webp)

= (4.89)

![Formula, read automatically: C♯�e ▷◁0�X♯def](images/348b531ca908.webp)

= X♯otherwise (4.90)

Note: fallback operators C♯�e ▷◁0�X♯= X♯and C♯�X := e�X♯=

![Formula, read automatically: X♯\[X �→⊤♯](images/a168e0639f81.webp)

b\] are always sound.

**Generic Non-Relational Abstract Test**

A more sophisticated approach associates an abstract value in B♯to each expression node using two traversals of the expression tree:

- First, a bottom-up evaluation using forward operators ⊙♯ b
- Apply ▷◁0♯ b to the root
- Then, a top-down refinement using backward operators ⊙♯ b

For each expression leaf, we get an abstract value V ♯ b :

- For a variable V , replace X♯(V ) with X♯(V ) ⊓♯ b

![Formula, read automatically: b V ♯](images/520dc9900cc9.webp)

- For a constant \[c, c′\], check that \[c, c′\]♯ b V ♯ b

![Formula, read automatically: b ⊓♯ b̸ = ⊥♯](images/bf962acd3fa3.webp)

Return ⊥♯if some ⊓♯ b returns ⊥♯

![Formula, read automatically: bV ♯](images/3e00ffe4f4f2.webp)

b.

This approach can be refined further with local iterations.

**Interval Test Example**

Example: C♯�X + Y −Z ≤0�X♯with X♯= {X �→\[0, 10\], Y �→\[2, 10\], Z �→ \[3, 5\]}

Bottom-up evaluation:

X �→\[0, 10\] (4.91)

Y �→\[2, 10\] (4.92)

X + Y �→\[2, 20\] (4.93)

Z �→\[3, 5\] (4.94) (X + Y ) −Z �→\[−3, 17\] (4.95)

Test ≤0: \[−3, 17\] ∩\[−∞, 0\] = \[−3, 0\]

Top-down backward refinement:

![Formula, read automatically: (X + Y ) −Z �→\[−3, 0\]](images/a4524612e7ff.webp)

(4.96)

Z �→\[3, 5\] (4.97)

X + Y �→\[3 −0, 5 −(−3)\] = \[3, 8\] (4.98)

X �→\[0, 3\] (4.99)

Y �→\[2, 5\] (4.100)

**Interval Widening**

Widening on non-relational domains extends a value widening ∇b : B♯×B♯→ B♯point-wise:

![Formula, read automatically: X♯∇Y ♯def = V.(X♯(V )∇bY ♯(V ))](images/92f716bf032e.webp)

(4.101)

Interval widening example:

![Formula, read automatically: ⊥♯ = X♯ b∇bX♯def](images/37e13a8805d3.webp)

(4.102)

![Formula, read automatically: \[a, b\]∇b\[c, d\] = def �a if a ≤c �b if b ≥d](images/116871c8f7ba.webp)

−∞ otherwise , +∞ otherwise (4.103)

Unstable bounds are set to ±∞.

**Analysis with Widening Example**

Analysis example with widening points W = {2}:

```
X:=0;
while X<40 do
    X:=X+1
done
```

![Image on page 63, not described yet](images/e631c6065484.webp)

Table 4.2: Interval analysis with widening

More precisely, at the widening point:

![Formula, read automatically: X♯1](images/ee7fd18ddf10.webp)

2 = ⊥♯∇b(\[0, 0\] ⊔♯ b ⊥♯) = ⊥♯∇b\[0, 0\] = \[0, 0\] (4.104)

![Formula, read automatically: X♯2](images/57cf830c9057.webp)

2 = \[0, 0\]∇b(\[0, 0\] ⊔♯ b ⊥♯) = \[0, 0\]∇b\[0, 0\] = \[0, 0\] (4.105)

![Formula, read automatically: X♯3](images/ce98fbd29bc6.webp)

2 = \[0, 0\]∇b(\[0, 0\] ⊔♯ b \[1, 1\]) = \[0, 0\]∇b\[0, 1\] = \[0, +∞) (4.106)

![Formula, read automatically: X♯4](images/a8df2cc4f17e.webp)

2 = \[0, +∞)∇b(\[0, 0\] ⊔♯ b \[1, 40\]) = \[0, +∞)∇b\[0, 40\] = \[0, +∞) (4.107)

Note that the most precise interval abstraction would be X ∈\[0, 40\] at point 2, and X = 40 at point 4.

**Narrowing**

Using a widening makes the analysis less precise. Some precision can be retrieved using a narrowing operator △.

Definition: A narrowing △is a binary operator D♯×D♯→D♯such that:

![Formula, read automatically: • (X♯⊓♯Y ♯) ⊑(X♯△Y ♯) ⊑X♯](images/e5c80c407779.webp)

i ) defined by Y ♯ def

- For all sequences (X♯ i ), the decreasing sequence (Y ♯ 0 =

X♯ i+1 = Y ♯ i+1 is stationary

![Formula, read automatically: 0, Y ♯ def i △X♯](images/f3bd1017fbf3.webp)

This is not the dual of a widening!

Examples of narrowing:

- Trivial narrowing: X♯△Y ♯def

![Formula, read automatically: = X♯](images/a6cead1e75e4.webp)

- Finite-time intersection narrowing:

![Formula, read automatically: �X♯i ⊓♯Y ♯ if i ≤N X♯i if i \> N](images/b3cbb1763b65.webp)

![Formula, read automatically: X♯i△Y ♯def](images/efe2fa0b9a19.webp)

= (4.108)

- Interval narrowing:

![Formula, read automatically: \[a, b\]△b\[c, d\] = def �c if a = −∞ �d if b = +∞](images/45afbffb22c0.webp)

a otherwise , b otherwise (4.109)

Point-wise extension to D♯: X♯△Y ♯def

![Formula, read automatically: = V.(X♯(V )△bY ♯(V ))](images/424a4a34f402.webp)

**Iterations with Narrowing**

Let X♯ ℓbe the result after widening stabilization:

![Formula, read automatically: X♯ ℓ⊒ �♯ �⊤♯](images/73f217d813e3.webp)

if ℓ= e (4.110)

![Formula, read automatically: (ℓ′,c,ℓ)∈A C♯�c�X♯ ℓ′ if ℓ̸ = e](images/a5d66bddbd18.webp)

The following sequence is computed:

![Formula, read automatically: Y ♯0 def ℓ ℓ = X♯](images/185ecc6e1712.webp)

(4.111)

![Formula, read automatically: Y ♯i+1 def • ℓ = • • ⊤♯ • • (ℓ′,c,ℓ)∈A C♯�c�Y ♯i • ℓ△�♯ • Y ♯i (ℓ′,c,ℓ)∈A C♯�c�Y ♯i](images/087111aae6db.webp)

if ℓ= e �♯ ℓ′ if ℓ/∈W (4.112)

![Formula, read automatically: ℓ′ if ℓ∈W](images/f0c9974a06ac.webp)

The sequence (Y ♯i ℓ) is decreasing and converges in finite time, and all

![Formula, read automatically: (Y ♯i](images/f70744e90344.webp)

ℓ) are solutions of the abstract semantic system.

**Analysis with Narrowing Example**

Example with W = {2}:

```
X:=0;
while X<40 do
    X:=X+1
done
```

![Image on page 65, not described yet](images/1ed199810837.webp)

Table 4.3: Interval analysis with narrowing

Narrowing at point 2 gives:

![Formula, read automatically: Y ♯1](images/d1cc7fcc7db5.webp)

2 = \[0, +∞)△b(\[0, 0\] ⊔♯ b \[1, 40\]) = \[0, +∞)△b\[0, 40\] = \[0, 40\] (4.113)

![Formula, read automatically: Y ♯2](images/a8228169dd20.webp)

2 = \[0, 40\]△b(\[0, 0\] ⊔♯ b \[1, 40\]) = \[0, 40\]△b\[0, 40\] = \[0, 40\] (4.114)

Then Y ♯2 2 : X ∈\[0, 40\] gives Y ♯3 4 : X = 40.

We’ve found the most precise invariants!

**Improving Widening**

Widening can sometimes lead to imprecise results. For example:

```
X:=40;
while X<>0 do
    X:=X-1
done
```

The interval domain with standard widening cannot prove that X ≥0 at the loop point, while the simpler sign domain can! This happens because the interval widening jumps immediately to \[−∞, 40\].

We can improve the interval widening to check the stability of specific values like 0:

![Formula, read automatically: \[a, b\]∇′b\[c, d\] def • = • 0 if 0 ≤c \< a , • • a if a ≤c • b if b ≥d •](images/2b859d9330d6.webp)

- 0 if 0 ≥b \> d (4.115)
- −∞ otherwise •
- +∞ otherwise

This extended widening checks the stability of 0, enhancing precision in many practical cases.

**Widening with Thresholds**

Another approach is to use widening with thresholds. Given a finite set T of thresholds containing +∞and −∞:

![Formula, read automatically: \[a, b\]∇T def b \[c, d\] = �a if a ≤c �b](images/2c2b92b2d8f7.webp)

![Formula, read automatically: if b ≥d](images/acac95c308cf.webp)

max{x ∈T \| x ≤c} otherwise , min{x ∈T \| x ≥d} otherwise (4.116)

The widening tests thresholds and stops at the first stable bound in T. This approach is useful when:

- It’s easy to find a ”good” set T (e.g., array bound-checking, arithmetic overflow checking)
- An over-approximation of the bound is sufficient

But it only works if some non-∞bound in T is stable.

#### 4.5.5 The Congruence Domain

The congruence domain tracks whether variables have values that satisfy congruence properties (e.g., being even, odd, or congruent to some value modulo some number).

The domain is:

![Formula, read automatically: B♯def = {(aZ + b) \| a ∈N, b ∈Z} ∪{⊥♯ b}](images/c863d62ff88d.webp)

(4.117)

Where aZ+b is the congruence class of b modulo a, i.e., x ∈aZ+b when a divides x −b.

The partial order is:

![Formula, read automatically: (aZ + b) ⊑b (a′Z + b′) def](images/72a90dc1edc7.webp)

⇔a′/a and b ≡b′\[a′\] (4.118)

Where a/a′ means a divides a′, and b ≡b′\[a′\] means b is congruent to b′ modulo a′.

The top element is ⊤♯ def b = (1Z + 0).

This lattice satisfies the Ascending Chain Condition (ACC) but not the

Descending Chain Condition (DCC).

**Congruence Operators**

Abstract arithmetic operators:

![Formula, read automatically: \[c, c′\]♯ def b = ⊤♯ �0Z + c if c = c′](images/b50c96e4b6f1.webp)

(4.119) b otherwise

![Formula, read automatically: −♯ b(aZ + b) def](images/ba2f7181879c.webp)

= aZ + (−b) (4.120) (aZ + b) +♯

![Formula, read automatically: b (a′Z + b′) def](images/0ec054e3f3cf.webp)

= (a ∧a′)Z + (b + b′) (4.121)

![Formula, read automatically: (aZ + b) −♯ b (a′Z + b′) def = (a ∧a′)Z + (b −b′)](images/9f0819b20ef2.webp)

(4.122)

![Formula, read automatically: (aZ + b) ×♯ b (a′Z + b′) def = (aa′ ∧ab′ ∧a′b)Z + bb′](images/7048ba383535.webp)

(4.123)

Division is more complex and not always optimal.

**Congruence Analysis Example**

Example:

```
X:=0; Y:=2;
while X<40 do
    X:=X+2;
    if X<5 then Y:=Y+18 fi;
    if X>8 then Y:=Y-30 fi
done
```

We find the loop invariant:

![Formula, read automatically: �X ∈2Z](images/9eb7f1c8a242.webp)

(4.124)

Y ∈6Z + 2

This shows that Y is always congruent to 2 modulo 6, which is the greatest common divisor of 18 and 30.

### 4.6 Reduced Products of Domains

#### 4.6.1 Non-Reduced Product of Domains

Product representation: Cartesian product D♯ 1 and D♯ 1×2 of D♯ 2:

![Formula, read automatically: D♯ def 1 × D♯](images/4eadd49ef16c.webp)

1×2 = D♯ 2 (4.125) γ1×2(X♯ 2) = γ1(X♯ 2)

![Formula, read automatically: 1, X♯ def 1) ∩γ2(X♯](images/3943df3626b1.webp)

(4.126)

![Formula, read automatically: def](images/dedae1c00ec6.webp)

α1×2(X) = (α1(X), α2(X)) (4.127) (X♯ 2) ⊑1×2 (Y ♯ 2 ) ⇔X♯ 1 and X♯ 2

![Formula, read automatically: 1, X♯ 1 , Y ♯ def 1 ⊑1 Y ♯ 2 ⊑2 Y ♯ (4.128)](images/ea45c23c815b.webp)

Abstract operators are performed in parallel on both components:

![Formula, read automatically: (X♯ 2) ⊔♯ 1 , Y ♯ = (X♯ 1 Y ♯ 2 ⊔♯ 2 ) 1, X♯ 1×2 (Y ♯ 2 ) def 1 ⊔♯ 1 , X♯ 2 Y ♯](images/724d91b04740.webp)

(4.129)

![Formula, read automatically: 1, X♯ def](images/04fe23212eeb.webp)

C♯�c�1×2(X♯ 2) = (C♯�c�1(X♯ 1), C♯�c�2(X♯ 2)) (4.130)

**Non-Reduced Product Example**

The product analysis is no more precise than two separate analyses:

```
X:=1;
while X-10<=0 do
    X:=X+2
done;
•
if X-12>=0 then
    〈
    X:=0
    〉
fi
```

| Column 1 | interval | congruence | product |
| --- | --- | --- | --- |
| • 〈 〉 | X ∈ \[11, 12\] X = 12 X = 0 | X ≡ 1\[2\] X ≡ 1\[2\] X = 0 | X = 11 ∅ X = 0 |

Table 4.4: Non-reduced product example

The product domain can prove that the if branch is never taken because

X = 11 from the interval-congruence combination, and 11 \< 12.

#### 4.6.2 Fully-Reduced Product

The fully-reduced product uses a reduction operator ρ that propagates information between domains:

![Formula, read automatically: ρ : D♯ 1×2](images/cc95b6666238.webp)

1×2 →D♯ (4.131) ρ(X♯ 2) = (α1(γ1(X♯ 2)), α2(γ1(X♯ 2)))

![Formula, read automatically: 1, X♯ def](images/6d48d83d13e1.webp)

1) ∩γ2(X♯

1) ∩γ2(X♯ (4.132)

We can reduce the result of each abstract operator, except widening:

![Formula, read automatically: (X♯ 2) ⊔♯ 1 , Y ♯ = ρ(X♯ 1 Y ♯ 2 ⊔♯ 2 ) 1, X♯ 1×2 (Y ♯ 2 ) def 1 ⊔♯ 1 , X♯ 2 Y ♯](images/a2e175fe3d09.webp)

(4.133)

![Formula, read automatically: 1, X♯ def](images/290260d7311a.webp)

C♯�c�1×2(X♯ 2) = ρ(C♯�c�1(X♯ 1), C♯�c�2(X♯ 2)) (4.134)

We refrain from reducing after a widening ∇, as this may jeopardize convergence.

**Fully-Reduced Product Example**

Reduction example between the interval and congruence domains:

![Formula, read automatically: ρb(\[a, b\], cZ + d) def • = • (\[a′, a′\], 0Z + a′) if a′ = b′ • (⊥♯ b) • • (\[a′, b′\], cZ + d) if a′ \< b′ b, ⊥♯ if a′ \> b′](images/cfabbde3ef83.webp)

(4.135) where a′ def

![Formula, read automatically: = min{x ≥a \| x ≡d\[c\]} and b′ def = max{x ≤b \| x ≡d\[c\]}.](images/f1677037e22e.webp)

Extended point-wise to ρ on D♯.

Application:

ρb(\[10, 11\], 2Z + 1) = (\[11, 11\], 0Z + 11) (4.136) ρb(\[1, 3\], 4Z) = (⊥♯ b)

![Formula, read automatically: b, ⊥♯](images/f68fbbefe12f.webp)

(4.137)

### 4.7 Relational Domains

#### 4.7.1 Linear Equality Domain

The linear equality domain tracks linear equality relationships between variables. It was proposed by Karr \[**?**\].

We look for invariants of the form:

![Formula, read automatically: �n �](images/61d80b6564a0.webp)

![Formula, read automatically: � � αijVi = βj , αij, βj ∈I](images/942996673d52.webp)

(4.138) j i=1

We use a domain of affine subspaces of V →I:

![Formula, read automatically: D♯def](images/af27f6d8ac81.webp)

```
= {affine subspaces of V →I}
```

(4.139)

**Linear Equality Analysis Example**

Forward analysis example:

```
X:=10; Y:=100;
while X<>0 do
    X:=X-1;
    Y:=Y+10
done
```

| ℓ | X♯0 ℓ | X♯1 ℓ | X♯2 ℓ | X♯3 ℓ | X♯4 ℓ |
| --- | --- | --- | --- | --- | --- |
| 1 2 3 4 | ⊤♯ ⊥♯ ⊥♯ ⊥♯ | ⊤♯ (10, 100) ⊥♯ ⊥♯ | ⊤♯ (10, 100) (10, 100) ⊥♯ | ⊤♯ 10X + Y = 200 (10, 100) ⊥♯ | ⊤♯ 10X + Y = 200 10X + Y = 200 (0, 200) |

Table 4.5: Linear equality analysis

Note that:

![Formula, read automatically: X♯3](images/0cd0b9e54fbd.webp)

2 = {(10, 100)} ⊔♯{(9, 110)} = {(X, Y ) \| 10X + Y = 200} (4.140)

This represents a line including (10, 100) and (9, 110).

#### 4.7.2 Polyhedron Domain

The polyhedron domain tracks linear inequality relationships between variables. It was proposed by Cousot and Halbwachs \[**?**\].

We look for invariants of the form:

![Formula, read automatically: �n �](images/89756b316585.webp)

![Formula, read automatically: � � αijVi ≤βj](images/d4c7b7215bb1.webp)

(4.141) j i=1

We use the polyhedron domain:

![Formula, read automatically: D♯def](images/4622f0918961.webp)

= {closed convex polyhedra of V →I} (4.142)

Note: polyhedra need not be bounded ( polytopes).

**Polyhedron Example Analysis**

Example program:

```
X:=2; I:=0;
while • I<10 do
    if [0,1]=0 then X:=X+2 else X:=X-3 fi;
    I:=I+1
done〈
```

Using widening and narrowing at •:

![Formula, read automatically: X♯1](images/da59bc59feb2.webp)

- = {X = 2, I = 0} (4.143)

![Formula, read automatically: X♯2](images/d5bf0f01e845.webp)

- = {X = 2, I = 0}∇({X = 2, I = 0} ⊔♯{X ∈\[−1, 4\], I = 1}) (4.144)

![Formula, read automatically: = {X = 2, I = 0}∇{I ∈\[0, 1\], 2 −3I ≤X ≤2I + 2}](images/58dfcd9e57d6.webp)

(4.145)

![Formula, read automatically: = {I ≥0, 2 −3I ≤X ≤2I + 2}](images/58bb468bbdfe.webp)

(4.146)

![Formula, read automatically: X♯3 • = {I ≥0, 2 −3I ≤X ≤2I + 2}△](images/65fdf328cef8.webp)

(4.147) ({X = 2, I = 0} ⊔♯{I ∈\[1, 10\], 2 −3I ≤X ≤2I + 2}) (4.148) = {I ∈\[0, 10\], 2 −3I ≤X ≤2I + 2} (4.149)

At 〈we find: I = 10 ∧X ∈\[−28, 22\].

#### 4.7.3 Zone Domain

The zone domain tracks constraints of the form Vi −Vj ≤c or ±Vi ≤c with c ∈I. It was introduced by Min´e \[**?**\].

A subset of In bounded by such constraints is called a zone.

Representation is via potential graphs or Difference Bound Matrices (DBMs):

```
• A DBM m is square with size n × n and elements in I ∪{+∞}
```

- mij = c \< +∞denotes the constraint Vj −Vi ≤c
- mij = +∞if there is no upper bound on Vj −Vi

![Formula, read automatically: Concretization: γ(m) = {(v1, . . . , vn) ∈In \| ∀i, j, vj −vi ≤mij} def](images/a17295ea6e4c.webp)

Unary constraints add a constant null variable V0:

- m has size (n + 1) × (n + 1)
- Vi ≤c is denoted as Vi −V0 ≤c, i.e., mi0 = c
- −Vi ≤c is denoted as V0 −Vi ≤c, i.e., m0i = c

Normal form uses shortest-path closure: m∗ def

![Formula, read automatically: ij = minhi=i1,...,iN=ji �N−1 k=1 mikik+1](images/c52a76924d0c.webp)

This exists only when m has no cycle with strictly negative weight. The octagon domain, as we began to explain, tracks constraints of the form ±Vi ± Vj ≤c with c ∈I. The constraint encoding uses a variable change to get back to potential constraints:

![Formula, read automatically: • Let V′ def = V ′1, . . . , V ′2n where Vi �→V ′2i −1 and −Vi �→V ′2i](images/a832178588f2.webp)

- The constraint Vi −Vj ≤c (for i̸ = j) is encoded as V ′2i −1 −

![Formula, read automatically: V ′2j −1 ≤c and V ′2j −V ′2i ≤c](images/b6e11f1074f9.webp)

- The constraint Vi+Vj ≤c (for i̸ = j) is encoded as V ′2i −1−V ′2j ≤c

![Formula, read automatically: and V ′2j −1 −V ′2i ≤c](images/e4797a607b31.webp)

- The constraint −Vi−Vj ≤c (for i̸ = j) is encoded as V ′2j−V ′2i −1 ≤

![Formula, read automatically: c and V ′2i −V ′2j −1 ≤c](images/65d27d9ad06c.webp)

- The constraint Vi ≤c is encoded as V ′2i −1 −V ′2i ≤2c
- The constraint −Vi ≤c is encoded as V ′2i −V ′2i −1 ≤2c

We use a matrix m of size (2n) × (2n) with elements in I ∪+∞, and define:

![Formula, read automatically: γ±(m) = (v1, . . . , vn) \| (v1, −v1, . . . , vn, −vn) ∈γ(m) (4.150) def](images/6e4a3cb402ad.webp)

Note: To ensure a coherent representation, we impose that ∀i, j, mij = mȷı where ı = i ⊕1 (i.e., flip the parity of i).

**Example of Octagon Analysis**

As an example, consider the following program:

```
var X: int, Y: int;
begin
X=10;
Y=0;
while (X>=0) do
X = X-1;
if brandom then Y = Y+1; endif;
done;
end
```

Using the octagon domain, we can derive the loop invariant:

![Formula, read automatically: −1 ≤X ≤10, ; 0 ≤Y ≤11, ; −12 ≤X −Y ≤10, ; −1 ≤X + Y ≤10](images/0d533f340cdf.webp)

(4.151)

This provides more precise relational information than what would be possible with just interval analysis.

### 4.8 Summary and Comparison of Domains

The selection of an appropriate domain involves a trade-off between precision and computational complexity:

- **Non-relational domains** (sign, constant, interval, congruence) are efficient but cannot capture relationships between variables.

| Domain | Non-relational | Linear equalities | Polyhedra | Octagons |
| --- | --- | --- | --- | --- |
| V ∈ B♯ b O(n2) O(2n) | P α iV = β i i O(2n) O(n3) height | P α iV ≤ β i i O(n2) heightTime cost | ±V ± V ≤ c heightMemory cost i j O(n) |  |

Table 4.6: Summary of numerical abstract domains

- **Weakly relational domains** (zone, octagon) offer a good compromise, capturing some relationships with reasonable efficiency.
- **Fully relational domains** (linear equalities, polyhedra) can express rich relationships but are computationally expensive.

Many modern analyzers use combinations of domains (via reduced products) or domain switching strategies to balance precision and cost for different program constructs.

### 4.9 Practical Considerations

#### 4.9.1 Widening Strategies

The choice of widening strategy can significantly impact analysis precision:

- **Widening points**: Selecting an optimal set of widening points can reduce precision loss. Typically, one point per cycle in the control flow graph is sufficient.
- **Widening with thresholds**: Using constants from the program as thresholds often improves precision significantly.
- **Delayed widening**: Applying standard iteration for a few steps before starting to widen can preserve important invariants.
- **Narrowing**: Always follow widening with narrowing iterations to recover precision.

#### 4.9.2 Domain Selection Guidelines

Selecting an appropriate abstract domain depends on the program properties of interest:

- For simple range analysis (e.g., array bounds checking), the interval domain is often sufficient.
- For analyzing modular arithmetic or bit-level operations, the congruence domain is valuable.
- When loop invariants involve simple variable relationships (e.g., x ≤y, x + y ≤c), octagons offer a good trade-off.
- For sophisticated numerical invariants with arbitrary linear constraints, the polyhedron domain is appropriate, despite its cost.
- When analyzing data structures, specialized domains for shapes, heaps, or arrays may be necessary.

In practice, domain combinations (via reduced products) often provide the best results.

#### 4.9.3 Implementation Considerations

When implementing abstract interpretation:

- **Floating-point arithmetic**: Real-world analyzers must handle floatingpoint issues carefully, often using sound approximations or interval arithmetic.
- **Sparse representations**: For large programs, sparse matrix representations can significantly reduce memory consumption for relational domains.
- **Incremental computations**: Recomputing only affected parts of abstract states after small program changes improves analyzer responsiveness.
- **Parallelization**: Some abstract domains support parallel computations, which can improve analysis speed on modern hardware.

### 4.10 Real-World Applications

Abstract interpretation has been successfully applied in various software verification contexts:

- **ASTR´EE**: An abstract interpretation-based analyzer that proved the absence of runtime errors in the Airbus A380 flight control software.
- **CodeHawk**: A commercial tool targeting security vulnerabilities in C and Java code.
- **Clousot**: A static analyzer for .NET programs that verifies absence of runtime errors.
- **Frama-C**: An open-source framework for analyzing C programs with various abstract domains.
- **IKOS**: An LLVM-based framework for static analysis through abstract interpretation.

Modern compilers like GCC and LLVM also incorporate abstract interpretation principles for their optimization passes.

### 4.11 Advanced Topics

#### 4.11.1 Handling Advanced Language Features

Real-world programming languages include features that require specialized abstract domains:

- **Pointers and aliasing**: Memory abstractions such as shape analysis and separation logic.
- **Dynamic allocation**: Domains that track heap properties and detect memory leaks.
- **Arrays and containers**: Specialized domains like array regions or array segmentation.
- **Concurrency**: Thread-modular analysis, rely-guarantee reasoning, or analysis of synchronization primitives.
- **Objects and inheritance**: Class hierarchy analysis and properties preserved by polymorphism.

#### 4.11.2 Trace Partitioning

Trace partitioning improves precision by separately analyzing program paths:

- **Path-sensitive analysis**: Maintaining distinct abstract states for different execution paths.
- **Context-sensitive analysis**: Differentiating function calls based on their calling context.
- **Value-based partitioning**: Separating analysis based on specific variable values.

This approach reduces the loss of precision from merging control flows but increases the analysis cost.

#### 4.11.3 Modular Analysis

For large programs, modular analysis is essential:

- **Procedure summaries**: Computing reusable abstract transformers for functions.
- **Contract-based verification**: Using pre/post-conditions to analyze components independently.
- **Bottom-up analysis**: Analyzing called procedures before their callers to build summaries.
- **Top-down analysis with placeholders**: Using hypotheses about called procedures during the analysis of callers.

As seen in our slides, relational domains are particularly important for creating precise procedure summaries that capture input-output relationships.

### 4.12 Conclusion

Abstract interpretation provides a powerful theoretical framework for static program analysis. By systematically approximating the semantics of programs, it enables sound verification of properties that would be undecidable in general. The key advantages of abstract interpretation include:

- **Soundness**: When properly implemented, it guarantees the absence of false negatives.
- **Automation**: Once set up, analyses require minimal user intervention.
- **Scalability**: With appropriate domains and widening strategies, it can scale to large programs.
- **Adaptability**: The framework accommodates diverse program properties through custom abstract domains.

The main challenges involve selecting appropriate abstract domains, implementing efficient algorithms, and managing the precision-performance trade-off. As software systems become increasingly complex and deployed in safety-critical contexts, abstract interpretation-based verification tools play a vital role in ensuring reliability, security, and correctness.

### 4.13 Exercises

The following exercises can help solidify understanding of abstract interpretation concepts:

**Exercise 1.** Consider the program:

```
X := 0;
Y := 0;
while X < 10 do
X := X + 1;
Y := Y + X;
done
```

Analyze this program using:

1. The interval domain

2. The linear equality domain

What invariants can each domain establish at the loop exit?

**Exercise 2.** Design a widening operator for the sign domain that preserves more information than the standard widening. Apply it to an example program to demonstrate its effectiveness.

**Exercise 3.** Consider a reduced product of the interval and congruence domains. Show how the reduction operator would process the abstract states X ∈\[1, 10\] and X ∈2Z to obtain a more precise result.

**Exercise 4.** Implement a simple interval analysis for a small imperative language, including widening and narrowing operations. Test it on programs with loops to verify its effectiveness.

**Exercise 5.** Consider the octagon constraints for two variables X and Y . Manually construct the DBM representation for the constraints X ≤10, Y ≤5, X + Y ≤12, X −Y ≤7. Then apply the shortest-path closure algorithm to compute the normal form.

**Exercise 6.** For the following program:

```
X := 0;
Y := 50;
while X < 100 do
X := X + 1;
if [0,1] = 0 then
Y := Y + 1;
else
Y := Y - 1;
endif;
done
```

What properties can be established using the interval domain? What about using the polyhedron domain? Explain the differences in precision.

### Chapter 5

## Advanced Topics in Software

## Verification

This chapter extends our exploration of software verification with advanced techniques for computing fixpoints and the emerging field of neural network verification. We begin by examining efficient algorithms for fixpoint computation, which form the basis of many static analyses. Then, we delve into the formal verification of neural networks, examining how abstract interpretation techniques can be applied to ensure their reliability and robustness.

### 5.1 Efficient Fixpoint Computation

#### 5.1.1 Fixpoint Algorithms

Fixpoint computation is a fundamental operation in static program analysis, underpinning dataflow analysis, abstract interpretation, and many other verification techniques. Let F : Cn →Cn be a monotone operator on the product complete lattice Cn. According to the Kleene-Knaster-Tarski Theorem, its least fixpoint lfp(F) = �i∈N F i(⊥) can be computed by iteratively applying F until convergence.

However, naive implementations of this iterative process can be inefficient. We present three progressively more efficient algorithms for fixpoint computation.

**Naive Iteration**

The naive algorithm directly implements the Kleene-Knaster-Tarski Theorem:

![Formula, read automatically: (x1, . . . , xn) := ⟨⊥, . . . , ⊥⟩(t1, . . . , tn) := (x1, . . . , xn) (x1, . . . , xn) := F(x1, . . . , xn) (x1, . . . , xn) = (t1, . . . , tn)](images/ef073e0f85bf.webp)

This algorithm recomputes all components in each iteration, even when some components may not change.

**Chaotic Iteration**

Chaotic iteration improves on the naive approach by exploiting the product structure of the lattice and updating components in a specific order:

![Formula, read automatically: x1 := ⊥; . . . ; xn := ⊥t1 := x1; . . . ; tn := xn x1 := F1(x1, . . . , xn); . . . ; xn := Fn(x1, . . . , xn) x1̸ = t1 ∨. . . ∨xn̸ = tn](images/452360a72ba1.webp)

With this approach, the update of xk can exploit the already updated values of x1, . . . , xk−1. The ordering of variables can significantly affect efficiency, and different orderings may be appropriate for different problems.

**Worklist Algorithm**

Both previous algorithms recompute all components in each iteration, even when some components cannot change. The worklist algorithm addresses this by tracking dependencies between components and only recomputing when necessary:

First, we define a dependency function between components:

dep(xj) ≜{xk \| the k-th equation defining Fk(x1, . . . , xn) depends on the variable xj} (5.1)

For example, in the system:

![Formula, read automatically: F1(x1, . . . , x5) = x1 ∪x3](images/1cc3030ec606.webp)

(5.2)

![Formula, read automatically: F2(x1, . . . , x5) = ∅](images/3ff813091642.webp)

(5.3)

![Formula, read automatically: F3(x1, . . . , x5) = x2 ∩x5](images/f217cda10f49.webp)

(5.4)

![Formula, read automatically: F4(x1, . . . , x5) = x4](images/9e1a6feb1baa.webp)

(5.5)

![Formula, read automatically: F5(x1, . . . , x5) = F3(x1, x1, x1, x1, x4)](images/c25c3c19a914.webp)

(5.6)

We have:

dep(x1) = {x1, x5} (5.7) dep(x2) = {x3} (5.8) dep(x3) = {x1} (5.9) dep(x4) = {x4, x5} (5.10) dep(x5) = {x3} (5.11)

The worklist algorithm uses these dependencies to focus computation: x1 := ⊥; . . . ; xn := ⊥W := \[v1, . . . , vn\] vi represents the i-th component

W̸ = \[\] vk := head(W) xk is the component to update W := tail(W) y := Fk(x1, . . . , xn) y̸ = xk if xk has been updated v ∈dep(vk) W := \[v\].append(W) add dependent components to worklist xk := y

This algorithm significantly reduces the number of component updates required to reach a fixpoint.

#### 5.1.2 Example: Sign Analysis with Different Algorithms

Consider the following simple program and its associated control flow graph:

```
X := 0;
while X < 40 do
    X := X + 1
done
```

![Image on page 81, not described yet](images/60076900203c.webp)

X := X + 1

Figure 5.1: Control flow graph for the example program

Using the sign domain, the dataflow equations are:

Xi+1 2 = C♯\[\[X := 0\]\]Xi 1 ∪C♯\[\[X := X + 1\]\]Xi (5.12) 3

Xi+1 3 = C♯\[\[X \< 40\]\]Xi (5.13) 2

Xi+1 4 = C♯\[\[X ≥40\]\]Xi (5.14) 2

The dependency function is:

dep(X♯ 2}

1) = {X♯ (5.15)

![Formula, read automatically: dep(X♯ 3, X♯](images/1a951ba95a13.webp)

2) = {X♯ 4} (5.16) dep(X♯ 2}

3) = {X♯ (5.17) dep(X♯

4) = ∅ (5.18)

With naive iteration, six iterations are needed to reach the fixpoint:

| ℓ | X♯0 ℓ | X♯1 ℓ | X♯2 ℓ | X♯3 ℓ | X♯4 ℓ | X♯5 ℓ |
| --- | --- | --- | --- | --- | --- | --- |
| 1 2 3 4 | ⊤♯ ⊥♯ ⊥♯ ⊥♯ | ⊤♯ X = 0 ⊥♯ ⊥♯ | ⊤♯ X = 0 X = 0 X = 0 | ⊤♯ X ≥ 0 X = 0 X = 0 | ⊤♯ X ≥ 0 X ≥ 0 X ≥ 0 | ⊤♯ X ≥ 0 X ≥ 0 X ≥ 0 |

Using chaotic iteration with ordering 1, 2, 3, 4, only three iterations are needed:

![Image on page 82, not described yet](images/a1ef476ddd97.webp)

The worklist algorithm would further reduce computations by prioritizing components that actually change.

### 5.2 Neural Network Verification

#### 5.2.1 Introduction to Neural Networks

A neural network is a directed graph where each node performs an operation. Overall, the network represents a function f : Rn →Rm. Consider the following simple neural network:

![Formula, read automatically: x v y](images/a5a3673ba5d7.webp)

Figure 5.2: A simple neural network

The red node is an input node; it passes input x to node v. Node v performs some operation and produces a value for the output node y. For example, v might compute fv(x) = 2x + 1, and y might apply a ReLU activation function fy(x) = max(0, x).

Together, this network computes:

f(x) = fy(fv(x)) = max(0, 2x + 1) (5.19)

**Transformations and Activations**

Neural networks typically consist of two types of operations:

- **Affine transformations**: Functions that multiply inputs by constants and add constant values (e.g., f(x) = 2x + 1)
- **Activation functions**: Non-linear functions that introduce non-linearity into the network

Common activation functions include:

- **ReLU (Rectified Linear Unit)**: ReLU(x) = max(0, x)
- **Sigmoid**: σ(x) = 1

![Formula, read automatically: 1+e−x](images/1eddbd772762.webp)

ReLU(x)

![Image on page 83, not described yet](images/f4dbfc4de4c0.webp)

x

Figure 5.3: ReLU activation function σ(x)

![Image on page 83, not described yet](images/b0676dfb2574.webp)

x

Figure 5.4: Sigmoid activation function

#### 5.2.2 The Need for Neural Network Verification

Despite their impressive performance, neural networks can be vulnerable to adversarial examples—inputs that are imperceptibly different from normal inputs but cause the network to make incorrect predictions.

\[Image of MNIST digit with adversarial perturbation\]

Original image

Perturbed image

Difference

Figure 5.5: Example of an adversarial attack on an MNIST digit classification network

This vulnerability raises significant concerns in safety-critical applications like autonomous vehicles, medical diagnosis systems, and security applications. Formal verification techniques aim to mathematically prove that neural networks satisfy certain robustness properties, such as:

**Definition 27** (Local Robustness)**.** A classifier C : X →L is robust on an input vector x for an adversarial region P(x) ⊆X when ∀x′ ∈P(x), C(x′) = C(x).

Here, P(x) typically represents a small perturbation around x, such as:

![Formula, read automatically: P ∞ ϵ (x) = {x′ ∈Rn \| ∥x′ −x∥∞≤ϵ} = {x′ ∈Rn \| ∀i.x′i ∈\[xi −ϵ, xi + ϵ\]}](images/2bc2b2973f34.webp)

(5.20)

#### 5.2.3 Abstract Interpretation for Neural Networks

Abstract interpretation offers a promising approach for neural network verification. We now adapt the abstract interpretation framework to neural networks.

**The Interval Domain for Neural Networks**

The interval domain is a natural starting point for neural network verification. We define abstract transformers for different neural network operations:

**Affine Functions** For an affine function f(x1, . . . , xn) = �i cixi, we define:

![Formula, read automatically: f♯(\[l1, u1\], . . . , \[ln, un\]) = �� l′i, � u′i� i i](images/c2efa1fc8a1c.webp)

(5.21)

![Formula, read automatically: where l′i = min(cili, ciui) and u′i = max(cili, ciui).](images/951544554c88.webp)

**Example 10.** Consider f(x, y) = 3x + 2y. Then:

f♯(\[5, 10\], \[20, 30\]) = \[3 · 5 + 2 · 20, 3 · 10 + 2 · 30\] = \[55, 90\] (5.22)

**Monotonic Functions** For a monotonically increasing function f : R → R (like ReLU or sigmoid), we define:

f♯(\[l, u\]) = \[f(l), f(u)\] (5.23)

**Example 11.** For the ReLU function on interval \[3, 5\]:

ReLU♯(\[3, 5\]) = \[ReLU(3), ReLU(5)\] = \[3, 5\] (5.24)

**Composing Abstract Transformers** For a function composition h(x) = f(g(x)), we define:

![Formula, read automatically: h♯(\[l, u\]) = f♯(g♯(\[l, u\]))](images/a138ddb426de.webp)

(5.25)

**Example 12.** Let g(x) = 3x, f(x) = ReLU(x), and h(x) = f(g(x)). Then:

h♯(\[2, 3\]) = f♯(g♯(\[2, 3\])) (5.26) = f♯(\[6, 9\]) (5.27) = \[6, 9\] (5.28)

**Abstract Transformers for Neural Networks**

Given a neural network defined as a graph G = (V, E) representing a function fG : Rn →Rm, we define f♯

![Formula, read automatically: G(\[l1, u1\], . . . , \[ln, un\]) as follows:](images/55a3113d0fe7.webp)

- For each input node vi, define out♯(vi) = \[li, ui\]
- For each non-input node v with incoming edges (v1, v), . . . , (vk, v):

out♯(v) = f♯

![Formula, read automatically: v(out♯(v1), . . . , out♯(vk))](images/ab4af78b6667.webp)

(5.29) where f♯ v is the abstract transformer for the function fv

- The output of f♯

G is the set of intervals out♯(v1), . . . , out♯(vm), where v1, . . . , vm are the output nodes

**Example 13.** Consider the neural network:

![Image on page 85, not described yet](images/a2ed75175d26.webp)

Where fv3(x) = 2x1 + x2 and fv4(x) = ReLU(x).

To evaluate f♯

G(\[0, 1\], \[2, 3\]):

out♯(v1) = \[0, 1\] (5.30) out♯(v2) = \[2, 3\] (5.31) out♯(v3) = \[2 · 0 + 2, 2 · 1 + 3\] = \[2, 5\] (5.32) out♯(v4) = \[ReLU(2), ReLU(5)\] = \[2, 5\] (5.33)

**Limitations of the Interval Domain**

The interval domain, while simple to implement, has limitations due to its non-relational nature. It cannot capture relationships between different values, which leads to imprecision.

**Example 14.** Consider the following network:

v1 v2 v3

Where fv2(x) = −x and fv3(x) = x1 + x2.

Clearly, for any input x, fG(x) = 0 since fv3 receives x and −x as inputs.

However, using the interval domain:

out♯(v1) = \[0, 1\] (5.34) out♯(v2) = \[−1, 0\] (5.35) out♯(v3) = \[0, 1\] + \[−1, 0\] = \[−1, 1\] (5.36)

The interval domain cannot capture the relationship between the inputs to v3, leading to an imprecise result.

### 5.3 Advanced Abstract Domains for Neural Networks

#### 5.3.1 Beyond Intervals: The Zonotope Domain

While the interval domain is simple and efficient, it often produces overly conservative approximations. More sophisticated domains like zonotopes can provide better precision while maintaining reasonable efficiency.

A zonotope in Rn is a centrally symmetric convex polytope represented as the Minkowski sum of a center point and a finite set of line segments (generators):

**Definition 28** (Zonotope)**.** A zonotope Z is defined as:

![Formula, read automatically: Z = c + � αigi \| αi ∈\[−1, 1\] � m](images/542348fd0668.webp)

� (5.37) i=1 where c ∈Rn is the center and gi ∈Rn are the generators.

```
For example, a zonotope in R2 with center (0, 0) and generators (1, 0)
```

and (0, 1) represents the square \[−1, 1\] × \[−1, 1\].

**Operations on Zonotopes**

The zonotope domain supports several important operations:

- **Affine transformations**: Given a zonotope Z with center c and generators g1, . . . , gm, and an affine function f(x) = Ax + b:

![Formula, read automatically: f(Z) = {Ac + b + � αiAgi \| αi ∈\[−1, 1\]} (5.38) m](images/73acfd278f31.webp)

i=1

- **Join**: The join of two zonotopes is approximated by a new zonotope that contains both.
- **ReLU transformation**: For ReLU functions, a sound approximation is computed by considering different cases based on whether inputs can be positive, negative, or both.

**Example of Neural Network Verification with Zonotopes** Consider a simple neural network with a single hidden layer and ReLU activations, as shown in Figure 5.6.

\[Image showing zonotope propagation through a neural network\] The green shapes represent zonotope abstractions at each layer

Figure 5.6: Illustration of zonotope propagation through a neural network The verification process consists of:

1. Converting the input region (e.g., L∞ball) to a zonotope 2. Propagating this zonotope through the network using abstract transformers

3. Checking if the output zonotope satisfies the desired property For example, to verify robustness, we check if the output zonotope contains points with different classifications than the original input.

#### 5.3.2 The AI² Framework

The AI² framework (Abstract Interpretation for neural network Analysis) combines multiple abstract domains to achieve both efficiency and precision in neural network verification. It handles realistic neural networks, including convolutional networks with ReLU activations and max pooling layers.

The key components of AI² include:

- Sound abstract transformers for common neural network operations
- A flexible combination of different abstract domains
- Domain-specific optimizations for neural networks

**Example 15.** For a convolutional neural network trained on MNIST, AI² can verify that small perturbations (L∞norm ≤0.1) to a correctly classified digit do not change the classification.

### 5.4 Applications of Formal Verification for Neural

### Networks

#### 5.4.1 Robustness Certification

One of the primary applications of neural network verification is to certify robustness against adversarial examples.

**Definition 29** (Certified Robustness)**.** A sound robustness verifier ⟨C♯, P ♯⟩ for a classifier C with respect to perturbation P certifies that for all x ∈X, if C♯(P ♯(x)) = {C(x)} then ∀x′ ∈P(x), C(x′) = C(x).

This enables us to provide formal guarantees about neural network behavior under specified perturbations.

#### 5.4.2 Safety Verification

Beyond robustness to adversarial examples, verification techniques can ensure that neural networks satisfy critical safety properties, such as:

- Ensuring autonomous vehicles maintain safe distances
- Verifying that medical diagnosis systems correctly identify critical conditions
- Checking that control systems remain within operational limits

#### 5.4.3 Evaluating Defense Mechanisms

Formal verification can also assess the effectiveness of proposed defenses against adversarial attacks, providing mathematical guarantees rather than empirical evaluations.

### 5.5 Conclusion and Future Directions

This chapter has explored advanced topics in software verification, focusing on efficient fixpoint computation algorithms and neural network verification. We have seen how abstract interpretation provides a powerful framework for analyzing complex systems, including the increasingly important domain of neural networks.

As neural networks continue to be deployed in safety-critical applications, the need for formal verification techniques will only grow. Future research directions include:

- Developing more precise abstract domains tailored to neural network properties
- Improving the scalability of verification techniques to handle larger networks
- Extending verification to other types of neural networks, including recurrent and attention-based architectures
- Integrating formal verification into the neural network training process The intersection of formal methods and machine learning presents both significant challenges and opportunities for ensuring the reliability and safety of AI systems.

### 5.6 Exercises

**Exercise 7.** Consider the following system of equations:

X1 = X2 ∪X3 (5.39)

![Formula, read automatically: X2 = {a} ∪X4](images/e4bdfe87bf6f.webp)

(5.40)

![Formula, read automatically: X3 = {b} ∪X5](images/4f72c6e42ece.webp)

(5.41)

![Formula, read automatically: X4 = {c}](images/cd3c213efa6d.webp)

(5.42)

![Formula, read automatically: X5 = {d} ∪X1](images/d64e73dd18d0.webp)

(5.43)

Compute the least fixpoint using (a) naive iteration, (b) chaotic iteration, and (c) the worklist algorithm. Compare the number of updates required by each algorithm.

**Exercise 8.** Consider a simple neural network with one hidden layer of two neurons and ReLU activations:

f(x1, x2) = w3 · ReLU(w1 · \[x1, x2\] + b1) + w4 · ReLU(w2 · \[x1, x2\] + b2) + b3 (5.44) where w1 = \[1, 2\], w2 = \[2, −1\], b1 = 0, b2 = 1, w3 = 1, w4 = 2, and b3 = −1.

Use the interval domain to verify that for inputs in the region \[0, 1\]×\[0, 1\], the output is positive.

**Exercise 9.** Explain why the interval domain fails to precisely capture the behavior of the network in Example 8.I. Design a more precise abstract domain that would accurately represent the relationship between the inputs to node v3.

**Exercise 10.** Consider a neural network used for binary classification of images. Formalize the property that the network is robust against brightness perturbations (where all pixel values are increased by a small amount δ) and describe how you would verify this property using abstract interpretation.

**Exercise 11.** Research and describe a real-world application where formal verification of neural networks would be particularly important. Discuss the specific properties that would need to be verified and the challenges in applying existing verification techniques.

### Chapter 6

## Completeness in Abstract

## Interpretation

### 6.1 Introduction to Completeness

In the realm of software verification and static analysis, the concepts of soundness and completeness play crucial roles in determining the quality and reliability of analytical results. While soundness has traditionally been the primary focus—ensuring that analyses do not miss potential errors—completeness is equally important for eliminating false alarms and providing precise results.

Completeness in abstract interpretation refers to the property where an abstract analysis captures exactly the same information as the concrete semantics, just represented at a higher level of abstraction. When an analysis is complete, every property expressible in the abstract domain corresponds perfectly to a property in the concrete domain.

This chapter explores the theoretical foundations of completeness, its relationship with soundness, practical applications, and techniques for proving completeness for various program constructs and domains.

### 6.2 Soundness versus Completeness

#### 6.2.1 Defining Soundness and Completeness

For an abstract operation to be sound, it must over-approximate the concrete operation. Formally, if α is the abstraction function, γ the concretization function, and f a concrete operation with f♯as its abstract counterpart, soundness is expressed as:

α(f(x)) ⊑f♯(α(x)) (6.1)

Completeness, on the other hand, requires that the abstract operation precisely captures the concrete operation:

α(f(x)) = f♯(α(x)) (6.2)

#### 6.2.2 The Value of Completeness

The distinction between soundness and completeness directly impacts the precision of static analysis:

- **Sound over-approximations** are valuable for proving correctness, ensuring no true errors are missed.
- **Complete over-approximations** are excellent for proving that all reported alarms are genuine, eliminating false positives.

In essence, completeness provides precision. A complete analysis will never report a false alarm—if it flags a potential issue, that issue genuinely exists in the concrete semantics.

### 6.3 Concrete and Abstract Models

#### 6.3.1 The Concrete Model

The concrete model represents the actual execution behavior of programs, typically expressed as sets of program states or traces. These models are generally undecidable, meaning we cannot algorithmically determine all properties of interest for arbitrary programs.

For a program P, its concrete semantics �P�represents all possible executions or states. This semantics is precise but difficult to compute or represent finitely.

#### 6.3.2 Abstraction Approaches

Various approaches to abstraction exist, not all of which constitute abstract interpretation:

**Partial Execution**

Executing the program on some inputs can detect bugs but is unsound—it cannot prove the absence of bugs since it doesn’t explore all execution paths.

**Testing**

Similar to partial execution, testing is efficient but unsound, as it cannot exhaustively cover all possible program behaviors.

**Model Abstraction**

Abstracting the model itself by generalizing sets of states yields α(�P�). This approach, while potentially more efficient, remains undecidable for many properties.

**Abstract Interpretation**

The core of abstract interpretation is to compute an abstract semantics �P�α that approximates the concrete semantics. The fundamental relationship is:

α(�P�) ⊆�P�α (6.3)

When equality holds (α(�P�) = �P�α), the abstraction is complete for program P.

### 6.4 Theoretical Foundations of Completeness

#### 6.4.1 Galois Connections and Best Correct Approximations

A core concept in abstract interpretation is the Galois connection between concrete and abstract domains. Given concrete domain C and abstract domain A, a Galois connection consists of an abstraction function α : C →A and a concretization function γ : A →C such that:

![Formula, read automatically: ∀c ∈C, a ∈A : α(c) ⊑a ⇐⇒c ⊑γ(a)](images/d474125806e0.webp)

(6.4)

When a Galois connection exists, the best correct approximation of a concrete operation f is:

![Formula, read automatically: f♯= α ◦f ◦γ](images/72df43075743.webp)

(6.5)

#### 6.4.2 Abstract Join Completeness

An important property of Galois connections is that abstract joins are always complete:

α(c1 ⊔c2) = α(γ(α(c1)) ⊔γ(α(c2))) = α(c1) ⊔α α(c2) (6.6)

This property implies that incompleteness in abstract interpretation is never due to abstract joins but comes from other operations such as tests and assignments.

### 6.5 Completeness Classes

#### 6.5.1 Definition of Completeness Classes

For an abstraction α, we define the completeness classes for programs, arithmetic expressions, and Boolean expressions:

C(α) = {P program \| α(�P�) = �P�α} (6.7)

A(α) = {a arith.exp. \| α(�a�) = �a�α} (6.8)

B(α) = {b Bool.exp. \| α(�b�) = �b�α} (6.9)

#### 6.5.2 Properties of Completeness Classes

Completeness classes have several important properties:

- For trivial abstractions (α = λx.x or α = λx.⊤), C(α) includes all programs.
- For any non-trivial abstraction, there exist incomplete programs.
- Completeness is not extensional: programs P and Q might have the same concrete semantics (�P�= �Q�), but one could be complete while the other is not.
- Both C(α) and C(α) (its complement) are not recursively enumerable, making automated completeness verification challenging.

The non-extensional nature of completeness is particularly significant, as it means that program transformations that preserve concrete semantics might not preserve completeness.

### 6.6 Completeness Analysis for Program Constructs

#### 6.6.1 Boolean Guards and Tests

Boolean guards are a major source of incompleteness. Even when a guard like x \> 0 is exactly representable in an abstract domain (such as intervals), the abstract operation may not be complete:

αInt(�x \> 0�{0, 2, 3}) = αInt({2, 3}) = \[2, 3\] ⊊�x \> 0�αIntαInt({0, 2, 3}) = �x \> 0�αInt\[0, 3\] = \[1, 3\] (6.10)

#### 6.6.2 Assignments

Assignments present particular challenges for completeness analysis. The completeness of an assignment depends on both the expression being assigned and the abstract domain in use.

**Non-relational Domains**

For non-relational domains (those that don’t track relationships between variables), assignments of the form x := a are complete if a ∈A(α). This rule is sound because non-relational domains consider each variable independently.

Example:

```
x := null;
if (x = null) then x := new Int;
```

In a simple nullness domain, this program is complete because both the assignment and the test are representable in the domain.

**Relational Domains**

For relational domains like octagons, the situation is more complex. An expression can be complete while an assignment using that expression is not.

Example: In the octagon domain, the expression x + y is complete, but the assignment z := x + y is not complete. This incompleteness arises because the octagon domain can express the constraint x + y but cannot fully capture how this expression relates to other variables after assignment.

### 6.7 Proving Completeness

#### 6.7.1 Core Proof System

A core proof system for verifying completeness can be defined with rules such as:

![Formula, read automatically: ⊢α skip ⊢α P; Q ⊢α P ⊢α Q ⊢α C b ∈B(α) ¬b ∈B(α) ⊢α C b ∈B(α) ¬b ∈B(α)](images/fb5f264c2d3b.webp)

⊢α if b then C ⊢α while b do C (6.11)

This system is sound (if ⊢α P then P ∈C(α)) but not complete (there exist programs in C(α) for which ⊢α P cannot be derived).

#### 6.7.2 Challenges in Automating Completeness Proofs

Automating completeness proofs is challenging because:

- Completeness classes are not recursively enumerable.
- Completeness is harder to prove than termination.
- Domain-specific analyses are needed, especially for assignments in relational domains.

Despite these challenges, certain under-approximations of completeness classes can be computed, providing partial verification of completeness.

### 6.8 Examples of Completeness Analysis

#### 6.8.1 Complete and Incomplete Loop Examples

Consider two similar programs:

Complete:

```
x := 9;
while (x > 0)
    x := x - 1;
// query: x = 0?
```

Incomplete:

```
x := 9;
while (x > 0)
    x := x - 2;
// query: x = -1?
```

Both programs appear similar, and each individual operation seems complete for the interval domain:

- Assignment to a constant is complete in intervals
- Both tests x \> 0 and x ≤0 are exactly represented in intervals
- The decrements x −1 and x −2 are complete in intervals
- Abstract join is always complete

However, the second program is incomplete due to the interaction between operations, specifically how the test interacts with the state transformations across loop iterations.

#### 6.8.2 Relational Domain Example

The octagon domain example illustrates the challenges with relational domains:

![Formula, read automatically: S = {(x/2, y/1, z/0), (x/1, y/4, z/2)} (6.12)](images/5d61c7749ab1.webp)

Oct(�z := x + y�S) ⊊Oct(�z := x + y�Oct(S)) (6.13)

A specific element (x/2, y/3, z/5) belongs to �z := x + y�Oct(S) but not to Oct(�z := x + y�S), demonstrating incompleteness.

### 6.9 Conclusion

Completeness in abstract interpretation provides a powerful framework for verifying the precision of static analyses. While challenging to achieve and prove, complete abstractions offer significant benefits by eliminating false alarms and providing exact information within the constraints of the abstract domain.

Understanding when and why completeness fails helps analysts design better abstractions and verification systems. Though completeness classes are generally not computable, domain-specific techniques and proof systems can help establish completeness for important program fragments and properties.

Future research in this area may focus on developing more powerful proof techniques, identifying broader classes of programs for which completeness can be guaranteed, and creating domain-specific refinements that achieve completeness for critical properties.

## Bibliography

\[1\] Winskel, G. (1993). *The Formal Semantics of Programming Languages:*

*An Introduction*. MIT Press.

\[2\] Cousot, P., & Cousot, R. (1977). Abstract interpretation: a unified lattice model for static analysis of programs by construction or approximation of fixpoints. In *Proceedings of the 4th ACM SIGACT-SIGPLAN* *symposium on Principles of programming languages* (pp. 238-252).

\[3\] Nielson, F., Nielson, H.R., & Hankin, C. (1999). *Principles of Program* *Analysis*. Springer.

\[4\] Muchnick, S.S. (1997). *Advanced Compiler Design and Implementation*.

Morgan Kaufmann.

\[5\] Min´e, A. (2006). The octagon abstract domain. *Higher-order and sym-* *bolic computation*, 19(1), 31-100.

\[6\] Flanagan, C., Leino, K.R.M., Lillibridge, M., Nelson, G., Saxe, J.B., & Stata, R. (2002). Extended static checking for Java. *ACM SIGPLAN* *Notices*, 37(5), 234-245.

\[7\] Hoare, C.A.R. (1969). An axiomatic basis for computer programming.

*Communications of the ACM*, 12(10), 576-580.

\[8\] F¨ahndrich, M., & Logozzo, F. (2010). Static contract checking with abstract interpretation. In *Formal Verification of Object-Oriented Soft-* *ware* (pp. 10-30). Springer.

\[9\] Cousot, P., Cousot, R., Feret, J., Mauborgne, L., Min´e, A., Monniaux, D., & Rival, X. (2005). The ASTR´EE analyzer. In *Programming* *Languages and Systems* (pp. 21-30). Springer.

\[10\] Kildall, G.A. (1973). A unified approach to global program optimization. In *Proceedings of the 1st annual ACM SIGACT-SIGPLAN sym-* *posium on Principles of programming languages* (pp. 194-206).

\[11\] Winskel, G. (1993). *The Formal Semantics of Programming Languages:*

*An Introduction*. MIT Press.

\[12\] Nielson, F., Nielson, H.R., & Hankin, C. (1999). *Principles of Program* *Analysis*. Springer.

\[13\] Schmidt, D.A. (1986). *Denotational Semantics: A Methodology for Lan-* *guage Development*. Allyn and Bacon.

\[14\] Stoy, J.E. (1977). *Denotational Semantics: The Scott-Strachey Ap-* *proach to Programming Language Theory*. MIT Press.
