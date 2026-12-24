---
title: "Advanced Algorithms Theory Swiss Knife"
lang: en
pages: 55
---

# Advanced Algorithms Theory Swiss Knife

![Image on page 1, not described yet](images/2e3d183e9bad.webp)

## ADVANCED ALGORITHMS THEORY SWISS KNIFE

![Image on page 1, not described yet](images/72230adf3262.webp)

GABRIEL ROVESTI

**Disclaimer**

This file contains basically a refined version of full notes (and of my full theory file) to summarize the theory content and make it clearly visible if possible in a proper way, concise but understandable. This respects and follows, both chronologically and logically, the topics seen in 2023/2024.

### 2 GRAPH – GENERAL DEFINITIONS

- G= (V, E) as the graph itself
- V = set of vertices (aka nodes)
- E⊆V x V (cartesian product = all) is a collection of edges
- an edge is a pair of vertices (u, v)
- it indicates the connection between two nodes
- a connection of vertices allows for repetition
- directed graphs, which happens if (u, v) ≠(v, u)
- undirected graphs, which happens if (u, v) = (v, u)
- arc = edge inside directed graphs (also called *directed edges*)
- given an edge e= (u, v)
- e is incident on u and v (happens if vertex if one of endpoints in that edge)
- u and v are adjacent (there is an edge between the two vertices)
- neighbors of a vertex: all vertices v s.t. (u, v) ∈E
- all vertices directly connected to a given vertex by an edge
- degree of a vertex v, denoted as d(v) or degree(v)
- the number of edges incident on v

![Formula, read automatically: • path: u1, u2 … uk and (ui, ui+1) ∈E, ∀ 1 ≤i≤k](images/7d2058fc9033.webp)

- finite/infinite sequence of nodes which joins a sequence of vertices via edges
- simple path: ui (all vertices) are all distinct
- same definition as above and vertices/nodes are all distinct/so are the edges
- e.g., 5,1,8,7,6,1,4 has 1 repeated twice so it’s not simple
- cycle: simple path s.t. u1 = uk (starts from a given vertex/ends at same node)

![Formula, read automatically: • subgraph: G′ = (V′, E′) s. t. • V′ ⊆V • E′ ⊆E](images/f05f0b62ff24.webp)

- the edges of E′ are incident only on vertices of V′
- in words: it is a subset of the larger original graph
- spanning subgraph: a subgraph with V′ = V
- a subgraph which “spans” the original graph (so there are all the vertices)
- following other definitions
- subgraph obtained by edge deletions only but retaining all vertices
- so it’s a subgraph of G with same vertex set as G
- connected graph: if ∀u, v∈V, ∃ a path from u to v
- connected components: a partition of G in subgraphs Gi= (Vi, Ei), ∀ 1 ≤i≤k s. t.
- Gi is connected ∀i

![Formula, read automatically: • V= V1 ∪V2 ∪… ∪Vk • E= E1 ∪E2 ∪… ∪Ek](images/e9726ed2c840.webp)

- ∀i≠j there is no edge between Vi and Vj
- tree: connected graph without cycles
- any two vertices are connected by *exactly* one path
- forest: set of trees (disjoint)
- also = undirected graph in which any two vertices are connected by *at most* one path
- spanning tree: a spanning subgraph connected and without cycles
- spanning forest: a spanning subgraph without cycles

Generally, remember:

- n= \|V\| (number of nodes)
- m= \|E\| (number of edges)
- the size of a graph is n+ m

There are also multiple ways of representing:

- an adjacency list
- an array A of n lists, one ∀ vertex v∈V (consider the example below)
- each containing all the vertices adjacent to v (represented by table below)

![Image on page 7, not described yet](images/68811f19d19c.webp)

![Image on page 7, not described yet](images/8c34b45ebe27.webp)

| 1 | 2,5 |
| --- | --- |
| 2 | 1,3,4,5 |
| 3 | 2,4 |
| 4 | 2,5,3 |
| 5 | 4,1,2 |

What if directed? Only vertices pointed for that vertex.

- Pro: space usage θ(n+ m) i.e. linear
- Con: no quick way to determine if a given edge is in the graph
- an adjacency matrix
- a n x n matrix A s.t. A\[i, j\] = 1 if edge(i, j) ∈E, 0 otherwise

![Image on page 7, not described yet](images/a7ddf694e9f1.webp)

- If graph is directed → the matrix is *asymmetric*
- If graph is undirected → the matrix is *symmetric*

In case of a *weighted graph*, each cell of the matrix has either the value of the edge weight (as number) w or −/null to represent null costs. This kind of graph represents costs, capacities, etc.

- Pro: Quick to determine if a given edge is present
- Con: Space required is θ(n2) → can be superlinear in the input size
- if number of vertices increases, the space required by matrix grows quadratically

### 3 DEPTH FIRST SEARCH - DFS

#### 3.1 DESCRIPTION

The algorithm starts at the root node (selecting some arbitrary node as the root node in the case of a graph) and explores as far as possible along each branch before backtracking. It may find:

- new edges (discovery edge)
- non-tree edges, linked to ancestors (back edges)

Visit a vertex, then a neighbor of the vertex, then a neighbor of the neighbor – these are all neighbours, classified with adjacency lists.

#### 3.2 ALGORITHM

![Formula, read automatically: procedure DFS(G, V)](images/8c1e92ad6c5e.webp)

![Formula, read automatically: visit v](images/c679b1ab35d7.webp)

![Formula, read automatically: LV\[v\]. ID= 1](images/1fd22ea94b2e.webp)

![Formula, read automatically: for all e∈G. incidentEdges(v): do](images/86a9eddf3f56.webp)

![Formula, read automatically: if LE(e). label= null then](images/a737873fbcda.webp)

![Formula, read automatically: w= G. opposite(v, e)](images/b3d4387a3558.webp)

![Formula, read automatically: if LV\[w\]. ID= 0 then](images/85f53843fb5b.webp)

![Formula, read automatically: LE\[e\]. label= DISCOVERY EDGE](images/eaa4e61a6273.webp)

![Formula, read automatically: DFS(G, w)](images/7bc4e668bcb1.webp)

![Formula, read automatically: else](images/e0297efa3ceb.webp)

![Formula, read automatically: LE\[e\]. label= BACK EDGE](images/2b48718274d7.webp)

#### 3.3 COMPLEXITY

Given:

- ns: number of vertices of Cs (one invocation ∀v∈Cs)
- ms: number of edges of Cs (costs related to node, excluding recursive invocations inside)

The complexity overall is:

![Formula, read automatically: θ(∑d(v)) = θ(ms) v∈Cs](images/be115200a96e.webp)

More in general: O(n+ m) – n vertices and m edges

#### 3.4 APPLICATIONS

There are several:

- s−t path (between two generic vertices)
- done adding a parent field
- finding cycles
- use parent field on vertices and ancestor on edges
- find connected components
- run the algorithm n times
- consider all untouched vertices
- see which have back edges, meaning they “close” the cycle
- otherwise, return
- find a spanning tree

### 4 BREADTH FIRST SEARCH - BFS

#### 4.1 DESCRIPTION

The algorithm is iterative, starts from a source vertex and visits all vertices connected to a specific component, partitioning them in levels according to their distance. It still has discovery edges:

- but adds cross edges – which connect vertices at different levels

#### 4.2 ALGORITHM

![Formula, read automatically: procedure BFS(G, s)](images/003f030b01ec.webp)

![Formula, read automatically: visit(s)](images/33adf8014a8d.webp)

![Formula, read automatically: LV\[s\]. ID= 1](images/79925536f6ec.webp)

![Formula, read automatically: Create a set L0 containing s](images/955b44f1d412.webp)

![Formula, read automatically: i= 0](images/ff885d778465.webp)

![Formula, read automatically: while (!Li. isEmpty) do:](images/fa282c517091.webp)

![Formula, read automatically: Create a set ofvertices Li+1](images/a8c6e0453a7a.webp)

![Formula, read automatically: for each v∈Li do:](images/994a8686b18a.webp)

![Formula, read automatically: for each e∈G. incidentEdges(v) do:](images/65d3191a9abc.webp)

![Formula, read automatically: if LE\[e\]. label= null then](images/37604b08a61d.webp)

![Formula, read automatically: w= G. opposite(v, e)](images/784121e4ee02.webp)

![Formula, read automatically: if Lv\[w\]. ID= 0 then](images/17f2ae211fdb.webp)

![Formula, read automatically: LE\[e\]. label= DISCOVERY EDGE](images/295707a926d1.webp)

![Formula, read automatically: visit w](images/abd4f225ab40.webp)

![Formula, read automatically: LV\[w\]. ID= 1](images/4379e752df08.webp)

![Formula, read automatically: add w in Li+1](images/b4d33fc16028.webp)

![Formula, read automatically: else](images/0c3d27486bd2.webp)

![Formula, read automatically: LE\[e\]. label= CROSS EDGE](images/e31deaed4e60.webp)

![Formula, read automatically: i= i+ 1](images/65ef49764741.webp)

#### 4.3 COMPLEXITY

![Formula, read automatically: O(n+ m)](images/10affbc461dd.webp)

#### 4.4 APPLICATIONS

- Same as for DFS in θ(n+ m) time

So, again:

- s−t path (between two generic vertices)
- done adding a parent field
- finding cycles
- use parent field on vertices and ancestor on edges
- find connected components
- run the algorithm n times
- consider all untouched vertices
- see which have back edges, meaning they “close” the cycle
- otherwise, return
- find a spanning tree

### 5 MINIMUM SPANNING TREE – MST

- Input: a graph G= (V, E) undirected, connected and *weighted*
- A weight w: E→ℝ
- defines w(u, v) = cost of edge (u, v)
- Output: a spanning tree T⊆E of G s.t. w(t) = ∑ w(u, v) u,v∈T is minimized
- Goal is minimizing the sum for all weights of every edge of the tree

#### 5.1 GENERIC GREEDY ALGORITHM

![Formula, read automatically: procedure Generic−MST(G)](images/d273e5f649e1.webp)

![Formula, read automatically: A= ∅](images/7304447d81b1.webp)

![Formula, read automatically: while A does not form a spanning tree do:](images/224643739bc3.webp)

![Formula, read automatically: find an edge (u, v) tℎat is safe for A // crucial step](images/04ca8d59b02f.webp)

![Formula, read automatically: A= A∪{(u, v)} // add vertices to A](images/0da1ca2075af.webp)

![Formula, read automatically: return A // A is an MST](images/c5ca2c36e9c5.webp)

#### 5.2 DEFINITIONS

- A cut of graph G= (V, E) is a partition of V→(S, V∖S)
- in words, a partition of vertices into two disjoint subsets
- it can be done on one or more edges
- An edge (u, v) ∈E crosses a cut (S, V∖S) if v∈S and v∈V∖S (or viceversa)
- so, if its endpoints lie in different subsets of the partition defined by the cut - A cut respects a set of edges A if no edge of A *crosses* the cut
- Given a cut, an edge that crosses the cut and is of minimum weight is called light edge (for that cut) → they are useful, because when included in MSTs, they have minimum weight

There is also the *minimum cut*, for which we have d(v) ≥t ∀v∈V, where t is a generic size of graph. Summing up all n vertices, we obtain ∑ d(v) ≥tn, concluding it’s ∑ d(v) = 2m.

![Formula, read automatically: v∈V v∈V](images/96b6f6d8c035.webp)

### 6 PRIM’S ALGORITHM

#### 6.1 DESCRIPTION

The algorithm is iterative and selects light edges at every step, growing a spanning tree from there. Consider this gif to see the running. We have to preserve “safe edge” property – take only minimal edges not already inside of the tree.

#### 6.2 ALGORITHM

![Formula, read automatically: procedure Prim(G, S)](images/a1cedde38649.webp)

![Formula, read automatically: X= {S}](images/70d8f8533377.webp)

![Formula, read automatically: A= ∅](images/2e066f8962d7.webp)

![Formula, read automatically: while tℎere is an edge (u, v) witℎ u∈X and v∉X do:](images/006eb45e473c.webp)

![Formula, read automatically: (u∗, v∗) = a minimum weigℎt sucℎ edge (aka ligℎt edge)](images/31d22aadf233.webp)

![Formula, read automatically: add vertex v∗ to X](images/4b321dc602ba.webp)

![Formula, read automatically: add edge (u∗, v∗) to A](images/5c48e4028bd9.webp)

![Formula, read automatically: return A](images/33953d27671f.webp)

#### 6.3 COMPLEXITY

![Formula, read automatically: O(m∗n)](images/7f979d397b0d.webp)

#### 6.4 EXAMPLE OF EXECUTION FOR EXAM

![Image on page 13, not described yet](images/a7d22ddcc3a4.webp)

![Formula, read automatically: Traversal: (a, e), (a, b), (e, f), (b, c), (c, d)](images/13916ad89a92.webp)

### 7 EFFICIENT PRIM – HEAP IMPLEMENTATION

#### 7.1 DESCRIPTION

The previous is not so efficient in large structures. The right kind of data structure to improve the algorithm is a *priority queue*, implemented with a heap.

- Recap about this data structure
- insert → add an object to the heap (possibly fast)
- extractMin → remove an object with the smallest key (highest priority)
- delete → given a pointer to an object, remove it
- In a heap with n objects, the complexity of these operations is O(log(n))

We can redefine the algorithm exploiting this efficient data structure basically with the same principle:

- consider a min heap starting from whatever vertex, which is the root
- from there, always extract the minimum value (means checking if it is min heap),
- then update the path

#### 7.2 ALGORITHM

![Formula, read automatically: procedure Prim (G, s)](images/02b67aea20f9.webp)

![Formula, read automatically: for each v∈V: do](images/cd28a191d6e1.webp)

![Formula, read automatically: key\[u\] = +∞](images/baaa90183bbf.webp)

![Formula, read automatically: π(v) = NULL // π = parent of v in tℎe tree being built](images/9da4a51ec4b6.webp)

![Formula, read automatically: Key\[s\] = 0](images/f65b2092d90b.webp)

![Formula, read automatically: H= V](images/82dba29b2c51.webp)

![Formula, read automatically: while H≠0 do:](images/a726246e587e.webp)

![Formula, read automatically: v∗= extractMin(H)](images/ba7eb5670f29.webp)

![Formula, read automatically: for each v adjacent to v∗: do](images/354e3aabbf0f.webp)

![Formula, read automatically: if v∈H and w(v∗, v) \< Key(v) then](images/8ac14f0c7da4.webp)

![Formula, read automatically: π(v) = v∗](images/71a1b4a38696.webp)

![Formula, read automatically: delete v from H](images/2f3374972a12.webp)

![Formula, read automatically: Key(v) = w(v∗, v)](images/2c30dd07e0a7.webp)

![Formula, read automatically: insert v into H](images/18083dfe09fd.webp)

#### 7.3 COMPLEXITY

![Formula, read automatically: - init → O(n)](images/581bd0d3328b.webp)

- wℎile → n iterations

![Formula, read automatically: - extractMin → O(log(n))](images/8546b3f84ec9.webp)

Total cost of only extractMin operations: O(nlog(n))

- *for loop*: executed O(m) times in total (every vertex is explored)

![Formula, read automatically: • v∈H→O(1)](images/9a4b00648354.webp)

- this here is a simple check

![Formula, read automatically: • Key(v) = w(v∗, v) →delete+ insert: O(2 log(n)) = O(log(n))](images/ed9b46c10697.webp)

- two operations

Total cost of *for loop*: O(mlog(n)) (iterating for all adjacent nodes, quantity equal to node degree) This way, the total complexity of the algorithm is O(nlog(n) + mlog(n)) = O(mlog(n)) (since G is connected, we recall) → near-linear time.

### 8 KRUSKAL’S ALGORITHM

#### 8.1 DESCRIPTION

It picks the minimum weighted edge at first and the maximum weighted edge at last. It sorts edges by weight and then adds them continuously, preserving the “safe edge” property – take only the unexplored. It does so preventing the adding of cycles.

#### 8.2 ALGORITHM

![Formula, read automatically: procedure Kruskal(G)](images/fe1ecba7984b.webp)

![Formula, read automatically: A= ∅](images/e03bccdc4b38.webp)

![Formula, read automatically: Sort safe edges of G by weigℎt](images/1768a73c61df.webp)

![Formula, read automatically: for each edge e in non−decreasing order of weigℎt: do](images/404f9eef7d43.webp)

![Formula, read automatically: if A∪{e} is acyclic then:](images/28923e183eeb.webp)

![Formula, read automatically: A= A∪{e}](images/63258a4a9a0b.webp)

![Formula, read automatically: return A](images/7d19ef743a03.webp)

#### 8.3 COMPLEXITY

![Formula, read automatically: - sorting: O(mlog(n))](images/01d0d5cb78a2.webp)

- for loop: check whether e= (u, v) closes a cycle is equivalent to check whether A contains an u−v path → DFS on G= (V, A) → complexity: O(n)

![Formula, read automatically: Total: O(m∗n) → O(mlog(n)) + O(m∗n) = O(m∗n)](images/e1e840d19287.webp)

#### 8.4 EXAMPLE OF EXECUTION FOR EXAM

![Image on page 16, not described yet](images/a7d22ddcc3a4.webp)

![Formula, read automatically: Traversal: (a, e), (c, d), (a, b), (e, f), (b, c)](images/90f6a61a542e.webp)

### 9 EFFICIENT KRUSKAL – UNION-FIND

#### 9.1 DESCRIPTION

It can be implemented as fast as Prim’s, considering the most frequent operation here is cycle check (equivalently, path check), which happens when an edge is added to A.

We create a new data structure supporting this operation fast and to do that, we use a structure called Union-Find (also called *disjoint set*). This is a structure to merge *disjoint sets* (also non-overlapping in their elements) of objects and supports at least three operations:

- *Init*: given an array X of objects
- it creates a Union-Find data structure with each object x∈X in its own set - *Find*: given an object x, return the name of the set that contains x
- depth: number of edges traversed by *Find*
- *Union*: given two objects x, y merge the sets that contain x and y into a single set
- done whenever the sets are distinct
- if x, y are already in the same set, this operation does nothing

#### 9.2 ALGORITHM

![Formula, read automatically: procedure Kruskal(G)](images/ab078266008b.webp)

![Formula, read automatically: A= ∅](images/2e066f8962d7.webp)

![Formula, read automatically: U= init(V)](images/076f0568d50f.webp)

![Formula, read automatically: sort edges of E by weigℎt](images/ea42b2ed5cf1.webp)

![Formula, read automatically: for each edge e= (v, w) in non−decreasing order of weigℎt: do](images/1dc75fa21735.webp)

![Formula, read automatically: if Find(v) ≠Find(w) then:](images/5a1e33c3dad5.webp)

![Formula, read automatically: A= A∪{(v, w)}](images/15aeacdbca84.webp)

![Formula, read automatically: Union(v, w)](images/29c70cef1ca8.webp)

![Formula, read automatically: return A](images/4039a5916584.webp)

#### 9.3 COMPLEXITY

- Init: O(n)

![Formula, read automatically: - Sorting: O(mlog(n)) - 2m Find: O(mlog(n))](images/7ae5e29cb99b.webp)

- n−1 Union: O(nlog(n)) → only when I go inside an “if” and when the edge is added - A updating: O(n)

![Formula, read automatically: In total: O(mlog(n))](images/58da0ad5fc9b.webp)

### 10 SHORTEST PATH

- Given a weighted graph, the length of a path p= v1, v2, … vk is defined as len(P) =

![Formula, read automatically: ∑ w(vi, vi+1) k−1 i=1](images/a58115f776d3.webp)

- A shortest path from a vertex u to a vertex v is a path with minimum length among all u−v paths
- The distance between 2 vertices s and t, denoted as dist(s, t) is the length of a shortest path from s to t; if there is no path at all from s to t then dist(s, t) = +∞

The problem itself is the following:

- Given a directed, weighted graph and a source vertex s∈V and a destination t∈V, compute the shortest path from s to v

### 11 SINGLE-SOURCE SHORTEST PATH (SSSP)

- input: a directed, weighted graph G with edge weights w: E→ℝ and a source vertex s∈V

![Formula, read automatically: - output: dist(s, v), ∀v∈V](images/4d312fba52b5.webp)

- shortest path to all destinations

There are two major cases to solve: a special one and a more general one.

### 12 NON-NEGATIVE WEIGHTS – DIJKSTRA

#### 12.1 DESCRIPTION

Dijkstra's algorithm finds the shortest path from one vertex to all other vertices. It does so by repeatedly selecting the nearest unvisited vertex and calculating the distance to all the unvisited neighboring vertices.

- input: directed G, s∈V, w: E→ℝ≥0

![Formula, read automatically: - output: dist(s, v) = len(v), ∀v∈V](images/301ce6e8a254.webp)

- with len(v) coming as shorthand form of the previous one

#### 12.2 ALGORITHM

![Formula, read automatically: procedure Dijkstra(G, s)](images/f56bf4625a85.webp)

![Formula, read automatically: X= {s}](images/1e38eeee57a0.webp)

![Formula, read automatically: len(s) = 0](images/8c3e91a84692.webp)

![Formula, read automatically: len(v) = ∞](images/2a317f9ef4c9.webp)

![Formula, read automatically: while tℎere is an edge (v, w) witℎ v∈X and w∉X: do](images/3469b8eda620.webp)

![Formula, read automatically: (v∗, w∗) = sucℎ an edge minimizing len(v) + w(v, w)](images/30b39805b07e.webp)

![Formula, read automatically: add w∗ to X](images/351f7f723aa4.webp)

![Formula, read automatically: len(w∗) = len(v∗) + w(v∗, w∗)](images/3e2049e397d0.webp)

#### 12.3 COMPLEXITY

![Formula, read automatically: O(m∗n)](images/6da4de82884e.webp)

### 13 EFFICIENT DIJKSTRA – HEAP

#### 13.1 DESCRIPTION

Normal implementation uses adjacency list. This implementation improves efficiency by using a priority queue (usually implemented as a binary heap) to select the vertex with the smallest tentative distance efficiently. The implementation is almost identical to Prim with heaps.

#### 13.2 ALGORITHM

procedure Dijkstra(G, s) (almost identical to Prim’s implementation with heaps)

![Formula, read automatically: X= {s}](images/eec3ef9d4b53.webp)

![Formula, read automatically: H= ∅](images/54a962b626ca.webp)

![Formula, read automatically: key(s) = 0](images/03d2f87ba8df.webp)

![Formula, read automatically: for each v≠s: do](images/d0aba8108356.webp)

![Formula, read automatically: key(v) = ∞](images/ca54d5d5ac9e.webp)

![Formula, read automatically: for each v∈V: do](images/b4ca572b800d.webp)

![Formula, read automatically: insert v into H](images/d6462579d30f.webp)

![Formula, read automatically: while H is non−empty: do](images/a87cf9e8c32c.webp)

![Formula, read automatically: w∗= extractMin(H)](images/7c1e2adcd7aa.webp)

![Formula, read automatically: add w∗ to X](images/351f7f723aa4.webp)

![Formula, read automatically: len(w∗) = key(w∗)](images/76b22a9c869b.webp)

![Formula, read automatically: for each edge (w∗, y) s. t. y∉X: do](images/986ddcec50ab.webp)

![Formula, read automatically: delete y from H](images/5404edb7bee1.webp)

![Formula, read automatically: key(y) = min {key(y), len(w∗) + w(v∗, w∗)}](images/06d588c13cf9.webp)

![Formula, read automatically: insert y into H](images/a66a1ea704e1.webp)

#### 13.3 COMPLEXITY

- considering graph as adjacency list, n vertices and m edges
- log(n) iterations because of heap usage

Total number of operations: O((n+ m) log(n) (there are O(n+ m) operations on heaps)

### 14 GENERAL CASE: SSSP PROBLEM

We reformulate the previous problem a bit:

- Input: a directed weighted graph G= (V, E) and a source vertex s∈V
- Output: one of the following

![Formula, read automatically: • dist(s, v) ∀ vertex v∈V](images/2d8ef7c2efac.webp)

- a declaration that G contains a negative cycle

Need to forbid negative cycles in shortest paths, they lead to infinitely small paths, which is an NP- Hard problem.

The main Dijkstra problems are two:

- It never revisits/updates its decisions, but it should for all vertices!
- Once a vertex is marked as “closed”, we will never develop this node again
- If we have a vertex in open such that its cost is minimal - by adding any positive number to any vertex - the minimality will never change
- Without the constraint on positive numbers - the above assumption is not true
- It assumes them to be positive to make the algorithm run faster and does this to avoid considering paths which can’t be shorter
- len(v) should be an *estimated distance*, which needs to be updated for every vertex
- how many times? ≤n−1 edges ⇒ n − 1 times should be enough
- maximum number of edges in a simple path between any two vertices

### 15 BELLMAN-FORD’S ALGORITHM

#### 15.1 DESCRIPTION

- Input: A directed graph G with edge weights w: E→ℝ and a source vertex s∈V - Output: Either dist(s, v) ∀v∈V or a declaration that G contains a negative cycle

The algorithms is used when the graph might possess negative weights and can even detect negative cycles. If the graph contains one, there is no cheapest path, instead one can make it cheaper by one more walk around said negative cycle (in n−1 iterations it reaches a fix-point, if it doesn’t it means a negative cycle exists). Still, it’s slower compared to Dijkstra.

#### 15.2 ALGORITHM

![Formula, read automatically: procedure Bellman−Ford (G, s)](images/bb73c1eb9407.webp)

![Formula, read automatically: len(s) = 0](images/2883bc910df3.webp)

![Formula, read automatically: len(v) = ∞ ∀v≠s](images/c12d93651897.webp)

![Formula, read automatically: for n−1 iterations do](images/62843fb15749.webp)

![Formula, read automatically: for each edge (u, v) ∈E: do](images/901780b13900.webp)

![Formula, read automatically: len(v) = min{len(v), len(u) + w(u, v)}](images/89a1b7f2a102.webp)

![Formula, read automatically: for each edge (u, v) ∈E: do](images/1d9f455b5ab3.webp)

![Formula, read automatically: if len(v) \> len(u) + w(u, v) then](images/61f1fd624097.webp)

![Formula, read automatically: return “G contains a negative cycle”](images/5a532332bf78.webp)

#### 15.3 COMPLEXITY

![Formula, read automatically: O(m∗n)](images/6da4de82884e.webp)

### 16 ALL-PAIRS SHORTEST PATHS (APSP)

- Input: A directed, weighted graph G= (V, E)
- Output: One of the following:
- dist(u, v) ∀ ordered vertex pair
- a declaration that G contains a negative cycle
- this can be problematic in finding a shortest path
- now we would have to output n2 shortest paths

Consider:

- If we use Bellman-Ford - very high complexity → O(m∗n2)
- Using dynamic programming, the complexity can be reduced to O(n3 log(n))
- This holds rewriting B-F recurrence controlling the allowable size of the input

### 17 FLOYD-WARSHALL’S ALGORITHM

#### 17.1 DESCRIPTION

It’s used to find the shortest paths between all pairs of nodes in a weighted graph, with positive or negative edges.

- instead of restricting the number of edges allowed in a solution, restrict the identities of the vertices that are allowed in a solution
- in other words, now paths can pass through only certain vertices
- Basically, it compares many possible paths through the graph between each pair of vertices

It iterates on 3 vertices: u, v, k i n 3 nested loops, testing whether using k in the path is better.

#### 17.2 ALGORITHM

![Formula, read automatically: procedure Floyd−Warsℎall(G)](images/db1c58bce69c.webp)

![Formula, read automatically: label tℎe vertices V= {1,2, … , n} arbitrarily](images/c53233c2344b.webp)

![Formula, read automatically: A= n x n x (n+ 1) array](images/7f135bc32901.webp)

![Formula, read automatically: for u= 1 to n: do](images/fe0b0b36ff7a.webp)

![Formula, read automatically: for v= 1 to n: do](images/87775b889a0e.webp)

![Formula, read automatically: if u= v then A\[u, v, 0\] = 0](images/9c280a517c2d.webp)

![Formula, read automatically: else if (u, v) ∈E then A\[u, v, 0\] = w(u, v)](images/2825bec3c237.webp)

![Formula, read automatically: else A\[u, v, 0\] = +∞](images/08dbb17b4f8f.webp)

![Formula, read automatically: for k= 1 to n: do](images/a7d55eeea2c0.webp)

![Formula, read automatically: for u= 1 to n: do](images/b0e08b35fa1e.webp)

![Formula, read automatically: for v= 1 to n: do](images/a7875ed6f003.webp)

![Formula, read automatically: A\[u, v, k\] = min {A\[u, v, k−1\], A\[u, k, k−1\] + A\[k, v, k−1\]}](images/425678e863bd.webp)

![Formula, read automatically: for u= 1 to n: do](images/0916e2eabbb4.webp)

![Formula, read automatically: if A\[u, u, n\] \< 0 then return "G contains a negative cycle"](images/98f582f52d56.webp)

#### 17.3 COMPLEXITY

![Formula, read automatically: O(n3)](images/e08305bdda17.webp)

### 18 MAXIMUM FLOWS

- a flow network is a directed graph G= (V, E) where each edge has a capacity c(e) ∈ℝ+, along with a designated source s∈V and sink t∈V
- for convenience, write c(e) = 0 if e∉E, no edges enter s and no edges leave t - a flow is a function f: E→ℝ+ satisfying the following constraints (how much stuff I send through the edges in general)
- (*capacity*) ∀e∈E, f(e) ≤c(e) – value of the flow at most capacity of that edge
- (*conservation*) ∀u∈V∖{s, t} we have

![Formula, read automatically: ∑ f(v, u) = ∑ f(u, v) v∈V s.t.(u,v)∈E u∈V s.t.(v,u)∈E](images/ad777a992279.webp)

- the amount of flow going in nodes must be equal to the flow going out from those (conservation of flows)
- initially, such flow is 0, which is “how much we can pass on the edge” - the value of a flow is

![Formula, read automatically: \|f\| = ∑ f(s, v) v∈V s.t.(s,v)∈E](images/70a9fbe18bee.webp)

- basically, the sum of all flows going in and out vertices thanks to edges
- as a matter of fact, the amount of stuff traveling from source to sink
- such flow has to be less than or equal to the capacity

As for the problem itself:

- given a flow network, find a flow f of maximum value. Such flow is measured on *the maximum* *value received in a sink node*

### 19 FORD-FULKERSON’S ALGORITHM

#### 19.1 DESCRIPTION

Given a flow network G a flow f, the residual network of G w.r.t (with respect to) flow f, Gf, is a network with vertex set V and with edge set Er as follows:

- for every edge e= (u, v) in G
- if f(e) \< c(e), add e to Gf with capacity Cf(e) = c(e) −f(e)
- if f(e) \> 0, add another edge (v, u) to Gf with capacity Cf(e) = f(e)

The Ford-Fulkerson (F-F) algorithm repeatedly finds an s−t path P in Gf (e.g., using BFS) and uses P to increase the current flow.

- P is called augmenting path
- This is a path of edges in the residual graph with unused capacity greater than 0 from the source s to the sink t
- This can only flow on edges not fully saturated yet
- In an augmenting path, the *bottleneck* is the smallest edge on the path. We can use this one to augment the flow along the path

In figure below, in orange the augmenting path, in light-blue as written the bottleneck:

![Image on page 26, not described yet](images/d773db252538.webp)

- Augmenting the flow means updating the flow values along the augmenting path (left)
- For forward edges, this means increasing the flow by the bottleneck value - When augmenting the flow along the augmenting path
- you also need to decrease the flow along each residual edge (backward edges) by the bottleneck value (right)
- residual edges exist to “undo” bad augmenting paths which do not lead to a maximum flow

![Image on page 26, not described yet](images/23cb7fa11c5e.webp)

![Image on page 26, not described yet](images/ce3e95971478.webp)

The residual graph, so, contains also residual edges. This algorithm continues to find augmenting paths and augments the flow until no more augmenting paths exist.

- The algorithm simply takes in every iteration the bottleneck
- Then considers the bottleneck and keeps incrementing selecting every possible s−t path until max flow is reached
- Each iteration is then reported into the residual graph, accounting for the bottleneck
- e.g. if we chose 7/11 in an iteration, in the next iteration
- 4 forward (remaining)
- 7 backward (spent)

#### 19.2 ALGORITHM

![Formula, read automatically: procedure Floyd−Warsℎall(G)](images/db1c58bce69c.webp)

![Formula, read automatically: label tℎe vertices V= {1,2, … , n} arbitrarily](images/c53233c2344b.webp)

![Formula, read automatically: A= n x n x (n+ 1) array](images/7f135bc32901.webp)

![Formula, read automatically: for u= 1 to n: do](images/fe0b0b36ff7a.webp)

![Formula, read automatically: for v= 1 to n: do](images/87775b889a0e.webp)

![Formula, read automatically: if u= v then A\[u, v, 0\] = 0](images/9c280a517c2d.webp)

![Formula, read automatically: else if (u, v) ∈E then A\[u, v, 0\] = w(u, v)](images/2825bec3c237.webp)

![Formula, read automatically: else A\[u, v, 0\] = +∞](images/08dbb17b4f8f.webp)

![Formula, read automatically: for k= 1 to n: do](images/a7d55eeea2c0.webp)

![Formula, read automatically: for u= 1 to n: do](images/b0e08b35fa1e.webp)

![Formula, read automatically: for v= 1 to n: do](images/a7875ed6f003.webp)

![Formula, read automatically: A\[u, v, k\] = min {A\[u, v, k−1\], A\[u, k, k−1\] + A\[k, v, k−1\]}](images/425678e863bd.webp)

![Formula, read automatically: for u= 1 to n: do](images/0916e2eabbb4.webp)

![Formula, read automatically: if A\[u, u, n\] \< 0 then return "G contains a negative cycle"](images/98f582f52d56.webp)

#### 19.3 COMPLEXITY

- Assume capacities are integers; then
- the flow value increases by ≥1 is each iteration
- the complexity of each iteration is O(m)

Total complexity is O(m∗\|f∗\|), where f∗ is a max flow

### 20 NP-HARDNESS

There are problems which can be solved in linear time:

- e.g. Eulerian circuit – a graph where edges are traversed all at once

There are problems which can be solved in polynomial time:

- e.g. Minimum Spanning Tree (MST), minimizing the weights inside all tree

There are also problems where no polynomial algorithms are present to solve the problem:

- e.g. Traveling Salesperson Problem (TSP), Hamiltonian Circuit

We define the following *complexity classes*:

1) P is the set of decision problems that can be solved in polynomial time

2) NP is the set of decision problems with the following property: a. if the answer is YES, then there is a proof of this fact (called “certificate”) that can be checked in polynomial time

3) co−NP, which is essentially the opposite of NP: b. property: if the answer is NO, then there is a proof of this fact that can be checked in polynomial time

Other features of problems:

- a problem is said to be NP-Hard if a polynomial time algorithm for this one would imply the existence of a polynomial time algorithm for every problem in NP
- More formally, a problem is NP-Hard if every problem in NP reduces in polynomial time to it a. unless P= NP, which is not yet solved b. if a problem is NP-Hard, it provides evidence the problem may not be in P - a problem is NP-Complete if it’s both in NP and NP-Hard a. e.g. the Cook-Levin Theorem for Boolean Satisfiability problem (SAT) i. made up of clauses with conjunction/disjunction, usually 3 (3-SAT)

We use a reduction given it’s a very powerful tool:

- a reduction is an algorithm for transforming one problem into one another
- a problem A reduces to B if there is an algorithm able to solve B can be translated into one which solves A
- remember reductions works from Y (problem I know to be hard) to X (new problem) - the reduction is FROM Y

![Image on page 28, not described yet](images/66c2469567b6.webp)

a. I already know it’s NP-hard

- to X a. the “new” problem

#### 20.1 NP-HARD PROBLEMS

- Independent Set a. given a graph G= (V, E) an independent set in G is a subset I⊆V with no edges between them
- (Maximum) Independent Set (this one will be referred to as simply “Independent Set” meaning the latter) a. compute an independent set of maximum size
- SAT/3-SAT (thanks to Cook-Levin Theorem) a. SAT - Boolean satisfiability of a formula (has to be equal to TRUE) b. 3-SAT - Boolean satisfiability of a formula made by 3-clauses
- Hamiltonian Circuit a. a cycle that traverses all the vertices only once
- (Maximum) Clique a. largest complete subgraph
- (Minimum) Vertex cover a. minimum number of vertices that “touches” all edges

Examples of reductions:

- Using Hamiltonian circuit to solve TSP → Ham≤pTSP a. If we had a fast algorithm for TSP, we would also solve Hamiltonian problem - Using 3SAT to solve Independent Set → 3SAT≤pIndependentSet a. If we had a fast algorithm for Independent Set, we would also solve 3SAT - Using Independent Set to solve Clique → Clique≤pIndependentSet
- Using Independent Set to solve Vertex Cover → Vertex Cover≤pIndependentSet

#### 20.2 NP-HARD PROOFS

- *Theorem*: TSP (Traveling Salesperson Problem) is NP-Hard
- *Proof*: Reduction from Hamiltonian circuit to TSP (Ham≤pTSP)

Wait a minute: TSP is not a decision problem!

No worries. Define TSP as:

- input: G= (V, E) complete, undirected, weighted graph k∈ℝ
- output: ∃ in G a Hamiltonian circuit of cost ≤k?

We could try to use all possible k values, but k is not guaranteed to be polynomial; using only the cycles will not work either.

*What we actually do*: Pick an arbitrary input instance for Ham. and create the following input for TSP:

- G′ = (V, E′) complete, undirected, weighted graph with:

![Formula, read automatically: w(e∈E′) = { 1, if e∈E +∞, otℎerwise](images/7632a53503b6.webp)

If we use k= m this reduction takes poly-time ((O(n2)). Then:

- if G has an Hamiltonian circuit, then the TSP algorithm run on G′ returns an Hamiltonian circuit with cost n
- if G doesn’t have a Hamiltonian circuit, then any Hamiltonian circuit in G′ must have ≥1 edge not in G, hence of weight ∞. Hence, in this case, a TSP algorithm run on G′ returns a Hamiltonian circuit of cost \> n

If we had a fast algorithm for TSP we would also solve the Hamiltonian circuit problem.

Reduction from 3SAT (problem in logic) to Independent Set (problem in graphs) →

![Formula, read automatically: 3SAT≤pIndependentSet](images/4751b9f7fe6b.webp)

They seem totally unrelated problems, but let’s see what we have to do (figure here is from “Algorithms” book of Jeff Erickson, suggested in particular for the whole NP-Hardness chapter):

![Image on page 30, not described yet](images/ac1a1faa02e7.webp)

What we are conjecturing is the following:

![Image on page 30, not described yet](images/072dc93f688b.webp)

Basically, the presence of an independent set in the constructed graph corresponds to a satisfying truth assignment for the 3SAT instance.

Let’s see the main ideas (figure representing the scenario):

- pick an arbitrary 3CNF Boolean formula f with k clauses

![Formula, read automatically: (a ∨ b ∨ c) ∧ (b ∨ ¬c ∨ ¬d) ∧ (¬a ∨ c ∨ d) ∧ (a ∨ ¬b ∨ ¬d)](images/f0b453399963.webp)

- vertices: each vertex represents one literal in f a. a *group* of 3 vertices represents a clause (one of the k clauses) i. assignment request = choose vertices and make a request

![Image on page 31, not described yet](images/c0850a41bcdd.webp)

- edges:

a. We add an edge between a literal and its inverse, for all the literals b. We add an edge between every pair of vertices that are in the same group

There are two ways to think about 3SAT: (this reasoning coming from here)

- 1. Find a way to assign 0/1 (false/true) to the variables such that the formula evaluates to true, that is each clause evaluates to true
- 2. Pick a literal from each clause and find a truth assignment to make all of them true. You will fail if two of the literals you pick are in conflict, i.e., you pick xi and ¬xi

The reduction works this way:

- the graph will have one vertex for each literal in a clause
- connect the 3 literals in a clause to form a triangle; the independent set will pick at most one vertex from each clause, which will correspond to the literal to be set to true

![Image on page 31, not described yet](images/beb080b82e0b.webp)

![Image on page 31, not described yet](images/c11dc32e0eee.webp)

- connect 2 vertices if they label complementary literals; this ensures that the literals corresponding to the independent set do not have a conflict

![Image on page 31, not described yet](images/e38e97c34b81.webp)

- Take k to be the number of clauses, ensuring they are all “covered”

Remember what *satisfiable* means:

- it asks whether the variables of a given Boolean formula can be consistently replaced by the values TRUE or FALSE in such a way that the formula evaluates to TRUE

![Image on page 32, not described yet](images/d4b4adfc5a49.webp)

1) idea: independent set represents conflicts ⇒ add an edge between every pair of vertices that are inconsistent (*asking* for opposite assignments to the same variable) a. in words: if you choose one vertex, it means it’s part of a clause b. you have to choose other two vertices which are sure to be different because they are a different independent set c. if you choose one vertex, you have to choose the complement i. in order to realize the AND inside the formula

*Observation*: an independent set with ≥1 vertex in each group gives a satisfying truth assignment → should look for indipendent sets of size ≥k to say “YES, f it’s satisfiable”.

*Issue:* an independent set now is free to recruit multiple vertices from a group, so I might output “YES, f is satisfiable” even if this not true! ⇒ idea: force the recruitment of one vertex per group.

2) add one edge between every pair of vertices that one in the same group

*Claim*: G contains an independent set of size exactly k⇔ the formula f is satisfiable

*Proof*:

1) suppose f is satisfiable. Pick any satisfying assignment. Each clause in f has ≥1 TRUE literal. Thus, we can choose a subset S of k vertices in G that contains exactly one vertex per group such that the corresponding k literals are all TRUE. The set S is an independent set because it does not contain both endpoints of any edge of a group, nor of any edge that connects inconsistent literals (as it is derived from a consistent truth assignment) 2) suppose G contains an independent set of size k. Each vertex in S must be in a different group. Assign TRUE to each literal of S. Since inconsistent literals are connected by an edge, this assignment is consistent. Since S contains 1 verftex per group, each clause in f contains (at least) one TRUE literal ⇒f is satisfiable

- (Maximum) Clique: compute the longest complete subgraph a. other name for a complete graph (from now on, the problem will be called Clique) b. below, a useful figure to clearly see the problem

*Show that Clique is NP-Hard*.

![Image on page 33, not described yet](images/092457a15f6e.webp)

Solution (a nice graphical explanation here)

Decision version:

![Image on page 33, not described yet](images/0ffb095b08d1.webp)

![Formula, read automatically: - Input: \< G= (V, E), k\>](images/1a2d461f1999.webp)

- Output: ∃ in G a clique of size k?

We operate a reduction from Maximum Independent Set (Ham. circuit is not really related to it; as you can see here, one can use 3SAT in order to show

Clique is NP-complete). Figure here shows Independent Set.

- *Intuition* a. clique: vertices with all edges between them b. maximum independent set: vertices with no edges between them
- *Definition* a. given a graph G= (V, E), its edge-complement G= (V, E) has the same vertex V and an edge set E such that (u, v) ∈E⇔(u, v) ∉E (so, no common edges) - *Observation* a. a set of vertices S is independent in G ⇔S is a clique in G ⇒ the largest independent set in G has the same size as the largest clique in G

To make it super complete, let’s draw the schema of what we are doing – takes O(n2) time, givemn the constant work needed to traverse all edges *and* vertices:

![Image on page 33, not described yet](images/e2b0a04de462.webp)

*Definition*: a vertex cover of a graph is a set of vertices that includes that at least

![Image on page 34, not described yet](images/6a5055d87c42.webp)

one endpoint of every edge of the graph b. Side figure represents such, to be clearer to you

Another problem is:

- (Minimum) Vertex Cover: compute the smallest vertex in a given graph a. From now on, only called Vertex Cover

*Show that Vertex Cover is NP-Hard*.

Solution (once again, a nice graphical explanation of this one here)

Decision version:

![Formula, read automatically: - Input: \< G= (V, E), k\>](images/aa81277c92d9.webp)

- Output: ∃ in G a vertex cover of size k?

We operate a reduction from Maximum Independent Set (once again, this is the most similar problem to the one we are proving)

- *Observation* a. a set of vertices S is independent in G⇔V∖S is a vertex cover of G i. in blue there is an independent set (actually the biggest one) ii. the other ones are the vertex cover

![Image on page 34, not described yet](images/08237b071d54.webp)

⇒ the longest independent set in G has size n−k, where k is the size of the smallest vertex cover of G

Independent set:

![Formula, read automatically: - Input: \< G= (V, E), n−k\>](images/e97f169daf44.webp)

- Output: ∃ in G an independent set of size n−k?

Once again, let’s represent this in a complete way:

![Image on page 34, not described yet](images/3705c74d9989.webp)

Exercise

- *Show that*:

![Formula, read automatically: a. Vertex Cover≤pIndependent Set b. Clique≤pVertex Cover](images/0c4c37b6de77.webp)

⇒ *these 3 problems are equivalent*.

Solution (official = shorter)

![Formula, read automatically: - “same” as Independent Set≤p Vertex Cover](images/0bda69aebf81.webp)

- we can consider the following figure for this one a. consider a clique of size 4 in the middle (left) b. if you take the complement of this one (right)
- G has a clique of size k⇔ G has a vertex over of size n−k a. proof: see the book (§ - p. 1106 of 4th edition – theorem 34.12)

![Image on page 35, not described yet](images/2a2f10ab37e6.webp)

Solution (longer and better explained) a. Suppose that we have an efficient algorithm for solving Independent Set, it can simply be used to decide whether G has a vertex cover of size at most k, by asking it to determine whether G has an independent set of size at least n – k

Given an instance of the Vertex Cover problem, consisting of a graph G= (V, E) and an integer k representing the size, we construct an instance of the Independent Set problem as follows:

1. Let G′ = G (i.e., the graph for the Independent Set instance is the same as the original graph G).

2. Let k′ = \|V\| −k (i.e., the target size of the independent set is the number of vertices in G minus the size of the vertex cover k).

To show that this reduction is correct, we need to prove the following:

1. If G has a vertex cover of size ≤k, then G′ has an independent set of size ≥k′.

2. If G′ has an independent set of size ≥k′, then G has a vertex cover of size ≤k.

Let’s prove both (1) and (2):

- Suppose C is a vertex cover of size ≤k in G. Then, the set V \\ C is an independent set in G′ (since C covers all the edges, no two vertices in V \\ C can be adjacent). Furthermore,

![Formula, read automatically: \|V \\ C\| ≥\|V\| −k= k′](images/5965813f6bb8.webp)

- Suppose S is an independent set of size ≥k′ in G′. Then, the set V \\ S is a vertex cover in G (since S is independent, every edge must have at least one endpoint in V \\ S). Furthermore,

![Formula, read automatically: \|V \\ S\| ≤ \|V\| −k′ = k.](images/f6b7e3e2a223.webp)

b. To show that Clique≤pVertex Cover, we need to provide a polynomial-time reduction from the Clique problem to the Vertex Cover problem. Here's one way to construct the reduction:

Given an instance of the Clique problem, consisting of a graph G = (V, E) and an integer k, we construct an instance of the Vertex Cover problem as follows:

1. Let G′ = G (i.e., the graph for the Vertex Cover instance is the same as the original graph G).

2. Let k′ = \|V\| −k (i.e., the target size of the vertex cover is the number of vertices in G minus the size of the clique k).

To show that this reduction is correct, we need to prove the following:

1. If G has a clique of size ≥k, then G′ has a vertex cover of size ≤k′.

2. If G′ has a vertex cover of size ≤k′, then G has a clique of size ≥k.

Proof of (1): Suppose C is a clique of size ≥k in G. Then, the set V \\ C is a vertex cover in G′ (since C is a clique, every edge must have at least one endpoint in V \\ C). Furthermore, \|V \\ C\| ≤\|V\| −k= k′.

Proof of (2): Suppose S is a vertex cover of size ≤k′ in G′. Then, the set V \\ S is a clique in G (since S is a vertex cover, every edge must have both endpoints in V \\ S, which means V \\ S is a clique).

![Formula, read automatically: Furthermore, \|V \\ S\| ≥\|V\| −k′ = k.](images/3584f78e64db.webp)

### 21 APPROXIMATION ALGORITHMS

These kinds of algorithms are are efficient algorithms that find approximate solutions to optimization problems (in particular NP-hard problems) with *provable* guarantees on the distance of the returned solution to the optimal one. They solve problems not solvable in polynomial time using approximation.

An *optimization problem* can be described as follows:

![Formula, read automatically: Π: I x S](images/48e8c31a6811.webp)

where Π = approximation problem, I = set of inputs and S = set of solutions.

![Formula, read automatically: c: S→ℝ+](images/2b2e61e096f0.webp)

Above, the *cost function* c maps each solution to a positive real number.

![Formula, read automatically: ∀i∈I, S(i) = {s∈S: i Πs}](images/f117c93b1307.webp)

Above, the the *set of feasible solutions*, and our goal follows.

![Formula, read automatically: s∗∈S(i) and c(s∗) = min/ max {c(S(i))}](images/42ac960dba6e.webp)

Here, we want to find the best solution s∗ for a minimization/maximization problem. Specifically, we want to find it for the specific instance of that problem (iΠs).

*Definition*: Let Π be an optimization problem and let AΠ be an algorithm for Π that returns, ∀i∈I, AΠ ∈ Si. We say that AΠ has an approximation factor of ρ(n) if ∀i in I such that \|i\| = n we have:

- minimization problem (basically, an explicit lower-bound of the optimal solution)

![Formula, read automatically: c(AΠ(i)) c(s∗(i)) ≤ρ(n)](images/1c56b0ab9e36.webp)

- maximization problem (basically, an explicit upper-bound of the optimal solution)

![Formula, read automatically: c(s∗(i)) c(AΠ(i)) ≤ρ(n)](images/16340fb513f0.webp)

Here, we assume that c maps each feasible solution to a real number ≥1.

*Goal*: ρ(n) = 1 + ε, with ε as small as possible.

*Definition*: An approximation scheme for Π is an algorithm with 2 inputs AΠ(i, ε) that ∀ε is a (1 + ε)- approximation.

- In this case we just have to choose *how much approximation* we want by tuning the value of ε - In other words: fixed an instance i of size n, the quality is ε (whatever ε is)

#### 21.1 EXAMPLES OF APPROXIMATIONS

Very first algorithm you can think of? Use a *greedy approach*:

- select the vertex for the highest degree
- “remove” the touched edges
- repeat

Consider the following figure – take 3 as the highest, then 2 and 1 and remove touched edges as said:

![Image on page 38, not described yet](images/2750e6f887e3.webp)

Unfortunately, for this algorithm ρ(n) = Ω(log(n)).

How to prove a LB (Lower Bound)? It’s enough to show one “bad” input instance.

Another algorithm (greedy approach):

- choose *any* edge
- add its endpoints to the solution
- “remove” the covered edges
- repeat

We’ll show that this is a 2-approximation algorithm.

![Formula, read automatically: procedure Approx\_Vertex\_Cover(G)](images/4012ec6f66ba.webp)

![Formula, read automatically: V′ = ∅](images/1ed48d99ac4b.webp)

![Formula, read automatically: E′ = E](images/5c95f8eae37a.webp)

![Formula, read automatically: while E′ ≠∅: do](images/a3cbc45fb949.webp)

![Formula, read automatically: Let (u, v) be an arbitrary edge of E′](images/ac7cb7835622.webp)

![Formula, read automatically: V′ = V′ ∪{u, v}](images/6aa809e96321.webp)

![Formula, read automatically: E′ = E′ ∖{(u, z), (v, w)}](images/b4b5c3abb81c.webp)

![Formula, read automatically: // remove edges tℎat ℎave u and v as endpoints](images/d38909eee3c4.webp)

![Formula, read automatically: return V′](images/bc93f965f5e2.webp)

*Complexity*: O(n+ m)

We’ll show \|V′\|

![Formula, read automatically: \|V∗\| ≤2](images/ba6f7f6deb6f.webp)

Given A = set of selected edges:

![Formula, read automatically: - A is a matching: ∀e, e′ ∈A⇒e∩e′ = ∅](images/fdadf2405a1e.webp)

a. i.e. set of edges with no vertices in common b. every edge is disjoint, so there is no couple of edges sharing a common node - Approx\_Vertex\_Cover selects a maximal matching: ∀ edge y, A∪y is not a matching a. this is a matching which cannot be increased i. not possible to select an edge which touches other vertices

*Proof*:

![Image on page 39, not described yet](images/31904d484b6e.webp)

1. lower bound to the optimal solution V∗

What can one say about \|V∗\| vs \|A\|?

A is a matching ⇒ in V∗ there must be ≥1 vertex ∀ edge of A (right figure)

In whatever vertex cover, particularly V∗, we have to cover all graph edges and, in particular, all A edges. But A is a matching (so, every edge of A is disjoint), so:

![Formula, read automatically: \|V∗\| ≥\|A\|](images/2995adb76845.webp)

2. upper bound to the optimal solution V′

What can one say about \|V′\| vs \|A\|?

- \|V′\| = 2\|A\| by construction and so:

![Formula, read automatically: (1. + 2.) ⇒ \|V′\| ≤2\|A\| ≤2\|V∗\| ⇒ \|V′\| \|V∗\| ≤2](images/686436cdc752.webp)

### 22 TSP & METRIC TSP

#### 22.1 TRAVELLING SALESPERSON PROBLEM (TSP)

*Definition*: Given a complete, undirected graph and a function w: E→ℝ+, output a tour T⊆E (i.e. a cycle that passes through every vertex exactly once) minimizing ∑ w(e) e∈T . Collectively:

![Formula, read automatically: T⊆E minimizing ∑w(e) e∈T](images/973310ac7281.webp)

- w: E→ℝ+ : we will work only on positive weights).

a. We can do this without loss of generality (wlog) because every TSP tour has the same number of edges ⇒ we can add a large weight to each edge, such that edges have nonnegative weights

#### 22.2 METRIC TSP

Metric TSP is a special case of TSP where the weight function w satisfies the triangle inequality:

∀ u, v, z∈V, it holds that w(u, v) ≤w(u, z) + w(z, v)

The following is an example of that:

![Image on page 40, not described yet](images/3cdd2801f609.webp)

The problem can be shown to be NP-Hard, using an instance of TSP to build this one and using an Hamiltonian circuit to show we can assign a weight to each edge being “balanced” overall in the choice, always ensuring the best choice.

##### 22.2.1 Metric TSP is NP-Hard

*Theorem:* Metric TSP is NP-Hard

![Formula, read automatically: Proof: TSP≤pMetric TSP](images/c12b366fde89.webp)

The idea is the following (where inequality is not strictly satisfied):

![Image on page 40, not described yet](images/67d3cf128336.webp)

![Image on page 41, not described yet](images/a60d4f16b39d.webp)

Given an instance of the TSP problem \< G= (V, E), w, k\>, we build an instance of Metric TSP \< G′ = (V, E), w′ , k′ \> such that the triangle inequality is satisfied in G′ . In order to to this, we can define the weight function w ′ as follows:

![Formula, read automatically: w′(u, v) = w(u, v) + W](images/1459e95241f5.webp)

![Formula, read automatically: giving W= max {w(u, v)} u,v∈V](images/531998fe1f42.webp)

Think of a value k′ in such a way there if there exist an Hamiltonian circuit, there will be one in G′ in such a way the cost of the tour will work for every edge, so:

![Formula, read automatically: k′ = k+ nW](images/4bdeac5addcc.webp)

To be shown yet:

1) w′ satisfies triangle inequality

2) ∃ an Hamiltonian circuit of cost k in G⇔∃ Hamiltonian circuit of cost k′ in G′

Let’s see how to solve them formally:

1) w′(u, v) ≤? w′(u, w) + w′(w, v) (is it at most the weight of the others)? w(u, v) + W≤? w(u, w) + w(w, v) + 2W (does this hold adding a general weight)? w(u, v) ≤? w(u, w) + w(w, v) + W (simply adding W both members) w(u, w) + w(w, v) + W−w(u. v) ≥? 0 (is it true this is at most 0)?

We only ask if the definition of triangle inequality is satisfied correctly.

Note it’s important that the weights of edges are non-negative (otherwise, last part does not hold) 2) a. ⇒: ∃ Ham. circuit of cost k in G. Note that an optimal solution contains exactly n edges and the same circuit in G′ introduces a weight for every edge (so, +W ∀ edge). Thus, the cost of said tour in G′ is k+ nW b. just remove the +W ∀ edge to obtain a Ham. circuit of cost k in G

Let’s see how to solve them formally:

3) w′(u, v) ≤? w′(u, w) + w′(w, v) (is it at most the weight of the others)? w(u, v) + W≤? w(u, w) + w(w, v) + 2W (does this hold adding a general weight)? w(u, v) ≤? w(u, w) + w(w, v) + W (simply adding W both members) w(u, w) + w(w, v) + W−w(u. v) ≥? 0 (is it true this is at most 0)?

We only ask if the definition of triangle inequality is satisfied correctly.

Note it’s important that the weights of edges are non-negative (otherwise, last part does not hold) 4) a. ⇒: ∃ Ham. circuit of cost k in G. Note that an optimal solution contains exactly n edges and the same circuit in G′ introduces a weight for every edge (so, +W ∀ edge). Thus, the cost of said tour in G′ is k+ nW b. just remove the +W ∀ edge to obtain a Ham. circuit of cost k in G

#### 22.3 2-APPROXIMATION ALGORITHM FOR METRIC TSP

What is the most similar problem to Metric TSP? MST (Minimum Spanning Tree). We give the following *intuition*:

- we give an MST
- we want to build a cycle: what to do on a tree to achieve it?
- basically, there is a DFS traversing all the nodes
- the cycle forms having all nodes touched exactly once

![Image on page 42, not described yet](images/44b35fd1205e.webp)

We can simply solve this problem by adding the edge (e, a) to the Preorder list and make it an Hamiltonian circuit. We are free to add every edge we want because the graph is complete by definition. To do so, we define the following:

![Formula, read automatically: procedure Approx−Metric−TSP(G):](images/697685397af2.webp)

![Formula, read automatically: V= {v1, v2, … vn}](images/4f57f2cfedba.webp)

![Formula, read automatically: r= v1 //root from wℎicℎ Prim is run](images/fb90f5080cf2.webp)

![Formula, read automatically: T∗= Prim(G, r)](images/2ea0240ef36b.webp)

![Formula, read automatically: \< vi1, vi2, … vin\> H′ = PREORDER(T∗, r)](images/c2d1fe95eafb.webp)

![Formula, read automatically: // lists all tℎe vertices in tℎe tree in an ordered fasℎion following a preorder walk](images/0579fd1caede.webp)

![Formula, read automatically: return \< H′, vi1 ≥H // basically, close tℎe cycle](images/e377bece28d1.webp)

This algorithm uses Prim as a subroutine to compute the MST. As such, this is super-fast and can be characterized as a near-linear algorithm.

So, to fully summarize:

1. Given a complete weighted graph G, pick any vertex v as the root, and find a minimum spanning tree T, using Prim’s algorithm

2. Compile a list L of vertices encountered in a preorder traversal of T

3. Return L as a tour

#### 22.4 3/2 (OR 1.5) APPROXIMATION ALGORITHM FOR METRIC TSP

Christofides algorithm (or Christofides–Serdyukov algorithm) was born in 1976.

Reason for 2-approximation factor was the fact the preorder traversal of T∗ used every edge of T∗ exactly twice. We’ll try to improve on this by constructing a tour that traverses MST edges only once.

We give a couple of definitions useful for this context:

- A path (or cycle) is Eulerian if it crosses every edge of the graph exactly once
- A connected graph is Eulerian if there exists an Eulerian cycle

If the MST was Eulerian (cannot be) then we would have a 1-approx algorithm (which would be optimal, given one would cross every edge exactly once). Approx\_Metric\_TSP is finding a “cheap” Eulerian cycle in the MST, but effectively needs to double its edges.

*Question*: is there a cheaper Eulerian cycle?

*Theorem*: A connected graph is Eulerian ⇔ every vertex has even degree. The intuition is the following: enter a vertex, then exiting from it using a new edge, doing that without using edges more than once.

![Image on page 43, not described yet](images/5d1199210fdf.webp)

We want to focus on the *odd* degree vertices, given I have to cross again vertices (the even ones are fine, given we don’t pass on them again). So, let’s handle the odd-degree vertices of the MST explicitly.

*Property*: in any (finite) graph, the number of vertices of odd degree is even.

*Proof*: We use the following equality:

![Formula, read automatically: ∑deg(v) = 2m v∈V](images/991f7340da3b.webp)

Basically, the sum of odd vertices with even ones, will get us an even result, that’s the main intuition. So, we can split such summation into two parts:

![Formula, read automatically: ∑ deg(u) + ∑deg(w) = 2m w∈odd u∈even](images/548c2739dead.webp)

Since the result must be even, the sum of degrees must be even too. But this happens only if the number of odd degree vertices is even.

*Idea*: augment the initial MST T∗ with (the cheapest basically) a minimum-weight perfect matching (perfect means that it includes all the vertices) between the vertices that have odd degree in the MST.

For instance, let’s consider the following MST, coloring in blue the odd-degree vertices. Imagine we add a perfect matching colored in red.

![Image on page 44, not described yet](images/0885e0d0f13d.webp)

⇒ the resulting graph has only even-degree vertices, i.e. is an Eulerian graph.

Let’s write the algorithm, which does exactly for things:

![Formula, read automatically: Cℎristofides(G)](images/76291083e11b.webp)

![Formula, read automatically: 1) T∗←Prim(G, r) // T∗= (V, E∗)](images/61a6e8fe79d8.webp)

2) Let D be the set of vertices of T∗ with odd-degree. Compute a min-weight perfect matching M∗ on the graph induced by D // this can be done in polynomial time (Edmonds, 1965)

3) The graph (V, E∗∪M∗) is Eulerian // any edge in both E∗ and M∗ appears twice in this (multi)graph.

4) Return the cycle that visits all the vertices of G in the order of their first appearance in the Eulerian cycle (basically, skipping all repeated vertices – shortcutting)

Consider the following example, connecting all vertices:

![Image on page 44, not described yet](images/91e0f2d66060.webp)

Now take the odd-degree vertices T∗ and compute the minimum-weight perfect matching M∗.

![Image on page 45, not described yet](images/dcdbfcfa1492.webp)

Putting all of this together (merging it all) we get:

![Image on page 45, not described yet](images/d041f507bc83.webp)

Analysing the algorithm:

![Formula, read automatically: - w(H) ≤w(T∗) + w(M∗)](images/9e7c41f7f0a0.webp)

a. by triangle inequality

![Formula, read automatically: - w(T∗) ≤w(H∗)](images/c7dc19edf603.webp)

The goal to reach is w(H) ≤ 3 2 w(H∗). We would need to prove:

![Formula, read automatically: - w(M∗) ≤? 1](images/f964cca413c7.webp)

2 w(H∗) (by triangle inequality)

We will do the following clever step:

w(optimal tour of the odd-degree vertices of T∗) ≤w(H∗)

![Image on page 46, not described yet](images/bacccd948840.webp)

![Image on page 46, not described yet](images/48b4fe4ce40b.webp)

One of these 2 has cost ≤ 2

Putting all pieces together we get:

![Formula, read automatically: w(H) ≤w(H∗) + w(H∗) = 3 2 2 w(H∗)](images/2446155fe2c9.webp)

### 23 SET COVER

Set cover is an optimization problem that models many problems requiring resources to be allocated. It aims to find the least number of subsets that cover some universal set.

Its inputs are:

- I= (X, F) = instance of the set covering problem
- X= set of elements of any kind, called “universe”

![Formula, read automatically: - F⊆{S: S⊆X} = B(X)](images/9c1521b90945.webp)

a. B stands for “Boolean”: set of all subsets of X

There is a constraint that needs to be always respected: ∀x∈X, ∃ S∈F: x∈S i.e., “F covers X” Optimization problem: (smallest subset of F having its members covering all X) → find F′ ⊆F s.t.

1) F′ covers X

![Formula, read automatically: 2) min \|F′\|](images/2b8aeb37a98e.webp)

*Example*:

![Formula, read automatically: X= {1,2,3,4,5}](images/815e2dda5287.webp)

![Formula, read automatically: F= {{1,2,3}, {2,4}, {3,4}, {4,5}}](images/f54750d8f3f7.webp)

![Formula, read automatically: ⇒ F∗= {{1,2,3}, {4,5}}](images/500a2e0fe35f.webp)

#### 23.1 SET COVER IS NP-HARD

*Assertion*: Set Cover (in its decision version \< (X, F), k\>) is NP-hard.

![Formula, read automatically: Proof: Vertex Cover≤pSet Cover](images/8cccf77ca3ed.webp)

- Given an instance of Vertex Cover Problem \< G= (V, E), k\>
- we create an instance of Set Cover problem \< (X, F), k\>

![Formula, read automatically: Basically \< G= (V, E), k\>→f\< (X, F), k\>](images/2f8fc09ea3cb.webp)

where:

![Formula, read automatically: - X= E - F= {S1, S2, … Sn} one ∀ vertex ∈V, 1,2, … n](images/2411a6ac0da1.webp)

- Si= {e= (u, v) such that u= i or v= i}, which is the set of covered edges by node e

Basically, there are \|V\| = n subsets Si, and each subset is the set of edges incident to vertex i. Now show that finding a Set Cover of size k⇔ finding a Vertex Cover of size k.

- ⇒ Suppose {S1, S2, . . . , Sk} is a set cover for X. Then, every edge in E must be incident to at least one vertex u1, . . , uk. This happens because every element if one node of the adjacency list and so we find the minimal number of nodes touching all edges of graph, guaranteeing it will be minimal (for all sizes, given, even if less than k). Therefore, it forms a vertex cover of size k in G.
- ⇐ Suppose u1, . . , uk is a vertex cover in G. Then, Si covers all the edges incident to vertex ui. Therefore, {S1, . . , Sk} is a set cover of size k for X

#### 23.2 GREEDY APPROXIMATION ALGORITHM

The greedy method works by picking at each stage, the set S that covers the greatest number of remaining elements that are uncovered:

- choose the subset that contains the largest number of uncovered elements
- remove from X those covered elements
- repeat until X= ∅

![Formula, read automatically: Approx\_Set\_Cover(X, F)](images/0ebf8fb73b2d.webp)

![Formula, read automatically: U= X](images/cc664d10e9c1.webp)

![Formula, read automatically: F′ = ∅ // solution](images/cffa5f0042f4.webp)

![Formula, read automatically: while U≠∅: do](images/eadfd7c675c1.webp)

![Formula, read automatically: // take tℎe set of F covering as many elements as possible](images/073b3f37bf74.webp)

![Formula, read automatically: let S∈F= \|S∩U\| = max{\|S′ ∩U\|} S′∈F](images/8586a9562693.webp)

![Formula, read automatically: U←U∖S // update tℎe list of available elements, removing tℎose from S](images/0bb05435415f.webp)

![Formula, read automatically: F←F∖{S} // remove tℎe sets already considered inside of F](images/17df2172afb2.webp)

![Formula, read automatically: F′ ←F′ ∪{S}](images/fa57bbf47e35.webp)

![Formula, read automatically: return F′](images/aadf32a4541d.webp)

*Correctness*: (it does the job – it covers all the elements) At every iteration \|U\| decreases by at least one.

*Complexity*:

- n. of iterations ≤\|X\| (every Si∈F contains at least an element)
- n. of iterations ≤\|F\| (every Si∈F contains at least two elements)
- ⇒ n. of iterations ≤min {\|X\|, \|F\|}
- ∀ iterations the complexity is ≤\|X\| ∗\|F\| (scanning all elements and decreasing elements in both sets)

![Formula, read automatically: - ⇒ O(\|X\| ∗\|F\| ∗ min{\|X\|, \|F\|})](images/9ec680d8c534.webp)

### 24 RANDOMIZED ALGORITHMS

Randomized algorithms are algorithms that may do *random* choices, basically using a source of randomness in its logic. We give some basic examples:

- Example 1: Randomized quicksort (RQS)

Quicksort but chooses the pivot at random so to break the unlucky element choice and get on average a good probability on result.

- Example 2: Verifying polynomial identity

Checks if polynomials are equivalent and there are different approaches:

- check all the terms (slow)
- choose a random integer, compute the polynomials and check if they are equal a. it may be wrong, outputting YES even If they are different

#### 24.1 CLASSIFICATION OF RANDOMIZED ALGORITHMS

We divide these into two main categories:

1) randomized algorithms that never fail, which are called “LAS VEGAS” algorithms a. (e.g., randomized quicksort)

![Formula, read automatically: ∀i∈I, AR(i) = s s. t. (i, s) ∈Π](images/9de14eddfb5b.webp)

where Π ⊆I x S is the decisional problem, i is an input instance, AR is the random algorithm which applied to the input instance produces a solution s s.t. the couple (i, s) belongs to Π

Randomness comes into play in the analysis of the complexity – because it depends from the randomness of the choices. ∀n, T(n) is a random variable of which we usually study its expectation

![Formula, read automatically: E\[T(n)\] or Pr(T(n) \> c∗f(n)) → ≤ 1](images/19f6617d2685.webp)

nk (so, for some constants c and k, we say that T(n) = O(f(n)) with high probability (here, T(n) is called complexity function) – this second one is more powerful than the first, so Pr more powerful than E.

2) randomized algorithms that may fail are called “MONTE CARLO” algorithms a. e.g., verifying polynomial identities

![Formula, read automatically: ∀i∈I, AR(i) = s s. t. (i, s) ∉Π](images/c0a1569e4390.webp)

We study Pr ((i, s) ∉Π) as a function of n= \|i\| → family of random variables (binary)

Moreover, even T(n) may be a random variable. For decision problems, these algorithms can be divided into:

- one-sided: they may fail only on one answer a. e.g., can make right all YES instances but may be wrong on all NO instances - two-sided: they may fail in both answers a. e.g., it can make wrong all YES instances but can make wrong all NO instances

#### 24.2 KARGER’S ALGORITHM FOR MINIMUM CUT

A quite simple MONTE CARLO and elegant algorithm created in 1993. Let’s start from the problem itself it wants to solve: the minimum cut revolves finding a cut of minimum size, that is, the minimum number of edges whose removal disconnects the graph. A couple of useful definitions to see the problem:

*Definition*: A multiset is a collection of objects with repetitions allowed. It’s usually denoted between a couple of brackets, as you can see here.

![Formula, read automatically: S= {{objects}}](images/57e7f581000a.webp)

![Formula, read automatically: ∀ object o∈S, m(o) ∈ℕ∖{0\]](images/12b275442b3c.webp)

where m = multiplicity, so how many copies of “o” are in S.

*Definition*:

- a multigraph G= (V, ℰ) s.t. ∀ V⊆ℕ, V finite and ℰ is a multiset of elements (u, v) s. t. u≠v

Note: A simple graph G= (V, E) is also a multigraph.

*Definition*:

- given G= (V, ℰ) connected, a cut C⊆ℰ is a multiset of edges s.t. G′ = (V, ℰ∖C) is not connected.

Let’s give Karger’s idea here:

- choose an edge at random
- “contract” the two vertices of that edge, removing all the edges incident both vertices

This works with very low probability, but let’s use the trick we saw already: repeating this a good enough number of times, can actually refine the analysis and obtain a good level of probability.

We see below two examples of the same contraction in Karger and on the right a generic contraction.

![Image on page 50, not described yet](images/37f9595be91e.webp)

- Basically, it makes the two vertices to collapse in just one vertex connected with all the previous adjacent vertices
- If as a result there are several edges between some pairs of (newly formed) vertices, retain them all.

![Image on page 50, not described yet](images/549a6cd2dd96.webp)

![Image on page 50, not described yet](images/7ae51b714f09.webp)

![Image on page 50, not described yet](images/4c742ae0e954.webp)

*Definition*: given G= (V, ℰ) and e= (u, v) ∈ℰ, the contraction of G with respect to e, G

![Formula, read automatically: e= (V′, ℰ′) is](images/cda4b00429f3.webp)

the multigraph with V′ = V∖{u, v} ∪{zu,v} with zu,v∉V coming from the fusion of u and v:

![Formula, read automatically: ℰ′ = ℰ∖{{(x, y) s. t. (x= u) or (x= v)}}](images/ba65eabdbde7.webp)

![Formula, read automatically: ∪{{(zu,v, y) s. t. (u, y) ∈ℰ or (u, y) ∈ℰ, y≠u and y≠v](images/2118de3fbd90.webp)

We describe the algorithm here:

![Formula, read automatically: FULL\_CONTRACTION (G= (V, ℰ))](images/4e69c3edcf43.webp)

![Formula, read automatically: for i= 1 to n−2: do](images/ae880113883a.webp)

![Formula, read automatically: e←RANDOM(ℰ) // cℎoose an edge at random in multiset](images/dacfd6132b53.webp)

![Formula, read automatically: G′ = (V′, ℰ′) ← G e // contraction on grapℎ witℎ random edge selection](images/67104dd9d05c.webp)

![Formula, read automatically: V←V′ // construct tℎe new grapℎ witℎ vertices and edges](images/24d2bd887113.webp)

![Formula, read automatically: ℰ←ℰ′](images/426e3897fd66.webp)

![Formula, read automatically: return \|ℰ\| // return tℎe grapℎ and its cardinality](images/4107df0a73c0.webp)

Consider k → how many times to repeat FULL\_CONTRACTION, which depends on the probability of making a mistake – hence, it depends on the analysis of the algorithm)

![Formula, read automatically: KARGER(G= (V, ℰ), k)](images/5f9f6cc25e77.webp)

![Formula, read automatically: repeats FULL−CONTRACTION k](images/ed3904507dce.webp)

times to reduce the probability of

![Formula, read automatically: min−cut= ℰ](images/84c1900c4bbe.webp)

error

![Formula, read automatically: for i= 1 to k: do](images/a9d99c4c2e0a.webp)

to be determined by the analysis

![Formula, read automatically: t= FULL\_CONTRACTION(G)](images/e642986f0cbe.webp)

![Formula, read automatically: if \|t\| \< \|min−cut\| then](images/337cd170ecb6.webp)

![Formula, read automatically: min−cut= t](images/05a4c8ec8f88.webp)

![Formula, read automatically: return min−cut](images/8986aa42033e.webp)

The analysis suggests us the following:

![Image on page 51, not described yet](images/8881cf9db8ed.webp)

### 25 CHERNOFF BOUNDS

Chernoff bounds are tools from modern probability theory that are frequently used in the analysis of randomized algorithms. They’re a more powerful version of the Markov’s lemma. This mainly uses *indicator* random variables (that is, variables which can have either value 0 or 1).

Generally, Chernoff bounds are a tool which allow to

![Image on page 52, not described yet](images/4c20945f97bc.webp)

study the concentration of an event around its mean (specifically, in the “tail” – see figure – so, far from the mean) and to overcome the previous fact we use them.

- The markup is a little loose, not very significant
- Better augmentation allows me to move from analysis to the average case to the more desirable high probability analysis

The idea between Chernoff bounds is to transform the original random variable into a new one, such that the distance between the mean and the bound we will get is significantly stretched. It answers the question about how tight the bound we can get when having more information about the distribution of the random variables.

We give Chernoff’s lemma here: let X1, X2, … Xn independent indicator random variables where

![Formula, read automatically: E\[Xi\] = pi, 0 \< pi\< 1. Let X= ∑ Xi n i=1 and μ= E\[X\]. Then ∀ δ\> 0:](images/2bf5fa32d90a.webp)

![Formula, read automatically: Pr(X\> (1 + δ)μ) \< ((1 + δ)(1+δ)) eδ μ](images/65c1e4763882.webp)

In words: the outcome concentrates around the min is very high – to the contrary, the probability of deviating from the min should be very low.

#### 25.1 CHERNOFF BOUND VARIANTS

Consider the following *variants of Chernoff bounds* (weaker but easier to state and to use):

![Formula, read automatically: 1) Pr(X\< (1 −δ)μ) \< e−μδ2 2 , 0 \< δ≤1](images/516b6493fad9.webp)

![Formula, read automatically: 2) Pr(X\> (1 + δ)μ) \< e−μδ2 2 , 0 \< δ≤2e−1](images/bf065bb1d3e8.webp)

#### 25.2 ANALYSIS IN HIGH PROBABILITY OF RANDOMIZED QUICKSORT

As an example of application of Chernoff bounds, we do the analysis of Randomized Quicksort, in which we remember the pivot is chosen at random (possibly, not very far from the median). This is a LAS VEGAS algorithm, since it always sorts.

![Formula, read automatically: RandQuickSort(S)](images/1ed9dac64a48.webp)

\|S\| = n, all distinct

![Formula, read automatically: if \|S\| ≤1 then return ⟨S⟩](images/423f359bdc50.webp)

![Formula, read automatically: p= RANDOM(S) // pick a “pivot” element uniformly at random from S](images/e02d8e5d5fd8.webp)

![Formula, read automatically: S1 = {x∈S s. t. x\< p} // O(n) time](images/a5a05a86df52.webp)

![Formula, read automatically: S2 = {x∈S s. t. x\> p} // O(n) time](images/5b826563c55e.webp)

![Formula, read automatically: Z1 = RandQuickSort(S1)](images/aa37eb387261.webp)

![Formula, read automatically: Z2 = RandQuickSort(S2)](images/d6cc04c9ec32.webp)

![Formula, read automatically: return ⟨Z1, p, Z2⟩](images/350324bba81b.webp)

We want to approximate as close as possible to the actual median. The generic event E can be characterized as the “good choice” of the pivot between all the statistically possible choices.

So, calculating the cost of the algorithm:

- total work at each level is mostly linear, so ≤c∗n
- depth of the recursion tree = min{integer i s. t. (3 i

![Formula, read automatically: 4) n≤1} = ⌈log4(n)⌉= O(log(n)) 3](images/1f3c2645bcc9.webp)

So, continuing: (3 i

![Formula, read automatically: 4) n≤1 ⇔(4) ≤ n⇔(3) ≥n⇔log4 ( 3 i 1 4 i 3 3) ≥i≥log4(n) 4 i 3](images/b7d31763ee87.webp)

![Formula, read automatically: ⇒TRQS(n) = O(nlog(n))](images/495e0fe586dc.webp)

Fix one root-leaf path P and the following lemma says, “with h.p. the path chosen in short”; specifically shorter than log (n)”.

![Formula, read automatically: Lemma: Pr (\|P\| \> a∗log4(n)) \< 1 3 n3](images/e75a14c7eb6e.webp)

![Image on page 53, not described yet](images/173e84744417.webp)

We are trying to find the probability there is at least one big path around the mid value.

If this is true, we’re done, applying the very frequent/very famous following lemma.

*Lemma* (Union bound): for any random events E1, … EK:

![Formula, read automatically: Pr(E1 ∪E2 ∪… ∪Ek) ≤Pr(E1) + Pr(E2) + ⋯+ Pr (Ek)](images/d59af6d0710a.webp)

If the lemma is true, it follows that:

- Given the event Ei= the path pi has length \> a∗log4(n):

3

![Formula, read automatically: Pr (∃ patℎ\> a∗log4(n)) = Pr (⋃Ei) ≤union bound 3 n i=1](images/c7d60cda417b.webp)

![Formula, read automatically: ≤∑Pr(Ei) \<lemman∗1 n2 n3 = 1 n i=1](images/194f4bdb6fb5.webp)

![Formula, read automatically: … ≥1 −1 n2](images/51449b512f4b.webp)

![Formula, read automatically: ⇒TRQS(n) = O(nlog(n)) w.h.p.](images/97c6529ac09d.webp)

Suppose p is always the median of S; then

![Formula, read automatically: TRQS(n) = {2TRQS(n 2) + O(n), n\> 1 0, n≤1](images/a318e93e86e9.webp)

So, basically:

- there are n nodes (excluding leaves associated to ∅) ⇒ ≤n paths root-leaf
- we will show these paths are not so long; using any method (Master theorem or whatever), we get the same height of the tree

![Formula, read automatically: TRQS(n) =Master TℎeoremO(nlog(n))](images/d7a7ccfa8144.webp)

However, p is the median with probability 1 n, which is very low.

(The following part is useful for the exam)

The event E can be characterized as “in the first l= a∗log4(n) nodes of P there have been \< log4(n)

![Formula, read automatically: 3 3](images/f0488daa21d7.webp)

lucky choices”. I’m studying this last event:

![Formula, read automatically: - Xi, 1 ≤i≤l= a∗log4(n) 3](images/c4af81b33f67.webp)

- Xi= 1 if at the itℎ vertex of P there is a lucky choice of the pivot

![Formula, read automatically: - Pr(Xi= 1) = 1 2 ∀i](images/c1c742f6cd3d.webp)

- Xi are independent

We want the probability of P(∑ Xi) \< log4(n) to be bound (and to be very low).

![Formula, read automatically: l i=1](images/25bd1178d36d.webp)

3

![Formula, read automatically: Given X= ∑ Xi l](images/7885661c5603.webp)

i=1 , its expected value is as follows:

![Formula, read automatically: μ= E\[X\] = E\[∑Xi\] = ∑E\[Xi\] = ∑1 2 = a 3 2 = l 2 log4(n) l i=1 i=1 i=1 l l](images/06ee23a52f8f.webp)

Now, let’s apply the following Chernoff bound:

![Formula, read automatically: Pr(X\< (1 −δ)μ) \< e 2 , 0 \< δ≤1 −μδ2](images/9f02189d092d.webp)

![Formula, read automatically: (1 −δ)μ= log4(n) 3](images/d83e0f192b35.webp)

![Formula, read automatically: (1 −δ) a 2 log4(n) = log4(n) 3 3](images/24ce1ab6cc03.webp)

One possible choice is a= 8, δ= 3 4.

![Formula, read automatically: Pr (X\< log4(n)) \< e 3 16 −8 4∗log4(n)∗9](images/2c6f86762b8f.webp)

![Formula, read automatically: = e 3 8 −8 4∗log4(n)∗9](images/92ef3d9ea59d.webp)

![Formula, read automatically: \< e 3 −log4(n)](images/e9f964a8c2e4.webp)

![Formula, read automatically: = e 3) −ln(n) ln(4](images/4ba7650da624.webp)

![Formula, read automatically: = (e−ln(n))ln (4 3)](images/7849f692ad54.webp)

![Formula, read automatically: = (1 ln(4 ≃3,47 n) 3) 1](images/41d7b065e1e2.webp)

![Formula, read automatically: \< 1 n3](images/43c84ab53a4e.webp)
