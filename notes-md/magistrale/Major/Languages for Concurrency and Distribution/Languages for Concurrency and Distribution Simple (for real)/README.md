---
title: "Languages for Concurrency and Distribution Simple (for real)"
lang: en
pages: 46
---

# Languages for Concurrency and Distribution Simple (for real)

**24 Clojure: Futures and Promises, Shared Mutable State 43** **25 Conclusion** **46**

## 1 Introduction to the Course

Concurrent computation is a form of computation in which several computations are executed during overlapping time periods, rather than sequentially. This course studies both the theoretical foundations of concurrency and its practical aspects in modern programming languages.

### 1.1 Key Concepts in Concurrency

Concurrency theory provides mathematical frameworks for modeling concurrent systems:

- **Process**: A sequential program in execution
- **Concurrent System**: Multiple processes that may interact with each other
- **Communication**: How processes exchange information
- **Synchronization**: Coordination of the execution of processes

### 1.2 Challenges in Concurrent Programming

Concurrent programming introduces several challenges not present in sequential programming:

- **Race Conditions**: When the outcome depends on the timing of uncontrollable events
- **Deadlocks**: When two or more processes are unable to proceed because each is waiting for resources held by the other
- **Livelocks**: When processes continuously change their states without making progress
- **Resource Starvation**: When a process is perpetually denied necessary resources

### 1.3 Models of Concurrency

Several mathematical models have been developed to describe concurrent systems:

- **Process Calculi**: CCS, -calculus
- **Petri Nets**: Mathematical modeling language for distributed systems
- **Automata Theory**: Extended for concurrent systems
- **Temporal Logic**: For specifying and verifying properties of concurrent systems

### 1.4 Course Overview

This course is structured into two main parts:

1. **Theoretical Foundations**: Process calculi, bisimulation, fixed point theory, and modal logics

2. **Practical Aspects**: Programming languages with built-in concurrency features (Go, Erlang, Clojure)

## 2 The Language CCS, Informally

Calculus of Communicating Systems (CCS) is a process calculus for modeling concurrent systems, developed by Robin Milner in the late 1970s.

### 2.1 Basic Intuition

CCS models a system as a collection of processes that interact through synchronized communication. Each process performs actions and can evolve into other processes. Communication occurs when complementary actions (send and receive) on the same channel are performed by different processes.

### 2.2 Core Concepts

- **Actions**:
- Input actions (denoted as a, b, c, . . .)
- Output actions (denoted as a, b, c, . . .)
- Silent or internal action (denoted as τ)
- **Operators**:
- Prefix (a.P): Perform action a and then behave as process P **–** Summation (P + Q): Behave either as P or as Q
- Parallel composition (P \| Q): P and Q execute concurrently **–** Restriction (P \\ L): Restrict actions in set L from being observable
- Relabeling (P\[f\]): Rename actions according to function f **–** Recursion (rec X.P): Define recursive behavior

### 2.3 Communication and Synchronization

Communication in CCS occurs when two processes perform complementary actions. For example, if process P can perform an input action a and process Q can perform the corresponding output action a, then their parallel composition P \| Q can perform a τ action, representing internal communication.

### 2.4 Example: Simple Buffer

A one-place buffer that can receive an input and then produce it as output can be represented as:

Buffer = in.(out.Buffer)

This process first performs an input action (in), then an output action (out), and then behaves as Buffer again.

## 3 The Language CCS: Formal Syntax and Operational Semantics

### 3.1 Formal Syntax

The syntax of CCS can be formally defined using BNF (Backus-Naur Form). We first define the basic elements:

- A countably infinite set of channel names: A = {a, b, c, . . .}
- A set of actions: Act = A ∪{a \| a ∈A} ∪{τ}, where:
- a ∈A represents an input action on channel a
- a represents an output action on channel a
- τ represents an internal action
- A set of process constants: K = {K, K′, K1, K2, . . .}

The CCS processes are defined by:

![Formula, read automatically: P ::= 0 \| α.P \| P + P \| P \| P \| P \\ L \| P\[f\] \| K \| rec X.P](images/85bf95c82603.webp)

Where:

- 0 is the inactive process, sometimes identified with empty sum �i∈∅Pi
- α ∈Act is an action
- P + P represents non-deterministic choice
- P \| P represents parallel composition
- P \\ L is the restriction operator, where L ⊆A
- P\[f\] is the relabeling operator, where f : Act →Act is a function such that f(τ) = τ and f(a) = f(a)
- K ∈K is a process constant, defined by an equation K def = P
- rec X.P represents recursion, where X is a process variable

### 3.2 Operational Semantics

The operational semantics of CCS is defined by a labeled transition system (LTS), where transitions between process states are labeled with actions. The semantics is given by syntax-driven inference rules in the style of Structural Operational Semantics (Plotkin, 1981).

### 3.2.1 Transition Rules

(Act) (1)

![Formula, read automatically: α.P α−→P](images/1e6dc4305597.webp)

![Formula, read automatically: Pj α−→P ′ P1 + P2 α−→P ′](images/d070205d267a.webp)

j ∈{1, 2} (Sum) (2)

![Formula, read automatically: P α−→P ′ P \| Q α−→P ′ \| Q](images/15ad962752a0.webp)

![Formula, read automatically: Q α−→Q′ P \| Q α−→P \| Q′](images/86d8bb332df4.webp)

(Par1) (Par2) (3)

![Formula, read automatically: P a−→P ′ Q a−→Q′ P \| Q τ−→P ′ \| Q′](images/694f939f4aed.webp)

(Com) (4)

![Formula, read automatically: P α−→P ′ α, α /∈L P \\ L α−→P ′ \\ L](images/dd7ac5148fab.webp)

(Res) (5)

![Formula, read automatically: P α−→P ′](images/21465c0301fd.webp)

(Rel) (6) f(α)

![Formula, read automatically: P\[f\] −−−→P ′\[f\]](images/aad06bb10640.webp)

![Formula, read automatically: P α−→P ′ K def](images/22c6df83a2fe.webp)

= P (Const) (7)

![Formula, read automatically: K α−→P ′](images/a996e8b0fcd9.webp)

![Formula, read automatically: P\[rec X.P/X\] α−→P ′ rec X.P α−→P ′](images/9630d142915f.webp)

(Rec) (8)

These rules define how CCS processes evolve through actions:

- The (Act) rule states that a process α.P can perform action α and evolve into process P.
- The (Sum) rule allows a sum to behave as any of its components.
- The (Par1) and (Par2) rules allow components of a parallel composition to progress independently.
- The (Com) rule enables synchronization between parallel components.
- The (Res) rule allows actions not in the restriction set to occur.
- The (Rel) rule applies the relabeling function to actions.
- The (Const) rule handles process constants.
- The (Rec) rule unfolds recursive definitions.

### 3.3 Examples

### 3.3.1 Simple Communication

Consider the processes:

Coffee = coffee.Coffee Machine = coffee.Machine

Their parallel composition can perform a synchronization:

Coffee \| Machine τ−→Coffee \| Machine

This is derived as follows: (Act) coffee.Coffee coffee −−−→Coffee (Act) coffee.Machine coffee −−−→Machine (Com) coffee.Coffee \| coffee.Machine τ−→Coffee \| Machine

### 3.3.2 Binary Counter

A binary counter can be represented as follows:

C0 = inc.C1 + dec.C0 C1 = inc.C2 + dec.C0 C2 = inc.C3 + dec.C1 . . . Or more compactly using recursion:

Ci = inc.Ci+1 + dec.Cmax(0,i−1)

### 3.3.3 Restriction Example

Considering the coffee machine system with restriction:

```
(Coffee | Machine) \ {coffee}
```

The restriction prevents external interaction on the coffee channel, but allows internal communication:

Coffee \| Machine τ−→Coffee \| Machine (Res) (Coffee \| Machine)\\{coffee} τ−→

```
(Coffee | Machine) \ {coffee}
```

The system can only perform τ actions, making it externally indistinguishable from the process rec X.τ.X.

## 4 Examples in CAAL and The Need for Program

## Equivalence

### 4.1 Examples in CAAL

CAAL (Concurrency Workbench, Aalborg) is a tool for analyzing CCS processes. Here, we examine several classic concurrency problems.

### 4.1.1 Mutual Exclusion

Mutual exclusion ensures that only one process can access a shared resource at a time. In CCS:

Useri = reqi.enteri.exiti.Useri

Mutex = req1.enter1.exit1.Mutex + req2.enter2.exit2.Mutex

```
System = (User1 | User2 | Mutex) \ {req1, req2, exit1, exit2}
```

### 4.1.2 Dining Philosophers

The dining philosophers problem is a classic synchronization problem:

Phili = thinki.geti,left.geti,right.eati.puti,left.puti,right.Phili Forkj = getj,right.putj,right.Forkj + getj+1,left.putj+1,left.Forkj

System = (Phil1 \| . . . \| Philn \| Fork1 \| . . . \| Forkn)\\{geti,j, puti,j \| 1 ≤i, j ≤n}

### 4.1.3 Peterson’s Algorithm

Peterson’s algorithm is a concurrent programming algorithm for mutual exclusion:

Processi = flagi.turn3−i.wait(flag3−i∧turn3−i).criticali.flagi.Processi

```
System = (Process1 | Process2) \ {flag1, flag2, turn1, turn2}
```

### 4.2 The Need for Program Equivalence

When modeling concurrent systems, we often want to verify that a system implementation meets its specification. For example, we might want to check that a complex implementation of a buffer behaves like the simple buffer we defined earlier.

This requires a formal notion of when two processes are equivalent. However, there are multiple possible notions of equivalence, each capturing different aspects of process behavior:

- **Trace Equivalence**: Two processes are equivalent if they can perform the same sequences of actions.
- **Bisimulation Equivalence**: Two processes are equivalent if they can match each other’s behavior step by step.
- **Testing Equivalence**: Two processes are equivalent if they pass the same tests.
- **Failure Equivalence**: Two processes are equivalent if they can perform the same sequences of actions and refuse the same sets of actions after each sequence.

Among these, bisimulation equivalence is particularly important because it captures the branching structure of processes and is a congruence with respect to the operators of CCS.

## 5 Value-Passing CCS

Value-passing CCS extends basic CCS with the ability to pass data values during communication.

### 5.1 Syntax Extensions

In value-passing CCS, actions can carry values:

- Input actions: a(x) means ”receive a value on channel a and bind it to variable x”
- Output actions: a⟨v⟩means ”send value v on channel a”
- Silent action: τ.P behaves as P without any visible interaction The syntax is extended as follows:

![Formula, read automatically: P ::= 0 \| α.P \| P + P \| P \| P \| P \\ L \| P\[f\] \| X \| rec X.P \| �x∈V P \|](images/c036ded0db17.webp)

if b then P else Q

Where:

- �x∈V P represents a choice over a set of values V
- if b then P else Q is a conditional expression
- b is a boolean expression

### 5.2 Expressions and Variables

Expressions are divided into:

- Arithmetic expressions: e ::= k \| x \| e1 + e2 \| e1 × e2 \| . . .
- Boolean expressions: b ::= e1 = e2 \| e1 \< e2 \| b1 ∧b2 \| . . .

Variables can be bound (have assigned values) or free. A process is closed if all its variables are bound. Only closed processes can be executed.

### 5.3 Operational Semantics

The operational semantics is extended with rules for value passing:

(Out) (9)

![Formula, read automatically: a⟨v⟩.P −−→P a⟨v⟩](images/e5807136c388.webp)

(In) (10) a(v)

![Formula, read automatically: a(x).P −−→P\[v/x\]](images/22f664b06ad3.webp)

![Formula, read automatically: P −−→P ′ Q −−→Q′ a⟨v⟩ a(v) P \| Q τ−→P ′ \| Q′](images/f88111caa25b.webp)

(Com-Val) (11)

For conditional expressions:

b evaluates to true (If-True) (12) if b then P else Q τ−→P b evaluates to false (If-False) (13) if b then P else Q τ−→Q

For process constants with parameters:

![Formula, read automatically: K(x1, . . . , xn) def](images/b17085619c87.webp)

= P ei evaluates to vi for i = 1, . . . , n (Const) (14)

![Formula, read automatically: K(e1, . . . , en) τ−→P\[v1/x1, . . . , vn/xn\]](images/2b70c20bec63.webp)

### 5.4 Encoding in Basic CCS

Value-passing CCS can be encoded in basic CCS by treating each channelvalue pair as a separate channel. For example, a(x).P can be encoded as �v∈V av.(P\[v/x\]), where av is a distinct channel for each value v.

Given a set of values V = {v1, v2, . . . , vn}, a translation function �·�:

CCS-VP →CCS can be defined as:

�a(x).P�= �

![Formula, read automatically: v∈V av.�P\[v/x\]�](images/e0b3846b8336.webp)

�a⟨e⟩.P�= am.�P� if e evaluates to m

![Formula, read automatically: �τ.P�= τ.�P�](images/b04185862fef.webp)

�P \| Q�= �P�\| �Q� �P + Q�= �P�+ �Q�

![Formula, read automatically: �P \\ L�= �P�\\ {av \| a ∈L, v ∈V }](images/62ef1fe42015.webp)

��P� if b evaluates to true �if b then P else Q�= �Q� otherwise

![Formula, read automatically: �K(e1, . . . , en)�= Kv1,...,vn if ei evaluates to vi for i = 1, . . . , n](images/32de7ecf2552.webp)

Where process constants are defined as Kv1,...,vn def

![Formula, read automatically: = �P\[v1/x1, . . . , vn/xn\]� if K(x1, . . . , xn) def](images/cc2d2f607cd3.webp)

= P.

### 5.5 Examples

### 5.5.1 Example: Integer Buffer

A buffer that can store an integer:

IntBuffer = in(x).(out⟨x⟩.IntBuffer)

This process receives a value on channel ”in”, stores it in variable x, then sends the value on channel ”out”, and returns to its initial state.

### 5.5.2 Example: Incrementing Buffer

A buffer that increments the value it receives:

B = in(x).B′(x) B′(x) = out⟨x + 1⟩.B

### 5.5.3 Example: Predicate Buffer

A buffer that outputs the predecessor of a number or 0 if the input is 0:

Pred = in(x).P(x) P(x) = if x = 0 then out⟨0⟩.Pred else out⟨x−1⟩.Pred

### 5.5.4 Example: Counter

A counter that can be incremented and decremented:

C(x) = inc.C(x + 1) + if x = 0 then dec.C(0) else dec.C(x −1)

### 5.5.5 Example: Memory Cell

A one-place memory cell:

Cell = in(x).C(x) C(x) = out⟨x⟩.Cell

### 5.5.6 Example: Two-Place Unordered Buffer

A buffer that can store two values in any order:

B2 = in(x).B1(x) B1(x) = out(x).B2+in(y).B0(x, y) B0(x, y) = out(x).B1(y)+ out(y).B1(x)

### 5.5.7 Example: FIFO Buffer

A First-In-First-Out buffer with capacity 2:

F2 = in(x).F1(x) F1(x) = out(x).F2+in(y).F0(x, y) F0(x, y) = out(x).F1(y)

## 6 (Strong) Bisimilarity

Bisimilarity is a notion of equivalence between processes that captures the idea that two processes behave the same way.

### 6.1 Definition

A binary relation R on processes is a bisimulation if whenever (P, Q) ∈R:

1. If P α−→P ′, then there exists Q′ such that Q α−→Q′ and (P ′, Q′) ∈R 2. If Q α−→Q′, then there exists P ′ such that P α−→P ′ and (P ′, Q′) ∈R Two processes P and Q are bisimilar, written P ∼Q, if there exists a bisimulation R such that (P, Q) ∈R.

### 6.2 Examples

![Formula, read automatically: 1. a.b.0 + a.c.0̸ ∼a.(b.0 + c.0)](images/65e8b7c76c2c.webp)

The first process can make a choice after performing the a action, while the second process makes the choice before performing the a action.

![Formula, read automatically: 2. a.(b.0 + c.0) ∼a.b.0 + a.c.0 + a.(b.0 + c.0)](images/567b177449ac.webp)

The third term is redundant because its behavior is already covered by the first two terms.

## 7 (Strong) Bisimilarity and its Game-Theoretical

## Characterization

### 7.1 Bisimulation Game

Bisimilarity can be characterized as a two-player game:

- Players: Attacker and Defender
- Initial state: Two processes P and Q
- Rounds:

1. Attacker chooses one process (either P or Q) and one of its possible transitions α−→

2. Defender must match this transition with the other process 3. The game continues with the resulting processes

- Outcome:
- Defender wins if they can always match the Attacker’s moves **–** Attacker wins if at some point Defender cannot match their move

Two processes are bisimilar if and only if Defender has a winning strategy in the bisimulation game.

### 7.2 Properties of Bisimilarity

### 7.2.1 Largest Bisimulation

The relation ∼is the largest bisimulation, i.e., it contains all other bisimulations.

If R is a bisimulation, then R ⊆∼.

### 7.2.2 Equivalence

Bisimilarity is an equivalence relation:

The relation ∼is reflexive, symmetric, and transitive.

### 7.3 Finite CCS

Finite CCS is the fragment of CCS without recursion. Every finite CCS process has a finite labeled transition system.

For any two finite CCS processes P and Q, it is decidable whether P ∼

Q.

The algorithm to decide bisimilarity of finite processes is based on the partition refinement technique.

## 8 Properties of Bisimilarity: Exercises and Compositionality

### 8.1 Exercises

1. Show that a.0 \| b.0 ∼a.b.0 + b.a.0

2. Show that a.b.0 + a.c.0̸ ∼a.(b.0 + c.0)

3. Show that (a.0 \| b.0) \\ {a} ∼0 \| b.0

### 8.2 Compositionality

A relation R is a congruence if it is preserved by all operators of the language. Bisimilarity is a congruence for CCS:

If P ∼Q, then:

![Formula, read automatically: 1. α.P ∼α.Q](images/20dc9e790a83.webp)

![Formula, read automatically: 2. P + R ∼Q + R](images/fc54593a36cb.webp)

![Formula, read automatically: 3. P \| R ∼Q \| R](images/67b0b577cad3.webp)

![Formula, read automatically: 4. P \\ L ∼Q \\ L](images/1bd24a8f37c7.webp)

5. P\[f\] ∼Q\[f\]

Compositionality is a crucial property for verification: it allows us to verify components in isolation and then compose them.

## 9 Weak Bisimilarity: Definition

Strong bisimilarity treats the internal action τ like any other action. However, since τ is not observable, we might want a coarser equivalence that abstracts away from internal actions.

### 9.1 Weak Transitions

Define the weak transition ⇒as:

![Formula, read automatically: P ⇒P ′ if P τ ∗ −→P ′](images/813f9974b2ac.webp)

(15)

![Formula, read automatically: P α=⇒P ′ if P ⇒α−→⇒P ′ for α̸ = τ](images/9ba0aa86bfc6.webp)

(16)

P τ=⇒P ′ if P ⇒P ′ (possibly with no τ transitions) (17) where τ ∗ −→means zero or more τ transitions.

### 9.2 Definition

A binary relation R on processes is a weak bisimulation if whenever (P, Q) ∈ R:

1. If P α−→P ′, then there exists Q′ such that Q α=⇒Q′ and (P ′, Q′) ∈R 2. If Q α−→Q′, then there exists P ′ such that P α=⇒P ′ and (P ′, Q′) ∈R Two processes P and Q are weakly bisimilar, written P ≈Q, if there exists a weak bisimulation R such that (P, Q) ∈R.

### 9.3 Examples

### 9.3.1 Basic Examples

![Formula, read automatically: 1. τ.a.0 ≈a.0](images/47f799de9d77.webp)

The internal action τ is ignored in weak bisimilarity.

![Formula, read automatically: 2. a.(τ.b.0 + τ.c.0) ≈a.b.0 + a.c.0](images/3c5fc684a857.webp)

The internal choice after the a action is equivalent to an external choice before it.

### 9.3.2 FIFO Buffer Example

Consider a FIFO buffer with capacity 2 modeled in two different ways:

Cell = in(a).C(a)

C(a) = out(a).Cell

F2 = in(x).F1(x)

F1(x) = out(x).F2 + in(y).F0(x, y)

F0(x, y) = out(x).F1(y)

We can prove that (Cell \| Cell)\\{in, out} ≈F2. To do this, we would need to establish a weak bisimulation R such that ((Cell \| Cell)\\{in, out}, F2) ∈R.

### 9.3.3 Non-lossy Channel over a Lossy Channel

Consider a system that implements a reliable channel over an unreliable medium:

SEND = in(x).SENDING(x)

SENDING(x) = send(x).WAIT(x)

WAIT(x) = error.SENDING(x) + ack.SEND MED = send(x).MED′(x)

MED′(x) = τ.error.MED + trans(x).MED

REC = trans(x).DEL(x)

DEL(x) = out(x).ack.REC

The complete system is:

```
SYS = (SEND | MED | REC) \ {send, trans, error, ack}
```

It can be shown that this system is weakly bisimilar to the simple specification:

SPEC = in(x).out(x).SPEC

This demonstrates that the complex implementation, despite having potential for errors and retransmissions, behaves externally just like a simple reliable channel.

## 10 Weak Bisimilarity: Properties

### 10.1 Relation to Strong Bisimilarity

Strong bisimilarity implies weak bisimilarity, but not vice versa:

If P ∼Q, then P ≈Q.

### 10.2 Equivalence

Like strong bisimilarity, weak bisimilarity is an equivalence relation:

The relation ≈is reflexive, symmetric, and transitive.

### 10.3 Compositionality

Unlike strong bisimilarity, weak bisimilarity is not a congruence for all CCS operators. In particular, it is not preserved by the + operator:

![Formula, read automatically: τ.a.0 ≈a.0, but τ.a.0 + b.0̸ ≈a.0 + b.0](images/6b4e8f894c16.webp)

However, weak bisimilarity is a congruence for the other CCS operators: If P ≈Q, then:

![Formula, read automatically: 1. α.P ≈α.Q](images/7376711a106c.webp)

![Formula, read automatically: 2. P \| R ≈Q \| R](images/7d7385cae609.webp)

![Formula, read automatically: 3. P \\ L ≈Q \\ L](images/b2ce17e11c04.webp)

4. P\[f\] ≈Q\[f\]

### 10.4 Observational Congruence

To address the lack of congruence with respect to the + operator, a stronger equivalence called observational congruence is defined:

P ∼= Q if:

1. If P τ−→P ′, then there exists Q′ such that Q τ−→⇒Q′ and P ′ ≈Q′ 2. If Q τ−→Q′, then there exists P ′ such that P τ−→⇒P ′ and P ′ ≈Q′ 3. If P α−→P ′ with α̸ = τ, then there exists Q′ such that Q α=⇒Q′ and

![Formula, read automatically: P ′ ≈Q′](images/edbf296ba292.webp)

4. If Q α−→Q′ with α̸ = τ, then there exists P ′ such that P α=⇒P ′ and

![Formula, read automatically: P ′ ≈Q′](images/8a1d2718f437.webp)

Observational congruence is a congruence for all CCS operators, including the + operator.

## 11 Fixed Point Theory

Fixed point theory provides the mathematical foundation for understanding recursive processes in CCS.

### 11.1 Complete Partial Orders

A partially ordered set (poset) (D, ⊑) is a complete partial order (CPO) if:

1. It has a least element ⊥(bottom)

2. Every directed subset has a least upper bound (lub)

A subset S ⊆D is directed if for any x, y ∈S, there exists z ∈S such that x ⊑z and y ⊑z.

### 11.2 Continuous Functions

A function f : D →E between CPOs is continuous if:

1. It is monotonic: if x ⊑y, then f(x) ⊑f(y)

2. It preserves lubs of directed sets: f(�S) = �f(S) for any directed set S

### 11.3 Fixed Points

A fixed point of a function f : D →D is an element x ∈D such that f(x) = x.

\[Kleene’s Fixed Point Theorem\] Every continuous function f : D →D on a CPO D has a least fixed point, given by:

fix(f) = � fn(⊥)

![Formula, read automatically: n≥0](images/3519766f9e52.webp)

### 11.4 Powerset Lattices

For a set S, the powerset P(S) with the subset inclusion order ⊆forms a complete lattice:

1. The least element is the empty set ∅

2. The greatest element is S itself

3. The lub of a family of sets is their union

4. The greatest lower bound (glb) of a family of sets is their intersection

## 12 Bisimilarity as a Fixed Point

**12.1 The Function** F

Let P(P × P) be the set of all binary relations on processes, ordered by set inclusion. Define the function F : P(P × P) →P(P × P) as:

F(R) = {(P, Q) \| if P α−→P ′ then there exists Q′ such that Q α−→Q′ and (P ′, Q′) ∈

R, and if Q α−→Q′ then there exists P ′ such that P α−→P ′ and (P ′, Q′) ∈ R}

### 12.2 Bisimilarity as Greatest Fixed Point

The bisimilarity relation ∼is the greatest fixed point of F.

This characterization leads to a proof technique called coinduction: \[Coinduction Principle\] To show P ∼Q, it suffices to find a bisimulation

R such that (P, Q) ∈R.

### 12.3 Algorithm for Finite Systems

For finite labeled transition systems, bisimilarity can be computed using the partition refinement algorithm:

1. Start with a single partition containing all states

2. Iteratively refine the partition based on the transitions

3. The algorithm terminates when no further refinement is possible

4. States in the same final partition are bisimilar

This algorithm has time complexity O(mn log n), where m is the number of transitions and n is the number of states.

## 13 Hennessy-Milner Logic

### 13.1 Syntax

Hennessy-Milner Logic (HML) is a modal logic for specifying properties of processes:

![Formula, read automatically: ϕ ::= true \| ¬ϕ \| ϕ ∧ϕ \| ⟨α⟩ϕ](images/08ab0b440744.webp)

Where:

- true is always satisfied
- ¬ϕ is satisfied if ϕ is not satisfied
- ϕ ∧ψ is satisfied if both ϕ and ψ are satisfied
- ⟨α⟩ϕ is satisfied if there is an α-transition to a state satisfying ϕ Additional operators can be defined as abbreviations:
- false ≡¬true

![Formula, read automatically: • ϕ ∨ψ ≡¬(¬ϕ ∧¬ψ)](images/5b3f94ac2ca0.webp)

- \[α\]ϕ ≡¬⟨α⟩¬ϕ (meaning all α-transitions lead to states satisfying ϕ)

### 13.2 Semantics

The satisfaction relation \|= is defined inductively:

P \|= true for all P (18)

![Formula, read automatically: P \|= ¬ϕ iff P̸ \|= ϕ](images/938788f4f375.webp)

(19)

![Formula, read automatically: P \|= ϕ ∧ψ iff P \|= ϕ and P \|= ψ](images/0b8ba91c9aad.webp)

(20)

P \|= ⟨α⟩ϕ iff there exists P ′ such that P α−→P ′ and P ′ \|= ϕ (21)

We can define the semantic function �·�: HML →2Proc as:

�true�= Proc (22) �¬ϕ�= Proc \\ �ϕ� (23) �ϕ ∧ψ�= �ϕ�∩�ψ� (24)

![Formula, read automatically: �⟨α⟩ϕ�= {P \| ∃P ′.P α−→P ′ and P ′ ∈�ϕ�}](images/9d27bf6b95b2.webp)

(25)

Then, P \|= ϕ if and only if P ∈�ϕ�.

### 13.3 Examples

### 13.3.1 Basic Properties

- ”Can perform a coffee action”: ⟨coffee⟩true
- ”Cannot perform a coffee action”: ¬⟨coffee⟩true or equivalently \[coffee\]false
- ”After a coffee action, can perform a tea action”: ⟨coffee⟩⟨tea⟩true
- ”After any coffee action, must be able to perform a tea action”: \[coffee\]⟨tea⟩true

### 13.3.2 Distinguishing Non-Bisimilar Processes

Consider the processes:

![Formula, read automatically: S = a.S1 + a.S2](images/360a3fa61ec1.webp)

S1 = b.0

S2 = c.0

![Formula, read automatically: T = a.T1](images/f38a9ca93fb9.webp)

T1 = b.0 + c.0

These processes are not bisimilar. The distinguishing formula is: ϕ = ⟨a⟩(\[b\]false ∧\[c\]true)

We have S \|= ϕ (via the path to S2) but T̸ \|= ϕ.

### 13.4 Characterizing Bisimilarity

HML characterizes bisimilarity in the following sense:

\[Hennessy-Milner Theorem\] For image-finite processes (processes with a finite number of α-derivatives for each action α): P ∼Q iff for all HML formulas ϕ :

![Formula, read automatically: P \|= ϕ iff Q \|= ϕ](images/8dbb9d018fa2.webp)

This theorem establishes a deep connection between operational and logical views of processes.

### 13.4.1 Proof Sketch

1. First direction (⇒): If P ∼Q, then for all HML formulas ϕ, P \|= ϕ iff Q \|= ϕ. This can be proven by induction on the structure of ϕ.

2. Second direction (⇐): Define the relation R = {(P, Q) \| for all ϕ, P \|= ϕ iff Q \|= ϕ}. We show that R is a bisimulation.

Suppose (P, Q) ∈R and P α−→P ′. We need to show that there exists Q′ such that Q α−→Q′ and (P ′, Q′) ∈R.

By contradiction, suppose no such Q′ exists. Due to image-finiteness, there are finitely many α-derivatives of Q, say Q′1, Q′2, . . . , Q′n. For each Q′i, there must exist a formula ϕi such that P ′ \|= ϕi but Q′i̸ \|= ϕi.

![Formula, read automatically: Define ϕ = ϕ1 ∧ϕ2 ∧. . . ∧ϕn.](images/300962aab3f5.webp)

Now P \|= ⟨α⟩ϕ but Q̸ \|= ⟨α⟩ϕ, contradicting (P, Q) ∈R.

### 13.4.2 Counterexample for Non-Image-Finite Processes

The Hennessy-Milner theorem does not hold for non-image-finite processes. As a counterexample, consider:

![Formula, read automatically: Aω = � ai.0 i∈N A′ω = Aω + aω](images/dcce18e5b58e.webp)

Where ai denotes i consecutive a actions and aω denotes an infinite sequence of a actions. These processes satisfy the same HML formulas but are not bisimilar.

## 14 Logic with Recursion

### 14.1 Introduction

HML cannot express temporal properties like ”eventually” or ”always”. To address this limitation, we extend HML with recursion.

### 14.2 Example Properties

- ”Eventually a”: The process will eventually perform an a action
- ”Always not a”: The process will never perform an a action
- ”Liveness”: The process can always perform some action
- ”Fairness”: If an action is enabled infinitely often, it will eventually be performed

### 14.3 Syntax and Semantics

The syntax of the modal µ-calculus extends HML with fixed point operators:

![Formula, read automatically: ϕ ::= true \| ¬ϕ \| ϕ ∧ϕ \| ⟨α⟩ϕ \| X \| µX.ϕ](images/0eac75ceb2cd.webp)

Where:

- X is a variable
- µX.ϕ is the least fixed point of λX.ϕ

The greatest fixed point operator νX.ϕ can be defined as ¬µX.¬ϕ\[¬X/X\]. The semantics is defined with respect to an environment ρ that maps variables to sets of processes:

\[\[true\]\]ρ = P (26) \[\[¬ϕ\]\]ρ = P \\ \[\[ϕ\]\]ρ (27) \[\[ϕ ∧ψ\]\]ρ = \[\[ϕ\]\]ρ ∩\[\[ψ\]\]ρ (28)

![Formula, read automatically: \[\[⟨α⟩ϕ\]\]ρ = {P \| ∃P ′.P α−→P ′ and P ′ ∈\[\[ϕ\]\]ρ}](images/6060c50f5456.webp)

(29) \[\[X\]\]ρ = ρ(X) (30) \[\[µX.ϕ\]\]ρ = lfp(F) where F(S) = \[\[ϕ\]\]ρ\[X�→S\] (31)

### 14.4 Examples

- ”Eventually a”: µX.(⟨a⟩true ∨⟨τ⟩X)
- ”Always not a”: νX.(\[α\]false ∧\[τ\]X)
- ”Liveness”: νX.(⟨τ⟩true ∨∃α̸ = τ.⟨α⟩true) ∧\[τ\]X
- ”Deadlock freedom”: νX.(⟨−⟩true ∧\[−\]X)

## 15 Verifying Properties with the Edinburgh CWB

### 15.1 Edinburgh Concurrency Workbench

The Edinburgh Concurrency Workbench (CWB) is a tool for analyzing concurrent systems. It supports:

- Process description in CCS
- Equivalence checking (bisimulation, trace, testing)
- Model checking of modal µ-calculus properties
- Simulation and state exploration

### 15.2 Verifying Properties

### 15.2.1 Mutual Exclusion

Mutual exclusion requires that two processes never access the critical section simultaneously:

ME = νX.(\[−\]X ∧¬⟨enter1⟩⟨enter2⟩true)

### 15.2.2 Fairness

Strong fairness requires that if an action is enabled infinitely often, it will eventually be performed:

SF(a) = νY.µX.((\[−\]false∨⟨a⟩true)∨(\[−\]X∧νZ.(⟨−⟩true∧\[a\]false∧\[−\]Z) ⇒\[−\]Y ))

### 15.2.3 Liveness

Liveness requires that the system can always make progress:

Live = νX.(⟨−⟩true ∧\[−\]X)

### 15.2.4 Deadlock Freedom

Deadlock freedom requires that the system never reaches a state where no actions are possible:

DF = νX.(⟨−⟩true ∧\[−\]X)

## 16 Pi-Calculus

**16.1 From CCS to** π**-calculus**

The π-calculus, developed by Robin Milner, Joachim Parrow, and David Walker, extends CCS with the ability to communicate channel names. This allows for dynamic reconfiguration of the communication topology.

### 16.2 Syntax

![Formula, read automatically: P ::= 0 \| π.P \| P + P \| P \| P \| νx.P \|!P](images/30f991becc49.webp)

Where:

- π is a prefix, which can be:
- x(y): Receive a name on channel x and bind it to y
- x⟨y⟩: Send the name y on channel x
- τ: Silent action
- νx.P: Create a new name x with scope P
- !P: Replication (infinitely many parallel copies of P)

### 16.3 Operational Semantics

(Prefix) (32)

![Formula, read automatically: π.P π−→P](images/688a06b761ca.webp)

![Formula, read automatically: P π−→P ′ P + Q π−→P ′](images/3e13571b6dae.webp)

(Sum) (33)

![Formula, read automatically: P π−→P ′ P \| Q π−→P ′ \| Q](images/6fc971518b94.webp)

(Par) (34)

![Formula, read automatically: P −−→P ′ Q −−→Q′ x(z) x⟨y⟩ P \| Q τ−→P ′\[y/z\] \| Q′](images/14c4e42af6db.webp)

(Com) (35)

![Formula, read automatically: P π−→P ′ x /∈fn(π) νx.P π−→νx.P ′](images/2400092e113c.webp)

(Res) (36)

![Formula, read automatically: P −−→P ′ x̸ = y x = z or x ∈fn(P ′) y⟨z⟩](images/c6bff55ed681.webp)

(Open) (37)

![Formula, read automatically: νx.P −−−→P ′ y⟨νx⟩](images/395f427b7bad.webp)

![Formula, read automatically: P \|!P π−→P ′ !P π−→P ′](images/b8c3d3d4b757.webp)

(Rep) (38)

### 16.4 Example: Mobile Telephones

A model of a mobile telephone network, where a telephone can move between different base stations:

Telephone(id, base) = base⟨id⟩.base(new base).Telephone(id, new base) BaseStation(i) = id(tel id).tel id⟨basej⟩.BaseStation(i)

Network = νbase1, . . . , basen.(Telephone(id1, base1) \| . . . \| BaseStation(1) \| . . .)

### 16.5 From Modelling to Programming Languages

Process calculi like CCS and π-calculus have influenced the design of programming languages with built-in concurrency features, like Google Go, Erlang, and Clojure, which we will study next.

## 17 Google Go: Basics

### 17.1 Introduction to Go

Go is a statically typed, compiled language with built-in concurrency features, designed by Google. Key features include:

- Simple syntax inspired by C
- Garbage collection
- Concurrency primitives (goroutines, channels)
- Strong typing with type inference
- Methods and interfaces for object-oriented programming

### 17.2 Basic Syntax

![Image on page 28, not described yet](images/aedde63d6d79.webp)

### 17.3 Types and Data Structures

```
// Basic types
var i int = 42
var f float64 = 3.14
var s string = "hello"
var b bool = true
// Arrays and slices
var arr [5] int = [5] int{1, 2, 3, 4, 5}
var slc []int = []int{1, 2, 3}
slc = append(slc , 4, 5)
// Maps
var m map[string]int = map[string]int{
    "one": 1,
    "two": 2,
}
```

### 17.4 Control Structures

```
// If statement
if x > 0 {
    fmt.Println("Positive")
} else if x < 0 {
    fmt.Println("Negative")
} else {
    fmt.Println("Zero")
}
// For loop
for i := 0; i < 10; i++ {
    fmt.Println(i)
}
// Range loop
for i, v := range slc {
    fmt.Printf("Index: %d, Value: %d\n", i, v)
}
// Switch statement
switch day {
case "Monday":
    fmt.Println("Start of work week")
case "Friday":
    fmt.Println("End of work week")
default:
    fmt.Println("Regular day")
}
```

### 17.5 Functions and Methods

```
// Function
func add(a, b int) int {
    return a + b
}
// Multiple return values
func divMod(a, b int) (int , int) {
    return a / b, a % b
}
// Named return values
func divModNamed(a, b int) (quotient , remainder int) {
    quotient = a / b
    remainder = a % b
    return
}
// Variadic function
func sum(nums ... int) int {
    total := 0
    for _, num := range nums {
         total += num
     }
    return total
}
// Method
type Rectangle struct {
     width , height float64
}
func (r Rectangle) Area () float64 {
    return r.width * r.height
}
```

### 17.6 Interfaces

```
// Interface
type Shape interface {
     Area () float64
}
type Circle struct {
    radius float64
}
func (c Circle) Area () float64 {
    return math.Pi * c.radius * c.radius
}
// Both Rectangle and Circle implement the Shape
   interface
func PrintArea(s Shape) {
    fmt.Printf("Area: %f\n", s.Area ())
}
func main () {
     r := Rectangle{width: 3, height: 4}
     c := Circle{radius: 5}
    PrintArea(r)
    PrintArea(c)
}
```

## 18 Google Go: Concurrency. Part 1

### 18.1 Goroutines

Goroutines are lightweight threads managed by the Go runtime:

![Image on page 31, not described yet](images/26ab7a2d5439.webp)

### 18.2 Channels

Channels are typed conduits for sending and receiving values:

```
func sum(s []int , c chan int) {
    sum := 0
    for _, v := range s {
         sum += v
     }
     c <- sum // Send sum to channel c
}
func main () {
     s := []int{7, 2, 8, -9, 4, 0}
     c := make(chan int)
     go sum(s[:len(s)/2], c)
     go sum(s[len(s)/2:], c)
    x, y := <-c, <-c // Receive from channel c
    fmt.Println(x, y, x+y)
}
```

### 18.3 Synchronous vs. Asynchronous Communication

By default, channels in Go are synchronous (unbuffered), meaning sending and receiving operations block until the other side is ready:

```
// Synchronous channel
ch := make(chan int)
// Asynchronous (buffered) channel with capacity 10
bufferedCh := make(chan int , 10)
```

### 18.4 Select

The select statement lets a goroutine wait on multiple communication operations:

```
func fibonacci(c, quit chan int) {
    x, y := 0, 1
    for {
        select {
         case c <- x:
             x, y = y, x+y
         case <-quit:
            fmt.Println("quit")
             return
          }
     }
}
func main () {
     c := make(chan int)
    quit := make(chan int)
     go func () {
         for i := 0; i < 10; i++ {
            fmt.Println(<-c)
          }
         quit <- 0
    }()
    fibonacci(c, quit)
}
```

### 18.5 Timeouts

The select statement can be used with timeouts:

![Image on page 32, not described yet](images/7702b75b6ca1.webp)

![Image on page 33, not described yet](images/05fb36e61d2b.webp)

## 19 Google Go: Concurrency. Part 2

### 19.1 Using Select and Timeouts

Select with timeouts can be used for implementing non-blocking operations and handling slow operations:

```
func main () {
     c1 := make(chan string , 1)
     go func () {
         time.Sleep (2 * time.Second)
         c1 <- "result 1"
    }()
    select {
    case res := <-c1:
        fmt.Println(res)
    case <-time.After (1 * time.Second):
        fmt.Println("timeout 1")
     }
}
```

### 19.2 Concurrency and Shared Memory

Go follows the philosophy ”Do not communicate by sharing memory; instead, share memory by communicating.” However, it also provides traditional synchronization primitives:

![Image on page 33, not described yet](images/0ffe9eec45f1.webp)

![Image on page 34, not described yet](images/fc3b3fb30f39.webp)

### 19.3 Channels of Channels

Channels are first-class values and can be passed on channels themselves, enabling sophisticated concurrency patterns:

### 19.3.1 Server

```
type Request struct {
    args
                  []int
    resultChan chan int
}
func sum(args []int) int {
    sum := 0
    for _, v := range args {
         sum += v
     }
    return sum
}
func server(reqChan chan Request) {
    for req := range reqChan {
        req.resultChan <- sum(req.args)
     }
}
func main () {
    reqChan := make(chan Request)
     go server(reqChan)
    request := Request{
        args:
                       []int{3, 4, 5},
        resultChan: make(chan int),
     }
    reqChan <- request
    fmt.Println(<-request.resultChan) // 12
}
```

### 19.3.2 Task Splitting

```
func worker(id int , jobs <-chan int , results chan <- int)
    {
    for j := range jobs {
        fmt.Printf("Worker %d started job %d\n", id , j)
        time.Sleep(time.Second)
        fmt.Printf("Worker %d finished job %d\n", id , j)
        results <- j * 2
     }
}
func main () {
    const numJobs = 5
    jobs := make(chan int , numJobs)
    results := make(chan int , numJobs)
     // Start workers
    for w := 1; w <= 3; w++ {
         go worker(w, jobs , results)
     }
     // Send jobs
    for j := 1; j <= numJobs; j++ {
         jobs <- j
     }
    close(jobs)
     // Collect results
    for a := 1; a <= numJobs; a++ {
        <-results
     }
}
```

### 19.3.3 Replication

```
func main () {
     c := make(chan int)
     // Replicate the message to multiple receivers
    for i := 0; i < 5; i++ {
         go func(i int) {
            fmt.Printf("Receiver %d got: %d\n", i, <-c)
        }(i)
     }
     c <- 42 // Only one receiver will get this
     // Fan -out with multiple channels
    channels := make ([] chan int , 5)
    for i := range channels {
        channels[i] = make(chan int)
         go func(i int , ch chan int) {
            fmt.Printf("Dedicated receiver %d got: %d\n",
                 i, <-ch)
        }(i, channels[i])
     }
    for i, ch := range channels {
         ch <- i * 10
     }
    time.Sleep(time.Second)
}
```

### 19.3.4 Pipeline

```
func gen(nums ... int) <-chan int {
    out := make(chan int)
     go func () {
         for _, n := range nums {
             out <- n
          }
         close(out)
    }()
    return out
}
func square(in <-chan int) <-chan int {
    out := make(chan int)
     go func () {
         for n := range in {
             out <- n * n
          }
         close(out)
    }()
    return out
}
func main () {
     c := gen(2, 3, 4)
    out := square(c)
```

![Image on page 37, not described yet](images/55c26539a7fa.webp)

## 20 Google Go: Concurrency. Part 3

### 20.1 Low Level Concurrency and Memory Model

Go’s memory model defines when one goroutine can observe the effects of another:

![Image on page 37, not described yet](images/7862fe3b52c8.webp)

In this example, g might print ”0 0”, ”2 0”, or ”2 1”, but not ”0 1” because there’s a happens-before relationship between the assignment to a and b.

### 20.2 The Scheduler

Go’s runtime includes a sophisticated scheduler that manages goroutines:

- Work-stealing scheduler
- Cooperative scheduling with preemption
- Integration with the garbage collector
- GOMAXPROCS determines the number of OS threads

```
func main () {
    fmt.Printf("GOMAXPROCS: %d\n", runtime.GOMAXPROCS (0))
     // Change GOMAXPROCS
    runtime.GOMAXPROCS (4)
    fmt.Printf("GOMAXPROCS: %d\n", runtime.GOMAXPROCS (0))
}
```

### 20.3 Concluding Remarks

Go’s approach to concurrency is based on CSP (Communicating Sequential Processes), with channels as the primary means of synchronization. This design choice leads to more maintainable concurrent code compared to traditional shared-memory concurrency.

### 20.4 Erlang: Some Basic Ideas

Erlang is a functional programming language with built-in support for concurrency, distribution, and fault tolerance. Key features include:

- Actor model of concurrency
- Immutable data
- Pattern matching
- Hot code swapping
- ”Let it crash” philosophy

## 21 Erlang: Basic Features

### 21.1 Functional Programming

Erlang is a functional programming language with:

- Immutable variables
- Pattern matching
- Higher-order functions
- Recursion instead of loops

```
% Basic syntax
X = 42. % Variable binding
Y = X + 1. % Y is 43
% X = 50. % Would throw an error , variables are
   immutable
% Pattern matching
case {1, 2, 3} of
     {1, X, 3} -> X; % Matches , returns 2
     {2, _, _} -> error;
     _ -> default
end.
% Functions
factorial (0) -> 1;
factorial(N) when N > 0 -> N * factorial(N-1).
% Higher -order functions
Double = fun(X) -> X * 2 end.
Lists:map(Double , [1, 2, 3]). % Returns [2, 4, 6]
% List comprehensions
[X * 2 || X <- [1, 2, 3]]. % Returns [2, 4, 6]
```

### 21.2 Concurrency: Spawn, Send, Receive

Erlang’s concurrency is based on the actor model:

```
% Spawn a process
Pid = spawn(fun() ->
    io:format("Hello from process ~p~n", [self ()])
end).
% Send a message
Pid ! {hello , "world"}.
% Receive a message
receive
     {hello , Msg} ->
        io:format("Received: ~p~n", [Msg]);
    Other ->
        io:format("Unexpected: ~p~n", [Other])
after 1000 ->
    io:format("Timeout~n")
end.
```

### 21.3 Example: Echo Server

```
% Echo server
echo () ->
    receive
          {From , Msg} ->
             From ! {self (), Msg},
              echo ();
         stop ->
              ok
    end.
% Usage
Server = spawn(fun echo /0).
Server ! {self (), "Hello"}.
receive
     {Server , Msg} ->
        io:format("Echo: ~p~n", [Msg])
end.
Server ! stop.
```

## 22 Erlang: Robustness, Distribution, Hotswapping

### 22.1 Robustness

Erlang’s ”let it crash” philosophy is supported by process linking and monitoring:

```
% Link processes
spawn_link(fun() ->
     % This will crash the parent process too
     1 = 2 % Deliberate error
end).
% Process monitoring
Pid = spawn(fun() -> timer:sleep (1000) end).
Ref = monitor(process , Pid).
receive
     {’DOWN ’, Ref , process , Pid , Reason} ->
        io:format("Process ~p died: ~p~n", [Pid , Reason])
end.
% Supervision tree
start_link () ->
    supervisor:start_link({local , my_sup}, ?MODULE , []).
init([]) ->
    ChildSpecs = [
          {my_server , {my_server , start_link , []},
          permanent , 5000, worker , [my_server]}
     ],
    {ok , {{one_for_one , 5, 10}, ChildSpecs}}.
```

### 22.2 Distribution

Erlang processes can communicate across different machines in a transparent way:

```
% Start a node
erl -name node1@192 .168.1.100
% Connect to another node
net_adm:ping(’node2@192 .168.1.101 ’).
% Spawn a process on a remote node
Pid = spawn(’node2@192 .168.1.101 ’, fun() ->
    io:format("Hello from ~p~n", [node ()])
end).
% Send a message to a remote process
Pid ! {hello , "remote"}.
% Global registry
global:register_name(my_service , self ()).
Pid = global:whereis_name(my_service).
```

### 22.3 Hot Code Swapping

Erlang supports upgrading code without stopping the system:

```
% Version 1
-module(server).
-export([start /0, loop/0, upgrade /1]).
start () ->
    spawn(fun() -> loop () end).
loop () ->
    receive
          {From , Msg} ->
             From ! {self (), Msg},
              loop ();
          {upgrade , Fun} ->
             Fun()
    end.
upgrade(Pid) ->
    Pid ! {upgrade , fun() -> ?MODULE:loop_v2 () end}.
```

![Image on page 42, not described yet](images/b3a708161394.webp)

The key to hot code swapping is the fully qualified call ‘?MODULE:loopv2()‘, whichensuresthatthe

## 23 Clojure: Basics, Functional Parallelism, Laziness

### 23.1 Basics of Clojure

Clojure is a Lisp dialect that runs on the JVM and emphasizes functional programming with immutable data structures:

```
;; Basic syntax
(def x 42)
(def y (+ x 1)) ; y is 43
;; Functions
(defn square [x]
  (* x x))
(square 5) ; Returns 25
;; Anonymous functions
(def cube #(* % % %))
(cube 3) ; Returns 27
;; Higher-order functions
(map #(* 2 %) [1 2 3]) ; Returns (2 4 6)
;; Immutable data structures
(def v [1 2 3])
(def v2 (conj v 4)) ; v2 is [1 2 3 4], v is still [1 2
    3]
;; Destructuring
(let [[a b & rest] [1 2 3 4 5]]
  [a b rest ]) ; Returns [1 2 (3 4 5)]
```

### 23.2 Functional Parallelism

Clojure provides several constructs for parallel programming:

```
;; pmap: parallel map
(def numbers (range 1000000))
(time (doall (map #( Thread/sleep 10) (range 10))))
(time (doall (pmap #( Thread/sleep 10) (range 10))))
;; reducers: parallel reduce
(require ’[clojure.core.reducers :as r])
(time (reduce + (map inc (range 1000000))))
(time (r/fold + (r/map inc (range 1000000))))
```

### 23.3 Laziness

Clojure sequences are lazy by default, meaning they are computed only as needed:

```
;; Infinite sequence
(def natural-numbers (iterate inc 1))
(take 10 natural-numbers ) ; Returns (1 2 3 4 5 6 7 8 9
    10)
;; Lazy sequence with side effects
(def numbers-with-side-effect
  (map #(do (println %) %) (range 10)))
;; Nothing is printed until we consume the sequence
(doall (take 5 numbers-with-side-effect ))
;; Prints 0 1 2 3 4 and returns (0 1 2 3 4)
;; Lazy file processing
(with-open [rdr (clojure.java.io/reader "large-file.txt")
    ]
  (doseq [line (line-seq rdr)]
     (when (re-find #"important" line)
      (println line))))
```

## 24 Clojure: Futures and Promises, Shared Mutable State

### 24.1 Futures and Promises

Futures and promises provide a way to work with values that may not yet be available:

```
;; Future: executes a task in a separate thread
(def f (future
         (Thread/sleep 1000)
          (+ 1 2)))
;; Blocks until the result is available
(deref f) ; or @f , returns 3
;; Promise: a placeholder for a value to be delivered
   later
(def p (promise))
(def t (future
         (Thread/sleep 1000)
         (deliver p 42)))
;; Blocks until a value is delivered
(deref p 2000 :timeout) ; Returns 42, or :timeout if it
   takes > 2 seconds
```

### 24.2 Shared Mutable State

Clojure provides several reference types for managing shared mutable state:

```
;; Atom: synchronous , uncoordinated reference
(def counter (atom 0))
(swap! counter inc) ; Atomically increments the counter
(reset! counter 0) ; Sets the counter to 0
;; Ref: synchronous , coordinated reference
(def account1 (ref 1000))
(def account2 (ref 500))
(dosync
  (alter account1 - 100)
  (alter account2 + 100))
;; Agent: asynchronous reference
(def log (agent []))
(send log conj "Event 1")
(send log conj "Event 2")
;; Agents process actions in the background
(Thread/sleep 100)
@log ; Returns [" Event 1" "Event 2"]
;; Var: thread-local binding
(def ^: dynamic *db* {: connection "default"})
(binding [*db* {: connection "test"}]
  (println *db*)) ; Prints {: connection "test "}
(println *db*) ; Prints {: connection "default "}
```

### 24.3 Software Transactional Memory

Clojure’s refs use Software Transactional Memory (STM) to provide coordinated, atomic updates to multiple references:

```
;; Bank account transfer example
(defn transfer [from to amount]
  (dosync
     (alter from - amount)
     (alter to + amount)))
(def alice (ref 1000))
(def bob (ref 500))
(transfer alice bob 100)
@alice ; 900
@bob ; 600
;; Transactions can be retried if there ’s a conflict
(dotimes [_ 10]
  (future
    (transfer alice bob (rand-int 100))))
```

### 24.4 Concluding Remarks

Concurrency models in modern programming languages:

- **Go**: Communicating Sequential Processes (CSP) with channels and goroutines
- **Erlang**: Actor model with processes and message passing
- **Clojure**: Software Transactional Memory with functional programming

Each model has its strengths and weaknesses:

- CSP is good for high-throughput, CPU-bound tasks
- Actor model excels in distributed, fault-tolerant systems
- STM works well with shared state in a functional context The choice of concurrency model depends on the specific requirements of the application:
- Performance characteristics
- Distribution needs
- Fault tolerance requirements
- Programming paradigm preferences

## 25 Conclusion

This course has covered both the theoretical foundations of concurrency and its practical aspects in modern programming languages:

- **Theory**: Process calculi (CCS, -calculus), bisimulation, fixed point theory, modal logics
- **Practice**: Programming languages (Go, Erlang, Clojure) with built-in concurrency features

The connection between theory and practice is evident in how process calculi have influenced the design of concurrent programming languages:

- CSP →Go
- Actor model →Erlang
- Functional approaches →Clojure

Understanding the theoretical foundations helps in reasoning about concurrent programs and avoiding common pitfalls like race conditions, deadlocks, and livelocks. The practical languages provide efficient and expressive mechanisms for implementing concurrent systems in real-world applications.
