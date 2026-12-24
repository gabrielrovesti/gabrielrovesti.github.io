---
title: "Artificial Intelligence"
lang: en
pages: 100
---

# Artificial Intelligence

## Artificial Intelligence

### Comprehensive Course Notes

Gabriel Rovesti

May 3, 2025

*CONTENTS*

### Chapter 1

## Introduction to Artificial

## Intelligence

### 1.1 Historical Overview

Artificial Intelligence emerged as a formal discipline in 1956 during a workshop at Dartmouth College, attended by pioneers such as John McCarthy, Marvin Minsky, and Claude Shannon. The field initially focused on general principles of intelligence and problem-solving.

#### 1.1.1 Early Successes

Early achievements in AI included:

- Samuel’s Checkers program (1952): Learned weights and played at a strong amateur level
- Logic Theorist (1955): Developed by Newell & Simon to prove theorems in Principia Mathematica using search and heuristics
- General Problem Solver (GPS): A more general approach to problemsolving

#### 1.1.2 Expert Systems Era (1970s-1980s)

Expert systems represented a significant paradigm in AI development:

- Systems designed to elicit domain-specific knowledge from experts in the form of rules
- DENDRAL: Inferred molecular structure from mass spectrometry data
- MYCIN: Diagnosed blood infections and recommended antibiotics
- XCON: Converted customer orders into parts specifications, saving DEC \$40 million annually by 1986 12 *CHAPTER 1. INTRODUCTION TO ARTIFICIAL INTELLIGENCE*

#### 1.1.3 Neural Networks Development

Neural networks have had a complex history in AI:

- 1943: McCulloch and Pitts introduced artificial neural networks, connecting neural circuitry and logic
- 1969: Minsky and Papert’s "Perceptrons" book showed limitations of linear models (unable to solve XOR), which slowed neural networks research
- 1986: Rumelhardt, Hinton, and Williams popularized backpropagation for training multi-layer networks
- 1989: LeCun applied convolutional neural networks to recognize handwritten digits for USPS

#### 1.1.4 Deep Learning Revolution

Deep learning has transformed AI in recent years:

- AlexNet (2012): Made huge gains in object recognition, transforming computer vision
- AlphaGo (2016): Used deep reinforcement learning to defeat world champion Lee Sedol
- Foundation Models (since 2019): GPT series, DALL·E, and other large language and multimodal models have shown impressive capabilities across various domains

### 1.2 AI Agent Architecture

#### 1.2.1 Definition of Intelligent Agents

An intelligent (or rational) agent is an entity that:

- Perceives its environment through sensors
- Acts upon the environment through actuators
- Aims to achieve its goals as much as possible given available information
- Can be viewed abstractly as a function mapping perception sequences to actions:

![Formula, read automatically: f : P ∗→A](images/424de656337f.webp)

where P ∗represents all possible sequences of perceptions and A represents actions *1.2. AI AGENT ARCHITECTURE*

#### 1.2.2 PEAS Framework

To design a rational agent, we must specify the PEAS components:

- **P**erformance measure: How success is evaluated
- **E**nvironment: The context in which the agent operates
- **A**ctuators: How the agent can execute actions
- **S**ensors: How the agent perceives the environment

Example for an autonomous taxi:

| Component | Description |
| --- | --- |
| Performance Measure | Safety, reaching destination, profit, legal operation, passen- ger comfort, etc. |
| Environment | Roads, traffic, pedestrians, passengers, weather conditions, etc. |
| Actuators | Steering, acceleration, braking, signals, display, etc. |
| Sensors | Cameras, LIDAR, GPS, speedometer, engine sensors, etc. |

Table 1.1: PEAS example for an autonomous taxi

#### 1.2.3 Environment Types

Environment properties significantly impact agent design:

| Property | Description |
| --- | --- |
| Observable vs. Partially Observable | Whether the agent’s sensors give access to the complete state of the environment |
| Deterministic vs. Stochastic | Whether the next state is completely determined by the cur- rent state and action |
| Episodic vs. Sequential | Whether the agent’s experience is divided into independent episodes |
| Static vs. Dynamic | Whether the environment can change while the agent is de- liberating |
| Discrete vs. Continuous | Whether the state of the environment has a finite number of distinct states |
| Single-agent vs. Multi-agent | Whether the agent is operating alone or with other agents |

Table 1.2: Environment properties affecting agent design

#### 1.2.4 Agent Types

Four main types of agents with increasing complexity:

14 *CHAPTER 1. INTRODUCTION TO ARTIFICIAL INTELLIGENCE* **Simple Reflex Agents**

- Select actions based only on current percept
- Implement condition-action rules (if-then)
- No memory of past percepts
- Limited in partially observable environments

![Image on page 14, not described yet](images/46f4bfca77a1.webp)

Figure 1.1: Simple reflex agent architecture

**Model-Based Reflex Agents**

- Maintain internal state tracking the unobserved aspects of the world
- Update state based on percept history and environment model
- Select actions using condition-action rules based on current state

![Image on page 14, not described yet](images/b92b87015aca.webp)

Figure 1.2: Model-based reflex agent architecture *1.2. AI AGENT ARCHITECTURE*

**Goal-Based Agents**

- Consider future actions and the desirability of their outcomes
- Search and planning capabilities to find action sequences that achieve goals
- More flexible than reflex agents as explicit goals can be modified

![Image on page 15, not described yet](images/384decbe1905.webp)

Figure 1.3: Goal-based agent architecture

**Utility-Based Agents**

- Maximize "happiness" or utility function that maps states to real numbers
- Can handle conflicting goals and uncertainty in action outcomes
- Makes optimal decisions in complex environments

**Learning Agents**

- Improve performance through experience
- Can start with little knowledge and become more competent over time
- Components: learning element (improves performance), performance element (selects actions), critic (provides feedback), problem generator (suggests exploratory actions) 16 *CHAPTER 1. INTRODUCTION TO ARTIFICIAL INTELLIGENCE*

![Image on page 16, not described yet](images/01c8f92b03c8.webp)

Figure 1.4: Utility-based agent architecture

### 1.3 Environment Representations

Different ways to represent the environment:

- **Atomic representation**: Each state is indivisible, no internal structure
- **Factored representation**: States split into a fixed set of variables or attributes
- **Structured representation**: Objects and their various relationships can be described explicitly

### Chapter 2

## Problem Solving and Search

### 2.1 Problem Formulation

A problem can be formally defined by four components:

- **Initial state**: The starting situation
- **Successor function**: Defines available actions and their results
- **Goal test**: Determines if a given state is a goal state
- **Path cost**: Function that assigns a cost to each path

Alternatively, we can separate:

- **Actions**: What can be performed in a given state
- **Transition model**: The effect of each action

A solution is a sequence of actions leading from the initial state to a goal state.

### 2.2 Uninformed Search Strategies

Uninformed (or blind) search strategies use only the information provided in the problem definition.

#### 2.2.1 Breadth-First Search (BFS)

- Expands shallowest unexpanded node first
- Implementation: fringe is a FIFO queue
- Properties:
- Complete: Yes (if branching factor b is finite)

*CHAPTER 2. PROBLEM SOLVING AND SEARCH* **–** Time complexity: O(bd) where d is solution depth **–** Space complexity: O(bd)

- Optimal: Yes (if all step costs are equal)

#### 2.2.2 Uniform-Cost Search

- Expands least-cost unexpanded node first
- Implementation: fringe is a priority queue ordered by path cost
- Equivalent to BFS if all step costs are equal
- Properties:
- Complete: Yes (if step costs ≥ϵ \> 0)
- Time complexity: O(b1+⌊C∗/ϵ⌋) where C∗is the cost of optimal solution
- Space complexity: O(b1+⌊C∗/ϵ⌋)
- Optimal: Yes

#### 2.2.3 Depth-First Search (DFS)

- Expands deepest unexpanded node first
- Implementation: fringe is a LIFO queue (stack)
- Properties:
- Complete: No (can get stuck in infinite loops)
- Complete in finite spaces with cycle detection
- Time complexity: O(bm) where m is maximum depth **–** Space complexity: O(bm)
- Optimal: No

#### 2.2.4 Iterative Deepening Search (IDS)

- Performs DFS with increasing depth limits
- Combines benefits of DFS (space efficiency) and BFS (completeness and optimality)
- Properties:
- Complete: Yes (if b is finite)
- Time complexity: O(bd)
- Space complexity: O(bd)
- Optimal: Yes (if all step costs are equal) *2.3. INFORMED SEARCH STRATEGIES*

#### 2.2.5 Bidirectional Search

- Searches forward from initial state and backward from goal
- Terminates when the two searches meet
- Properties:
- Complete: Yes (if b is finite)
- Time complexity: O(bd/2)
- Space complexity: O(bd/2)
- Optimal: Yes (if using BFS in both directions)

### 2.3 Informed Search Strategies

Informed search strategies use problem-specific knowledge beyond the definition of the problem to find solutions more efficiently.

#### 2.3.1 Best-First Search

- Uses an evaluation function f(n) for each node
- Expands the node with the lowest f(n) value
- Implementation: fringe is a priority queue ordered by f(n)

#### 2.3.2 Greedy Search

- Evaluation function f(n) = h(n) (heuristic function)
- h(n) estimates cost from n to the nearest goal
- Expands node that appears to be closest to goal
- Properties:
- Complete: No (can get stuck in loops)
- Complete in finite space with repeated-state checking **–** Time complexity: O(bm), but a good heuristic can significantly improve this
- Space complexity: O(bm)
- Optimal: No

*CHAPTER 2. PROBLEM SOLVING AND SEARCH*

#### 2.3.3 A\* Search

- Evaluation function f(n) = g(n) + h(n)
- g(n) is the cost from start to node n
- h(n) is the estimated cost from n to goal
- Requires an admissible heuristic (never overestimates)
- Properties:
- Complete: Yes (unless there are infinitely many nodes with f ≤ f(G))
- Time complexity: Exponential in \[relative error in h × length of solution\]
- Space complexity: Keeps all nodes in memory
- Optimal: Yes, if h(n) is admissible

#### 2.3.4 Consistency in Heuristics

A heuristic is consistent (or monotonic) if:

![Formula, read automatically: h(n) ≤c(n, a, n′) + h(n′)](images/bab834e7c3eb.webp)

where c(n, a, n′) is the cost of reaching n′ from n via action a.

If h is consistent, then:

f(n′) = g(n′) + h(n′) = g(n) + c(n, a, n′) + h(n′) ≥g(n) + h(n) = f(n) This means f(n) is non-decreasing along any path, ensuring optimality in graph search.

#### 2.3.5 Memory-Bounded Search Algorithms

A\* has high memory requirements. Several alternatives exist:

**Iterative Deepening A\* (IDA\*)**

- Like iterative deepening but uses f-value cutoffs
- At each iteration, performs depth-first search with a cutoff on f(n)
- Memory complexity: O(bd) *2.4. LOCAL SEARCH ALGORITHMS*

**Recursive Best-First Search (RBFS)**

- Recursive algorithm that attempts to mimic A\* but with linear space
- Keeps track of the f-value of the best alternative path
- Backs up when current node exceeds this alternative value
- Memory complexity: O(bd)

**Simplified Memory-Bounded A\* (SMA\*)**

- Expands best nodes like A\* until memory is full
- When memory is full, drops the worst leaf node
- Stores the f-value of dropped nodes with their parents
- Properties:
- Complete only if solution can be kept in memory
- Optimal if any optimal solution is reachable (otherwise returns best reachable solution)

#### 2.3.6 Heuristic Functions

- A heuristic function h(n) estimates the cost from state n to the goal
- An admissible heuristic never overestimates the true cost
- A consistent heuristic satisfies the triangle inequality
- If h2(n) ≥h1(n) for all n (both admissible), then h2 dominates h1 and is better for search
- Admissible heuristics can be derived from relaxed problems
- h(n) = max(ha(n), hb(n)) combines admissible heuristics into a stronger one

Example: For the 8-puzzle:

- h1(n) = number of misplaced tiles
- h2(n) = sum of Manhattan distances of each tile from its goal position

### 2.4 Local Search Algorithms

Local search algorithms keep only a current state and try to improve it. Useful for optimization problems where the path to the solution is irrelevant.

*CHAPTER 2. PROBLEM SOLVING AND SEARCH*

#### 2.4.1 Hill Climbing

- Moves to neighbor with highest value
- Terminates at a local maximum
- Problems: local maxima, plateaus, ridges
- Variants:
- Stochastic hill climbing: chooses randomly among uphill moves **–** First-choice hill climbing: generates successors randomly until finding an improvement
- Random-restart hill climbing: performs a series of hill climbs from random initial states

#### 2.4.2 Simulated Annealing

- Allows "bad" moves to escape local optima
- Probability of accepting a worse state depends on:
- How much worse it is
- A temperature parameter that decreases over time
- Probability of accepting a move that decreases value by ∆E at temperature T:

P(accept) = e−∆E/T

- Guaranteed to find global optimum if cooled slowly enough

#### 2.4.3 Local Beam Search

- Keeps track of k states rather than just one
- Generates all successors of these k states
- Selects the k best successors from the entire list
- Problem: Can still get stuck if all k states end up on same local hill

#### 2.4.4 Genetic Algorithms

- Maintain a population of states (individuals)
- New generation formed by:
- Selection: Choose pairs based on fitness
- Crossover: Combine parts of two individuals *2.5. ONLINE SEARCH*
- Mutation: Random changes to introduce diversity
- Works best when subcomponents of a solution are meaningful

### 2.5 Online Search

In online search, the agent doesn’t know the transition model or what states exist.

#### 2.5.1 Online Search Characteristics

- Agent knows only:
- Actions available in the current state
- Step cost function
- Goal test
- Must interleave computation and action
- Exploration is required to find good solutions

#### 2.5.2 Online Search Algorithms

**Online Depth-First Search**

- Applies DFS in an online setting
- Keeps track of unexplored actions and paths taken
- Backtracks when necessary
- Works only in safely explorable state spaces

**Learning Real-Time A\* (LRTA\*)**

- Maintains cost estimates H(s) for each visited state
- Initially, H(s) = h(s) (heuristic value)
- Updates H(s) based on experience:

![Formula, read automatically: H(s) ←min(c(s, a, s′) + H(s′)) a](images/af71ca65fcce.webp)

- Selects action with lowest estimated total cost
- Eventually learns accurate cost estimates and finds optimal paths *CHAPTER 2. PROBLEM SOLVING AND SEARCH*

### Chapter 3

## Adversarial Search

### 3.1 Game Theory Basics

Adversarial search deals with environments where multiple agents have conflicting goals.

#### 3.1.1 Game Types

Games can be categorized along several dimensions:

- Perfect vs. imperfect information
- Deterministic vs. stochastic
- Zero-sum vs. general-sum
- Sequential vs. simultaneous moves

#### 3.1.2 Game Representation

Games are typically represented as:

- Initial state
- Players (often MAX and MIN in two-player games)
- Actions available to each player in each state
- Transition model defining results of actions
- Terminal test to identify end of game
- Utility function (or payoff) defining outcome value for each player *CHAPTER 3. ADVERSARIAL SEARCH*

### 3.2 Minimax Algorithm

For deterministic, perfect-information, zero-sum games:

- MAX tries to maximize the score
- MIN tries to minimize the score
- Optimal strategy: Choose move that leads to best achievable outcome against optimal opponent

**Algorithm 1** Minimax Algorithm 1: **function** Minimax(state) 2: **if** Terminal-Test(state) **then return** Utility(state) 3: **end if** 4: **if** Player(state) = MAX **then** 5: value ←−∞ 6: **for all** action in Actions(state) **do** 7: value ←MAX(value, Minimax(Result(state, action))) 8: **end for** 9: **else** 10: value ←∞ 11: **for all** action in Actions(state) **do** value ←MIN(value, Minimax(Result(state, action))) 12:

13: **end for** 14: **end ifreturn** value 15: **end function**

#### 3.2.1 Minimax Properties

- Complete: Yes, if tree is finite
- Optimal: Yes, against optimal opponent
- Time complexity: O(bm) where b is branching factor and m is maximum depth
- Space complexity: O(bm) with depth-first exploration

### 3.3 Alpha-Beta Pruning

Alpha-beta pruning is an optimization for the minimax algorithm that eliminates branches that cannot influence the final decision.

*3.3. ALPHA-BETA PRUNING*

- α = best value found so far for MAX along the current path
- β = best value found so far for MIN along the current path
- Prune when current node’s value is guaranteed to be worse than an alternative

**Algorithm 2** Alpha-Beta Pruning Algorithm 1: **function** Alpha-Beta-Search(state) 2: value ←Max-Value(state, −∞, ∞) **return** action that produces value 3: **end function** 4: **function** Max-Value(state, α, β) 5: **if** Terminal-Test(state) **then return** Utility(state) 6: **end if** 7: value ←−∞ 8: **for all** action in Actions(state) **do** 9: value ←MAX(value, Min-Value(Result(state, action), α, β)) 10: **if** value ≥β **then return** value ▷Prune 11: **end if** 12: α ←MAX(α, value) 13: **end forreturn** value 14: **end function** 15: **function** Min-Value(state, α, β) 16: **if** Terminal-Test(state) **then return** Utility(state) 17: **end if** 18: value ←∞ 19: **for all** action in Actions(state) **do** 20: value ←MIN(value, Max-Value(Result(state, action), α, β)) 21: **if** value ≤α **then return** value ▷Prune 22: **end if** 23: β ←MIN(β, value) 24: **end forreturn** value 25: **end function**

#### 3.3.1 Alpha-Beta Properties

- Does not affect final result compared to minimax
- Best-case time complexity: O(bm/2) with perfect ordering
- Perfect ordering: examine best moves first
- With good move ordering, can effectively "double" the search depth *CHAPTER 3. ADVERSARIAL SEARCH*

### 3.4 Resource Limits and Evaluation Functions

In practice, we can’t search to terminal states for complex games like chess.

#### 3.4.1 Evaluation Functions

- Replace utility function with heuristic evaluation function
- Estimate the expected utility of the game from a given position
- Often a weighted linear sum of features:

eval(s) = w1f1(s) + w2f2(s) + . . . + wnfn(s)

- Example (chess): eval(s) = w1 · material + w2 · mobility + . . .

#### 3.4.2 Cutoff Test

- Replace terminal test with a cutoff test
- Typically based on maximum depth and sometimes other factors
- Apply evaluation function at cutoff nodes

#### 3.4.3 Horizon Effect

- Problem where an agent delays inevitable negative events so they fall beyond the search horizon
- Solutions:
- Quiescence search: Continue search at "unstable" positions **–** Singular extensions: Extend search for particularly promising or threatening moves

### 3.5 Games with Chance

For games with randomness (dice, cards, etc.), we need to consider expected outcomes.

#### 3.5.1 Expectiminimax

#### 3.5.2 Expectiminimax Properties

- Time complexity: O(bm · nm) where n is number of chance outcomes
- Exact utility values matter (not just their ordering)
- Alpha-beta pruning is less effective but still possible *3.6. PARTIALLY OBSERVABLE GAMES*

**Algorithm 3** Expectiminimax Algorithm 1: **function** Expectiminimax(state) 2: **if** Terminal-Test(state) **then return** Utility(state) 3: **end if** 4: **if** Player(state) = MAX **then** 5: value ←−∞ 6: **for all** action in Actions(state) **do** value ←MAX(value, Expectiminimax(Result(state, action))) 7:

8: **end for** 9: **else if** Player(state) = MIN **then** 10: value ←∞ 11: **for all** action in Actions(state) **do** 12: value ←MIN(value, Expectiminimax(Result(state, action))) 13: **end for** 14: **else if** Player(state) = CHANCE **then** 15: value ←0 16: **for all** outcome r with probability P(r) **do** value ←value + P(r) \* Expectiminimax(Result(state, r)) 17:

18: **end for** 19: **end ifreturn** value 20: **end function**

### 3.6 Partially Observable Games

In games like poker or bridge, players don’t have perfect information about the state.

#### 3.6.1 Information Sets

- An information set is a collection of states that are indistinguishable to the player
- Players must use the same strategy for all states in an information set

#### 3.6.2 Strategies for Partially Observable Games

- Determinization: Sample from possible game states and apply perfectinformation techniques
- State evaluation: Compute expected value over all possible actual states
- Perfect information Monte Carlo: Repeatedly sample determinizations and search them

*CHAPTER 3. ADVERSARIAL SEARCH*

- Information set search: Consider all possible states consistent with the observed history

### Chapter 4

## Knowledge Representation:

## Propositional Logic

### 4.1 Knowledge-Based Agents

Knowledge-based agents use a knowledge base (KB) to represent facts about the world and use logical inference to make decisions.

#### 4.1.1 Architecture

- TELL: Informs the KB what the agent perceives
- ASK: Queries the KB about what action to take
- The knowledge base consists of sentences in a formal language

### 4.2 Propositional Logic

#### 4.2.1 Syntax

- Atomic sentences: True, False, P, Q, R, ...
- Complex sentences formed using logical connectives:
- Negation: ¬ (not)
- Conjunction: ∧(and)
- Disjunction: ∨(or)
- Implication: ⇒(if-then)
- Biconditional: ⇔(if and only if) 32*CHAPTER 4. KNOWLEDGE REPRESENTATION: PROPOSITIONAL LOGIC*

#### 4.2.2 Semantics

- Truth values assigned to atomic sentences
- Truth values of complex sentences determined by truth tables
- A model m is an assignment of truth values to all propositional symbols
- m is a model of a sentence α if α is true in m
- M(α) is the set of all models of α

#### 4.2.3 Entailment

- KB \|= α means "α is entailed by KB"
- This holds if α is true in all models where KB is true
- Formally: KB \|= α if and only if M(KB) ⊆M(α)

### 4.3 Inference Algorithms

#### 4.3.1 Inference by Enumeration

- List all possible models
- Check each model to see if it satisfies KB
- For each such model, check if it satisfies α
- Time complexity: O(2n) for n symbols

#### 4.3.2 Forward Chaining

For KB of Horn clauses (clauses with at most one positive literal):

- Applies Modus Ponens repeatedly
- Start with known atomic facts
- Apply rules whose premises are satisfied to derive new facts
- Continue until query is derived or no new facts can be derived
- Complete for Horn clause KBs
- Linear time complexity in the size of the KB *4.3. INFERENCE ALGORITHMS*

**Algorithm 4** Forward Chaining Algorithm 1: **function** FC-Entails?(KB, q) 2: count ←a table mapping clauses to number of unsatisfied premises 3: inferred ←a table mapping symbols to boolean (all false initially) 4: agenda ←a queue of symbols known to be true in KB 5: **while** agenda is not empty **do** 6: p ←Pop(agenda) 7: **if** p = q **then return** true 8: **end if** 9: **if** inferred\[p\] = false **then** 10: inferred\[p\] ←true **for all** clause c in KB where p is in c.PREMISE **do** 11:

12: decrement count\[c\] **if** count\[c\] = 0 **then** 13:

14: add c.CONCLUSION to agenda **end if** 15:

16: **end for** 17: **end if** 18: **end whilereturn** false 19: **end function**

#### 4.3.3 Backward Chaining

- Works backward from the query
- Find rules that could conclude the query
- Recursively prove the premises of these rules
- Depth-first recursive proof search
- Can be more efficient by avoiding irrelevant facts

#### 4.3.4 Resolution

- Complete inference method for propositional logic
- Requires conversion to Conjunctive Normal Form (CNF)
- CNF: Conjunction of disjunctions of literals
- Resolution rule: ℓ1∨···∨ℓi−1∨ℓi+1∨···∨ℓk∨m1∨···∨mj−1∨mj+1∨···∨mn where ℓi

![Formula, read automatically: ℓ1∨···∨ℓk, m1∨···∨mn](images/39a277fb2034.webp)

and mj are complementary literals 34*CHAPTER 4. KNOWLEDGE REPRESENTATION: PROPOSITIONAL LOGIC* **Algorithm 5** Backward Chaining Algorithm 1: **function** BC-Entails?(KB, q) **return** BC-Or(KB, q, {}) 2: **end function** 3: **function** BC-Or(KB, goal, substitution) 4: **if** substitution = failure **then return** false 5: **end if** 6: **if** goal is empty **then return** substitution 7: **end if** 8: first, rest ←First(goal), Rest(goal) 9: **for all** rule r in KB **do** 10: (lhs ⇒rhs) ←standardize-variables(r) 11: **for all** θ in BC-And(KB, lhs, Unify(rhs, first, substitution)) **do** 12: result ←BC-Or(KB, rest, θ) **if** result̸ = failure **then return** result 13:

14: **end if** 15: **end for** 16: **end forreturn** failure 17: **end function** 18: **function** BC-And(KB, goals, substitution)

```
19: if substitution = failure then return {}
```

20: **end if**

```
21: if goals is empty then return {substitution}
```

22: **end if** 23: first, rest ←First(goals), Rest(goals)

![Formula, read automatically: 24: return ∪θ∈BC-Or(KB,first,substitution)BC-And(KB, rest, θ)](images/0fa4804afff8.webp)

25: **end function**

**Converting to CNF**

Steps to convert a sentence to CNF:

1. Eliminate biconditionals: α ⇔β becomes (α ⇒β) ∧(β ⇒α)

2. Eliminate implications: α ⇒β becomes ¬α ∨β

3. Move negation inwards using De Morgan’s laws:

- ¬(α ∧β) becomes ¬α ∨¬β
- ¬(α ∨β) becomes ¬α ∧¬β
- ¬¬α becomes α

4. Apply distributivity: α ∨(β ∧γ) becomes (α ∨β) ∧(α ∨γ) *4.3. INFERENCE ALGORITHMS*

**Algorithm 6** Resolution Algorithm 1: **function** PL-Resolution(KB, α) 2: clauses ←the set of clauses in the CNF representation of KB ∧¬α

```
3: new ←{}
```

4: **while** true **do** 5: **for all** pairs of clauses Ci, Cj in clauses **do** 6: resolvents ←PL-Resolve(Ci, Cj) **if** resolvents contains the empty clause **then return** true 7:

8: **end if** new ←new ∪resolvents 9:

10: **end for** 11: **if** new ⊆clauses **then return** false 12: **end if** 13: clauses ←clauses ∪new 14: **end while** 15: **end function**

**Completeness of Resolution**

Resolution is complete: if KB \|= α, then resolution will derive a contradiction from KB ∧¬α.

This is proven through the ground resolution theorem:

- If a set of clauses is unsatisfiable, then the resolution closure of those clauses contains the empty clause
- The resolution closure is the set of all clauses derivable by repeated application of the resolution rule 36*CHAPTER 4. KNOWLEDGE REPRESENTATION: PROPOSITIONAL LOGIC*

### Chapter 5

## First-Order Logic

### 5.1 Limitations of Propositional Logic

- Cannot express general relationships about objects
- Cannot express properties that hold for all or some objects
- Requires separate proposition for each fact about each object

### 5.2 First-Order Logic Syntax

#### 5.2.1 Basic Elements

- Constants: Objects in the domain (e.g., KingJohn, 2, UCB)
- Predicates: Relations or properties (e.g., Brother, \>)
- Functions: Mappings from objects to objects (e.g., Sqrt, LeftLegOf)
- Variables: Stand for objects (e.g., x, y, a, b)
- Connectives: ∧, ∨, ¬, ⇒, ⇔
- Equality: =
- Quantifiers: ∀(universal), ∃(existential)

#### 5.2.2 Terms and Sentences

- Term: Constant, variable, or function applied to terms
- Atomic sentence: Predicate applied to terms, or equality between terms
- Complex sentences: Built from atomic sentences using connectives and quantifiers

*CHAPTER 5. FIRST-ORDER LOGIC*

Examples:

![Formula, read automatically: • Brother(KingJohn, RichardTheLionheart)](images/dff72ca8526d.webp)

![Formula, read automatically: • ∀x King(x) ∧Greedy(x) ⇒Evil(x)](images/2bf42cc63328.webp)

![Formula, read automatically: • ∃x Crown(x) ∧OnHead(x, John)](images/9d16ae62acc3.webp)

### 5.3 First-Order Logic Semantics

#### 5.3.1 Models

- Domain: Set of objects in the world
- Interpretation: Maps constants to objects, predicates to relations, functions to functional relations
- Model: Domain + Interpretation

#### 5.3.2 Quantifiers

- Universal quantification: ∀x P(x) is true iff P(x) is true for all values of x in the domain
- Existential quantification: ∃x P(x) is true iff P(x) is true for at least one value of x in the domain

Properties of quantifiers:

- ∀x∀y is the same as ∀y∀x
- ∃x∃y is the same as ∃y∃x
- ∀x∃y is not the same as ∃y∀x
- Quantifier duality:

![Formula, read automatically: – ∀x P(x) ≡¬∃x ¬P(x)](images/0e1cd69090d1.webp)

![Formula, read automatically: – ∃x P(x) ≡¬∀x ¬P(x)](images/b8409089733c.webp)

### 5.4 Inference in First-Order Logic

#### 5.4.1 Universal Instantiation (UI)

![Formula, read automatically: ∀v α α\[v/g\]](images/70dd98aab394.webp)

where α\[v/g\] means α with variable v replaced by ground term g.

*5.4. INFERENCE IN FIRST-ORDER LOGIC*

Example:

![Formula, read automatically: ∀x King(x) ∧Greedy(x) ⇒Evil(x)](images/921e09f7dfa0.webp)

yields

![Formula, read automatically: King(John) ∧Greedy(John) ⇒Evil(John)](images/7d51066775d8.webp)

#### 5.4.2 Existential Instantiation (EI)

![Formula, read automatically: ∃v α α\[v/k\]](images/1f59c8e02285.webp)

where k is a new constant symbol not occurring elsewhere in the KB.

Example:

![Formula, read automatically: ∃x Crown(x) ∧OnHead(x, John)](images/4834d6a9ff24.webp)

yields

![Formula, read automatically: Crown(C1) ∧OnHead(C1, John)](images/bc3d1988260c.webp)

where C1 is a new constant symbol (Skolem constant).

#### 5.4.3 Unification

- Unification finds substitutions that make different logical expressions identical
- θ is a unifier for expressions p and q if pθ = qθ
- Most general unifier (MGU) is the unifier that makes the fewest commitments

#### 5.4.4 Generalized Modus Ponens (GMP)

![Formula, read automatically: p′1, p′2, . . . , p′n, (p1 ∧p2 ∧. . . ∧pn ⇒q) qθ](images/4983fcc8b4a7.webp)

where θ is a unifier such that p′iθ = piθ for all i.

#### 5.4.5 Forward Chaining for FOL

- Similar to propositional forward chaining
- Uses unification to match rule premises with facts
- Complete for first-order definite clauses

*CHAPTER 5. FIRST-ORDER LOGIC*

**Algorithm 7** Unification Algorithm 1: **function** Unify(α, β, θ) 2: **if** θ = failure **then return** failure 3: **else if** α = β **then return** θ 4: **else if** α is a variable **then return** Unify-Var(α, β, θ) 5: **else if** β is a variable **then return** Unify-Var(β, α, θ) 6: **else if** α and β are compounds **then return** Unify(args(α), args(β), Unify(op(α), op(β), θ)) 7: **else if** α and β are lists **then return** Unify(rest(α), rest(β), Unify(first(α), first(β), θ)) 8: **elsereturn** failure 9: **end if** 10: **end function**

#### 5.4.6 Backward Chaining for FOL

- Similar to propositional backward chaining
- Uses unification to match goals with rule conclusions
- Forms the basis for logic programming (e.g., Prolog)

#### 5.4.7 Resolution for FOL

- Generalizes propositional resolution
- Requires conversion to Conjunctive Normal Form
- Uses unification to match complementary literals
- Complete for first-order logic

**Converting to CNF**

Steps to convert a first-order logic sentence to CNF:

1. Eliminate implications and biconditionals

2. Move negation inwards

3. Standardize variables (each quantifier should use a different variable) 4. Skolemize (eliminate existential quantifiers)

5. Drop universal quantifiers

6. Distribute ∧over ∨ *5.4. INFERENCE IN FIRST-ORDER LOGIC*

**Skolemization**

- Replace existentially quantified variables with Skolem functions or constants
- If ∃x is not within the scope of any universal quantifier, replace x with a new constant
- If ∃x is within the scope of universal quantifiers ∀y1, . . . , ∀yn, replace x with a new function f(y1, . . . , yn)

Example:

![Formula, read automatically: ∀x \[∃y Animal(y) ∧Loves(x, y)\] ⇒∃z Loves(z, x)](images/e3c32bb37259.webp)

becomes

![Formula, read automatically: ∀x \[Animal(F(x)) ∧Loves(x, F(x))\] ⇒Loves(G(x), x)](images/9da0ead4b8ae.webp)

where F and G are Skolem functions.

*CHAPTER 5. FIRST-ORDER LOGIC*

### Chapter 6

## Uncertainty and Probabilistic

## Reasoning

### 6.1 Motivation

Logical agents have significant limitations:

- Laziness: Too much work to list all possible exceptions to rules
- Theoretical ignorance: Not all domains have complete theories
- Practical ignorance: Not all relevant facts are knowable

### 6.2 Probability Theory Basics

#### 6.2.1 Probability Model

- Sample space Ω: Set of all possible worlds
- Probability distribution P: Function assigning probabilities to worlds
- Event: Subset of possible worlds
- P(a): Probability of proposition a being true

#### 6.2.2 Axioms of Probability

- 0 ≤P(a) ≤1 for any proposition a
- P(True) = 1 and P(False) = 0
- P(a ∨b) = P(a) + P(b) −P(a ∧b) 44 *CHAPTER 6. UNCERTAINTY AND PROBABILISTIC REASONING*

#### 6.2.3 Conditional Probability

- P(a\|b): Probability of a given that b is true
- Definition: P(a\|b) = P(a∧b)

P(b) if P(b)̸ = 0

- Product rule: P(a ∧b) = P(a\|b)P(b) = P(b\|a)P(a)

### 6.3 Inference Using Full Joint Distributions

- The joint distribution specifies P(X1, X2, . . . , Xn) for all combinations of values of the random variables
- Any probability query can be answered by summing over the joint distribution
- For query P(Y \|e) where e is evidence:

![Formula, read automatically: P(Y \|e) = α � P(Y, z, e) z](images/38944309c40c.webp)

where z represents all unobserved variables

- Normalization constant α = 1

P(e) ensures probabilities sum to 1

### 6.4 Independence

- Variables X and Y are independent if P(X\|Y ) = P(X) or equivalently P(Y \|X) = P(Y )
- Independence can also be expressed as P(X, Y ) = P(X)P(Y )
- Independence allows decomposing the joint distribution:

![Formula, read automatically: P(X1, X2, . . . , Xn) = � P(Xi) n](images/010d0847cbf4.webp)

i=1

### 6.5 Conditional Independence

- Variables X and Y are conditionally independent given Z if P(X\|Y, Z) =

![Formula, read automatically: P(X\|Z)](images/57f50eeb0168.webp)

- Equivalent forms:

![Formula, read automatically: – P(Y \|X, Z) = P(Y \|Z) – P(X, Y \|Z) = P(X\|Z)P(Y \|Z)](images/0e1ee0b5a585.webp)

- Allows more compact representations even when variables are not completely independent *6.6. BAYES’ RULE*

### 6.6 Bayes’ Rule

- Derived from the product rule:

![Formula, read automatically: P(a\|b) = P(b\|a)P(a)](images/a7dd0b7d2d51.webp)

P(b)

- Useful for computing diagnostic probabilities from causal probabilities

![Formula, read automatically: • E.g., P(disease\|symptoms) = P(symptoms\|disease)P(disease) P(symptoms)](images/857b9658937f.webp)

### 6.7 Naive Bayes Models

- Structure: Cause →Effects
- Assumes effects are conditionally independent given the cause:

![Formula, read automatically: P(Cause, Effect1, . . . , Effectn) = P(Cause) � P(Effecti\|Cause) n](images/f19d7a80cf89.webp)

i=1

- Total number of parameters is linear in n
- Widely used for classification despite simplistic assumptions

### 6.8 Bayesian Networks

#### 6.8.1 Structure

- Directed acyclic graph representing dependencies among variables
- Each node corresponds to a random variable
- Each node Xi has a conditional probability distribution P(Xi\|Parents(Xi))
- The network represents the joint distribution as:

![Formula, read automatically: P(X1, X2, . . . , Xn) = � P(Xi\|Parents(Xi)) n](images/cb1d814ab155.webp)

i=1

#### 6.8.2 Example Bayesian Network

#### 6.8.3 Advantages of Bayesian Networks

- Compact representation: Only need to specify conditional probabilities for each node given its parents
- For n Boolean variables:

46 *CHAPTER 6. UNCERTAINTY AND PROBABILISTIC REASONING*

![Image on page 46, not described yet](images/4075fc55449d.webp)

Figure 6.1: Example Bayesian network with 5 variables **–** Full joint distribution: 2n −1 parameters

- Bayesian network: If each node has at most k parents, only n · 2k parameters
- Makes independence assumptions explicit in the graph structure

### 6.9 Inference in Bayesian Networks

#### 6.9.1 Exact Inference

- Variable elimination algorithm:
- Eliminate hidden variables one by one
- For each variable, create a factor (conditional probability function)
- Compute new factors by summing out variables
- Complexity depends on graph structure:
- Singly connected networks (polytrees): O(n·dk) where d is domain size and k is maximum number of parents
- Multiply connected networks: NP-hard in general

#### 6.9.2 Approximate Inference

- Direct sampling: Generate samples from the joint distribution and count
- Rejection sampling: Generate samples and reject those inconsistent with evidence
- Likelihood weighting: Fix evidence variables, sample other variables, weight by likelihood of evidence *6.9. INFERENCE IN BAYESIAN NETWORKS*
- Markov Chain Monte Carlo (MCMC): Generate samples by randomly changing one variable at a time 48 *CHAPTER 6. UNCERTAINTY AND PROBABILISTIC REASONING*

### Chapter 7

## Machine Learning

### 7.1 Introduction to Machine Learning

Machine learning allows systems to improve from experience without being explicitly programmed.

#### 7.1.1 When to Use Machine Learning

- Problems where humans don’t know how to program a solution
- Problems where solutions need to adapt to changing environments
- Problems with large amounts of data containing implicitly encoded information

#### 7.1.2 Components of Learning

Learning can be characterized by three key components:

- Task (T): What the system is trying to do
- Performance measure (P): How success is evaluated
- Experience (E): Data the system uses to improve

### 7.2 Learning Paradigms

#### 7.2.1 Supervised Learning

- Learn a function from labeled examples (input-output pairs)
- Classification: Output is discrete (categories)
- Regression: Output is continuous (numbers)

*CHAPTER 7. MACHINE LEARNING*

#### 7.2.2 Unsupervised Learning

- Learn patterns from unlabeled data
- Clustering: Group similar examples
- Density estimation: Find distribution of data
- Dimensionality reduction: Represent data using fewer features

#### 7.2.3 Reinforcement Learning

- Learn by interacting with an environment
- Receive rewards or penalties for actions
- Goal: Learn policy that maximizes expected reward

### 7.3 Hypothesis Space and Learning Algorithms

#### 7.3.1 Hypothesis Space

- The set of all possible functions/models the learning algorithm can represent
- Examples: Linear functions, decision trees, neural networks
- The choice of hypothesis space imposes an inductive bias

#### 7.3.2 Empirical Risk Minimization

- Find hypothesis h ∈H that minimizes error on training data

![Formula, read automatically: m �m](images/64c6c1237896.webp)

- Empirical error: Eemp(h) = 1 i=1 L(h(xi), yi)
- Loss function L measures disagreement between prediction and true output

### 7.4 Model Complexity and Generalization

#### 7.4.1 Overfitting and Underfitting

- Underfitting: Model is too simple to capture patterns in data
- Overfitting: Model fits training data too well, captures noise
- Bias-variance tradeoff:
- High bias: Model makes strong assumptions, tends to underfit **–** High variance: Model is very flexible, tends to overfit *7.5. MACHINE LEARNING IN PRACTICE*

#### 7.4.2 VC Dimension

- Vapnik-Chervonenkis dimension: Measure of complexity for hypothesis class
- The largest number of points that can be shattered (classified in all possible ways) by the hypothesis class
- Higher VC dimension means more complex models

#### 7.4.3 Confidence Intervals and Generalization

- True error Etrue(h) is bounded by empirical error plus confidence interval:

![Formula, read automatically: Etrue(h) ≤Eemp(h) + � V C(H) · log 2m δ](images/5334e6a29239.webp)

V C(H) + log 4 m with probability 1 −δ, where m is the number of training examples

#### 7.4.4 Structural Risk Minimization

- Balance between empirical error and model complexity
- Choose hypothesis minimizing sum of empirical error and complexity penalty
- Regularization implements this principle by adding complexity penalty to loss function

### 7.5 Machine Learning in Practice

#### 7.5.1 Dataset Splitting

- Training set: Used to learn model parameters
- Validation set: Used for hyperparameter tuning and model selection
- Test set: Used for final evaluation of model performance

#### 7.5.2 Model Selection

- Choose model type (e.g., decision tree, neural network)
- Select hyperparameters (e.g., depth of tree, learning rate)
- Use cross-validation to estimate performance

*CHAPTER 7. MACHINE LEARNING*

#### 7.5.3 Data Preprocessing

- Feature scaling: Normalize or standardize features
- Feature selection: Choose most relevant features
- Feature engineering: Create new features from existing ones

### 7.6 Neural Networks and Deep Learning

#### 7.6.1 Artificial Neuron

- Basic computational unit in neural networks
- Given inputs x1, x2, . . . , xn and weights w1, w2, . . . , wn:

![Formula, read automatically: net = � wixi n](images/cd8f1d4e18f9.webp)

i=0 where x0 = 1 and w0 is the bias

- Output: o = σ(net) where σ is an activation function
- Common activation functions:
- Sigmoid: σ(x) = 1

![Formula, read automatically: 1+e−x](images/370600e0bfe0.webp)

- ReLU: σ(x) = max(0, x)
- Tanh: σ(x) = tanh(x)

#### 7.6.2 Feedforward Neural Networks

- Arranged in layers: input layer, hidden layers, output layer
- Each neuron connected to all neurons in adjacent layers
- Forward phase: Compute output for given input
- Information flows only in forward direction

#### 7.6.3 Backpropagation Algorithm

- Learning algorithm for neural networks
- Uses gradient descent to minimize error
- Forward phase: Compute outputs of all neurons
- Backward phase: Compute gradients of error with respect to weights
- Update weights: wij ←wij −η ∂E

![Formula, read automatically: ∂wij](images/3a57d5a73a96.webp)

*7.6. NEURAL NETWORKS AND DEEP LEARNING*

#### 7.6.4 Deep Learning

- Neural networks with many hidden layers
- Automatically learns hierarchical representations
- Key innovations:
- Better activation functions (ReLU)
- Efficient initialization
- Regularization techniques (dropout, batch normalization) **–** Advanced optimization methods
- GPU acceleration

#### 7.6.5 Convolutional Neural Networks (CNNs)

- Specialized architecture for processing grid-like data (images)
- Key components:
- Convolutional layers: Apply filters to detect features
- Pooling layers: Reduce spatial dimensions
- Fully connected layers: Perform final classification
- Translation invariance: Detect features regardless of position
- Parameter sharing: Same filter applied throughout the image

#### 7.6.6 Transformers

- Self-attention mechanism: Focus on relevant parts of input
- Parallelizable computation (unlike RNNs)
- Architecture:
- Multi-head self-attention
- Position-wise feed-forward networks
- Residual connections and layer normalization
- Encoder-decoder structure or decoder-only (GPT) or encoder-only (BERT)
- Foundation for modern language models

*CHAPTER 7. MACHINE LEARNING*

### Chapter 8

## Reinforcement Learning

### 8.1 Introduction to Reinforcement Learning

Reinforcement learning is about learning by interaction with an environment to achieve a goal.

![Image on page 55, not described yet](images/0b1ac0fa8453.webp)

Figure 8.1: The agent-environment interaction in reinforcement learning

### 8.2 Markov Decision Processes (MDPs)

#### 8.2.1 MDP Formulation

An MDP is defined by:

- Set of states S
- Set of actions A
- Transition model P(s′\|s, a)
- Reward function R(s, a, s′)
- Discount factor γ ∈\[0, 1)

*CHAPTER 8. REINFORCEMENT LEARNING*

#### 8.2.2 The Goal in MDPs

Find a policy π : S →A that maximizes expected cumulative discounted reward:

![Formula, read automatically: E � γtrt �∞ �](images/924c5c429dcf.webp)

t=0

### 8.3 Value Functions

#### 8.3.1 State-Value Function

The value of state s under policy π:

![Formula, read automatically: V π(s) = Eπ � γtrt\|s0 = s �∞](images/2ca33ce1365a.webp)

� t=0

#### 8.3.2 Action-Value Function (Q-Function)

The value of taking action a in state s under policy π:

![Formula, read automatically: Qπ(s, a) = Eπ � γtrt\|s0 = s, a0 = a �∞](images/9263923643f7.webp)

� t=0

#### 8.3.3 Bellman Equations

Recursive relationship for value functions:

![Formula, read automatically: V π(s) = � π(a\|s) � P(s′\|s, a)\[R(s, a, s′) + γV π(s′)\] a s′ Qπ(s, a) = � P(s′\|s, a)\[R(s, a, s′) + γ � π(a′\|s′)Qπ(s′, a′)\] s′ a′](images/b9a611122d08.webp)

#### 8.3.4 Optimal Value Functions

The optimal value functions define the best possible performance:

V ∗(s) = max V π(s) = max Q∗(s, a)

![Formula, read automatically: π a Q∗(s, a) = � P(s′\|s, a)\[R(s, a, s′) + γV ∗(s′)\] s′](images/5971eb02c9e1.webp)

#### 8.3.5 Optimal Policy

Once we have Q∗, the optimal policy is:

π∗(s) = arg max Q∗(s, a) a *8.4. DYNAMIC PROGRAMMING METHODS*

### 8.4 Dynamic Programming Methods

#### 8.4.1 Policy Evaluation

Compute V π for a given policy π:

![Formula, read automatically: Vk+1(s) = � π(a\|s) � P(s′\|s, a)\[R(s, a, s′) + γVk(s′)\] a s′](images/aa7480c591e4.webp)

#### 8.4.2 Policy Improvement

Improve the policy based on the current value function:

![Formula, read automatically: π′(s) = arg max � P(s′\|s, a)\[R(s, a, s′) + γV π(s′)\] a s′](images/b0a7387cbeb9.webp)

#### 8.4.3 Policy Iteration

Alternate between policy evaluation and policy improvement until convergence.

#### 8.4.4 Value Iteration

Directly compute V ∗without explicitly representing the policy:

![Formula, read automatically: Vk+1(s) = max � P(s′\|s, a)\[R(s, a, s′) + γVk(s′)\] a s′](images/d68f10ece12e.webp)

### 8.5 Model-Free Learning

#### 8.5.1 Monte Carlo Learning

- Learn directly from episodes of experience
- Update value estimates only at end of episode
- No bootstrapping, no need for model
- Every-visit MC:

![Formula, read automatically: V (s) ←V (s) + α\[Gt −V (s)\]](images/4d4edd1ed663.webp)

where Gt = �T−t−1 k=0 γkrt+k+1 is the return from time t

#### 8.5.2 Temporal Difference Learning

- Learn from incomplete episodes using bootstrapping
- TD(0) update:

![Formula, read automatically: V (st) ←V (st) + α\[rt+1 + γV (st+1) −V (st)\]](images/4136c4013dee.webp)

- TD error: δt = rt+1 + γV (st+1) −V (st)

*CHAPTER 8. REINFORCEMENT LEARNING*

### 8.6 Q-Learning

#### 8.6.1 Q-Learning Algorithm

- Off-policy TD control algorithm
- Learns Q∗directly without policy evaluation
- Update rule:

![Formula, read automatically: Q(st, at) ←Q(st, at) + α\[rt+1 + γ max Q(st+1, a) −Q(st, at)\] a](images/631d18036877.webp)

- Convergence guaranteed in deterministic environments if all state-action pairs are visited infinitely often

**Algorithm 8** Q-Learning Algorithm 1: Initialize Q(s, a) for all s ∈S, a ∈A arbitrarily 2: **for** each episode **do** 3: Initialize state s 4: **for** each step of episode **do** 5: Choose action a from s using policy derived from Q (e.g., ϵ-greedy) 6: Take action a, observe reward r and next state s′

![Formula, read automatically: 7: Q(s, a) ←Q(s, a) + α\[r + γ maxa′ Q(s′, a′) −Q(s, a)\] 8: s ←s′](images/ed0a0514cb69.webp)

9: **end for** 10: **end for**

#### 8.6.2 Exploration vs. Exploitation

- Exploration: Try new actions to discover better policies
- Exploitation: Use current knowledge to maximize reward
- Common strategies:
- ϵ-greedy: Choose best action with probability 1−ϵ, random action with probability ϵ
- Softmax: Choose actions with probability proportional to their estimated values
- Optimistic initialization: Initialize Q-values optimistically to encourage exploration *8.7. FUNCTION APPROXIMATION*

### 8.7 Function Approximation

#### 8.7.1 Linear Function Approximation

- Represent Q-function as a linear function of features:

![Formula, read automatically: Q(s, a,⃗w) =⃗wT⃗ϕ(s, a)](images/ba4a98892210.webp)

- Update rule:

![Formula, read automatically: w ←⃗w + α\[r + γ max Q(s′, a′,⃗w) −Q(s, a,⃗w)\]∇⃗wQ(s, a,⃗w) a′](images/7f58e2067e78.webp)

#### 8.7.2 Deep Q-Networks (DQN)

- Use neural networks to approximate Q-function
- Key innovations:
- Experience replay: Store transitions and train on random batches **–** Target network: Separate network for generating targets
- Loss function:

![Formula, read automatically: L(⃗w) = E\[(r + γ max Q(s′, a′,⃗w−) −Q(s, a,⃗w))2\] a′](images/9e00e149211e.webp)

where⃗w−are parameters of the target network

### 8.8 Policy Gradient Methods

#### 8.8.1 Policy Parameterization

- Directly parameterize the policy:

![Formula, read automatically: π(a\|s,⃗θ) = P(a\|s,⃗θ)](images/11930d6075be.webp)

- For continuous actions, often use Gaussian policy:

![Formula, read automatically: 1 �−(a −µ(s,⃗θ))2 �](images/6f1e1320b281.webp)

π(a\|s,⃗θ) = √2πσ2 exp 2σ2

#### 8.8.2 Policy Gradient Theorem

![Formula, read automatically: ∇⃗θJ(⃗θ) = Eπ⃗θ\[∇⃗θ log π(a\|s,⃗θ)Qπ(s, a)\]](images/d5db40c742d9.webp)

*CHAPTER 8. REINFORCEMENT LEARNING*

#### 8.8.3 REINFORCE Algorithm

- Monte Carlo policy gradient method
- Update rule:

![Formula, read automatically: θ ←⃗θ + αGt∇⃗θ log π(at\|st,⃗θ)](images/f8649441ba4f.webp)

- High variance, often combined with baseline for variance reduction

### 8.9 Advanced Topics

#### 8.9.1 Deep Reinforcement Learning

- Combines deep learning with reinforcement learning
- Successfully applied to:
- Games (AlphaGo, AlphaZero)
- Robotics
- Resource management

#### 8.9.2 Multi-Agent Reinforcement Learning

- Multiple agents learning simultaneously
- Challenges:
- Non-stationary environment (other agents are learning) **–** Coordination vs. competition
- Credit assignment

#### 8.9.3 Hierarchical Reinforcement Learning

- Decompose complex tasks into hierarchies of subtasks
- Options framework: Temporally extended actions
- Helps with exploration and transfer learning

### Chapter 9

## Natural Language Processing

### 9.1 Introduction to NLP

Natural Language Processing (NLP) is the field focused on enabling computers to understand, interpret, and generate human language.

#### 9.1.1 Applications of NLP

- Machine translation
- Question answering
- Text summarization
- Sentiment analysis
- Speech recognition
- Conversational agents (chatbots)

### 9.2 Language Models

#### 9.2.1 N-gram Models

- Model sequences of words using Markov assumption
- Probability of word depends only on n-1 previous words
- Unigram: P(w)
- Bigram: P(wi\|wi−1)
- Trigram: P(wi\|wi−2, wi−1)

*CHAPTER 9. NATURAL LANGUAGE PROCESSING*

- Maximum likelihood estimation:

![Formula, read automatically: P(wi\|wi−1) = Count(wi−1, wi) Count(wi−1)](images/0fdd369cc6b9.webp)

#### 9.2.2 Smoothing

- Addresses zero probability problem for unseen n-grams
- Laplace (add-one) smoothing:

![Formula, read automatically: P(wi\|wi−1) = Count(wi−1, wi) + 1 Count(wi−1) + V](images/712803887528.webp)

where V is vocabulary size

- Backoff models: Fall back to lower-order n-grams for unseen sequences
- Interpolation: Combine different order n-grams

![Formula, read automatically: P(wi\|wi−2, wi−1) = λ3P(wi\|wi−2, wi−1) + λ2P(wi\|wi−1) + λ1P(wi)](images/bdcd2d6f06eb.webp)

#### 9.2.3 Evaluation: Perplexity

- Measures how well a probability model predicts a sample
- Lower perplexity means better model

![Formula, read automatically: Perplexity(W) = P(w1, w2, . . . , wN)−1 N](images/6f84d7b0d229.webp)

### 9.3 Text Classification

#### 9.3.1 Naive Bayes Classifier

- Applies Bayes’ rule with conditional independence assumption

![Formula, read automatically: P(c\|d) = P(d\|c)P(c) ∝P(c) n](images/a3b44ebd93da.webp)

![Formula, read automatically: � P(xi\|c)](images/4cb3fbb8ed36.webp)

P(d) i=1 where d is a document with features x1, . . . , xn and c is a class

- Used for spam detection, sentiment analysis, topic classification

#### 9.3.2 Bag-of-Words Model

- Represents text as unordered collection of words
- Ignores grammar and word order
- Each document becomes a vector of word counts or frequencies
- Simple but effective for many classification tasks *9.4. WORD EMBEDDINGS*

### 9.4 Word Embeddings

#### 9.4.1 Distributional Semantics

- "You shall know a word by the company it keeps" (Firth, 1957)
- Words with similar contexts have similar meanings
- Words represented as dense vectors in continuous space

#### 9.4.2 Word2Vec

- Learn word vectors by predicting context (Skip-gram) or predicting word from context (CBOW)
- Captures semantic and syntactic relationships
- Vector arithmetic works: king - man + woman ≈queen

#### 9.4.3 GloVe (Global Vectors)

- Combines global matrix factorization with local context window methods
- Uses word co-occurrence statistics from corpus
- Learns vectors such that dot product equals log co-occurrence probability

### 9.5 Parts of Speech and Syntax

#### 9.5.1 Parts of Speech (POS)

- Lexical categories: noun, verb, adjective, adverb, etc.
- Closed-class words: prepositions, determiners, pronouns, etc.
- Open-class words: nouns, verbs, adjectives, etc.
- Penn Treebank tagset: 45 tags (NN, VB, JJ, etc.)

#### 9.5.2 POS Tagging

- Assigning part of speech to each word in text
- Challenges: words can have multiple POS depending on context
- HMM tagging: uses Viterbi algorithm to find most likely tag sequence
- Modern approaches: bidirectional RNNs, transformers

*CHAPTER 9. NATURAL LANGUAGE PROCESSING*

#### 9.5.3 Syntactic Parsing

**Constituency Parsing**

- Represents sentence structure as nested constituents
- Based on phrase structure grammar
- Context-Free Grammar (CFG) formalism
- Algorithms: CKY, Earley parsing

**Dependency Parsing**

- Represents direct relationships between words
- Each word (except root) has exactly one head
- Labeled edges indicate grammatical relationships (subject, object, etc.)
- Algorithms: transition-based, graph-based parsing

### 9.6 Modern NLP with Deep Learning

#### 9.6.1 Subword Models

- Address vocabulary limitations by breaking words into smaller units
- Byte Pair Encoding (BPE): Iteratively merge most frequent character pairs
- WordPiece: Similar to BPE but uses likelihood improvement for merges
- Advantages:
- Handles out-of-vocabulary words
- Effective for morphologically rich languages
- Reduces vocabulary size while maintaining expressiveness

#### 9.6.2 Transformer Architecture

- Introduced in "Attention is All You Need" (Vaswani et al., 2017)
- Key components:
- Multi-head self-attention
- Position-wise feed-forward networks
- Positional encodings *9.6. MODERN NLP WITH DEEP LEARNING*
- Residual connections and layer normalization
- Captures long-range dependencies without recurrence
- Highly parallelizable

#### 9.6.3 Pre-trained Language Models

**Decoder-only Models (GPT)**

- Generative Pre-trained Transformer
- Unidirectional (left-to-right) attention
- Pre-trained using language modeling objective
- Auto-regressive generation
- Examples: GPT-1, GPT-2, GPT-3, GPT-4

**Encoder-only Models (BERT)**

- Bidirectional Encoder Representations from Transformers
- Bidirectional attention over all tokens
- Pre-trained using masked language modeling
- Strong performance on understanding tasks
- Examples: BERT, RoBERTa, DeBERTa

**Encoder-Decoder Models (T5)**

- Text-to-Text Transfer Transformer
- Treats all NLP tasks as text-to-text problems
- Pre-trained using span corruption
- Versatile for both understanding and generation
- Examples: T5, BART, mT5

*CHAPTER 9. NATURAL LANGUAGE PROCESSING*

### 9.7 Evaluating NLP Systems

#### 9.7.1 Intrinsic Evaluation

- Evaluates system on isolated task
- Metrics for classification: accuracy, precision, recall, F1 score
- Metrics for generation: BLEU, ROUGE, METEOR
- Metrics for language modeling: perplexity

#### 9.7.2 Extrinsic Evaluation

- Evaluates system as part of larger application
- Measures real-world performance
- Example: evaluating a POS tagger by its impact on a parser
- More meaningful but more expensive

### Chapter 10

## Computer Vision

### 10.1 Introduction to Computer Vision

Computer vision is the field that enables computers to gain high-level understanding from digital images or videos.

#### 10.1.1 Why Computer Vision is Useful

- Images and videos constitute a vast portion of digital data (approximately 90% of web data)
- Enables machines to extract meaningful information from visual inputs
- Applications span numerous domains:
- Medical imaging and diagnostics
- Autonomous vehicles and robotics
- Security and surveillance
- Augmented and virtual reality
- Content retrieval and organization
- Manufacturing quality control
- Human-computer interaction
- Growing importance with the advent of deep learning and access to large visual datasets

### 10.2 Challenges in Computer Vision

Computer vision is inherently difficult due to several fundamental challenges:

*CHAPTER 10. COMPUTER VISION*

#### 10.2.1 Variability in Appearance

- **Lighting conditions**: Same object appears different under varying illumination
- **Viewpoint changes**: Objects look different when viewed from different angles
- **Scale variations**: Objects can appear at different sizes in images
- **Intra-class variation**: Objects within the same category can differ significantly
- **Deformations**: Non-rigid objects can change shape
- **Occlusions**: Objects may be partially hidden by other objects

#### 10.2.2 Semantic Gap

- Bridging the gap between low-level pixel data and high-level semantic understanding
- Computers see pixels; humans see meaning
- The challenge of moving from "what" (detection) to "why" (interpretation)

#### 10.2.3 Computational Challenges

- Processing high-resolution images and videos requires significant computational resources
- Real-time vision applications demand efficient algorithms
- Balancing accuracy with computational efficiency

### 10.3 Image Formation and Representation

#### 10.3.1 Image Formation Process

- **Pinhole camera model**: The simplest model of image formation **–** Light rays pass through a small aperture (pinhole) and project onto an image plane
- Creates an inverted image of the scene
- **Lens-based cameras**: Gather more light, but introduce distortions *10.4. TRADITIONAL COMPUTER VISION APPROACHES*
- **Perspective projection**: 3D world points are mapped to 2D image points

![Formula, read automatically: x′ = f X Z , y′ = f Y Z](images/e473665be544.webp)

(10.1) where (X, Y, Z) is a 3D point, (x′, y′) is its 2D projection, and f is the focal length

#### 10.3.2 Digital Image Representation

- **Grayscale images**: Single channel, intensity values typically in range \[0, 255\]
- Represented as a 2D matrix of intensity values
- I(x, y) gives the intensity at position (x, y)
- **Color images**: Multiple channels, typically RGB (Red, Green, Blue) **–** Represented as a 3D tensor with dimensions height × width × channels
- Each pixel has three values representing color components
- **Image as a function**: f : \[a, b\] × \[c, d\] →\[0, 255\] or \[0, 1\]

### 10.4 Traditional Computer Vision Approaches

#### 10.4.1 Filtering and Convolution

- **Convolution operation**: Basic building block of many vision algorithms

![Formula, read automatically: (f ∗h)\[n, m\] = � f\[k, l\] · h\[n −k, m −l\] (10.2) k,l](images/da7dd4955063.webp)

where f is the image, h is the kernel, and ∗denotes convolution

- **Linear filters**: Weighted sum of pixel values in a neighborhood **–** Gaussian filter: Blurring/smoothing to reduce noise **–** Box filter: Simple averaging filter
- Sobel filter: Edge detection

*CHAPTER 10. COMPUTER VISION*

Original:

Kernel: 1 9 Result:

Figure 10.1: Illustration of image convolution with a 3×3 averaging kernel.

#### 10.4.2 Edge Detection

- **Edges**: Significant changes in image intensity that often correspond to object boundaries
- **First-order edge detection**: Based on image gradients **–** Sobel operator: Approximates the gradient magnitude and direction
- Prewitt operator: Similar to Sobel but with different kernel weights
- **Second-order edge detection**: Based on the Laplacian (second derivative)
- Laplacian of Gaussian (LoG): Combines Gaussian smoothing with Laplacian
- Difference of Gaussians (DoG): Approximation of LoG
- **Canny edge detector**: Multi-stage algorithm for robust edge detection

1. Gaussian smoothing to reduce noise

2. Gradient computation using Sobel filters

3. Non-maximum suppression to thin edges

4. Hysteresis thresholding to eliminate weak edges

#### 10.4.3 Feature Extraction

- **Local features**: Distinctive points in the image that are useful for matching and recognition
- **Scale Invariant Feature Transform (SIFT)**:
- Detects keypoints that are invariant to scale, rotation, and moderate illumination changes
- Process:

1. Scale-space extrema detection using Difference of Gaussians *10.5. TRADITIONAL OBJECT RECOGNITION PARADIGMS* 71 intensity

![Image on page 71, not described yet](images/f1ea0660bddd.webp)

position position

Edge position

Figure 10.2: Edge detection using first derivatives. The edge corresponds to a peak in the first derivative of the intensity function.

2. Keypoint localization and filtering

3. Orientation assignment based on local gradients 4. Keypoint descriptor computation (128-dimensional vector)

- **Other feature detectors/descriptors**:
- SURF: Speeded-Up Robust Features, faster alternative to SIFT **–** ORB: Oriented FAST and Rotated BRIEF, efficient binary descriptor
- BRIEF: Binary Robust Independent Elementary Features **–** FAST: Features from Accelerated Segment Test, corner detector

### 10.5 Traditional Object Recognition Paradigms

#### 10.5.1 Bag of Visual Words

- Inspired by the Bag of Words model in text processing
- Process:

1. Extract local features (e.g., SIFT) from training images 2. Cluster features to create a "visual vocabulary" (codebook) 3. Represent each image as a histogram of visual word occurrences 4. Train a classifier (e.g., SVM) on these histogram representations

- Advantages: Simple, rotation and scale-invariant
- Disadvantages: Ignores spatial relationships between features *CHAPTER 10. COMPUTER VISION*

![Image on page 72, not described yet](images/81626ed39296.webp)

Image

Category

Figure 10.3: Bag of Visual Words pipeline for object recognition.

#### 10.5.2 Part-Based Models

- Represent objects as collections of parts with spatial relationships
- **Deformable Part Models (DPM)**:
- Object represented by a root filter and a set of part filters **–** Parts can move relative to the root with deformation costs **–** Detection uses dynamic programming to find optimal part configurations
- Advantages: Capture structural relationships, handle pose variations
- Disadvantages: Complex model, computationally intensive *10.6. DEEP LEARNING APPROACHES*

#### 10.5.3 Template Matching

- Slide a template over the image and measure similarity
- Similarity measures: Sum of Squared Differences (SSD), Normalized Cross-Correlation (NCC), etc.
- Advantages: Simple, intuitive
- Disadvantages: Sensitive to scale, rotation, and appearance variations

### 10.6 Deep Learning Approaches

#### 10.6.1 Convolutional Neural Networks (CNNs)

- Specialized neural networks for processing grid-like data (e.g., images)
- Key components:
- **Convolutional layers**: Apply filters to learn spatial hierarchies of features
- **Pooling layers**: Downsample feature maps to reduce spatial dimensions
- **Activation functions**: Introduce non-linearity (typically ReLU) **– Fully connected layers**: Perform final classification based on extracted features
- Properties:
- Local connectivity: Neurons connect to a local region of the input **–** Parameter sharing: Same filter applied throughout the input **–** Translation invariance: Detect features regardless of their position

![Image on page 73, not described yet](images/d21c22c59491.webp)

Figure 10.4: Typical architecture of a Convolutional Neural Network (CNN).

*CHAPTER 10. COMPUTER VISION*

#### 10.6.2 Popular CNN Architectures

- **AlexNet** (2012): First CNN to win ImageNet challenge, 8 layers
- **VGG** (2014): Deeper networks with small 3×3 filters, 16-19 layers
- **GoogLeNet/Inception** (2014): Introduced inception modules with parallel convolutions
- **ResNet** (2015): Introduced residual connections to enable much deeper networks (up to 152 layers)
- **MobileNet** (2017): Lightweight architecture for mobile and embedded devices
- **EfficientNet** (2019): Systematically scales depth, width, and resolution for optimal performance

#### 10.6.3 Tasks in Computer Vision

- **Image classification**: Assign a label to an entire image
- **Object detection**: Locate and classify multiple objects in an image **–** R-CNN family: Region-based CNNs
- YOLO: You Only Look Once, single-pass detection **–** SSD: Single Shot MultiBox Detector
- **Semantic segmentation**: Classify each pixel in the image **–** FCN: Fully Convolutional Networks
- U-Net: Encoder-decoder architecture with skip connections
- **Instance segmentation**: Detect and segment individual object instances
- Mask R-CNN: Extension of Faster R-CNN with mask prediction

### 10.7 Vision Transformers

#### 10.7.1 From CNNs to Transformers

- CNNs dominated computer vision for nearly a decade
- Transformer architecture (originally for NLP) adapted for vision in 2020
- Advantages over CNNs:

*10.7. VISION TRANSFORMERS*

![Image on page 75, not described yet](images/7f0a8277d8f0.webp)

Car, 0.95 Car

Figure 10.5: Major computer vision tasks: classification, detection, and segmentation.

- Global receptive field from the start
- Better at capturing long-range dependencies
- More scalable with data and model size

#### 10.7.2 Vision Transformer (ViT) Architecture

- **Image tokenization**:
- Divide image into fixed-size patches (e.g., 16×16)
- Flatten patches and linearly embed them into tokens **–** Add position embeddings to preserve spatial information **–** Prepend a special \[CLS\] token for classification
- **Transformer encoder**:
- Stack of transformer blocks
- Each block contains multi-head self-attention and MLP layers **–** Layer normalization and residual connections around each block
- **Classification head**:
- MLP applied to the \[CLS\] token representation

#### 10.7.3 Recent Developments

- **Hierarchical Vision Transformers**:
- Swin Transformer: Shifted windows for efficient attention **–** PVT: Pyramid Vision Transformer with multi-scale feature maps
- **Hybrid architectures**:
- ConvNeXt: CNN design inspired by transformers

*CHAPTER 10. COMPUTER VISION* **–** CoAtNet: Combines convolution and self-attention

- **Self-supervised learning**:
- DINO: Self-distillation with no labels
- MAE: Masked Autoencoders for visual pre-training

### 10.8 Evaluation Metrics in Computer Vision

#### 10.8.1 Classification Metrics

- **Accuracy**: Proportion of correct predictions
- **Precision**: True positives / (True positives + False positives)
- **Recall**: True positives / (True positives + False negatives)
- **F1 Score**: Harmonic mean of precision and recall
- **Top-k Accuracy**: Correct if true class is among the k highest-probability predictions

#### 10.8.2 Detection and Segmentation Metrics

- **Intersection over Union (IoU)**: Overlap between predicted and ground truth regions
- **Average Precision (AP)**: Area under the Precision-Recall curve at specific IoU thresholds
- **Mean Average Precision (mAP)**: Mean of AP across classes and/or IoU thresholds
- **Pixel Accuracy**: Percentage of correctly classified pixels
- **Mean IoU**: Average IoU across all classes

### 10.9 Challenges and Future Directions

#### 10.9.1 Current Challenges

- **Robustness**: Models can be sensitive to adversarial examples, domain shifts, and unusual scenes
- **Explainability**: Deep models often function as black boxes, making it difficult to understand their decisions
- **Few-shot learning**: Learning from limited examples remains challenging *10.10. APPLICATIONS OF COMPUTER VISION*
- **Computational efficiency**: State-of-the-art models require significant computational resources
- **3D understanding**: Moving beyond 2D to comprehensive 3D scene understanding

#### 10.9.2 Future Directions

- **Multimodal learning**: Integrating vision with language, audio, and other modalities
- **Self-supervised learning**: Reducing reliance on labeled data
- **Neural architecture search**: Automatically discovering optimal model architectures
- **Neuro-symbolic approaches**: Combining neural networks with symbolic reasoning
- **Edge AI**: Deploying computer vision on resource-constrained devices
- **Foundation models for vision**: Large-scale pre-trained models adaptable to many tasks

### 10.10 Applications of Computer Vision

#### 10.10.1 Healthcare

- Medical image analysis (X-rays, CT scans, MRIs)
- Disease diagnosis and prognosis
- Surgical planning and assistance
- Monitoring patient condition

#### 10.10.2 Autonomous Systems

- Self-driving vehicles
- Robot navigation and manipulation
- Drone surveillance and delivery
- Industrial automation

*CHAPTER 10. COMPUTER VISION*

#### 10.10.3 Security and Surveillance

- Facial recognition
- Anomaly detection
- Object tracking
- Biometric authentication

#### 10.10.4 Augmented and Virtual Reality

- Scene understanding
- Object recognition and tracking
- Hand and body pose estimation
- Spatial mapping

#### 10.10.5 Retail and E-commerce

- Visual search
- Virtual try-on
- Inventory management
- Customer behavior analysis

### 10.11 Conclusion

Computer vision has evolved dramatically over the past decades, from handcrafted features and models to deep learning approaches that learn representations directly from data. While significant progress has been made, the field continues to face challenges in creating systems that truly understand visual content at a human level. The integration of computer vision with other AI disciplines, particularly through multimodal learning, represents a promising direction toward more comprehensive visual intelligence.

As hardware capabilities improve and algorithms become more efficient, computer vision applications will continue to proliferate across industries, transforming how we interact with technology and enhancing our ability to solve complex problems. The future of computer vision lies not just in improved accuracy on benchmark datasets, but in developing systems that can reason about the visual world, understand context, and make decisions that are explainable, fair, and robust.

*10.11. CONCLUSION*

![Image on page 79, not described yet](images/0caa68e0ef17.webp)

Figure 10.6: Vision Transformer (ViT) architecture.

*CHAPTER 10. COMPUTER VISION*

### Chapter 11

## Constraint Satisfaction

## Problems

### 11.1 Introduction to CSPs

Constraint Satisfaction Problems (CSPs) represent a class of problems where the goal is to find a state that satisfies a set of constraints.

#### 11.1.1 Definition

A CSP is formally defined by:

- A set of variables X = {X1, X2, . . . , Xn}
- Domains for each variable D = {D1, D2, . . . , Dn} where Di is the set of possible values for Xi
- A set of constraints C = {C1, C2, . . . , Cm} that restrict the values variables can take simultaneously

A solution to a CSP is an assignment of values to all variables such that all constraints are satisfied.

#### 11.1.2 Examples of CSPs

- **Map Coloring**: Assign colors to regions such that no adjacent regions have the same color
- **N-Queens**: Place N queens on an N×N chessboard such that no queen threatens another
- **Sudoku**: Fill a 9×9 grid with digits 1-9 such that each column, row, and 3×3 box contains all digits 82 *CHAPTER 11. CONSTRAINT SATISFACTION PROBLEMS*
- **Scheduling**: Assign resources (rooms, teachers) to tasks (classes) subject to constraints
- **Cryptarithmetic**: Find digit substitutions that make a mathematical equation true

![Image on page 82, not described yet](images/6d9af19621dd.webp)

Figure 11.1: Example of a map coloring problem. Adjacent regions must have different colors.

#### 11.1.3 Types of Constraints

- **Unary constraints**: Involve a single variable, e.g., X1̸ = red
- **Binary constraints**: Involve pairs of variables, e.g., X1̸ = X2
- **Higher-order constraints**: Involve three or more variables
- **Preference constraints (soft constraints)**: Express desirability rather than requirements

#### 11.1.4 Constraint Graphs

For binary CSPs, we can represent the problem structure as a constraint graph:

- Nodes represent variables
- Edges connect variables that participate in a constraint The structure of this graph can provide insights into the complexity of the problem and suggest efficient solution strategies.

### 11.2 Backtracking Search for CSPs

#### 11.2.1 Basic Backtracking Algorithm

Backtracking search is a depth-first search that assigns values to variables one at a time, backtracking when a variable has no legal values left to assign.

*11.2. BACKTRACKING SEARCH FOR CSPS*

**Algorithm 9** Backtracking Search for CSPs 1: **function** Backtrack(assignment, csp) 2: **if** assignment is complete **then return** assignment 3: **end if** 4: var ←Select-Unassigned-Variable(csp, assignment) 5: **for all** value in Order-Domain-Values(csp, var, assignment) **do** 6: **if** value is consistent with assignment **then** add {var = value} to assignment 7:

8: result ←Backtrack(assignment, csp) **if** result̸ = failure **then return** result 9:

10: **end if** remove {var = value} from assignment 11:

12: **end if** 13: **end forreturn** failure 14: **end function**

#### 11.2.2 Improving Backtracking Efficiency

Several heuristics can significantly improve backtracking performance:

**Variable Selection Heuristics**

- **Minimum Remaining Values (MRV)**: Choose the variable with the fewest legal values
- **Degree Heuristic**: Choose the variable involved in the most constraints with unassigned variables (as a tie-breaker)

![Formula, read automatically: \|DA\| = 2\|DB\| = 3\|DC\| = 3](images/7ef9c31f31ef.webp)

![Image on page 83, not described yet](images/4977a16e8234.webp)

![Formula, read automatically: \|DD\| = 3\|DE\| = 2\|DF \| = 3](images/cbb78bc92e05.webp)

Figure 11.2: Example constraint graph with domain sizes. MRV would select variable A or E.

**Value Ordering Heuristics**

- **Least Constraining Value**: Choose the value that rules out the fewest choices for neighboring variables 84 *CHAPTER 11. CONSTRAINT SATISFACTION PROBLEMS*

#### 11.2.3 Constraint Propagation

Constraint propagation reduces the search space by using constraints to eliminate inconsistent values:

**Forward Checking**

- When a variable is assigned, check immediate constraints and remove inconsistent values from neighboring unassigned variables
- Terminates search when any variable has no legal values 1,2,31,2,31,2,31,2,31,2,3 1 2,32,32,32,3 1,2,31,2,31,2,31,2,31,2,3 2,31,2,31,2,31,2,31,2,3 1,2,31,2,31,2,31,2,31,2,3 2,31,2,31,2,31,2,31,2,3

Initial:

After X1,1 = 1:

1,2,31,2,31,2,31,2,31,2,3 2,31,2,31,2,31,2,31,2,3 1,2,31,2,31,2,31,2,31,2,3 2,31,2,31,2,31,2,31,2,3

Figure 11.3: Forward checking in a CSP. After assigning 1 to X1,1, the value 1 is removed from the domains of variables in the same row and column.

**Arc Consistency (AC-3)**

- A constraint is arc consistent if for every value in the domain of one variable, there exists a consistent value in the domain of the other variable
- Ensures that every variable has values consistent with each binary constraint

### 11.3 Problem Structure and Decomposition

#### 11.3.1 Tree-Structured CSPs

- If the constraint graph forms a tree (no loops), the CSP can be solved in O(nd2) time
- Algorithm:

1. Choose a variable as root, order variables from root to leaves 2. For j = n down to 2, apply RemoveInconsistent(Parent(Xj), Xj) 3. For j = 1 to n, assign Xj consistent with Parent(Xj) *11.4. LOCAL SEARCH FOR CSPS*

**Algorithm 10** AC-3 Algorithm 1: **function** AC-3(csp) 2: queue ←all arcs in csp 3: **while** queue is not empty **do** 4: (Xi, Xj) ←Remove-First(queue) 5: **if** Remove-Inconsistent-Values(Xi, Xj) **then** 6: **for** each Xk in Neighbors(Xi) - {Xj} **do** add (Xk, Xi) to queue 7:

8: **end for** 9: **end if** 10: **end while** 11: **end function** 12: **function** Remove-Inconsistent-Values(Xi, Xj) 13: removed ←false 14: **for** each x in Domain\[Xi\] **do** 15: **if** no value y in Domain\[Xj\] satisfies constraint(Xi=x, Xj=y) **then** delete x from Domain\[Xi\] 16:

17: removed ←true 18: **end if** 19: **end forreturn** removed 20: **end function**

#### 11.3.2 Nearly Tree-Structured CSPs

- Many real-world problems are "almost" trees
- Can be solved efficiently using techniques like:
- **Cutset conditioning**: Instantiate a subset of variables such that the remaining constraint graph is a tree
- **Tree decomposition**: Decompose the constraint graph into interconnected subproblems that form a tree

### 11.4 Local Search for CSPs

#### 11.4.1 Min-Conflicts Algorithm

- Start with a complete assignment (possibly with conflicts)
- Iteratively select a variable involved in conflicts and reassign it to minimize conflicts 86 *CHAPTER 11. CONSTRAINT SATISFACTION PROBLEMS*

![Image on page 86, not described yet](images/aa8c913769e4.webp)

Figure 11.4: A tree-structured constraint graph. This can be solved efficiently in linear time.

![Image on page 86, not described yet](images/af9d5ff2531c.webp)

Figure 11.5: Almost tree-structured constraint graph. Conditioning on variable E (shaded) turns the graph into a tree.

#### 11.4.2 Applications to N-Queens

- For n-queens, min-conflicts can find solutions for extremely large n (e.g., n = 1,000,000)
- Success due to the fact that the state space has relatively few local minima

![Image on page 86, not described yet](images/558adac21261.webp)

Figure 11.6: Min-conflicts applied to 8-queens. The conflicted queen in column 2 is moved to minimize conflicts.

#### 11.4.3 Local Search for Optimization Problems

Many CSPs are actually optimization problems:

- **Constraint optimization problems**: Maximize an objective function while satisfying hard constraints *11.4. LOCAL SEARCH FOR CSPS*

**Algorithm 11** Min-Conflicts Algorithm 1: **function** Min-Conflicts(csp, max-steps) 2: current ←initial complete assignment for csp 3: **for** i = 1 to max-steps **do** 4: **if** current is a solution **then return** current 5: **end if** 6: var ←a randomly selected conflicted variable in current 7: value ←the value v for var that minimizes conflicts 8: set var = value in current 9: **end forreturn** failure 10: **end function**

- **Weighted CSPs**: Each constraint has a weight; goal is to minimize the sum of weights of violated constraints

Local search techniques like simulated annealing, genetic algorithms, and tabu search can be effective for such problems.

Cost

![Image on page 87, not described yet](images/8255be471269.webp)

State space

Figure 11.7: Local search in a cost landscape with multiple minima. Red arrows show hill climbing to a local minimum. Blue arrows show a pathway to the global minimum.

88 *CHAPTER 11. CONSTRAINT SATISFACTION PROBLEMS*

### Chapter 12

## Multimodal Large Language

## Models

### 12.1 Introduction to Multimodal Learning

#### 12.1.1 From Unimodal to Multimodal AI

Traditional AI systems focused on single modalities (text, vision, audio), but human intelligence integrates multiple sensory inputs and outputs. Multimodal AI aims to bridge this gap by processing and generating information across different modalities.

- **Unimodal**: Systems that handle a single type of input/output (e.g., text-only or image-only)
- **Multimodal**: Systems that process, reason with, and generate across multiple modalities (text, images, audio, video)

#### 12.1.2 Challenges in Multimodal Learning

- **Representation alignment**: Different modalities have different statistical properties and semantics
- **Fusion**: How to effectively combine information from different modalities
- **Translation**: Converting information from one modality to another
- **Alignment**: Determining which parts of different modalities correspond to each other
- **Co-learning**: Using knowledge from one modality to improve learning in another 90 *CHAPTER 12. MULTIMODAL LARGE LANGUAGE MODELS*

#### 12.1.3 Multimodal Applications

- **Visual question answering**: Answering questions about images
- **Image captioning**: Generating textual descriptions of images
- **Text-to-image generation**: Creating images from textual descriptions
- **Visual reasoning**: Making inferences about visual scenes
- **Multimodal chatbots**: Conversational agents that can discuss visual content
- **Video understanding**: Comprehending actions and events in videos

### 12.2 Building Blocks of Multimodal Models

#### 12.2.1 CLIP: Contrastive Language-Image Pre-training

CLIP is a neural network trained on a variety of image-text pairs from the internet, establishing strong visual-semantic connections.

- **Architecture**: Consists of an image encoder and a text encoder trained jointly
- **Training objective**: Contrastive learning to maximize similarity between matching image-text pairs and minimize for non-matching pairs
- **Key innovation**: Zero-shot transfer to new visual classification tasks without specific training

#### 12.2.2 Diffusion Models

Diffusion models are a class of generative models that learn to generate data by gradually denoising a Gaussian noise pattern.

- **Forward process**: Gradually add noise to an image until it becomes pure noise
- **Reverse process**: Learn to remove noise step by step to generate an image
- **Conditioning**: Can be conditioned on text, images, or other modalities
- **Applications**: Text-to-image generation (DALL·E, Stable Diffusion), image editing, super-resolution *12.3. EFFICIENT MULTIMODAL MODELS*

Image: \[photo of a dog\]

Text: "a photo of a dog"

![Image on page 91, not described yet](images/72ae2f3c1e91.webp)

Maximize similarity for matched pairs, minimize for unmatched Figure 12.1: Simplified architecture of CLIP, showing contrastive learning between image and text encoders.

#### 12.2.3 One for All (OFA)

OFA is a unified multimodal model that handles various tasks with a single sequence-to-sequence architecture.

- **Unified architecture**: Single model for multiple tasks across modalities
- **Task formulation**: All tasks formulated as sequence-to-sequence problems
- **Capabilities**: Image understanding, text understanding, image generation, cross-modal tasks

### 12.3 Efficient Multimodal Models

#### 12.3.1 BLIP-2: Bootstrapping Language-Image Pre-training

BLIP-2 is an efficient approach for multimodal learning that bridges pretrained vision and language models through a lightweight Querying Transformer.

- **Architecture**:

92 *CHAPTER 12. MULTIMODAL LARGE LANGUAGE MODELS* Diffusion Model: Forward process (adding noise) and reverse process (denoising)

![Image on page 92, not described yet](images/390e8383bfad.webp)

Clean image

Pure noise

Figure 12.2: Illustration of the diffusion process, showing forward noising and reverse denoising steps.

- Frozen image encoder (typically a vision transformer)
- Frozen large language model
- Trainable Q-Former (Querying Transformer) that connects them
- **Advantages**:
- Parameter-efficient: Only trains the connecting module **–** Leverages strong pre-trained models without modifying them **–** Reduces computational costs significantly

#### 12.3.2 Training Objectives in BLIP-2

- **Image-Text Contrastive Learning**: Align image and text representations
- **Image-Grounded Text Generation**: Generate captions conditioned on images
- **Image-Text Matching**: Predict whether image-text pairs match

#### 12.3.3 Efficiency Comparisons

### 12.4 MLLM Architectures

#### 12.4.1 Architectural Paradigms

There are several approaches to building Multimodal Large Language Models (MLLMs):

*12.4. MLLM ARCHITECTURES*

Image captioning: Image →Text

Translation: Text →Text

VQA: Image+Text →Text

Text-to-Image: Text →Image

![Image on page 93, not described yet](images/a4be12d1d5c2.webp)

Universal sequence-to-sequence framework for multimodal tasks

Figure 12.3: OFA’s unified sequence-to-sequence architecture for multimodal tasks.

| Model | Trainable Parameters | COCO Caption | VQA |
| --- | --- | --- | --- |
| Full fine-tuning BLIP-2 Adapter-based | 1-7B 100-200M 10-50M | High High Medium | High High Medium |

Table 12.1: Comparison of different multimodal training strategies by efficiency and performance.

- **End-to-end integration**: Train a single model on multimodal data from scratch
- **Modular composition**: Combine specialized models for different modalities
- **Projection-based**: Project non-text modalities into the language model’s embedding space

#### 12.4.2 LLM as Discrete Controller

One effective approach uses LLMs as controllers or orchestrators:

- **LLM-as-a-controller**: LLM decides which specialized models to call and when
- **Tool use**: Visual modules are accessed as tools by the LLM
- **Benefits**: Modularity, reusability, easier debugging 94 *CHAPTER 12. MULTIMODAL LARGE LANGUAGE MODELS*

![Image on page 94, not described yet](images/9bb632b5abf2.webp)

Image

Learnable query tokens

Text Generation

Figure 12.4: BLIP-2 architecture with frozen image encoder, trainable Q- Former, and frozen language model.

#### 12.4.3 LLM as Joint Part of System

Alternative approach where the LLM is more deeply integrated with other modalities:

- **Projectors**: Map other modalities into LLM’s token space
- **LLM as backbone**: Other modalities feed into the LLM’s layers
- **Cross-attention**: Allow interaction between modalities at different levels

### 12.5 Image Tokenization and Processing

#### 12.5.1 Methods for Image Tokenization

In order for LLMs to process images, they must be converted into a format compatible with text tokens:

- **Grid-based**: Divide image into grid cells and encode each cell
- **Patch-based**: Split image into patches and encode each patch (used in vision transformers)
- **Object-based**: Detect objects and tokenize their features
- **Visual vocabulary**: Learn a discrete codebook of visual tokens *12.5. IMAGE TOKENIZATION AND PROCESSING*

![Image on page 95, not described yet](images/08bedfcb7c3a.webp)

LLM as a controller for specialized modules

Figure 12.5: LLM as a discrete controller architecture, coordinating specialized perceptual models.

#### 12.5.2 Challenges in Image Tokenization

- **Sequence length**: Images can generate thousands of tokens, challenging LLM context windows
- **Information density**: Visual and linguistic information have different densities
- **Spatial relationships**: Preserving spatial information in sequence format
- **Interleaving**: How to effectively interleave image and text tokens

#### 12.5.3 Tokenization in Leading MLLMs

| Model | Method | Approach |
| --- | --- | --- |
| GPT-4V | Projection | Proprietary visual encoding pro- jected to language space |
| LLaVA | CLIP+Projection | CLIP embeddings projected to lan- guage model embeddings |
| Flamingo | Perceiver | Cross-attention between visual fea- tures and language model |
| ImageBind | Joint embedding | Map multiple modalities to a shared embedding space |

Table 12.2: Image tokenization approaches in different multimodal language models.

96 *CHAPTER 12. MULTIMODAL LARGE LANGUAGE MODELS*

![Image on page 96, not described yet](images/c2e226acc69d.webp)

Figure 12.6: Joint architecture where visual features are projected into the language model’s space.

### 12.6 Multimodal Instruction Tuning

#### 12.6.1 From Pre-training to Instruction Tuning

- **Pre-training**: General capability acquisition on large-scale data
- **Instruction tuning**: Aligning the model to follow human instructions
- **Multimodal instruction tuning**: Teaching models to follow instructions involving multiple modalities

#### 12.6.2 Creating Multimodal Instruction Datasets

- **Human annotation**: Experts create instruction-response pairs with images
- **Synthetic data generation**: Using existing models to generate instructionresponse pairs
- **Data augmentation**: Variations of instructions for the same image
- **Multi-turn conversations**: Instruction datasets with follow-up questions

#### 12.6.3 LLaVA: Large Language and Vision Assistant

LLaVA is a representative example of instruction-tuned multimodal models:

- **Architecture**: CLIP visual encoder + projection layer + instructiontuned LLM *12.7. FUTURE DIRECTIONS AND CHALLENGES*
- **Training process**:

1. Pre-train on image-text pairs to learn visual-language connection 2. Instruction-tune on multimodal instruction-response pairs 3. Optionally, human preference alignment with RLHF

- **Capabilities**: Visual understanding, reasoning, conversation about images

![Image on page 97, not described yet](images/55c24332d818.webp)

Image-text pairs

Instructions with images

Human preferences

Figure 12.7: LLaVA training process, showing progression from pre-training to instruction tuning.

### 12.7 Future Directions and Challenges

#### 12.7.1 Expanding Modalities

- **Audio integration**: Speech, sounds, music understanding
- **Video understanding**: Dynamic visual content over time
- **3D and physical world**: Understanding spatial relationships and physics
- **Tactile and other sensory**: Incorporating touch, smell, taste representations

#### 12.7.2 Key Challenges

- **Hallucinations**: MLLMs can generate plausible but false information about visual content 98 *CHAPTER 12. MULTIMODAL LARGE LANGUAGE MODELS*
- **Grounding**: Ensuring models’ responses are actually grounded in visual inputs
- **Evaluation**: Developing robust benchmarks for multimodal capabilities
- **Cross-modal reasoning**: Integrating information across modalities for complex reasoning
- **Efficiency**: Making multimodal models computationally efficient
- **Bias and fairness**: Addressing biases in multimodal systems

#### 12.7.3 Applications and Impact

- **Accessibility**: Making digital content accessible to diverse users
- **Education**: Multimodal learning aids and tutoring systems
- **Creative tools**: Assisting in content creation across modalities
- **Healthcare**: Medical image analysis with explanations
- **Robotics**: Grounding language instructions in physical world

![Image on page 98, not described yet](images/0c9795cb9755.webp)

Figure 12.8: Potential application areas of multimodal large language models.

## Bibliography

\[1\] Russell, S., & Norvig, P. (2010). *Artificial Intelligence: A Modern Ap-* *proach* (3rd ed.). Prentice Hall.

\[2\] Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press.

\[3\] Sutton, R. S., & Barto, A. G. (2018). *Reinforcement Learning: An* *Introduction* (2nd ed.). MIT Press.

\[4\] Jurafsky, D., & Martin, J. H. (2023). *Speech and Language Pro-* *cessing* (3rd ed. draft). Retrieved from https://web.stanford.edu/

```
~jurafsky/slp3/
```

\[5\] Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., & Polosukhin, I. (2017). Attention is all you need. In *Advances in Neural Information Processing Systems* (pp. 5998-6008).

\[6\] Radford, A., Kim, J. W., Hallacy, C., Ramesh, A., Goh, G., Agarwal, S., ... & Sutskever, I. (2021). Learning transferable visual models from natural language supervision. In *International Conference on Machine* *Learning* (pp. 8748-8763).

\[7\] Li, J., Li, D., Savarese, S., & Hoi, S. (2023). BLIP-2: Bootstrapping language-image pre-training with frozen image encoders and large language models. In *International Conference on Machine Learning*.

\[8\] Liu, P., Yuan, W., Fu, J., et al. (2022). OFA: Unifying architectures, tasks, and modalities through a simple sequence-to-sequence learning framework. In *International Conference on Machine Learning*.

\[9\] Brown, T. B., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P., ... & Amodei, D. (2020). Language models are few-shot learners. In *Advances in Neural Information Processing Systems*.

\[10\] Devlin, J., Chang, M. W., Lee, K., & Toutanova, K. (2018). BERT: Pretraining of deep bidirectional transformers for language understanding. In *Proceedings of the 2019 Conference of the North American Chapter* *of the Association for Computational Linguistics*.

*BIBLIOGRAPHY* \[11\] Dosovitskiy, A., Beyer, L., Kolesnikov, A., Weissenborn, D., Zhai, X., Unterthiner, T., ... & Houlsby, N. (2020). An image is worth 16x16 words: Transformers for image recognition at scale. In *International* *Conference on Learning Representations*.

\[12\] Raffel, C., Shazeer, N., Roberts, A., Lee, K., Narang, S., Matena, M., ... & Liu, P. J. (2020). Exploring the limits of transfer learning with a unified text-to-text transformer. *Journal of Machine Learning Research*, 21(140), 1-67.

\[13\] Liu, H., Li, C., Wu, Q., & Lee, Y. J. (2023). Visual instruction tuning.

In *Advances in Neural Information Processing Systems*.

\[14\] Deng, C., Liu, X., et al. (2024). A Survey on Multimodal Large Language Models. *arXiv preprint arXiv:2306.13549*.
