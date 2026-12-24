---
title: "Advanced Algorithms Exercises Swiss Knife"
lang: en
pages: 23
---

# Advanced Algorithms Exercises Swiss Knife

![Image on page 1, not described yet](images/2e3d183e9bad.webp)

## ADVANCED ALGORITHMS: EXERCISES SWISS KNIFE

![Image on page 1, not described yet](images/72230adf3262.webp)

**Disclaimer**

This file gathers all the exercises did in class as of 2023-2024 course program. Hope this can be useful to immediately see the exercises, the categories and can be used as a file to study for the exam directly.

### 2 GRAPHS

#### 2.1 PROPERTIES OF GRAPHS

*Let* G= (V, E) *be a simple, connected graph with* n *vertices and* m *edges. Then:*

![Formula, read automatically: 1) ∑ d(v) = 2m v∈V 2) m≤(n 2)](images/e2360b6dc36b.webp)

*3)* G *is a tree* ⇒m= n−1

*4)* G *is connected* ⇒m≥n−1

*5)* G *is acyclic (i.e., is a forest)* ⇒m≤n−1

*Prove the previous properties*.

Solution

1) In the summation, every edge is counted exactly twice

2) In a simple graph, there are (n

2) possible pairs of vertices

3) Fix a root on a vertex (so, consider G as rooted tree, thanks to the equivalence between rooted tree and “free” tree). Then E represent father-child relationships, which are n−1 (which means each non-root node has a unique father)

4) G is a tree that may have cycles ⇒ it can only have more edges than a tree a. Consider connectivity removes edges and keeps the graph connected without cycles, thanks to n−1 edges

5) G is a tree that may not be connected ⇒ it can only have less edges than a tree a. If it is a tree without cycles, it is a forest, and its maximum edges are n−1

#### 2.2 DFS EXERCISES

*1) Given a graph* G *and two vertices* s, t *determine, if it exists, a path from* s *to* v

*2) Given a graph* G *return a cycle (if any)*

Solution

- 1st exercise (s−t path)

![Formula, read automatically: • ∀v∈V add a field LV\[v\].parent](images/cac083551f9c.webp)

- Modify DFS(G, v) s.t. when a DISCOVERY EDGE (v, w) is labeled

![Formula, read automatically: ▪ then LV\[w\]. parent= v](images/25b714eec68f.webp)

- Run DFS(G, s). Check if t has been visited
- NO: then return “No path”
- YES: starting from t, follow the “parent” label, so as to build a path from t to s
- Complexity: O(ms) where ms is the number of edges of s connected component
- 2nd exercise (cycle) → we go back thanks to back edges because they “close” the cycles
- ∀v∈V add a field LV\[v\]. parent and ∀e∈E add a field LE\[e\]. ancestor

![Formula, read automatically: • (v, w) is a DISCOVERY EDGE then LV\[w\]. parent= v • (v, w) is a BACK EDGE then LE\[e\]. ancestor= w](images/b9ec2efae243.webp)

- then w is an ancestor of v in the DFS tree
- Run DFS on each connected component
- Check all the edges
- as soon as an edge e= (v, w) is found as BACK EDGE

![Formula, read automatically: ▪ and LE\[e\]. ancestor= w](images/1e2bfdfd3a6f.webp)

- then return a cycle adding to e all the edges found in the path from v to w
- if no BACK EDGE is found, then return “No Cycles” (it would be a tree)

Complexity for both algorithms: θ(n+ m) → invoked DFS once for each connected component

#### 2.3 UNIQUENESS OF MSTS

Exercise (uniqueness of MSTs):

*Show that if the weights of the edges are all distinct then there exists exactly one MST.*

(*Hint: cut and paste argument – similar to the theorem correctness*)

Solution (with details of lesson but also other including Wikipedia and other sources)

![Image on page 5, not described yet](images/3b817e4711f5.webp)

Assume there are two MST different from each other, so the contrary and so A≠B⇒∃ an edge in one but not in the other; since weights are distinct, ∃! with min weight, call it e1, without loss of generality (not introducing any artificial assumption), e1 ∈A and the argument is a cut-and-paste one (this choice will be unique, considering edge weights are all distinct from each other):

- add e1 to B⇒ this creates a cycle C; A is (M)ST ⇒ no cycles ⇒ C has an edge e2 ∉A

![Formula, read automatically: ⇒w(e2) \> w(e1)](images/ff16f8ad112c.webp)

- because e1 was chosen as the unique lowest-weight edge (only edge with minimum weight not in the other) among those belonging to exactly one of A and B
- therefore the weight of e2 must be greater than the weight of e1
- remove e2 from B ⇒ get a new spanning tree with weight \< w(B) (so, smaller weight): contradiction, because B is an MST!

Two conclusions can be done:

- more generally, if the edge weights are not all distinct then only the (multi-)set of weights in minimum spanning trees is certain to be unique; it is the same for all minimum spanning trees - when the edge weights are not all distinct, it's possible for multiple different MSTs to exist
- however, while the actual arrangement of edges in these MSTs may vary, the set of weights of the edges across all MSTs will remain the same
- conversely, *if weights are not all distinct, generally multiple MSTs can exist*

Other exercises

*1) Is the converse true? (e.g., are weights necessarily unique for every possible graph and this has* *to hold for every graph)*

Solution

No: think of G as a tree (literally only thing professor will write – lame, I know, I added more).

A connected graph with repeated edge weights and this can still have a unique minimum spanning tree. Considered the trivial example of G being a tree; in this case, there are no cycles, so any spanning tree will be minimal, hence unique, regardless of repeated edge weights.

In conclusion, we might say:

- Distinct weights guarantee a unique MST
- Repeated weights can have multiple MSTs
- but the set of weights used will always be the same across all of them

*2) Show that the second best MST, that is, the spanning tree of second-smallest total weight, is* *not necessarily unique (here we look for only one graph)*

Solution

There will be a unique MST, but for the second best, according to where the cut will be displaced, there will definitely be more than one, given the cut can be done on more than two edges at a time.

![Image on page 6, not described yet](images/853e71574822.webp)

If you want a complete formal explanation, see the book solution to this exercise here (look for problem B in the link).

#### 2.4 KRUSKAL UNION-FIND

*Argue that the complexity of* Find(x) *(and of* Union(x, y)*) is* O(log(n))*.*

Solution

Initially, deptℎ(x) = 0 ∀x. deptℎ(x) can only increase because of a Union in which the root of the tree of x points to another root (depth increases by 1 by construction). This happens only when the tree of x gets merged to a tree of size not smaller (at least as big) ⇒ when the depth of x increases, the size of the tree of x at least doubles.

- How many times can this happen?
- ≤log2 n times (at most)
- therefore the depth of x cannot increase more than log2 n times

So, we have two different algorithms with complexity O(mlog(n)). O(m) is still an open problem.

#### 2.5 DIJKSTRA WITH HEAPS

*Write an implementation of Dijkstra’s algorithm with heaps.*

Solution procedure Dijkstra(G, s) (almost identical to Prim’s implementation with heaps)

![Formula, read automatically: X= {s}](images/1d488ff264fa.webp)

![Formula, read automatically: H= ∅ // initialize ℎeap](images/bf1123103a4d.webp)

![Formula, read automatically: key(s) = 0 // initialize key of source vertex](images/f3e778a1c3ef.webp)

![Formula, read automatically: for each v≠s: do // iterate for all vertices](images/1f5edf67eb93.webp)

![Formula, read automatically: key(v) = ∞](images/ca54d5d5ac9e.webp)

![Formula, read automatically: for each v∈V: do // insert inside min ℎeap](images/4eb7fe1f32d9.webp)

![Formula, read automatically: insert v into H](images/d6462579d30f.webp)

![Formula, read automatically: while H is non−empty: do // cℎeck inside all of tℎe ℎeap](images/75ef01099e77.webp)

![Formula, read automatically: w∗= extractMin(H)](images/6e61eb47847c.webp)

![Formula, read automatically: add w∗ to X](images/c7fc525c3111.webp)

![Formula, read automatically: len(w∗) = key(w∗)](images/0614668b253a.webp)

![Formula, read automatically: // Update tℎe ℎeap](images/310e81dde523.webp)

![Formula, read automatically: for each edge (w∗, y) s. t. y∉X: do](images/986ddcec50ab.webp)

![Formula, read automatically: delete y from H](images/5404edb7bee1.webp)

![Formula, read automatically: key(y) = min {key(y), len(w∗) + w(v∗, w∗)}](images/328bdef1299d.webp)

![Formula, read automatically: insert y into H](images/a66a1ea704e1.webp)

(This algorithm gives only the length of the path, but it’s not difficult to also insert the actual path inside of this one)

*Complexity:*

- considering graph as adjacency list, n vertices and m edges
- log(n) iterations because of heap usage

Total number of operations: O((n+ m) log(n) (there are O(m+ n) operations on heaps)

#### 2.6 EULERIAN CIRCUIT IN LINEAR TIME

Problem:

*Given an undirected graph, an eulerian circuit is a cycle that traverses all the edges only once.*

*Show it can be solved in linear time.*

Solution

To solve the problem of finding an Eulerian circuit in an undirected graph in linear time, we can use the following algorithm:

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

### 3 NP-HARDNESS

![Image on page 10, not described yet](images/c8775d879499.webp)

#### 3.1 CLIQUE IS NP-HARD

- (Maximum) Clique: compute the longest complete subgraph a. other name for a complete graph (from now on, the problem will be called Clique) b. below, a useful figure to clearly see the problem

*Show that Clique is NP-Hard*.

![Image on page 10, not described yet](images/092457a15f6e.webp)

Solution (a nice graphical explanation here)

Decision version:

![Image on page 10, not described yet](images/4ce13e6902c7.webp)

![Formula, read automatically: - Input: \< G= (V, E), k\>](images/1a2d461f1999.webp)

- Output: ∃ in G a clique of size k?

We operate a reduction from Maximum Independent Set (Ham. circuit is not really related to it; as you can see here, one can use 3SAT in order to show

Clique is NP-complete). Figure here shows Independent Set.

- *Intuition* a. clique: vertices with all edges between them b. maximum independent set: vertices with no edges between them
- *Definition* a. given a graph G= (V, E), its edge-complement G= (V, E) has the same vertex V and an edge set E such that (u, v) ∈E⇔(u, v) ∉E (so, no common edges) - *Observation* a. a set of vertices S is independent in G ⇔S is a clique in G ⇒ the largest independent set in G has the same size as the largest clique in G

To make it super complete, let’s draw the schema of what we are doing – takes O(n2) time, givemn the constant work needed to traverse all edges *and* vertices:

![Image on page 11, not described yet](images/00a2deb634f1.webp)

#### 3.2 VERTEX COVER IS NP-HARD

- (Minimum) Vertex Cover: compute the smallest vertex in a given graph a. From now on, only called Vertex Cover

*Show that Vertex Cover is NP-Hard*.

Solution (once again, a nice graphical explanation of this one here)

Decision version:

![Formula, read automatically: - Input: \< G= (V, E), k\>](images/1a2d461f1999.webp)

- Output: ∃ in G a vertex cover of size k?

We operate a reduction from Maximum Independent Set (once again, this is the most similar problem to the one we are proving)

- *Observation* a. a set of vertices S is independent in G⇔V∖S is a vertex cover of G i. in blue there is an independent set (actually the biggest one) ii. the other ones are the vertex cover

![Image on page 11, not described yet](images/b2842cc3dd68.webp)

⇒ the longest independent set in G has size n−k, where k is the size of the smallest vertex cover of G

Independent set:

![Formula, read automatically: - Input: \< G= (V, E), n−k\>](images/e97f169daf44.webp)

- Output: ∃ in G an independent set of size n−k?

Once again, let’s represent this in a complete way:

![Image on page 12, not described yet](images/677dedc75d60.webp)

#### 3.3 MORE REDUCTIONS CAN BE MADE

Exercise

- *Show that*:

![Formula, read automatically: a. Vertex Cover≤pIndependent Set b. Clique≤pVertex Cover](images/0c4c37b6de77.webp)

⇒ *these 3 problems are equivalent*.

Solution (official = shorter)

![Formula, read automatically: - “same” as Independent Set≤p Vertex Cover](images/0bda69aebf81.webp)

- we can consider the following figure for this one a. consider a clique of size 4 in the middle (left) b. if you take the complement of this one (right)
- G has a clique of size k⇔ G has a vertex over of size n−k a. proof: see the book (§ - p. 1106 of 4th edition – theorem 34.12)

![Image on page 12, not described yet](images/33afd3a06e03.webp)

Solution (longer and better explained) a. Suppose that we have an efficient algorithm for solving Independent Set, it can simply be used to decide whether G has a vertex cover of size at most k, by asking it to determine whether G has an independent set of size at least n – k

Given an instance of the Vertex Cover problem, consisting of a graph G= (V, E) and an integer k representing the size, we construct an instance of the Independent Set problem as follows:

1. Let G′ = G (i.e., the graph for the Independent Set instance is the same as the original graph G).

2. Let k′ = \|V\| −k (i.e., the target size of the independent set is the number of vertices in G minus the size of the vertex cover k).

To show that this reduction is correct, we need to prove the following:

1. If G has a vertex cover of size ≤k, then G′ has an independent set of size ≥k′.

2. If G′ has an independent set of size ≥k′, then G has a vertex cover of size ≤k.

Let’s prove both (1) and (2):

- Suppose C is a vertex cover of size ≤k in G. Then, the set V \\ C is an independent set in G′ (since C covers all the edges, no two vertices in V \\ C can be adjacent). Furthermore,

![Formula, read automatically: \|V \\ C\| ≥\|V\| −k= k′](images/1fab0043f403.webp)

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

![Formula, read automatically: Furthermore, \|V \\ S\| ≥\|V\| −k′ = k.](images/ee6e302166dc.webp)

### 4 APPROXIMATION ALGORITHMS

#### 4.1 LOWER BOUND FOR VERTEX COVER GREEDY ALGORITHM

Very first algorithm you can think of? Use a *greedy approach*:

- select the vertex for the highest degree
- “remove” the touched edges
- repeat

Exercise: *show a LB on* ρ(n) *for this algorithm* – *the higher, the better* (log (n) *is difficult*) *(Hint: try to prove the best you can – it should be a constant factor)*

Solution

One possible idea is the following:

- take a round of vertices
- consider levels of vertices adding more

We call this problem: “degree-based greedy approximation for vertex cover”. Consider the following:

![Image on page 14, not described yet](images/1f4671ddb47b.webp)

This image demonstrates a general idea for constructing a "bad" input instance to show a lower bound on the approximation ratio. The approach is to create a graph with multiple levels, where each level has more vertices than the previous level, but with fewer edges connecting to the next level.

The reasoning goes like this:

- Start with a single vertex (labeled "Greedy" in the image)
- At the next level, add a few vertices that are all connected to the first vertex
- At the next level, add more vertices that are only connected to the previous level vertices
- Continue adding more and more vertices at each level, with fewer connections to the previous level

The idea is that the greedy algorithm will pick all the vertices in the first level, then all the vertices in the second level, and so on, resulting in a large vertex cover. However, the optimal vertex cover would be to pick the intermediate level vertices, which can cover all the edges with fewer vertices.

The greedy algorithm, by design, will select the vertex with the highest degree at each step. This means:

- It will select the single vertex at the first level.
- Then, it will select all n 3 + 2 vertices at the second level (since they have the highest degree at that point).
- Next, it will select all n 3 + 2 vertices at the third level (since they are now the highest degree vertices remaining).

Therefore, the total size of the vertex cover produced by the greedy algorithm is: 1 + (n

![Formula, read automatically: 3 + 2) + (3 + 2) = 3 + 5 n 2n](images/a27c5996b413.webp)

However, the optimal vertex cover for this graph is to select the n 3 + 2 vertices at the second level. This covers all edges in the graph using only n 3 + 2 vertices.

By comparing the greedy solution size (2n 3 + 5) to the optimal solution size (n 3 + 2), we get an approximation ratio of:

ρ= ( 3 + 5) / (3 + 2) ≈2 (for large values of n)

![Formula, read automatically: 2n n](images/cbc58bd4414e.webp)

The following considers a simpler idea instead:

![Image on page 15, not described yet](images/ee275b4d24c0.webp)

1. In a bipartite graph G = (U, V, E), where U and V are the two disjoint vertex sets, and E contains edges only between U and V

2. Consider the vertex v in U that has the maximum degree (i.e., connected to the most vertices in V)

3. The greedy algorithm will select v and all its neighbors in V

4. However, the optimal solution is to select only the neighbors of v in V (and not v itself) 5. This gives a lower bound on the approximation ratio ρ≥(1 + deg(v)) / deg(v) = 1 +

![Formula, read automatically: 1/deg(v)](images/6aac83342787.webp)

The key observation is that by selecting the highest degree vertex v in U, the greedy algorithm is making the worst possible choice compared to the optimal solution of just selecting v's neighbors in V.

This lower bound holds because:

- Greedy picks v and deg(v) vertices in V, so size is 1 + deg(v)
- Optimal just picks the deg(v) vertices in V that are neighbors of v

So the approximation ratio is at least (1 + deg(v)) / deg(v), which approaches 1 + 1/deg(v) as deg(v) grows large.

#### 4.2 APPROXIMATION FACTOR OF APPROX VERTEX COVER

The algorithm is:

![Formula, read automatically: procedure Approx\_Vertex\_Cover(G)](images/4012ec6f66ba.webp)

![Formula, read automatically: V′ = ∅](images/b90d8951f20d.webp)

![Formula, read automatically: E′ = E](images/dae25b9b3701.webp)

![Formula, read automatically: while E′ ≠∅: do](images/a3cbc45fb949.webp)

![Formula, read automatically: Let (u, v) be an arbitrary edge of E′](images/67a2c6fdc307.webp)

![Formula, read automatically: V′ = V′ ∪{u, v}](images/dc2ea8da1a11.webp)

![Formula, read automatically: E′ = E′ ∖{(u, z), (v, w)}](images/b87625a63449.webp)

![Formula, read automatically: // remove edges tℎat ℎave u and v as endpoints](images/1279971bf48d.webp)

![Formula, read automatically: return V′](images/bc93f965f5e2.webp)

*Complexity*: O(n+ m)

Exercise: *show that the approximation factor of* Approx\_Vertex\_Cover *is exactly 2.*

Solution

![Image on page 16, not described yet](images/fced4dbffb9b.webp)

Consider the algorithm:

- The algorithm starts with an empty set V′ (vertex cover set) and the original edge set E′. It iteratively selects an arbitrary edge (u, v) from E′ and adds both vertices u and v to the vertex cover set V′. It then removes all edges from E′ that are incident on either u or v
- The algorithm continues this process until E′ becomes empty, meaning all edges have been covered by the selected vertices in V′. Finally, it returns V′ as the approximate vertex cover

The key observation is that for each edge (u, v) selected, at least one of u or v must be present in the optimal vertex cover OPT. This is because OPT must cover all edges, and (u, v) is an edge in the original graph.

Therefore, during each iteration when an edge (u, v) is processed, the algorithm adds at most two vertices to V', while the optimal vertex cover OPT must contain at least one of these two vertices.

Consequently, we can establish the following inequality:

![Formula, read automatically: \|V′\| ≤ 2 ∗\|OPT\|](images/dffeaf2b7b7e.webp)

The bound is tight; ensuring the greedy choice is 2 vertices and the optimal choice is just one vertex, we will have that \|V′\|

![Formula, read automatically: \|OPT\| = 2 ≤2.](images/9b337f9d8d8a.webp)

#### 4.3 APPROX VERTEX COVER EDIT TO SELECT ONLY ONE VERTEX

Solution

![Image on page 17, not described yet](images/4d9cbc2c3842.webp)

![Image on page 17, not described yet](images/b2ec1370e159.webp)

Consider the *star graph*, a bipartite graph with one internal node (given n vertices) and n−1 leaves. The optimal choice would select one vertex then the greedy selects the leaf nodes. This would imply removing all edges connected to the intermediate node and, as such, we guarantee to select one vertex at a time, ensuring ρ≥n−1. Selecting only one vertex can be really bad unless you trick the algorithm a bit.

In this structure:

1. The optimal vertex cover (OPT) contains only the central vertex, covering all n−1 edges. So

![Formula, read automatically: OPT= 1.](images/72ef4ab0d232.webp)

2. The modified approximation algorithm selects one endpoint vertex per edge. For the star graph, this means it will select all n-1 leaf vertices.

3. Therefore, the size of the approximate vertex cover produced by the algorithm is \|C\| = n−1.

4. Since OPT= 1 and \|C\| = n−1, the approximation ratio ρ= \|C\| / OPT= (n−1) / 1 = n−1.

So for the star graph, the approximation ratio ρ achieved by the modified algorithm is exactly n−1, which matches the lower bound claim of ρ≥n−1 in the image.

#### 4.4 APPROX METRIC TSP RETURNING A SOLUTION OF A SPECIFIED COST

Given the algorithm:

![Formula, read automatically: procedure Approx−Metric−TSP(G):](images/91d71e486ecd.webp)

![Formula, read automatically: V= {v1, v2, … vn}](images/d13286b0a5b2.webp)

![Formula, read automatically: r= v1 //root from wℎicℎ Prim is run](images/fb90f5080cf2.webp)

![Formula, read automatically: T∗= Prim(G, r)](images/664671a5477a.webp)

![Formula, read automatically: \< vi1, vi2, … vin≥H′ = PREORDER(T∗, r)](images/a46d4e9c0998.webp)

![Formula, read automatically: // lists all tℎe vertices in tℎe tree in an ordered fasℎion following a preorder walk](images/0579fd1caede.webp)

![Formula, read automatically: return \< H′, vi1 ≥H // basically, close tℎe cycle](images/af17c3ac68a1.webp)

Given this analysis:

Let H∗ denote an optimal tour for the given set of vertices.

Let’s give the intuition behind the algorithm:

1) cost of T∗ is “low” (actually, the lowest)

2) triangle inequality ⇒ “shortcuts” do not increase the cost

![Image on page 18, not described yet](images/8c00e6fd07ee.webp)

To be more precise, shortcuts in graph theory refer to edges that directly connect two vertices that are not adjacent in the original graph.

1) Lower bound to the cost of H∗ (=optimal tour) (for vertex cover: \|v∗\| ≥\|A\|)

![Image on page 18, not described yet](images/c57a1940f74b.webp)

The weight should be: w(H∗) ≥ ?

T′ is a spanning tree ⇓ weights on ≥0 w(T∗)

![Formula, read automatically: w(T′) ≥w(T∗)](images/d8f044313798.webp)

This is because we obtain a spanning tree by deleting any edge from a tour, and each edge cost is non-negative.

2) Upper bound to the cut of H (the returned solution. We want to prove the following:

![Image on page 18, not described yet](images/28e7782d0dde.webp)

comes from

![Formula, read automatically: w(H∗) ≥w(T∗)](images/740347c1b9ff.webp)

The approximation factor keeps being at most twice, so ρ= 2:

![Formula, read automatically: w(H) ≤2w(T∗)?](images/9bdce76ceb70.webp)

*Definition:* given a tree, a full preorder chain is a list with repetitions of the vertices of the tree which identifies the vertices reached from the recursive calls of PREORDER(T, v).

The following is an example, quite easy to see I guess (f.p.c. = “full preorder chain” from now on):

![Image on page 19, not described yet](images/a261fca266a5.webp)

The key property is the following: given the full preorder chain traverses every edge exactly two times, we have:

![Formula, read automatically: w(f. p. c. ) = 2w(T∗)](images/3699ba50b272.webp)

This happens because every edge of T∗ appears twice in a f.p.c.

Unfortunately, the f.p.c is generally not a tour since it visits some vertices more than once.

- By the triangle inequality, however, we can delete a visit to any vertex from f.p.c and the cost does not increase a. This ensures we only have traversed vertices twice so to ensure a full visit in all the tree, correctly applying the Hamiltonian cycle definition
- By repeatedly applying this operation, we can remove from f.p.c. all but the first visit to each vertex (except for the last occurrence of the root)
- This is like adding a *shortcut* between vertices that *does not increase the cost*

Exercise

*Show that the above analysis is tight by giving an example of a graph where* Approx\_Metric\_TSP *returns a solution of cost* 2 ∗H∗.

Solution

![Image on page 19, not described yet](images/24d4de7c0e62.webp)

Consider a complete graph of 6 vertices. We take the edges of weight 1 (blue) and the edges of weight 2. This satisfies the triangle inequality.

Here, OPT will use only edges of weight 1, as you can see from left graph, which has weight n.

Approx\_Metric\_TSP finds the minimum MST, but there is more than one to consider. Here, the star graph will be represented, with the tours of vertices, finding the shortcuts using all the red vertices.

It’s basically a choice of weight 2 over all vertices not considering the central vertex, so 2 ∗(n−1) = 2n−2.

Over infinity, we have 2n−2

![Formula, read automatically: n = limn→∞ n 2(n−1) = 2](images/81b79a0e45a0.webp)

#### 4.5 SHOW THE ANALYSIS OF SET COVER IS TIGHT

Given the following analysis:

We’ll show that \|F′\|

![Formula, read automatically: \|F∗\| ≤⌈log2(n)⌉+ 1, where n= \|X\|.](images/0e78b417a17b.webp)

*Property*: if (X, F) admits a cover with \|F\| ≤k, then ∀X′ ⊆X (X′, F) admits a cover with \|F\| ≤k.

*Idea*: try to bound the number of iterations such that the set of remaining elements gets empty.

![Formula, read automatically: - U0 = X](images/f3dc30c05b58.webp)

- Ui= residual universe after then of the i−tℎ iteration

![Formula, read automatically: - \|F∗\| = k](images/19d3092de20d.webp)

![Image on page 20, not described yet](images/9588ffd88cf3.webp)

(cardinality of optimal solution)

This is done limiting the number of loops to execute in such a way the set of elements gets empty as soon as possible.

*Lemma*: after the first k iterations, the residual universe is at least halved, that \|Uk\| ≤ n 2

Being greedy, this can be seen as a recursive algorithm selecting a subset then repeating itself on the residual universe as follows:

⇒ after k∗i iterations \|Uk−i\| ≤ n 2i (after k iterations, the size of residual universe is the ones of remaining sets) ⇒\# (number) of necessary iterations ⌈log2(n)⌉∗(k) + 1 at each iteration \|F′\| + +

![Formula, read automatically: ⇒ \|F′\| ≤⌈log2(n)⌉∗k+ 1](images/0183fd917c31.webp)

⇒ \|F′\| ≤⌈log2(n)⌉∗\|F∗\| + 1 (because at every iteration, \|F′\| is increased by one)

Consider the “+1” here is present to cover the possible last element remaining to cover.

Let’s prove the lemma in a proper way:

Uk⊆X⇒Uk admits a cover size ≤k all in F (i.e. not yet selected by the algorithm) (trivial) property: if (X, F) admits a cover with \|F\| ≤k then ∀X′ ⊆X, (X′, F) admits a cover with \|F\| ≤k (this happens because of the property above, given after k iterations, the residual universe has at most as many elements as the sets not yet selected)

Let T1, T2, … , Tk∈F be those sets, where ⋃Ti covers Uk (covering all sets – residual universe after k iterations).

We apply the *pigeonhole* principle, which generally states that if n items are put into m containers, with n\> m, then at least one container must contain more than one item.

- In other words and more precisely for the example and context here: given a set of elements where there is an order relation, there is always at least one element whose value is greater than the mean value

There are k subsets and there’s the need to cover elements of cardinality Uk. It is possible and there is at least one which covers at least a fraction of all elements: ∃T s.t. \|Uk∩T\| ≥ \|Uk\| k

We’ll now see that in the first k iterations, ∀ iteration at least \|Uk\| k elements get covered:

∀1 ≤i≤k, let Si∈F be the selected subset of the algorithm. This subset has the following property:

![Formula, read automatically: \|Si∩Ui\| ≥\|Tj∩Ui\| ∀1 ≤j≤k](images/8ccc0401c040.webp)

This is true because at each interaction I, the cardinality of the intersection with the residual universe is at least as big as the cardinality of the Tj not selected (each interaction selects the set with biggest cardinality). This property is valid also for T , that is:

![Formula, read automatically: \|Si∩Ui\| ≥\|T∩Ui\| ≥\|T∩Uk\| ≥ k \|Uk\|](images/4b734be770d1.webp)

⇒ after the first k iterations the algorithm has covered \|Uk\|

![Formula, read automatically: k∗k= \|Uk\| elements](images/bc40005b7f41.webp)

Since Uk is the set of elements not selected by the algorithm after k iterations, it follows that:

![Formula, read automatically: \|Uk\| ≤n−\|Uk\|](images/6dc43c0c145e.webp)

![Image on page 21, not described yet](images/a8c978dcf426.webp)

![Image on page 21, not described yet](images/778ae151a7ed.webp)

satisfied for \|Uk\| ≤ n 2 (after the k iterations, the residual universe is at least halved).

Exercise: *show that there is an input* I= (X, F) *on which* Approx\_Set\_Cover *achieves an* *approximation ratio of* θ(log(n)) (*Hint: the algorithm chooses the set that contains the largest n. of uncovered elements, whereas* OPT *chooses a set that contains the second largest n. of uncovered elements)*

Solution

Consider the following schema, applying exactly what the hint told – we have 30 elements, in which the optimal choice would be to select both the complete sets of elements, while the algorithm selects progressively only a fraction of those:

![Image on page 21, not described yet](images/dc29b81a6047.webp)

- X has n= 2k+1 −2 elements for some k∈N
- F has:

a. k pairwise disjoint sets S1, … Sk with sizes 2, 4, … , 2k b. two additional disjoint sets T0, T1 i. each of which contains half of the elements from each Si

#### 4.6 MARKOV’S LEMMA APPLICATION

Exercise

*Assume that:*

*1)* AΠ *LAS VEGAS, with* TAΠ(n) = O(f(n)) *w.h.p; in particular,* Pr (TAΠ(n) \> c∗f(n)) ≤ 1 nd

*2)* AΠ *has a worst-case deterministic complexity* O(na), a≤d ∀n

*Show that* E\[TAΠ(n)\] = O(f(n))*.*

We will apply the following:

Markov’s lemma: let T be a non-negative, bounded (= b∈ℕ s. t. Pr(T\> b) = 0), integer, random variable. Then ∀t s.t. 0 ≤t≤b,

![Formula, read automatically: t∗Pr(T≥t) ≤E\[T\] ≤t+ (b−t)Pr (T≥t)](images/faff65408905.webp)

This basically gives an upper bound on the probability that a non-negative random variable is greater than or equal to some positive constant (usually you see the first inequality).

Proof

Using the upper bound of the lemma:

![Formula, read automatically: E\[TAΠ(n)\] ≤c∗f(n) + (na−c∗f(n))/nd](images/8c330a565a0a.webp)

![Image on page 22, not described yet](images/7c23e9a9a431.webp)

![Formula, read automatically: ≤c∗f(n) + na nd≤c∗f(n) + 1](images/80e4f33ff9e0.webp)

![Formula, read automatically: = O(f(n))](images/ddab0fff8e33.webp)

#### 4.7 SHOW KARGER IS TIGHT

Exercise

*Using the analysis of Karger's algorithm, show that the n° of distinct min-cuts in a graph is at most* n(n−1)*. Also, show that this bound is tight.*

2

Solution

Let C1, C2, … , Cj denote the min-cuts of a graph j≤ ?

We have shown that FULL\_CONTRACTION returns a particular Ci with probability ≥ 2

![Formula, read automatically: n(n−1).](images/740560446f92.webp)

So, if we denote with Ai the event that Ci is returned by FULL\_CONTRACTION, we can write:

![Formula, read automatically: Pr(Ai) ≥ n(n−1)](images/166e6bb0b5e2.webp)

Given the probability of the union of this event cannot be greater than 1, this term will not be that high. Observe that events A1, A2, … Aj are disjoint. Then:

j

![Formula, read automatically: Pr(A1 ∪A2 ∪… ∪Aj) = ∑Pr(Ai)](images/b20dcc528797.webp)

![Formula, read automatically: i=1](images/202ac6a39212.webp)

![Formula, read automatically: By definition, Pr(A1 ∪A2 ∪… ∪Aj) ≤1, so ∑ Pr(Ai) ≤1 ⇒j≤ n(n−1) 2 j i=1](images/f45b584320e1.webp)

![Image on page 23, not described yet](images/32f6dfebd906.webp)

This bound is tight: in a cycle of n vertices every pair of edges is a distinct min-cut:

![Image on page 23, not described yet](images/bb36bdd9f5dd.webp)
