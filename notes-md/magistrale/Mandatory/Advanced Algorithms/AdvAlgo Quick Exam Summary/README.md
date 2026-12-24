---
title: "AdvAlgo Quick Exam Summary"
lang: en
pages: 14
---

# AdvAlgo Quick Exam Summary

![Image on page 1, not described yet](images/2e3d183e9bad.webp)

## ADVALGO QUICK EXAM SUMMARY

![Image on page 1, not described yet](images/72230adf3262.webp)

GABRIEL ROVESTI

**Disclaimer**

The following file is made to have all of the exercises of the exam solved and each category present here.

### 2 EXAM – FIRST PART

#### 2.1 COMPLEXITIES AND NP-HARD PROBLEMS

##### 2.1.1  Algorithms

- DFS/BFS = O(n+ m)
- Also called in exams “Graph connectivity/Connected components”
- Minimum Spanning Tree (MST)
- Prim’s algorithm = O(m∗n)
- Prim with heaps = O(mlog(n))
- Kruskal’s algorithm = O(m∗n)
- Kruskal with Union-Find = O(mlog(n)) = best algorithm
- Single-source shortest paths (SSSP)
- Dijkstra’s algorithm = O(m∗n)
- Dijkstra with heaps= O(m∗n(log(n)) = best algorithm
- Bellman-Ford’s algorithm = O(m∗n)
- All-pairs shortest paths (APSP)
- Bellman-Ford with dynamic programming = O(n3 log(n))
- Floyd-Warshall = O(n3)
- Maximum flow
- Ford-Fulkerson = O(m\|f∗\|)

##### 2.1.2  NP-Hard Problems

- NP-Hard problems (seen in the course)
- TSP – Traveling Salesperson Problem
- Metric TSP
- Maximum Independent Set (or Maximum independent set)
- Vertex cover (or Minimum Vertex Cover)
- 3SAT
- Hamiltonian circuit
- Clique (or Maximum Clique)
- Set Cover

#### 2.2 GRAPHS EXERCISES

##### 2.2.1  Bellman-Ford

![Image on page 5, not described yet](images/ab5d396856af.webp)

![Image on page 5, not described yet](images/73ba19760001.webp)

##### 2.2.2  Dijkstra

![Image on page 5, not described yet](images/7c8a4f0dc471.webp)

![Image on page 6, not described yet](images/00206797a1b7.webp)

##### 2.2.3  Kruskal and Prim

![Image on page 6, not described yet](images/92b2163a6d99.webp)

![Image on page 6, not described yet](images/8de408c9328c.webp)

![Image on page 7, not described yet](images/a1208ffe76f5.webp)

![Image on page 7, not described yet](images/a3c1049d366c.webp)

### 3 EXAM – SECOND PART

#### 3.1 HOW TO DO REDUCTIONS

![Formula, read automatically: Y≤pX](images/6094bec01a50.webp)

Here's a general structure you can follow when solving a reduction problem to prove that a problem X is NP-hard by reducing a known NP-hard problem Y to X:

1. *Introduction*

- Goal: To prove that problem X is NP-hard by reducing a known NP-hard problem Y to X.

2. *Problem Definition*

- Define problem Y (the known NP-hard problem)
- Specify the input format and the desired output
- Define problem X (the problem you want to prove is NP-hard)
- Specify the input format and the desired output

3. *Reduction process*

- Given an instance of problem Y, construct an instance of problem X
- Specify the steps to transform an instance of Y into an instance of X
- Explain how the input of Y is used to create the input of X
- Define any additional variables or structures needed for the reduction

4. *Correctness proof*

- If there is a solution to the instance of Y
- then there is a corresponding solution to the constructed instance of X - If there is a solution to the constructed instance of X
- then there is a corresponding solution to the instance of Y

5. *Polynomial-time reduction*

- Argue that the reduction can be performed in polynomial time, in terms of size and time

##### 3.1.1  Complete Example

![Formula, read automatically: Ham≤pTSP](images/b019adb3952b.webp)

Input:

- For Ham, the input is a graph G= (V, E), where V is the set of vertices and E is the set of edges.
- For TSP, the input is a complete weighted graph G′ = (V′, E′, w), where V′ is the set of vertices, E' is the set of edges, and w is a weight function assigning a non-negative weight to each edge.

Output:

- For Ham, the output is "Yes" if the graph G contains a Hamiltonian cycle (a cycle that visits each vertex exactly once) and "No" otherwise.
- For TSP, the output is the minimum total weight of a Hamiltonian cycle in the graph G'.

Reduction:

Given an instance of Ham (a graph G), we construct an instance of TSP (a complete weighted graph G′) as follows:

1. Set V′ = V, so the vertices of G′ are the same as the vertices of G.

2. For each edge (u, v) ∈E, set the weight w(u, v) = 1 in G′.

3. For each pair of vertices (u, v) ∉E, set the weight w(u, v) = 2 in G′.

Now, we have an instance of TSP (the complete weighted graph G′). We claim that G has a Hamiltonian cycle if and only if the minimum total weight of a Hamiltonian cycle in G′ is exactly \|V\|.

To show the reduction is correct, we prove the following:

1. If G has a Hamiltonian cycle, then there exists a Hamiltonian cycle in G′ with a total weight of \|V\|.

- Suppose G has a Hamiltonian cycle. This means there is a cycle that visits each vertex exactly once using only the edges in E.
- In the constructed graph G′, the edges from the Hamiltonian cycle in G have a weight of 1, and there are \|V\| such edges.
- Thus, the total weight of this Hamiltonian cycle in G′ is exactly \|V\|.

2. If there exists a Hamiltonian cycle in G′ with a total weight of \|V\|, then G has a Hamiltonian cycle.

- Suppose there is a Hamiltonian cycle in G′ with a total weight of \|V\|.
- Since the minimum weight of any edge in G′ is 1, the Hamiltonian cycle in G' must use only edges with weight 1.
- By construction, the edges with weight 1 in G′ correspond to the edges in G.
- Therefore, the Hamiltonian cycle in G′ corresponds to a Hamiltonian cycle in G.

This reduction shows that if we can solve TSP efficiently, we can also solve Ham efficiently. We construct an instance of TSP from an instance of Ham, solve TSP, and then interpret the solution to determine if the original graph G has a Hamiltonian cycle.

##### 3.1.2  Known reductions seen inside the course

These are collected here just to clearly see them:

![Formula, read automatically: - 3SAT≤pIndependentSet - Clique≤pIndependent Set - Vertex Cover≤pIndependent Set - Ham≤pTSP - TSP≤Metric TSP - Vertex Cover≤pSet Cover](images/a1f5560e1820.webp)

#### 3.2 HOW TO DO APPROXIMATION ALGORITHMS

*Definition*: Let Π be an optimization problem and let AΠ be an algorithm for Π that returns, ∀i∈ I, AΠ(i) ∈Si (in other words, the choice the algorithm makes). We say that AΠ has an approximation factor of ρ(n) if ∀i∈I such that \|i\| = n we have (for each one, the concrete translation in problems):

1. minimization problem (basically, an explicit *lower-bound* of the optimal solution)

![Formula, read automatically: c(AΠ(i)) c(s∗(i)) ≤ρ(n)](images/c26688866a92.webp)

![Formula, read automatically: Greedy OPT ≤ρ(n)](images/1bc095055358.webp)

Here I call V the choice of the algorithm, say it’s Vertex Cover.

So, in a logic of a X-approximation algorithm \|V′\|

![Formula, read automatically: \|V∗\| ≤X:](images/a61a88091bc6.webp)

a) Upper bound to the cost of V′ (which is our solution, greedy choice made by us)

- The upper bound means instances for which the algorithm does not improve
- It is the worst-case performance of the algorithm compared to the optimal solution b) Lower bound to the cost of V∗ (which is the optimal solution, selected by the algorithm)
- The lower bound means a value the algorithm is guaranteed to be greater or equal to, hence the smallest possible cost case (base case)
- Represents the best-case performance of the algorithm compared to the optimal solution 2. maximization problem (basically, an explicit *upper-bound* of the optimal solution)

![Formula, read automatically: c(s∗(i)) c(AΠ(i)) ≤ρ(n)](images/fad63b607fd8.webp)

![Formula, read automatically: OPT Greedy≤ρ(n)](images/058f0247b053.webp)

So, in a logic of a X-approximation algorithm \|V∗\|

![Formula, read automatically: \|V′\| ≤X:](images/443036c43738.webp)

a) Upper bound to the cost of V∗ (which is the optimal solution, selected by the algorithm)

- Same observations as before b) Lower bound to the cost of V′ (which is our heuristic solution, greedy choice made by us)
- Same observations as before

Most common case is the *2-approximation algorithm*. What does this even mean? It’s an algorithm which returns a solution whose cost is at most *twice* the optimal. Specifically:

- it gives solutions that never cost more than twice that of optimal if it is a minimization problem - or never provide less than half the optimal value if it is a maximization problem

So, it’s something in line of (given the structure above):

![Formula, read automatically: \|V′\| ≤cℎoice≤\|V∗\| for minimization problems](images/827f6d30d0bb.webp)

![Formula, read automatically: \|V∗\| ≤cℎoice≤\|V′\| for maximization problems](images/27ccbd507c8b.webp)

Sometimes, you will be asked to show an approximation is *tight*:

- that depends on your definition of approximation ratio
- normally the approximation ratio is defined as the worst ratio between optimal solution and the one produced by your algorithm
- if this is the case, all you need to show that the ratio is tight is come up with one bad example, which shows it works for all sizes

Specifically, if you have for instance: show the ratio is tight for a 2-approx algorithm, it means, taking for instance Vertex Cover that the ratio is exactly 2.

![Formula, read automatically: \|V′\| \|V∗\| = 2](images/460060eb30bf.webp)

##### 3.2.1  Known approximation algorithms seen in course

These are collected here just to clearly see them (note: they are all minimization problems):

- 2-approximation algorithm for Vertex Cover

![Formula, read automatically: • \|V′\| \|V∗\| ≤2 ▪ \|V′\| ≤cℎoice≤2\|V∗\|](images/e05daa088c75.webp)

- 2-approximation algorithm for Metric TSP (where H= tour)

![Formula, read automatically: • w\|H\| w\|H∗\| ≤2 ▪ w(H) ≤cℎoice≤2w(H∗)](images/32864c7660e7.webp)

- 1.5 approximation algorithm for Metric TSP

![Formula, read automatically: • \|H∗\| 3 \|H′\| ≤1.5 = 2 ▪ w(H) ≤cℎoice≤ 3 2 w(H∗)](images/b5541581e995.webp)

- logarithmic algorithm (log2(n) + 1) for Set Cover

![Formula, read automatically: • \|S∗\| \|S′\| ≤log2(n) + 1](images/d67bea802557.webp)

#### 3.3 CHERNOFF BOUNDS AND HIGH PROBABILITY

Consider the following footprint exercise – as he will say multiple times, he will give you the specific Chernoff bound:

![Image on page 13, not described yet](images/5dbfac9ddf46.webp)

To apply the Chernoff bound, we get the value which has to be greater from – the bound – as the (1 + δ)μ, since this is the bound.

Then, we apply to each variable the Chernoff bound, so to have the expected value be the same probability applied n times, so Pr(Xi= 1) = 1

![Formula, read automatically: 4e becomes ∑ E\[Xi\] = n i=1 4e. n](images/2c6163780d0d.webp)

We have to set up the target bound, and now you will see precisely why δ gets that value:

![Image on page 13, not described yet](images/a72300e713bc.webp)

Then, see all of these passages:

![Image on page 13, not described yet](images/ded133882468.webp)

![Image on page 13, not described yet](images/c173e85e7ae7.webp)

![Image on page 14, not described yet](images/737565b1ed07.webp)
