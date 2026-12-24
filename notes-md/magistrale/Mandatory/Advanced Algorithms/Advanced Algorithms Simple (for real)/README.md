---
title: "Advanced Algorithms Simple (for real)"
lang: en
pages: 235
---

# Advanced Algorithms Simple (for real)

![Image on page 1, not described yet](images/2e3d183e9bad.webp)

## ADVANCED ALGORITHMS SIMPLE (FOR REAL)

![Image on page 1, not described yet](images/72230adf3262.webp)

GABRIEL ROVESTI

**Disclaimer**

All notes were organized based on the 2022/2023 lessons (considering they are almost identical, also the ones from this year 2023/2024 to following I think there will be minimal changes in the future) and all existing notes files. I tried my best with each, providing precision and refinements over contents, just to give you the clearest idea possible over everything.

Also, the idea of this file is to have a complete reference with which to follow the entire course, even listening, in classes and to use it as a more in-depth approach to the whole thing. This follows an historical order, so you will find subsections dedicated to exercises in the same chapter they were originally intended inside this year’s lessons.

Basically, formatting and everything is basically copied from lessons, rework of existing notes files, the CLRS book of Algorithms and other online resources, presented to you in a complete way – to make it simple, possibly for real. All of the exercises from classes are present and complete explanations are offered, often with examples, to be absolutely complete.

The professor is really good (but long and boring, I have to say) and from a pure computer scientist view it’s great in my opinion, abstraction but pretty much following the literature in the field, starting of course from the quoted CRLS book we all know and (not) love. Hope this can be useful and do not hesitate to reach me to give me feedback over its content. Also to thank me, it doesn’t kill me that much.

### 2 COURSE PRESENTATION

(Usual general fluff, then the lectures will be present. This is the only slides-based part, found here) Algorithms have a general motivation: create a network of knowledge and allow, with pacing of times, different development and stories creation, while crafting new solutions. We might define them as a sequence of steps to solve the most mundane problems but also really complex ones.

There are different kinds of *applications*:

- Network routing
- Bioinformatics
- Economics (e.g., game theory)
- Fluid dynamics
- Data mining
- Cryptography
- Machine learning

The point is this: even when making interviews, algorithms are both the logic and the solution to current problems, thinking *repeatedly and abstractly in a concrete (and fast) way*. Historically, there are still a lot of unsolved or still not found problems. That’s why the course is *mandatory*.

There are also different *goals*, wanting to introduce advanced principles of algorithm design and analysis. In particular, you’ll learn how to:

- Design algorithms for complex domains such as *graphs*
- Recognize “hard” problems and address them using *approximation algorithms*
- Use the power of *randomness* to design fast algorithms
- and analyze them with appropriate mathematical tools

The *contents* of the course will be the following:

- (Basic) Graph algorithms
- Graph search and its applications, minimum spanning trees, shortest paths, maximum flows 2 Approximation algorithms
- *Intractable* problems (not solvable in a reasonable amount of time)
- NP-hardness and reductions between problems
- Approximation algorithms for intractable problems
- such as vertex cover, set cover, and the traveling salesperson problem - Randomized algorithms
- Main design techniques and analysis tools
- with applications to problems such as sorting and minimum cuts

Although there are no formal prerequisites, an undergraduate course in algorithms and a good knowledge of (discrete) probability are assumed. Specifically, you should be familiar with:

- *Algorithm design techniques*: divide and conquer, greedy, dynamic programming - *Data structures*: lists, stacks, queues, binary trees, search trees, heaps
- *Probability*: basic notions, discrete random variables

We want to discuss the *intuition* behind formulating algorithms and distill the core ideas making the algorithms work. Because we are computer scientists, we want to give *rigorousness*: algorithms without proofs are just conjecture and proofs give math logic to those.

We’ll follow, in part, an “active learning” approach:

- Will foster and encourage interaction during class
- Will frequently conclude class with 1-2 exercises
- Whose solution will be shown only at the beginning of next class
- Will frequently post on Moodle further readings
- News/surveys/research articles/videos related to the topics covered in class
- There is no lab or coding assignments
- But you are encouraged to code your favorite algorithms up and run them on real data

If you read until here, you sure wanna know: how is the exam?

- Written test, 2 hours. It consists of:
- 3 questions
- Theory questions on the topics covered in class
- Aimed at verifying the student’s knowledge of the contents of the course
- 2 problems
- Problems whose solution *requires some creativity*
- Aimed at verifying the student’s ability to use concepts
- Techniques learned during the course to solve new problems

Some more concrete advice: study very well the program of this course; this first graphs part is more of understanding the general rules, focus more on approximation algorithms and Chernoff bounds.

See exams for more and understand yourself the concepts; sometimes he puts concepts he thinks they are easy, or variants of proofs seen during the course in a slightly different way, because he expects you to know exactly the contents of the course, he has no reality grasp on how easy/difficult concepts are. In any case, I told you.

#### 2.1 ACTUAL COURSE PROGRAM

As of 2023/2024 program, these are the lessons. This is made for you in order to be organized with the whole course content:

- Lecture 1 + further reading
- Course presentation
- Graphs: the basics
- Lecture 2
- Graph search and its applications: Depth-First Search, with applications to finding spanning trees, paths, and cycles
- Lecture 3 + further reading
- More applications of DFS: connectivity and connected components
- Breadth-First Search, with application to shortest paths
- Lecture 4
- Minimum spanning trees: a generic algorithm and its correctness
- Minimum spanning trees: Prim's algorithm
- Lecture 5
- Minimum spanning trees: Prim's algorithm implemented with heaps
- Minimum spanning trees: Kruskal's algorithm
- Lecture 6 + further reading
- The Union-Find data structure
- Minimum spanning trees: Kruskal's algorithm implemented with Union-Find - Lecture 7
- Single-source shortest paths: Dijkstra's algorithm
- Lecture 8 + further reading
- Single-source shortest paths: the Bellman-Ford algorithm
- Lecture 9
- All-pairs shortest paths: the Floyd–Warshall algorithm
- Lecture 10 + further reading
- Maximum flows: the Ford-Fulkerson algorithm
- Lecture 11
- Complexity classes P and NP
- NP-hardness and reductions
- Lecture 12 + further reading
- NP-hardness reductions
- Lecture 13
- Approximation algorithms
- Vertex cover: a 2-approximation algorithm
- Lecture 14 + further reading
- The traveling salesperson problem (TSP): inapproximability & special case metric TSP - Lecture 15
- Metric TSP: a 2-approximation algorithm
- Lecture 16 + further reading
- Metric TSP: a 3/2-approximation algorithm
- Lecture 17
- Set cover: an O(log n)-approximation algorithm
- Lecture 18
- Randomized algorithms: motivation and basic notions
- Lecture 19
- Markov inequalities and their implications
- Minimum cuts: Karger's algorithm
- Lecture 20
- Analysis of Karger's algorithm
- Lecture 21
- Chernoff bounds
- Applications of Chernoff bounds: coin flips
- Lecture 22
- Applications of Chernoff bounds: analysis in high probability of Randomized Quicksort - Lecture 23
- Applications of Chernoff bounds: exit polls and load balancing
- Lecture 24
- Exercises

### 3 1ST PART OF THE COURSE - GRAPHS

(Suggested readings: The Algorithm, idiom of modern science \[here\])

A graph is a repartition of the relationships between pairs of objects. In particular, we note:

- G= (V, E) as the graph itself
- V = set of vertices (a.k.a nodes)
- E⊆V x V (cartesian product = all) is a collection of edges
- An edge is a pair of vertices (u, v)
- It indicates the connection between two nodes
- A connection of vertices allows for repetition

In the following drawings, we find:

- Directed graphs, which happens if (u, v) ≠(v, u)
- Undirected graphs, which happens if (u, v) = (v, u)
- Arc = edge inside directed graphs (also called *directed edges*)

![Image on page 10, not described yet](images/8fd3917a1090.webp)

![Image on page 10, not described yet](images/d9577dae2eb2.webp)

In this case, we’ll (mostly) use simple graphs, meaning:

- No parallel edges
- No self-loops

#### 3.1 TERMINOLOGY AND CONCEPTS

We give some *terminology*:

- Given an edge e= (u, v)
- e is incident on u and v (happens if vertex if one of endpoints in that edge)
- u and v are adjacent (there is an edge between the two vertices)
- Neighbors of a vertex v: all vertices v s.t. (u, v) ∈E
- all vertices directly connected to a given vertex by an edge
- Degree of a vertex v, denoted as d(v) or degree(v)
- the number of edges incident on v

In many ways, graphs are the main modality of data we receive from nature and here we give some *examples* from nature:

- Road networks → (cities, roads)
- Computer networks → (computers, connections)
- World Wide Web (WWW) → (webpages, hyperlinks)
- Social networks (people, friendship relationships)
- Biological networks
- e.g., molecules (atoms, chemical bonds)
- e.g., brain (neurons, synapses)
- Finance → (accounts, transactions)

We give some concepts also:

![Formula, read automatically: • Path: u1, u2 … uk and (ui, ui+1) ∈E, ∀ 1 ≤i≤k](images/f292140d09d1.webp)

- finite/infinite sequence of nodes which joins a sequence of vertices via edges
- Simple path: ui (all vertices) are all distinct
- same definition as above and vertices/nodes are all distinct/so are the edges
- e.g., 5,1,8,7,6,1,4 has 1 repeated twice so it’s not simple
- Cycle: simple path s.t. u1 = uk (starts from a given vertex/ends at same node)

![Formula, read automatically: • Subgraph: G′ = (V′, E′) s. t. • V′ ⊆V • E′ ⊆E](images/684361f583b5.webp)

- the edges of E′ are incident only on vertices of V′
- in words: it is a subset of the larger original graph
- Spanning subgraph: a subgraph with V′ = V
- a subgraph which “spans” the original graph (so there are all the vertices)
- following other definitions
- subgraph obtained by edge deletions only but retaining all vertices
- so it’s a subgraph of G with same vertex set as G
- Connected graph: if ∀u, v∈V, ∃ a path from u to v
- Connected components: a partition of G in subgraphs Gi= (Vi, Ei), ∀ 1 ≤i≤k s. t.
- Gi is connected ∀i

![Formula, read automatically: • V= V1 ∪V2 ∪… ∪Vk • E= E1 ∪E2 ∪… ∪Ek](images/e9726ed2c840.webp)

- ∀i≠j there is no edge between Vi and Vj

![Image on page 11, not described yet](images/24791ae90d25.webp)

![Image on page 11, not described yet](images/f0e600dadaeb.webp)

![Image on page 11, not described yet](images/3156e5fa75c7.webp)

- Tree: connected graph without cycles
- any two vertices are connected by *exactly* one path

![Image on page 11, not described yet](images/c4ff1b7838e2.webp)

There is also the concept of *rooted tree*:

![Image on page 12, not described yet](images/42c6f9f0a993.webp)

- There is a root r∈V
- There is a father for each non-root node and each node is directly linked to the father

![Formula, read automatically: • ∀u∈V, u≠r, ∃! p(u)](images/89add08deea2.webp)

- Going father to father, we reach r

Continuing with definitions:

- Forest: set of trees (disjoint)
- also = undirected graph in which any two vertices are connected by *at most* one path
- Spanning tree: a connected and acyclic spanning subgraph

![Image on page 12, not described yet](images/beac3fd37b12.webp)

![Image on page 12, not described yet](images/9915614f06cd.webp)

- Spanning forest: a spanning subgraph without cycles

![Image on page 12, not described yet](images/dc06df99cf10.webp)

![Image on page 12, not described yet](images/9cd713a9101b.webp)

#### 3.2 BASIC PROBLEMS, NOTATIONS AND PROPERTIES

There are different *basic problems*:

- *Traversal* (systematic exploring of graph e.g., crawling)
- *Connectivity* (tell if the graph is connected or not e.g., wireless networks)
- *Computing connected components* (e.g., wireless networks)
- *(Minimum) spanning trees* (e.g., efficient broadcasting in wireless networks)
- *Minimum-weight spanning trees* (e.g., navigator)
- *Shortest paths* (e.g., social media friend analysis or navigation systems)

Also consider some notations and properties:

- n= \|V\| (number of nodes)
- m= \|E\| (number of edges)
- *Note*: the book uses only \|V\| and \|E\|
- Size of a graph is n+ m
- m is not enough (normally online you would find the size it’s \|E\| = count of edges)
- Consider a scenario of a graph with n vertices and no edges
- The size of graph would be n but we don’t consider vertices
- we are accounting for both the “space” and the “connections” occupied

##### 3.2.1  Exercises

Exercise (Properties of graphs)

*Let* G= (V, E) *be a simple, connected graph with* n *vertices and* m *edges. Then:*

![Formula, read automatically: 1) ∑ d(v) = 2m v∈V 2) m≤(n 2)](images/9e3e391a45e0.webp)

*3)* G *is a tree* ⇒m= n−1

*4)* G *is connected* ⇒m≥n−1

*5)* G *is acyclic (i.e., is a forest)* ⇒m≤n−1

*Prove the previous properties*.

Solution (*Note*: the professor is lapidary in his solutions, which I hate – so, apart from his official solution, past years explanations plus general theory is incorporated to give more precision to proofs) 1) In the summation, every edge is counted exactly twice a. This is a famous result, called “handshaking lemma”

2) In a simple graph, there are (n

2) possible pairs of vertices. Specifically, m≤(n n(n−1)

![Formula, read automatically: 2) = 2](images/61eb83a9dafc.webp)

3) Fix a root on a vertex (so, consider G as rooted tree, thanks to the equivalence between rooted tree and “free” tree). Then E represent father-child relationships, which are n−1 (which means each non-root node has a unique father), because one parent for each u≠2 root (given E= {(u, p(u)) \| u≠r}) has no parent \|E\| = n−1

4) G is a tree that may have cycles ⇒ it can only have more edges than a tree a. Consider connectivity removes edges and keeps the graph connected without cycles, thanks to n−1 edges b. Alternatively, consider the following loop:

![Formula, read automatically: while ∃ loop C: do remove one edge of C from G end while](images/c4846d9c1bdb.webp)

So, here: G is connected after each iteration and at the end of the while, G is acyclic and connected →G is a tree →m′ = n−1 ≤n

5) G is a tree that may not be connected ⇒ it can only have less edges than a tree a. If it is a tree without cycles, it is a forest, and its maximum edges are n−1

Completely:

G is a made of k≥1 trees, the itℎ tree has ni nodes and mi edges, with n= ∑ ni

![Formula, read automatically: k i=1 , mi= n1 −1 and m= ∑ mi= ∑ (ui−1) = n−k≤n−1 . i=1 i=1](images/c001710017ff.webp)

#### 3.3 REPRESENTING A GRAPH

How to encode a graph for use in an algorithm?

Consider a list of vertices LV and a list of edges LE. (they contain all information about E and V and the links between each other). Let’s consider vertices are called 1, 2, … n. This is useful but does not allow for fast algorithms overall. Here we have examples of both pointers:

![Image on page 14, not described yet](images/230a496b1f37.webp)

To allow for *direct access to edges*, one of the following data structures are used, in addition to pointers to LV, LE:

- Adjacency list
- An array A of n lists, one ∀ vertex v∈V (consider the example below)
- Each containing all the vertices adjacent to v (represented by table below)

![Image on page 14, not described yet](images/bf947a11a9e2.webp)

![Image on page 14, not described yet](images/7ee42cf8e2f0.webp)

![Image on page 14, not described yet](images/8c34b45ebe27.webp)

![Image on page 14, not described yet](images/f8996522efc8.webp)

What if directed? Only vertices pointed for that vertex.

- *Pro*:
- Space usage θ(n+ m) i.e. linear in the size of the graph
- *Con*:
- No quick way to determine if a given edge is in the graph
- Adjacency matrix

![Formula, read automatically: • A n× n matrix A s.t. A\[i, j\] = {1, if edge (i, j) ∈E 0, otℎerwise](images/28f81e249e00.webp)

![Image on page 15, not described yet](images/7cad79e02684.webp)

![Image on page 15, not described yet](images/2f79646d9723.webp)

- If graph is directed → the matrix is *asymmetric*
- If graph is undirected → the matrix is *symmetric*
- Edges are bidirectional → only half of matrix needs to be stored
- Operations for this kind of matrix are more efficient in general

In case of a *weighted graph*, each cell of the matrix has either the value of the edge weight (as number) w or −/null to represent null costs. This kind of graph represents costs, capacities, etc.

- *Pro*:
- Quick to determine if a given edge is present
- *Con*:
- Space required is θ(n2) → can be superlinear in the input size
- if number of vertices increases, the space required by matrix grows quadratically

It may also depend on the number of edges:

- *Dense* graph = number of edges close to maximal number → m= O(n2)
- many cells inside adjacency matrix will be populated by non-zero values
- adjacency matrix is mostly used here
- allows to quickly test the presence of an edge and check its info
- *Sparse* graph = number of edges with only a few edges → m= O(n)
- conversely, majority of values will be zero

#### 3.4 GRAPHS ALGORITHMS

We are focusing over *graph search and its applications*, in particular traversal/exploration. They provide a systematic way to explore a graph starting from a vertex s∈V (s= source vertex) visiting all the vertices (starting from a graph and a source vertex) – basically design patterns to solve specific problems.

Even using only the lists LV and LE, we explore the full graph and given this is not systematic, the exploring is not exploitable to solve problems.

The most famous algorithms are:

- *Depth-First Search (DFS)* → aggressive, goes in depth, then comes back and so forth
- *Breadth-First Search (BFS)* → non-aggressive, proceeding by levels inside graph

In particular, consider the following graphs; in each, the types of visits are defined already in color.

![Image on page 16, not described yet](images/392ecc4407c4.webp)

Observe that:

- DFS and BFS serve as design patterns, acting as building blocks
- where the visit operation can be instantiated to solve specific problems
- such as connectivity and spanning tree identification
- Traversing LV and LE lists also achieves complete graph exploration
- however, the lack of systematic exploration makes it less useful for problem-solving
- The idea behind both is to prioritize visiting neighbors with lower IDs from the starting vertex

##### 3.4.1  Depth-First Search (DFS)

(Further readings for this one: paper and survey)

This is a recursive algorithm which:

- Starting from a source s∈V “visits” all vertices of the connected component CS⊆G containing s
- Uses adjacency list as graph representation
- Every vertex v has a field Lv\[v\]. ID which can be either
- 1 if visited
- 0 otherwise
- Every edge e has a label LE\[e\]. Label which can be either
- null initially

![Formula, read automatically: • DISCOVERY EDGE or BACK EDGE](images/81ccfd8bbe66.webp)

- first label indicates an edge which allows discovery of vertices
- second label indicates non-tree edges
- that go from a node u in the DFS tree
- to some ancestor w of u in the DFS tree
- this kind of edges is useful in order to find cycles
- In all moments when executing the algorithm, vertex u is *discoverable* from a vertex v if there exists a path from v to u made of not-yet-visited vertices

Consider the following procedure (works for both directed and undirected graphs):

![Formula, read automatically: procedure DFS(G, V)](images/8c1e92ad6c5e.webp)

(*first invoke:* v= s → *source vertex*)

![Formula, read automatically: visit v](images/c679b1ab35d7.webp)

![Formula, read automatically: LV\[v\]. ID= 1](images/1fd22ea94b2e.webp)

![Formula, read automatically: for all e∈G. incidentEdges(v): do](images/86a9eddf3f56.webp)

![Formula, read automatically: if LE(e). label= null then](images/66e5908fc8a3.webp)

![Formula, read automatically: w= G. opposite(v, e)](images/b3d4387a3558.webp)

![Formula, read automatically: if LV\[w\]. ID= 0 then](images/df0dfee633ab.webp)

![Formula, read automatically: LE\[e\]. label= DISCOVERY EDGE](images/1a3d688ba23c.webp)

![Formula, read automatically: DFS(G, w)](images/7bc4e668bcb1.webp)

![Formula, read automatically: else](images/e0297efa3ceb.webp)

![Formula, read automatically: LE\[e\]. label= BACK EDGE](images/5807bfe58042.webp)

Because I like people understanding stuff, let’s comment human-like this code, considering we:

- Take each vertex and we see if it was visited or not
- this is done *on the connected component* touching all vertices and edges
- we use adjacency lists to induce an order of visit in neighbors
- Check if the current vertex (with ID field) has been visited or not
- Loop on all edges incident to current vertex – iterator of the neighbors of v
- Check if label of current edge was not labeled = it was not explored
- Consider the opposite vertex = other endpoint of the edge
- If that opposite vertex has not been visited yet
- edge leads to an unexplored vertex, indicating a discovery edge
- a vertex is discoverable if there exists a path between u and v not visited
- this will be labeled, indicating it’s the first time the edge is being traversed
- then we recursively call the algorithm to explore the connected component
- Else (aka it was already visited)
- the edge is leading to an already explored vertex
- the edge is labeled indicating a connection back to the ancestor

The following is an example of the algorithm being applied:

![Image on page 18, not described yet](images/9b122e853134.webp)

![Image on page 18, not described yet](images/b5157688246c.webp)

To be complete:

![Image on page 18, not described yet](images/943bf4fff681.webp)

![Image on page 18, not described yet](images/e3c313f68f1f.webp)

##### 3.4.1.1 Correctness

At the end of the algorithm:

1) all the vertices of Cs have been visited and all the edges in Cs are labelled either

![Formula, read automatically: DISCOVERY/BACK EDGES](images/a53ac9020ad6.webp)

2) the set of DISCOVERY EDGES is a spanning tree T of Cs called “DFS tree”

*Proof*:

1) (short: by construction)

By contradiction, ∃v∈Cs not visited. Since Cs is connected, there is a path from s to u s= u0 →u1 →u2, … , uk= u. Let ui be the first unvisited vertex in the path (uj∈Cs ∀j) We run into the contradiction: DFS(G, ui−1) must have been executed and therefore DFS(G, ui) is called (meaning ui was found not visited). This happens in contradiction to the hypothesis (it’s not possible to find a vertex unvisited and marked as such).

A vertex u is visited only when DFS(G, u) is invoked ⇒ DFS is called ∀v∈Cs⇒ all incident edges on v are labelled, by construction.

2) DFS is called ∀v∈Cs, once, and ∀v≠s, ∃ a vertex u s.t. (u, v) ∃ and is labelled DISCOVERY EDGE and DFS(G, v) is invoked from DFS(G, u). We say that v gets “discovered” by u and let’s call u “father” of v ⇒∀v∈Cs , v≠s a. ∃! father (there exists a father and it is unique) b. going back father to father eventually s is reached

Then, the set of DISCOVERY EDGES is a *rooted tree* that *touches* all the vertices of Cs and it’s a spanning tree of Cs (unique path from every vertex to the source one and each is discovered by exactly one parent vertex).

##### 3.4.1.2 Complexity

Given:

- ns: number of vertices of Cs (one invocation ∀v∈Cs)
- ms: number of edges of Cs (costs related to node, excluding recursive invocations inside)

The complexity overall is:

![Formula, read automatically: θ(∑d(v)) = θ(ms) v∈Cs](images/be115200a96e.webp)

(sum of degrees of each node proportional to number of edges)

*Remark*: Note that Cs is connected, so:

- ms≥ns−1 (connected, so for n vertices we would have at least n−1 edges)
- ms= Ω(ns) (n. of edges at least proportional to n. of vertices)

More in general: O(n+ m) – n vertices and m edges

##### 3.4.1.3 Extension

The possible extension is to visit all the graph (aka: all components even if not connected) – following pseudocode can be used as design pattern to extend to all graph in case it’s not connected:

![Image on page 19, not described yet](images/31721e3e7e82.webp)

![Formula, read automatically: for v= 1 to n do:](images/bc5529af84f5.webp)

![Formula, read automatically: Lv\[v\]. ID= 0](images/9aaec0aa10ec.webp)

![Formula, read automatically: for v= 1 to n do:](images/bc5529af84f5.webp)

![Formula, read automatically: if LV\[v\]. ID= 0 then](images/97b2af7a652c.webp)

![Formula, read automatically: DFS(G, v)](images/6b139389497c.webp)

Overall, the complexity if θ(n+ m) because it scans over all the vertices and nodes.

*Note*: BACK EDGE is justified by the following – full proof before and examples below kept in Italian since was in old notes and not useful here, but to be complete.

![Image on page 20, not described yet](images/dd388137703f.webp)

![Image on page 20, not described yet](images/732ed4b0addc.webp)

##### 3.4.1.4 Exercises

*1) Given a graph* G *and two vertices* s, t *determine, if it exists, a path from* s *to* v

*2) Given a graph* G *return a cycle (if any)*

Solution

- 1st exercise (s−t path/connectivity)

![Formula, read automatically: • ∀v∈V add a field LV\[v\].parent](images/fd764b0214a0.webp)

- Modify DFS(G, v) s.t. when a DISCOVERY EDGE (v, w) is labeled
- then LV\[w\]. parent= v (v is parent of w in DISCOVERY EDGE tree)
- Run DFS(G, s). Check if t has been visited
- NO: then return “No path”
- YES: starting from t, follow the “parent” label, so as to build a path from t to s
- Complexity: O(ms) where ms is the number of edges of s connected component
- 2nd exercise (cycle) → we go back thanks to back edges because they “close” the cycles
- ∀v∈V add a field LV\[v\]. parent and ∀e∈E add a field LE\[e\]. ancestor

![Formula, read automatically: • (v, w) is a DISCOVERY EDGE then LV\[w\]. parent= v • (v, w) is a BACK EDGE then LE\[e\]. ancestor= w](images/0aea0c01e5e6.webp)

- then w is an ancestor of v in the DFS tree
- Run DFS on each connected component
- Check all the edges
- as soon as an edge e= (v, w) is found as BACK EDGE

![Formula, read automatically: ▪ and LE\[e\]. ancestor= w](images/1e2bfdfd3a6f.webp)

- then return a cycle adding to e all the edges found in the path from v to w
- if no BACK EDGE is found, then return “No Cycles” (it would be a tree)

Complexity for both algorithms: θ(n+ m) → invoked DFS once for each connected component

##### 3.4.1.5 More applications

More or less what we did until now with DFS was returning a spanning tree. Other problems which can be solved are the following:

- *Graph connectivity*: return whether the graph is connected or not
- *Connected components*: return a labeling of all the vertices of G s.t. 2 vertices have the same label if and only if they are in the same connected component – basically, keeping a count of connected components – if it is 1, then G is connected

We will modify the algorithm in such a way that LV\[v\]. ID= 1 (let’s generalize it, so) LV\[v\]. ID= k (integer, label of the k-th component), counting the connected component of G and assigning the same ID to vertices in the same connected component.

![Formula, read automatically: for v= 1 to n do:](images/bc5529af84f5.webp)

![Image on page 21, not described yet](images/f744d7e093cb.webp)

![Formula, read automatically: LV\[v\]. ID= 0](images/852ad42ca6aa.webp)

![Formula, read automatically: k= 0](images/6c15f88760b6.webp)

*Connected*

*Graph*

![Formula, read automatically: for v= 1 to n do:](images/bc5529af84f5.webp)

*components* *connectivity*

![Formula, read automatically: if LV\[v\]. ID= 0 then](images/c4b6cba5849c.webp)

![Formula, read automatically: k= k+ 1](images/3ab40ef0edd4.webp)

![Formula, read automatically: DFS(G, v, k)](images/f830a68fc47c.webp)

![Formula, read automatically: if k= 1 then return YES](images/f9138a992c74.webp)

![Formula, read automatically: return NO](images/bf0137086778.webp)

Complexity of the whole thing: θ(n+ m)

To be complete (*analysis*):

Let c be the number of connected components in G. Then:

- The call DFS(G, v, k) is executed exactly c times on vertices from different connected components. Then, at the end of the for loop k= c (k= 1 if G is connected)
- ⇒ The algorithm is correct
- We can prove that the complexity is O (n + m) as before.

##### 3.4.1.6 Summary

Given a graph G, the following problems can be solved in θ(n+ m) using DFS:

- Test if G is connected
- Find the connected components of G
- Find a spanning tree of G (if G is connected – otherwise it’s called spanning forest)
- execute DFS(G, s) from any vertex s and return DISCOVERY EDGES as spanning tree edges and given DFS is executed once, its complexity is O(m)
- Find a path between two vertices (if any) – so from a vertex s to t (s-t connectivity)
- Find a cycle (if any)

Possible questions for exam: Show how to find a spanning tree in linear time/Find if graph is connected in linear time, something like that.

##### 3.4.2  Breadth-First Search (BFS)

This is an iterative algorithm that starting from a source vertex “visits” all the vertices in the same connected component of s, and partitioning the vertices in levels Li depending on their distance i from s (with distance we mean the shortest path). We’ll use adjacency list to represent G:

- LV\[v\]. ID= 0 if not visited, 1 if visited

![Formula, read automatically: • LE\[e\]. label= null if e has no label, DISCOVERY/CROSS EDGE](images/5a98f0755795.webp)

- CROSS EDGES connect vertices at different levels (different labels)

![Formula, read automatically: procedure BFS(G, s)](images/ecb0b58fd1c8.webp)

![Formula, read automatically: visit(s)](images/b9d16e7dcce8.webp)

![Formula, read automatically: LV\[s\]. ID= 1](images/f0c18bf3a03d.webp)

![Formula, read automatically: Create a set L0 containing s](images/c74ce77795e5.webp)

![Formula, read automatically: i= 0](images/ff885d778465.webp)

![Formula, read automatically: while (!Li. isEmpty()) do:](images/a3a180d39353.webp)

![Formula, read automatically: Create a empty set ofvertices Li+1](images/971ca82f00dd.webp)

![Formula, read automatically: for each v∈Li do:](images/994a8686b18a.webp)

![Formula, read automatically: for each e∈G. incidentEdges(v) do:](images/65d3191a9abc.webp)

![Formula, read automatically: if LE\[e\]. label= null then](images/37604b08a61d.webp)

![Formula, read automatically: w= G. opposite(v, e)](images/eb5f8f6b4378.webp)

![Formula, read automatically: if Lv\[w\]. ID= 0 then](images/d9092289886a.webp)

![Formula, read automatically: LE\[e\]. label= DISCOVERY EDGE](images/295707a926d1.webp)

![Formula, read automatically: visit w](images/cae0acb96964.webp)

![Formula, read automatically: LV\[w\]. ID= 1](images/ad5adc4fe5cb.webp)

![Formula, read automatically: add w in Li+1](images/b4d33fc16028.webp)

![Formula, read automatically: else](images/0c3d27486bd2.webp)

![Formula, read automatically: LE\[e\]. label= CROSS EDGE](images/4e1b8b22e14a.webp)

![Formula, read automatically: i= i+ 1](images/65ef49764741.webp)

An explanation step-by-step of the algorithm:

- Visit the source vertex
- Iterate over all levels
- Explore neighbors starting from level Li
- Create a set of vertices for the next level Li+1
- For all incident edges
- if vertex has not been visited
- we get the opposite vertex
- If vertex has not been visited yet
- mark edge as DISCOVERY EDGE
- visit vertex
- mark it as visited
- add the vertex to the set of vertices for the next level
- Else (if vertex has already been visited)
- node represents crossing between different levels
- it will be marked as CROSS EDGE
- it connects two nodes that don’t share any ancestor-descendant relation
- Increment the level counter
- Algorithm terminates where there are no more vertices to visit

Here we do the following example (at first invoke: BFS(G, 1)):

![Image on page 23, not described yet](images/9f69735b1623.webp)

![Image on page 23, not described yet](images/3470aa477820.webp)

![Image on page 23, not described yet](images/ba326eb4a809.webp)

![Image on page 23, not described yet](images/8832ce281209.webp)

The algorithm, when executed, it will behave like the following:

![Formula, read automatically: - L0 = {1}](images/2e597ff187ad.webp)

- takes source vertex and marks it as visited

![Formula, read automatically: - L1 = {2, 3}](images/ab849e96f1e8.webp)

- goes to next level and for each vertex takes its connected component (incident edge)
- so, from 1 goes to 2 because it’s connected
- given it was not explored yet, also jumps to 3

![Formula, read automatically: - L2 = {4, 5}](images/73bf46fc6526.webp)

- same thing for 4 and 5
- they were the connected components of 2 and 3, jumping to the opposite edge

![Formula, read automatically: - L3 = {6, 7}](images/1845570f08d7.webp)

- from 5 we see a connected component, found within next level of adjacency list
- given they were already explored, between 4,5/5,6 two CROSS EDGES are discovered

##### 3.4.2.1 Correctness

At the end of BFS(G, s) we have:

1) all vertices in Cs are visited and all edges are labelled DISCOVERY/CROSS EDGE 2) the set of DISCOVERY EDGES are a spanning tree T (tree touching all the vertices) of Cs a. analogously to DFS, we call it BFS tree (this is rooted in s)

3) ∀v∈Li the path in T from s to v has i edges and every other path from s to v has exactly i edges (e.g., ≥i edges) ≈i≡distance(s, v)

Proof of (1) and (2): same as for the DFS

Proof of (3):

- Let P: s= u0 →u1 →⋯→ui= v where uj∈Lj is “discovered” from Uj−1 ∀j⇒(uj−1, uj) is a

![Formula, read automatically: DISCOVERY EDGE ⇒P is a path of T](images/2fcd619be8c2.webp)

- By contradiction, assume ∃ a path P′: s= z0 →z1 →⋯zt= v with t\< i (shorter) - This implies that s= z0 ∈L0, z1 ∈L1, z2 ∈L1 or L2 … zt∈L1 or L2 or … Lt (might be on some levels before)
- This means that, since zt= v, v∉Li but this is a contradiction

In words:

- What you have is that the first node is in level zero, so on and so forth until the tth node is in some list between L1 and Lt
- If this were true, then we have that v≠Li, because we have that t\< i
- This is absurd since we assumed that v∈Li

##### 3.4.2.2 Complexity and applications

∀v∈Cs there is one iteration of the first for loop and d(v) (or degree(v)) iterations of the second for loop (inside of it and for all access to Li, only θ(1) complexity).

*Complexity*:

- θ(ms) (which becomes θ(m) if G is connected; in general, each for execution and access to lists)
- again, more in general O(n+ m)

*Some* *applications*:

1) Same as for DFS in θ(n+ m) time

Specifically, this means the following:

![Image on page 25, not described yet](images/5d93941f9b98.webp)

2) Given a graph G= (V, E) and s, t∈V return the *shortest* path (in terms of least amount of edges between two nodes) from s to v (if any)

![Formula, read automatically: a. ∀v∈V, LV\[v\]. parent](images/f02c56b9605c.webp)

b. modify BFS(G, s) s.t. when (v, u) is labeled DISCOVERY EDGE then LV\[v\]. parent= v c. run BFS and return the set of child-parent edges d. Complexity: θ(ms)

More precisely:

- Visits the full graph G (even if it is not connected)
- Determine the number of connected components in G
- If G is connected, find a spanning tree of G

#### 3.5 PROBLEMS SOLVABLE WITH DFS AND BFS

Given in an exam was asked, here we summarize this in a specific section:

- test if graph is connected
- find connected components
- find a s−t path
- find a cycle if it exists
- find a spanning tree, if graph is connected

Complexity for both: O(n+ m)

### 4 MINIMUM SPANNING TREE (MST)

The goal is to interconnect a set of objects in the cheapest possible way (e.g., connecting PCs inside departments using the least amount of cable as possible). It’s a fundamental between the computation problems, studied since the 1920s. (See for reference §Chapter 21 of Fourth Edition of CRLS)

#### 4.1 DEFINITION AND APPLICATIONS

More specifically, its *definition* is the following:

- *Input*: A graph G= (V, E) undirected, connected and weighted
- A weight function w: E→ℝ where w(u, v) = cost of edge (u, v)
- The bigger the weight, the bigger to cost to pay when traversing that edge - *Output*: A spanning tree T⊆E of G s.t. w(t) = ∑ w(u, v) u,v∈T is minimized
- Goal is minimizing the sum for all weights of every edge of the tree

Consider the following example; here, the MST is made of the blue part (minimum part to cover all vertices – for the sake of simplicity, we consider it starting from a):

![Image on page 26, not described yet](images/8e6e43fc0834.webp)

We give the following observations:

- Minimum-weight spanning tree (means minimum ST → minimum-weight ST)
- This is not to be confused with e.g. minimum number of sides
- Because *all* spanning trees have the same number of sides
- and we want the one that weighs the least (it may not be unique) - Connected assumption is without loss of generality (wlog)
- If graph is not connected, we talk about Minimum Spanning Forest (MSF)
- = a MST for each connected component

There are different *applications* we can define:

- Networks (computers, sensors, electrical)
- E.g., broadcast determining a backbone
- a subgraph connecting all network nodes and with minimum cost - Machine learning (building block for clustering algorithms)
- Computer vision (object detection)
- Data mining
- Subroutine in other (approximation) algorithms
- To solve other problems, e.g. TSP

##### 4.1.1  Difficult in determining an MST

We ask ourselves some *questions*:

- How difficult is it?
- The number of possible solutions can be exponential w.r.t the input size - How many spanning trees can a graph have?

The simplest MST algorithm is to enumerate all the spanning trees (STs) and select the one with minimum weight. We would need a *complete graph* to do that: it has all (n

2) possible edges.

```
A complete graph has n(n−2) different STs (worst case would be exponential;
```

![Image on page 27, not described yet](images/fdcc3961c152.webp)

when n≥50 quantity larger than the number of atoms in the known universe, even on the small graphs this would not work).

The right figure shows a complete graph.

However, surprisingly, MST can be solved in near-linear time (specifically in O((n+ m) logn)! It can be done using greedy algorithms ⇒ simpler to understand and implement in practice (e.g., Prim, Kruskal). They both apply (in different ways) a *generic greedy algorithm*, but with different applications.

#### 4.2 GENERIC GREEDY ALGORITHM FOR MST

The idea of a generic-MST algorithm is to maintain the following invariant:

- At each iteration, A is a subset of edges of some MST
- Every time an edge is chosen, this is considered to be a right edge
- Because the choices are made in a greedy manner
- At each iteration, the algorithm adds an edge that does not violate the invariant
- considered “safe” edge for A (safe to add it/don’t do a mistake if you do)

![Formula, read automatically: procedure Generic−MST(G)](images/d273e5f649e1.webp)

![Formula, read automatically: A= ∅](images/7304447d81b1.webp)

![Formula, read automatically: while A does not form a spanning tree do:](images/224643739bc3.webp)

![Formula, read automatically: find an edge (u, v) tℎat is safe for A // crucial step](images/04ca8d59b02f.webp)

![Formula, read automatically: A= A∪{(u, v)} // add vertices to A](images/d6e781fd8680.webp)

![Formula, read automatically: return A // A is an MST](images/c5ca2c36e9c5.webp)

This is simple but does not say anything on how to find a “safe” edge. So, the question is exactly:

- How to find a safe edge?

Luckily, MSTs enjoy the structural property given by the Theorem next. First, some *definitions*:

- A cut of graph G= (V, E) is a partition of V→(S, V∖S) (figure on the right)

![Image on page 28, not described yet](images/b0a4e22a9332.webp)

- in words, a partition of vertices into two disjoint subsets
- it can be done on one or more edges
- An edge (u, v) ∈E crosses a cut (S, V∖S) if u∈S and v∈V∖S (or viceversa, so v∈S and u∈V∖S)
- so, if its endpoints lie in different subsets of the partition defined by the cut - A cut respects a set of edges A if no edge of A *crosses* the cut
- Given a cut, *an* edge that crosses the cut and is of minimum weight is called light edge (for that cut) → they are useful, because when included in MSTs, they have minimum weight
- it’s important to say “an” edge given there could be two edges with same weight
- in some cases, it’s called *lightest edge*, at least not in this course

There is also the *minimum cut*, for which we have d(v) ≥t ∀v∈V, where t is a generic size of graph. Summing up all n vertices, we obtain ∑ d(v) ≥tn, concluding it’s ∑ d(v) = 2m. (this one is an

![Formula, read automatically: v∈V v∈V](images/288d6f9261e0.webp)

exam question, so I put it here in case it could be useful).

We give the following example; a simple cut on three edges and the light edge is to be considered as such because it’s respectful - it doesn’t cross the cut and it’s the minimum weight:

![Image on page 28, not described yet](images/5d051873122a.webp)

![Image on page 28, not described yet](images/e10d2ead4ee8.webp)

##### 4.2.1  Theorem and Proof

*Theorem*:

Let G= (V, E) be an undirected, connected and weighted graph. Let A be a subset of E included in some MST of G, let (S, V∖S) a cut that respects A and let (u, v) be a light edge for (S, V∖S). Then (u, v) is safe for A.

Consider the following example of Generic−MST; it basically just throws cuts at random and selects the edge with minimum cost which “respects” the others (aka it was not taken before), connecting possibly all vertices at least once, because it has to “span” them:

![Image on page 28, not described yet](images/1bf540032031.webp)

As said, this one considers cuts at random; other algorithms have rules to choose cuts (e.g., Kruskal).

*Proof of theorem*:

It uses the technique of “cut and paste”, standard technique used in the context of greedy algorithms, which is an “exchange argument”.

- Cut-and-Paste is a way used in proofing graph theory concepts
- Idea is this:
- Assume you have solution for Problem A, you want to say some edge/node, should be available in solution
- You will assume you have solution without specified edge/node
- You try to reconstruct a solution by cutting an edge/node
- then pasting specified edge/node
- and say new solution benefit is at least as same as previous solution - *So*: fake to take an optimal solution and transform it in the solution returned by the algorithm - This shows the cost of the two solutions is the same
- and also the solution returned by the algorithm it’s optimal

Let T be an MST that includes A (basically, we take an optimal solution considering safe edges). Assume that (u, v) ∉T (otherwise, we’d be done). We’ll build a new MST T′ that includes A∪

```
{(u, v)}(⇒(u, v) is safe for A).  Consider the following example, in which (u, v) is added to T and a
```

cycle is created, because T is a ST.

![Image on page 29, not described yet](images/81b73a20bff4.webp)

By hypothesis, (u, v) crosses (S, V∖S) ⇒∃ another edge of T that crosses that cut ⇒(x, y) in the figure (it would exist because it’s a spanning tree, if there wasn’t it wouldn’t be in the first place).

- By hypothesis, (S, V∖S) respects A ⇒(x, y) ∉A⇒ removing (x, y) from T and adding (u, v) we obtain a new spanning tree T′ = T∖{(x, y)} ∪{(u, v)} that includes A∪{(u, v)}, as we wanted (because it doesn’t partition it and simply adds (u, v) regularly)
- Now we need to show that T′ not only is a ST (spanning tree), but also a MST
- (x, y) and (u, v) both cross (S, V∖S) but by hypothesis (u, v) is the light edge between the two

![Formula, read automatically: • ⇒w(u, v) ≤w(x, y) ⇒w(T′) = w(T) −w(x, y) + w(u, v) ≤w(T) - But T is an MST ⇒w(T′) = w(T)](images/bace65ccf89b.webp)

In words: we've shown that adding an edge between vertices to a tree, making it a MST again, maintains its optimality. By proving that the added edge was already a greedy choice, we've shown that its inclusion in the graph does not increase the weight of the tree and it maintains its properties safely.

We’ll now see two MST algorithms that organize these “respectful” choices.

Remember one thing overall:

- An MST is unique only for all different weights
- Otherwise, more MSTs exist at a time

#### 4.3 PRIM’S ALGORITHM

This algorithm was crafted in 1957. How does Prim’s algorithm apply Generic−MST(G):

- A is a single tree
- Safe edge: a light edge that connects the tree with a vertex that does not belong to the tree
- (S, V∖S) where S are nodes of A

Here goes the pseudocode:

![Formula, read automatically: procedure Prim(G, s) // S= source vertex](images/a60607d1d563.webp)

![Formula, read automatically: X= {s}](images/0bb1c71afa06.webp)

![Formula, read automatically: A= ∅](images/2e066f8962d7.webp)

![Formula, read automatically: // wℎile tℎere is an edge linking X witℎ otℎer tℎings](images/43fd9f99e023.webp)

![Formula, read automatically: while tℎere is an edge (u, v) witℎ u∈X and v∉X do:](images/9816240baa1b.webp)

![Formula, read automatically: (u∗, v∗) = a minimum weigℎt sucℎ edge (aka ligℎt edge)](images/faf396399654.webp)

![Formula, read automatically: add vertex v∗ to X // add external node to X](images/c0d623f6f8eb.webp)

![Formula, read automatically: add edge (u∗, v∗) to A // add new edge just found to A](images/bbfa86783020.webp)

![Formula, read automatically: return A // A is now a MST](images/12d85deff7d0.webp)

We explain with a figure how this algorithm works:

![Image on page 30, not described yet](images/4ce04de1c4c4.webp)

It’s also called Jarnik’s algorithm, since it was the first to study this problem, then discovered independently by both Dijkstra and Prim (so you would find inside “Algorithms” by Jeff Erickson – next page an example with this name).

In summary, Prim's Algorithm operates by iteratively selecting safe edges, so light edges connecting the current tree with vertices not yet included in the tree. See the gif to see its run.

- Basically, it includes two sets of vertices
- the ones already included in the MST
- the other containing the ones not yet included
- At every step, it considers all the edges that connect the two sets and picks the minimum weight edge from these ones
- After picking that one, it moves the other endpoint of edge containing the MST

This algorithm “*grows*” a (spanning) tree from a source vertex s (doesn’t matter who s is) by adding an edge that a time. This is implemented resulting in an efficient and optimal solution.

In the following example, a random vertex is chosen and then the algorithm is applied, following the principles discussed before in various points:

![Image on page 31, not described yet](images/c204c0286bf9.webp)

![Image on page 31, not described yet](images/2d94e5d97f63.webp)

- *Correctness*: it follows from the theorem
- *Complexity*: O(m∗n) – depends on how it’s *implemented*
- Step (u∗, v∗) = ligℎt edge was written too much sparsely to understand its complexity
- n iterations doing at most m vertices
- Assuming G is represented with an adjacency list
- Keeping track of which edges are in X associating a boolean variable for each edge
- In each iteration we do an exhaustive research on the edges to find the light edge

![Formula, read automatically: ▪ O(m)](images/d87058752cc6.webp)

- There are n−1 iterations, looking at all m edges to find the light edge

![Formula, read automatically: ▪ O(m∗n)](images/f16d01a37faa.webp)

- Polynomial time → efficient algorithm (for small graphs)
- This time is not efficient in practice (big/large/very large graphs)
- Think of Facebook graph: n≃2 billions∗ℎundreds
- This means it’s not so efficient in very large graphs

![Image on page 31, not described yet](images/3ccc721301d8.webp)

A complete example just to make you really understand:

![Image on page 32, not described yet](images/0e22ecdede9b.webp)

![Image on page 32, not described yet](images/9e5c00afd622.webp)

![Image on page 32, not described yet](images/9a3877d00ab2.webp)

##### 4.3.1  Efficient Prim’s Algorithm – Heap implementation

Key observation: in the basic implementation, the computation of the light edge (minimum) is done *repeatedly* via exhaustive research (brute force= ⇒ should speed it up, so the algorithm and the computation will be faster.

Golden rule in algorithms/coding: when an algorithm repeats frequently the same question, look for the “right” data structure to speed that operation up. The right kind of data structure to do this is a *priority queue*, implemented with a heap.

Recap about this data structure, to see which operations it allows:

- insert → *add* an object to the heap (possibly fast)
- extractMin → *remove* an object with the *smallest key* (highest priority)
- to find the minimum, it uses in O(1) time the operation min
- delete → given a pointer to an object, *remove* it
- *Note*: In a heap with n objects, the complexity of these operations is O(log(n))

We can redefine the Prim’s algorithm exploiting this efficient data structure, basically with the same principle; consider a min heap starting from whatever vertex, which is the root. From there, always extract the minimum value (means checking if it is min heap), then update the path.

*Note*: usually, this uses a priority queue Q, at least even in old years was like this here too.

Below figure shows that:

![Image on page 33, not described yet](images/6e1d7653c2ba.webp)

It’s simple to store *vertices* in the heap (instead of edges) – whatever operation, the heap property will be established again, restoring keys and values. We can redefine Prim’s implementation with a heap:

![Formula, read automatically: procedure Prim (G, s) // s= source vertex](images/607e769d2cad.webp)

![Formula, read automatically: // tℎe ℎeap will contain all vertices initially](images/26dd1b6eb941.webp)

![Formula, read automatically: for each v∈V: do](images/cd28a191d6e1.webp)

![Formula, read automatically: key\[u\] = +∞ // minweigℎt of any edge connecting v to tℎe tree](images/ef58e5bad7ef.webp)

![Formula, read automatically: π(v) = NULL // π = parent of v in tℎe tree being built](images/9da4a51ec4b6.webp)

![Formula, read automatically: Key\[s\] = 0 // set it to 0, because it′s tℎe source vertex](images/39cf665201cb.webp)

![Formula, read automatically: H= V // at tℎe very beginning, tℎe ℎeap contains all vertices not in tℎe tree](images/a046f5aa9757.webp)

![Formula, read automatically: while H≠0 do: //wℎile tℎe ℎeap is not empty](images/8899e8e6a684.webp)

![Formula, read automatically: v∗= extractMin(H) // U is incident for a ligℎt edge for (V \\ H, H)](images/4df05f03657e.webp)

![Formula, read automatically: for each v adjacent to v∗: do //only tℎe adjacent nodes need to be updated and take tℎe edge witℎ ligℎtest weigℎt](images/039783db1eaa.webp)

![Formula, read automatically: // starting from source, eacℎ otℎer vertex will ℎave weigℎt+ ∞ and we take all vertices not inside ℎeap](images/7214e6b867a6.webp)

![Formula, read automatically: // update key and π for eacℎ vertex adjacent to v∗ but not in tℎe tree](images/524c393f7268.webp)

![Formula, read automatically: if v∈H and w(v∗, v) \< Key(v) then](images/8ac14f0c7da4.webp)

![Formula, read automatically: π(v) = v∗ // Key(v) = w(v∗, v) = including v inside](images/4954af2f8bdd.webp)

![Formula, read automatically: delete v from H](images/2f3374972a12.webp)

![Formula, read automatically: Key(v) = w(v∗, v) //updating tℎe ℎeap witℎ weigℎt connecting v to tℎe tree, so (u, v)](images/0feb11720e0d.webp)

![Formula, read automatically: insert v into H](images/18083dfe09fd.webp)

We consider, during algorithm execution implicitly, we have A= {(v, π(v)): v∈V∖{s} ∖{H}} (which means A keeps track of edges included and H becomes empty).

![Image on page 34, not described yet](images/9dca97146e23.webp)

*Complexity*:

![Formula, read automatically: - init → O(n)](images/581bd0d3328b.webp)

- wℎile → n iterations

![Formula, read automatically: - extractMin → O(log(n))](images/dac853db2de6.webp)

Total cost of only extractMin operations: O(nlog(n))

- for *loop*: executed O(m) times in total (every vertex is explored) → ∑deg(v) = 2m

![Formula, read automatically: v • v∈H→O(1)](images/110a07710e10.webp)

- This here is a simple check

![Formula, read automatically: • Key(v) = w(v∗, v) →delete+ insert: O(2 log(n)) = O(log(n))](images/ed9b46c10697.webp)

- Two operations

Total cost of for *loop*: O(mlog(n)) (iterating for all adjacent nodes, quantity equal to node degree) This way, the total complexity of the algorithm is O(nlog(n) + mlog(n)) = O(mlog(n)) (since G is connected, we recall) → near-linear time

*Note*: using Fibonacci heaps (more efficient, since they do amortized operations) ⇒O(m+ nlog(n))

##### 4.3.2  Exercises

Exercise (uniqueness of MSTs):

*Show that if the weights of the edges are all distinct then there exists exactly one MST.*

(*Hint: cut and paste argument – similar to the theorem correctness*)

Solution (with details of lesson but also other including Wikipedia and other sources)

![Image on page 35, not described yet](images/3b817e4711f5.webp)

Assume there are two MST different from each other, so the contrary and so A≠B⇒∃ an edge in one but not in the other; since weights are distinct, ∃! with min weight, call it e1, without loss of generality (not introducing any artificial assumption), e1 ∈A and the argument is a cut-and-paste one (this choice will be unique, considering edge weights are all distinct from each other):

- Add e1 to B⇒ this creates a cycle C; A is (M)ST ⇒ A has no cycles ⇒ C has an edge e2 ∉A, ≠

![Formula, read automatically: e1 ⇒w(e2) \> w(e1)](images/19db04b5ddd5.webp)

- Because e1 was chosen as the unique lowest-weight edge (only edge with minimum weight not in the other) among those belonging to exactly one of A and B
- Therefore the weight of e2 must be greater than the weight of e1
- Now, both e1 and e2 are in C
- Remove e2 from B ⇒ get a new spanning tree with weight \< w(B) (so, smaller weight): contradiction, because B is an MST!

Two conclusions can be done:

- More generally, if the edge weights are not all distinct then only the (multi-)set of weights in minimum spanning trees is certain to be unique; it is the same for all minimum spanning trees - *When the edge weights are not all distinct, it's possible for multiple different MSTs to exist*
- however, while the actual arrangement of edges in these MSTs may vary, the set of weights of the edges across all MSTs will remain the same

Other exercises

*1) Is the converse true? (e.g., are weights necessarily unique for every possible graph and this has* *to hold for every graph)*

Solution

No: think of G as a tree (literally only thing professor will write – lame, I know, I added more).

A connected graph with repeated edge weights and this can still have a unique minimum spanning tree. Considered the trivial example of G being a tree; in this case, there are no cycles, so any spanning tree will be minimal, hence unique, regardless of repeated edge weights.

In conclusion, we might say:

- Distinct weights guarantee a unique MST
- Repeated weights can have multiple MSTs
- But the set of weights used will always be the same across all of them

*2) Show that the second best MST, that is, the spanning tree of second-smallest total weight, is* *not necessarily unique (here we look for only one graph)*

Solution

There will be a unique MST, but for the second best, according to where the cut will be displaced, there will definitely be more than one, given the cut can be done on more than two edges at a time. In the following figure, there is only one MST of weight 7, but two second-best MSTs of weight 8.

![Image on page 36, not described yet](images/8c3af6aa7983.webp)

If you want a complete formal explanation, see the book solution to this exercise here (look for problem B in the link).

#### 4.4 KRUSKAL’S ALGORITHM

Another very simple, very famous and fast algorithm for MST is Kruskal, which dates back to 1956.

- It’s as fast as Prim, both in theory and in practice (if properly implemented)
- very quick and clean in its implementation
- It gives us the opportunity to study a new data structure

It picks the minimum weighted edge at first and the maximum weighted edge at last. It sorts edges by weight and then adds them continuously, preserving the “safe edge” property – take only the unexplored. It does so preventing the adding of cycles.

It implements the Generic−MST(G) algorithm, but:

- A is a forest (set of trees)
- Safe edge is a light edge connecting 2 distinct components

Here goes the *pseudocode*:

![Formula, read automatically: procedure Kruskal(G) \\\\ no source vertex needed](images/89a6b2970cbf.webp)

![Formula, read automatically: A= ∅](images/e03bccdc4b38.webp)

![Formula, read automatically: Sort safe edges of G by weigℎt // e. g. use MergeSort](images/11ce6117e7e2.webp)

![Formula, read automatically: for each edge e in non−decreasing order of weigℎt: do //so, order is ascending](images/454beedf3b73.webp)

![Formula, read automatically: if A∪{e} is acyclic then: // if I can add tℎis new edge witℎout creating a cycle](images/63d2315036dc.webp)

![Formula, read automatically: A= A∪{e} // go aℎead and add it](images/afd87086c697.webp)

![Formula, read automatically: return A](images/7d19ef743a03.webp)

Consider the following examples – vertices will be sorted by weight and the result is not a tree but a set of two trees, adding only ones that do not form a cycle:

![Image on page 37, not described yet](images/f1212c351a98.webp)

![Image on page 37, not described yet](images/a66419035ae9.webp)

Simple/small optimization of the algorithm: stop the *for loop* when A has n−1 edges. Note also that a source vertex is not needed here.

*Correctness*: follows from correctness of Generic−MST (here – basically, it’s always the same algorithm, only seen in a different way, considering it’s always “respecting” cuts in a safe way, as shown in next figure).

![Image on page 37, not described yet](images/2a808aa2d2f9.webp)

![Image on page 37, not described yet](images/fbbf32da40f0.webp)

*Complexity*:

![Formula, read automatically: - Sorting: O(mlog(n))](images/e94cb037d89e.webp)

- For loop: check whether e= (u, v) closes a cycle is equivalent to check whether A contains an u−v path → DFS/BFS in linear time on G= (V, A), which has n vertices and ≤n−1 edges - complexity: O(n)

Total: O(m∗n) → O(mlog(n)) + O(m∗n) = O(m∗n) \[because implemented with adjacency list\] Question: *Can we implement it faster?* Let’s delve into it in the next subsection.

##### 4.4.1  Efficient Kruskal

It can be implemented as fast as Prim’s, considering only frequent operations done inside the previous algorithms.

- Kruskal frequent operation = cycle check (equivalently, path check)
- It happens when an edge is added to A

No data structure seen up until now is able to do this. We use a new data structure supporting this operation fast; it’s called Union-Find (also called *disjoint set*), created in 1964.

This is a structure to merge *disjoint sets* (also non-overlapping in their elements) of objects and supports at least three operations:

- *Init* (or *Initialize*): given an array X of objects
- it creates a Union-Find data structure with each object x∈X in its own set - *Find*: given an object x, return the name of the set that contains x
- *Union*: given two objects x, y merge the sets that contain x and y into a single set
- done whenever the sets are distinct
- if x, y are already in the same set, this operation does nothing

These operations can be implemented with the following complexities:

- *Init*: O(n)

![Formula, read automatically: - Find: O(log(n)) - Union: O(log(n))](images/0ca130a57182.webp)

(*Note*: here, we assume n represents the number of objects in the data structure)

We want to implement Kruskal fast using the Union-Find structure:

- Idea: Union-Find (U-F) keeps track of the connected components of the current solution
- whenever I need to check if the merge unites with existing edges
- A∪{(v, w)} creates a cycle ⇔ v, w are already in the same connected components

![Formula, read automatically: procedure Kruskal(G)](images/ab078266008b.webp)

![Formula, read automatically: A= ∅](images/2e066f8962d7.webp)

![Formula, read automatically: U= init(V) // U−F data structure](images/9d2f6438d675.webp)

![Formula, read automatically: sort edges of E by weigℎt // e. g. using Merge Sort](images/d4eb7dcf1737.webp)

![Formula, read automatically: for each edge e= (v, w) in non−decreasing order of weigℎt: do](images/54a380851782.webp)

![Formula, read automatically: if Find(v) ≠Find(w) then: // if values are different, tℎey can be added witℎin union](images/6f1db28452ab.webp)

![Formula, read automatically: // no v−w patℎ in A, so OK to add e](images/0d1d44c01cae.webp)

![Formula, read automatically: A= A∪{(v, w)}](images/15aeacdbca84.webp)

![Formula, read automatically: // update due to component union](images/a8e280fc32a7.webp)

![Formula, read automatically: Union(v, w)](images/29c70cef1ca8.webp)

![Formula, read automatically: return A](images/4039a5916584.webp)

*Complexity:*

- Init: O(n)
- actually, before the loop it’s O(n) + O(mlog(n))

![Formula, read automatically: - Sorting: O(mlog(n)) - 2m Find: O(mlog(n))](images/bf7108ccb6c5.webp)

- n−1 Union: O(nlog(n)) → only when I go inside an “if” and when the edge is added - A updating: O(n)
- basically, the remaining part

![Formula, read automatically: In total: O(mlog(n))](images/9be5e6fef480.webp)

##### 4.4.2  Union-find Implementation

(Further readings for this part: here, here and here)

We’ll use an array, which can be visualized as a set of directed trees. Each element of the array has a field parent(x) that contains the index of the array of some object y.

Consider the following example:

![Image on page 39, not described yet](images/d42d7cce9bcf.webp)

You can see the previous as:

- Vertices: (indexes of) objects
- called by index inside of the array

![Formula, read automatically: - Edge (x, y) ⇔ parent(x) = y](images/23bbea2a70a8.webp)

- basically, direct edge

A set of object corresponds with a set of trees directed to the “parent graph”:

![Image on page 39, not described yet](images/cb154dc7ef0a.webp)

As convention: name of the set = root of that tree. We are giving the names of the roots, hence why we call them set "4" and set "6", visualized with direct trees. Consider the following operations:

- Init

![Image on page 40, not described yet](images/60fcc53c998c.webp)

Allows to initialize nodes as the parents of themselves (hence, the self-loops you see above), so more precisely for eacℎ i= 1,2, … , n, initialize parent(i) to i

- Find

It follows parent by parent until the root is reached parent→parent→⋯→root. So basically, it returns the connected component of the vertex to search.

Consider the following procedure – finds the name of a set containing the node to find and returns it. Basically, goes up father by father reaching a root identifiable as a self-loop.

![Formula, read automatically: Find(x):](images/a7758e2e42e6.webp)

1) Starting from x’s position in the array a. traverse parent edges until reaching a position j

![Formula, read automatically: b. s.t. parent(j) = j 2) return j](images/521529d3eee1.webp)

From figure, an example: Find(3) ⇒ 3 →1 →4 return 4

*Definition*: The depth of an object x is the number of edges traversed by Find(x)

From figure, an example:

![Formula, read automatically: deptℎ(4) = deptℎ(6) = 0, deptℎ(1) = deptℎ(5) = 1, deptℎ(2) = deptℎ(3) = 2](images/cdf9a673833f.webp)

The *complexity* *of* Find(x) is proportional to the largest depth of x, depending on the Union implementation.

- In general, the worst case complexity is O(n), depending on how the trees are merged
- In any case, it strictly depends from the largest depth of an object/the biggest height of the parent graph
- In any case, the maximum height of a tree is (n−1)

As shown in figure, this strictly depends on the specific case; some are better, some are worse:

![Image on page 40, not described yet](images/a4a2bf5da4a6.webp)

- Union

Union(x, y) → given two objects x, y

- The two trees of the parent graph containing x and y must be merged in a single tree - The simplest way is to point one of the 2 roots to one *another node* of the other tree

![Image on page 41, not described yet](images/5c7b75b6f789.webp)

![Image on page 41, not described yet](images/5ee2ae6ba4b0.webp)

We need to decide:

1) Which of the 2 roots remains a root

2) To which node should a root point (equivalently, where the new edge is directed)

Up next, we try to answer to (2).

In the right figure (for Point 1) the root (4) is pointed, because we want to

![Image on page 41, not described yet](images/87fe2ccca48a.webp)

keep the depth as low as possible. That’s the simplest thing that we can do.

Every level below the root would make the depth bigger by 1 (because there’s a new parent edge) and the depth of z.

(For Point 2) We would need to have (6) pointing (4), because otherwise depth would increase – minimum possible increasing depth – so do not take 1 or 3 but the root. So, the root has to point to the other root, so to increase depth only by 1.

![Image on page 41, not described yet](images/4ec19f1fc8b1.webp)

A better example of Union to clearly see what’s going on:

![Image on page 42, not described yet](images/2b1bf61ffefc.webp)

We would need to have the smallest amount of nodes pointing to the biggest one – in other words, to have the least increasing depth, there are two alternatives, concerning Point 1:

- One possible idea for is *to minimize the number*

![Image on page 42, not described yet](images/1f1e9d723d2c.webp)

*of objects* whose depth will increase

- This way, objects depth increases as much as the depth of the tree in which it’s been chosen to set the tree
- This is called “union-by-size*”*. This is the chosen option indeed.
- Alternatively: the root of the least tall tree points to the one of the tallest tree
- This is called “union-by-rank*”*

To make you actually understand:

- *Union by Size* means that during the union operation, the root of the smaller tree (the one with fewer elements) is made a child of the root of the larger tree (the one with more elements) - *Union by Rank* means that during the union operation, the root of the tree with a lower rank is made a child of the root of the tree with a higher rank
- The rank is a rough estimate of the tree's height.

The rank of a node generally refers to the distance (the number of nodes including the leaf node) between the furthest leaf node and the current node. Basically rank includes all the nodes beneath the current node – so, it keeps track of the height or the depth.

For the procedure Union(x, y):

1) Invoke Find(x) and Find(y) to obtain the names i and j of the sets that contain x and y a. Basically, just to understand in which tree they are

![Image on page 42, not described yet](images/f2450f8401ff.webp)

b. If i= j then return (aka – there is nothing to do)

![Formula, read automatically: 2) if size(i) ≥size(j) then](images/6590e71acae8.webp)

![Formula, read automatically: parent(j) = i](images/d448a0794c2a.webp)

![Formula, read automatically: size(i) = size(i) + size(j) // update tℎe size of all objects present inside tℎe tree rooted in j](images/bb2cf13e0182.webp)

![Formula, read automatically: else](images/3ea61895bcee.webp)

![Formula, read automatically: parent(i) = j](images/8edf3f647921.webp)

![Formula, read automatically: size(j) = size(i) + size(j) // update tℎe size of all objects present inside tℎe tree rooted in i](images/094c198234a0.webp)

Here, consider size is a field to be added to the data structure apart from parent(x) counting the elements in the tree with root x.

![Image on page 43, not described yet](images/4aaee18f8cd7.webp)

##### 4.4.3  Exercises

Exercise

*Argue that the complexity of* Find(x) *(and of* Union(x, y)*) is* O(log(n))*.*

Solution

Initially, deptℎ(x) = 0 ∀x. deptℎ(x) can only increase because of a Union in which the root of the tree of x points to another root (depth increases by 1 by construction). This happens only when the tree of x gets merged to a tree of size not smaller (at least as big) ⇒ when the depth of x increases, the size of the tree of x at least doubles.

For union by size, infact, when two trees are united, the tree with fewer nodes is attached to the root of the tree with more nodes.

- How many times can this happen?
- Given the size of the tree is ≤n
- ≤log2 n times (at most)
- Therefore the depth of x cannot increase more than log2 n times
- Depth increases by ≤1

![Formula, read automatically: ▪ ⇒deptℎ(new tree) O(log(n))](images/e953cfa66ae3.webp)

So, we have two different algorithms with complexity O(mlog(n)). To reach complexity O(m) is still an open problem (there are slightly faster algorithms, but not not others optimal able to reach O(m)). Given the complexity of Find(x) is proportional to deptℎ(x), this is O(log(n)).

Exercise (made in Italian years)

The *maximum spanning tree* of a graph is a spanning tree of maximum cost, of which the sum e∈T is maximum. Give an algorithm for which this problem which uses as procedure an

![Formula, read automatically: ∑ w(e)](images/31f6feba8cd0.webp)

algorithm to solve minimum spanning tree problem.

*Algorithm:*

- Multiply by −1 the weights of all edges
- Apply Kruskal the algorithm

Super-fast algorithms for MST:

- Prim/Kruskal → O(mlog(n))
- Fredman-Tarjan (Prim + Fibonacci heaps – 1984) → O(m+ nlog(n))
- Fredman-Tarjan (1984) → O(mlog∗n) (log∗265536 = 5) → N. of atoms in the universe - Gabow et al. (1986) → O(mlog(log∗(n)))

![Formula, read automatically: - Chazelle (2000) → O(m am,n) (a(265536, 265536 ≤4)](images/f3a471dad07e.webp)

##### 4.4.4  Examples of union by size (and others)

Given it was asked in an older exam, here we have an example of union by size (here you can find all):

![Image on page 44, not described yet](images/5d4d185f7614.webp)

![Image on page 44, not described yet](images/e889334342de.webp)

![Image on page 44, not described yet](images/95094be26cb6.webp)

![Image on page 44, not described yet](images/12cd327765b1.webp)

![Image on page 44, not described yet](images/e951a063b286.webp)

![Image on page 44, not described yet](images/41d9b1eea443.webp)

![Image on page 44, not described yet](images/77e1c802411b.webp)

### 5 SHORTEST PATH

#### 5.1 DEFINITION AND TERMINOLOGY

We give some definitions:

- Given a weighted and directed graph, the length of a path p= v1, v2, … vk is defined as len(P) = ∑ w(vi, vi+1) (basically, it’s a sum of all the weights for this path)

![Formula, read automatically: k−1 i=1](images/2bce0d117e04.webp)

- A shortest path from a vertex u to a vertex v is a path with min. length among all u−v paths - The distance between 2 vertices s and t, denoted as dist(s, t) is the length of a shortest path from s to t; if there is no path at all from s to t then dist(s, t) = +∞

#### 5.2 PROBLEM AND APPLICATION

Given a directed, weighted graph and a source vertex s∈V and a destination t∈V, compute the shortest path from s to v. Consider the following example of a generic graph:

![Image on page 45, not described yet](images/479dc3d65d82.webp)

![Image on page 45, not described yet](images/bba5d1814091.webp)

*Observation*: in directed graphs, in general dist(u, v) ≠dist(v, u)

*Applications:*

- Road networks (Google Maps)
- Routing in networks (e.g., Internet)
- Robots navigation

Instead of solving the problem just presented, we will solve it using a different one.

#### 5.3 SINGLE-SOURCE SHORTEST PATHS (SSSP)

*Definition*:

- *Input*: A directed, weighted graph G= (V, E) with source vertex s∈V with length le≥0 with edge weights w: E→ℝ and a source vertex s∈V
- *Output*: dist(s, v), ∀v∈V → total length of the shortest path from s and v
- Shortest path to all destinations generally

*Comments*:

- No algorithms are known for the previous problem that run asymptotically faster than the best SSSP algorithm in the worst case scenario
- We’ll work with directed graphs
- Because it’s more general in nature
- So if we work with these, also we can with undirected
- With few “cosmetic” modifications
- But all the algorithms that we’ll see can be adapted easily for undirected graphs - The assumption le≥0 ∀e∈E is meaningful. It’s true in a lot of applications (distances between roads), but not in all!

##### 5.3.1  Non-negative edge weights

We’ll first solve a special case: non-negative edge weights w: E→ℝ≥0. We’ve already solved a special case of this one, which was when all weights are equal (specifically, when all the weights are w= 1) → already solved it in linear time using BFS.

Consider the following idea: an edge of weight different from 1 (can be w= n), but we force it to be using a *replace* with all edges with weight 1 (replaced with n edges with weight w= 1).

![Image on page 46, not described yet](images/e265141b7c41.webp)

This one uses BFS (with *reduction* – aka “use a problem to solve another one”) – the reduction step is important because BFS allows to compute shortest paths intended as number of edges of the path, counting each one as single-weighted (we take a “longer” edge and treat it as “n” edges with 1 as value).

- *First issue*: integer weights, so it’s a still special case (not general)
- *Second (bigger) issue*: the size of the graph can be much bigger than the size of the starting graph; the length of the graph can be ≫n, m)
- ⇒ BFS takes linear time in the “bigger” graph
- and this is not necessarily linear time in the size of the original graph
- this can definitely grow exponentially

##### 5.3.1.1 Intuition of a new algorithm

We consider a source vertex s and the problem of finding a shortest path towards all of them.

- This continues recursively, between nodes, arcs and other arcs, continuing each time - Apart from the shortest path we see, can there be another shortest path?
- We can’t because there aren’t negative edges
- Any other way, we pay more

![Image on page 46, not described yet](images/de7673dffe57.webp)

The edge (s, v) must be the shortest path from s to v since the first segment of any other path is already larger, and the weights are non-negative; a similar reasoning works in the next steps.

##### 5.3.2  Dijkstra’s algorithm

Probably one of the most famous algorithms in Computer Science, born in 1956. This is a greedy algorithm, very similar to Prim.

- *Input*: directed G as adjacency list, le≥0, ∀e∈E, s∈V, w: E→ℝ≥0

![Formula, read automatically: - Output: dist(s, v) = len(v), ∀v∈V](images/8b8da86161af.webp)

- With len(v) coming as shorthand form of the previous one

![Formula, read automatically: procedure Dijkstra(G, s)](images/f56bf4625a85.webp)

![Formula, read automatically: X= {s} // set of vertices wℎicℎ ℎave been processed so far−we already know tℎe sℎortest patℎ to tℎem](images/fa10fdf8fc4e.webp)

![Formula, read automatically: len(s) = 0 //sℎortest known distance from source vertex](images/03caa0c55f67.webp)

![Formula, read automatically: len(v) = ∞ // initial estimated distance](images/a0b53b792e81.webp)

![Formula, read automatically: while tℎere is an edge (v, w) witℎ v∈X and w∉X: do](images/3469b8eda620.webp)

![Formula, read automatically: (v∗, w∗) = sucℎ an edge minimizing len(v) + w(v, w)](images/f281a6543a81.webp)

![Formula, read automatically: add w∗ to X // add destination vertex to tℎe previous set](images/32c78599949e.webp)

![Formula, read automatically: len(w∗) = len(v∗) + w(v∗, w∗) //updates tℎe sℎortest known distance](images/556329dac5b0.webp)

![Formula, read automatically: // tℎe lengtℎ found to be tℎe minimum is tℎe definitive sℎortest patℎ lengtℎ for tℎat new vertex](images/5c675a71e456.webp)

Consider the following figure – here, we iterate and each time we process a new node w∗:

![Image on page 47, not described yet](images/3b6a86775e34.webp)

![Image on page 47, not described yet](images/fc0b13e51de0.webp)

![Image on page 47, not described yet](images/28b8fdc65407.webp)

We do a very quick example – a set of vertices grows starting from a source vertex. We find an edge minimizes the length of the shortest path. Each time, a light path is taken incrementally.

![Image on page 48, not described yet](images/c58c17bbe96b.webp)

*Praise of Dijkstra’s algorithm*: in each iteration, it irrevocably and myopically estimates the shortest path distance to an additional vertex despite having so far looked at only a fraction of the graph!

![Image on page 48, not described yet](images/64aadde34efb.webp)

*Observation*: Dijkstra’s algorithm does not work on graphs with negative weights

![Image on page 48, not described yet](images/5ccf0736b006.webp)

![Image on page 48, not described yet](images/97291e3dc710.webp)

![Image on page 48, not described yet](images/57cee3a4ebab.webp)

This means simply the following: here, all weights are positive, and the shortest path is actually the bottom one, no matter what value we will put inside the question mark.

![Image on page 49, not described yet](images/c6396e31f471.webp)

Here, instead, the optimal path is the upper one, but here, it won’t even be considered, and we also know Dijkstra does not revise its decisions.

![Image on page 49, not described yet](images/fbadce4266fc.webp)

![Image on page 49, not described yet](images/136bdc4b9957.webp)

Another example:

![Image on page 50, not described yet](images/5e0011990f80.webp)

Consider for the exam some examples are present in the relative chapter.

##### 5.3.2.1 Correctness and complexity

*Complexity of Dijkstra’s algorithm*: O(m∗n)

*Correctness of Dijkstra’s algorithm*:

- Invariant: ∀x∈X, len(x) is dist(s, x) the length of minimal path from s to x

The proof goes on by induction on \|X\|:

- Base case: \|x\| = 1
- Trivial, only the source vertex (path to 0)
- Inductive hypothesis:
- Invariant is true ∀\|x\| = k≥1
- Let v the next vertex added to X and (u, v) the arc
- The shortest path s to u + (u, v) is a path s to v of length

![Formula, read automatically: π(v) = min(u,v):u∈X,v∉X len(u) + w(u, v)](images/f04579f1801c.webp)

- Consider any path from p from s to v we’ll show that P is not shorter than π(v):

(basically, any vertex crossing X)

![Image on page 51, not described yet](images/e70f76bdedd5.webp)

Let (x, y) be the first arc in P that traverses X and let P′ be the sub-path from s to x.

Since edges are non-negative, the length P is non-negative and at least the length of P′ plus the weight of that edge:

![Formula, read automatically: len(P) ≥len(P′) + w(x, y)](images/19d62579f712.webp)

![Image on page 51, not described yet](images/0b19fd2e96ea.webp)

![Formula, read automatically: ≥len(x) + w(x, y) ≥](images/3bca34501d87.webp)

![Image on page 51, not described yet](images/117ef3f15ae8.webp)

![Formula, read automatically: ≥π(y)](images/cfde95da13b4.webp)

![Image on page 51, not described yet](images/fa63f4430723.webp)

![Formula, read automatically: ≥π(v)](images/613d24a255b7.webp)

![Image on page 51, not described yet](images/ef3dd3a9e6b8.webp)

(Basically, any possible path can be selected, but only the shortest ones are selected, and this is correct since the choice is safe already. Any possible path is not shorter than Dijkstra’s selection, given it’s already the shortest possible. It only holds for non-negative edges, remember).

##### 5.3.2.2 Exercises

Exercise

*Write an implementation of Dijkstra’s algorithm with heaps.*

Solution procedure Dijkstra(G, s) (almost identical to Prim’s implementation with heaps)

![Formula, read automatically: X= {s}](images/1e38eeee57a0.webp)

![Formula, read automatically: H= ∅ // initialize ℎeap](images/bf1123103a4d.webp)

![Formula, read automatically: key(s) = 0 // initialize key of source vertex](images/34e9c463c077.webp)

![Formula, read automatically: for each v≠s: do // iterate for all vertices](images/1f5edf67eb93.webp)

![Formula, read automatically: key(v) = ∞](images/c1dfe84ee5dc.webp)

![Formula, read automatically: for each v∈V: do // insert inside min ℎeap](images/4eb7fe1f32d9.webp)

![Formula, read automatically: insert v into H](images/d6462579d30f.webp)

![Formula, read automatically: while H is non−empty: do // cℎeck inside all of tℎe ℎeap](images/75ef01099e77.webp)

![Formula, read automatically: w∗= extractMin(H)](images/6e61eb47847c.webp)

![Formula, read automatically: add w∗ to X](images/c7fc525c3111.webp)

![Formula, read automatically: len(w∗) = key(w∗)](images/0614668b253a.webp)

![Formula, read automatically: // Update tℎe ℎeap](images/310e81dde523.webp)

![Formula, read automatically: for each edge (w∗, y) s. t. y∉X: do](images/958d1a07fb25.webp)

![Formula, read automatically: delete y from H](images/5404edb7bee1.webp)

![Formula, read automatically: key(y) = min {key(y), len(w∗) + w(v∗, w∗)}](images/a26f825ab003.webp)

![Formula, read automatically: insert y into H](images/0452b5a5c75a.webp)

(This algorithm gives only the length of the path, but it’s not difficult to also insert the actual path inside of this one)

*Complexity:*

- considering the graph as adjacency list, n vertices and m edges
- log(n) iterations because of heap usage

Total number of operations: O((n+ m) log(n)) (there are O(m+ n) operations on heaps and each one has complexity O(log(n)))

Another exercise, done in previous years:

Exercise: when ∃! shortest path from s to t:

a) All lengths are integer and distinct b) All lengths are distinct powers of 2 c) (a) + there is no directed cycle

Answer: (b) → 2 sums of distinct powers of 2 cannot be the same number

#### 5.4 GENERAL SSSP PROBLEM

(Further readings: here and here)

Let’s look back at the general case, not the special one anymore. In this one, graphs can have edges with negative weights. Who cares about negative weights?

1) In road networks, traversing one edge comes with a reward/bonus → weights represent more general costs than just distance

2) Compute a profitable sequence of financial transactions

With negative weights we must be careful about what we even mean by “shortest paths”. We ask ourselves what’s the shortest path between s and v. It’s also seen we have a negative cycle, keeping going inside of the graph indefinitely.

![Image on page 53, not described yet](images/1d780c107abb.webp)

We conclude there is no shortest s−v path ⇒ dist(s, v) is undefined (∞, −∞). So, how about forbidding negative cycles (that is, compute shortest cycle-free/simple paths). Now the problem is well-defined, but it’s NP-Hard (problem for which we don’t have any polynomial time algorithm, unless P= NP).

##### 5.4.1  Single-Source Shortest Paths (revised version)

- *Input*: Directed weighted graph G= (V, E) and a source vertex s∈V
- *Output*: One of the following:

![Formula, read automatically: • dist(s, v) ∀ vertex v∈V](images/2d8ef7c2efac.webp)

- A declaration that G contains a negative cycle

![Image on page 53, not described yet](images/6e1b2b949c7c.webp)

*Observation*: can a shortest path contain a cycle? Not negative-weight cycles, but not positive-weight either. This is very simple to see, considering we enter a loop in which cost is always bigger.

What about 0-weight cycles? We can remove all of them, therefore wlog we can assume to compute cycle-free shortest paths, which have (at most) ≤n−1 edges.

What needs to be changed in Dijkstra’s algorithm in order to make it able to deal with negative-weights edges?

- Consider an example below: we take the shortest path each time between vertices
- It continuously updates its set adding a new vertex
- Every time a new vertex gets added, it never comes back to its decision

![Image on page 54, not described yet](images/f5197de9e4bc.webp)

Note that this is important, because in each relaxation step, the algorithm assumes the "cost" to the "closed" nodes is indeed minimal, and thus the node that will next be selected is also minimal.

The idea of it is: If we have a vertex in open such that its cost is minimal - by adding any positive number to any vertex - the minimality will never change.

*Without the constraint* on positive numbers, *the above assumption is not true*.

Since we do "know" each vertex which was "closed" is minimal - we can safely do the relaxation step - without "looking back". If we do need to "look back" - Bellman-Ford offers a recursive-like (DP) solution of doing so.

*Problem*:

- It never revisits/updates its decisions, but it should for all vertices!
- Once a vertex is marked as “closed”, we will never develop this node again
- If we have a vertex in open such that its cost is minimal - by adding any positive number to any vertex - the minimality will never change
- Without the constraint on positive numbers - the above assumption is not true
- It assumes them to be positive to make the algorithm run faster and does this to avoid considering paths which can’t be shorter
- len(v) should be an *estimated distance*, which needs to be updated for every vertex
- how many times? ≤n−1 edges ⇒ n−1 times should be enough
- maximum number of edges in a simple path between any two vertices

##### 5.4.2  Bellman-Ford Algorithm

- *Input*: A directed graph G with edge weights w: E→ℝ and a source vertex s∈V - *Output*: Either dist(s, v), ∀v∈V or a declaration that G contains a negative cycle

The algorithm is used when the graph might possess negative weights and can even detect negative cycles. If the graph contains one, there is no cheapest path, instead one can make it cheaper by one more walk around said negative cycle (in n−1 iterations it reaches a fix-point, if it doesn’t it means a negative cycle exists). Still, it’s slower compared to Dijkstra.

![Formula, read automatically: procedure Bellman−Ford (G, s)](images/bb73c1eb9407.webp)

![Image on page 55, not described yet](images/b7f3e15db695.webp)

![Formula, read automatically: len(s) = 0](images/2443bff5f62b.webp)

![Formula, read automatically: len(v) = ∞ ∀v≠s](images/c12d93651897.webp)

![Formula, read automatically: for n−1 iterations do](images/62843fb15749.webp)

![Formula, read automatically: for each edge (u, v) ∈E: do](images/901780b13900.webp)

![Formula, read automatically: // update tℎe estimated distance (aka “relax” edge (u, v))](images/33de900110b2.webp)

![Formula, read automatically: len(v) = min{len(v), len(u) + w(u, v)}](images/8d68e919a740.webp)

![Formula, read automatically: for each edge (u, v) ∈E: do](images/1d9f455b5ab3.webp)

![Formula, read automatically: if len(v) \> len(u) + w(u, v) then](images/61f1fd624097.webp)

![Formula, read automatically: //some distance cℎanged in tℎe n−tℎ iteration](images/5d8461899306.webp)

![Formula, read automatically: return “G contains a negative cycle”](images/5a532332bf78.webp)

So basically, it either returns SSSP(G, s) or a declaration G has a negative cycle. It overestimates the length of the path, then slowly goes by relaxation.

*Complexity*: O(m∗n) → a loop working (n−1) times over m vertices

The following is an example of the algorithm working as code, iteratively reaching multiple vertices and estimating the current distance the best way.

Remember, for each iteration, one needs to use the values of the previous column in order to make the algorithm work properly. Column “last” changes only if the “7” column does:

![Image on page 55, not described yet](images/7f1c6cbe9ef0.webp)

![Image on page 55, not described yet](images/01785f5d590f.webp)

Consider for the exam some examples are present in the relative chapter.

*Comments*:

- It’s more “distributed” then Dijkstra ⇒ has played a prominent role in the evaluation of the Internet routing protocols
- It has been the fastest algorithm until 2022, when a near-linear algorithm was published

*Correctness*:

Let len(i, v) denote the length of a shortest path from s to v that contains ≤i (to read as “at most”) edges. Since the shortest path from s to v contains ≤n−1 edges, it’s sufficient to prove that after i iterations, len(v) ≤len(i, v) (so, length of the “real” shortest path is ≤ the one using at most i edges).

We will prove it by induction on i:

- Base case: i= 0

![Formula, read automatically: len(s) = 0 ≤len(0, s) = 0](images/a03068063708.webp)

![Formula, read automatically: len(v≠s) = +∞= len(0, v≠s)](images/33ce838fea72.webp)

![Formula, read automatically: //cannot reacℎ v using 0 edges, so tℎis is equal to tℎe patℎ not using s](images/0c73fecc760f.webp)

- Inductive hypothesis:

![Formula, read automatically: len(v) ≤len(k, v) ∀1 ≤k\< i](images/d792ffd3ae26.webp)

Assume this is true for every k and this needs to be proven in the case of at most i edges.

Take i≥1 and a shortest path from s to v with ≤i edges. Let (u, v) be the last edge of this path. Then:

![Formula, read automatically: len(i, v) = w(u, v) + len(i−1, u)](images/9a9bfcd29499.webp)

![Image on page 56, not described yet](images/cf3dfcc61159.webp)

Assume taking i edges and taking a shortest path from s to v. We consider (u, v) to be the last edge of this path of the path and the i−1 edge which is the middle edge one in the picture.

We reason by contradiction, arguing there should be a shorter shortest path apart from the one we are considering.

By the inductive hypothesis, len(u) ≤len(i−1, u). In the i−tℎ iteration we update:

![Formula, read automatically: len(v) = min{len(v), len(u) + w(u, v)}](images/6fdd1c3016a8.webp)

![Image on page 56, not described yet](images/73615f383f27.webp)

In another form, what happens above is the following:

![Formula, read automatically: len(u) + w(u, v) ≤len(i−1, u) + w(u, v) = len(i, v)](images/cf9892524aa6.webp)

Therefore, we have len(v) ≤len(i, v) as desired.

#### 5.5 ALL-PAIRS SHORTEST PATHS (APSP)

*Description*:

- *Input*: A directed, weighted graph G= (V, E)
- *Output*: One of the following:
- dist(u, v) ∀ ordered vertex pair
- A declaration that G contains a negative cycle
- This can be problematic in finding a shortest path
- Now we would have to output n2 shortest paths

A legitimate application of all-pairs shortest paths is to determine the diameter of a network: the longest of all shortest paths.

*Obvious solution:*

- Invoke Bellman-Ford (B-F) once for every vertex
- It works, but has very high complexity (so, very inefficient): O(m∗n2)

Can we do better? Yes, using *dynamic programming*.

*Outline:*

- The B-F algorithm has a dynamic programming formulation
- It’s not difficult to see one can adapt that formulation to APSP, obtaining an O(m∗n2) algorithm (this will not be seen); an improved formulation can be made to run in O(n3 log(n))
- A different dynamic programming strategy gives an O(n3) algorithm (without full proofs)

##### 5.5.1  Bellman-Ford via dynamic programming

What are the subproblems here?

We are gonna see this with an example, considering a shortest s−v path and a subpath P′, considered as the prefix of the s−v shortest path

![Image on page 57, not described yet](images/ac80aeb21e16.webp)

![Image on page 57, not described yet](images/9aaefe5d1c06.webp)

*Observation*: P′ is a shortest path (to a ≠ (different) destination, specifically to w) with fewer edges than P. Then P′ can be interpreted as a solution to a smaller subproblem.

- *Idea*: introduce a parameter i that restricts the maximum number of edges allowed in a path, with smaller subproblems having smaller edge budgets (measure of subproblem size)

Subproblems: compute len(i, v), the length of a shortest path from s to v that contains at most i edges (if no such path exists, define len(i, v) as +∞) → O(n2) subproblems.

*Observation*: every subproblem works with the full input; the idea is to control the allowable size of the output (i.e. solution to a subproblem) – compute a smaller solution on the whole input.

Bellman-Ford recurrence

We will write a recurrence on the costs:

![Image on page 58, not described yet](images/8f605c85f2e4.webp)

(It’s easy to transform a dynamic programming evaluation of this recurrence into our original formulation of B-F). This formulation can be adopted to APSP → O(n3 log(n))

##### 5.5.2  Floyd-Warshall algorithm

- *Idea*: go one step further; instead of restricting the number of edges allowed in a solution, restrict the identities of the vertices that are allowed in a solution (in other words, now paths can pass through only certain vertices)
- Basically, it compares many possible paths through the graph between each pair of vertices using intermediate vertices

Let’s define the subproblems:

- Call the vertices 1,2, … , n
- Compute dist(u, v, k) = length of a shortest path from u to v that uses only vertices from

```
{1,2, … , k} as internal (i.e., not u or v) – passes only through them – vertices and that does not
```

contain a directed cycle (if no such path exists, define dist(u, v, k) = +∞)

Consider parameter k defines the sub-problem size. In total, there are O(n3) sub-problems, considering we have n choices for u, but also n choices for u and n choices for k.

*Algorithm*: expand the set of allowed internal vertices, one vertex at a time, until this set is V.

*Payoff of defining subproblems in this way*: there are only 2 candidates for the optimal solution to a subproblem, depending on whether it uses vertex k or not:

![Image on page 58, not described yet](images/091f6b838c79.webp)

![Image on page 58, not described yet](images/49134d8d1c88.webp)

![Formula, read automatically: So, we consider min{dist(u, v, k−1), dist(u, k, k−1) + dist(k, v, k−1)}](images/3f8e8ad85262.webp)

*Complexity*:

- O(1) work per subproblem
- Total complexity: O(n3)

Note that there are only two candidates for the optimal solution to a sub-problem, depending on whether it uses vertex k or not (if path becomes better this way).

- If the sum of the distance between u and the new node in question k added to the distance between k and v is less than the distance directly between u and v
- Then the latter is replaced with the previous sum
- (To go from node u to node v I should go through node k)
- To catch negative cycles with this one, it’s enough to check dist(v, v) ≥0, ∀v∈V

Here goes the algorithm:

![Formula, read automatically: procedure Floyd−Warsℎall(G)](images/db1c58bce69c.webp)

![Formula, read automatically: label tℎe vertices V= {1,2, … , n} arbitrarily](images/c53233c2344b.webp)

![Formula, read automatically: // subproblems (k indexed from 0)](images/72685d7d3652.webp)

![Formula, read automatically: A= n∗n∗(n+ 1) array // ℎere we will store tℎe solutions](images/f98677d6f6fa.webp)

![Formula, read automatically: // base cases (k= 0) – initialize accordingly vertices](images/8a1153e0029d.webp)

![Formula, read automatically: for u= 1 to n: do](images/fe0b0b36ff7a.webp)

![Formula, read automatically: for v= 1 to n: do](images/87775b889a0e.webp)

![Formula, read automatically: if u= v then A\[u, v, 0\] = 0](images/9c280a517c2d.webp)

![Formula, read automatically: else if (u, v) ∈E then A\[u, v, 0\] = w(u, v)](images/6baf8952e982.webp)

![Formula, read automatically: else A\[u, v, 0\] = +∞](images/08dbb17b4f8f.webp)

![Formula, read automatically: // solve all subproblems (triple loop because of dynamic programming)](images/7747a7335841.webp)

![Formula, read automatically: for k= 1 to n: do](images/a7d55eeea2c0.webp)

![Formula, read automatically: for u= 1 to n: do](images/b0e08b35fa1e.webp)

![Formula, read automatically: for v= 1 to n: do](images/a7875ed6f003.webp)

![Formula, read automatically: A\[u, v, k\] = min {A\[u, v, k−1\], A\[u, k, k−1\] + A\[k, v, k−1\]}](images/425678e863bd.webp)

![Formula, read automatically: for u= 1 to n: do // if diagonal is different from 0, tℎere are no negative loops](images/c360db1af189.webp)

![Formula, read automatically: if A\[u, u, n\] \< 0 then return "G contains a negative cycle"](images/98f582f52d56.webp)

Is there a truly-subcubic algorithm for APSP? O(n3−ε) for some constant ε\> 0. This one is still an open problem in Computer Science to solve.

Consider this execution example (added by me, not seen in class):

![Image on page 60, not described yet](images/7a287e4d134a.webp)

![Image on page 60, not described yet](images/895f98ca4844.webp)

![Image on page 60, not described yet](images/d308693694f5.webp)

![Image on page 60, not described yet](images/f1ee43e776f0.webp)

![Image on page 60, not described yet](images/1a5410f65b56.webp)

![Image on page 60, not described yet](images/fd6f62da1930.webp)

To be precise (taken from Wikipedia this one, but clear enough):

![Image on page 60, not described yet](images/e45b818cdd3b.webp)

See the algorithm at work here.

Demonstration of Floyd-Warshall algorithm for all-pairs shortest path on a directed graph with 4 vertices.

- At k= 0, prior to the first iteration of the outer loop, the only known paths correspond to single edges in the original graph. Values based on edges, zero-encoding the diagonal so to know exactly how many edges there are-.
- At k= 1, paths that go through the vertex 1 are found: in particular, the path 2 →1 →3 is found, replacing the path 2 →3 which has less edges but is longer. Starts with the loop
- At k= 2, paths going through the vertices {1,2} are found. The red and blue boxes show how the path 4 →2 →1 →3 is assembled from the known paths 4 →2 and 2 →1 →3 encountered in previous iterations. The path 4 →2 →3 is not considered, because it is already known that 2 →1 →3 is the shortest path from 2 to 3
- At k= 3, paths going through the vertices {1,2,3} are found
- Finally, at k= 4, all shortest paths are found

Another two examples:

![Image on page 61, not described yet](images/3f1df4306f64.webp)

![Image on page 61, not described yet](images/1f8cb6a6c3bc.webp)

![Image on page 61, not described yet](images/5932708b2d5a.webp)

![Image on page 61, not described yet](images/8332e062c842.webp)

![Image on page 61, not described yet](images/da79b75e15b5.webp)

![Image on page 62, not described yet](images/aeeda13ea02d.webp)

![Image on page 62, not described yet](images/7d74c48135d1.webp)

![Image on page 62, not described yet](images/ee17d6c1eef5.webp)

### 6 MAXIMUM FLOWS

(This is the last part of the course about graphs and in this period, the professor will upload a past exam and other exercises. Further readings: survey, paper, article)

This problem originated in the 50’s to study rail networks. We give a couple of definitions:

- Flow network is a directed graph G= (V, E) where each edge has a capacity c(e) ∈ℝ+, along with a designated source s∈V and sink t∈V:
- For convenience, write c(e) = 0 if e∉E, no edges enter s and no edges leave t - Flow is a function f: E→ℝ+ satisfying the following constraints:
- C*apacity*: ∀e∈E, f(e) ≤c(e) – value of the flow at most capacity of that edge
- *Conservation*: ∀u∈V∖{s, t} we have

![Formula, read automatically: ∑ f(v, u) = ∑ f(u, v) v∈V s.t.(u,v)∈E u∈V s.t.(v,u)∈E](images/d6a89a5ffc02.webp)

- *Conservation of flows*: the amount of flow going in nodes must be equal to the flow going out from those
- Initially, such flow is 0, which is “how much we can pass on the edge” - Value of a flow is:

![Formula, read automatically: \|f\| = ∑ f(s, v) v∈V s.t.(s,v)∈E](images/c6ff150099d9.webp)

- Basically, the sum of all flows going in and out vertices thanks to edges
- As a matter of fact, the amount of stuff traveling from source to sink
- Such flow has to be less than or equal to the capacity

#### 6.1 MAXIMUM FLOW PROBLEM

The maximum flow problem can be described as follows: given a flow network, find a flow f of maximum value. Such flow is measured on *the maximum value received in a sink node*.

Consider the following example of a network going from source to sink, each edge weighted representing capacities. We want to always retain the minimum, called bottleneck – see later.

![Image on page 63, not described yet](images/8a2e75beba60.webp)

What was identified was a flow of value 10. In blue, the flow, which is the minimum capacity going forward, allowing to not exceed edges. First is 10, then can become 5 or only 5 (red one).

There can be several *applications*:

- Rail/Airline/Road networks
- Electrical networks
- Liquid transportation networks
- Moreover, it can be applied to solve several other problems in Computer Science
- (e.g., bipartite matching)

Max flow reduces to linear programming (like many other problems) but there are more efficient special-purpose algorithms. We’ll see one of them (Ford-Fulkerson), but there are plenty of more efficient algorithms – see “Further reading” section of Moodle or this chapter beginning link.

A natural idea as first simple algorithm – solve the problem in a greedy way:

- Find a path from s to t (in linear time using BFS)
- Send as much flow along it as possible
- Update capacities
- Remove edges that have 0 remaining capacity
- Repeat until the graph has no s−t graphs

Note: this will not always work, however.

Consider the following counterexample: here we have all edges with same capacity and choosing on path instead of one another can make a difference. The greedy algorithm fails in this example because it only considers one path at a time and does not account for the possibility of finding multiple paths that, when combined, can yield a higher total flow.

![Image on page 64, not described yet](images/9220aaca6929.webp)

Idea to improve this algorithm: revise/undo some of this flow later in the algorithm. How? By “pushing back” some flow through new edges in the reverse direction.

#### 6.2 FORD-FULKERSON ALGORITHM

*Definition*: given a flow network G a flow f, the residual network of G w.r.t (with respect to) flow f, Gf, is a network with vertex set V and with edge set Er as follows:

- For every edge e= (u, v) in G
- If f(e) \< c(e), add e to Gf with capacity Cf(e) = c(e) −f(e)
- If f(e) \> 0, add another edge (v, u) to Gf with capacity Cf(e) = f(e)

You might be surprised that the residual network Gf can also contain edges that are not in G. As an algorithm manipulates the flow, with the goal of increasing the total flow, it might need to decrease the flow on a particular edge in order to increase the flow elsewhere.

The Ford-Fulkerson (F-F) algorithm (1956) repeatedly finds an s−t path P in Gf (e.g., using BFS) and uses P to increase the current flow.

- P is called augmenting path
- This is a path of edges in the residual graph with unused capacity greater than 0 from the source s to the sink t
- This can only flow on edges not fully saturated yet
- In an augmenting path, the *bottleneck* is the smallest edge on the path
- We can use this one to augment the flow along the path

In figure below, in orange the augmenting path, in light-blue as written the bottleneck:

![Image on page 65, not described yet](images/51aef89d9309.webp)

- Augmenting the flow means updating the flow values along the augmenting path (left)
- For forward edges, this means increasing the flow by the bottleneck value - When augmenting the flow along the augmenting path
- You also need to decrease the flow along each residual edge (backward edges) by the bottleneck value (right)
- Residual edges exist to “undo” bad augmenting paths which do not lead to a maximum flow

![Image on page 65, not described yet](images/70baef69beb4.webp)

![Image on page 65, not described yet](images/825afca4ba10.webp)

The residual graph, so, contains also residual edges. This algorithm continues to find augmenting paths and augments the flow until no more augmenting paths exist.

- A key realization is that the sum of the bottlenecks found in each augmenting path is equal to the max flow
- Each time you take the minimum capacity value, reducing all capabilities of the path and increasing back edges capacities

Note: there is no criteria in the path selection. Infact, is selects an s-t path, but “brute-forces” each one so to have no more augmenting paths in the end.

Let’s dive into the pseudocode.

![Formula, read automatically: procedure Ford−Fulkerson (G, s, t)](images/16a5fd5ea616.webp)

![Formula, read automatically: initialize f(e) = 0 for all e∈G, E](images/ef75ff54a6a1.webp)

![Formula, read automatically: Gf= G](images/1e897ede97ff.webp)

![Formula, read automatically: while tℎere exists an augmenting patℎ P in Gf: do](images/405cc2f6a8f7.webp)

![Formula, read automatically: let Δp= min Cf(e) // Δp is tℎe “bottleneck” capacity in P e∈P](images/08a4a31eee3e.webp)

![Formula, read automatically: for each edge e= (u, v) ∈P: do](images/1589c9003c15.webp)

![Formula, read automatically: if (u, v) ∈G, E then:](images/f8b8a7357fea.webp)

![Formula, read automatically: f(u, v) = f(u, v) + Δp // send flow along tℎe patℎ](images/6dc92ce1f0ab.webp)

![Formula, read automatically: else f(v, u) = f(v, u) −Δp // tℎe flow migℎt be “returned” later](images/e73a1604b922.webp)

![Formula, read automatically: update tℎe residual grapℎ Gf](images/f3842a2e63cc.webp)

![Formula, read automatically: return f](images/1c45810b2bae.webp)

Consider the following example, first with residual graph (edges each with its own capacity), then we consider the algorithm being applied. Basically, here we consider 4 which is the “bottleneck” – ergo, the minimal capacity. We are considering *one generic* s−t path, then trying all the others.

![Image on page 66, not described yet](images/715db498a524.webp)

The input graph here will not be modified, given we are working with the residual graph, so capacities get updated accordingly. To allow for “reviewing” the past decisions, we add edges going back, simply marking the fact we chose a capacity that allows us to “balance how much we have as of now”.

Edits are made according to how many units more we are sending, with respect to the capacity of single nodes. Again, a generic s−t path is chosen, then the minimum capacity (4) gets chosen for all nodes and the according residual capacity gets updated on the graph.

![Image on page 67, not described yet](images/22fe77935560.webp)

Now the capacity getting selected is 4, so we update each edge of residual network. This s−t path is pushing back some flow, revising its decision from the original one. As you can see, one edge which had 4 before now goes back given it has spent its full capacity and another one which reached its limit (9), being “eliminated” from the graph, given it goes back from its decisions.

![Image on page 67, not described yet](images/56c48e1dc0e7.webp)

Again, minimum capacity is 7, so in the new flow we consider each path.

![Image on page 67, not described yet](images/1f5b65bd8c43.webp)

One more iteration to go, using the same principle:

![Image on page 68, not described yet](images/9f663d39be93.webp)

The algorithm stops where there are no more s−t paths, thing that happens here:

![Image on page 68, not described yet](images/a6ffa3a1adfe.webp)

There are no more augmenting paths, and this implies this one is a max flow of value 23.

Basically, when we find an augmenting path P:

- if an edge (u, v) ∈E, we are increasing its flow by the bottleneck capacity
- if an edge (u, v) ∉E, it’s like we are decreasing the flow on the edge (v, u) and adding that amount of flow to other edges

*Complexity:*

- Assume capacities are integers; then:
- the flow value increases by ≥1 is each iteration
- the complexity of each iteration is O(m)
- Total complexity is O(m∗\|f∗\|), where f∗ is a max flow

To fully summarize and complete (since the same example comes from CLRS):

![Image on page 69, not described yet](images/b4fe98730e27.webp)

In case, even the gif of the algorithm executing.

A flow network for which F-F can take θ(m∗\|f∗\|) time:

![Image on page 69, not described yet](images/12dc13954f99.webp)

![Image on page 70, not described yet](images/f1e9e6f910f4.webp)

Input size: O(mlog(U)), where U= max capacity.

In total for the complexity: O(m\|f∗\|) = O(m∗n∗U) “pseudo-polynomial”.

Note: it uses BFS (goes in levels – see drawing of mine using CLRS example) and tries all paths so to consume the flow.

![Image on page 70, not described yet](images/255a0455f9a7.webp)

### 7 2ND PART OF THE COURSE - NP-HARDNESS

(Further readings and material: article, paper, paper, article, paper and video)

Preamble: (a primer on NP-Hardness)

- In the 30s, we started to understand what is or isn’t effectively computable
- E.g., Halting Problem, generally problems which cannot be solved by computers - By the 60s, computer scientists had developed fast algorithms to solve some problems
- While for others the only known algorithms were very slow
- In the 70s, we started to understand what is or isn’t efficiently computable
- This so-called P≠NP question has been one of the deepest, most perplexing open research problems in theoretical computer science, since it was first posed in 1971

In 1965, Jack Edmonds defined what efficient means: an algorithm is “efficient” if its running time is O(nk) for some constant k (n= input size) (for the curious of you, base of Cobham-Edmonds thesis, which basically specifies the following):

- Problems for which a polynomial time algorithm exists are called tractable
- all the algorithms seen so far
- If no polynomial time algorithm exists then the problem is called intractable

#### 7.1 PROBLEMS

Examples to illustrate how perplexing questions about efficient computation can be:

![Image on page 71, not described yet](images/ba253bf068cd.webp)

*1) Eulerian Circuit problem*

![Image on page 71, not described yet](images/15d8b6242d73.webp)

| a. | Given an undirected graph, an Eulerian Circuit is a cycle that |
| --- | --- |
|  | traverses all the edges only once |

| b. | This problem can be solved in linear time (exercise) |
| --- | --- |
| c. | Note that in an Euler circuit you might pass through a vertex |
|  | more than once |

*2) Hamiltonian Circuit problem*

![Image on page 71, not described yet](images/20d360ba7b7e.webp)

| a. | Given an undirected graph, an Hamiltonian Circuit is a cycle |
| --- | --- |
|  | that traverses all the vertices only once (NOT every edge) |
| b. | To date, no one knows a polynomial algorithm to solve it! |
| c. | Note that in a Hamiltonian circuit you may not pass through all |
|  | edges (see right figure) |

![Image on page 71, not described yet](images/5a3892ae0fea.webp)

*3) Minimum Spanning Tree*

![Image on page 71, not described yet](images/4adbe95ca8a6.webp)

a. Given a connected, undirected graph and a function w: E→ℝ, output a spanning tree T⊆E minimizing

![Formula, read automatically: ∑ w(e) e∈T](images/1a11101693cf.webp)

*4) Traveling Salesperson Problem (TSP) – before was Salesman* a. Given a complete, undirected graph and a function w: E→ℝ, output a *tour* T⊆E (i.e. a cycle that visits every vertex exactly once, basically an Hamiltonian circuit) minimizing ∑ w(e)

![Formula, read automatically: e∈T](images/3803df915d2e.webp)

b. To date, no one knows a polynomial algorithm to solve it!

A much easier task: given a graph and a list of vertices C, check (as opposed to output) if C is an Hamiltonian circuit.

- Problems that are *easy* to *solve*: class P (“polynomial time”)
- (1) and (3) ∈P
- Problems that are *easy* to *verify*: class NP (“nondeterministic” polynomial)
- (1), (2), (3), (4) ∈NP
- Rookie mistake: NP≠ not-polynomial

##### 7.1.1  Exercises

Problem:

*Given an undirected graph, an eulerian circuit is a cycle that traverses all the edges only once.*

*Show it can be solved in linear time.*

Solution (not an official one, but still, I think it’s sound enough considering it’s based on research) To solve the problem of finding an Eulerian circuit in an undirected graph in linear time, we can use the following algorithm:

1. Check if the graph is connected and has at most two vertices with odd degrees. If there are more than two vertices with odd degrees, then an Eulerian circuit cannot exist.

2. If there are exactly two vertices with odd degrees, start the Eulerian circuit at one of them. Otherwise, start from any vertex.

3. Traverse the graph using the following strategy:

- At each vertex, choose an unvisited edge (if one exists) and traverse it.
- If there are no unvisited edges at the current vertex, backtrack to the previous vertex.

4. If you can traverse all the edges and end up at the starting vertex, then an Eulerian circuit exists. Otherwise, an Eulerian circuit does not exist.

This algorithm works in linear time because it visits each edge exactly twice (once during the traversal and once during backtracking) and performs constant-time operations at each vertex. Therefore, the time complexity is O(V+ E), where V is the number of vertices and E is the number of edges in the graph.

There is an existing algorithm doing this done by *Hierholzer*, which showed the sufficient condition in Euler theorem, which states “a graph is connected if an only if has all nodes of even degree or if it has exactly two nodes of even degree”. It works for both directed and undirected graphs and works as follows:

*Preconditions*:

- All vertices in the graph must have even degrees

*Steps*:

- Start at any vertex (each one can be a starting point) and follow a trail of edges until returning to the starting vertex. This forms a partial circuit
- If the partial circuit covers all edges, the algorithm is complete. Otherwise, select any vertex in the current circuit that has unused edges and start a new circuit from that vertex, merging it into the previous circuit
- Repeat step 2 until all edges have been used a. At some point, we will visit a vertex and there will be no edges to follow b. Remember that Eulerian Cycle properties, every vertex should have even degrees or equal in-out degrees c. If we are stuck the first time it means that we formed a cycle, and the vertex that we are stuck on is the starting vertex. This means we returned where we started.
- The algorithm terminates when a complete Euler circuit is formed, where each edge is traversed exactly once, backtracking from the whole stack and holding complete knowledge of the structure

Hierholzer's algorithm has a linear runtime, making it an efficient method for finding an Euler circuit in a graph that meets the necessary requirements.

#### 7.2 NP-HARD

To simplify the study of the complexity of problems (branch of CS called “computational complexity”), we limit out attention to the following class of problems: decision problems. These are problems with a Boolean answer = {YES

NO. We define the following *complexity classes*:

1) P is the set of decision problems that can be solved in polynomial time

2) NP is the set of decision problems with the following property: a. If the answer is YES, then there is a proof of this fact (called “certificate”) that can be checked in polynomial time

3) co−NP, which is essentially the opposite of NP: b. *Property*: if the answer is NO, then there is a proof of this fact that can be checked in polynomial time

Now we introduce the concept of *NP-hardness*:

- A computational problem is NP-hard if a polynomial-time algorithm for it would imply a polynomial-time algorithm for every problem in NP
- A problem is NP-Complete (NPC) if it’s both in NP and NP−Hard a. Specifically, this is the complexity class representing the set of all problems X in NP for which it is possible to reduce any other NP problem Y to X in polynomial time b. Intuitively, this means we can solve Y quickly if we know how to solve X quickly - NP-Hard are the problems that are at least as hard as the NP-complete problems and are known to be the hardest in NP

Let’s draw a picture of what (today) we think the world looks like:

![Image on page 74, not described yet](images/0f31a7ec9fe3.webp)

![Image on page 74, not described yet](images/b5d7f4064f3f.webp)

One of the main open questions in Computer Science is whether P= NP.

Why study NP-hardness:

- Being NP-hard is strong evidence that a problem is intractable
- It suggests you should use a different approach, such as:

a. Identify tractable special cases b. Compromise on correctness, finding an approximate solution i. Approximation algorithms c. Use randomness to get a solution correct with high probability

- … instead of looking for an efficient algorithm which may not even exist!

The point of study the NP-hardness is that knowing that a problem is "intractable" is the best way you have to save some time while working on it, typically focusing on identify tractable special cases of the problem or producing an approximation algorithm.

#### 7.3 COOK-LEVIN THEOREM

The Cook–Levin theorem (1971, made by both scientists at the same time) states that the Boolean satisfiability problem is NP-complete.

![Image on page 74, not described yet](images/661b5bde8905.webp)

- SAT: formula satisfiability (also called B-SAT/SATISFIABILITY) a. *Input*: a Boolean formula like the one you see on the right b. *Output*: it is possible to assign Boolean values to the variables a, b, c… so that the entire formula evaluates to TRUE?

We consider a special case of SAT:

- 3-SAT (aka 3-CNF-SAT): a Boolean formula in *conjunctive normal form* (CNF) if it is a *conjunction* (AND) of several *clauses* (so, what’s inside the parentheses) each of which is the *disjunction* (OR) of several literals, each of which is either a variable of its negation

![Formula, read automatically: a. Example: (a∨b ∨ c) ∧(b∨¬c ∨¬d) ∧(¬a ∨c ∨d)](images/5aca8ef9f7bb.webp)

- Basically, a 3-CNF formula is a CNF formula with exactly 3 literals per clause

How can we show that a problem is NP-Hard?

#### 7.4 REDUCTIONS (SCHEMA AND FORMAL DEFINITION)

Here we give a general scheme/concept of this one.

To prove that a problem is NP-hard, we use a reduction, which is an algorithm for transforming one problem into one another. It is the way we compare the computational complexity of two problems, A and B.

Generally, a problem A reduces to problem B if an algorithm that solves B can be translated into one that solves A. A classic way to see this is the following one:

![Image on page 75, not described yet](images/4fe94b914610.webp)

![Image on page 75, not described yet](images/84f108e7fb6c.webp)

If the reduction is “efficient” then B is as hard as A (equivalently, A is not harder than B).

*Definition*: A problem A (pre/post processing has to take at most polynomial time – has to be efficient) reduces in polynomial time to problem B (A≤pB) if there exist a polynomial time algorithm that transforms an arbitrary input instance a of A into an input instance b of B such that:

![Image on page 75, not described yet](images/fb9cc782c61f.webp)

1) a is a YES instance of A⇒b is a YES instance of B

2) b is a YES instance of B⇒a is a YES instance of A

![Image on page 75, not described yet](images/eb169a7c81a8.webp)

Note: probably you saw the “mapping reduction” → ≤m

Here, we will use the polynomial reduction or, as already mentioned, Karp reduction → ≤p (For some reason, in past years was only \<p)

![Image on page 75, not described yet](images/89ccc0f7c460.webp)

*Observation*:

- It’s more restrictive than the general scheme a. only one call to B, no postprocessing needed, only deal with decision problems

*Property* (transitiveness): A≤pB and B≤pC⇒A≤pC

#### 7.5 NP-HARDNESS (FORMAL DEFINITION AND PROOF)

*Definition*: A problem is NP-Hard if every problem in NP reduces in polynomial time to it.

Then, to prove that a problem X is NP-Hard reduce a known NP-Hard problem Y to X.

- This in turn means that you start from a problem already

![Image on page 76, not described yet](images/668d9ee42d3e.webp)

known to be hard a. e.g. 3-SAT

- To *your* problem a. E.g. when you say you use 3-SAT for your problem, it implies that you are showing that if you could solve your problem efficiently, then you could also solve 3-SAT efficiently. b. Since 3-SAT is NP-complete, any problem that can be reduced to it in polynomial time is NP-hard. Let’s *emphasize* this one:

![Image on page 76, not described yet](images/e5ac0b73d19e.webp)

- The reduction is FROM Y a. I already know it’s NP-hard (known problem)
- to X a. the “new” problem

So, do it like Y≤pX.

Rookie mistake: do a reduction in the wrong direction (so DO NOT DO X≤pY)

Again, NP-hardness doesn’t mean the problem is not in P, but it does provide strong evidence for that (so, the problem *may not* be in P) – below, a good cartoon with reference here.

![Image on page 76, not described yet](images/7a29cfb33454.webp)

There is a whole library of NP-Hard problems (complete list here):

![Image on page 77, not described yet](images/0e89807667a0.webp)

Our first NP-hardness problem:

- *Theorem*: TSP (Traveling Salesperson Problem) is NP-Hard
- *Proof*: Reduction from Hamiltonian circuit to TSP (Ham≤pTSP)

Wait a minute: TSP is not a decision problem! No worries. Define TSP as:

- *Input*: G= (V, E) complete, undirected, weighted graph k∈ℝ
- Output: ∃ in G a Hamiltonian circuit of cost ≤k (at most k)?

We could try to use all possible k values, but k is not guaranteed to be polynomial; using only the cycles will not work either.

*What we actually do*: Pick an arbitrary input instance for Ham. and create the following input for TSP:

- G′ = (V, E′) complete, undirected, weighted graph with:

![Formula, read automatically: w(e∈E′) = { 1, if e∈E +∞, otℎerwise](images/481e51511ed1.webp)

If we use k= n this reduction takes poly-time ((O(n2)). Then:

- if G has an Hamiltonian circuit, then the TSP algorithm run on G′ returns an Hamiltonian circuit with cost n
- if G doesn’t have a Hamiltonian circuit, then any Hamiltonian circuit in G′ must have ≥1 edge not in G, hence of weight ∞. Hence, in this case, a TSP algorithm run on G′ returns a Hamiltonian circuit of cost \> n

If we had a fast algorithm for TSP we would also solve the Hamiltonian circuit problem.

#### 7.6 MAXIMUM INDEPENDENT SET

There are more problems we can represent here:

- Independent Set a. given a graph G= (V, E) an *independent set* in G is a subset I⊆V with no edges between them
- (Maximum) Independent Set (it’s considered trivial that the problem is to find the maximum one, so that’s why you find braces here – from now on, it will be only “Independent Set”) a. compute an independent set of maximum size

*Theorem*: Independent Set is NP-Hard

*Proof:* Reduction from 3SAT (problem in logic) to Independent Set (problem in graphs) →

![Formula, read automatically: 3SAT≤pIndependentSet](images/4751b9f7fe6b.webp)

They seem totally unrelated problems, but let’s see what we have to do (figure here is from “Algorithms” book of Jeff Erickson, suggested in particular for the whole NP-Hardness chapter):

![Image on page 78, not described yet](images/ac1a1faa02e7.webp)

What we are conjecturing is the following:

![Image on page 78, not described yet](images/dee6c2e5b5c2.webp)

Basically, the presence of an independent set in the constructed graph corresponds to a satisfying truth assignment for the 3SAT instance.

Let’s see the main ideas, step by step (figure representing the scenario):

- Pick an arbitrary 3CNF Boolean formula f with k clauses (input instance for 3SAT)

![Formula, read automatically: (a∨b ∨c) ∧ (b∨c∨d) ∧ (a∨c∨d) ∧ (a∨b∨d)](images/8e169ae05850.webp)

- *Vertices* (the graph is the input instance for Ind Set) a. Each vertex represents one literal in f b. A *group* of 3 vertices represents a clause (one of the k clauses) – see figure i. Assignment request = choose vertices and make a request

![Image on page 78, not described yet](images/c6fb77fad268.webp)

- *Edges*:

a. We add an edge between a literal and its inverse, for all the literals b. We add an edge between every pair of vertices that are in the same group

There are two ways to think about 3SAT: (this reasoning coming from here)

- 1. Find a way to assign 0/1 (FALSE/TRUE) to the variables such that the formula evaluates to true, that is each clause evaluates to TRUE
- 2. Pick a literal from each clause and find a truth assignment to make all of them true. You will fail if two of the literals you pick are in conflict, i.e., you pick xi and ¬xi

The reduction works this way:

- The graph will have one vertex for each literal in a clause
- Connect the 3 literals in a clause to form a triangle; the independent set will pick at most one vertex from each clause, which will correspond to the literal to be set to true

![Image on page 79, not described yet](images/5e23fb214de8.webp)

![Image on page 79, not described yet](images/ef8f342078bf.webp)

- Connect 2 vertices if they label complementary literals; this ensures that the literals corresponding to the independent set do not have a conflict

![Image on page 79, not described yet](images/55b0dbd65856.webp)

- Take k to be the number of clauses, ensuring they are all “covered”

Remember what *satisfiable* means:

- It asks whether the variables of a given Boolean formula can be consistently replaced by the values TRUE or FALSE in such a way that the formula evaluates to TRUE

![Image on page 79, not described yet](images/d4b4adfc5a49.webp)

1) *Idea*: independent set represents conflicts ⇒ add an edge between every pair of vertices that are inconsistent (*asking* for opposite assignments to the same variable) a. In words: if you choose one vertex, it means it’s part of a clause b. You have to choose other two vertices which are sure to be different because they are a different independent set c. If you choose one vertex, you have to choose the complement i. in order to realize the AND inside the formula

*Observation*: an independent set with ≥1 vertex in each group gives a satisfying truth assignment → should look for indipendent sets of size ≥k to say “YES, f it’s satisfiable”.

*Issue:* an independent set now is free to recruit multiple vertices from a group, so I might output “YES, f is satisfiable” even if this not true! ⇒ idea: force the recruitment of one vertex per group (what is represent already in final figure above and the process of said selection drawn on its right).

2) Add one edge between every pair of vertices that one in the same group

This marks the *end of the intuition*. Let’s go now into the details of a formal proof.

*Claim*: G contains an independent set of size exactly k⇔ the formula f is satisfiable.

*Proof*:

1) Suppose f is satisfiable. Pick any satisfying assignment. Each clause in f has ≥1 TRUE literal. Thus, we can choose a subset S of k vertices in G that contains exactly one vertex per group such that the corresponding k literals are all TRUE. The set S is an independent set because it does not contain both endpoints of any edge of a group, nor of any edge that connects inconsistent literals (as it is derived from a consistent truth assignment)

*In simpler terms*: a Boolean formula can be made TRUE because we suppose it to be satisfiable (and this works, since vertices are all different). This means we can choose a set of vertices in which we can make every assignment consistent (all different literals and make true each other clause) 2) Suppose G contains an independent set of size k. Each vertex in S must be in a different group. Assign TRUE to each literal of S. Since inconsistent literals are connected by an edge, this assignment is consistent. Since S contains 1 vertex per group, each clause in f contains (at least) one TRUE literal ⇒f is satisfiable

*In simpler terms*: Having an independent set, you must do a consistent assignment and so you start connecting literals starting from at least one at TRUE. Since we have at least vertex per group, this works, given thanks to the independent set, they are all different.

##### 7.6.1  Exercises

These are defined as easy by Scquizzato.

- (Maximum) Clique: compute the longest complete subgraph in G a. Other name for a complete graph (from now on, the problem will be called Clique) b. Below, a useful figure to clearly see the problem

*Theorem: Clique is NP-Hard*.

![Image on page 80, not described yet](images/092457a15f6e.webp)

Solution (a nice graphical explanation here)

Decision version → Independent Set≤pClique

![Image on page 81, not described yet](images/0ffb095b08d1.webp)

![Formula, read automatically: - Input: ⟨G= (V, E), k⟩](images/51b0210fb2d3.webp)

- Output: ∃ in G a clique of size k?

We operate a reduction from Maximum Independent Set (Ham. circuit is not really related to it; as you can see here, one can use 3SAT in order to show

Clique is NP-complete). Figure here shows Independent Set.

- *Intuition* a. Clique: vertices with all edges between them b. Ind. set: vertices with no edges between them
- *Definition* a. Given a graph G= (V, E), its edge-complement G= (V, E) has the same vertex V and an edge set E such that (u, v) ∈E⇔(u, v) ∉E (so, no common edges) - *Observation* a. A set of vertices S is independent in G ⇔S is a clique in G ⇒ the largest independent set in G has the same size as the largest clique in G

To make it super complete, let’s draw the schema of what we are doing – takes O(n2) time, given the constant work needed to traverse all edges *and* vertices:

![Image on page 81, not described yet](images/e2b0a04de462.webp)

To actually write it formally, so you understand how to prove it, coming from here:

![Image on page 81, not described yet](images/4eca6c5a8014.webp)

![Image on page 81, not described yet](images/c8b3e609a557.webp)

*Definition*: a vertex cover of a graph is a set of vertices that includes that at least one endpoint of every edge of the graph b. Side figure represents such, to be clearer to you

Related problem is:

- (Minimum) Vertex Cover: compute the smallest vertex in a given graph a. From now on, only called Vertex Cover

*Theorem: Vertex Cover is NP-Hard*.

Solution (once again, a nice graphical explanation of this one here)

Decision version → Vertex Cover≤pIndependent Set

![Formula, read automatically: - Input: ⟨G= (V, E), k⟩](images/51b0210fb2d3.webp)

- Output: ∃ in G a vertex cover of size k?

We operate a reduction from Maximum Independent Set (once again, this is the most similar problem to the one we are proving). So, we have Vertex Cover≤pIndependent Set.

- *Observation*

![Image on page 82, not described yet](images/f4d8a3b989d6.webp)

a. A set of vertices S is independent in G⇔V∖S is a vertex cover of G i. In blue there is an independent set (actually the biggest one) ii. The other ones are the vertex cover ⇒ The longest independent set in G has size n−k, where k is the size of the smallest vertex cover of G

Independent set:

![Formula, read automatically: - Input: ⟨G= (V, E), n−k⟩](images/88bd06626e37.webp)

- Output: ∃ in G an independent set of size n−k?

Once again, let’s represent this in a complete way:

![Image on page 82, not described yet](images/3705c74d9989.webp)

To actually write it, follow this one:

![Image on page 82, not described yet](images/4c19624e9f93.webp)

Exercise

- *Show that*:

![Formula, read automatically: a. Vertex Cover≤pIndependent Set b. Clique≤pVertex Cover](images/0c4c37b6de77.webp)

⇒ *these 3 problems are equivalent*.

Solution (official = shorter)

![Formula, read automatically: - “Same” as Independent Set≤pVertex Cover](images/a6606eaf381f.webp)

- We can consider the following figure for this one a. Consider a clique of size 4 in the middle (left) b. If you take the complement of this one (right)
- G has a clique of size k⇔G has a vertex over of size n−k a. For the proof: see the book (§ - p. 1106 of 4th edition – theorem 34.12)

![Image on page 83, not described yet](images/2a2f10ab37e6.webp)

Solution (longer and properly explained) a. Suppose that we have an efficient algorithm for solving Independent Set, it can simply be used to decide whether G has a vertex cover of size at most k, by asking it to determine whether G has an independent set of size at least n – k

Given an instance of the Vertex Cover problem, consisting of a graph G= (V, E) and an integer k representing the size, we construct an instance of the Independent Set problem as follows:

1. Let G′ = G (i.e., the graph for the Independent Set instance is the same as the original graph G).

2. Let k′ = \|V\| −k (i.e., the target size of the independent set is the number of vertices in G minus the size of the vertex cover k).

To show that this reduction is correct, we need to prove the following:

1. If G has a vertex cover of size ≤k, then G′ has an independent set of size ≥k′.

2. If G′ has an independent set of size ≥k′, then G has a vertex cover of size ≤k.

Let’s prove both (1) and (2):

- Suppose C is a vertex cover of size ≤k in G. Then, the set V \\ C is an independent set in G′ (since C covers all the edges, no two vertices in V \\ C can be adjacent). Furthermore,

![Formula, read automatically: \|V \\ C\| ≥\|V\| −k= k′.](images/8838b28bf051.webp)

- Suppose S is an independent set of size ≥k′ in G′. Then, the set V \\ S is a vertex cover in G (since S is independent, every edge must have at least one endpoint in V \\ S). Furthermore,

![Formula, read automatically: \|V \\ S\| ≤ \|V\| −k′ = k.](images/27d0f22c94c4.webp)

b. To show that Clique≤pVertex Cover, we need to provide a polynomial-time reduction from the Clique problem to the Vertex Cover problem. Here's one way to construct the reduction:

Given an instance of the Clique problem, consisting of a graph G = (V, E) and an integer k, we construct an instance of the Vertex Cover problem as follows:

1. Let G′ = G (i.e., the graph for the Vertex Cover instance is the same as the original graph G).

2. Let k′ = \|V\| −k (i.e., the target size of the vertex cover is the number of vertices in G minus the size of the clique k).

To show that this reduction is correct, we need to prove the following:

1. If G has a clique of size ≥k, then G′ has a vertex cover of size ≤k′.

2. If G′ has a vertex cover of size ≤k′, then G has a clique of size ≥k.

Proof of (1): Suppose C is a clique of size ≥k in G. Then, the set V \\ C is a vertex cover in G′ (since C is a clique, every edge must have at least one endpoint in V \\ C). Furthermore, \|V \\ C\| ≤\|V\| −k= k′.

Proof of (2): Suppose S is a vertex cover of size ≤k′ in G′. Then, the set V \\ S is a clique in G (since S is a vertex cover, every edge must have both endpoints in V \\ S, which means V \\ S is a clique).

![Formula, read automatically: Furthermore, \|V \\ S\| ≥\|V\| −k′ = k.](images/ee6e302166dc.webp)

### 8 APPROXIMATION ALGORITHMS

These kinds of algorithms are are efficient algorithms that find approximate solutions to optimization problems (in particular NP-hard problems; by hypothesis, P≠NP, otherwise this theory it’s useless) with *provable* guarantees on the distance of the returned solution to the optimal one. They solve problems not solvable in polynomial time using approximation.

An *optimization problem* can be described as follows:

![Formula, read automatically: Π: I× S](images/cf2d357cf09f.webp)

where Π = approximation problem, I = set of inputs and S = set of solutions.

![Formula, read automatically: c: S→ℝ+](images/2b2e61e096f0.webp)

Above, the *cost function* c maps each solution to a positive real number.

![Formula, read automatically: ∀i∈I, S(i) = {s∈S: i Πs}](images/9a240a97b187.webp)

Above, the the *set of feasible solutions*, and our goal follows.

![Formula, read automatically: s∗∈S(i) and c(s∗) = minmax c(S(i))](images/cd8aed407a2b.webp)

Here, we want to find the best solution s∗ for a minimization/maximization problem. Specifically, we want to find it for the specific instance of that problem (iΠs).

#### 8.1 APPROXIMATION

Given a feasible solution s∈S(i), which is OK if s≠s∗, we would want the following:

1) Guarantee on the *quality* of s → approximation factor a. By *default* for a *maximization* problem b. By *excess* for a *minimization* problem

2) Guarantee on the *complexity*: polynomial-time algorithm

*Definition*: Let Π be an optimization problem and let AΠ be an algorithm for Π that returns, ∀i∈ I, AΠ(i) ∈Si (in other words, the choice the algorithm makes). We say that AΠ has an approximation factor (or ratio) of ρ(n) if ∀i∈I such that \|i\| = n we have (for each one, the concrete translation in problems):

- Minimization problem (basically, an explicit *lower-bound* of the optimal solution)

![Formula, read automatically: min: c(AΠ(i)) c(s∗(i)) ≤ρ(n)](images/db775d13d514.webp)

![Formula, read automatically: Greedy OPT ≤ρ(n)](images/2e084852882a.webp)

So, in a logic of a X-approximation algorithm X′

![Formula, read automatically: x∗≤ρ:](images/2d9307ac5f81.webp)

a) Upper bound to the cost of X′ (which is our solution, greedy choice made by us) b) Lower bound to the cost of X∗ (which is the optimal solution, selected by the algorithm) As a matter of fact, we have for a min problem:

![Formula, read automatically: c(s∗(i)) ≥c(AΠ(i)) ρ(n)](images/55ffea60dbe5.webp)

- Maximization problem (basically, an explicit *upper-bound* of the optimal solution)

![Formula, read automatically: max: c(s∗(i)) c(AΠ(i)) ≤ρ(n)](images/10806c7ddb36.webp)

![Formula, read automatically: OPT Greedy≤ρ(n)](images/acee74433768.webp)

As a matter of fact, we have for a min problem:

![Formula, read automatically: c(s∗(i)) ≤ρ(n) ∗c(AΠ(i))](images/0ac56d99481d.webp)

So, in a logic of a X-approximation algorithm X∗

![Formula, read automatically: X′ ≤ρ:](images/2c6ac3ddafac.webp)

a) Upper bound to the cost of X∗ (which is the optimal solution, selected by the algorithm) b) Lower bound to the cost of X′ (which is our solution, greedy choice made by us)

Here, we assume that c maps each feasible solution to a real number ≥1 ⇒ρ(n) ≥1 always.

The inequality can be easily rewritten as a single expression: max {c(AΠ(i)) c(s∗(i))

![Formula, read automatically: c(s∗(i)) , c(AΠ(i))} ≤ρ(n)](images/0c341031071b.webp)

- If I have an algorithm which guarantees me I won’t pay more than a factor than the optimal solution → this would be very good

*Goal*: ρ(n) = 1 + ε, for the most precise AΠ ∗ and ε as small as possible. *Why do we care? So to choose* *the problem.* We’ll get:

- ε= 1 for the Vertex Cover problem
- ε= log2 n for the Set Cover problem

Even if we don’t know s∗, we are able to estimate the ratio precisely. If the algorithm has an approximation factor of 2, it is called 2-approximation algorithm, for instance.

Much stronger approximation: ρ(n) = 1 + ε, ∀ε\> 0.

- There exists problems for which we can prove that ρ(n) = Ω(nε) a. not smaller than nε ∀ε\< 1 (e.g., clique)

*Definition*: An approximation scheme for Π is an algorithm with 2 inputs AΠ (i, ε) that ∀ε is a (1 + ε)- approximation.

- In this case we just have to choose *how much approximation* we want by tuning the value of ε - In other words: fixed an instance i of size n, the quality is ε (whatever ε is)

*Definition*: An approximation scheme is polynomial (PTAS) is AΠ(i, ε) is polynomial in \|i\|, ∀ε fixed. The smaller the value of ε, the longer will take the computation (but still polynomial).

(To be pinpoint perfect and formal: we want polynomial schemes both in the input size but also in 1 ε, which describes it as *fully polynomial*, making the approach generally better).

More notes I collected on the topic.

For approximation algorithms you usually look at the two bounds separately:

- For the upper bound, that is, how far at most the approximated algorithm can get from the optimal one, you will have to do some proving, usually you have to look for some property of the algorithm that maintains some bound during its execution and that then allows you to draw the conclusion a. Unfortunately, however, this depends very much on the algorithm itself and there is no general way to find it

This means (for minimization problems):

![Formula, read automatically: \|V′\| ≤property](images/3a184113a530.webp)

- For the lower bound, on the other hand, it is generally always a matter of finding some input of size n (where n must be variable) which always leads to the worst case of the greedy algorithm

This means (for minimization problems):

![Formula, read automatically: \|V∗\| ≥property](images/01bb4e0ee6b0.webp)

Some *general structure*, studying many problems, I found:

![Formula, read automatically: GREEDY≤ PROPERTY≤ OPT](images/e4f925f7b6d4.webp)

Or (using VC = min problem = 2-approx algo)

![Formula, read automatically: V′ ≤property≤2\|V∗\|](images/9fd24924c40d.webp)

which is also basically (the greedy is half the property and the optimal is double the property):

![Formula, read automatically: V′ 2 ≤property≤2\|V∗\|](images/8f7d1eeb6725.webp)

Usually, anyway, it’s enough to know:

![Formula, read automatically: \|V′\| ≤2\|V∗\|](images/e943f1efe896.webp)

In general, the structure followed by the professor is the following one:

1) Lower bound to the cost of V∗

V∗ = This is the absolute best (minimum) solution that can be achieved for the problem. It represents the lowest possible value of the objective function (e.g., cost, length, weight, etc.) that satisfies all constraints of the problem.

The algorithm respects a property. The optimal choice would definitely at least respect that property and then select the least possible. So, in terms of the algo, it's the worst possible choice over the minimum one (so, to select all, and so to respect the general problem property).

Any property or solution provided by the algorithm must respect and cannot surpass this benchmark (V\*) in terms of minimization.

2) Upper bound to the cost of V′

V′ = This is the solution provided by the greedy or approximation algorithm. While this solution is feasible (i.e., it satisfies the problem's constraints), it may not be the optimal (minimum possible) solution. Instead, it is typically easier to compute and close to the optimal.

This means that, found the general property to respect, the greedy choice made by the algo is at most that one.

Instead, if the problem asks you to

- Prove a general lower bound:

→ Demonstrate that there exist instances where the algorithm performs at the approximation limit, indicating the tightness of the bound → Construct an input instance designed to force the algorithm into a worst-case scenario.

![Formula, read automatically: ➔ \|V′\| = 2 ∗\|V∗\|](images/51b11cb5f897.webp)

Show one “bad” input instance according to the nature of the problem – that’s it.

#### 8.2 APPROXIMATION ALGORITHM FOR VERTEX COVER

Remember Vertex Cover = set of vertices including at least one endpoint of every edge – compute the smallest. What is the very first algorithm you can think about? One way to design such algorithm is using a *greedy approach*:

- Select the vertex with the highest degree
- “Remove” the *touched* edges
- Repeat

Consider the following figure – take 3 as the highest, then 2 and 1 and remove touched edges as said:

![Image on page 89, not described yet](images/2750e6f887e3.webp)

Unfortunately, for this algorithm it can be proven that ρ(n) = Ω(log(n)).

How to prove a LB (Lower Bound)? It’s enough to show one “bad” input instance.

Exercise: *show a LB on* ρ(n) *for this algorithm* – *the higher, the better* (log (n) *is difficult*) *(Hint: try to prove the best you can – it should be a constant factor)*

We would have to try a new algorithm (again, greedy approach):

- Choose *any* edge
- Add its endpoints to the solution
- “Remove” the covered edges
- Repeat

![Image on page 89, not described yet](images/39fe505eefa4.webp)

We’ll show that this is a 2-approximation algorithm (which returns a solution whose cost is at most twice the optimal):

![Formula, read automatically: procedure Approx\_Vertex\_Cover(G)](images/4012ec6f66ba.webp)

![Formula, read automatically: V′ = ∅](images/1ed48d99ac4b.webp)

![Formula, read automatically: E′ = E](images/dae25b9b3701.webp)

![Formula, read automatically: while E′ ≠∅: do](images/de41449646d0.webp)

![Formula, read automatically: Let (u, v) be an arbitrary edge of E′](images/283aa21cc29e.webp)

![Formula, read automatically: V′ = V′ ∪{u, v}](images/dca3cfd3ba15.webp)

![Formula, read automatically: E′ = E′ ∖{(u, z), (v, w)}](images/b9264fc04abe.webp)

![Formula, read automatically: // remove edges tℎat ℎave u and v as endpoints](images/1279971bf48d.webp)

![Formula, read automatically: return V′](images/cbeae71b3735.webp)

*Complexity*: O(n+ m)

##### 8.2.1  Analysis

We’ll show (because this is a *minimization* problem – remember the structure given above) how to get the quality of the returned solution by the algorithm:

![Formula, read automatically: \|V′\| \|V∗\| ≤2](images/f92f09db1bf2.webp)

or in inequality terms:

![Formula, read automatically: \|V′\| ≤cℎoice≤2\|V∗\|](images/ea32ee97c20c.webp)

Given A = set of selected edges:

![Image on page 90, not described yet](images/b149823bf50e.webp)

![Formula, read automatically: - A is a matching: ∀e, e′ ∈A⇒e∩e′ = ∅](images/4004acf04c45.webp)

a. This is also called “independent edge set”

![Image on page 90, not described yet](images/3321358aaa6c.webp)

b. I.e. set of edges with no vertices in common c. Every edge is disjoint, so there is no couple of edges sharing a common node

- Approx\_Vertex\_Cover selects a maximal matching: ∀ edge y, A∪y is not a matching a. This is a matching which cannot be increased (also maximal ≠ maximum) i. Not possible to select an edge which touches other vertices

![Image on page 90, not described yet](images/31904d484b6e.webp)

A matching set solves the Vertex cover problem (not in the most efficient way possible, but in a sound way.

On the side, an example of such thing.

*Proof*:

1. Lower bound to the optimal solution V∗

What can one say about \|V∗\| vs \|A\|?

A is a matching ⇒ in V∗ there must be ≥1 vertex ∀ edge of A (right figure)

In whatever vertex cover, particularly V∗, we have to cover all graph edges and, in particular, all A edges. But A is a matching (so, every edge of A is disjoint), so in V∗ there must be at least a vertex for each edge (u, v) ∈A, given we need to check them all:

![Formula, read automatically: \|V∗\| ≥\|A\|](images/6cbd556df243.webp)

In order to cover the edges in A, any vertex cover - in particular, an optimal cover V∗ - must include at least one endpoint of each edge in A. No two edges in A share an endpoint, since once an edge is picked, all other edges that are incident on its endpoints are deleted from E′. Thus, no two edges in A are covered by the same vertex from V∗, meaning that for every vertex in V∗, there is at most one edge in A, giving the lower bound.

2. Upper bound to the algorithm solution V′

What can one say about \|V′\| vs \|A\|?

- \|V′\| ≤2\|A\|, or even better \|V′\| = 2\|A\| by construction and so:

![Formula, read automatically: (1. + 2.) ⇒ \|V′\| ≤2\|A\| ≤2\|V∗\| ⇒ρ(n) = \|V′\| \|V∗\| ≤2](images/e932447b20ad.webp)

This concludes the proof: Approx\_Vertex\_Cover is a 2-approximate algorithm for Vertex Cover. Also:

- It can never be that this algorithm returns a set of nodes twice as bad as the minimal set - It can never be larger than twice the theoretical minimum set
- It is not possible to improve this approximation (*tight* approximation) a. That depends on your definition of approximation ratio b. Normally the approximation ratio is defined as the worst ratio between optimal solution and the one produced by your algorithm c. If this is the case, all you need to show that the ratio is tight is come up with one bad example, which shows it works for all sizes

Specifically, if the ratio is 2 we have a 2-approximation algorithm, meaning it gives solutions that never cost more than twice that of optimal if it is a minimization problem, or never provide less than half the optimal value if it is a maximization problem.

This is a common strategy in approximation proofs: we don't know the size of the optimal solution, but we can set a lower bound on the optimal solution and relate the obtained solution to this lower bound.

Exercise: *show that the approximation factor of* Approx\_Vertex\_Cover *is exactly 2*

State of the art of this problem:

![Formula, read automatically: - ∃ 2 −θ( 1](images/8363b1c4cdab.webp)

√log(n)) approximation algorithm

- Vertex cover cannot be approximated better than ∼1.36
- Conjecture: cannot be approximated better than 2

Keep in mind what the CLRS says.

- At first, you might wonder how you can possibly prove that the size of the vertex cover returned by Approx\_Vertex\_Cover is at most twice the size of an optimal vertex cover, when you don’t even know the size of an optimal vertex cover.
- Instead of requiring that you know the exact size of an optimal vertex cover, you find a *lower* bound on the size.

![Image on page 92, not described yet](images/7ac4b8d2e5ea.webp)

##### 8.2.2  Exercises

Exercise: *show a LB on* ρ(n) *(so,* 2 *I add) for this algorithm* – *the higher, the better* (log (n) *is difficult*) *(Hint: try to prove the best you can – it should be a constant factor)*

Solution

One possible idea is the following:

- take a round of vertices
- consider levels of vertices adding more

We call this problem: “degree-based greedy approximation for vertex cover”. Consider the following:

![Image on page 92, not described yet](images/11befe0aeeaa.webp)

This image demonstrates a general idea for constructing a "bad" input instance to show a lower bound on the approximation ratio. The approach is to create a graph with multiple levels, where each level has more vertices than the previous level, but with fewer edges connecting to the next level.

The reasoning goes like this:

- Start with a single vertex (labeled "Greedy" in the image)
- At the next level, add a few vertices (e.g., 3) that are all connected to the first vertex
- At the next level, add more vertices (e.g., 8)
- that are only connected to the previous level vertices
- Continue adding more and more vertices at each level
- with fewer connections to the previous level

The idea is that the greedy algorithm will pick all the vertices in the first level, then all the vertices in the second level, and so on, resulting in a large vertex cover. However, the optimal vertex cover would be to pick the intermediate level vertices, which can cover all the edges with fewer vertices.

The greedy algorithm, by design, will select the vertex with the highest degree at each step. This means:

- It will select the single vertex at the first level.
- Then, it will select all n 3 + 2 vertices at the second level (since they have the highest degree at that point).
- Next, it will select all n 3 + 2 vertices at the third level (since they are now the highest degree vertices remaining).

Therefore, the total size of the vertex cover produced by the greedy algorithm is: 1 + (n

![Formula, read automatically: 3 + 2) + (3 + 2) = 3 + 5 n 2n](images/f734a00d4b68.webp)

However, the optimal vertex cover for this graph is to select the n 3 + 2 vertices at the second level. This covers all edges in the graph using only n 3 + 2 vertices.

By comparing the greedy solution size (2n 3 + 5) to the optimal solution size (n 3 + 2), we get an approximation ratio of:

ρ= ( 3 + 5) / (3 + 2) ≈2 (for large values of n)

![Formula, read automatically: 2n n](images/92cb9d7a36cc.webp)

The following considers a simpler idea instead:

![Image on page 93, not described yet](images/b739c8494a68.webp)

1. In a bipartite graph G= (U, V, E), where U and V are the two disjoint vertex sets, and E contains edges only between U and V

2. Consider the vertex v in U that has the maximum degree (i.e., connected to the most vertices in V)

3. The greedy algorithm will select v and all its neighbors in V

4. However, the optimal solution is to select only the neighbors of v in V (and not v itself) 5. This gives a lower bound on the approximation ratio ρ≥(1 + deg(v)) / deg(v) = 1 +

![Formula, read automatically: 1/deg(v)](images/467137a4462e.webp)

The key observation is that by selecting the highest degree vertex v in U, the greedy algorithm is making the worst possible choice compared to the optimal solution of just selecting v's neighbors in V. This lower bound holds because:

- Greedy picks v and deg(v) vertices in V, so size is 1 + deg(v)
- Optimal just picks the deg(v) vertices in V that are neighbors of v

So the approximation ratio is at least (1 + deg(v)) / deg(v), which approaches 1 + 1/deg(v) as deg(v) grows large.

- So, we show a bad input instance; instead of directly choosing the neighbors, we choose the highest degree vertices a. which when running Approx\_Vertex\_Cover would select iteratively edges i. then removing the incidents ones b. The selection would be suboptimal, given it would only have to select the neighbors

Exercise: *show that the approximation factor of* Approx\_Vertex\_Cover *is exactly 2.*

Solution

![Image on page 94, not described yet](images/fced4dbffb9b.webp)

Consider the algorithm:

- The algorithm starts with an empty set V′ (vertex cover set) and the original edge set E′. It iteratively selects an arbitrary edge (u, v) from E′ and adds both vertices u and v to the vertex cover set V′. It then removes all edges from E′ that are incident on either u or v
- The algorithm continues this process until E′ becomes empty, meaning all edges have been covered by the selected vertices in V′. Finally, it returns V′ as the approximate vertex cover

The key observation is that for each edge (u, v) selected, at least one of u or v must be present in the optimal vertex cover OPT. This is because OPT must cover all edges, and (u, v) is an edge in the original graph.

Therefore, during each iteration when an edge (u, v) is processed, the algorithm adds at most two vertices to V', while the optimal vertex cover OPT must contain at least one of these two vertices.

Consequently, we can establish the following inequality:

![Formula, read automatically: \|V′\| ≤ 2 ∗\|OPT\|](images/dffeaf2b7b7e.webp)

The bound is tight; ensuring the greedy choice is 2 vertices and the optimal choice is just one vertex, we will have that \|V′\|

![Formula, read automatically: \|OPT\| = 2 ≤2.](images/9b337f9d8d8a.webp)

(Also, from past years of notes in the italian version of this course)

No, it can’t be improved: this algorithm can, in some cases, return exactly twice the number of minimal nodes.

![Image on page 95, not described yet](images/2fc8ed20b35e.webp)

Another example is the following one, in which the order of choice of edges is unlucky, always a multiple of 2 given the minimum size, in this case 3.

![Image on page 95, not described yet](images/498978e5ba75.webp)

Exercise: *modify* Approx\_Vertex\_Cover *so as to select only one vertex instead of both of them*. *How* *would* ρ *become?*

(Note: in the CLRS this is also called “Give an example of a graph for which Approx\_Vertex\_Cover always yields a suboptimal solution”)

Solution

![Image on page 96, not described yet](images/4d9cbc2c3842.webp)

![Image on page 96, not described yet](images/b83ca8e6f59e.webp)

Consider the *star graph*, a bipartite graph with one internal node (given n vertices) and n−1 leaves. The optimal choice would select one vertex then the greedy selects the leaf nodes. This would imply removing all edges connected to the intermediate node and, as such, we guarantee to select one vertex at a time, ensuring ρ≥n−1. Selecting only one vertex can be really bad unless you trick the algorithm a bit.

In this structure:

1. The optimal vertex cover (OPT) contains only the central vertex, covering all n−1 edges. So

![Formula, read automatically: OPT= 1.](images/518286f44542.webp)

2. The modified approximation algorithm selects one endpoint vertex per edge. For the star graph, this means it will select all n−1 leaf vertices.

3. Therefore, the size of the approximate vertex cover produced by the algorithm is \|C\| = n−1.

4. Since OPT= 1 and \|C\| = n−1, the approximation ratio ρ= \|C\| / OPT= (n−1) / 1 = n−1.

So for the star graph, the approximation ratio ρ achieved by the modified algorithm is exactly n−1, which matches the lower bound claim of ρ≥n−1 in the image.

More completely (looking online):

- the Approx\_Vertex\_Cover algorithm works by iteratively selecting an edge, adding both its endpoints to the vertex cover, and removing all the edges incident to these two vertices - in a star graph, the algorithm would end up selecting all the leaf nodes along with the central node, yielding a suboptimal solution
- as the optimal solution would only include the central node

Exercise (done in previous years)

![Image on page 97, not described yet](images/6d31d99f4d28.webp)

As always, the counterexample is the star graph:

![Image on page 97, not described yet](images/2056ec45be8b.webp)

Exercise (done in previous years)

G→Gc contains all edges not in G. V∗: vertex cover of G⇒V∖V∗ is a clique of maximum size in Gc. Is it possible to approximate CLIQUE using a 2-approx algorithm for Vertex Cover?

Solution

No (reductions between problem do not preserve the approximation factor)

![Formula, read automatically: G→\|Cmax\| = n 2](images/d83eaf432444.webp)

![Formula, read automatically: in Gc, \|V∗\| = n− n n 2 = 2.](images/6e10d21d8de0.webp)

Apply Approx\_VC(Gc) →V′ it could be that \|V′\| = n that is 2\|V∗\| ⇒ returns a clique of size n−n= 0 ⇒ no approx for no ρ

In other words: this works if the vertex cover is of maximum size, but the transformation does not preserve the approximation.

### 9 TSP & METRIC TSP

(Further readings on this one: here)

#### 9.1 TRAVELLING SALESPERSON PROBLEM (TSP)

*Definition*: Given a complete, undirected (c(u, v) = c(v, u) = symmetric) graph G= (V, E) and a function w: E→ℝ+, output a tour T⊆E (i.e. a cycle that passes through every vertex exactly once) minimizing ∑ w(e)

![Formula, read automatically: e∈T .](images/bb68308d9551.webp)

The problem answers to: “Given a list of cities and the distances between each pair of cities, what is the shortest possible route that visits each city exactly once and returns to the origin city?” Collectively:

![Formula, read automatically: T⊆E minimizing ∑w(e) e∈T](images/973310ac7281.webp)

- w: E→ℝ+ : we will work only on positive weights a. We can do this without loss of generality (wlog) because every TSP tour has the same number of edges ⇒ we can add a large weight to each edge, such that edges have nonnegative weights

*Theorem:* For any function ρ(n) that can be computed in time polynomial in n, there is no polynomialtime ρ(n) − approximation algorithm for TSP with ρ= O(1), unless P= NP.

*Proof*: We will use a reduction from the Hamiltonian Circuit, so Ham≤pTSP. The reduction function is f: ⟨G= (V, E)⟩→⟨GK= (V, EK), c⟩. This is a generic instance which we want to reduce to: a simple graph and not necessarily complete. So, given n= \|V\|, build the following reduction:

![Formula, read automatically: - G→G′ = (V, E′) complete - w(e∈E′) = { 1, e∈E ρn+ 1, otℎerwise](images/a3a743860cd3.webp)

a. *Idea*: weights are far apart b. 1 means “adding weight 1 to all edges that were there before”

Now, actually proving the theorem:

1) If G has an Hamiltonian circuit ⇒ ∃ a tour of cost n ⇒ TSP algorithm’s run on G′ returns a tour of cost ≤ρn (so, there’s a cycle passing through all edges and its max cardinality can be the number of vertices)

2) If G has no Hamiltonian circuit ⇒ the TSP algorithm run on G′ returns a tour of cost

![Formula, read automatically: (ρn+ 1) + (n−1) = ρn+ 1 \> ρn](images/d101ed451249.webp)

Thus, if we could approximate TSP within a factor of ρ in poly-time, then we would have a poly-time algorithm for Hamiltonian Circuit.

- So, suppose that we apply the approximation algorithm A on G′ a. Because A is guaranteed to return a tour of cost no more than ρ times the cost of an optimal tour, if G contains a Hamiltonian cycle, then A must return it b. If G has no Hamiltonian cycle, then A returns a tour of cost more than ρn. Therefore, we can use A to solve the Hamiltonian-cycle problem in polynomial time

So, we’ve shown NP-Hardness not for the original problem, but for the approximate version of the problem.

#### 9.2 METRIC TSP

Metric TSP is a special case of TSP where the weight function w satisfies the *triangle inequality*:

∀ u, v, z∈V, it holds that w(u, v) ≤w(u, z) + w(z, v)

The following is an example of that:

![Image on page 99, not described yet](images/fcbc13207f99.webp)

This inequality is satisfied for geometric graphs, where the vertices are points in the plane (or some higher-dimensional space), edges are straight line segments, and lengths are measured in the usual Euclidean metric.

So, the path from u to v is shorter than any other path that passes through another vertex (more convenient than using (u, z) and (z, v) edges (travel *directly* rather than *indirectly*).

⇒c(⟨u, v⟩) ≤c(⟨u, w, v⟩) (this problem was also called TRIANGLE\_TSP in old Italian years) - Is Metric TSP in P? (often special cases are in P – for the curious ones of you, here)

*Theorem:* Metric TSP is NP-Hard

*Proof*: TSP≤pMetric TSP - the idea is to multiply the weight of every edge by the value of the heaviest edge of the graph.

The idea is the following (where inequality is not strictly satisfied):

![Image on page 99, not described yet](images/4925568b33d8.webp)

![Image on page 99, not described yet](images/161ffb5b6613.webp)

Given an instance of the TSP problem ⟨G= (V, E), w, k⟩, we build an instance of Metric TSP ⟨G′ = (V, E), w′, k′⟩ such that the triangle inequality is satisfied in G′. In order to to this, we can define the *weight* function w ′ as follows:

![Formula, read automatically: w′(u, v) = w(u, v) + W](images/4a102844c3d5.webp)

![Formula, read automatically: giving W= max {w(u, v)} u,v∈V](images/e7a6f8abc40a.webp)

Think of a value k′ in such a way there if there exist an Hamiltonian circuit, there will be one in G′ in such a way the cost of the tour will work for every edge, so:

![Formula, read automatically: k′ = k+ nW](images/4bdeac5addcc.webp)

##### 9.2.1  NP-Hardness of Metric TSP

To be shown yet:

1) w′ satisfies triangle inequality

2) ∃ an Hamiltonian circuit of cost k in G⇔∃ Hamiltonian circuit of cost k′ in G′

Let’s see how to solve them formally:

1) w′(u, v) ≤? w′(u, w) + w′(w, v) (is it at most the weight of the others)? w(u, v) + W≤? w(u, w) + w(w, v) + 2W (does this hold adding a general weight)? w(u, v) ≤? w(u, w) + w(w, v) + W (simply adding W both members) w(u, w) + w(w, v) + W−w(u. v) ≥? 0 (is it true this is at most 0)?

We only ask if the definition of triangle inequality is satisfied correctly.

*Note*: it’s important the weights of edges are non-negative (otherwise, last part does not hold). 2) a. (⇒) ∃ Ham. circuit of cost k in G. Note that an optimal solution contains exactly n edges and the same circuit in G′ introduces a weight for every edge (so, +W ∀ edge). Thus, the cost of said tour in G′ is k+ nW. b. (⇐) just remove the +W ∀ edge to obtain a Hamiltonian circuit of cost k in G.

So, what this means is (from CLRS): the traveling-salesperson problem is NP-complete even if you require the cost function to satisfy the triangle inequality. Thus, you should not expect to find a polynomial-time algorithm for solving this problem exactly.

#### 9.3 2-APPROXIMATION ALGORITHM FOR METRIC TSP

For the Vertex Cover problem we used the concept of maximal matching to find a 2-approximation algorithm (basically Vertex Cover→Matcℎing). That means, we can find a tour that is no longer than twice the shortest tour. See this one here.

What is the most similar problem to Metric TSP? MST (Minimum Spanning Tree). We simply travel “around” the MST , using each edge twice and the trip is shorter since the triangle inequality holds. We give the following *intuition*:

![Image on page 100, not described yet](images/90748b882dbf.webp)

- We give an MST
- We want to build a *cycle*: what to do on a tree to achieve it?
- Basically, there is a DFS traversing all the nodes
- The cycle forms having all nodes touched exactly once

![Image on page 101, not described yet](images/a86d40251f13.webp)

The total MST weight gives a lower bound on the length of an optimal TSP tour. We shall then use the MST to create a tour whose cost is no more than twice of the MST’s weight, as long as the cost function satisfies the triangle inequality. Obviously, the optimal value for a tour is at least the value of the MST, since the tour itself spans the graph and is acyclic.

We use MST computing said triangle inequality, but asking ourselves the question “tree – cycle”?

- How to transform the tree in a cycle?
- In order to do this, we can use the *preorder* visit of the MST

![Formula, read automatically: procedure PREORDER(T, v)](images/aef9d42ec167.webp)

![Formula, read automatically: print(v)](images/e71f362b1d61.webp)

![Formula, read automatically: if interval(v): do](images/559c820755e1.webp)

![Formula, read automatically: for each v ∈children(v): do](images/5209507afb32.webp)

![Formula, read automatically: PREORDER(v) //simple recursive call](images/552f9b53a97a.webp)

![Formula, read automatically: return](images/ae2fb8cc4cf3.webp)

Let’s depict an example here:

![Image on page 101, not described yet](images/14cd41f6da9a.webp)

![Image on page 101, not described yet](images/a9a900d8dd52.webp)

The process of preorder traversal can be represented as “root – left – right”.

*Idea*: add to the preorder list the root (to close the cycle) → Hamiltonian cycle of the original graph Note the result is not a cycle since e and a are not connected. We can simply solve this problem by adding the edge (e, a) to the PREORDER list and make it an Hamiltonian circuit.

We are free to add every edge we want because the graph is

![Image on page 101, not described yet](images/a5895c4f783f.webp)

complete by definition. The resulting cycle can be seen from the direction of the blue arrow above.

To do so, we define the following algorithm:

![Formula, read automatically: procedure Approx\_Metric\_TSP(G):](images/958b0ec9f20a.webp)

![Formula, read automatically: V= {v1, v2, … vn}](images/d13286b0a5b2.webp)

![Formula, read automatically: r= v1 //root from wℎicℎ Prim is run](images/fb90f5080cf2.webp)

![Formula, read automatically: T∗= Prim(G, r) // compute an MST T from G from tℎe root r](images/edf6793b9f73.webp)

![Formula, read automatically: ⟨vi1, vi2, … vin⟩ = H′ = PREORDER(T∗, r)](images/425d03acc3d9.webp)

![Formula, read automatically: // lists all tℎe vertices in tℎe tree in an ordered fasℎion following a preorder walk](images/fdaeeb557cc1.webp)

![Formula, read automatically: return ⟨H′, vi1⟩≥H // basically, close tℎe cycle and return it](images/565a2f8689c1.webp)

This algorithm uses Prim as a subroutine to compute the MST. As such, this is super-fast and can be characterized as a near-linear algorithm.

So, to fully summarize:

1. Given a complete weighted graph G, pick any vertex v as the root and find a MST T, using Prim’s algorithm

2. Compile a list L of vertices encountered in a preorder traversal of T

3. Return L as a tour

Since L contains each vertex exactly once, it constitutes a tour where there’s an edge between each pair of consecutive vertices, and between the first and the last vertex.

To clearly see the algorithm, consider this one here.

Consider the following from the book – also present in other notes existing, so given it’s useful I put this here too:

![Image on page 102, not described yet](images/569fab904940.webp)

![Image on page 102, not described yet](images/4116afc10e8a.webp)

**9.3.1 Analysis of the cost of** H

Let H∗ denote an optimal tour for the given set of vertices.

Let’s give the intuition behind the algorithm:

1) Cost of T∗ is “low” (actually, the lowest)

2) Triangle inequality ⇒ “shortcuts” do not increase the cost

For example, in the graph below, to go from c to d in the MST tree, we don’t go from b.

![Image on page 103, not described yet](images/4a9c83911b91.webp)

![Image on page 103, not described yet](images/ecf2947b9596.webp)

Shortcutting allows to construct a tour which does not revisit vertices. Specifically, it can be formally defined as follows (considering π is the parent if you remember):

![Image on page 103, not described yet](images/3d40903ade96.webp)

To be more precise, shortcuts in graph theory refer to edges that directly connect two vertices that are not adjacent in the original graph. What we are trying to do here is:

![Formula, read automatically: w\|H∗\| w\|H′\| ≤2 or more in general ρ= \|H∗\| (not considering weigℎts properties) \|H′\|](images/066c638b7f14.webp)

or in inequality terms:

![Formula, read automatically: w\|H′\| ≤cℎoice≤2w\|H∗\|](images/25c6cece446f.webp)

1) Lower bound to the cost of H∗ (= optimal tour) (for vertex cover: \|V∗\| ≥\|A\|)

![Image on page 103, not described yet](images/9edf9be633b0.webp)

Given the optimal tour, we obtain a spanning tree by deleting any edge from a tour, and each edge cost is non-negative (so, its cost is not lower than the best spanning tree found). Also, the triangle inequality tells us that the cost of taking this edge is at least as short as the original in-order path.

Therefore, the weight of the MST T∗ provides a lower bound to the cost of an optimal tour, so we

![Formula, read automatically: have w(T) ≤w(H∗).](images/26946b5c948c.webp)

2) Upper bound to the cost of H (the returned solution). We want to prove the following:

![Formula, read automatically: w(H) ≤ρw(T∗) ≤ρw(H∗)](images/ea7a2782b45b.webp)

comes from

![Formula, read automatically: w(H∗) ≥w(T∗)](images/340ceb958d9f.webp)

The approximation factor keeps being at most twice, so ρ= 2 (where w(T∗) has to be at least twice as big since by last line would not hold otherwise):

![Formula, read automatically: w(H) ≤2w(T∗) ?](images/334067d4bc65.webp)

*Definition:* given a tree, a full preorder chain is a list with repetitions of the vertices of the tree which identifies the vertices reached from the recursive calls of PREORDER(T, v).

The following is an example, quite easy to see I hope (f.p.c. = “full preorder chain” from now on):

![Image on page 104, not described yet](images/d93fa940733b.webp)

![Image on page 104, not described yet](images/ca5cbf56d38c.webp)

![Image on page 104, not described yet](images/c0bad83298ea.webp)

As a sidenote, consider the *full walk*, which would list the vertices when they are first visited and also whenever they are returned to after a visit to a subtree. The full preorder walk allows to select each edge of the MST exactly twice, one going down, the other going up, as you can see from right figure.

The key property is the following: given the full preorder chain traverses every edge exactly two times, we have:

![Formula, read automatically: w(f. p. c. ) = 2w(T∗)](images/a668651442af.webp)

This happens because every edge of T∗ appears twice in a f.p.c.

Unfortunately, the f.p.c. is *generally not a tour* since it visits some vertices *more than once*.

- By the triangle inequality, however, we can delete a visit to any vertex from f.p.c. and the cost does not increase a. This ensures we only have traversed vertices twice so to ensure a full visit in all the tree, correctly applying the Hamiltonian cycle definition
- By repeatedly applying this operation, we can remove from f.p.c. all but the first visit to each vertex (except for the second \[and last\] occurrence of the root)
- This is like adding a *shortcut* between vertices that *does not increase the cost*

Consider the cycle being returned is a subsequence of the full preorder walk, selected the first time they are seen. Thanks to the shortcutting property, we remove the duplicates:

![Image on page 105, not described yet](images/31dfc02deca9.webp)

![Formula, read automatically: ⇒2w(T∗) ≥w(H)](images/8d5bcb90c108.webp)

Putting all pieces together:

![Formula, read automatically: 1) w(H∗) ≥w(T∗)](images/c3890a7f4b95.webp)

![Formula, read automatically: 2) 2w(T∗) ≥w(H)](images/8d006ba229d0.webp)

![Formula, read automatically: 2w(H∗) ≥2w(T∗) ≥w(H)](images/b83eaf1353a0.webp)

![Formula, read automatically: ⇒w(H) w(H∗) ≤2](images/cc3b2f4407aa.webp)

(This structure holds, compared to the general one, since the inequalities are inverted in sign and logic. This is given by the particular structure of the problem, otherwise the structure above works) This ordering is the same as that obtained by a preorder walk of the tree T . Let H be the cycle corresponding to this preorder walk. It is a Hamiltonian cycle, since every vertex is visited exactly once, and in fact it is the cycle computed by Approx\_Metric\_TSP. This algorithm is not the best practical choice for this problem. There are other approximation algorithms that typically perform much better in practice.

So, basically:

- A valid tour must span all the vertices
- When we perform a preorder traversal of the MST, each edge of the MST is used twice (once when we go down the tree and once when we come back up) a. This results in a path that has a total weight of at most twice the weight of the MST, since every edge is counted twice
- Due to the triangle inequality, taking a direct path between any two nodes in the preorder traversal is no more expensive than the path through intermediate nodes in the MST a. This means that we can "shortcut" the traversal path without increasing the total weight, keeping it within twice the weight of the MST

![Image on page 106, not described yet](images/5aa990396510.webp)

##### 9.3.2  Exercises

Exercise

*Show that the above analysis is tight by giving an example of a graph where* Approx\_Metric\_TSP *returns a solution of cost* 2 ∗H∗.

![Image on page 106, not described yet](images/954ca6c17e11.webp)

Solution

Consider a complete graph of 6 vertices. We take the edges of weight 1 (blue) and the edges of weight 2. This satisfies the triangle inequality.

Here, OPT will use only edges of weight 1, as you can see from left graph, having as cost of the optimal tour n (all vertices with no cycle).

Approx\_Metric\_TSP finds the minimum MST and doubles its edges to create a Hamiltonian cycle, resulting in a tour that visits each vertex twice, except for the central vertex.

It multiplies the weight 2 over all vertices not considering the central

![Formula, read automatically: one, so 2 ∗(n−1) = 2n−2.](images/656bd6b1f0e2.webp)

It’s not hard to see that:

- The optimal solution uses only n edges of cost 1 → n a. (e.g. a complete graph with 6 edges with cost 1)
- The algorithm uses only edges of cost 2, apart from two edges of cost 1 → 2n−2

Over infinity, we have 2n−2

![Formula, read automatically: n = limn→∞ n 2(n−1) = 2](images/fa500250c861.webp)

So, the formula is Greedy ≤factor.

![Formula, read automatically: OPT](images/bf67f78be729.webp)

![Image on page 107, not described yet](images/a8f793fdce9b.webp)

Programming exercise

Implement Approx\_Metric\_TSP in whatever language you want and run it on TSPLIB– google the library (can be found here easily).

Solution

```
import math
from collections import defaultdict
def prim(graph, start):
    """
    Implements Prim's algorithm to find the minimum spanning tree (MST)
of a graph.
Args:
        graph (dict): A dictionary representing the graph, where keys are
vertices
        and values are dictionaries of adjacent vertices and their
weights.
        start (hashable): The starting vertex for Prim's algorithm.
    Returns:
        dict: A dictionary representing the MST, where keys are vertices
and
        values are tuples of the parent vertex and weight.
    """
    mst = {}
    visited = set()
    heap = [(0, start, None)]
    while heap:
        weight, u, parent = heappop(heap)
        if u in visited:
            continue
        visited.add(u)
        if parent is not None:
            mst[u] = (parent, weight)
        for neighbor, neighbor_weight in graph[u].items():
            if neighbor not in visited:
                heappush(heap, (neighbor_weight, neighbor, u))
    return mst
def preorder(tree, root):
    """
    Performs a preorder traversal of the given tree and returns the
ordered list of vertices.
    Args:
        tree (dict): A dictionary representing the tree, where keys are
vertices and
        values are tuples of the parent vertex and weight.
        root (hashable): The root vertex of the tree.
    Returns:
        list: A list of vertices in the order they were visited during
the preorder traversal.
    """
    visited = set()
    order = []
    def traverse(node):
        if node not in visited:
            visited.add(node)
            order.append(node)
            parent, _ = tree[node]
            if parent is not None:
                traverse(parent)
    traverse(root)
    return order
def approx_metric_tsp(graph):
    """
    Implements the Approx_Metric_TSP algorithm to find an approximate
solution for the
    Traveling Salesman Problem (TSP) on a metric graph.
    Args:
        graph (dict): A dictionary representing the graph, where keys are
vertices
        and values are dictionaries of adjacent vertices and their
weights.
    Returns:
        list: A list of vertices representing the approximate TSP tour.
    """
    # Choose an arbitrary root vertex
    root = next(iter(graph))
    # Construct the minimum spanning tree (MST) using Prim's algorithm
    mst = prim(graph, root)
    # Perform a preorder traversal of the MST to get the ordered list of
vertices
    ordered_vertices = preorder(mst, root)
    # Close the cycle by adding an edge from the last vertex to the root
    ordered_vertices.append(ordered_vertices[0])
    return ordered_vertices
```

This implementation includes the prim function to find the minimum spanning tree (MST) using Prim's algorithm, the preorder function to perform a preorder traversal of the MST, and the approx\_metric\_tsp function that combines these two functions to implement the

```
Approx_Metric_TSP algorithm.
```

To run this implementation on the TSPLIB graphs, you'll need to download the TSPLIB dataset and parse the graph data into a format that can be used by the approx\_metric\_tsp function. Here's an example of how you can parse and run the algorithm on the gr24.tsp graph from the TSPLIB (said library offers many graphs, check above):

```
def parse_tsplib(file_path):
    """
    Parses a TSPLIB graph file and returns a dictionary representing the
graph.
    Args:
        file_path (str): The path to the TSPLIB graph file.
    Returns:
        dict: A dictionary representing the graph, where keys are
vertices
        and values are dictionaries of adjacent vertices and their
weights.
    """
    graph = defaultdict(dict)
    with open(file_path, 'r') as file:
        lines = file.readlines()
        dimension = int(lines[3].split(':')[1])
        edges = lines[7 + dimension:]
        for edge in edges:
            u, v, weight = edge.split()
            u, v = int(u), int(v)
            graph[u][v] = int(weight)
            graph[v][u] = int(weight)
    return graph
# Parse the gr24.tsp graph
graph = parse_tsplib('gr24.tsp')
# Run the Approx_Metric_TSP algorithm
tour = approx_metric_tsp(graph)
print("Approximate TSP tour:", tour)
```

This code defines a parse\_tsplib function to parse the TSPLIB graph file and convert it into a dictionary representation that can be used by the approx\_metric\_tsp function. It then parses the graph and runs the approx\_metric\_tsp algorithm on it, printing the approximate TSP tour.

Note that the TSPLIB dataset contains various instances of the TSP problem, and some of them may be too large to be efficiently solved by this implementation, which has a time complexity of O(n^2 log n) due to Prim's algorithm. For larger instances, you may need to use more efficient algorithms or optimizations.

#### 9.4 3/2 (OR 1.5) APPROXIMATION ALGORITHM FOR METRIC TSP – CHRISTOFIDES

(Further readings: paper, article and article)

Christofides algorithm was born in 1976 and this will not be found in the CRLS, but inside the further readings free book here (page 46 to avoid wasting your/my time).

Reason for 2-approximation factor was the fact the preorder traversal of T∗ used every edge of T∗ exactly twice. We’ll try to improve on this by constructing a tour that traverses MST edges only once.

The basic 2-approximation algorithm for Metric TSP involves using a Minimum Spanning Tree (MST) and a preorder traversal to create a tour. This approach, however, results in visiting each edge twice, leading to a tour that can be up to twice the weight of the optimal TSP tour.

Christofides' algorithm improves on this by ensuring that each edge is visited only once. To do so, we have to use an Eulerian graph. Here, a MST is created to make every node even, then shortcutting.

We give a couple of definitions useful for this context:

- A path (or cycle) is Eulerian if it crosses every edge of the graph exactly once
- A (connected) graph is Eulerian if there exists an Eulerian cycle

If the MST was Eulerian (cannot be) then we would have a 1-approx algorithm (which would be optimal, given one would cross every edge exactly once). Approx\_Metric\_TSP is finding a “cheap” Eulerian cycle in the MST, but effectively needs to double its edges.

*Question*: is there a cheaper Eulerian cycle?

We quote the famous theorem by Euler, which was spawned by the Seven Bridges of Konigsberg mathematical problem, which, if you are curious, you can find here.

*Theorem*: A connected (multi)graph is Eulerian ⇔ every vertex has even degree. The intuition is the following: enter a vertex, then exiting from it using a new edge, doing that without using edges more than once.

![Image on page 111, not described yet](images/d3e4fb6f3417.webp)

We want to focus on the *odd* degree vertices, given I have to cross again vertices (the even ones are fine, given we don’t pass on them again). Even better: if I want to traverse every edge exactly once, I must have a way out from every vertex.

So, let’s handle the odd-degree vertices of the MST explicitly.

*Property*: in any (finite) graph, the number of vertices of odd degree is even.

*Proof*: We use the following equality (*handshaking lemma* – the sum of the degrees \[the numbers of times each vertex is touched\] equals twice the number of edges in the graph)

![Formula, read automatically: ∑deg(v) = 2m v∈V](images/991f7340da3b.webp)

Basically, the sum of odd vertices with even ones, will get us an even result, that’s the main intuition. So, we can split such summation into two parts:

![Formula, read automatically: ∑ deg(u) + ∑deg(w) = 2m w∈odd u∈even](images/07c12fc6f0be.webp)

Since the result must be *even*, the sum of degrees must be *even* too.

- This happens only if the number of odd degree vertices is *even*, and this happens since every edge covers 2 vertices

*Idea*: augment the initial MST T∗ with (the cheapest basically) a minimum-weight perfect matching (perfect means that it includes all the vertices) between the vertices that have odd degree in the MST.

For instance, let’s consider the following MST, coloring in blue the odd-degree vertices. Imagine we add a perfect matching colored in red, augmenting the previous MST T∗ with a minimum-weight perfect matching in green, becoming as you can see from following figure.

![Image on page 112, not described yet](images/ef7212ed4ac4.webp)

⇒ the resulting graph has only even-degree vertices, i.e. is an Eulerian graph.

Let’s write the algorithm, which does exactly *four* things:

![Formula, read automatically: Cℎristofides(G)](images/76291083e11b.webp)

![Formula, read automatically: 1) T∗←Prim(G, r) // T∗= (V, E∗)](images/61a6e8fe79d8.webp)

2) Let D be the set of vertices of T∗ with odd-degree (note \|D\| is even). Compute a min-weight perfect matching M∗ on the graph induced by D // this can be done in polynomial time (Edmonds, 1965) 3) The graph (V, E∗∪M∗) is Eulerian // any edge in both E∗ and M∗ appears twice in this (multi)graph. Compute an Eulerian cycle E on this graph, called G∗ so to have G∗= (V, E∗) ∪M∗.

4) Return the cycle that visits all the vertices of G in the order of their first appearance in the Eulerian cycle E (basically, skipping all repeated vertices – shortcutting)

So, to summarize:

- The idea of Approx\_Metric\_TSP is to approximate an optimal Metric TSP tour by using the Preorder traversal of the MST T∗
- As we have seen, this kind of traversal is like passing through every edge twice, but thanks to triangle inequality we are able to add shortcuts that do not increase the cost
- Christofides’ algorithm, instead, exploits the concept of Eulerian cycle
- It creates an Eulerian graph starting from the MST T∗, and then it approximates an optimal Metric TSP tour by finding an Eulerian cycle in this new graph
- Finally, it adds shortcuts in order to make the Eulerian cycle (that can pass through the same vertex more the once) an Hamiltonian circuit

An interesting video on TSP and Christofides too here.

![Image on page 113, not described yet](images/80c710b5eb93.webp)

Consider the following example, connecting all vertices, in which edge weights obey the triangle inequality:

![Image on page 113, not described yet](images/91e0f2d66060.webp)

This set of figures appears in Wikipedia, in which there is the full explanation step by step. To keep coherence with our notes, this space is intentionally left blank to continue within the next page.

Now build the MST T∗, take the odd-degree vertices marked as blue in D and compute the minimumweight perfect matching M∗ (from the subgraph using only the odd-degree vertices).

![Image on page 114, not described yet](images/915af247b967.webp)

![Image on page 114, not described yet](images/9fe7f403dffa.webp)

![Image on page 114, not described yet](images/cddf49b30202.webp)

![Image on page 114, not described yet](images/1da3f74e178e.webp)

Merging together the unite matching and the MST, we get the Eulerian multigraph G∗ as follows:

![Image on page 114, not described yet](images/740b59580909.webp)

With this graph, Eulerian cycles can be computed, starting from a source vertex; consider, if we mark all the vertices for instance, the following result as G∗:

![Image on page 114, not described yet](images/8df0e0651ac7.webp)

An Eulerian cycle computed on this graph can be: c, d, e, c, b, a, c. We can find shortcuts (basically, removing double occurrences of vertices apart from c, which is the source one – will be removed one since there are three) as we did for Approx\_Metric\_TSP and the final Hamiltonian Tour H becomes:

![Formula, read automatically: c, d, e, b, a, c.](images/9493647837c4.webp)

![Image on page 115, not described yet](images/6fbf909d408f.webp)

##### 9.4.1  Analysis

- w(H) ≤w(T∗) + w(M∗) - weight of the Hamiltonian cycle formed by shortcutting the Eulerian cycle is lower bound for optimal tour and the matching a. Holds by triangle inequality, given thanks to shortcutting, odd degrees in T∗ were in even number, so H∗ has an even number of vertices
- w(T∗) ≤w(H∗) - weight of MST lower bound for optimal TSP tour a. Proven here already (last class w.r.t. this one)

The goal to reach is w(H) ≤ 3 2 w(H∗). To do this, we would need to prove (can also be found here):

![Formula, read automatically: - w(M∗) ≤? 1](images/1cc213fc07ed.webp)

2 w(H∗) (by triangle inequality)

We will do the following clever step:

w(optimal tour of the odd-degree vertices of T∗) ≤w(H∗)

![Image on page 115, not described yet](images/bacccd948840.webp)

![Image on page 115, not described yet](images/c7b53bb49d20.webp)

One of these 2 has cost ≤ → optimal, since the perfect matching combines even degree vertices Putting all pieces together we get:

![Formula, read automatically: w(H) ≤w(E∗∪M∗) ≤w(H∗) + w(H∗) = 3 2 2 w(H∗)](images/345b3a750e9c.webp)

To conclude:

- Recent advancements: (3 2 −ε)-approx algorithm, with factor e∼10−36 a. See further reading on this one (also linked above or in 23/24 Moodle)
- Approx. ratio ≥ 123

![Formula, read automatically: 122](images/a8b1bd105bf3.webp)

- Conjecture: 4 3

Not told in class, but to be complete, given the nature of this course: its worst case complexity is O(n3), given n the number of nodes or vertices of graph.

To conclude, two complete examples of Christofides runs:

![Image on page 116, not described yet](images/1962f4f66fb9.webp)

![Image on page 116, not described yet](images/542585424b65.webp)

Another useful video on the topic (see minute 12):

![Image on page 117, not described yet](images/fab33c2a95bb.webp)

On the approximation ratio, Wikipedia specifies the following (with some edits of mine I tried to put to better explain the steps of the problem):

- The cost of the solution produced by the algorithm is within 3/2 of the optimum. To prove this, let *C* be the optimal traveling salesman tour. Removing an edge from *C* produces a spanning tree, which must have weight at least that of the minimum spanning tree, implying that *w*(*T*) ≤ *w*(*C*) - lower bound to the cost of the optimal solution.
- The algorithm addresses the problem that T is not a tour by identifying all the odd degree vertices in T; since the sum of degrees in any graph is even (by the Handshaking lemma), there is an even number of such vertices. The algorithm finds a minimum-weight perfect matching M among the odd-degree ones.
- Next, number the vertices of *O* in cyclic order around *C*, and partition *C* into two sets of paths: the ones in which the first path vertex in cyclic order has an odd number and the ones in which the first path vertex has an even number.

a. Each set of paths corresponds to a perfect matching of *O* that matches the two endpoints of each path, and the weight of this matching is at most equal to the weight of the paths b. Infact, each path endpoint will be connected to another endpoint, which also has an odd number of visits due to the nature of the tour

- Since these two sets of paths partition the edges of *C*, one of the two sets has at most half of the weight of *C*, and thanks to the triangle inequality its corresponding matching has weight that is also at most half the weight of *C*.

a. The minimum-weight perfect matching can have no larger weight, so *w*(*M*) ≤ *w*(*C*)/2.

Adding the weights of *T* and *M* gives the weight of the Euler tour, at most 3*w*(*C*)/2 b. Thanks to the triangle inequality, even though the Euler tour might revisit vertices, shortcutting does not increase the weight, so the weight of the output is also at most 3*w*(*C*)/2

### 10 SET COVER

Set cover is an optimization problem that models many problems requiring resources to be allocated (basically, it’s a generalization of Vertex Cover – or viceversa). It aims to find the *least* number of subsets that cover some universal set. A *cover* is a subcollection of sets which union covers X.

![Image on page 118, not described yet](images/390537507030.webp)

Its inputs are:

- I= (X, F) = instance of the set covering problem
- X= set of elements of any kind, called “universe”

![Formula, read automatically: - F⊆{S: S⊆X} = B(X)](images/9c1521b90945.webp)

a. B stands for “Boolean” and F is the set of all subsets of X

There is a constraint that needs to be always respected: ∀x∈X, ∃ S∈F: x∈S i.e., “F covers X” *Optimization problem*: (smallest subset of F having its members covering all X) → find F′ ⊆F s.t.

1) F′ covers X

![Formula, read automatically: 2) min \|F′\|](images/861db0bf4652.webp)

![Image on page 118, not described yet](images/3452a6d812c3.webp)

*Example* (also normal algorithm here on the right):

![Formula, read automatically: X= {1,2,3,4,5}](images/815e2dda5287.webp)

![Formula, read automatically: F= {{1,2,3}, {2,4}, {3,4}, {4,5}}](images/eaf7f3edde72.webp)

⇒ F∗= {{1,2,3}, {4,5}} (cover all elements using only two sets)

*Applications*:

- Hiring (X= skills, F= people with some skills) a. As a simple example, suppose that X represents a set of skills that are needed to solve a problem and that we have a given set of people available to work on the problem b. We wish to form a committee, containing as few people as possible, such that for every requisite skill in X, at least one member of the committee has that skill - Spamming (X= people, F= mailing lists)

*Assertion*: Set Cover (in its decision version ⟨(X, F), k⟩) is NP-hard.

![Formula, read automatically: Proof: Vertex Cover≤pSet Cover](images/8cccf77ca3ed.webp)

- Given an instance of Vertex Cover Problem ⟨G= (V, E), k⟩
- We create an instance of Set Cover problem ⟨(X, F), k⟩

![Formula, read automatically: Basically ⟨G= (V, E), k⟩→f⟨(X, F), k⟩](images/20e2487d0a2d.webp)

where:

![Formula, read automatically: - X= E - F= {S1, S2, … Sn} one ∀ vertex ∈V, 1,2, … n](images/8421680c2263.webp)

- Si= {e= (u, v) such that u= i or v= i}, which is the set of covered vertices by edge e

Basically, there are \|V\| = n subsets Si, and each subset is the set of edges incident to vertex i.

Now show that finding a Set Cover of size k⇔ finding a Vertex Cover of size k.

A bit more about the proof, just to make you understand completely the reduction working:

- (⇒) Suppose {S1, S2, . . . , Sk} is a set cover for X. Then, every edge in E must be incident to at least one vertex u1, . . , uk. This happens because every element is one node of the adjacency list and so we find the minimal number of nodes touching all edges of graph, guaranteeing it will be minimal (for all sizes, given, even if less than k). Therefore, it forms a vertex cover of size k in G.
- (⇐) Suppose u1, . . , uk is a vertex cover in G. Then, Si covers all the edges incident to vertex ui. Therefore, {S1, . . , Sk} is a set cover of size k for X.

The transformation is linear in the size of the instance and preserves the approximation.

#### 10.1 GREEDY APPROXIMATION ALGORITHM

*Think greedy*, the professor says, make the simplest choice. The greedy method works by picking at each stage the set S that covers the greatest number of remaining elements that are uncovered:

- Choose the subset that contains the largest number of uncovered elements
- Remove from X those covered elements
- Repeat until X= ∅

![Formula, read automatically: Approx\_Set\_Cover(X, F)](images/b2ded01c8815.webp)

![Formula, read automatically: U= X](images/cc664d10e9c1.webp)

![Formula, read automatically: F′ = ∅ // solution (family being built)](images/281bc2acb49b.webp)

![Formula, read automatically: while U≠∅: do](images/eadfd7c675c1.webp)

![Formula, read automatically: // take tℎe set of F covering as many elements as possible](images/377fb2ccffa6.webp)

![Formula, read automatically: let S∈F= \|S∩U\| = max{\|S′ ∩U\|} S′∈F](images/7648f0292905.webp)

![Formula, read automatically: U←U∖S // update tℎe list of available elements, removing tℎose from S](images/0bb05435415f.webp)

![Formula, read automatically: F←F∖{S} // remove tℎe sets already considered inside of F](images/17df2172afb2.webp)

![Formula, read automatically: F′ ←F′ ∪{S}](images/e399542b09b4.webp)

![Formula, read automatically: return F′](images/aadf32a4541d.webp)

*Correctness* (aka “it does the job” – it covers all the elements): At every iteration \|U\| decreases by at least one. In general, to prove the correctness of an approximation algorithm, it is sufficient to prove that the returned solution is always within the set of admissible solutions.

- Every element taken is always inside of the family of subsets containing such element - Even when U= ∅, at every loop U decreases, so it can’t even go out prematurely from while loop, given max{\|S′ ∩U\|} ≥1 → every element is covered

![Formula, read automatically: S′∈F](images/e7420aea860e.webp)

*Complexity*:

- N. of iterations ≤\|X\| (every Si∈F contains at least an element)
- N. of iterations ≤\|F\| (every Si∈F contains at least two elements)
- ⇒ n. of iterations ≤min {\|X\|, \|F\|}
- ∀ iterations the complexity is ≤\|X\| ∗\|F\| (scanning all elements and decreasing elements in both sets)

![Formula, read automatically: - ⇒ O(\|X\| ∗\|F\| ∗min{\|X\|, \|F\|})](images/20faac271c10.webp)

a. It can be at most *cubic* in the *input size* (with the “right” data structure can be implemented efficiently in O(\|X\| + \|F\|), i.e. in linear time)

![Image on page 120, not described yet](images/33b2a1d9b526.webp)

#### 10.2 ANALYSIS – A log2(n) APPROXIMATION ALGORITHM

We’ll show that \|F′\| \|F∗\| ≤⌈log2(n)⌉+ 1, where n= \|X\| (we are showing \|F′\| ≤f(\|F∗\|)).

*Property*: if (X, F) admits a cover with \|F\| ≤k, then ∀X′ ⊆X (X′, F) admits a cover with \|F\| ≤k.

(This means that if I can cover X with k subsets, then I can definitely cover a subset of X with k subsets)

*Idea*: try to bound the number of iterations such that the set of remaining elements gets empty.

![Formula, read automatically: - U0 = X](images/c1afdad580ba.webp)

- Ui= residual universe after then of the itℎ iteration

![Formula, read automatically: - \|F∗\| = k](images/c06ea0a7587e.webp)

![Image on page 120, not described yet](images/9588ffd88cf3.webp)

(cardinality of optimal solution)

This is done limiting the number of loops to execute in such a way the set of elements gets empty as soon as possible.

*Lemma*: after the first k iterations, the residual universe is at least halved, that \|Uk\| ≤ n Being greedy, this can be seen as a recursive algorithm selecting a subset then repeating itself on the residual universe as follows:

⇒ after k∗i iterations \|Uk−i\| ≤ n 2i (after k iterations, the size of residual universe is the ones of remaining sets) ⇒\# (number) of necessary iterations ⌈log2(n)⌉∗(k) + 1 at each iteration \|F′\| + +

![Formula, read automatically: ⇒ \|F′\| ≤⌈log2(n)⌉∗k+ 1](images/763c6d6bb841.webp)

⇒ \|F′\| ≤⌈log2(n)⌉∗\|F∗\| + 1 (because at every iteration, \|F′\| is increased by one)

Consider the “+1” here is present to cover the possible last element remaining to cover.

Let’s prove the lemma in a proper way:

Uk⊆X⇒Uk admits a cover size ≤k all in F (i.e. not yet selected by the algorithm) (Trivial) *Property*: if (X, F) admits a cover with \|F\| ≤k then ∀X′ ⊆X, (X′, F) admits a cover with \|F\| ≤k (this happens because of the property above, given after k iterations, the residual universe has at most as many elements as the sets not yet selected)

Let T1, T2, … , Tk∈F be those sets, where ⋃Ti covers Uk (covering all sets – residual universe after k iterations).

We apply the *pigeonhole* principle, which generally states that if n items are put into m containers, with n\> m, then at least one container must contain more than one item.

- In other words and more precisely for the example and context here: given a set of elements where there is an order relation, there is always at least one element whose value is greater than the mean value

There are k subsets and there’s the need to cover elements of cardinality Uk. It is possible and there is at least one which covers at least a fraction of all elements: ∃T s.t. \|Uk∩T\| ≥ \|Uk\| k (pigeon hole)

We’ll now see that in the first k iterations, ∀ iteration at least \|Uk\| k new elements get covered:

∀1 ≤i≤k, let Si∈F be the selected subset of the algorithm. This subset has the following property:

![Formula, read automatically: \|Si∩Ui\| ≥\|Tj∩Ui\| ∀1 ≤j≤k](images/8ccc0401c040.webp)

This is true because at each interaction I, the cardinality of the intersection with the residual universe is at least as big as the cardinality of the Tj not selected (each interaction selects the set with biggest cardinality). This property is valid also for T , that is:

![Formula, read automatically: \|Si∩Ui\| ≥\|T∩Ui\| ≥\|T∩Uk\| ≥ k \|Uk\|](images/d79c1439173f.webp)

⇒ after the first k iterations the algorithm has covered \|Uk\|

![Formula, read automatically: k∗k= \|Uk\| elements](images/e77a44bb53e4.webp)

Since Uk is the set of elements not selected by the algorithm after k iterations, it follows that:

![Formula, read automatically: \|Uk\| ≤n−\|Uk\|](images/d09e41b26ecd.webp)

![Image on page 121, not described yet](images/38839e5f4701.webp)

![Image on page 121, not described yet](images/f10f5a2d658b.webp)

satisfied for \|Uk\| ≤ n 2 (after the k iterations, the residual universe is at least halved).

Taking screenshots from previous years to make the context even clearer:

![Image on page 122, not described yet](images/5253b3346a44.webp)

![Image on page 122, not described yet](images/d74ea0514576.webp)

##### 10.2.1 Exercises

*Is this analysis tight?*

Exercise: *show that there is an input* I= (X, F) *on which* Approx\_Set\_Cover *achieves an* *approximation ratio of* θ(log(n)) (*Hint: the algorithm chooses the set that contains the largest n. of uncovered elements, whereas* OPT *chooses a set that contains the second largest n. of uncovered elements)*

Solution

Consider the following schema, applying exactly what the hint told – we have 30 elements, in which the optimal choice would be to select both the complete sets of elements, while the algorithm selects progressively only a fraction of those:

![Image on page 122, not described yet](images/0615b67fc1b5.webp)

- X has n= 2k+1 −2 elements for some k∈N

![Image on page 122, not described yet](images/2546e7771ee9.webp)

- F has:

a. k pairwise disjoint sets S1, … Sk with sizes 2, 4, … , 2k b. Two additional disjoint sets T0, T1 i. Each of which contains half of the elements from each Si

So, in the end:

![Formula, read automatically: - Approx\_Set\_Cover →Sk, Sk−1, … S1 - OPT→T0, T1](images/b1fd649cc466.webp)

![Image on page 123, not described yet](images/4c8752a0a23c.webp)

- ratio: k

![Formula, read automatically: 2 = θ(log(n))](images/b6522f7fa888.webp)

This is also visible (slightly different) from Wikipedia here:

![Image on page 123, not described yet](images/6b20be40be7f.webp)

![Image on page 123, not described yet](images/b2d2b50d1ea8.webp)

So, basically:

- The greedy algorithm selects k sets
- The optimal selects 2 sets

No approximation is currently better than log (n), unless P≠NP.

An even better explanation of this example coming from here:

![Image on page 123, not described yet](images/d7730a7d81d6.webp)

### 11 RANDOMIZED ALGORITHMS

(Further readings: here)

#### 11.1 OVERVIEW

Randomized algorithms are algorithms that may do *random* choices, basically using a source of randomness in its logic. Why? It may seem paradoxical, but adding these kinds of choices can make them simpler and faster. We would give some examples here:

- Example 1: Randomized quicksort (RQS) – code on the side to make you remember QS

The quicksort algorithm performs multiple steps. Each step chooses a pivot element and places it in its correct location. The random shuffle approach chooses the pivot location at random, basically “breaking” the bad input instance. If every recursive call does a random choice, it’s very hard to take always the “unlucky” element (which happens if the pivot is chosen progressively)

![Image on page 124, not described yet](images/981a45b1c568.webp)

![Image on page 124, not described yet](images/251b8c3c593a.webp)

In the worst case, quicksort has a complexity of TQS(n) = O(n2).

Randomized quicksort (RQS) chooses the pivot at random. The expected complexity of RQS is: E\[TRQS\] = O(n log (n)) (here E= expectation, which is the “expected value” in probability, something that on average happens).

- Choosing an element at random helps finding “more or less” an element in the middle of the sequence
- This choice at random hides the worst-case inputs a. Not knowing the algorithm’s moves in advance

We will come back to this algorithms at the end of this file, as one as of the last lessons.

- Example 2: verifying polynomial identity a. (more discussion on this in “Further readings” of Moodle or above)

The name says it all: check whether two polynomials are equivalent. Consider the following, where one asks if the polynomial not in normal form and the other in canonical form:

![Formula, read automatically: (x+ 1)(x−2)(x+ 3)(x−4)(x+ 5)(x−6) ≡? x6 −7x3 + 25](images/952ca3c01df8.webp)

![Image on page 124, not described yet](images/cfd4bf94073b.webp)

The obvious algorithm would transform H(x) in canonical form ∑ cixi

![Formula, read automatically: d=6](images/78b467f25829.webp)

i=0 and verify whether all the coefficients ci of all monomials are equal.

The algorithm is pretty slow; considering d=maximum degree, the complexity would be O(d2).

Consider now a faster algorithm:

- Choose a random integer r // new operation
- Compute H(r)

![Formula, read automatically: // O(d)](images/43c40fbc72a2.webp)

- Compute G(r)

![Formula, read automatically: // O(d) - If H(r) = G(r) a. then return YES b. else return NO](images/1329853af8e5.webp)

This algorithm is linear, but does this work? Consider the following example:

![Formula, read automatically: r= 2](images/417668fc8f10.webp)

![Formula, read automatically: H(2) = 0 ⇒H(x) ≠G(x)](images/3b17c601da5e.webp)

![Formula, read automatically: G(2) = 33](images/c41f7829239d.webp)

In this case the algorithm always outputs the correct answer, but what if H(r) = G(r)?

Consider the following example:

![Formula, read automatically: x2 + 7x+ 1 ≡? (x+ 2)2](images/004106f23bb4.webp)

![Formula, read automatically: r= 2: 19 ≠16](images/874d081f660a.webp)

![Formula, read automatically: r= 1: 9 = 9](images/8dd4f7e86ff5.webp)

unlucky choice of r

The algorithm returns YES even if the two polynomial are not equivalent, so the choice is wrong.

- If the equations is correct, the algorithm is always correct
- Otherwise, the algorithm returns the wrong answer only if r is a root of the polynomial

![Formula, read automatically: F(x) = G(x) −H(x) = 0](images/99a65ef936b0.webp)

So basically, if the algorithm outputs NO is always correct, but may fail when it outputs YES. Therefore, the algorithm fails only if it is unlucky in choosing the value of r. But how likely is to choose such a value of r?

If r∈{1,2, … , 100d} where d is the max degree of F(x) then:

![Formula, read automatically: Pr(algoritℎm fails) ≤ 100d= 100 d 1](images/7f7d2db14d17.webp)

![Image on page 125, not described yet](images/d651c6e66a97.webp)

where “algorithm fails” means it returns how much the algorithm is wrong.

- It’s unlikely that the algorithm fails a. But still not satisfactory, given there is a 1% error
- What if I can make this probability much lower than that?

So we ask: how to reduce the possibility of error?

- Run the algorithm 10 times (run multiple times and decrease exponentially the error) - If YES in all the 10 runs

![Formula, read automatically: a. then return YES b. else return NO](images/7abec938a3f3.webp)

Now the probability of error is much lower, given the algorithms fails only if it fails all the 10 times. Probabilities are independent from each other, so you have to multiply them all:

![Formula, read automatically: Pr(algoritℎm fails) ≤( 1 10 100) = 10−20 \< 2−64](images/5a049abca18b.webp)

2−64 is comparable to the probability of a hardware error in your computer by cosmic radiation (quoting Donald Knuth, one of the most famous Computer Scientists). So, this algorithm is correct for all practical purposes.

#### 11.2 CLASSIFICATION OF RANDOMIZED ALGORITHMS

We divide these into two main categories:

1) Randomized algorithms that never fail, which are called “LAS VEGAS” algorithms a. (E.g., randomized quicksort)

![Image on page 126, not described yet](images/e70ee97214a1.webp)

![Formula, read automatically: ∀i∈I, AR(i) = s s. t. (i, s) ∈Π](images/2a0c628cc63d.webp)

where Π ⊆I x S is the decisional problem, i is an input instance, AR is the random algorithm which applied to the input instance produces a solution s s.t. the couple (i, s) belongs to Π Observation: s may not be the same ∀i.

Randomness comes into play in the analysis of the complexity – because it depends from the randomness of the choices. ∀n, T(n) is a random variable of which we usually study its expectation

![Formula, read automatically: E\[T(n)\] or Pr(T(n) \> c∗f(n)) → ≤ 1](images/5075e4c9726c.webp)

nk (so, for some constants c and k, we say that T(n) = O(f(n)) with high probability (here, T(n) is called complexity function) – this second one is more powerful than the first, so Pr more powerful than E → Pr(AΠ(i) terminates≥c∗f(n) steps) ≤ 1 nd

- This is done in order to reduce the probability the algorithm is not precise, hence the probability the algorithm takes “X” time is very low
- Here the input is assumed to be from a probability distribution

The space of probabilities corresponds to the random choices made by the algorithm.

- (Do not confuse this with the probabilistic analysis of a deterministic algorithm, where the space of probabilities = distribution of the inputs)

Specifically, the *expected* runtime be finite, where the expectation is carried out over the space of random information, or entropy, used in the algorithm

2) Randomized algorithms that may fail are called “MONTE CARLO” algorithms a. E.g., verifying polynomial identities

![Formula, read automatically: ∀i∈I, AR(i) = s s. t. (i, s) ∉Π](images/84a3b0b39f70.webp)

We study Pr ((i, s) ∉Π) as a function of n= \|i\| → family of random variables (binary)

Moreover, even T(n) may be a random variable. For decision problems, these algorithms can be divided into:

- One-sided: they may fail only on *one* answer a. E.g., can make right all YES instances but may be wrong on all NO instances - Two-sided: they may fail in *both* answers a. E.g., it can make wrong all YES instances but can make wrong all NO instances

In this course, we will see:

- One LAS VEGAS algorithm a. Randomized Quicksort – we’ll see a high probability analysis
- One MONTE CARLO algorithm a. Karger’s algorithm for Minimum Cut – again, with an analysis in high probability

*Definition*: given Π ⊆I× S an algorithm AΠ has complexity T(n) = O(f(n)) with high probability (w.h.p) if ∃ constants c, d\> 0 s.t. ∀i∈I, \|i\| = n,

![Formula, read automatically: Pr (AΠ(i) terminates in\> c∗f(n) steps) ≤ 1 nd](images/4cdc9a6caedf.webp)

![Formula, read automatically: →O(f(n)) w. p. \> 1 −1 nd→n→+∞1](images/b95341894806.webp)

*Definition*: given Π ⊆I× S an algorithm AΠ is correct with high probability (w.h.p) if ∃ constant d\> 0

![Formula, read automatically: s.t. ∀i∈I, \|i\| = n, Pr ((i, AΠ) ∉Π ≤ 1 nd](images/4784fec503db.webp)

The characterization with high probability is always more powerful that the average case.

ℎigℎ probability⇒expected (viceversa usually is not true)

##### 11.2.1 Markov’s lemma

Exercise

*Assume (by hypothesis) that:*

*1)* AΠ *LAS VEGAS, with* TAΠ(n) = O(f(n)) *w.h.p; in particular,* Pr (TAΠ(n) \> c∗f(n)) ≤ 1 nd

*2)* AΠ *has a worst-case deterministic complexity* O(na), a≤d ∀n

*Show that* E\[TAΠ(n)\] = O(f(n)) *(that means, in high probability we get the average value, usually not* *true)*.

We will apply the following:

Markov’s lemma: let T be a non-negative, bounded (= b∈ℕ s. t. Pr(T\> b) = 0), integer, random variable. Then ∀t s.t. 0 ≤t≤b,

![Formula, read automatically: t∗Pr(T≥t) ≤E\[T\] ≤t+ (b−t)Pr (T≥t)](images/9f48f3405ab2.webp)

This basically gives an upper bound on the probability that a non-negative random variable is greater than or equal to some positive constant (usually you see the first inequality).

Proof

Using the upper bound of the lemma, the running time TAΠ(n) is non-negative and bounded by O(na). Hence, b= O(na). For the bound, we have c∗f(n) ≤t≤O(na).

![Formula, read automatically: E\[TAΠ(n)\] ≤c∗f(n) + (na−c) ∗f(n) nd](images/df43eb1ef09f.webp)

![Image on page 128, not described yet](images/aab4bd9ab439.webp)

![Formula, read automatically: ≤c∗f(n) + na nd≤c∗f(n) + 1](images/79db105e4330.webp)

![Formula, read automatically: = O(f(n))](images/ed12e32c3e92.webp)

A more complete explanation here:

![Image on page 128, not described yet](images/0b25d441655d.webp)

#### 11.3 KARGER’S ALGORITHM FOR MINIMUM CUT

A quite simple MONTE CARLO and elegant algorithm created in 1993. Let’s start from the problem itself it wants to solve: the minimum cut revolves finding a cut of minimum size, that is, the minimum number of edges whose removal disconnects the graph.

Below, you can see an example to help yourself:

![Image on page 129, not described yet](images/3620677f4f9f.webp)

Applications: network reliability. war, computer graphics, etc.

*Remark*: we are talking about unweighted graphs, but it’s also studied in weighted graphs. As a personal side note, this is the dual problem of maximum flow. As of now, there are no deterministic algorithms doing better.

![Image on page 129, not described yet](images/1675ab941270.webp)

Karger actually solves a more general problem: minimum cut on multigraphs (i.e., multiple edges between two vertices are allowed) – an example of one in the right figure.

*Definition*: A multiset is a collection of objects with repetitions allowed. It’s usually denoted between a couple of brackets, as you can see here.

![Formula, read automatically: S= {{v: v∈S−objects}}](images/668c093d8443.webp)

![Formula, read automatically: ∀ object o∈S, m(o) ∈ℕ∖{0}](images/f9c1b9f1674b.webp)

where m = multiplicity, so how many copies of o are in S.

*Definition*: a multigraph G= (V, ℰ) s.t. ∀ V⊆ℕ, V finite and ℰ is a multiset of elements (u, v) s. t. u≠ v (considering ℰ is not an uppercase epsilon, but in LaTeX is written as (\\mathcal(E)) and it’s pronounced normally “E”).

The following is the one seen in course example:

![Image on page 129, not described yet](images/ced5720609b4.webp)

*Note*: A simple graph G= (V, E) is also a multigraph.

*Definition*: given G= (V, ℰ) connected, a cut C⊆ℰ is a multiset of edges s.t. G′ = (V, ℰ∖C) is not connected.

- A *cut* is a set of edges disconnecting the starting graph a. Creating at least two connected components
- Consider the following notions:

a. *Path* in a multigraph = sequence of vertices where ∀ couple of vertices ∃ an edge b. *Connectivity* in a multigraph = a multigraph is connected if ∀ couple of vertices ∃ a path connecting them

- The problem is to choose the *smallest* set of edges that *disconnects* the multigraph

Actually, the probability that at the first run Karger’s algorithm returns a minimum cut is not high. The idea is to repeat the procedure k times to reduce the probability of error. The value of k will be determined by the analysis of the algorithm.

Let’s give Karger’s idea here:

1. Choose an edge at random

2. “Contract” the two vertices of that edge, removing all the edges incident both vertices 3. Repeat until only 2 vertices remain: return the edges between those vertices

This works with very low probability, but let’s use the trick we saw already: repeating this a good enough number of times, can actually refine the analysis and obtain a good level of probability.

We see below two examples of the same contraction in Karger and on the right a generic contraction.

![Image on page 130, not described yet](images/37f9595be91e.webp)

- Basically, it makes the two vertices to collapse in just one vertex connected with all the previous adjacent vertices
- If as a result there are several edges between some pairs of (newly formed) vertices, retain them all

![Image on page 130, not described yet](images/9c56594230eb.webp)

![Image on page 130, not described yet](images/81f0bfddde1d.webp)

![Image on page 130, not described yet](images/add2de410e94.webp)

*Definition*: given G= (V, ℰ) and e= (u, v) ∈ℰ, the contraction of G with respect to e, G

![Formula, read automatically: e= (V′, ℰ′) is](images/5f8137631660.webp)

the multigraph with V′ = V∖{u, v} ∪{zu,v} with zu,v∉V coming from the fusion of u and v:

![Formula, read automatically: ℰ′ = ℰ∖{{(x, y) s. t. (x= u) or (x= v)}}](images/ba65eabdbde7.webp)

![Formula, read automatically: ∪{{(zu,v, y) s. t. (u, y) ∈ℰ or (u, y) ∈ℰ, y≠u and y≠v](images/2118de3fbd90.webp)

It follows that:

- \|V′\| = \|V\| −1 ⇒n−2 iterations are needed (= \|V\| −2 + 1)
- \|ℰ′\| = \|ℰ\| −m(e) ≤\|ℰ\| −1 (the edge linking two nodes to contract disappears)

![Image on page 130, not described yet](images/6f181782f75b.webp)

We describe the algorithm here:

![Formula, read automatically: FULL\_CONTRACTION (G= (V, ℰ))](images/4d44b696ab36.webp)

![Formula, read automatically: for i= 1 to n−2: do](images/ae880113883a.webp)

![Formula, read automatically: e←RANDOM(ℰ) // cℎoose an edge at random in multiset](images/dacfd6132b53.webp)

![Formula, read automatically: G′ = (V′, ℰ′) ← G e // contraction on grapℎ witℎ random edge selection](images/91f581d37d95.webp)

![Formula, read automatically: V←V′ // construct tℎe new grapℎ witℎ vertices and edges](images/24d2bd887113.webp)

![Formula, read automatically: ℰ←ℰ′](images/426e3897fd66.webp)

![Formula, read automatically: return \|ℰ\| // return tℎe grapℎ and its cardinality](images/4107df0a73c0.webp)

Let’s see here an example of the algorithm running, in which we contract vertices step by step choosing edges at random, not choosing the correct min-cut as you can see:

![Image on page 131, not described yet](images/e60dd78ece00.webp)

![Image on page 131, not described yet](images/e22a0b5927af.webp)

![Image on page 131, not described yet](images/06fa3af6c51e.webp)

![Image on page 131, not described yet](images/cc81616ff754.webp)

⇒ unsuccessful run of FULL−CONTRACTION, because it didn’t choose the correct minimum cut upfront as said, so we end up with more edges than the ones actually needed in contraction. This happens because the algorithm is randomized, so finding the minimum cut in the first run is just luck: that’s why we have to do multiple runs to make higher the probability of a good run.

Running the algorithm for k= (n

2) times, the probability of success can be made arbitrarily high.

The following example can make your ideas clearer on this (I hope):

![Image on page 132, not described yet](images/fdf77d7223b0.webp)

We give here the full Karger algorithm now, which idea is “hoping” to do a contraction on an edge of the minimum cut so to preserve said minimum cut, which is then returned as you can see.

Consider k → how many times to repeat FULL\_CONTRACTION, which depends on the probability of making a mistake – hence, it depends on the analysis of the algorithm)

![Formula, read automatically: KARGER(G= (V, ℰ), k)](images/5f9f6cc25e77.webp)

![Formula, read automatically: repeats FULL\_CONTRACTION k](images/8a4a1c300e6e.webp)

times to reduce the probability of

![Formula, read automatically: min−cut= ℰ](images/84c1900c4bbe.webp)

error

![Formula, read automatically: for i= 1 to k: do](images/a9d99c4c2e0a.webp)

to be determined by the analysis

![Formula, read automatically: t= FULL\_CONTRACTION(G)](images/71c6b5ff5dee.webp)

![Formula, read automatically: if \|t\| \< \|min−cut\| then](images/337cd170ecb6.webp)

![Formula, read automatically: min−cut= t](images/05a4c8ec8f88.webp)

![Formula, read automatically: return min−cut](images/8986aa42033e.webp)

#### 11.4 ANALYSIS OF KARGER’S ALGORITHM

We’ll show for which value of k the algorithm returns a minimum cut with high probability, effectively proving the cardinality of the min-cut does not decrease.

*Property*: ∀ cut C′ in G e ∃ a cut C in G of the same cardinality ⇒\|min−cut in G

![Formula, read automatically: e\| ≥\|min−cut in G\|.](images/a5c51747cf77.webp)

*Proof*: constructive – we’ll determine the corresponding cut C in G.

C′ in G/(e= (u, v)) → C in G by substituting each edge (zu,v, y) in C′ with the corresponding (u, y) or

![Formula, read automatically: (v, y).](images/7fa2a272790e.webp)

![Image on page 132, not described yet](images/6dda31bd5fa9.webp)

![Image on page 132, not described yet](images/7d1e10d65bcb.webp)

\|C′\| = \|C\|. It remains to be shown that C is a cut in G.

The hypothesis is the following one: C′ is a cut in G/e= (V′, ℰ′) ⇒C′ separates V′ in 2 connected components; let V1 ⊂V′ the connected component containing zu,v and let x∉V1. Then, in G/e every path from zu,v and x must use an edge in C′ (so, one which is not inside of V1).

![Image on page 133, not described yet](images/5006000dc055.webp)

Now we’ll show that C in G disconnects u and v from x: assume, by contradiction, that C is not a cut in G⇒∃ a path between u and x after the removal of C in G (so, from ℰ). Then, the path between zu,v and x “survives” the removal of C′ in G/e, i.e., C′ is not a cut in G/e (because, if it survives, it means it does not use edges in C): *contradiction*.

- We have shown the contraction decreases the number of cuts a. (the cuts that disappear in the contracted graph are all and only those affected by eside selection)
- That is, it can make some cuts disappear, certainly those affected by selection of e - All others are preserved

This means that the only time the algorithm fails is when an edge belonging to a minimum cut in G is hit by the random choice.

- Basically, by proving the property above we have shown that a. If the algorithm never hits an edge belonging to a minimum cut b. Then it returns a correct solution (because the minimum cut is preserved in G/e)

What are the cuts that *disappear* in G/e? Those *hit by the random choice* ⇒ I want the probability of not hitting edges of the minimum cut to be *sufficiently high*.

Intuition: \|min−cut\| is a small fraction of \|ℰ\|. What FULL\_CONTRACTION does is taking random edges hoping to not take a minimum-cut edge. We hope \|min−cut\| is a small percentage of all the edges. This can be proven true easily.

*Property*: let a multigraph G= (V, ℰ), \|V\| = n. If G has a min-cut of size t, then \|ℰ\| ≥t∗ n 2 (Basically, the key property behind Karger’s idea = number of edges is n times t compared to the cardinality of the minimum cut, so it can be much bigger)

*Proof*:

Consider the following multigraph, so here the notion of cut is visible:

![Image on page 133, not described yet](images/52403ee3ca45.webp)

By definition of minimum cut we have d(v) ≥t for any vertex v∈V, where d(v) denotes the degree of v. This is because if we take a node and remove all the edges incident to that node, that’s a cut.

The sum of degrees is then split left and right, like follows:

![Image on page 134, not described yet](images/ecaf993f00fb.webp)

![Formula, read automatically: 2\|ℰ\| ≥t∗n](images/89698b7e9ec5.webp)

Specifically:

![Formula, read automatically: ∑d(v) = 2m≥t∗n v∈V](images/9d4d9a0e593c.webp)

![Formula, read automatically: m= \|E\| ≥t∗n 2](images/c88bbe6e62d3.webp)

The analysis itself is based on conditional probabilities.

*Definition*: E1, E2 events are independent if Pr(E1 ∩E2) = Pr(E1) ∗Pr (E2)

*Definition*: Given Pr(E1) \> 0 then Pr(E2\|E1) = Pr(E1∩E2)

Pr(E1) . This can be defined as the conditional probability, which refers to the chances that some outcome A occurs given that another event B has also occurred.

This can also be extended up to k events:

![Formula, read automatically: Pr(E1 ∩E2 ∩… ∩Ek) = Pr(E1) Pr(E2\|E1) Pr(E3\|E1 ∩E2) … Pr (Ek\|E1 ∩… ∩Ek−1)](images/3402248be044.webp)

Such can be proven by induction on k. This will be used to evaluate the probability that FULL\_CONTRACTION returns a minimum cut, where Ei= itℎ contraction which did not hit an edge of the min-cut.

*Theorem*: The probability that FULL\_CONTRACTION returns a minimum cut in G is at least 2

![Formula, read automatically: n∗(n−1)](images/1091406582bc.webp)

*Proof*: Although there may be \> 1 min-cuts, we will actually prove that, for any min-cut C, the probability that the algorithm returns that particular min-cut C is at least 2 n∗(n−1). So, let C be some specific min-cut.

Let’s denote the size as t= \|C\| and as Ei the variable meaning “in the itℎ contraction I did not hit an edge in C” or better “avoid C”

- Observe that if only one minimum cut is considered, I am lowering the probability of success (I am okay with seeing the worst case).

We consider the event of a single shoot of the graph as the event E1. Consider the complement event of the previous one: here, we will take a number of edges dependent on the actual vertices linked to that. More specifically:

![Formula, read automatically: Pr(E1) = \|ℰ\| ≥t∗n ≤ 2 t 2 t∗n n t = 2](images/5c7e3a64000c.webp)

With high probability, after the first “fire” session, the cut was not properly destroyed. We have to analyze what happens next, so the effect of the other iterations. We then use conditional probability in order to do so, which follows next here.

![Formula, read automatically: Pr(E1) = 1 −Pr(E1) ≥1 − t∗n n t = 1 −2 2](images/4d72a8183bbc.webp)

E2 is the probability that the second contraction avoid the minimum cut. This event is conditioned by the success of the previous; if C survived, it is inside a “transformed” cut (so, with different naming of the edges) of size \|C\| = \|C′\| = t.

We lost one vertex here because of contraction, so considering the previous, we have (n−1) vertices here:

![Formula, read automatically: Pr(E2\|E1) ≥1 − t t∗(n−1) 2 = 1 − n−1 2](images/de0405940eb5.webp)

The probability starts to get a little lower this way so, going this direction, the probability of success will become lower and lower (given the graph gets smaller and there are only a few vertices).

![Formula, read automatically: Pr(Ei\|E1 ∩E2 ∩… Ei−1) ≥1 − t t∗(n−i+ 1) 2 = 1 − n−i+ 1 2](images/78d8afa0eea0.webp)

![Formula, read automatically: Pr (FULL\_CONTRACTION succeeds) = Pr (⋂ Ei) ≥∏ (1 − 2 n−2 n−2 n−i+1) i=1 i=1](images/f7d5b9dc32f2.webp)

i.e., no edge of C is ever contracted

![Formula, read automatically: = ∏n−i−1 n−i+ 1 n−2 i=1](images/fa45197c4258.webp)

![Formula, read automatically: = n−2 ∗n−3 n−2 … 3 4 ∗1 n(n−1) n n−1 ∗n−4 5 ∗2 3 = 2](images/808daabf5252.webp)

![Formula, read automatically: ≥2 n2](images/20ff5ff9c412.webp)

We have shown, executing FULL\_CONTRACTION only once, the probability of getting an edge not in the minimum cut is low, but not too low – given cuts in a graph may be even exponential in number!

So, eventually, this will return the min-cut. KARGER amplifies this probability by repeating FULL\_CONTRACTION k times (hence, correctly increasing and amplifying the probability).

We have to compute the probability the k iterations do not accumulate the size of the min-cut – so, none of the k runs returns the minimum cut.

![Formula, read automatically: Pr (tℎe k runs of FULL\_CONTRACTION do not return tℎe min cut) ≤(1 − 2 k 1](images/c01058c41619.webp)

n2) ≤ nd for some constant d\> 0

The previous one is the probability of an unsuccessful event, so we want it very low, something like 1

![Formula, read automatically: nd.](images/2d23e845b726.webp)

We want to find a value for k such that (1 − 2 k 1 n2) ≤ nd. In this case, it’s standard the use of this inequality:

![Formula, read automatically: (1 + x y y) ≤ex, y≥1, y≥x](images/1d785c19c500.webp)

This inequality is derived from the exponential function and the binomial expansion. It represents an upper bound on the expression (1 + x y y) , showing that it grows slower than ex. The probability of not contracting the minimum cut in each iteration needs to be bounded and manipulated to ensure the overall algorithm's success probability is high.

By choosing k= dn2ln (n) it follows that:

2

![Formula, read automatically: ((1 −2 n2 ln(nd) n2) ) ≤e−ln(nd) = 1 nd](images/d3a85b5fe27a.webp)

Given I am curious, I asked myself: why exactly that value for k?

Consider the probability of success if 2 n2 while the failure is, by complement, 1 − 2 n2 which, amplified by k runs, becomes (1 − 2 k n2) . The constant d is the desired level of confidence to keep the wanted threshold (in this case 1 nd) as low as possible. Then, using some good old GPT-4:

![Image on page 136, not described yet](images/1d2766ae9728.webp)

Moving on:

![Formula, read automatically: (1 − n2) 2 k=n2 ≤e−2 = 1](images/f4568972b399.webp)

e2 → is not in the form 1 nd

Recall the following:

![Formula, read automatically: e−ln(nd) = 1 nd](images/7e0220910d55.webp)

Let’s apply that:

![Formula, read automatically: ((1 −2 n2 ln(nd) n2) n2) ) = (1 −2 n2 ln(nd)](images/8dfd4cd76e16.webp)

Let’s wrap up (here, in the prof. notes, d magically disappears, but I assume it to be 1 so this works):

![Formula, read automatically: (1 −2 2 = ((1 −2 n2 2 n2) k=dn2 ln(nd) n2) ) ln(nd)](images/cf2f79d9a72c.webp)

![Formula, read automatically: ≤(e−2) 2 ln(nd) = e−ln(nd) = nd= 1 nd](images/bab538f20eb6.webp)

Then, by choosing that value for k the Karger’s algorithm succeeds with high probability:

![Formula, read automatically: ⇒Pr(KARGER succeeds) \> 1 −1 nd](images/a666653de335.webp)

So, in the end, the Karger algorithm accumulates the size of the min-cut with probability at least 1

![Formula, read automatically: nd.](images/4e2e0d2b6707.webp)

*Complexity:* FULL\_CONTRACTION by itself has a complexity of O(n∗n) = O(n2). Karger’s algorithm has complexity O(n4 log(n)).

This can be improved with speeding up Karger’s algorithm using the *Karger-Stein* variant (1996), using a stack to shrink recursively.

The idea is the following: Pr (failure of FULL\_CONTRACTION) = 2 2 2

![Formula, read automatically: n→ n−1 → n−2](images/d0d0d13de7f9.webp)

![Image on page 137, not described yet](images/09754bed9f27.webp)

do not repeat the first ∼ √2 contractions n

In the first few iterations I have a very good probability of error, while as it goes on, the probability increases.

- The idea is to keep as contractions, common to all FULL\_CONTRACTION repetitions, the first iterations of FULL\_CONTRACTION because there is no point in repeating them a. These are already very good iterations b. and I will consider them to be the initial iterations for all the repeated

FULL\_CONTRACTIONS that I will do later

So, having common contractions for all repetitions, we will save a lot of work, like years ago would characterize:

![Image on page 138, not described yet](images/ec7c8b585efa.webp)

![Image on page 138, not described yet](images/ec19b2977d3e.webp)

This way, we will not repeat the first ∼ n √2 iterations →O(n2 log3(n)) and correct w.h.p.

The current fastest algorithm has complexity O(m(log(n)) (world record set in 2020).

So, in summary:

- Karger's algorithm effectively finds the minimum cut of a graph by repeatedly contracting edges and running multiple iterations to increase the probability of success
- By using conditional probability analysis, we can show that the algorithm succeeds with high probability when run sufficiently many times
- The key to the algorithm's efficiency lies in its use of randomness and the ability to amplify success probability through repeated trials

##### 11.4.1 Exercises

Programming exercise

I*mplement Karger’s algorithm and compare it with a deterministic algorithm*.

Solution

```
import random
from copy import deepcopy
def karger_min_cut(graph):
""" Implements Karger's algorithm to find the minimum cut in an
undirected graph.
Args: graph (dict): A dictionary representing the graph, where keys are
vertices and values are lists of adjacent vertices.
Returns: int: The size of the minimum cut found. """ def contract(graph,
u, v): """ Contracts the edge (u, v) in the graph.
"""
new_graph = deepcopy(graph)
for neighbor in new_graph[u]:
if neighbor != u and neighbor != v:
new_graph[v].append(neighbor)
new_graph[neighbor].remove(u)
new_graph[neighbor].append(v)
del new_graph[u]
 new_graph[v] = [w for w in new_graph[v] if w != v]
return new_graph
# Repeat Karger's algorithm n^2 * log(n) times to increase the
probability of finding the minimum cut
n = len(graph)
min_cut_size = float('inf')
for _ in range(n**2 * int(max(1, round(2 * n * (n + 1) / 2)))):
curr_graph = deepcopy(graph)
while len(curr_graph) > 2:
u = random.choice(list(curr_graph.keys()))
v = random.choice(curr_graph[u])
curr_graph = contract(curr_graph, u, v)
 min_cut_size = min(min_cut_size,
len(curr_graph[next(iter(curr_graph))]))
return min_cut_size
```

This implementation repeatedly contracts edges in the graph until only two vertices remain. The size of the cut represented by the edges between these two vertices is a candidate for the minimum cut. The algorithm is repeated n^2 \* log(n) times to increase the probability of finding the minimum cut, as suggested by the analysis of the algorithm.

To compare Karger's algorithm with a deterministic algorithm, we can implement a simple deterministic algorithm that enumerates all possible cuts and finds the minimum. Here's an implementation of such an algorithm:

```
def deterministic_min_cut(graph):
    """
    Finds the minimum cut in an undirected graph by enumerating all
possible cuts.
    Args:
        graph (dict): A dictionary representing the graph, where keys are
vertices
        and values are lists of adjacent vertices.
    Returns:
        int: The size of the minimum cut found.
    """
    def enumerate_cuts(graph, visited, curr_cut):
        if len(visited) == len(graph):
            cuts.append(curr_cut)
            return
        for vertex in graph:
            if vertex not in visited:
                new_visited = visited.copy()
                new_visited.add(vertex)
                new_cut = curr_cut.copy()
                for neighbor in graph[vertex]:
                    if neighbor not in new_visited:
                        new_cut.add((vertex, neighbor))
                enumerate_cuts(graph, new_visited, new_cut)
    cuts = []
    enumerate_cuts(graph, set(), set())
    min_cut_size = min(len(cut) for cut in cuts)
    return min_cut_size
```

This algorithm uses a recursive function to generate all possible cuts in the graph. It maintains a set of visited vertices and a set of edges that form the current cut. At each step, it considers adding an unvisited vertex to the visited set and updates the current cut accordingly. Once all vertices have been visited, the current cut is added to the list of cuts. Finally, the algorithm finds the minimum cut size from the list of all cuts.

While the deterministic algorithm guarantees to find the minimum cut, its time complexity is exponential in the number of vertices, making it impractical for large graphs. Karger's algorithm, on the other hand, has a running time of O(n2 ∗ m), where n is the number of vertices and m is the number of edges. Although Karger's algorithm does not guarantee to find the minimum cut, it has a high probability of finding the minimum cut when repeated sufficiently many times.

In practice, Karger's algorithm is preferred for large graphs due to its efficient running time and probabilistic guarantee of finding the minimum cut. The deterministic algorithm can be useful for small graphs or as a reference implementation to verify the correctness of other algorithms.

Exercise

*Using the analysis of Karger's algorithm, show that the n° of distinct min-cuts in a graph is at most* n(n−1)*. Also, show that this bound is tight.*

Let C1, C2, … , Cj denote the min-cuts of a graph.

We have shown that FULL\_CONTRACTION returns a particular min-cut Ci with probability ≥ 2

![Formula, read automatically: n(n−1).](images/f5edd7af2142.webp)

So, if we denote with Ai the event that Ci is returned by FULL\_CONTRACTION, we can write:

![Formula, read automatically: Pr(Ai) ≥ n(n−1) 2](images/e98432929c40.webp)

Given the probability of the union of this event cannot be greater than 1, this term will not be that high. Observe that events A1, A2, … Aj are disjoint. Then:

j

![Formula, read automatically: Pr(A1 ∪A2 ∪… ∪Aj) = ∑Pr(Ai)](images/b20dcc528797.webp)

![Formula, read automatically: i=1](images/ec96bc44f38c.webp)

![Formula, read automatically: By definition, Pr(A1 ∪A2 ∪… ∪Aj) ≤1, so ∑ Pr(Ai) ≤1 ⇒j≤ n(n−1) 2 j i=1](images/4c9650958ad6.webp)

![Image on page 141, not described yet](images/d47d0b9992a3.webp)

This bound is tight: in a cycle of n vertices every pair of edges is a distinct min-cut:

![Image on page 141, not described yet](images/bb36bdd9f5dd.webp)

### 12 CHERNOFF BOUNDS

Chernoff bounds are tools from modern probability theory that are frequently used in the analysis of randomized algorithms. They’re a more powerful version of the Markov’s lemma.

Consider the phenomenon of “concentration of measure”:

- *Toss a coin:*

a. 1 time → outcome is unpredictable b. 1000 times → outcome is sharply predictable!

- *Application* a. T(n) guaranteed to be concentrated around some value

In many cases, the study of Pr (T(n) \> c∗f(n)) can be rephrased of the study of the distribution of a sum of random variables. In this course, we will talk about indicator random variables (also called 0 − 1 random variables or even Poisson trials), which map every outcome to either 0 or 1. This can be represented as:

![Formula, read automatically: r= {1, if trial is a success 0, otℎerwise](images/9f47ad80ccd5.webp)

In general, this can be represented as:

![Formula, read automatically: X= ∑Xi Xi indicator random variables n i=1](images/a4873dc562ca.webp)

The variable X counts the number of successes (generally, the outcome) obtained by the n indicator variables and Xi is the indicator random variable associated to a specific event. We’ll usually have that Xi’s are independent between each other (=Δ means “equal by definition”).

![Formula, read automatically: Pr(X1 = 1) = pi](images/3c2d02e1174d.webp)

![Formula, read automatically: E\[X\] = E\[∑Xi\] = ∑E\[Xi\] = ∑pi=Δ μ n n i=1 i=1 i=1 n](images/61fa4e0e9ba7.webp)

(the previous sum is the average of the sum of the variables Xi)

We analyze the probability that X deviates from E\[X\] (so, from the average and this is very low):

![Formula, read automatically: Pr(X\> (1 + δ)μ) ≤ (1 + δ)μ= (1 + δ)μ= 1 + δ E\[X\] μ 1](images/d89390911355.webp)

![Formula, read automatically: Markov → Pr(X≥t) ≤ E\[X\] t](images/bda86ed1a376.webp)

Usually, using Markov inequality, this is not a very good bound.

That is, the probability of a certain event X deviating from its mean is very low. To be perfectly precise:

- It is a sharper bound than the first- or second-moment-based tail bounds such as Markov's inequality or Chebyshev's inequality, which only yield power-law bounds on tail decay - However, when applied to sums the Chernoff bound requires the random variables to be independent, a condition not required by either Markov's inequality or Chebyshev's inequality

Generally, Chernoff bounds are a tool which allow to study the

![Image on page 143, not described yet](images/e1c5bed26a9d.webp)

concentration of an event around its mean (specifically, in the “tail” – see figure – so, far from the mean) and to overcome the previous fact we use them. Specifically, they provide exponentially decreasing bounds on the tail distributions of sums of independent random variables.

- The markup is a little loose, not very significant
- Better augmentation allows me to move from analysis to the average case to the more desirable high probability analysis

The idea between Chernoff bounds is to transform the original random variable into a new one, such that the distance between the mean and the bound we will get is significantly stretched. It answers the question about how tight the bound we can get when having more information about the distribution of the random variables.

#### 12.1 OVERVIEW: A MORE POWERFUL PROBABILISTIC TOOL

We give *Chernoff’s lemma* here (Chernoff bound): let X1, X2, … Xn independent indicator random variables where E\[Xi\] = pi, 0 \< pi\< 1. Let X= ∑ Xi

![Formula, read automatically: n i=1 and μ= E\[X\]. Then ∀ δ\> 0:](images/d7a49f3bddd6.webp)

![Formula, read automatically: Pr(X\> (1 + δ)μ) \< ((1 + δ)(1+δ)) eδ μ](images/d43ef1327171.webp)

This is known as “Multiplicative Chernoff Bound”.

In words: the outcome concentrates around the min is very high – to the contrary, the probability of deviating from the min should be very low. For details about the proof see here (third page) or see “Probability and Computing” book in the related “Chernoff Bounds” chapter.

Consider the example of coin tossing: there are n coin flips, so characterized by X1, X2, … Xn (of course, the coin is fair):

![Formula, read automatically: Pr(Xi= 1) = 1 2 ∀i](images/2eebf52a6736.webp)

![Image on page 143, not described yet](images/14aabea7a529.webp)

Basically, X1 = 1 means “get *heads*”, otherwise Xi= 0 means “get *tails”*

![Formula, read automatically: X= ∑Xi= n° of ℎeads in n coin flips n i=1](images/127084acb27d.webp)

Specifically, the sum counts the number of heads (*successes*) obtained by flipping n times the coin – so, I expect to get n 2 heads.

![Image on page 143, not described yet](images/87a2187d2b0c.webp)

![Formula, read automatically: E\[X\] = n](images/76194ee3b835.webp)

*Question*: What’s the probability of getting more than 3 4 n heads? Veeery low.

Here, both Markov and Chernoff lemmas will be applied.

1) Markov’s lemma

![Formula, read automatically: Pr (X\> 3 4 n) ≤E\[X\] = 2 = 2 3 3 3 4 n 4 n n](images/3a6c1675f071.webp)

![Image on page 144, not described yet](images/796e77591586.webp)

2) Chernoff bound

![Formula, read automatically: n 2](images/d3246c0c4b52.webp)

![Formula, read automatically: Pr (X\> (1 + 1 e2 2) μ) \< 3 \< (0.95)n ( 2) ) 1 (3 2](images/0e33e17ac238.webp)

![Image on page 144, not described yet](images/3b3df5539433.webp)

![Image on page 144, not described yet](images/ab1451cb90fa.webp)

All of this is saying, instead of using only Markov, here we will have a much tighter bound (for n→∞ the probability goes to 0 or approximates to 0 really fast), that’s why it’s this powerful. Here, we passed from a constant probability to an exponential probability.

#### 12.2 CHERNOFF BOUND VARIANTS

Consider the following *variants of Chernoff bounds* (weaker but easier to state and to use):

![Formula, read automatically: 1) Pr(X\< (1 −δ)μ) \< e−μδ2](images/a7fc86008978.webp)

2 , 0 \< δ≤1 (Lower tail bound)

![Formula, read automatically: 2) Pr(X\> (1 + δ)μ) \< e−μδ2](images/2ff7d95e6421.webp)

2 , 0 \< δ≤2e−1 (Upper tail bound)

Quoting the professor: you do not have learn by heart, because during an exam they are given by the professor, we do not need to learn them. So, also quoting older Italian notes: in the exam all 3 variants (the normal one and these ones) + Markov’s lemma will be given. Just check the MEGA in case.

#### 12.3 ANALYSIS IN HIGH PROBABILITY OF RANDOMIZED QUICKSORT

(Further readings for this one: here)

As an example of application of Chernoff bounds, we do the analysis of Randomized Quicksort, in which we remember the pivot is chosen at random (possibly, not very far from the median) and partitions the array around the pivot. This random selection of pivots ensures that the algorithm performs well on average, even though the worst-case complexity can be poor. This is a LAS VEGAS algorithm, since it always sorts.

![Image on page 144, not described yet](images/8dccb8291570.webp)

![Formula, read automatically: procedure RandQuickSort(S)](images/692d7ff40cd9.webp)

\|S\| = n, all distinct

![Formula, read automatically: if \|S\| ≤1 then return ⟨S⟩](images/9d26fb67e602.webp)

![Formula, read automatically: p= RANDOM(S) // pick a “pivot” element uniformly at random from S](images/e02d8e5d5fd8.webp)

![Formula, read automatically: S1 = {x∈S s. t. x\< p} // O(n) time](images/996612517dbc.webp)

![Formula, read automatically: S2 = {x∈S s. t. x\> p} // O(n) time](images/2fe29781a28d.webp)

![Formula, read automatically: Z1 = RandQuickSort(S1)](images/1c39a36ff0b7.webp)

![Formula, read automatically: Z2 = RandQuickSort(S2)](images/10d61e135f3a.webp)

![Formula, read automatically: return ⟨Z1, p, Z2⟩](images/9c311a5268d9.webp)

The complexity of RandQuickSort depends on how well the pivot divides the array into two parts. If the pivot is close to the median, the partitions will be well-balanced, leading to efficient sorting.

Suppose p is always the median of S; then

![Formula, read automatically: TRQS(n) = {2TRQS(n 2) + O(n), n\> 1 0, n≤1](images/c8cd8e36ad52.webp)

![Image on page 145, not described yet](images/63f6ca59bd47.webp)

So, basically:

- There are n nodes (excluding leaves associated to ∅) ⇒ ≤n paths root-leaf
- We will show these paths are not so long; using any method (Master theorem or whatever), we get the same height of the tree

![Formula, read automatically: TRQS(n) =Master TℎeoremO(nlog(n))](images/a6f90c556784.webp)

However, p is the median with probability 1 n, which is very low.

(Can we find the median in linear time? Yes, deterministically ⇒ deterministic QS can be done in O(nlog(n), but the algorithm is very complicated, and the hidden constant (from Big O notation) is very high, thus inefficient in practice).

But do we really want exactly the median?

*Intuition*: if the sizes of S1 and S2 are “not too unbalanced”, we should be good. Fortunately, we don’t really need that the random choice hits always the median. We assume the pivot splits the array such that the sizes of the partitions are not too unbalanced.

Let’s try anyway with a loose request for the approximation:

![Formula, read automatically: { 4 n \|S1\| ≤3 \|S2\| ≤3 4 n](images/24c5d09f9c19.webp)

Conversely, note that it holds also, \|S1\| ≥ n 4.

![Formula, read automatically: 4 , \|S2\| ≥ n](images/885996149c4c.webp)

That is, the pivot p chosen from:

![Image on page 146, not described yet](images/d2eab55ff6a1.webp)

Can this be considered good enough for us?

Let’s assume we always choose the pivot in between this range. This can be easily seen via a *recursion tree*. We want to show that the depth of the recursion tree is O(log(n)) with high probability. This means that the height of the tree, representing the number of recursive calls from root to leaf, is logarithmic in the size of the input in the worst case:

![Image on page 146, not described yet](images/a8f3d46eb0df.webp)

![Image on page 146, not described yet](images/a65581248505.webp)

What is going on here? Every choice of the algorithm splits the size in at most 3 4 n, given the chance of an unlucky choice, given the subtrees can be unbalanced and the subinstances can be at most that. The generic event E can be characterized as the “good choice” of the pivot between all the statistically possible choices. So, he good pivot is chosen such that the size of the partitions are at most 3

![Formula, read automatically: 4 n.](images/3c959e50fd2d.webp)

So, calculating the cost of the algorithm:

- Total work at each level is mostly linear, so ≤c∗n
- Depth of the recursion tree = min{integers i s. t. (3 i

![Formula, read automatically: 4) n≤1} = ⌈log4(n)⌉= O(log(n))](images/729b91825a67.webp)

So, continuing: (3 i

![Formula, read automatically: 4) n≤1 ⇔(4) ≤ n⇔(3) ≥n⇔log4 ( 3 3 i 1 4 i 3 3) ≥log4(n) ⇔i≥log4(n) 4 i](images/24e0d2ac4b53.webp)

![Formula, read automatically: ⇒TRQS(n) = O(n log(n))](images/ea69c431a4e7.webp)

By looking at the recursion tree, if such a pivot is always chosen, all the root-leaf paths are no longer that the factor obtained (specifically, log4(n)), given after i success, in S we have ≤(3 i

![Formula, read automatically: 4) n.](images/8c7644eef6a0.webp)

That is, it’s not necessary that S1 and S2 are perfectly balanced. Specifically, we have ≃ n 2 “good” choices for the pivot p.

##### 12.3.1 Analysis

*Hope*: depth of the recursion tree = O(log(n)) w.h.p. That is, all the ≤

![Image on page 147, not described yet](images/a32753666b07.webp)

n distinct root-leaf paths have O(log(n)) length w.h.p. Let’s call the event E = “lucky choice of the pivot”, that is, pivot chosen between the (n 4 + 1)-th order statistic and the (3 4 n)-th order statistic – so, a range around the median point, possibly large. This means the 2 subinstances have size ≤ 3

![Formula, read automatically: 4 n.](images/8226f9e7f079.webp)

(Unrelated, but good to see the point here)

Quoting Wikipedia, we have that In statistics, the ktℎ order statistic of a statistical sample is equal to its ktℎ -smallest value.

![Formula, read automatically: Pr("lucky cℎoice") = 4 n−(n 3 4 + 1) + 1 = 1 n 2](images/9d76eb93eb47.webp)

If I always have success, the paths are no longer than log4 n (because \|S\| after the successes is ≤ 3 3 i n). Fix one root-leaf path P and the following lemma says, “with h.p. the path chosen in short”;

![Formula, read automatically: (4)](images/b0371f149073.webp)

specifically shorter than log (n)”.

![Formula, read automatically: Lemma: Pr (\|P\| \> a∗log4(n)) \< 1 3 n3](images/3271244f9d6d.webp)

![Image on page 147, not described yet](images/173e84744417.webp)

We are trying to find the probability there is at least one big path around the mid value.

If this is true, we’re done, applying the very frequent/very famous following lemma.

*Lemma* (Union bound): for any random events E1, … EK:

![Formula, read automatically: Pr(E1 ∪E2 ∪… ∪Ek) ≤Pr(E1) + Pr(E2) + ⋯+ Pr (Ek)](images/d59af6d0710a.webp)

(the probability of one of the events happening, given they are disjointed, is no more than the original sum). Consider the picture: given all independent events, the probability of the union is no more than the union of all cases.

![Image on page 147, not described yet](images/498bdc4b946c.webp)

In the context of analyzing randomized algorithms with Chernoff bounds, the union bound helps us manage the probability that any one of multiple bad events occurs. This way, we can ensure that our randomized algorithms perform well not just in isolated instances, but across the entire set of possible outcomes.

So, we want to prove the following:

![Formula, read automatically: Pr (all root−leaf patℎs ℎave lengtℎ≤a∗log4(n)) ≥1 −Pr (∃ patℎ\> a∗log4(n)) ≥⋯ 3](images/382ba32a60fc.webp)

![Image on page 148, not described yet](images/cf470ce86fc4.webp)

If the lemma is true, it follows that:

- Given the event Ei= the path pi has length \> a∗log4

![Formula, read automatically: Pr (∃ patℎ\> a∗log4 3](images/c0161604b766.webp)

![Formula, read automatically: ≤∑Pr(Ei) \<lemman∗1 n i=1](images/9de94dd00b01.webp)

![Formula, read automatically: … ≥1 −1 n2](images/96967af66dbc.webp)

⇒TRQS(n) = O(nlog(n)) w.h.p. (basically, all paths are short than the factor, so 1 − 1

![Formula, read automatically: n2)](images/702db7af9830.webp)

It remains to prove the lemma, so to prove that:

![Formula, read automatically: Pr (\|P\| \> a∗log4(n)) \< 1 3 n3](images/a424343f741f.webp)

![Image on page 148, not described yet](images/3e247eb5daea.webp)

Specifically, in words, a fixed path has more than l, as follows:

![Image on page 148, not described yet](images/6fffcf301930.webp)

So in the course of pivot choices, about one out of two times a lucky choice is made. The intuition is that, on average, a path will be no more than twice as long as the shortest possible path. Along a rootto-leaf path, every second node guarantees a 3 4 reduction in the size of the set.

This guarantees a logarithmic number of levels, corresponding to an n(log(n)) algorithm with high probability, a with a pivot choice that can be realized in constant time.

The event E can be characterized as “in the first l= a∗log4(n) nodes of P there have been \< log4(n) lucky choices”. We are studying this specific event:

![Formula, read automatically: - Xi, 1 ≤i≤l= a∗log4(n)](images/c5400945191f.webp)

- Xi= 1 if at the itℎ vertex of P there is a lucky choice of the pivot

![Formula, read automatically: - Pr(Xi= 1) = 1 2 ∀i](images/1b5e0779a710.webp)

- Xi are independent

![Formula, read automatically: l i=1 l i=1 . Given X= ∑ Xi l](images/40faac90a73c.webp)

We want the probability of P(∑ Xi\< log4(n)) to bound X= ∑ Xi i=1 , its 3 expected value is as follows:

![Formula, read automatically: μ= E\[X\] = E\[∑Xi\] = ∑E\[Xi\] = ∑1 2 = a 3 2 = l 2 log4(n) l i=1 i=1 i=1 l l](images/855dafda6687.webp)

Now, let’s apply the following Chernoff bound (the first):

![Formula, read automatically: Pr(X\< (1 −δ)μ) \< e 2 , 0 \< δ≤1 −μδ2](images/7cb892dd5549.webp)

![Formula, read automatically: (1 −δ)μ= log4(n) 3](images/246856fb473c.webp)

![Formula, read automatically: (1 −δ) a 2 log4(n) = log4(n) 3 3](images/d6ca2e960b9b.webp)

One possible choice is a= 8, δ= 3 4, obtained using symbolic analysis and finding the right values to respect the conditions above:

![Image on page 149, not described yet](images/4b5225b96a6a.webp)

We then apply the Chernoff lemma as follows:

![Formula, read automatically: Pr (X\< log4(n)) \< e 3 16 3 −8 4∗log4(n)∗9](images/35e24312a19d.webp)

![Formula, read automatically: = e 3 8 −8 4∗log4(n)∗9](images/5bd2f3a3eaf9.webp)

![Formula, read automatically: \< e 3 −log4(n)](images/cc4ca7384c41.webp)

![Formula, read automatically: = e 3) −ln(n) ln(4](images/e9f69689c544.webp)

![Formula, read automatically: = (e−ln(n))ln (4 1 3)](images/d25e3a36c080.webp)

![Formula, read automatically: = (1 ln(4 ≃3,47 n) 3)](images/54d4e935cf15.webp)

![Formula, read automatically: \< (1 3,47 n3,47) ≃1 n) = ( 1 n3](images/75ba62f67b89.webp)

![Image on page 150, not described yet](images/dcb253097c31.webp)

Or equivalently (left in Italian since it’s mostly a detailed analysis):

![Image on page 150, not described yet](images/ff8bad8b2c80.webp)

![Image on page 150, not described yet](images/4475f1b8e795.webp)

Hence, in high probability, the randomized quicksort recursion tree has a logarithmic number of levels, and each level contributes to the overall work O(n), so in high probability quicksort performs in

![Formula, read automatically: O(n(log(n))) time.](images/8fd4a54c5d9f.webp)

For randomized algorithms, the analysis is decomposed into a series of events that may or may not happen, and then studies the good (or bad) event as a function of these individual elementary events that capture the various choices made by the algorithm.

Deterministic analysis is similar; you break down the algorithm into elementary steps and find what the worst-case sequence is. Rather than the worst case, here one studies the probability of that happening, decomposing the entire computation into a series of events to be composed of each other in a way that uses the known bounds.

(This year, the program ends here – next classes will be only exercises dedicated for the exam.

Information for you to be organized upfront – since no classes were skipped, here this end of program is Half of May, so there’s time to prepare yourself).

#### 12.4 APPLICATIONS OF CHERNOFF BOUNDS

(Note: these two lessons the professor will say “program is over, and we will do lessons dedicated to exercises for the exam”. Point is, this is not entirely true, since these are more of use cases which effectively appeared inside of exams (see here) but is just the same script year by year.

##### 12.4.1 Exit polls

The first to be analyzed here is exit polls: approximate the percentage (%) of voters that in an election voted for one of the available options, without counting all votes. More generally, as noted here, this can be applied to sampling/polling cases.

How does it work?

- Some votes are drawn at random, which will go to represent the approximate solution - The idea is that *enough* votes should be drawn
- Which assures me the goodness of the solution w.h.p.

![Image on page 151, not described yet](images/ebd52bb70f6d.webp)

One urn U (container) with n balls (which represent parties), both white and black.

*Goal*: approximate the true value of white balls α∗n.

*Assumption*: we know that there are αmin∗n white balls (we have to assume it for certain, because it is difficult to approximate w.h.p. a very improbable event). That is why, on small parties, we get the % that is given to exit polls much more wrong.

To determine α:

- With a *deterministic* algorithm (exact), the complexity is Ω(n)
- With a *randomized approximated* algorithm, the complexity if O(log(n))
- And that’s why we can do exit polls!

The algorithm will output a quantity (estimate) β such that Pr (\|β−α\| \> ε) is very low (and so to α determine the number of samples k to ensure estimate β is close to α with high probability):

![Formula, read automatically: - \|β−α\|](images/af5cbaab7ce9.webp)

α is the *relative error* – measure of difference between approximate value and true value - ε is the *confidence threshold* – predetermined probability level defining the minimum acceptable likelihood for the event to be considered significant or true

- an example of very low value is e.g., \< 1

![Formula, read automatically: n2.](images/fb4dc610986c.webp)

*Note*: it’s a randomized approximation scheme. The smaller ε is, the longer it will take the algorithm, because it increases the number of extractions that will be necessary to do.

![Formula, read automatically: APPROXIMATE\_α (U, ε, αmin)](images/d13a2fc1d8a9.webp)

![Formula, read automatically: n= \|U\| // balls present](images/cbfdbc0ab06d.webp)

![Formula, read automatically: k= f(n, ε, αmin) // n° of extractions to be determined in tℎe analysis](images/c6162b7169d0.webp)

![Formula, read automatically: x= 0](images/01a0c213e3e8.webp)

![Formula, read automatically: repeat k times](images/00b5e79d5b5c.webp)

![Formula, read automatically: p= RANDOM(U)](images/cb7b5540bf57.webp)

![Formula, read automatically: if color(p) = wℎite then x+ +](images/2ef68ac00dae.webp)

![Formula, read automatically: return k x](images/a41d9f7640b6.webp)

↓ β (value which approximates α)

Note that these are extractions with reintroduction, whereas in exit polls the extractions are without reintroduction. This only improves the approximation of the algorithm because the extractions without reintroduction are always worse because they have greater variance.

So, to summarize:

- Use Chernoff bounds to determine the number of extractions k needed to guarantee that the estimate x k is close to p with high probability

Complexity is (very fast dependent on the number of samples) → O(k).

Main question: “What’s the value of k that guarantees the high probability”?

- k indicator random variables
- Xi= 1 if the itℎ extracted ball is white (of course, 0 otherwise)
- Pr(Xi= 1) = α (the parameter is not known, fraction voting basically)

![Formula, read automatically: - X= ∑ Xi k](images/9dde67e8c836.webp)

i=1 , which is the n° of extracted white balls (estimate)

![Formula, read automatically: - μ= E\[X\] = E\[∑ Xi\] k k i=1 = ∑ E\[Xi\] = kα i=1](images/bed1d7d415e6.webp)

*Event*: (written in the form of approximate Chernoff bound - represents the case where our estimate β (which is x k) differs from the true value α by more than a relative error ε.

![Formula, read automatically: " \> ε" = " k−α\| \> ε" \|β−α\| \|X α α](images/b056cb434deb.webp)

![Formula, read automatically: = " \> ε" \|x−αk\| αk](images/b46e24c354cb.webp)

After isolating the expected value, we’ll use this Chernoff bound:

![Formula, read automatically: Pr(\|X−μ\| \> εμ) \< 2e 2 , 0 \< ε≤1 −με](images/68587e8ea6e3.webp)

![Image on page 152, not described yet](images/b86324b280b6.webp)

*Issue*: α is unknown ⇒ use αmin instead (so, it’s a lower bound for α and so ⇒ use amin≤α).

![Formula, read automatically: 2e 2 ≤2e 2 −kαε2 −kαminε2 →k= 2 n2](images/542e4c8cfbc1.webp)

(the previous has to become \< 1 n).

Then, algebraic operations and solving from k:

![Formula, read automatically: −kαminε2 = −ln(n2) →e−ln(n2) = 1 αminε2 = 4 ln(n) ε2 2 n2 ⇒k= 2 ln(n2) αminε2 O(log(n))](images/f7eadaf5c59e.webp)

![Formula, read automatically: 2e 2 ≤2e 2 −kαε2 −kαminε2 = 2e−ln(n2) = 2 n (for n\> 2) n2 \< 1](images/87a40f8b49e4.webp)

(if k↑ I get 1 nd with d\> 1; here, k is chosen so to remove parameters different from n to add then a log(n)ω so to obtain something like e−log(nω), which is equal to n−ω= 1

![Formula, read automatically: nω)](images/2d6510398f5b.webp)

So, we exponentially decreased the complexity of the deterministic algorithm maintaining a relative margin of error which w.h.p. is very small.

##### 12.4.2 Load balancing

The problem is also called “balls-and-bins” and it can be described as follows:

![Image on page 153, not described yet](images/b23c9d905b21.webp)

- n servers
- n jobs/requests, that arrive one by one

There are some *issues* however:

- Distributed environment, so no central control
- Limited information, where we don’t know the servers’ loads (latency)

*Goal*: minimize max load over the n servers (side note: as before, this can be found on page 7 here).

*Simple algorithm*: assign each job to a server chosen uniformly at random.

- This is definitely more efficient than maintaining some state and/or statistics, which might cause slight delays – the policy is simple and lightweight

Does it work? The *general model* to be followed here is the “balls-and-bins” – classic CS problem of assigning m balls into n boxes/bins considering problem like this one or even hashing and fair cakecutting (yeah, that’s a thing) – so:

- Consider a fixed process (which in RQS meant considering a fixed root-leaf path) then make the analysis for that single element
- Apply a union bound (bound on the union probability of events) to obtain the probability whatever processor having a high load is very low

*Theorem (famous result)*: if n inputs are assigned uniformly at random to n servers, then with probability ≥1 − 1 n every server has ≤ 3 ln(n) ln(ln(n)) requests, assuming sufficiently high n.

*Side note*: Given I am not content with “famous result” now knowing where this comes from, it’s from the balls and bins model but also a problem called “coupon’s collector”, which you can see here.

*Proof*:

- Consider a fixed server
- Xi= 1 if the itℎ job/request gets assigned to that server (one for every request)

![Formula, read automatically: • Pr(Xi= 1) = 1 n](images/383d6ee90576.webp)

- Xi’s are independent

![Formula, read automatically: • X= ∑ Xi n](images/226966535ba8.webp)

i=1 = load of that server (quality to be analyzed)

![Formula, read automatically: • μ= E\[X\] = ∑ E\[Xi\] = n∗ 1](images/a7997aeb064e.webp)

![Formula, read automatically: n i=1](images/3e65e6926df6.webp)

n= 1 = average number of requests of a server

Now, we will study X in high probability. We’ll use the following (Chernoff lemma in original version, so the strongest version. If we apply the weaker ones, we obtain only a single ln factor, this does a tight approximation):

![Formula, read automatically: Pr(X\> (1 + δ)μ) \< ((1 + δ)1+δ ) (eδ) μ](images/296576d04220.webp)

![Formula, read automatically: 3 ln(n) 3 ln(n) ln(ln(n)) ⇒δ= ln(ln(n)) −1](images/6169eff9aac1.webp)

What we want to claim exactly is that the probability of a server exceeding the specified load is at most 1 n2. Here, we apply the substitutions necessary for Chernoff bounds, using logarithmic/exponential properties:

![Formula, read automatically: eδ (1 + δ)(1+δ) ≤? 1 n2](images/bacca2b6bae6.webp)

⇕ (take logs of both sides)

![Formula, read automatically: δ−(1 + δ) ln(1 + δ) ≤−2 ln(n)](images/8824f41463c4.webp)

![Formula, read automatically: 3 ln(n) ln(ln(n)) ln ( 3 ln(n) ln(ln(n)) −1 −3 ln(n) ln(ln(n))) ≤−2ln (n)](images/cc8a3c3bf1c6.webp)

![Formula, read automatically: 3 ln(n) ln(ln(n)) −1 − ln(ln(n)) (ln(3) + ln(ln(n)) −ln(ln(ln(n)))) ≤−2ln (n) 3](images/0f81b8863d22.webp)

![Formula, read automatically: 3 ln(n) 1 3 ln(ln(n)) − ln(n) − ln(ln(n)) −3 + 3 ln(ln(ln(n))) ≤−2 ln(ln(n))](images/a0aac2ad2b97.webp)

⇕ n sufficiently high

![Formula, read automatically: O(1) + O(1) + O(1) −3 + O(1) ≤−2 ✔](images/09f361f9c016.webp)

(In words: the load is at most is definitely the quantity in high probability, so \< 1

![Formula, read automatically: n2)](images/35207d96f9de.webp)

Now, let’s apply the union bound (which allows to sum up for all the probabilities for every server and checks the probability of any server being overloaded is very low) to see that the same is true for every server simultaneously:

Ei= the itℎ server gets more than 3 ln(n)

![Formula, read automatically: ln(ln(n)) requests](images/dc10d799a78a.webp)

![Formula, read automatically: Pr (∃ server tℎat gets more tℎat 3 ln(n) ln(ln(n)) requests) = Pr (⋃Ei) ≤union bound∑Pr(Ei) = n∗1 n n2 = 1 n i=1 n i=1](images/f6d3b5e62fc3.webp)

![Formula, read automatically: ln(ln(n)) jobs is \> 1 − 1](images/bbe986dfb3cb.webp)

In other words, the probability that no server gets more than 3 ln(n) n.

(Consider in past notes, 3 ln(n) log(n)

![Formula, read automatically: ln(ln(n)) = θ(log(log(n))))](images/c89381c95d08.webp)

Two notes in the end:

- It can be shown to be tight: some server gets Ω( log(n)

![Formula, read automatically: log(log(n))) requests)](images/26d811edcef4.webp)

- Improved algorithm: choose 2 servers at random and assign the request to the least loaded → max load drops to O(log (log(n))!

The first one was present in Lecture 23 of 2022-2023, for the sake of completeness (and craziness, I’d say), I’ll add it here anyway. This uses the original version of Chernoff lemma:

![Formula, read automatically: Pr(X\> (1 + δ)μ) \< ((1 + δ)1+δ ) (eδ) μ](images/296576d04220.webp)

call (1 + δ) = c, then:

![Formula, read automatically: Pr(X\> c) \< ec−1 \< (e c c c)](images/f6191ffb120f.webp)

![Formula, read automatically: c= eγ(n) →(e c γ(n)) γ(n)) c) = ( 1 eγ(n) \< ( 1 2γ(n)](images/d6b784a19d0b.webp)

It holds that γ(n)γ(n) = n⇔γ(n) = θ( log(n)

![Formula, read automatically: log(log(n))), then:](images/fc17b4ab0ef1.webp)

![Formula, read automatically: Pr (X\> θ(log(log(n)))) \< γ(n)−2γ(n) = (γ(n)γ(n))−2 = n−2 = 1 log(n) n2](images/9198fbfe3f63.webp)

Applying the union bound:

Ei= the itℎ server gets more than θ( log(n)

![Formula, read automatically: log(log(n))) jobs](images/b591362a2263.webp)

![Formula, read automatically: Pr (∃ server tℎat gets more tℎan θ(log(log(n))) jobs) = Pr (⋃Ei) ≤Union Bound ∑Pr(Ei) log(n) n i=1 n i=1](images/bc755b332dc7.webp)

![Formula, read automatically: = n∗1 n n2 = 1](images/1327c37c362b.webp)

In other words, the probability that no server gets more than 3 ln(n)

![Formula, read automatically: ln(ln(n)) jobs is \> 1 − 1](images/d1b241d457d8.webp)

n.

### 13 LAST LESSON - EXERCISES

(This lesson represents an example of exercises for the exam; I suggest to just reference to what is present here. Delving into past material, he proposed the same algorithm every year up to 22/23 but this year, so 23/24, he actually showed something different. For the sake of completeness, I showed here also the previous years example of exam exercise, present since 19/20, first year of this course) This is the last class of the course. On the exam itself:

- Written test → 2 hours
- 2 parts
- Theory questions (to verify that you know the program)
- 3 theory questions (∼4 points each)
- Problem solving (you must also to be able to solve new problems)
- 2 problems (∼10 points each)
- See Moodle for some examples (last year first exams and generic exercises)

#### 13.1 ALTERNATIVE 2-APPROX ALGORITHM FOR VERTEX COVER

Exercise

*Consider the following algorithm for Vertex Cover:*

- *run DFS from an arbitrary vertex of* G
- *return all the non-leaf vertices of the DFS tree*

*1) Show that this algorithm returns a Vertex Cover*

*2) Show that this algorithm is a 2-approx algorithm for Vertex Cover (Hint: show a large enough* *matching in the DFS tree)*

*3) Show a lower bound of* 2 *to the approximation factor of this algorithm*

Solution (Obviously, every vertex is covered. The question is: “Am I really covering all of the edges?”. Basically, no edge can be in between of the two leaves)

1) The parents of the leaves cover all the edges left uncovered by the leaves of the DFS tree.

2) Let’s help us with a picture and depict the DFS tree like the following. Let’s try

![Image on page 156, not described yet](images/d348b3215616.webp)

to get some large cover V′. We try to find some matching M taking all the vertices I can possibly get.

This is done level by level, adding as many edges as possible. This allows to construct a relatively large matching inside of the DFS tree. The matching can be considered maximal since it cannot be extended.

![Image on page 157, not described yet](images/389feb0377af.webp)

Let r be the root, choose one child v and add (r, u) to the matching M. Then, for every level i≥1 consider all vertices v not endpoints of any edge of M; choose a child u and add (v, u) to M. Then, repeat this process up to the leaves.

a) Upper bound to the cost of V′ (which is our solution, greedy choice made by us)

By construction, M matches all the vertices of V′ and since each of such edges has at most 2 endpoints in V′, we can write:

![Formula, read automatically: \|V′\| ≤2\|M\|](images/d39e33755674.webp)

b) Lower bound to the cost of V∗= OPT (which is the optimal solution, selected by the algorithm: VC with min amount of vertices) ∀ matching M of G, \|V∗\| ≥\|M\| (size of V∗ is at least the size of M).

(this happens because if M is a matching ⇒ in any vertex cover, in particular V∗ there must be ≥1 vertex ∀ edge of M – seen before in this course)

Putting these inequalities together, we have:

![Formula, read automatically: ⇒\|V′\| ≤2\|M\| ≤2\|V∗\|](images/56e6bf54dd3d.webp)

3) Show that the 2-factor is tight.

Consider a graph of 3 vertices. You run the DFS from the top vertex. Then, V′ is the one which chooses two vertices, but OPT (V∗) is one.

![Image on page 157, not described yet](images/de1af51a38b5.webp)

A more general example is the *star graph*, having DFS starting from a leaf.

#### 13.2 SINGLE-LINKAGE CLUSTERING

We define the *clustering* as follows: given a set X of n data points, partition them into “coherent groups” (called clusters) of “similar points” (basically, subsets of similar points).

We define a similarity functionf as follows: it assigns to each pairs of data points a real number that specifies their “similarity” (takes in input two points and tells how similar they are). Consider the following: the smallest f = most similar points.

*Goal*: a k−clustering = partition data points into k non-empty clusters.

*Single-linkage clustering*: at the beginning, every data point is in its own cluster; then, successively merge the two clusters containing the most similar pair of points belonging to different clusters, until k clusters remain.

Exercise: Give a fast implementation of single-linkage clustering.

*Idea*: Hey, this is Kruskal’s algorithm (stopped early) – in class, people had the intuition of using Union- Find sets, so to merge progressively clusters using that. This is the right way to think about it.

1) Define a complete graph G= (X, E) with a vertex set X and one edge (x, y) ∈E of weight f(x, y) for each pair of vertices x, y∈X.

2) Run Kruskal’s algorithm on G until the solution T contains n−k edges (or, equivalently, until k connected components remain).

3) Compute the connected components of (X, T) and return the corresponding partition of X Complexity: O(n2 log(n))

#### 13.3 MAXIMAL MATCHING

Now, I will consider here for notes completion the approximation algorithm that was done in other years (basically each year since 2020-2021 up to 2022-2023, also found in existing video-lessons).

Exercise (matching – maximal/maximum matching)

Given a graph G= (V, E), recall that a matching M⊆E is a subset of edges that do not share vertices. We want to compute a matching of maximum size (that is, containing as many edges as possible).

There exist polynomial-time algorithms, but those are slow/complicated. Consider the following simple algorithm:

![Formula, read automatically: GREEDY\_MATCHING(G)](images/e5eeace5e587.webp)

![Formula, read automatically: m= \|E\|](images/3a61dc632e1b.webp)

![Formula, read automatically: M= ∅](images/aad6ef964115.webp)

![Formula, read automatically: let E= {e1, e2, … , em}](images/3eacfe8e108d.webp)

![Formula, read automatically: for i= 1 to m do:](images/4bc07b731dba.webp)

![Formula, read automatically: if ∀e∈M e∩ei= ∅ then](images/324ca295a257.webp)

![Formula, read automatically: M= M∪{ei}](images/03617e82e4bf.webp)

![Formula, read automatically: return M](images/e08a0edd5aca.webp)

Observation: this algorithm returns a maximal (≠ maximum) matching → it can’t be augmented 1) Give a graph G for which GREEDY\_MATCHING returns a solution with half the edges of an optimal solution. The following is an example (build it as small as possible).

Basically, it’s asking for a tight approximation, which is for the maximization problem. So, we’d have here \|M∗\|

![Formula, read automatically: \|M′\| = 2.](images/d0f8a6819fb5.webp)

![Image on page 159, not described yet](images/ea02db1323ce.webp)

2) Prove that GREEDY\_MATCHING is a 2-approximation algorithm (Hint: reason by contradiction – in past years when it was proposed in the Italian version of this course, it says “reason by contradiction starting from the hypothesis the matching returned by the algorithm has less the the half of the edges of the maximum cardinality).

Observe GREEDY\_MATCHING returns a maximal matching: infact, ∀e∈M, M∪{e} is not a matching (otherwise, it would have been added to M). The algorithm continues to add more edges; the contradiction arises from the fact the algorithm has few edges and so the algorithm has not many edges to build a maximal matching and this is absurd, since is true by construction.

![Image on page 159, not described yet](images/5b93f71cf2b4.webp)

![Image on page 159, not described yet](images/12fed6b96908.webp)

Clearly, \|M\| ≤\|M∗\| (edges are less than the optimal solution). We need to show \|M\| ≥ \|M∗\| 2 .

![Image on page 159, not described yet](images/a0e5e7a66f6a.webp)

Suppose, by contradiction, that \|M\| \< \|M∗\| 2 edges. So, the edges of M cover at most 2\|M\| \< \|M∗\| vertices ⇒ ∃ edge of M∗ that does not cover any vertex covered by edges of M (without intersection with M edges) ⇒ that edge(s) can be added to M, we call obtain a matching again: contradiction, given M is a maximal matching.

### 14 EXAMS AND OLDER EXERCISES

In this section, all exams available (at the time of this writing) will be discussed with possible solutions + some additional exercises found within past editions of the course, which can be further helpful.

*Honest advice*: his “problem solving” part is more than enough covered knowing the theory and his exercises very well/perfectly since, as you will see, he will only ask variants of things done or showed exactly in that way in the theory like the question and keep an eye to hints. Do not look anywhere else for this exam and waste your time (actually, very few exercises of CLRS for Problem Solving part can be helpful/served as inspiration here), apart from existing exercises and exams.

#### 14.1 CHERNOFF BOUNDS AND HOW TO USE THEM

Chernoff Bounds are a set of powerful techniques used to provide tight bounds on the tail probabilities of sums of independent random variables.

- They are particularly useful for assessing the likelihood that the sum deviates significantly from its expected value
- Unlike simpler bounds like Markov's, Chernoff bounds take advantage of the distribution's specific characteristics to offer sharper estimates, especially useful for understanding the decay of tail probabilities exponentially fast

Consider the following footprint exercise:

![Image on page 160, not described yet](images/b148b8c734b4.webp)

What is important in this set of exercises is the set of following steps (always like this):

- Characterize the event Xi (dependent on the type of problem you are dealing with)
- And find the probability of success
- Characterize the expected value μ
- Use it to find δ
- Apply the bound given by the exercise

Consider we are usually bounding a precise value: apart from some *strange* cases, normally you have to get exactly the number given by the exercise.

So, here, we have to first consider Xi. We know they are independent. Now, we simply need to find the expected value. We already have here the probabilty of success given by Pr(Xi= 1) = 1 4e. This applies for alln events since they are independent so:

![Formula, read automatically: μ= E\[X\] = E\[∑E\[Xi\] = n∗1 4e= n 4e i=1](images/ec4f58c81a45.webp)

Now, we find δ and this is done according to value we have to bound, given by the exercise or explicitly told here like n 2:

![Formula, read automatically: (1 + δ)μ= n 2 (1 + δ) n 2 4e= n (1 + δ) n 2e= n](images/a2a14a4487fa.webp)

![Formula, read automatically: (1 + δ)n= 2e(n)](images/1b049820c90a.webp)

![Formula, read automatically: (1 + δ) = 2e](images/2e025a14f886.webp)

![Formula, read automatically: δ= 2e−1](images/c76572f51493.webp)

Now that we found δ, let’s plug it in back in the original bound:

![Formula, read automatically: Pr(1 + δ) μ\< ((1 + δ)(1+δ)) (eδ) μ](images/55822df124e9.webp)

![Formula, read automatically: = Pr (X\> (1 + 2e−1) n 4e) ≤](images/7a89828b62bd.webp)

![Formula, read automatically: ≤((1 + 2e−1)(1+2e−1)) e2e−1 4e n](images/62cc1fba85dc.webp)

![Formula, read automatically: ≤( e2e−1 4e (2e)(2e)) n](images/4d192b47e7e9.webp)

![Formula, read automatically: ≤( e2e∗e−1 4e 22e∗(e2e)) n](images/8db71e75c6c0.webp)

![Formula, read automatically: ≤(1 4e 22e) e) ∗( 1 n 4e n](images/fdcf9c591583.webp)

![Formula, read automatically: ≤( 1 n 2e n e−4e) ∗( 1 ) 24e](images/177dd9f1723b.webp)

![Formula, read automatically: ≤( 1 n n e−4e) ∗( 11) 22](images/7cd9915850b4.webp)

![Formula, read automatically: ≤( 1 n e−4e) ∗( 1 )n √2](images/73e462fa3f4e.webp)

To infinity, it dominates the second factor, so we’d have ( 1 n

![Formula, read automatically: √2)](images/c656de71d397.webp)

![Image on page 162, not described yet](images/307af8fb6e70.webp)

![Image on page 162, not described yet](images/8e39f11f1769.webp)

b) Kruskal: sort by weight in ascending order, then select edges: {e, f}, {e, d}, {a, b}, {d, c}, {a, d} c) Prim: start from a source vertex then grow a spanning tree from there:

![Formula, read automatically: {a, b}, {a, d}, {d, e}, {e, f}, {c, d}](images/6fe6c97498fe.webp)

Alternatively, a better graph here:

![Image on page 162, not described yet](images/9a528c434d0d.webp)

![Image on page 163, not described yet](images/302dcf3391d0.webp)

Set cover is an optimization problem that models many problems requiring resources to be allocated. It aims to find the least number of subsets that cover some universal set.

Its inputs are:

- I= (X, F) = instance of the set covering problem
- X= set of elements of any kind, called “universe”

![Formula, read automatically: - F⊆{S: S⊆X} = B(X)](images/9c1521b90945.webp)

a. B stands for “Boolean”: set of all subsets of X

There is a constraint that needs to be always respected: ∀x∈X, ∃ S∈F: x∈S i.e., “F covers X” Optimization problem: (smallest subset of F having its members covering all X) → find F′ ⊆F s.t.

3) F′ covers X

![Formula, read automatically: 4) min \|F′\|](images/5025d249fa3c.webp)

*Example*:

![Formula, read automatically: X= {1,2,3,4,5}](images/815e2dda5287.webp)

![Formula, read automatically: F= {{1,2,3}, {2,4}, {3,4}, {4,5}}](images/4eac9965af01.webp)

![Formula, read automatically: ⇒ F∗= {{1,2,3}, {4,5}}](images/500a2e0fe35f.webp)

The greedy method works by picking at each stage, the set S that covers the greatest number of remaining elements that are uncovered:

- choose the subset that contains the largest number of uncovered elements
- remove from X those covered elements
- repeat until X= ∅

![Formula, read automatically: Approx\_Set\_Cover(X, F)](images/0ebf8fb73b2d.webp)

![Formula, read automatically: U= X](images/cc664d10e9c1.webp)

![Formula, read automatically: F′ = ∅ // solution](images/49d69e211bc5.webp)

![Formula, read automatically: while U≠∅: do](images/eadfd7c675c1.webp)

![Formula, read automatically: // take tℎe set of F covering as many elements as possible](images/377fb2ccffa6.webp)

![Formula, read automatically: let S∈F= \|S∩U\| = max{\|S′ ∩U\|} S′∈F](images/e8bab35c6c48.webp)

![Formula, read automatically: U←U∖S // update tℎe list of available elements, removing tℎose from S](images/7a38e53f0856.webp)

![Formula, read automatically: F←F∖{S} // remove tℎe sets already considered inside of F](images/17df2172afb2.webp)

![Formula, read automatically: F′ ←F′ ∪{S}](images/e399542b09b4.webp)

![Formula, read automatically: return F′](images/aadf32a4541d.webp)

![Image on page 164, not described yet](images/a1d10cc4ab13.webp)

![Formula, read automatically: (a) O(m\|f∗\|)](images/7bffca0207d2.webp)

![Formula, read automatically: (b) O(n3)](images/4fe74b0be15d.webp)

(c) NP-hard

![Formula, read automatically: (d) O(n∗m)](images/0467361042e9.webp)

![Image on page 164, not described yet](images/df1ba7607723.webp)

The most similar problem is Set Cover; given a universe U and a collection of subsets S1, S2, … Sn of U, the goal is to find the smallest number of subsets such that every element in U is covered by at least one of the selected subsets. A reference for this specific reduction can be also found here.

To do the reduction:

- Take an instance of Set Cover and use the same universe U with subsets S1, S2, … Sn for the maximum coverage problem

Specifically:

![Image on page 164, not described yet](images/33a4dd6398b8.webp)

The reduction process would work as follows:

- Use the universe U from Set Cover as universe X for Maximum Coverage (X= U) - For any given k representing the number of subsets, use the same subsets S1, S2, … Sn, this is the size of the optimal solution for Set Cover and Maximum Coverage alike
- If Maximum Coverage can be solved in poly-time for any k, by trying all possible k from 1 to m, we can determine the smallest k such that the maximum coverage is \|U\| - Evaluate Maximum Coverage for all possible values of k from 1 to m

To prove this is correct:

- if Set Cover has a solution for some k, it means the k subsets cover the entire universe U and applying this to Maximum Coverage will yield full coverage of U for the selected k, showing the maximum coverage is \|U\|; infact, this ensures the optimal selection of the correct number of subsets so to achieve the correct solution with respect to the number of elements of Coverage, ensuring a good enough cover for size k
- if Maximum Coverage can be solved efficiently for any k, this means we can iterate through the subsets k= 1 to m (where m is the number of subsets). The smallest k that results in Maximum Coverage equaling \|U\| corresponds to the smallest k solving Set Cover a. Since the problem itself is NP-Hard, the ability to solve it using MCP implies that MCP must also be NP-hard, since we can check and evaluate Maximum Coverage for each subset k up to m and this happens since ∀k up to m we check if the coverage equals \|U\| and take the smallest one

This proof clearly shows how a polynomial-time solution to Maximum Coverage would enable a polynomial-time solution to Set Cover, establishing the NP-hardness of Maximum Coverage through reduction defined precisely.

**Exercise 2 (10 points) - (not actually sure on the text, this was reconstructed)**

Part 1:

Given a randomized Monte Carlo problem with complexity in the worst-case T(n) and failure probability ϵ∈(0,1), and a deterministic algorithm to check the correctness of the solution in constant time O(1), transform the Monte Carlo algorithm into a Las Vegas algorithm.

Part 2:

Prove that the complexity of the resulting Las Vegas algorithm is T(n) in the worst case.

Given:

- A randomized Monte Carlo algorithm with worst-case complexity T(n) and failure probability ϵ∈(0,1).
- A deterministic algorithm for verifying the correctness of the solution in constant time O(1).

To transform the Monte Carlo algorithm into a Las Vegas algorithm:

1. Run the Monte Carlo algorithm to obtain a solution.

2. Use the deterministic verification algorithm to check the correctness of the solution.

- If the solution is correct, return the solution and terminate the algorithm.
- If the solution is incorrect, go back to step 1 and repeat the process.

The resulting algorithm is a Las Vegas algorithm because it always returns a correct solution, albeit with a variable running time.

2)

Let's analyze the expected running time of the Las Vegas algorithm:

- The probability of the Monte Carlo algorithm succeeding in a single iteration is (1 - ϵ).
- The expected number of iterations until a correct solution is found is 1 / (1 - ϵ).
- This is because the number of iterations follows a geometric distribution with success probability (1 - ϵ).

Now, let's calculate the expected running time:

- Each iteration of the Las Vegas algorithm consists of:
- Running the Monte Carlo algorithm, which takes T(n) time.
- Verifying the solution, which takes O(1) time.
- The expected running time is the product of the expected number of iterations and the time per iteration:
- Expected running time = (1 / (1 - ϵ)) \* (T(n) + O(1))
- Simplifying the expression, we get:
- Expected running time = (1 / (1 - ϵ)) \* T(n) + (1 / (1 - ϵ)) \* O(1)

Since ϵ is a constant (independent of n), (1 / (1 - ϵ)) is also a constant. Therefore:

- (1 / (1 - ϵ)) \* T(n) = Θ(T(n))
- (1 / (1 - ϵ)) \* O(1) = O(1)

The expected running time of the Las Vegas algorithm is Θ(T(n)) + O(1) = Θ(T(n)).

Thus, we have proven that the complexity of the resulting Las Vegas algorithm is T(n), the same as the worst-case complexity of the original Monte Carlo algorithm.

![Image on page 168, not described yet](images/50b3bde3356f.webp)

![Image on page 168, not described yet](images/010cab6e09ca.webp)

![Image on page 168, not described yet](images/df74933c5780.webp)

Problem Definitions:

- Hamiltonian Circuit (HC):
- Input: An undirected graph G = (V, E)
- Question: Does G contain a cycle that visits each vertex exactly once?
- Traveling Salesperson Problem (TSP):
- Input: A complete weighted graph G' = (V', E') and a target cost k
- Question: Is there a tour (cycle visiting all vertices once) with total cost ≤ k?

The reduction would work this way: Given an instance of HC with graph G = (V, E), we construct an instance of TSP as follows: a) Let V' = V (same set of vertices) b) Create a complete graph G' = (V', E') where:

- If (u, v) ∈ E, set weight w(u, v) = 1
- If (u, v) ∉ E, set weight w(u, v) = 2 c) Set the target cost k = \|V\|

For the proof, we need to show that G has a Hamiltonian circuit if and only if G' has a tour with cost ≤ \|V\|. (⇒) If G has a Hamiltonian circuit:

- This circuit uses \|V\| edges from E
- In G', these edges all have weight 1
- Therefore, there's a tour in G' with total cost \|V\| (⇐) If G' has a tour with cost ≤ \|V\|:
- The tour must use exactly \|V\| edges (as it visits all vertices once)
- For the cost to be ≤ \|V\|, all edges must have weight 1
- Edges with weight 1 in G' correspond to edges in G
- Therefore, this tour corresponds to a Hamiltonian circuit in G

This is done in polynomial-time as reduction, since:

- Creating G' requires checking each pair of vertices once: O(\|V\|²)
- Setting edge weights is constant time per edge: O(1)
- Total time complexity: O(\|V\|²)

In conclusion: Since HC is NP-complete, and we've shown a polynomial-time reduction from HC to TSP, we can conclude that TSP is NP-hard.

![Image on page 169, not described yet](images/eb9368814647.webp)

The Metric Traveling Salesperson Problem (Metric TSP) is a special case of the general TSP where the distances between cities satisfy the triangle inequality. Formally:

- Input: A complete, undirected graph G = (V, E) where V is the set of vertices (cities) and E is the set of edges (connections between cities). Each edge (u, v) has a non-negative weight w(u, v) representing the distance between cities u and v.
- The weights satisfy the triangle inequality: For any three vertices u, v, and w, w(u, v) ≤ w(u, w) + w(w, v).
- Goal: Find the shortest tour that visits each city exactly once and returns to the starting city.

2-Approximation Algorithm:

The 2-approximation algorithm for Metric TSP seen in class is as follows:

1. Compute a Minimum Spanning Tree (MST) T of the graph G.

2. Perform a depth-first search (DFS) traversal of T, listing vertices in the order they are visited.

3. Construct a Hamiltonian cycle H by following the order of vertices from the DFS traversal, but skipping any vertices that have already been visited.

4. Return H as the approximate solution.

This algorithm guarantees a tour with total weight at most twice the weight of the optimal tour. The approximation factor of 2 is derived from:

- The weight of the MST is a lower bound on the optimal TSP tour.
- The DFS traversal of the MST visits each edge twice.
- Shortcutting (skipping repeated vertices) can only decrease the tour length due to the triangle inequality.

This algorithm is efficient, running in O(n^2) time for a graph with n vertices, as computing the MST and performing DFS can both be done in O(n^2) time for a complete graph.

![Image on page 170, not described yet](images/0e87425dfc4e.webp)

To solve this problem, we reference minimum spanning tree algorithms, particularly Kruskal's algorithm and its efficient implementation using the Union-Find data structure.

(a) When all edges have weight 1:

In this case, any spanning tree will be a minimum spanning tree, since all spanning trees will have the same total weight of n-1 (where n is the number of vertices). We can use a simple breadth-first search (BFS) or depth-first search (DFS) to find a spanning tree in O(m) time, where m is the number of edges.

Algorithm:

1. Choose an arbitrary starting vertex s.

2. Perform a BFS or DFS from s, keeping track of the edges used to discover new vertices.

3. The set of edges used forms a minimum spanning tree.

Analysis:

- Time complexity: O(m) - we visit each edge at most once.
- Space complexity: O(n) - for the queue or stack used in BFS/DFS.

(b) When edges have weights 1 or 2:

For this case, we can modify Kruskal's algorithm to run in O(m) time by exploiting the fact that there are only two possible edge weights.

Algorithm:

1. Partition the edges into two sets: E1 (edges with weight 1) and E2 (edges with weight 2).

2. Initialize a Union-Find data structure for the vertices.

3. Process all edges in E1 first:

- For each edge (u,v) in E1:
- If Find(u) ≠ Find(v):
- Add (u,v) to the MST
- Union(u,v)

4. If the MST is not complete, process edges in E2:

- For each edge (u,v) in E2:
- If Find(u) ≠ Find(v):
- Add (u,v) to the MST
- Union(u,v)

This algorithm ensures we use as many weight-1 edges as possible before using any weight-2 edges, thus guaranteeing a minimum spanning tree. The O(m) time complexity is achieved by avoiding the need to sort edges, which is typically required in Kruskal's algorithm.

![Image on page 171, not described yet](images/f0f66d9bd96c.webp)

Here, we use Karger since the hint uses that inequality and the only point in the program we saw that is exactly that analysis – so, that’s why we use that in place of a “normal” Chernoff Bound.

Characterize the event of getting a probability *at least* 1 n using Karger’s analysis; run different times the analysis and fix a constant d, d\> 0:

![Formula, read automatically: Pr (X\> 1 nd n) \> 1](images/7cacfa517dbf.webp)

Since the probability is at least 1 n, so we characterize using Karger. Here, we will characterize the probability of failure (the complement with respect to the previous, so 1 − 1 n, running k times to reduce the error probability.

We want to find a value for k such that Pr(1 − 1 k 1 n) ≤ nd. In this case, it’s standard the use of this inequality:

![Formula, read automatically: (1 + x y y) ≤ex, y≥1, y≥x](images/325a28c805df.webp)

This inequality is derived from the exponential function and the binomial expansion. It represents an upper bound on the expression (1 + x y y) , showing that it grows slower than ex.

Now, we use Karger’s analysis, in place of using k= n2 we use k= n and everything comes naturally.

By choosing k= dnln (n) it follows that (it holds d= 1 coming from Karger):

![Formula, read automatically: (1 − n) 1 k=n ≤e−1 = 1](images/e631e3c07838.webp)

e→ is not in the form 1 nd

Recall the following from the Karger analysis (choice of k and rest of reasoning is that):

![Formula, read automatically: e−ln(nd) = 1 nd](images/eadb292ff69d.webp)

Continuing using Karger and the inequality:

![Formula, read automatically: ((1 −1 n ln(nd) n) n) ) = (1 −1 nln(n)](images/ae0507e6fffd.webp)

Let’s wrap up:

![Formula, read automatically: (1 −1 k=nln(n) n) = ((1 −1 n ln(n) n) )](images/f5f369d34886.webp)

![Formula, read automatically: ≤(e−1)ln(n) = e−ln(n) = 1 n](images/7b2b1d3697a0.webp)

For reference from theory, Karger’s analysis is this.

![Formula, read automatically: Pr (tℎe k runs of FULL\_CONTRACTION do not return tℎe min cut) ≤(1 − 2 k 1](images/03f7cc26d5c7.webp)

n2) ≤ nd for some constant d\> 0

The previous one is the probability of an unsuccessful event, so we want it very low, something like 1

![Formula, read automatically: nd.](images/2d23e845b726.webp)

We want to find a value for k such that (1 − 2 k 1 n2) ≤ nd. In this case, it’s standard the use of this inequality:

![Formula, read automatically: (1 + x y y) ≤ex, y≥1, y≥x](images/434d38b6b8ac.webp)

This inequality is derived from the exponential function and the binomial expansion. It represents an upper bound on the expression (1 + x y y) , showing that it grows slower than ex. The probability of not contracting the minimum cut in each iteration needs to be bounded and manipulated to ensure the overall algorithm's success probability is high.

By choosing k= dn2ln (n) it follows that:

2

![Formula, read automatically: ((1 −2 n2 ln(nd) n2) ) ≤e−ln(nd) = 1 nd](images/f9425e7a3324.webp)

Given I am curious, I asked myself: why exactly that value for k?

Consider the probability of success if 2 n2 while the failure is, by complement, 1 − 2 n2 which, amplified by k runs, becomes (1 − 2 k n2) . The constant d is the desired level of confidence to keep the wanted threshold (in this case 1 nd) as low as possible. Then, using some good old GPT-4:

![Image on page 173, not described yet](images/29ff7e81c106.webp)

Moving on:

![Formula, read automatically: (1 − n2) 2 k=n2 ≤e−2 = 1](images/61ad7ae8fe66.webp)

e2 → is not in the form 1 nd

Recall the following:

![Formula, read automatically: e−ln(nd) = 1 nd](images/a85e5d067118.webp)

Let’s apply that:

![Formula, read automatically: ((1 −2 n2 ln(nd) n2)n2 ln(nd) n2) ) = (1 −2](images/a4ab952b4ecf.webp)

Let’s wrap up (here, in the prof. notes, d magically disappears, but I assume it to be 1 so this works):

![Formula, read automatically: (1 −2 2 = ((1 −2 n2 2 n2) k=dn2 ln(nd) n2) ) ln(nd)](images/15a625d8266b.webp)

![Formula, read automatically: ≤(e−2) 2 ln(nd) = e−ln(nd) = nd= 1 nd](images/9f709f5c3a5d.webp)

Then, by choosing that value for k the Karger’s algorithm succeeds with high probability:

![Formula, read automatically: ⇒Pr(KARGER succeeds) \> 1 −1 nd](images/487ccd1a83f5.webp)

So, in the end, the Karger algorithm accumulates the size of the min-cut with probability at least 1

![Formula, read automatically: nd.](images/5faa7ae61501.webp)

#### 14.4 EXAM OF 08-07-2024

![Image on page 174, not described yet](images/bee611a82cae.webp)

![Image on page 174, not described yet](images/6e2b8c45f0da.webp)

b) Kruskal: sort by weight in ascending order, then select edges: {e, f}, {e, d}, {a, b}, {d, c}, {a, d} c) Prim: start from a source vertex then grow a spanning tree from there:

![Formula, read automatically: {a, b}, {a, d}, {d, e}, {e, f}, {c, d}](images/6fe6c97498fe.webp)

Alternatively, a better graph here:

![Image on page 174, not described yet](images/d5eb4506ced1.webp)

![Image on page 175, not described yet](images/ebdc42cf898e.webp)

![Formula, read automatically: (a) O(m\|f∗\|)](images/d3731b5b4e41.webp)

![Formula, read automatically: (b) O(n3)](images/08c13f1c46bc.webp)

(c) NP-hard

![Formula, read automatically: (d) O(n∗m)](images/0467361042e9.webp)

![Image on page 175, not described yet](images/7cdfbbc68070.webp)

Karger is a Monte Carlo (randomized algorithm which may fail) algorithm which considers and solves the problem of the minimum cut (cut of minimum size so to remove the minimum number of edges to make the graph disconnected). It revolves around the concept of “contraction” (have two vertices merge into each other), so choosing an edge at random, contract the two vertices of that edge and removing all of the edges incident to both vertices, keeping the smallest cut found.

The algorithm is probabilistic, meaning it may not always find the true minimum cut, but repeating it increases the probability of finding the correct result. The number of repetitions needed for a high probability of success is typically polynomial in the number of vertices.

![Image on page 175, not described yet](images/810b66052e95.webp)

![Image on page 176, not described yet](images/60496b211e5d.webp)

(a)

Let's consider the steps involved in a straightforward implementation of the greedy algorithm:

1. Sort the jobs in non-increasing order of their running times. This takes O(nlog(n) time.

2. Iterate through the sorted jobs and assign each job to the machine with the smallest current load. This step takes O(n) time to iterate through the jobs, and for each job, we need to find the machine with the minimum load, which takes O(m) time. Therefore, this step takes O(nm)

The total running time is O(n log n) + O(nm). In the worst case, m could be O(n), making the running time O(n2). However, when m is considered a constant or bounded by a constant, the running time is dominated by O(n log n).

*Alternatively:*

The straightforward implementation of the greedy algorithm leads to a running time of O(mn) This is because for each job, you need to find the machine with the smallest load, which takes O(m) time, and there are n jobs.

To achieve a faster implementation, we can use a min-heap (or priority queue) to keep track of the loads of the machines. The heap allows us to efficiently find and update the machine with the smallest load. These are the implementation steps:

1. Initialize a min-heap with the loads of all mmm machines (all initially 0).

2. For each job ti:

1. Extract the minimum load from the heap.

2. Add ti to this load.

3. Insert the updated load back into the heap.

Using a min-heap, each insertion and extraction operation takes O(log(m)) time, so the overall running time is O(nlog(m)).

(b)

To prove that the greedy algorithm is a 2-approximation algorithm, we need to show that for any input instance, the makespan M produced by the greedy algorithm is at most 2 times the optimal makespan M∗. Let's start with the given upper bound on the makespan M of the greedy algorithm:

![Formula, read automatically: M≤max ti+ 1 i=1,…n m∑ti n i=1](images/c2bcb5eb1ac0.webp)

We can derive two lower bounds on the optimal makespan M∗:

1. The optimal makespan M∗ is at least the maximum running time of any job: M∗≥max ti. This

![Formula, read automatically: i=1,…n](images/170206ec55d5.webp)

is because the job with the maximum running time must be assigned to some machine, and that machine will have a load of at least max ti.

![Formula, read automatically: i=1,…n](images/a87349958291.webp)

2. The optimal makespan M∗ is at least the average load on the machines: M∗≥( 1 ∗ n

![Formula, read automatically: m) ∑ ti](images/3f2a98d9acb8.webp)

i=1 i=1 ti This is because the total load (sum of all job running times) must be distributed among the m machines, and the average load is a lower bound on the maximum load.

Using these two lower bounds, we can prove that M≤2M∗:

![Formula, read automatically: M≤max ti+ 1 i=1,…n m∑ti ≤M∗+ M∗= 2M∗ n i=1](images/50386ae3c944.webp)

Therefore, the greedy algorithm is a 2-approximation algorithm for this problem.

To generalize this result to any number of machines m:

Let M be the makespan of the greedy algorithm, and M\* be the optimal makespan. We have:

![Formula, read automatically: M≤max ti+ 1 i=1,…n m∑ti ≤M∗+ M∗= 2M∗ n i=1](images/e988af4b7847.webp)

Thus, the greedy algorithm is a 2-approximation algorithm for the problem of minimizing the makespan when assigning n jobs to m machines.

*Alternatively*:

![Image on page 178, not described yet](images/20cce48d5ffe.webp)

![Image on page 178, not described yet](images/a831d34437b1.webp)

![Image on page 178, not described yet](images/df1a6ff69ec6.webp)

![Image on page 178, not described yet](images/62372b9fd4f6.webp)

(c)

To prove a lower bound on the approximation factor of the greedy algorithm, we need to find an instance where the ratio between the makespan produced by the greedy algorithm (M) and the optimal makespan (M\*) is as large as possible. We will consider the simple case where m = 2 and the number of jobs n is arbitrary.

Consider the following instance:

- Job 1 has a running time of t1 = 1
- Jobs 2 to n have running times of t2 = t3 = ⋯= tn= 1 2

The optimal assignment for this instance is:

- Machine 1: Job 1
- Machine 2: Jobs 2 to n

This results in an optimal makespan of M\* = 1.

Now, let's consider what the greedy algorithm might do. In the worst case, the greedy algorithm may assign jobs in the following way:

- Machine 1: Job 1, and half of the remaining jobs (i.e., n−1 2 jobs if n is odd, or n−2 2 jobs if n is even)
- Machine 2: The other half of the remaining jobs

In this case, the makespan of the greedy algorithm (M) will be:

![Formula, read automatically: M= 1 + ( 2 ∗ 2) if n is odd n−1 1](images/1cdac2e6bedb.webp)

![Formula, read automatically: n−2 1](images/253a44dc66d7.webp)

M= 1 + ( 2 ∗ 2) if n is even

As n approaches infinity, the ratio M

M∗ approaches 3 2:

![Formula, read automatically: lim 2 2) = 3 n→∞ 1 1 + (n−1 ∗1 2 for odd n](images/9f9d35609abe.webp)

![Formula, read automatically: lim 2 2) = 3 n→∞ 1 1 + (n−2 ∗1 2 for even n](images/2cee0cd3ba32.webp)

This shows that the approximation factor of the greedy algorithm can be as bad as 3 2 in the simple case where m= 2 and n is arbitrary.

To prove that this lower bound of 3 2 is tight for this case, we need to show that for any instance with m= 2 machines and n jobs, the ratio M

M∗ is always less than or equal to 3 2.

From part (b), we know that for any instance, M≤2M∗ Therefore, M

![Formula, read automatically: M∗≤2](images/127859c50927.webp)

Thus, the lower bound of 3 2 is tight for the case where m= 2 and n is arbitrary, as we have found an instance that achieves this ratio, and we have shown that the ratio cannot exceed 2 for any instance in this case.

*Alternatively*:

![Image on page 180, not described yet](images/d84ff335279a.webp)

![Image on page 180, not described yet](images/e2ecba37174c.webp)

![Image on page 180, not described yet](images/da37700d1af9.webp)

![Image on page 181, not described yet](images/3df176fffe2d.webp)

First and foremost, X1 = 1 if coin is tail, 0 otherwise. Xi′s are independent between each other and

![Formula, read automatically: Pr(Xi= 1) = 1](images/20e66e4887e0.webp)

2 .

![Formula, read automatically: We have μ= E\[X\] = E\[∑ Xi\] = n∗ 1 n](images/5c5bcb9e6e97.webp)

![Formula, read automatically: n i=1 2 + √6nln(n)](images/d5ce77f6d717.webp)

2 = 2. Now find δ with (1 + δ)μ= n 2

So, we do the following:

![Formula, read automatically: (1 + δ)μ= n 2 + √6nln(n) 2](images/9ede699cf1da.webp)

![Formula, read automatically: (1 + δ) n 2 + √6nln(n) 2 = n 2](images/3ddce419ed86.webp)

![Formula, read automatically: (1 + δ) n 2 ∗2 = n+ √6nln(n) ∗2 2](images/470f01a444f1.webp)

![Formula, read automatically: (1 + δ)n= n+ √6nln(n)](images/b4c8f51dd2a7.webp)

![Formula, read automatically: (1 + δ) = 1 + √6nln(n) n](images/d079648230ed.webp)

![Formula, read automatically: δ= √6nln(n) n](images/c2e8dcf5dc19.webp)

Now, we apply the bound as follows:

![Formula, read automatically: Pr(X\> (1 + δ)μ) ≤e 3 −μδ2](images/2b25d69322bb.webp)

![Formula, read automatically: = Pr (X\> n 2 + √6nln(n)) ≤ 2](images/8c58cdd772c2.webp)

![Formula, read automatically: ≤e 3 −n 2∗(√6nln(n) n ) 2](images/ebafe72cb3e8.webp)

![Formula, read automatically: ≤e 3 −n 2∗(62nln(n) n2 )](images/f5f1aaa01042.webp)

![Formula, read automatically: ≤e−ln(n)](images/c6d11ed03a9d.webp)

≤1 as the exercise wanted.

For a handwritten solution (slightly different, more compact

![Image on page 182, not described yet](images/dd3620a05fb2.webp)

![Image on page 183, not described yet](images/d3161051d856.webp)

a) The maximum flow problem is a network optimization problem which, given a directed graph where each edge has a capacity, wants to find all possible paths from a single source s∈V to a single sink t∈V, wants to find a flow of maximum value (the previous is said to be flow network) – maximum flow – while respecting capacity constraints of each edge.

The flow is a function which considers capacity, conservation of flows, so to not surpass capacity of edge and capacity going in = capacity going out (flow conservation). The value of a flow is the sum of all flows going in and out vertices thanks to edges.

Consider the value of a flow is \|f\| = ∑

![Formula, read automatically: v∈V s.t.(s,v)∈E f(s, v)](images/f844b5e33e49.webp)

The algorithm takes an augmenting path and changes the path flow, continuing until there is no other path from the source to the sink.

b) TSP is a classic optimization problem which asks, "Given a list of cities and the distances between each pair of cities, what is the shortest possible route that visits each city exactly once and returns to the origin city?". It’s NP-Hard, since no poly-time algorithm exists to solve it and NP-Complete.

Its statement is the following: Given a complete undirected graph and a function w: E→ℝ+, output a cycle that passes through every vertex once (T⊆E), minimizing the cost of the tour ∑ w(e)

![Formula, read automatically: e∈T](images/d46cd494aa27.webp)

![Image on page 183, not described yet](images/ee22abf79857.webp)

a) 2 b) There is no approx-algo (NO) c) 3 2

![Formula, read automatically: d) log(n)](images/b83d380aa92c.webp)

![Image on page 183, not described yet](images/3fa22c84c12c.webp)

Karger is a Monte Carlo (randomized algorithm which may fail) algorithm which considers and solves the problem of the minimum cut (cut of minimum size so to remove the minimum number of edges to make the graph disconnected). It revolves around the concept of “contraction” (have two vertices merge into each other), so choosing an edge at random, contract the two vertices of that edge and removing all of the edges incident to both vertices, keeping the smallest cut found.

The algorithm is probabilistic, meaning it may not always find the true minimum cut, but repeating it increases the probability of finding the correct result. The number of repetitions needed for a high probability of success is typically polynomial in the number of vertices.

![Image on page 184, not described yet](images/3b6310deb4bd.webp)

To reduce the problem of finding a maximum-weight spanning tree to a minimum spanning tree problem, we can use a simple weight transformation. Here's how we can approach this:

1. Take the original graph G and create a new graph G′ with the same structure but transform each edge weight w to −w (or to W−w, where W is a value larger than the maximum weight in the original graph).

2. Use any minimum spanning tree algorithm (like Kruskal's or Prim's) on G′ as a "black box".

3. The minimum spanning tree of G′ will correspond to the maximum spanning tree of G.

Motivation:

- By negating the weights (or subtracting from a large value), we invert the problem. The "cheapest" edges in G′ correspond to the most expensive edges in G.
- Minimum spanning tree algorithms choose the cheapest edges that connect all vertices without forming cycles.
- Therefore, when applied to G′, the algorithm will select the edges that were originally the heaviest in G, resulting in a maximum-weight spanning tree for the original problem.

So, in short (coming from the group):

- Find a MaxST → just multiply x−1 every weight and then give it to MST, the result is a MaxST

![Image on page 184, not described yet](images/6a74d75c1169.webp)

To reduce this to a minimum spanning tree problem:

1. For each edge weight w, compute log(w).

2. Use a standard minimum spanning tree algorithm on the graph with these transformed weights.

3. The resulting tree will be the minimum-product spanning tree for the original graph.

This works since thee logarithm transformation converts the product of weights to a sum of logarithms. Minimizing the sum of logarithms is equivalent to minimizing the product of the original weights. Such is motivated by the fact the logarithm is a monotonically increasing function for positive numbers.

So, in short (coming from the group):

- Find a MinMultiplicationST → From the hint there was the solution, since log(xy) = log(x) + log(y), just trasnform every weight into its log counterpart and then give it to MST, the result is a MinMultiplicationST

![Image on page 185, not described yet](images/bd94f528b186.webp)

To reduce this to a minimum spanning tree problem:

1. Instead of finding edges to remove to make the graph acyclic, we can find edges to keep that form a spanning tree.

2. Use a standard minimum spanning tree algorithm on the original graph G.

3. The set F will be all edges in E that are not in the minimum spanning tree.

This works since removing all edges not in the MST will leave an acyclic graph (the MST itself) – given a tree has no cycles to begin with as constructive property

The removed edges (F) will have the maximum weight among all sets that could be removed to leave a tree, which is equivalent to having the minimum weight among all sets whose removal leaves a tree.

So, in short (coming from the group):

- Find a subset of edges of min weigh s.t. there is no cycle → we can run point a) (MaxST) and then subtract MaxST from our graph, the result is a subset of edges of min weigh s.t. there is no cycle

![Image on page 185, not described yet](images/f8ff77dafb5d.webp)

![Image on page 185, not described yet](images/a8e950f2f9d9.webp)

X= {1,2,3,4,5,6} = dice’s universe

Characterize the event Xi= 1 if we get a number, 0 otherwise

![Formula, read automatically: Pr(Xi= 1) = 1](images/6e28a29e63ec.webp)

![Formula, read automatically: X= ∑Xi= ∑E\[Xi\] = μ= n∗1 6 n n i=1 i=1 6 = n](images/1aab4e638bf8.webp)

We find now δ:

![Formula, read automatically: (1 + δ)μ= n 6 + √18nln(n) 6](images/e827b7ad07be.webp)

![Formula, read automatically: (1 + δ) n 6 + √18nln(n) 6 = n 6](images/8543295bc653.webp)

![Formula, read automatically: (1 + δ)n= n+ √18nln(n)](images/581a2dd6ef61.webp)

![Formula, read automatically: n+ δn= n+ √18nln(n)](images/efd3203ab34d.webp)

![Formula, read automatically: δn= √18nln(n)](images/d335cb99b2ab.webp)

![Formula, read automatically: δ= √18nln(n) n](images/0bdb52361c90.webp)

Apply the Chernoff Bound now.

![Formula, read automatically: Pr (X\> n 6 + √18nln(n)) ≤e−μδ2 6 3](images/e4910ffe69e8.webp)

![Formula, read automatically: ≤e 3 −n 6(√18nln(n) n ) 2](images/126d1c541514.webp)

![Formula, read automatically: ≤e 3 −n 6∗18nln(n) n2](images/9a87d4f5b0b3.webp)

![Formula, read automatically: ≤e(−n n2 3 = e−ln(n) = 1 n 6)∗18nln(n)∗1 eln(n) = 1](images/ded39e4ff9af.webp)

The probability of seeing the same face is 1 n.

It has to be applied with the Union Bound, which is for the “n” – in this case is 6. From the correction of the exam, we know this has to be applied for 6, so it is 6 ∗ 1 6

![Formula, read automatically: n= n](images/79195a86372c.webp)

The probability of NOT seeing the same face for all the dices for more than n

![Formula, read automatically: 6 + √18nln(n) times is 1 − 6 6 n](images/2e1dd268a0ce.webp)

(from the correction – see the group – this is the final result, on which to apply the Union Bound).

![Image on page 187, not described yet](images/373e8491ed75.webp)

![Image on page 188, not described yet](images/39a99b85019b.webp)

Set cover is an optimization problem that models many problems requiring resources to be allocated. It aims to find the least number of subsets that cover some universal set.

Its inputs are:

- I= (X, F) = instance of the set covering problem
- X= set of elements of any kind, called “universe”

![Formula, read automatically: - F⊆{S: S⊆X} = B(X)](images/9c1521b90945.webp)

a. B stands for “Boolean”: set of all subsets of X

There is a constraint that needs to be always respected: ∀x∈X, ∃ S∈F: x∈S i.e., “F covers X” Optimization problem: (smallest subset of F having its members covering all X) → find F′ ⊆F s.t.

5) F′ covers X

![Formula, read automatically: 6) min \|F′\|](images/ecdf4b83a040.webp)

*Example*:

![Formula, read automatically: X= {1,2,3,4,5}](images/7edc9055bdb1.webp)

![Formula, read automatically: F= {{1,2,3}, {2,4}, {3,4}, {4,5}}](images/4eac9965af01.webp)

![Formula, read automatically: ⇒ F∗= {{1,2,3}, {4,5}}](images/d297c9faff7f.webp)

The greedy method works by picking at each stage, the set S that covers the greatest number of remaining elements that are uncovered:

- choose the subset that contains the largest number of uncovered elements
- remove from X those covered elements
- repeat until X= ∅

![Formula, read automatically: Approx\_Set\_Cover(X, F)](images/0ebf8fb73b2d.webp)

![Formula, read automatically: U= X](images/cc664d10e9c1.webp)

![Formula, read automatically: F′ = ∅ // solution](images/01cc60d436b3.webp)

![Formula, read automatically: while U≠∅: do](images/eadfd7c675c1.webp)

![Formula, read automatically: // take tℎe set of F covering as many elements as possible](images/377fb2ccffa6.webp)

![Formula, read automatically: let S∈F= \|S∩U\| = max{\|S′ ∩U\|} S′∈F](images/2be1bcee5e80.webp)

![Formula, read automatically: U←U∖S // update tℎe list of available elements, removing tℎose from S](images/0bb05435415f.webp)

![Formula, read automatically: F←F∖{S} // remove tℎe sets already considered inside of F](images/17df2172afb2.webp)

![Formula, read automatically: F′ ←F′ ∪{S}](images/3133a9b4cac3.webp)

![Formula, read automatically: return F′](images/aadf32a4541d.webp)

![Image on page 189, not described yet](images/8c3c95fdc24a.webp)

![Image on page 189, not described yet](images/3183f3bcf32d.webp)

ì

![Image on page 190, not described yet](images/89f0bcaac911.webp)

Consider Xi= 1, 2, … n since we can assign the itℎ ball to any possible bin. So, this is uniform at

![Formula, read automatically: n i=1 .](images/4ae36de5ae66.webp)

random. The load of the specific bin is given by X= ∑ Xi

First, we have to find μ:

![Formula, read automatically: μ= E\[X\] = ∑E\[Xi\] = n∗6 ln(n) = 6ln (n) n n i=1](images/80259069f385.webp)

Since each ball is assigned to a bin chosen uniformly at random, we have

![Formula, read automatically: Pr(Xi= 1) = 1 m∗n= n 1 ∗n= 6ln(n) 6 ln(n) n](images/e04d5a5a47c0.webp)

To apply the Chernoff bound, we set 12ln (n) equal to (1 + δ) so:

![Formula, read automatically: (1 + δ)μ= 12 ln(n)](images/c1c445286f53.webp)

![Formula, read automatically: (1 + δ)6 ln(n) = 12 ln(n)](images/0bb96863aab4.webp)

![Formula, read automatically: (1 + δ) = 2](images/eb20e3163505.webp)

![Formula, read automatically: δ= 1](images/c66c6c5e9fc3.webp)

Now, we apply the bound:

![Formula, read automatically: Pr(X\> (1 + δ)μ) ≤e 3 −μδ2](images/87e62188b417.webp)

![Formula, read automatically: Pr(X\> 1 + 1) 6 ln(n)) ≤ e−6ln(n) 3](images/c830f6f7b458.webp)

![Formula, read automatically: ≤e−2 ln(n)](images/c5251c9d43e0.webp)

Recall the property of exponentials and logarithms there, so:

![Formula, read automatically: ≤eln(n−2)](images/42e7f153adda.webp)

Recall from the exercise that ln(n) = loge(n)

So, we have:

![Formula, read automatically: eln(n−2) = 1 n2](images/2489d5ccf3e1.webp)

as the exercise wanted. We showed with high probability the bin with maximum load containing at most 12ln (n) balls. We applied this for *one* bin, so we have to use now the union bound; simply use the previous result multiplying by all bins, so m= n 6 ln(n) ∗ n2 = 6nln(n)

![Formula, read automatically: 6n(ln(n)): n 1 1](images/0549f712bf1a.webp)

To characterize the *no bin will exceed*, use the complement event → 1 − 1

![Formula, read automatically: 6nln(n) = 1 −o(n)](images/4662fc68ebc4.webp)

![Image on page 191, not described yet](images/4c9aceb3a29a.webp)

DFS/BFS can be used to solve the following problems:

- Test if graph is connected
- Find connected components
- Find a s−t path
- Find a cycle, if it exists
- Find a spanning tree, if graph is connected

Complexity for both: O(n+ m)

![Image on page 191, not described yet](images/307af8fb6e70.webp)

![Image on page 191, not described yet](images/a6a9b323129d.webp)

b) Kruskal: sort by weight in ascending order, then select edges: {e, f}, {e, d}, {a, b}, {d, c}, {a, d} c) Prim: start from a source vertex then grow a spanning tree from there:

![Formula, read automatically: {a, b}, {a, d}, {d, e}, {e, f}, {c, d}](images/6fe6c97498fe.webp)

Alternatively, a better graph here:

![Image on page 192, not described yet](images/ae50f8be1550.webp)

![Image on page 192, not described yet](images/255e222024ed.webp)

![Formula, read automatically: (a) O(m\|f∗\|)](images/5d33f21051ba.webp)

![Formula, read automatically: (b) O(n3)](images/1fa0ccd1905c.webp)

(c) NP-hard

![Formula, read automatically: (d) O(n∗m)](images/0467361042e9.webp)

![Image on page 192, not described yet](images/c4cf457f27d6.webp)

![Image on page 192, not described yet](images/431f30c7e680.webp)

(a) (The first part gives you the code; to resemble what the professor did in his examples of exams exercises, we write the following). First of all, we observe that, since Total≤1 and a value W\[i\] is added to Total only if Total\[b\] + W\[i\] ≤1, then the returned value is always the cost of a feasible solution. If S∗ denotes the optimal solution, we need to prove S∗ S∗

![Formula, read automatically: Total≤2 → S′ ≤2.](images/99bcca777d26.webp)

- Case 1: The algorithm returns out of the for loop; hence Total= ∑ W\[i\] ≤1

![Formula, read automatically: n i=1 , that is Total= S∗](images/0dc2e903ef17.webp)

and thus S∗

![Formula, read automatically: Total= 1 ≤2](images/b8ca12269e60.webp)

- Case 2: The algorithm returns from inside the for loop: hence there exists and index i′ such that Total+ W\[i′\] \> 1. Observe that:

![Formula, read automatically: W\[i′\] \< W\[i\] \< Total](images/2c1e74335b67.webp)

and hence 2 ∗Total\> Total+ W\[i′\] \> 1 that is Total\> 1 S∗

![Formula, read automatically: 2 ≥ 2 .](images/7390a9410af2.webp)

*To give a more concrete explanation (done formally):*

The algorithm starts with one bin and proceeds through each item. If the current item fits in the existing bin (total weight including the item remains ≤1), it is added to the current bin. Otherwise, a new bin is opened for this item.

The structure to prove would be the following, since this is a *minimization* problem:

![Formula, read automatically: \|S′\| ≤2\|S∗\|](images/e97b721fdf0b.webp)

or completely:

![Formula, read automatically: \|S′\| ≤⋯≤2\|S∗\| → \|S∗\| ≤2 \|S′\|](images/a86c4b7c6269.webp)

The algorithm places the next item in the current bin if it fits; otherwise, it opens a new bin. Thus, each bin (except possibly the last one) has a total weight of more than 0.5.

This is because if the next item could not fit, the current bin's weight is more than 1 − weigℎt of next item and since each item's weight is at most 1. Each bin is at least half full, except for the last one.

In the optimal packing, each bin is packed as much as possible without exceeding the total weight of 1. The optimal number of bins would select all bins to ensure the sum is actually 1.

The greedy choice would consider all bins, so to select everything if possible → k\> 1 2

So, we have → k−1 k 2 \< 2 \< ∑ weights.

Specifically, considering the total weight W of all items, the optimal solution, at its absolute densest, would pack bins with a total weight of 1 per bin. Therefore, \|S∗\| ≥\|W∗\|.

To ensure this, we would select pairs of bins, while the greed would simply select all bins. Since each bin in the algorithm has a total weight exceeding 0.5 (except possibly the last one), the number of bins used by the algorithm \|S′\| is at most 2W. Hence, \|S′\| ≤2\|W\|. Given \|S∗\| ≥\|W\|, we have \|S′\| ≤2\|S∗\| Let’s structure completely the proof:

- Lower bound to the cost of S∗

As said, the optimal solution would be bounded at least by the number of bins, given each one is chosen, with weight \> 0.5 (1 2). If we pair the bins, it’s clear we should consider the greedy choice would be at least half → \|S′\| ≤2\|S∗\|

- Upper bound to the cost of \|S′\|

By construction, the optimal solution S∗ packs items such that the total weight in each bin is maximally utilized but does not exceed 1. This means the greedy solution is exactly half of the full pairs of bins, so:

![Formula, read automatically: \|S′\| ≤2\|S∗\|](images/083673ca1a2f.webp)

(b)

Consider the array:

![Formula, read automatically: S\[0, 1, 1, 0 … . \]](images/c6d9bbee8df0.webp)

![Formula, read automatically: \|S′\| →take all bins](images/2577bd1e5412.webp)

![Formula, read automatically: \|S∗\| →take a couple of bins, wℎere same weigℎts are taken ℎalf for eacℎ couple→n 2](images/1b5a328b1166.webp)

![Formula, read automatically: \|S′\| \|S∗\| = n n = 2 2](images/68bbddcdb9c9.webp)

In the group, the following solution was given:

![Image on page 194, not described yet](images/3c6bb789bb7a.webp)

![Image on page 194, not described yet](images/07d9043f483b.webp)

![Image on page 195, not described yet](images/7753ca752979.webp)

Here, we use Karger since the hint uses that inequality and the only point in the program we saw that is exactly that analysis – so, that’s why we use that in place of a “normal” Chernoff Bound.

Characterize the event of getting a probability *at least* 1 n using Karger’s analysis; run different times the analysis and fix a constant d, d\> 0:

![Formula, read automatically: Pr (X\> 1 nd n) \> 1](images/b1b5f68acd7f.webp)

Since the probability is at least 1 n, so we characterize using Karger. Here, we will characterize the probability of failure (the complement with respect to the previous, so 1 − 1 n, running k times to reduce the error probability.

We want to find a value for k such that Pr(1 − 1 k 1 n) ≤ nd. In this case, it’s standard the use of this inequality:

![Formula, read automatically: (1 + x y y) ≤ex, y≥1, y≥x](images/b3e40a86e31b.webp)

This inequality is derived from the exponential function and the binomial expansion. It represents an upper bound on the expression (1 + x y y) , showing that it grows slower than ex.

Now, we use Karger’s analysis, in place of using k= n2 we use k= n and everything comes naturally.

By choosing k= dnln (n) it follows that (it holds d= 1 coming from Karger):

![Formula, read automatically: (1 − n) 1 k=n ≤e−1 = 1](images/cfe522c92bb5.webp)

e→ is not in the form 1 nd

Recall the following from the Karger analysis (choice of k and rest of reasoning is that):

![Formula, read automatically: e−ln(nd) = 1 nd](images/2405feda5053.webp)

Continuing using Karger and the inequality:

![Formula, read automatically: ((1 −1 n ln(nd) n) n) ) = (1 −1 nln(n)](images/871e80a72305.webp)

Let’s wrap up:

![Formula, read automatically: (1 −1 k=nln(n) n) = ((1 −1 n ln(n) n) )](images/3d6e40b03f20.webp)

![Formula, read automatically: ≤(e−1)ln(n) = e−ln(n) = 1 n](images/bc335c8ec018.webp)

For reference from theory, Karger’s analysis is this.

![Formula, read automatically: Pr (tℎe k runs of FULL\_CONTRACTION do not return tℎe min cut) ≤(1 − 2 k 1](images/bcb904b684ce.webp)

n2) ≤ nd for some constant d\> 0

The previous one is the probability of an unsuccessful event, so we want it very low, something like 1

![Formula, read automatically: nd.](images/2b3b4188bff5.webp)

We want to find a value for k such that (1 − 2 k 1 n2) ≤ nd. In this case, it’s standard the use of this inequality:

![Formula, read automatically: (1 + x y y) ≤ex, y≥1, y≥x](images/e5fa06ed2d92.webp)

This inequality is derived from the exponential function and the binomial expansion. It represents an upper bound on the expression (1 + x y y) , showing that it grows slower than ex. The probability of not contracting the minimum cut in each iteration needs to be bounded and manipulated to ensure the overall algorithm's success probability is high.

By choosing k= dn2ln (n) it follows that:

2

![Formula, read automatically: ((1 −2 n2 ln(nd) n2) ) ≤e−ln(nd) = 1 nd](images/a90b4e8bcf2a.webp)

Given I am curious, I asked myself: why exactly that value for k?

Consider the probability of success if 2 n2 while the failure is, by complement, 1 − 2 n2 which, amplified by k runs, becomes (1 − 2 k n2) . The constant d is the desired level of confidence to keep the wanted threshold (in this case 1 nd) as low as possible. Then, using some good old GPT-4:

![Image on page 196, not described yet](images/ec3aed1274ad.webp)

Moving on:

![Formula, read automatically: (1 − n2) 2 k=n2 ≤e−2 = 1](images/f4568972b399.webp)

e2 → is not in the form 1 nd

Recall the following:

![Formula, read automatically: e−ln(nd) = 1 nd](images/7e0220910d55.webp)

Let’s apply that:

![Formula, read automatically: ((1 −2 n2 ln(nd) n2) n2) ) = (1 −2 n2 ln(nd)](images/8dfd4cd76e16.webp)

Let’s wrap up (here, in the prof. notes, d magically disappears, but I assume it to be 1 so this works):

![Formula, read automatically: (1 −2 2 = ((1 −2 n2 2 n2) k=dn2 ln(nd) n2) ) ln(nd)](images/cf2f79d9a72c.webp)

![Formula, read automatically: ≤(e−2) 2 ln(nd) = e−ln(nd) = nd= 1 nd](images/bab538f20eb6.webp)

Then, by choosing that value for k the Karger’s algorithm succeeds with high probability:

![Formula, read automatically: ⇒Pr(KARGER succeeds) \> 1 −1 nd](images/a666653de335.webp)

So, in the end, the Karger algorithm accumulates the size of the min-cut with probability at least 1

![Formula, read automatically: nd.](images/4e2e0d2b6707.webp)

![Image on page 198, not described yet](images/67072166a0d4.webp)

Quoting the theory here (same exercise):

![Formula, read automatically: • ∀v∈V add a field LV\[v\].parent](images/41f7715f5346.webp)

- Modify DFS(G, v) s.t. when a DISCOVERY EDGE (v, w) is labeled
- then LV\[w\]. parent= v (v is parent of w in DISCOVERY EDGE tree)
- Run DFS(G, s). Check if t has been visited
- NO: then return “No path”
- YES: starting from t, follow the “parent” label, so as to build a path from t to s
- Complexity: O(ms) where ms is the number of edges of s connected component

![Image on page 198, not described yet](images/1c22c457598b.webp)

![Image on page 198, not described yet](images/d32fbab0e40e.webp)

![Image on page 198, not described yet](images/4a927f0db7f2.webp)

![Image on page 198, not described yet](images/56892dc2f2aa.webp)

![Image on page 199, not described yet](images/9a695e953e29.webp)

The vertex cover (also called completely “minimum vertex cover”) is the a. minimum number of vertices that “touches” all edges. A 2-approximation algorithm designed in class was the one used for the TSP problem

We use a greedy algorithm structured like the following:

- Choose *any* edge
- Add its endpoints to the solution
- “Remove” the covered edges
- Repeat

We’ll show that this is a 2-approximation algorithm (which returns a solution whose cost is at most twice the optimal):

![Formula, read automatically: procedure Approx\_Vertex\_Cover(G)](images/4012ec6f66ba.webp)

![Formula, read automatically: V′ = ∅](images/98a87d586fbe.webp)

![Formula, read automatically: E′ = E](images/93da1027823f.webp)

![Formula, read automatically: while E′ ≠∅: do](images/de41449646d0.webp)

![Formula, read automatically: Let (u, v) be an arbitrary edge of E′](images/ac7cb7835622.webp)

![Formula, read automatically: V′ = V′ ∪{u, v}](images/dca3cfd3ba15.webp)

![Formula, read automatically: E′ = E′ ∖{(u, z), (v, w)}](images/b4b5c3abb81c.webp)

![Formula, read automatically: // remove edges tℎat ℎave u and v as endpoints](images/1279971bf48d.webp)

![Formula, read automatically: return V′](images/cbeae71b3735.webp)

*Complexity*: O(n+ m)

![Image on page 199, not described yet](images/d9dc7da614f8.webp)

The most similar problem is Set Cover; given a universe U and a collection of subsets S1, S2, … Sn of U, the goal is to find the smallest number of subsets such that every element in U is covered by at least one of the selected subsets. A reference for this specific reduction can be also found here.

To do the reduction:

- Take an instance of Set Cover and use the same universe U with subsets S1, S2, … Sn for the maximum coverage problem

Specifically:

![Image on page 200, not described yet](images/33a4dd6398b8.webp)

The reduction process would work as follows:

- Use the universe U from Set Cover as universe X for Maximum Coverage (X= U) - For any given k representing the number of subsets, use the same subsets S1, S2, … Sn, this is the size of the optimal solution for Set Cover and Maximum Coverage alike
- If Maximum Coverage can be solved in poly-time for any k, by trying all possible k from 1 to m, we can determine the smallest k such that the maximum coverage is \|U\| - Evaluate Maximum Coverage for all possible values of k from 1 to m

To prove this is correct:

- if Set Cover has a solution for some k, it means the k subsets cover the entire universe U and applying this to Maximum Coverage will yield full coverage of U for the selected k, showing the maximum coverage is \|U\|; infact, this ensures the optimal selection of the correct number of subsets so to achieve the correct solution with respect to the number of elements of Coverage, ensuring a good enough cover for size k
- if Maximum Coverage can be solved efficiently for any k, this means we can iterate through the subsets k= 1 to m (where m is the number of subsets). The smallest k that results in Maximum Coverage equaling \|U\| corresponds to the smallest k solving Set Cover a. Since the problem itself is NP-Hard, the ability to solve it using MCP implies that MCP must also be NP-hard, since we can check and evaluate Maximum Coverage for each subset k up to m and this happens since ∀k up to m we check if the coverage equals \|U\| and take the smallest one

This proof clearly shows how a polynomial-time solution to Maximum Coverage would enable a polynomial-time solution to Set Cover, establishing the NP-hardness of Maximum Coverage through reduction defined precisely.

![Image on page 201, not described yet](images/35b6df75f187.webp)

First and foremost, X1 = 1 if coin is tail, 0 otherwise. Xi′s are independent between each other and

![Formula, read automatically: Pr(Xi= 1) = 1](images/30c2435997c1.webp)

2 .

![Formula, read automatically: We have μ= E\[X\] = E\[∑ Xi\] = n∗ 1 n](images/8550ba990c1a.webp)

![Formula, read automatically: n i=1 2 + √6nln(n)](images/91fbc06e8668.webp)

2 = 2. Now find δ with (1 + δ)μ= n 2

So, we do the following:

![Formula, read automatically: (1 + δ)μ= n 2 + √6nln(n) 2](images/8d6a91da7008.webp)

![Formula, read automatically: (1 + δ) n 2 + √6nln(n) 2 = n 2](images/2335793a07ad.webp)

![Formula, read automatically: (1 + δ) n 2 ∗2 = n+ √6nln(n) ∗2 2](images/1f45d0b158ed.webp)

![Formula, read automatically: (1 + δ)n= n+ √6nln(n)](images/5513fa405c50.webp)

![Formula, read automatically: (1 + δ) = 1 + √6nln(n) n](images/60f257eb2b06.webp)

![Formula, read automatically: δ= √6nln(n) n](images/59d31c3e6e5e.webp)

Now, we apply the bound as follows:

![Formula, read automatically: Pr(X\> (1 + δ)μ) ≤e 3 −μδ2](images/d9ad167c114e.webp)

![Formula, read automatically: = Pr (X\> n 2 + √6nln(n)) ≤ 2](images/578764b4cd77.webp)

![Formula, read automatically: ≤e 3 −n 2∗(√6nln(n) n ) 2](images/627d15a0b436.webp)

![Formula, read automatically: ≤e 3 −n 2∗(62nln(n) n2 )](images/75f939f12c60.webp)

![Formula, read automatically: ≤e−ln(n)](images/c7901a254abc.webp)

![Formula, read automatically: ≤1 n](images/1dae0ddb3b76.webp)

as the exercise wanted.

For a handwritten solution (slightly different, more compact):

![Image on page 202, not described yet](images/dd3620a05fb2.webp)

![Image on page 203, not described yet](images/76962ab22ba3.webp)

Quoting the theory here (same exercise):

Initially, deptℎ(x) = 0 ∀x. deptℎ(x) can only increase because of a Union in which the root of the tree of x points to another root (depth increases by 1 by construction). This happens only when the tree of x gets merged to a tree of size not smaller (at least as big) ⇒ when the depth of x increases, the size of the tree of x at least doubles.

- How many times can this happen?
- ≤log2 n times (at most)
- therefore the depth of x cannot increase more than log2 n times

![Image on page 203, not described yet](images/914cb97a27e7.webp)

![Image on page 203, not described yet](images/cbaeee0c5086.webp)

![Image on page 204, not described yet](images/82ca623db135.webp)

A problem A (pre/post processing has to take at most polynomial time – has to be efficient) reduces in polynomial time to problem B (A≤pB) if there exist a polynomial time algorithm that transforms an arbitrary input instance a of A into an input instance b of B such that:

1) a is a YES instance of A⇒b is a YES instance of B

2) b is a YES instance of B⇒a is a YES instance of A

![Image on page 204, not described yet](images/1a4f96b555f9.webp)

a) A fast algorithm to return a maximal independent set in the given graph G= (V, E) can be the following greedy approach:

- Start with an empty set S.
- Iterate through the vertices v in V.
- For each vertex v, if adding v to S does not violate the independence condition (i.e., S∪{v} is an independent set), then add v to S.
- Return the set S as the maximal independent set.

This greedy algorithm has a time complexity of O(V+ E) since it iterates through all vertices and checks the independence condition for each vertex, which can be done in O(deg(v)) time. Another approach I was suggested would be to run DFS, and checking connected components, if there are as many components as the number of vertices in V∖S then it's a maximal independent set b) Recall “maximal” cannot be increased and it’s different from maximum. An example of the concept is a star graph with one central node connected to n leaf nodes.

- The *maximum* independent set would include all the leaf nodes, because none of them are connected to each other. So, if you have a star graph with n leaf nodes, the maximum independent set would be of size n
- However, a *maximal* independent set could be just the central node. Once you include the central node in the set, you can’t include any of the leaf nodes because they are all connected to the central node. So, this maximal independent set would be of size 1, which is much smaller than the maximum independent set

Consider as simple example the star graph:

- A maximal independent set can be just the center alone. This set is maximal because adding any vertex to the set formed only by the central vertex would violate the independence property
- A maximum independent set contains all of the other vertices instead, so it includes all the outer vertices and none of the edges within the set violate the independence property

![Image on page 205, not described yet](images/32dee7eaa879.webp)

![Image on page 205, not described yet](images/f58bc79bdbbb.webp)

Recalling the analysis of Randomized QuickSort: the event E can be characterized as “in the first l= log4(n) nodes of P there have been \< log4(n2) lucky choices”. We are studying this specific event:

![Formula, read automatically: 3 3](images/8d961794a8a3.webp)

![Formula, read automatically: - Xi, 1 ≤i≤l= log4(n2) 3](images/7045d30116f9.webp)

- Xi= 1 if at the itℎ vertex of P there is a lucky choice of the pivot

![Formula, read automatically: - Pr(Xi= 1) = 1 2 ∀i](images/0d1cce294878.webp)

- Xi are independent

We want the probability of P(∑ Xi\< log4(n2)) to bound X= ∑ Xi

![Formula, read automatically: l i=1 l i=1 . Given X= ∑ Xi l](images/aba26f3bb7f5.webp)

i=1 , its 3 expected value is as follows:

![Formula, read automatically: μ= E\[X\] = E\[∑Xi\] = ∑E\[Xi\] = ∑1 2 ∗l= 1 3 2 = 1 2 log4(n2) l i=1 i=1 i=1 l l](images/398bc5010378.webp)

Now, let’s apply the following Chernoff bound (the first):

![Formula, read automatically: Pr(X\< (1 −δ)μ) \< e 2 , 0 \< δ≤1 −μδ2](images/6656ec5d0f32.webp)

![Formula, read automatically: (1 −δ)μ= log4(n2) 3](images/c97a022f4746.webp)

![Formula, read automatically: (1 −δ) 1 2 log4(n2) = log4(n2)](images/0230bab982f9.webp)

![Formula, read automatically: (1 −δ) log4(n2) = 2 log4(n2)](images/a69433c77cac.webp)

![Formula, read automatically: (1 −δ) = 2](images/082e442be5d8.webp)

![Formula, read automatically: −δ= 1](images/01da67a1c9c8.webp)

![Formula, read automatically: δ= −1](images/3f9c595ce153.webp)

We then apply the Chernoff lemma as follows:

![Formula, read automatically: Pr (X\< log4(n)) \< e−log(4 3 3)(n2)](images/630ae112679c.webp)

![Formula, read automatically: = e 3) −ln(n2) ln(4](images/848ff0e2e5c9.webp)

![Formula, read automatically: = (e−ln(n2))ln (4 1 3)](images/f76d91d3f696.webp)

![Formula, read automatically: = ( 1 ln(4 ≃3,47 n2) n2) 3) = ( 1 3 = 1](images/1a6040216dbc.webp)

![Formula, read automatically: = ( 1 3 n2) = (n−2)3 = n−6 = 1 n6](images/94171a3992d2.webp)

![Image on page 207, not described yet](images/d8ff0902821d.webp)

In Union by Rank(or size), when merging two sets, the root of the tree with the smaller rank (or size) becomes a child of the root of the tree with the larger rank. This keeps the tree shallow.

![Image on page 207, not described yet](images/fd9cac40ea02.webp)

![Image on page 207, not described yet](images/396dbcedb141.webp)

![Image on page 208, not described yet](images/8268624475c8.webp)

![Image on page 208, not described yet](images/a3d1e6a2c158.webp)

(a) NP-Hard

![Formula, read automatically: (b) O(n3)](images/08c13f1c46bc.webp)

(c) NP-Hard

![Formula, read automatically: (d) O(n∗m)](images/0467361042e9.webp)

![Image on page 208, not described yet](images/1843e5a1f868.webp)

Given a complete, undirected (c(u, v) = c(v, u) = symmetric) graph G= (V, E) and a function w: E→ ℝ+, output a tour T⊆E (i.e. a cycle that passes through every vertex exactly once) minimizing e∈T . Collectively:

![Formula, read automatically: ∑ w(e)](images/010bfd3327b0.webp)

![Formula, read automatically: T⊆E minimizing ∑w(e) e∈T](images/973310ac7281.webp)

We can describe a 2-approximation algorithm where we can find a tour that is no longer than twice the shortest tour. Recall Metric TSP is the problem where all weights respect triangle inequality.

A popular approx-algo to solve this problem is the following:

- Use the most similar problem to Metric TSP → MST (connect all distances with minimal cost employing a fast/simple algorithm = Prim/Kruskal
- Create a list of visited vertices, performing a preorder traversal and visiting every vertex - Construct an Hamiltonian cycle by skipping any vertex that has already been visited in the walk, effectively "shortcutting" back to the next unvisited city in the preorder list
- This step is valid and maintains the tour's validity due to the metric property (triangle inequality), which ensures that shortcutting does not increase the overall tour length

To do so, we define the following algorithm:

![Formula, read automatically: procedure Approx\_Metric\_TSP(G):](images/958b0ec9f20a.webp)

![Formula, read automatically: V= {v1, v2, … vn}](images/d13286b0a5b2.webp)

![Formula, read automatically: r= v1 //root from wℎicℎ Prim is run](images/fb90f5080cf2.webp)

![Formula, read automatically: T∗= Prim(G, r) // compute an MST T from G from tℎe root r](images/e33f4b3a3b81.webp)

![Formula, read automatically: ⟨vi1, vi2, … vin⟩ = H′ = PREORDER(T∗, r)](images/425d03acc3d9.webp)

![Formula, read automatically: // lists all tℎe vertices in tℎe tree in an ordered fasℎion following a preorder walk](images/fdaeeb557cc1.webp)

![Formula, read automatically: return ⟨H′, vi1⟩≥H // basically, close tℎe cycle and return it](images/565a2f8689c1.webp)

On the approximation ratio, some comments:

- The weight of the MST is a lower bound for the weight of any tour since any tour containing all cities must at least connect them all
- The shortcut tour created by the preorder walk and subsequent shortcutting can at most double the length of the MST, because each edge of the MST is traversed at most twice (once going to a leaf node and possibly once returning)
- Thus, the total length of the tour obtained by this algorithm is at most twice the length of the optimal tour, giving it a 2-approximation factor

![Image on page 210, not described yet](images/aa66952c8503.webp)

![Image on page 210, not described yet](images/4c186e8643b8.webp)

![Image on page 210, not described yet](images/18609d0a6f15.webp)

![Image on page 211, not described yet](images/d2b19dbe7b92.webp)

![Image on page 211, not described yet](images/f58bc79bdbbb.webp)

Recalling the analysis of Randomized QuickSort: the event E can be characterized as “in the first l= log4(n) nodes of P there have been \< log4(n2) lucky choices”. We are studying this specific event:

![Formula, read automatically: 3 3](images/93df788e7db2.webp)

![Formula, read automatically: - Xi, 1 ≤i≤l= log4(n2) 3](images/8ce58d7e76ed.webp)

- Xi= 1 if at the itℎ vertex of P there is a lucky choice of the pivot

![Formula, read automatically: - Pr(Xi= 1) = 1 2 ∀i](images/c324fb05e2e8.webp)

- Xi are independent

We want the probability of P(∑ Xi\< log4(n2)) to bound X= ∑ Xi

![Formula, read automatically: l i=1 l i=1 . Given X= ∑ Xi l](images/aba26f3bb7f5.webp)

i=1 , its 3 expected value is as follows:

![Formula, read automatically: μ= E\[X\] = E\[∑Xi\] = ∑E\[Xi\] = ∑1 2 ∗l= 1 3 2 = 1 2 log4(n2) l i=1 i=1 i=1 l l](images/04f6b1a78de0.webp)

Now, let’s apply the following Chernoff bound (the first):

![Formula, read automatically: Pr(X\< (1 −δ)μ) \< e 2 , 0 \< δ≤1 −μδ2](images/bde603950d5d.webp)

![Formula, read automatically: (1 −δ)μ= log4(n2)](images/455f0b11c4b3.webp)

![Formula, read automatically: (1 −δ) 1 2 log4(n2) = log4(n2)](images/6f4a26de4353.webp)

![Formula, read automatically: (1 −δ) log4(n2) = 2 log4(n2)](images/dbc12d800c36.webp)

![Formula, read automatically: (1 −δ) = 2](images/bdb553ebf343.webp)

![Formula, read automatically: −δ= 1](images/01da67a1c9c8.webp)

![Formula, read automatically: δ= −1](images/3f9c595ce153.webp)

We then apply the Chernoff lemma as follows:

![Formula, read automatically: Pr (X\< log4(n)) \< e−log(4 3 3)(n2)](images/6d69b6b77780.webp)

![Formula, read automatically: = e 3) −ln(n2) ln(4](images/695c5ae4e111.webp)

![Formula, read automatically: = (e−ln(n2))ln (4 1 3)](images/dfd3400b507f.webp)

![Formula, read automatically: = ( 1 ln(4 ≃3,47 n2) 3) 1](images/b9c43b98bce9.webp)

![Formula, read automatically: = ( 1 3 n2) = (n−2)3 = n−6 = 1 n6](images/d09e0b399376.webp)

![Image on page 213, not described yet](images/51008b47158c.webp)

![Image on page 213, not described yet](images/e9fd0abe3b32.webp)

![Image on page 213, not described yet](images/6ecb8055e471.webp)

![Image on page 213, not described yet](images/ca005b12e1d1.webp)

![Image on page 214, not described yet](images/229440310c32.webp)

![Image on page 214, not described yet](images/2d3d81062ae3.webp)

To expand a bit on the solution:

Here we have already Pr(Xi= 1) = 6 ln(n) and we need to find μ= E\[X\] = E\[∑ Xi\] = n∗ 6 ln(n) =

![Formula, read automatically: n n n i=1](images/6cb13db12b03.webp)

6ln (n). Now, we find δ:

![Formula, read automatically: (1 + δ)μ= 10ln (n)](images/acfec503fe11.webp)

![Formula, read automatically: (1 + δ)6 ln(n) = 10 ln(n)](images/1caf291587de.webp)

![Formula, read automatically: (1 + δ) = 5](images/f22a7ffdf7f7.webp)

![Formula, read automatically: δ= 2](images/d6ca9e760397.webp)

Now, we use the bound:

![Formula, read automatically: Pr(X\> 10 ln(n)) = Pr(X\> (1 + δ)μ) = Pr (X\> (1 + 2 3) μ)](images/8751de0fe284.webp)

![Formula, read automatically: \< e−6 ln(n) ∗ 4 2 9](images/9b876287a84f.webp)

![Formula, read automatically: \< e−4 3 ln(n)](images/1165e677df7a.webp)

![Formula, read automatically: \< eln(n)−4 3](images/951b5377b10d.webp)

![Formula, read automatically: \< n−4 3](images/8fc581f531a9.webp)

![Formula, read automatically: = 14 n3](images/535134510452.webp)

Which is then verified for the constant c= 4 3 , c\> 0 as showed.

(Note: basically this entire file was translated into English and put as example of exam exercises every year since 2021-2022, since when Scquizzato became the only teacher of this course)

![Image on page 216, not described yet](images/fad4b9236532.webp)

![Image on page 216, not described yet](images/e71bd4c6b773.webp)

![Image on page 217, not described yet](images/d0556535d52a.webp)

![Image on page 217, not described yet](images/879bdbe64aca.webp)

Why this computation? The following explains it exactly:

So, here, we have to first consider Xi. We know they are independent. Now, we simply need to find the expected value. We already have here the probabilty of success given by Pr(Xi= 1) = 1 4e. This applies for alln events since they are independent so:

![Formula, read automatically: μ= E\[X\] = E\[∑E\[Xi\] = n∗1 4e= n 4e n i=1](images/241e9445be12.webp)

Now, we find δ and this is done according to value we have to bound, given by the exercise or explicitly told here like n 2:

![Formula, read automatically: (1 + δ)μ= n 2 (1 + δ) n 2 4e= n (1 + δ) n 2e= n](images/b2be7f6896a9.webp)

![Formula, read automatically: (1 + δ)n= 2e(n)](images/7563e0945a00.webp)

![Formula, read automatically: (1 + δ) = 2e](images/7d6e8c3bfca5.webp)

![Formula, read automatically: δ= 2e−1](images/c76572f51493.webp)

Now that we found δ, let’s plug it in back in the original bound:

![Formula, read automatically: Pr(1 + δ) μ\< ((1 + δ)(1+δ)) (eδ) μ](images/331bc46afd8c.webp)

![Formula, read automatically: = Pr (X\> (1 + 2e−1) n 4e) ≤](images/01c996fbbf79.webp)

![Formula, read automatically: ≤((1 + 2e−1)(1+2e−1)) e2e−1 4e n](images/622b723237a6.webp)

![Formula, read automatically: ≤( e2e−1 4e (2e)(2e)) n](images/301db57a8935.webp)

![Formula, read automatically: ≤( e2e∗e−1 4e 22e∗(e2e)) n](images/1905961697dc.webp)

![Formula, read automatically: ≤(1 4e 22e) e) ∗( 1 n 4e n](images/fc5d845f4c76.webp)

![Formula, read automatically: ≤( 1 n 2e n e−4e) ∗( 1 ) 24e](images/7d47229e2fc5.webp)

![Formula, read automatically: ≤( 1 n n e−4e) ∗( 11)](images/35b085700bca.webp)

![Formula, read automatically: ≤( 1 n e−4e) ∗( 1 )n √2](images/b5185f4d5efc.webp)

To infinity, it dominates the second factor, so we’d have ( 1 n

![Formula, read automatically: √2)](images/1fc883f1f6a6.webp)

![Image on page 220, not described yet](images/8757f4338503.webp)

Here, Approx\_T\_TSP is the older name of Approx\_Metric\_TSP, so it’s useful to know the below graph.

![Image on page 220, not described yet](images/a1208ffe76f5.webp)

![Image on page 221, not described yet](images/f80ba4650ebe.webp)

![Image on page 221, not described yet](images/bd828fde32fe.webp)

To expand properly on the solution – also, if you see some exams ago, we see that this is basically the same thing with bins, but also union bound needs to be applied here.

Let X1 = 1, 2, … m (with m= 6nln(n) jobs and Xi= 1 when the itℎ job gets assigned to processor p.

![Formula, read automatically: Here, Pr(Xi= 1) = 1](images/044176164c4e.webp)

n with Xi independent between each other. The number of jobs received by the processor p is then X= ∑ Xi m i=1 given it holds for each processor.

![Formula, read automatically: Now, find μ= E\[X\] = ∑ E\[Xi\] = m∗ 1 6n(ln(n)) n= n = 6 ln(n) m i=1](images/1d89b7b827e4.webp)

Then, we find δ:

To apply the Chernoff bound, we set 12ln (n) equal to (1 + δ) so:

![Formula, read automatically: (1 + δ)μ= 12 ln(n)](images/c1c445286f53.webp)

![Formula, read automatically: (1 + δ)6 ln(n) = 12 ln(n)](images/0bb96863aab4.webp)

![Formula, read automatically: (1 + δ) = 2](images/da1c05fd9f96.webp)

![Formula, read automatically: δ= 1](images/c66c6c5e9fc3.webp)

Now, we apply the bound:

![Formula, read automatically: Pr(X\> (1 + δ)μ) ≤e 3 −μδ2](images/bd1646bd7834.webp)

![Formula, read automatically: Pr(X\> 1 + 1) 6 ln(n)) ≤ e−6ln(n) 3](images/caeedae1a53b.webp)

![Formula, read automatically: ≤e−2 ln(n)](images/9e0c7559615c.webp)

Recall the property of exponentials and logarithms there, so:

![Formula, read automatically: ≤eln(n−2)](images/b63e3e4c34ad.webp)

Recall from the exercise hint that ln(n) = loge(n)

So, we have:

![Formula, read automatically: eln(n−2) = 1 n2](images/ea761e269b7c.webp)

as the exercise wanted. We showed with high probability the bin with maximum load containing at most 12ln (n) jobs. We applied this for *one* bin, so we have to use now the union bound; simply use the previous result multiplying by all jobs, so m= n 6 ln(n) ∗ n2 = 6nln(n)

![Formula, read automatically: 6n(ln(n)): n 1 1](images/36b25fd6ba61.webp)

To characterize the *no job will exceed*, use the complement event → 1 − 1

![Formula, read automatically: 6nln(n) = 1 −o(n) 1](images/996f7d9782de.webp)

(Note: some exercises of this one was translated into English and put as examples of exam exercises every year of this course since 2021-2022, when only Scquizzato is teaching this course – I put here the English versions of said exercises)

![Image on page 223, not described yet](images/f49dac0e6c00.webp)

![Image on page 223, not described yet](images/8ace55aa6ad5.webp)

Second property holds thanks to the Handshaking lemma, shown in the beginning of this course as graph property.

![Image on page 224, not described yet](images/4bbac2a4aeac.webp)

![Image on page 224, not described yet](images/cb1a615a5ea7.webp)

First exercise is a variant found within the CLRS book, second one comes straight from the theory.

#### 14.15 OLDER EXERCISES

This includes exercises found from old lessons and/or notes in italian and represents a complete translation or solution for all of them. At last to properly conclude this file.

*1. Given a tree with* n *nodes has* m= n−1 *edges, show that a connected graph with* n *nodes has* m≥ n−1 *edges.*

Solution

Reason by contradiction and suppose we have a connected graph G with n nodes and fewer than n− 1 edges. Since G is connected, there exists at least one spanning tree (subgraph with all the vertices as the original graph). So, with m′ the number of edges in T, by definition of a tree we would have m′ =

![Formula, read automatically: n−1.](images/dacf9eb5bea6.webp)

Considering we have a T as subgraph of G, it would have as number of edges a number greater than or equal to the number of edges in T.

Let m be the number of edges in G. Then, m≥ m′ = n−1. This contradicts our initial assumption that G has fewer than n−1 edges.

Therefore, a connected graph with n nodes must have at least n−1 edges. This proof also shows that a connected graph with n nodes and exactly n−1 edges is a tree.

In summary:

- A tree with n nodes has exactly n−1 edges.
- A connected graph with n nodes must contain at least one spanning tree.
- A spanning tree of a graph with n nodes has n−1 edges.
- Therefore, a connected graph with n nodes must have at least n−1 edges.

*2. Consider a labyrinth* L *that has a single entry point* s *and within which is hidden the terrible* *Minotaur. Engineer Theseus must enter* L*, find the Minotaur, kill it, and exit* L*. Find an appropriate* *representation of the labyrinth as a graph and show how, by exploiting the DFS algorithm, ing. Theseus* *can successfully accomplish his mission. Assume that the labyrinth is connected, in the sense that* *every point in it can be reached from* s*.*

The following peculiarities can be added to the nodes of the graph-maze L = (V, E):

- s∈L and the gateway node, i.e., the entry and exit node from the maze L

![Formula, read automatically: - ∀ v∈L:](images/de13c93cb3cc.webp)

a. LV\[v\]. ℎasMinotaur= true if there is Minotaur at that node

![Formula, read automatically: b. LV\[v\]. ℎasMinotaur= false otherwise](images/b5c67f2a3df7.webp)

∃! v∈L: LV\[v\]. ℎasMinotaur= true, which means there is only a Minotaur inside of the labyrinth L.

![Formula, read automatically: MinotaurDFS(G, v)](images/d8b60668063c.webp)

![Formula, read automatically: LV \[v\]. ID ← 1](images/748f1741acf3.webp)

![Formula, read automatically: if (LV \[v\]. ℎasMinotaur= true)](images/41a86c326c6d.webp)

![Formula, read automatically: killTℎeMinotaur()](images/2a4b35436678.webp)

![Formula, read automatically: return true](images/0db1543de335.webp)

![Formula, read automatically: forall e∈G. incidentEdges(v): do](images/dab900e223d6.webp)

![Formula, read automatically: if(LE\[e\]. label = null) tℎen](images/24f946311657.webp)

![Formula, read automatically: w←G. opposite(v, e)](images/06e3c7808897.webp)

![Formula, read automatically: if(LV \[w\]. ID = 0) tℎen](images/908611aa720b.webp)

![Formula, read automatically: LE\[e\]. label ← ARIADNE’S ROPE](images/4fab28567fd0.webp)

![Formula, read automatically: killed= DFS(G, w)](images/1602e09b25de.webp)

![Formula, read automatically: if (killed= true)](images/a33b4c5bddcf.webp)

![Formula, read automatically: return true](images/c43182c91bf0.webp)

*3. Let graph* G= (V, E) *be an undirected graph with* k\> 1 *connected components. Design an* *algorithm that adds* k−1 *edges to G to make it connected and analyze its complexity. Assume that* *you can add an edge* (u, v) ∉E *in constant time by invoking the method* G. addEdge(u, v).

Solution

![Formula, read automatically: ConnectDFS(G, v)](images/3c3e758b41ef.webp)

![Formula, read automatically: for v←1 to n: do](images/81aaa814db0d.webp)

![Formula, read automatically: LV \[v\]. ID ← 0](images/aae0321c1b6d.webp)

![Formula, read automatically: pv←NIL](images/3da44c0ccc9e.webp)

![Formula, read automatically: for v←1 to n do](images/9f2c49aa9229.webp)

![Formula, read automatically: if(LV \[v\]. ID= 0) then](images/e932e3e37222.webp)

![Formula, read automatically: DFS(G, v)](images/b96087a6cb65.webp)

![Formula, read automatically: if (pv ! = NIL) then](images/54f511b26e12.webp)

![Formula, read automatically: G. addEdge(pv, v)](images/849340d422e8.webp)

![Formula, read automatically: pv←v](images/d7b2eb450b05.webp)

*Correctness*: The algorithm works in that it is an enrichment of DFS(G, v) in which the variable pv indicating the starting node of the previous connected component Cs−1.

When I identify an unconnected component with starting node v, it is called DFS(G, v): in this way I select all nodes in Cs (∀ v∈Cs, LV\[v\]. ID ← 1).

Once DFS(G, v) is finished, the algorithm checks if a connected component Cs−1 has already been found previously, with starting node starting pv. If yes, it proceeds to connect the starting nodes of Cs and Cs−1 by calling a function G. addEdge(pv, v).

*Complexity*: O(n+ m), same as for DFS.

*4. Let be the unconnected graph* G= (V, E) *with n vertices and* m *edges. Design an algorithm that* *counts the pairs of vertices* u, v∈V *such that* u *and* v *are reachable from each other via paths,* *analyzing their complexity. To have full score, the complexity must be* O(n+ m) *(let us recall that from* *a set of* K *objects one can form* K(K−1) *distinct pairs).*

2

Solution

The idea is to use a modified BFS to determine, for each connected component of G, its K cardinality by adding the value K(K − 1) to the count of pairs of vertices reachable one from each other.

2

Suppose we have modified BFS(G, v) by defining a cardinality variable initialized to 0 that is incremented each time a vertex is visited and whose value is returned in the output.

![Formula, read automatically: Algorithm: ReacℎablePairs(G)](images/47ed61ca9d00.webp)

Input: undirected and unconnected graph G= (V, E)

Output: Number of pairs u, v ∈ V reachable from each other

![Formula, read automatically: count←0](images/1fdab23dee78.webp)

![Formula, read automatically: for v ← 1 to n: do](images/54bd82e2c884.webp)

![Formula, read automatically: if (LV \[v\]. ID = 0) tℎen](images/250bc8266269.webp)

![Formula, read automatically: K ← BFS(G, v)](images/8672a539cec2.webp)

![Formula, read automatically: count ← count + K(K−1) 2](images/e7beb4f7a9e6.webp)

![Formula, read automatically: return count](images/b7feeb6c25ac.webp)

*Analysis*

The correctness of the algorithm is immediate (given we simply use BFS and then add a constant number of objects), and the changes made to BFS do not alter its complexity, leaving it intact at O(n+

![Formula, read automatically: m).](images/e42a8daef964.webp)

5. Let be the directed and connected graph G= (V, E) in which each vertex has degree exactly c, with c \> 2. Let us consider the execution of BFS(G, s) from an arbitrary vertex s ∈ V . Prove by induction on i that the level Li generated by BFS(G, s) contains ≤ c∗(c − 1)i−1 vertices ∀ i ≥ 0.

Base Case: i= 0 contains only 1 vertex.

Rec. step: Let us fix i ≥ 1 and assume, as an inductive assumption, that \|LJ\| ≤c∗(c−1)j−1 ∀0 ≤j≤ i vertices of level Li+1 are all adjacent to vertices of level i, and since each vertex v∈Li has c neighbors, of which, however, at least one is in the level Li−1. We conclude that:

![Formula, read automatically: \|Li+1\| ≤(c−1) ∗\|Li\| ≤(c−1) ∗c∗(c−1)i−1 = c∗(c−1)i](images/336cfe1bbf33.webp)

*6. The maximum spanning tree of a graph is an ST of max cost, that is, whose sum* ∑ w(e) e∈T *is max.*

*Give an algorithm for this problem that uses an algorithm as a procedure to solve the MST problem.*

Solution

Algorithm:

- multiplies the weights of all sides by −1.
- applies Kruskal's algorithm

*7. Consider a directed graph* G= (V, E) *with weights on nonnegative sides. Under what conditions is* *there a unique shortest path from* s∈V *to* t∈V *?*

- *When all weights are positive and distinct integers*
- *When all weights are powers of* 2 *distinct*
- *When it is worth* 1 *and the graph contains no direct cycles*

Solution

The second one is the correct answer: Two sums of distinct powers of 2 can never be the same number (consider that the numbers are written in binary). For 1 and 3 there are counterexamples.

8. *Consider a directed graph* G= (V, E) *with weights on nonnegative sides. Let the bottleneck of path* *as the maximum weight of its sides (instead of the sum of the weights on all sides). Modify Dijkstra's* *algorithm to compute,* ∀ v∈V *, the smallest bottleneck on all possible paths from a starting node* s *to* *v. The algorithm must have complexity* O(m∗n).

Solution

Replace, in the 1st in the 3rd line of the while loop of Dijkstra's algorithm,len(v) + l(v∗,w∗) with

![Formula, read automatically: max{len(v), l(v,w)} + lv∗,w∗ with max {len(v∗}, l(v∗,w∗)}](images/e5507faa9f14.webp)

![Formula, read automatically: Dijkstra(G, s)](images/e1314eff4610.webp)

![Formula, read automatically: X←{s}](images/d801bc40808a.webp)

![Formula, read automatically: len(s) ←0](images/e4594cf003fd.webp)

![Formula, read automatically: len(v) ←+∞ ∀ v≠s](images/fa3ff06b1c42.webp)

![Formula, read automatically: while tℎere is an edge v, w witℎ v∈X, w∉X: do](images/4f25153b6fd7.webp)

![Formula, read automatically: (v∗, w∗) ←sucℎ an edge minimizing max {len(v), l(v,w)}](images/7a472e9d5c6d.webp)

![Formula, read automatically: X←X∪w∗](images/cbfb0fd89eb5.webp)

![Formula, read automatically: len(w∗) = max {len(v∗), l(v∗,w∗)}](images/94d6b286fe97.webp)

9. *Let* Gc *be the complement graph of* G *(contains exactly those sides that are not present in* G*). If* V∗ *is* *a vertex cover of* G *then it holds that* V∖V∗ *is a clique of maximum size in* Gc*(clique: the subgraph* *largest complete there is). Is it possible to approximate the clique problem by applying a 2-* *approximation algorithm for vertex cover?*

No, in general the reduction functions between problem don’t preserve their approximation factor. In this case, the size of the clique of maximum size in G is \|cmax\| = n

![Formula, read automatically: 2. So in Gc:\|V∗\| = n− n n](images/fffe504ee4f9.webp)

2 = 2. We apply Approx\_Vertex\_Cover(Gc) →V*′*. It could be \|V′\| = n so 2\|V∗\|. So, the clique of size n−n= 0 is returned and does not approximate for any ρ(n).

10. *The problem is: Given* G= (V, E) *find a loop if it exists. Design and analyse an algorithm based on* *BFS to solve the problem with complexity* O(n+ m)*. Hint: use the fact that there exists a loop in* G *if* *and only if the execution of BFS labels one edge as CROSS EDGE.*

Solution

Without loss of generality, assume the graph is connected (if not, do the following for each connected component). Pick an arbitrary vertex as root and do a BFS, while maintaining a BFS tree.

The BFS tree initially contains the root and at each point, when you encounter an edge to a new vertex, the new vertex is added to the tree and the edge is added between the new vertex and the parent. If at any point you encounter an edge from a node to a seen vertex, then there is a cycle in the graph, and you can return the cycle by tracing the path from each end point of the latest edge backwards in the BFS tree till they meet (linear time) and displaying it in the correct order. If the BFS ends without incident, there is no cycle. BFS runs in linear time on the edges/vertices, as each edge/vertex is visited only once.

![Formula, read automatically: procedure BFS(G, s)](images/ef8044e21f24.webp)

![Formula, read automatically: visit(s)](images/72ada44ae0af.webp)

![Formula, read automatically: LV\[s\]. ID= 1](images/b4d9ef9947d9.webp)

![Formula, read automatically: Create a set L0 containing s](images/c74ce77795e5.webp)

![Formula, read automatically: i= 0](images/ff885d778465.webp)

![Formula, read automatically: while (!Li. isEmpty()) do:](images/85ec18d96c65.webp)

![Formula, read automatically: Create a empty set ofvertices Li+1](images/2c7be0bb3996.webp)

![Formula, read automatically: for each v∈Li do:](images/994a8686b18a.webp)

![Formula, read automatically: for each e∈G. incidentEdges(v) do:](images/65d3191a9abc.webp)

![Formula, read automatically: if LE\[e\]. label= null then](images/37604b08a61d.webp)

![Formula, read automatically: w= G. opposite(v, e)](images/784121e4ee02.webp)

![Formula, read automatically: if Lv\[w\]. ID= 0 then](images/ad778ac8943f.webp)

![Formula, read automatically: LE\[e\]. label= DISCOVERY EDGE](images/295707a926d1.webp)

![Formula, read automatically: visit w](images/cae0acb96964.webp)

![Formula, read automatically: LV\[w\]. ID= 1](images/4379e752df08.webp)

![Formula, read automatically: LV\[v\]. parent= u // Set tℎe parent of v as u](images/e9d87b4f8569.webp)

![Formula, read automatically: add w in Li+1](images/b4d33fc16028.webp)

![Formula, read automatically: else](images/0c3d27486bd2.webp)

![Formula, read automatically: LE\[e\]. label= CROSS EDGE](images/6fd7062b95e9.webp)

![Formula, read automatically: // Found a cycle, return tℎe cycle](images/0048c52e8f9f.webp)

![Formula, read automatically: return get\_cycle(u, v, e)](images/70e58c60b069.webp)

![Formula, read automatically: i= i+ 1](images/65ef49764741.webp)

![Formula, read automatically: procedure get\_cycle(u, v, e):](images/ec51ca08ce51.webp)

![Formula, read automatically: // Trace tℎe patℎ from u to v in tℎe BFS tree](images/e790271e3be3.webp)

![Formula, read automatically: patℎu = \[\]](images/8274b933c262.webp)

![Formula, read automatically: curr = u](images/6669aa1c7819.webp)

![Formula, read automatically: wℎile curr ! = v:](images/0b4218e22177.webp)

![Formula, read automatically: patℎu. append(curr)](images/651b6160d362.webp)

![Formula, read automatically: curr= LV\[curr\]. parent](images/a03db650c548.webp)

![Formula, read automatically: patℎu. append(v)](images/5ce35827902b.webp)

![Formula, read automatically: patℎu. reverse()](images/32da0c6d6692.webp)

![Formula, read automatically: // Trace tℎe patℎ from v to u in tℎe BFS tree](images/c7e816a1475d.webp)

![Formula, read automatically: patℎv= \[\]](images/1c94c0a3b68b.webp)

![Formula, read automatically: curr= v](images/6dd9fa039f16.webp)

![Formula, read automatically: wℎile curr ! = u:](images/3903ce0cf88c.webp)

![Formula, read automatically: patℎv. append(curr)](images/636d1d1d83e9.webp)

![Formula, read automatically: curr = LV\[curr\]. parent](images/e8f5ee4da18e.webp)

![Formula, read automatically: patℎ\_v. append(u)](images/2b548e196def.webp)

![Formula, read automatically: // Construct tℎe cycle by combining tℎe two patℎs and tℎe edge e](images/b0be0c45e507.webp)

![Formula, read automatically: cycle = patℎu+ \[e\] + patℎv\[1:\]](images/361264225c2d.webp)

![Formula, read automatically: return cycle](images/06c9f41ebb9d.webp)

*11. Let* G= (V, E) *be a disconnected graph with* n *vertices and* m *edges. Design an algorithm to count* *the number of pairs* u, v∈V *such that* u *and* v *are connected with a path. Analyse the complexity of* *the algorithm. There is a solution with complexity* O(n+ m).

Solution

To count the number of pairs, we simply need to count the number of edges connected between each traversal done by the algorithm, may it be DFS or BFS.

![Formula, read automatically: function countPairs(G, V):](images/1599b1ae188e.webp)

![Formula, read automatically: count = 0 // Initialize count of pairs](images/0441fab57bd4.webp)

![Formula, read automatically: for eacℎ v in V:](images/9532b73413be.webp)

![Formula, read automatically: if LV\[v\]. ID = 0: // If vertex v is not visited](images/f91d0c6b2e89.webp)

![Formula, read automatically: visit(v) // Mark vertex v as visited](images/0c0ba8d03746.webp)

![Formula, read automatically: count += DFS(G, v) − 1 // Increment count by tℎe number of reacℎable vertices from v](images/7a0dd415a607.webp)

![Formula, read automatically: return count](images/a693697d559c.webp)

![Formula, read automatically: procedure DFS(G, v):](images/5178e0b6694e.webp)

![Formula, read automatically: visit(v)](images/673ab21bcbed.webp)

![Formula, read automatically: LV\[v\]. ID = 1](images/194aece4fecb.webp)

![Formula, read automatically: // Initialize count to include tℎe current vertex](images/47dbda2184b1.webp)

![Formula, read automatically: count = 1](images/00bd072d2e4b.webp)

![Formula, read automatically: for all e in G. incidentEdges(v):](images/e24c8b380741.webp)

![Formula, read automatically: if LE\[e\]. label = null:](images/094b58d4a5df.webp)

![Formula, read automatically: w = G. opposite(v, e)](images/c5a14234bec0.webp)

![Formula, read automatically: if LV\[w\]. ID = 0:](images/d73270634aff.webp)

![Formula, read automatically: LE\[e\]. label = DISCOVERY EDGE](images/43f8384d2b7b.webp)

![Formula, read automatically: // Recursive call to DFS](images/a4ecc02c54b9.webp)

![Formula, read automatically: count += DFS(G, w)](images/d8adfc91f6ca.webp)

![Formula, read automatically: else:](images/5b36ec31021c.webp)

![Formula, read automatically: LE\[e\]. label = BACK EDGE](images/dd343661737d.webp)

![Formula, read automatically: return count](images/ce93c8b9c13f.webp)

*12. Let* G= (V, E) *be a graph with* n *vertices and* m *edges. Develop an algorithm that returns a vertex* i∈V *that can reach (with paths)* ≥ n 2 *other vertices. Analyse the complexity of the algorithm. If such a* *vertex does not exist the algorithm returns null.*

Solution

Here's the algorithm:

1. Initialize an empty set reacℎable to store the vertices reachable from each vertex.

2. For each vertex v in V, perform a DFS traversal starting from v*v* to mark all reachable vertices.

3. During each DFS traversal, keep track of the vertices reachable from v and add them to the set.

4. After completing DFS traversal for all vertices, iterate through each vertex i*i* and check if the number of vertices reachable from i is greater than or equal to n 2.

5. If such a vertex i is found, return i; otherwise, return null.

![Formula, read automatically: function findVertexWitℎReacℎability(G, V):](images/c4b476797e66.webp)

![Formula, read automatically: // Initialize a variable to store tℎe minimum reacℎability count](images/6f13b1b31ff6.webp)

![Formula, read automatically: minReacℎability = 2 \|V\|](images/96bb9c89a608.webp)

![Formula, read automatically: // Iterate tℎrougℎ eacℎ vertex v in V](images/d16bb4ec577a.webp)

![Formula, read automatically: for eacℎ v in V:](images/9532b73413be.webp)

![Formula, read automatically: // Initialize a variable to count tℎe reacℎable vertices from v](images/52aada68fa98.webp)

![Formula, read automatically: reacℎableCount = 0](images/468f1aedb447.webp)

![Formula, read automatically: // Perform DFS traversal from vertex v](images/45ae2603fcf7.webp)

![Formula, read automatically: DFS(G, v)](images/92cb94e9dff9.webp)

![Formula, read automatically: // Cℎeck tℎe reacℎability of eacℎ vertex w](images/95ad75ba38e9.webp)

![Formula, read automatically: for eacℎ w in V:](images/e43d314e20fa.webp)

![Formula, read automatically: // If w is reacℎable from v, increment tℎe reacℎable count](images/65eb8b2b27e7.webp)

![Formula, read automatically: if L\_V\[w\]. ID = 1:](images/d4318d471d44.webp)

![Formula, read automatically: reacℎableCount = reacℎableCount + 1](images/ea7ebf9934bc.webp)

![Formula, read automatically: // If tℎe reacℎable count is greater tℎan or equal to minReacℎability, return v](images/d3c198eca86e.webp)

![Formula, read automatically: if reacℎableCount \>= minReacℎability:](images/c0166f142f79.webp)

![Formula, read automatically: return v](images/fdbaad69e596.webp)

![Formula, read automatically: // If no sucℎ vertex is found, return null](images/e13e006e9788.webp)

![Formula, read automatically: return null](images/2cf79f2c0d21.webp)

![Formula, read automatically: procedure DFS(G, v):](images/5178e0b6694e.webp)

![Formula, read automatically: // Mark vertex v as visited](images/ada1bac4742d.webp)

![Formula, read automatically: visit(v)](images/673ab21bcbed.webp)

![Formula, read automatically: // Iterate tℎrougℎ all incident edges of vertex v](images/117fe13c38fb.webp)

![Formula, read automatically: for all e in G. incidentEdges(v):](images/0b2d12aa7aea.webp)

![Formula, read automatically: // Get tℎe opposite vertex w of edge e](images/e2c35f409a92.webp)

![Formula, read automatically: w = G. opposite(v, e)](images/4e0ee2225a78.webp)

![Formula, read automatically: // If vertex w ℎas not been visited yet, recursively call DFS](images/eb6cce4fb691.webp)

![Formula, read automatically: if LV\[w\]. ID = 0:](images/efbd187d93a1.webp)

![Formula, read automatically: DFS(G, w)](images/208c13f87b7f.webp)

*13. Let* G= (V, E) *be the (non-direct) Facebook graph in which the vertices represents profiles, and* *the edges represents friendships. Assume* G *is connected (actually it is not). Define the separation* *between two profiles* u≠v∈V *as the number of edges in the shortest path from* u *to* v *in* G*. Design* *and analyze an algorithm to determine the maximum separation between two profiles in* G*.*

Solution

*Here's the algorithm:*

*1. Initialize a variable* maxSeparation *to store the maximum separation between two profiles.*

*2. For each vertex* u *in* V*, perform BFS traversal starting from* u *to find the shortest path to all* *other vertices.*

*3. During BFS traversal, maintain a distance array* dist\[v\] *for each vertex* v*, where* dist\[v\] *represents the shortest distance from* u *to* v*.*

*4. After completing BFS traversal for all vertices, iterate through each pair of profiles* (u, v) *and* *update the maximum separation if necessary.*

*5. Return the maximum separation.*

*14. Can you come up with an example of a graph for which* Approx\_Vertex\_Cover *always gives a* *suboptimal solution?*

Solution

An example of a graph for which the Approx\_Vertex\_Cover algorithm always yields a suboptimal solution is the star graph.

A star graph consists of a central node (or vertex) connected to n−1 leaf nodes (where n is the total number of nodes in the graph). In this case, the optimal vertex cover consists of just the central node, as it covers all the edges connected to the leaf nodes.

However, the Approx\_Vertex\_Cover algorithm works by iteratively selecting an edge, adding both its endpoints to the vertex cover, and removing all the edges incident to these two vertices. In a star graph, the algorithm would end up selecting all the leaf nodes along with the central node, yielding a suboptimal solution, as the optimal solution would only include the central node.

*15.* Given the following graph represented by the adjacency matrix:

![Image on page 233, not described yet](images/b1f8ddab525c.webp)

a) Draw the graph b) Execute DFS from vertex a and show the obtained DFS tree c) Same as previous point but for BFS

![Image on page 234, not described yet](images/1cd2650401b8.webp)

*16.* Given the following weighted graph, represented by an adjacency matrix:

a) List the MST edges in the order they were determined by Kruskal’s algorithm b) Do the same using Prim’s algorithm

Solution

Given:

![Image on page 234, not described yet](images/5b1fdf6cd1ae.webp)

We should consider for example weights on this graph in order to make it work, for example:

![Image on page 234, not described yet](images/7d9f96bb2187.webp)

![Formula, read automatically: Kruskal: {g, f}, {a, e}, {a, c}, {b, g}, {c, d}, {a, c}, {a, f}](images/2fe7275abf4d.webp)

![Formula, read automatically: Prim:{a, c}, {a, f}, {a, e}, {a, f}, {b, g}, {c, d}](images/76bfa4bf4aef.webp)

17. *Given the following graph, show the set of edges returned by* Approx\_Vertex\_Cover(G)*, briefly* *describing the algorithm*.

Assuming once again we may be talking here about:

![Image on page 234, not described yet](images/7a093e84c386.webp)

Remember logic and pseudocode of the approx algo:

- Choose *any* edge
- Add its endpoints to the solution
- “Remove” the covered edges
- Repeat

![Formula, read automatically: procedure Approx\_Vertex\_Cover(G)](images/4012ec6f66ba.webp)

![Formula, read automatically: V′ = ∅](images/1ed48d99ac4b.webp)

![Formula, read automatically: E′ = E](images/dae25b9b3701.webp)

![Formula, read automatically: while E′ ≠∅: do](images/a3cbc45fb949.webp)

![Formula, read automatically: Let (u, v) be an arbitrary edge of E′](images/ac7cb7835622.webp)

![Formula, read automatically: V′ = V′ ∪{u, v}](images/eb44d13c028a.webp)

![Formula, read automatically: E′ = E′ ∖{(u, z), (v, w)}](images/b4b5c3abb81c.webp)

![Formula, read automatically: // remove edges tℎat ℎave u and v as endpoints](images/1279971bf48d.webp)

![Formula, read automatically: return V′](images/bc93f965f5e2.webp)

*Complexity*: O(n+ m)

So, here we would have the part in red above.

6) (a) *Give matching and maximal matching definition* (b) *Show a graph in which* Approx\_Vertex\_Cover *returns a solution of cost exactly twice the optimal* *vertex cover*

A matching in a graph is a set of edges without common vertices, while a maximal matching is a matching which cannot be increased.

For point (b), this was shown here.
