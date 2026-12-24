---
title: "Machine Learning"
lang: en
pages: 41
---

# Machine Learning

## 1 Introduction to Machine Learning

### 1.1 Definition and Basic Concepts

Machine Learning (ML) is the field of study that gives computers the ability to learn without being explicitly programmed (Arthur Samuel, 1959). Tom Mitchell defined machine learning as: "A computer program is said to learn from experience E with respect to some class of tasks T and performance measure P, if its performance at tasks in T, as measured by P, improves with experience E."

The fundamental assumption in machine learning is that there exists a (stochastic) process that explains the observed data. While we may not know the details, the aim of ML is to build a good approximation of this process.

### 1.2 Types of Reasoning

### 1.2.1 Deductive Reasoning

Deductive reasoning (Aristotle 384 BC – 322 AD) follows the pattern:

- RULE(C→R): All men are mortal
- CASE(C1): Socrates is a man
- RESULT(R1): Socrates is mortal

Deductive reasoning is the foundation of mathematical proofs and theorems. Starting from true assumptions, new theorems are inferred by means of logical consequences.

### 1.2.2 Inductive Reasoning

Inductive reasoning (F. Bacon, philosopher 1561–1626) follows the pattern:

- CASE(C1): Socrates is a man
- RESULT(R1): Socrates is mortal
- RULE(C→R): All men are mortal

In inductive reasoning, the premises provide evidence supporting the conclusion but do not guarantee its truth. This is the type of reasoning used in machine learning.

### 1.2.3 Abductive Reasoning

Abductive reasoning (C.S. Peirce, 1839–1914) follows the pattern:

- RULE(C→R): All men are mortal
- RESULT(R1): Socrates is mortal
- CASE(C1): Socrates is a man

In abductive reasoning, we assume an implication to be valid in reverse, "moving laterally" rather than generalizing.

### 1.3 Machine Learning Approaches

### 1.3.1 When to Use Machine Learning

Machine learning is particularly useful when:

- Exact problem characterization is impossible
- Input/output contains noise and uncertainty
- Solution formulation has high complexity
- Solution is inefficient
- There is a lack of compiled knowledge about the problem

### 1.3.2 Importance of Learning

Learning is important when a system needs to:

- Adapt to its operating environment
- Improve performance on a specific task
- Discover regularities and new information from empirical data

### 1.4 Applications of Machine Learning

Machine learning has numerous applications including:

- Face recognition
- Named entity recognition
- Document classification
- Game playing and opponent profiling
- Bioinformatics
- Recommender systems
- Speech recognition
- Handwritten recognition
- Social network analysis

Notable achievements include:

- Deep Blue defeating world chess champion Garry Kasparov in 1997
- AlphaGo defeating champion Lee Sedol at Go in 2016
- Generative adversarial networks creating realistic images
- Large language models like ChatGPT generating human-like text

## 2 Mathematical Foundations

### 2.1 Probability Theory

### 2.1.1 Basic Definitions

A random experiment is one whose outcome is not predictable with certainty in advance. Probability can be interpreted either as a frequency or as a degree of belief.

### 2.1.2 Axioms of Probability

- 0 ≤P(E) ≤1. If E1 cannot possibly occur, then P(E1) = 0. If E2 is certain to occur, P(E2) = 1.
- If S is the sample space containing all possible outcomes, P(S) = 1.

i=1Ei) = �n

- If Ei, i = 1, . . . , n are mutually exclusive, we have P(∪n i=1 P(Ei).
- In particular, P(Ec) = 1 −P(E) holds if Ec denotes the complement of E.
- If the intersection of E and F is not empty, we have: P(E ∪F) = P(E) + P(F) −

![Formula, read automatically: P(E ∩F).](images/3e5de0716256.webp)

### 2.1.3 Conditional Probability

P(E\|F) (or posterior probability of E given F) is the probability of the occurrence of event E given that F occurred:

![Formula, read automatically: P(E\|F) = P(E ∩F)](images/debbd3f6c981.webp)

(1)

P(F)

Since P(F)P(E\|F) = P(E ∩F) = P(E)P(F\|E), we obtain the Bayes formula:

![Formula, read automatically: P(F\|E) = P(E\|F)P(F)](images/9ea7b79ebcf0.webp)

(2)

P(E)

Two events E, F are said to be independent when P(E\|F) = P(E). When events are independent, P(E ∩F) = P(E)P(F).

### 2.1.4 Mean and Variance

The mean (expected value) of a random variable X, E\[X\], is the average value of X in a large number of experiments:

![Formula, read automatically: E\[X\] = � xiP(xi) i](images/1d780723c48d.webp)

(3)

Properties:

- E\[aX + b\] = aE\[X\] + b
- E\[X + Y \] = E\[X\] + E\[Y \]
- E\[g(X)\] = �i g(xi)P(xi)

![Formula, read automatically: • E\[Xn\] = �i xn](images/383b0afeda73.webp)

i P(xi) (nth moment)

The variance measures how much X varies around the expected value:

V ar(X) = E\[(X −µ)2\] = E\[X2\] −µ2 (4)

The standard deviation is defined as σ(X) = �V ar(X).

### 2.1.5 Common Distributions

Discrete distributions:

- Bernoulli - Output 1 (success), 0 (failure) with P(X = 1) = p and P(X = 0) = 1 −p. E\[X\] = p, V ar(X) = p(1 −p).
- Binomial - Number of successes in N independent Bernoulli trials: P(X = i) =

![Formula, read automatically: �N� i pi(1 −p)N−i, i = 0, . . . N. E\[X\] = Np, V ar(X) = Np(1 −p).](images/69b8b0d65923.webp)

Continuous distributions:

- Uniform in interval \[a, b\]: p(x) = 1 b−a if a ≤x ≤b and p(x) = 0 otherwise.

2 , V ar(X) = (b−a)2

E\[X\] = a+b 12 .

- Normal (Gaussian) with mean µ and variance σ2, N(µ, σ2): p(x) = 1

![Formula, read automatically: √2πσexp(−(x−µ)2](images/3a45d43dfb3d.webp)

2σ2 ).

### 2.2 Linear Algebra

### 2.2.1 Vectors

An n-dimensional vector x ∈Rn is a collection of n scalar values arranged in a column:

![Formula, read automatically: • x1 • x2 • • •](images/ffc20ac893c8.webp)

- ... • (5)

![Formula, read automatically: • • xn](images/e221c70f01a1.webp)

Vector addition is performed element-wise, and scalar multiplication is distributed across all elements.

### 2.2.2 Dot Product

Given two n-dimensional vectors x, z, their dot product is a scalar:

![Formula, read automatically: x · z = � xizi i](images/e0d1916ce0c2.webp)

(6)

The square of the length of a vector x is:

![Formula, read automatically: \|x\|2 = � x2 i i](images/e51ff03b10ca.webp)

(7)

The dot product has a natural geometric interpretation:

![Formula, read automatically: x · z = \|x\|\|z\| cos(θ)](images/71fd87a822e3.webp)

(8) where θ is the angle between the vectors.

### 2.2.3 Binary Vectors and Sets

For binary vectors x ∈{0, 1}n, a vector can be interpreted as a set by considering a universe of n elements, and x represents the set containing elements corresponding to the ones in the vector.

The projection of a vector x along the direction of another vector z is:

![Formula, read automatically: xz = (x · z) z z · z z = αz \|z\| \|z\| = x · z](images/c4566f2d820d.webp)

### 2.2.4 Matrices

A matrix A ∈Rm×n is a collection of scalar values arranged in a rectangle of m rows and n columns:

![Formula, read automatically: • a11 a12 · · · a1n • a21 a22 · · · a2n • •](images/7efea38ade80.webp)

![Formula, read automatically: • • • •](images/251d0b37a5df.webp)

- ... ... ... ... • (10)

![Formula, read automatically: • am1 am2 · · · amn](images/372ce4ad12bc.webp)

Matrix addition is element-wise: \[A + B\]ij = \[A\]ij + \[B\]ij = aij + bij. Matrix multiplication for A ∈Rm×k and B ∈Rk×n is defined as:

![Formula, read automatically: \[AB\]ij = �\[A\]iq\[B\]qj = � aiqbqj k](images/2e99294f396f.webp)

k (11) q=1 q=1

### 2.2.5 Transpose

The transpose A⊤∈Rm×n of a matrix A ∈Rn×m is defined by:

![Formula, read automatically: \[A⊤\]ij = Aji](images/a196d84c40da.webp)

(12)

Properties:

- (A⊤)⊤= A

![Formula, read automatically: • (AB)⊤= B⊤A⊤](images/0fecc868dc93.webp)

A matrix A is symmetric if A = A⊤.

### 2.2.6 Inverse

The identity matrix I ∈Rn×n has ones on the diagonal and zeros elsewhere.

The inverse matrix of a square matrix A ∈Rn×n is a matrix A−1 such that AA−1 =

![Formula, read automatically: I = A−1A.](images/7dc0921f41d0.webp)

An inverse exists only if the determinant of A is not zero (i.e., A has full rank). For inverse matrices, (AB)−1 = B−1A−1.

For rectangular matrices, if AA⊤is invertible, then the matrix A† = A⊤(AA⊤)−1 (called the pseudo-inverse) satisfies AA† = I.

### 2.2.7 Solving Linear Systems

The linear system Ax = b has solution x = A−1b when A is invertible.

### 2.2.8 Positive Definite Matrices

A symmetric matrix A ∈Rn×n is positive semi-definite if x⊤Ax ≥0 for any vector x ∈Rn (eigenvalues ≥0).

A symmetric matrix A ∈Rn×n is positive definite if x⊤Ax \> 0 for any vector x ∈Rn (eigenvalues \> 0).

Positive definite matrices are always invertible.

### 2.3 Optimization

### 2.3.1 Optimization Problems

Optimization problems involve maximizing or minimizing a real function f : Rn →R with respect to some variables, potentially subject to constraints.

They can be divided into:

- Discrete Optimization: variables have discrete values
- Continuous Optimization: variables have continuous values

A general form is f(x) = g(x) + βh(x), where the parameter β controls the influence of h(x) versus g(x).

### 2.3.2 Linear and Quadratic Optimization

Linear Optimization Problem:

min

![Formula, read automatically: x f(x) = a · x](images/5b9f43e7d579.webp)

(13) subject to: Ax ≤b (14)

![Formula, read automatically: Bx = d](images/726d659acf72.webp)

(15)

Quadratic Optimization Problem:

![Formula, read automatically: x f(x) = x⊤Ax + bx](images/678966323cf1.webp)

min (16) subject to: Bx ≤c (17)

If matrix A is positive definite, the function f(x) is convex and the optimization problem has a unique minimum.

### 2.3.3 Optimization Techniques

**Basic Gradient Descent** Gradient descent is an iterative optimization algorithm for finding a local minimum of a differentiable function. The basic steps are:

1. Start at a point x0

2. Compute the gradient ∇f(xk)

3. Take a step in the negative gradient direction: xk+1 = xk −η∇f(xk) 4. Repeat until convergence

Where η \> 0 is the learning rate that determines the step size.

**Stochastic Gradient Descent (SGD)** Instead of computing the gradient on the entire dataset, SGD computes the gradient on a single randomly selected example:

![Formula, read automatically: wt+1 = wt −η∇Li(wt)](images/8841c98746ef.webp)

(18)

**Mini-batch SGD** A compromise between batch and stochastic approaches, using a small random subset of examples:

![Formula, read automatically: wt+1 = wt −η 1 � ∇Li(wt) \|B\| i∈B](images/28288d8004f3.webp)

(19) where B is a mini-batch of examples.

**SGD with Momentum** Adds a fraction of the previous update to the current one:

![Formula, read automatically: vt+1 = γvt + η∇L(wt)](images/21f8ccf83edf.webp)

(20)

![Formula, read automatically: wt+1 = wt −vt+1](images/bf9b08dcbe91.webp)

(21) where γ ∈\[0, 1\] is the momentum parameter. This helps accelerate convergence and reduces oscillation.

**Adam Optimizer** Adaptive Moment Estimation combines momentum with adaptive learning rates for each parameter:

![Formula, read automatically: mt = β1mt−1 + (1 −β1)∇L(wt)](images/94a3be019c1b.webp)

(22) vt = β2vt−1 + (1 −β2)(∇L(wt))2 (23)

![Formula, read automatically: ˆmt = 1 −βt mt](images/d0915fbbe442.webp)

(24) 1

![Formula, read automatically: ˆvt = 1 −βt vt](images/cdfbefcc6cbc.webp)

(25) 2

![Formula, read automatically: wt+1 = wt − √ˆvt + ϵ ˆmt η](images/668f577f74ac.webp)

(26) where β1 and β2 are decay rates for moment estimates, and ϵ is a small constant for numerical stability.

**Learning Rate Scheduling** Techniques to adjust the learning rate during training:

- Step decay: Reduce learning rate by a factor after a fixed number of epochs
- Exponential decay: ηt = η0 · e−kt
- 1/t decay: ηt = η0 1+kt
- Cosine annealing: ηt = ηmin + 1 2(ηmax −ηmin)(1 + cos(tπ

T ))

**Early Stopping** Stop training when performance on a validation set stops improving, to prevent overfitting. The best model found during training is retained.

## 3 Learning Theory

### 3.1 PAC Learning

### 3.1.1 The Bin Experiment Analogy

Consider a bin with red and green marbles where:

- P(red) = π
- P(green) = 1 −π

If we pick N marbles (our sample) from the bin and find that a fraction σ of them are red, what does σ tell us about π?

In a large sample, the value σ is likely close to π (within ϵ). Formally, by Hoeffding’s

Inequality:

![Formula, read automatically: P(\|σ −π\| \> ϵ) ≤2e−2ϵ2N](images/0b53e894eb2b.webp)

(27)

This means that σ = π is Probably Approximately Correct (PAC).

### 3.1.2 Connection to Learning

In supervised learning:

- The bin represents our input space X
- Given a hypothesis h, green marbles correspond to instances where the hypothesis is correct: h(x) = f(x)
- Red marbles correspond to instances where the hypothesis is wrong: h(x)̸ = f(x) For a specific hypothesis h, the in-sample error Ei(h) (equivalent to σ) approximates the out-of-sample error Eo(h) (equivalent to π):

![Formula, read automatically: P(\|Ei(h) −Eo(h)\| \> ϵ) ≤2e−2ϵ2N](images/75fb965c1ab9.webp)

### 3.1.3 Multiple Hypotheses

When choosing from multiple hypotheses, the problem becomes more complex. The unluckiest learner would always choose a hypothesis where the "bad event" occurs.

Using the Union Bound:

![Formula, read automatically: P\[\|Ei(g) −Eo(g)\| \> ϵ\] ≤P\[\|Ei(h1) −Eo(h1)\| \> ϵ or . . . or \|Ei(hM) −Eo(hM)\| \> ϵ\]](images/1e928a02c3d7.webp)

(29)

![Formula, read automatically: ≤ � P\[\|Ei(hm) −Eo(hm)\| \> ϵ\] ≤2Me−2ϵ2N M](images/a47074090a65.webp)

(30) m=1

### 3.2 VC Dimension

### 3.2.1 Growth Function

The number of hypotheses M can be very large or even infinite. We can replace M with mH(N), the growth function, defined as:

![Formula, read automatically: mH(N) = max \|H(x1, . . . , xN)\| ≤2N x1,...,xN](images/a39072c8333e.webp)

(31) where \|H(x1, . . . , xN)\| is the number of dichotomies possible on x1, . . . , xN using hypotheses from H.

### 3.2.2 Shattering

A set S ⊂X is shattered by hypothesis space H if for every possible binary labeling of instances in S, there exists a hypothesis h ∈H that perfectly classifies them.

### 3.2.3 VC-Dimension Definition

The VC-dimension of a hypothesis space H defined over an instance space X is the size of the largest finite subset of X shattered by H:

V C(H) = max \|S\| : S is shattered by H (32)

![Formula, read automatically: S⊆X](images/0668e265698a.webp)

### 3.2.4 Example: VC-Dimension of Hyperplanes

For hyperplanes in R2:

![Formula, read automatically: H1 = {f(⃗w,b)(⃗y)\|f(⃗w,b)(⃗y) = sign(⃗w ·⃗y + b),⃗w ∈R2, b ∈R}](images/9e09210e7f31.webp)

(33)

The VC-dimension is 3, as we can shatter 3 points but not 4 points.

More generally, for hyperplanes in Rn, V C(H) = n + 1.

### 3.3 Generalization and Structural Risk Minimization

### 3.3.1 VC Bound

For a binary classification learning problem with training set S = {(x1, y1), . . . , (xn, yn)}, hypothesis space H, and learning algorithm L that returns the hypothesis g = h∗ θ minimizing the empirical error on S, an upper bound of the ideal error is:

![Formula, read automatically: �V C(H) , 1 � n δ](images/99bd028a92ff.webp)

error(g) ≤errorS(g) + F (34) where δ is the confidence parameter and F is a function of the VC-dimension and sample size.

### 3.3.2 Analysis of the Bound

The bound has two terms:

- A = errorS(g): Depends on the hypothesis returned by the learning algorithm
- B = F(V C(H)/n, 1/δ): The VC-confidence, which depends on the VC-dimension, training size, and confidence parameter

As the VC-dimension grows, the empirical risk (A) decreases, but the VC confidence (B) increases.

### 3.3.3 Structural Risk Minimization

Structural Risk Minimization (SRM) aims to minimize the right-hand side of the confidence bound, achieving a tradeoff between empirical error and complexity.

Consider a sequence of hypothesis spaces Hi such that:

![Formula, read automatically: • H1 ⊆H2 ⊆· · · ⊆Hn](images/8c9ba24811c2.webp)

![Formula, read automatically: • V C(H1) ≤· · · ≤V C(Hn)](images/b9a1bd4a6216.webp)

SRM selects the hypothesis with the smallest bound on the true risk.

## 4 Supervised Learning

### 4.1 Fundamentals of Supervised Learning

### 4.1.1 Formalization and Terminology

In supervised learning:

- Input: x ∈X (e.g., email representation)
- Output: y ∈Y

```
– Binary classification: Y ≡{−1, +1}
– Multi-class classification: Y ≡{1, . . . , m}
```

- Regression: Y ≡R
- Oracle/Nature: Either a deterministic target function f : X →Y or probability distributions P(x), P(y\|x)
- Data: Independent and identically distributed (i.i.d.) data {(x1, y1), . . . , (xn, yn)}

```
• Hypothesis space: A predefined set of hypotheses/functions H ≡{h|h : X →Y }
```

### 4.1.2 Learning Process

- A training set of pairs (xi, yi) is available, generated according to unknown probability function P(x, y) = P(x)P(y\|x)
- A ’plausible’ hypothesis g : X →Y is selected from the hypothesis space H using training data
- The error on training data is called empirical error/risk
- The expected error on new data is called ideal error/risk

### 4.1.3 The Inductive Bias

For learning to be feasible, assumptions must be made about the complexity of the target function and the hypothesis space. The inductive bias consists of:

- The hypothesis space: how the space H is defined
- The learning algorithm: how the space H is explored

Example: K-Nearest Neighbor (KNN) has the inductive bias that nearby instances are expected to have the same label.

### 4.1.4 Polynomial Regression Example

Given training data S = {(x1, y1), . . . , (xn, yn)}, x ∈R, y ∈R, we want to find a polynomial of degree p:

![Formula, read automatically: hw(x) = w0 + w1x + w2x2 + · · · + wpxp](images/4743e3effac4.webp)

(35)

The empirical error is:

errorS(hw) = 1 n

![Formula, read automatically: n �(hw(xi) −yi)2](images/a85eca99228b.webp)

(36) i=1

Given a fixed p, we can find the weights w using ridge regression:

![Formula, read automatically: w = (X⊤X + αI)−1X⊤y](images/127dd1b5fc3c.webp)

(37) where α is a regularization parameter controlling the tradeoff between fitting the data and keeping the weights small.

### 4.2 Decision Trees

### 4.2.1 Introduction to Decision Trees

Decision trees (DTs) learn discrete decision functions/rules represented by a tree. They are particularly useful for:

- Instances represented as attribute-value pairs
- Fixed sets of attributes and values
- Few possible values for attributes
- Discrete values for attributes (with extensions to real-valued)
- Discrete output values
- Target concepts describable by disjunctions of boolean functions
- Data with noise and missing values

DTs are easily convertible to if-then rules, making them highly interpretable, which is valuable for applications in medicine, biology, and finance.

### 4.2.2 Structure of Decision Trees

In a decision tree:

- Inner nodes specify tests on attributes
- Branches correspond to possible attribute values
- Leaf nodes assign classifications

To classify an instance:

1. Start at the root

2. Select the attribute at the current node

3. Follow the branch corresponding to the attribute’s value

4. If a leaf is reached, return its label; otherwise, repeat from step 2

### 4.2.3 Decision Trees and Boolean Functions

A decision tree can be represented as a Boolean function:

- Each path from root to leaf represents a conjunction of constraints
- Different paths to the same classification represent disjunctions
- Together, they form Disjunctive Normal Form (DNF) formulas

### 4.2.4 ID3 Algorithm

The ID3 algorithm builds decision trees through a top-down, greedy search:

**Algorithm 1** ID3 Algorithm

ID3S: Sample, A: Attributes Create a root node T **if** examples in S are all of the same class c **then** **return** leaf node T with label c **end if** **if** A is empty **then** **return** leaf node T with the majority class in S **end if**

Select a ∈A, the optimal attribute in A

Partition S according to values of a: Sa=v1, . . . , Sa=vm

```
return tree T with sub-trees from recursively calling ID3(Sa=vj,A −a)
```

### 4.2.5 Attribute Selection in ID3

ID3 uses entropy to measure the "impurity" of a sample S:

![Formula, read automatically: m pc log(pc), where pc = \|Sc\|](images/c2e3b32cb7fd.webp)

E(S) = − � (38)

![Formula, read automatically: \|S\|](images/4f5a586f7b3d.webp)

c=1

For binary classification:

E(S) = −p−log(p−) −p+ log(p+) (39)

The optimal attribute maximizes the Information Gain:

![Formula, read automatically: G(S, a) = E(S) − � \|Sa=v\| E(Sa=v) v∈V (a) \|S\|](images/c5fef82bb505.webp)

Alternative criteria include:

- Gini Index: IG = 1 −�m c c=1 p2
- Misclassification: IE = 1 −maxc(pc)

### 4.2.6 Decision Trees for Real-Valued Attributes

For continuous attributes, a new Boolean pseudo-attribute is created:

�true if A \< c

![Formula, read automatically: Ac =](images/0846ab05893d.webp)

(41) false otherwise

The optimal threshold c is the one that maximizes information gain, typically at a boundary between classes.

### 4.2.7 Handling Missing Values

When attribute values are missing, possible approaches include:

- Using the most frequent value for the attribute
- Using the most frequent value considering only examples with the same class
- Creating fractional examples with weights based on the probability distribution of the attribute values

### 4.2.8 Pruning Techniques

To address overfitting, various pruning methods can be applied:

- Reduced Error Pruning: Replace subtrees with leaves when this improves performance on a validation set
- Rule-Post Pruning: Convert the tree to rules, prune the rules independently, and order them by performance

### 4.3 Neural Networks

### 4.3.1 Background and Motivation

Artificial Neural Networks (ANNs) are inspired by the human brain but focus on understanding the general computational principles rather than precisely replicating biological processes.

NNs are particularly useful when:

- Input data has high dimensionality with discrete and/or real values
- The form of the target function is unknown
- Long learning times are acceptable but quick evaluation is needed
- Interpretability is not a requirement

### 4.3.2 Single Neuron - Perceptron

A perceptron can be described as:

n h(x) = sign(w · x + b) = sign(� wixi) where w0 = b and x0 = 1.

**Algorithm 2** Perceptron Learning Algorithm

**Input:** Training set S = {(x, t)}, x ∈Rn+1, t ∈{−1, +1}, η \> 0 (learning rate) Initialize weights w randomly **repeat**

Select a training example (x, t) **if** o = sign(w · x)̸ = t **then**

![Formula, read automatically: w ←w + η(t −o)x](images/8511b174371e.webp)

**end if** **until** all instances are correctly classified

### 4.3.3 Perceptron Learning Algorithm

If the training set is linearly separable, the Perceptron algorithm converges in a finite number of steps.

### 4.3.4 Delta Rule

The Delta rule uses gradient descent to find the weights that minimize the mean squared error:

1 � (t(s) −o(x(s)))2

E\[w\] = (43) 2N

![Formula, read automatically: (x(s),t(s))∈S](images/642f25ea4ca8.webp)

For a linear activation function o(x) = w · x:

![Formula, read automatically: ∆wi = η(t −o)xi](images/27bcd83cbd1e.webp)

(44)

For a sigmoid activation function o(x) = σ(w · x) where σ(y) = 1 1+e−y :

![Formula, read automatically: ∆wi = η(t −o)σ(y)(1 −σ(y))xi](images/e4a96d9a0e66.webp)

(45)

### 4.3.5 Multilayer Neural Networks

Multilayer neural networks consist of:

- Input units representing input variables
- Hidden units encoding correlations among inputs
- Output units representing output variables
- Connections with adaptable weights

**Activation Functions** Common activation functions include:

- Sigmoid: σ(x) = 1 1+e−x , range (0, 1)
- Hyperbolic tangent: tanh(x) = ex−e−x ex+e−x , range (-1, 1)
- ReLU (Rectified Linear Unit): ReLU(x) = max(0, x)
- Leaky ReLU: LeakyReLU(x) = max(αx, x), typically α = 0.01 �x if x \> 0
- ELU (Exponential Linear Unit): ELU(x) = α(ex −1) if x ≤0
- Softmax (for output layer in classification): softmax(xi) = exi

![Formula, read automatically: �j exj](images/f675c7ac22be.webp)

**Loss Functions** Common loss functions include:

- Mean Squared Error (regression): MSE = 1 i=1(yi −ˆyi)2

![Formula, read automatically: n �n](images/8676135b6309.webp)

- Cross-Entropy (binary classification): CE = −1 i=1\[yi log(ˆyi)+(1−yi) log(1−ˆyi)\]

![Formula, read automatically: n �n](images/3a748fb1d513.webp)

- Categorical Cross-Entropy (multi-class): CCE = −1 i=1 j=1 yij log(ˆyij)

![Formula, read automatically: n �n �m](images/3bd9645cc134.webp)

**Regularization in Neural Networks** Techniques to prevent overfitting:

- Weight decay: L1 or L2 regularization on weights
- Dropout: Randomly set a fraction of inputs to zero during training

![Formula, read automatically: y = f(Wx) ⇒y = f(W(r ∗x))](images/3285ed64d7c2.webp)

(46) where r is a vector of Bernoulli random variables with probability p

- Batch Normalization: Normalize activations within a mini-batch

![Formula, read automatically: ˆxi = xi −µB �σ2 B + ϵ](images/be505de09b81.webp)

(47)

![Formula, read automatically: yi = γˆxi + β](images/070ac13865d5.webp)

(48) where µB and σB are the mean and variance of the mini-batch, and γ and β are learnable parameters

### 4.3.6 Backpropagation Algorithm

The backpropagation algorithm trains multilayer networks by minimizing the mean squared error:

![Formula, read automatically: 1 N c (t(s) −z(s)](images/a8588f5f2650.webp)

E(w) = � � 2cN s=1 k=1 k k )2 (49)

For output units, the error signal is:

![Formula, read automatically: δk = zk(1 −zk)(tk −zk)](images/b2fbef45e0de.webp)

(50)

For hidden units, the error signal is:

![Formula, read automatically: δj = yj(1 −yj) � wkjδk c](images/c25c7eea7f2d.webp)

(51) k=1

Weight updates are:

![Formula, read automatically: ∆wkj = ηδkyj](images/632bce21d9a1.webp)

(52)

![Formula, read automatically: ∆wji = ηδjxi](images/31e06ecbb4f3.webp)

(53)

### 4.3.7 Practical Considerations

- Batch vs. Stochastic Gradient Descent: Stochastic updates weights after each example; batch updates after all examples
- Local Minima: Adding momentum or using stochastic training can help escape local minima
- Overfitting: Can be addressed by monitoring validation error or using regularization
- Hidden Layer Representation: Hidden units learn an effective encoding of the input that simplifies classification

### 4.4 Linear and Generalized Linear Models

### 4.4.1 Linear Models Overview

Linear models have the form:

![Formula, read automatically: fw,b(x) = � wixi + b = w · x + b m](images/d8276243d0c2.webp)

(54) i=1

```
   For classification, we return the sign: h(x) = sign(fw(x))
For regression, we return the function value: h(x) = fw(x)
```

### 4.4.2 Logistic Regression

Logistic regression is a generalized linear model for binary classification that outputs a probability instead of a direct class prediction:

1

P(y = 1\|x) = σ(w · x + b) = (55) 1 + e−(w·x+b) where σ is the sigmoid function.

For multi-class classification, this extends to the softmax function:

![Formula, read automatically: ewj·x+bj �K k=1 ewk·x+bk](images/7565b254daf4.webp)

P(y = j\|x) = (56)

The loss function used for logistic regression is the cross-entropy loss:

n

L(w) = − �\[yi log(ˆyi) + (1 −yi) log(1 −ˆyi)\] (57) i=1

For multi-class classification with softmax:

![Formula, read automatically: L(w) = − � � yij log(ˆyij) n K](images/1073aaa0daea.webp)

(58) i=1 j=1 where yij is 1 if the i-th example belongs to class j, and 0 otherwise.

### 4.4.3 Regularization Techniques

To prevent overfitting, regularization terms are added to the loss function:

**L2 Regularization (Ridge)**:

m

L(w) = Loss(w) + λ � w2 j = Loss(w) + λ\|\|w\|\|2 (59) 2 j=1

**L1 Regularization (Lasso)**:

m

L(w) = Loss(w) + λ � \|wj\| = Loss(w) + λ\|\|w\|\|1 (60) j=1

**Elastic Net** combines both L1 and L2:

L(w) = Loss(w) + λ1\|\|w\|\|1 + λ2\|\|w\|\|2 (61)

L1 regularization tends to produce sparse solutions (feature selection), while L2 regularization shrinks all weights but rarely to exactly zero.

### 4.4.4 Margin of a Hyperplane

For a hyperplane w · x + b = 0, the distance of a point x from the hyperplane is:

r = g(x)

![Formula, read automatically: \|\|w\|\| = w · x + b \|\|w\|\|](images/79c982c10eb6.webp)

(62)

When properly scaled so that g(x) = 1 for the closest positive example and g(x) = −1 for the closest negative example, the margin is:

2 ρ = 2r = (63)

![Formula, read automatically: \|\|w\|\|](images/14ef72625703.webp)

### 4.4.5 Optimal Hyperplane - SVM

The Support Vector Machine (SVM) finds the hyperplane with the maximum margin, which can be formulated as a constrained quadratic optimization problem:

1

![Formula, read automatically: w,b 2\|\|w\|\|2](images/0a859effef71.webp)

min (64)

![Formula, read automatically: subject to: ∀i ∈{1, . . . , n} : yi(w · xi + b) ≥1](images/1f1f3c42e5ff.webp)

(65)

This problem has a dual formulation:

![Formula, read automatically: α n αi −1 n yiyjαiαj(xi · xj)](images/37b7c0d9223b.webp)

max � � (66) 2 i=1 i,j=1

![Formula, read automatically: subject to: ∀i ∈{1, . . . , n} : αi ≥0 and � yiαi = 0 n](images/e28ed8216635.webp)

(67) i=1

The solution is:

![Formula, read automatically: w = � yiαixi n](images/087ce9c9a846.webp)

(68) i=1 b = yk −w · xk for any xk such that αk \> 0 (69)

### 4.4.6 Non-Separable Case - Soft Margin SVM

For non-linearly separable data, slack variables ξi ≥0 are introduced:

n 1

![Formula, read automatically: w,b,ξ 2\|\|w\|\|2 + C � ξi](images/f1e03d65840b.webp)

min (70) i=1

![Formula, read automatically: subject to: ∀i ∈{1, . . . , n} : yi(w · xi + b) ≥1 −ξi](images/d0e9c9b0b3c1.webp)

(71)

The parameter C \> 0 controls the tradeoff between margin maximization and classification errors.

### 4.4.7 Kernel Methods

Kernel methods map the input into a higher-dimensional feature space where linear separation is possible:

![Formula, read automatically: ϕ : X →F](images/ad724bd048ff.webp)

(72)

Rather than computing ϕ(x) explicitly, we use the kernel trick with a kernel function

![Formula, read automatically: K(x, z) = ϕ(x) · ϕ(z).](images/1ad15be64d73.webp)

Common kernel functions:

- Linear kernel: K(x, z) = x · z
- Polynomial kernel: K(x, z) = (x · z + c)s, c \> 0
- Radial basis function (RBF) kernel: K(x, z) = exp(−γ\|\|x −z\|\|2), γ \> 0

### 4.4.8 SVM for Regression

SVM can be adapted for regression using the ϵ-insensitive loss function:

�0

![Formula, read automatically: if \|y −f(x)\| ≤ϵ](images/afbd83e03b9b.webp)

![Formula, read automatically: Lϵ(y, f(x)) =](images/5469b7b0ac06.webp)

(73) \|y −f(x)\| −ϵ otherwise

### 4.5 Preprocessing and Feature Selection

### 4.5.1 Types of Data and Encoding

- Categorical variables:
- Nominal (no order): e.g., country, brand, color
- Ordinal (ordered but distances not preserved): e.g., military ranks
- Quantitative variables:
- Interval (enumerable): e.g., ratings from 0 to 10
- Ratio (real): e.g., weight, height

### 4.5.2 Encoding Categorical Variables

One-hot encoding represents categorical variables as binary vectors, with one component for each possible value:

- For k possible values, create a k-dimensional binary vector
- Set the component corresponding to the value to 1, all others to 0

### 4.5.3 Preprocessing Continuous Variables

Common transformations for continuous variables:

- Centering: c(xij) = xij −ˆxj
- Standardization: s(xij) = c(xij) σj
- Scaling to a range: h(xij) = xij−xmin,j

![Formula, read automatically: xmax,j−xmin,j](images/541dc9d1c265.webp)

- Normalization: g(x) = x

![Formula, read automatically: \|\|x\|\|](images/5c5a2a42fcc9.webp)

### 4.5.4 Feature Selection and Extraction

Feature selection reduces dimensionality by removing irrelevant or redundant features, while feature extraction creates new features by combining original ones.

Feature selection methods:

- Filter methods: Use scoring functions like Mutual Information or Chi-squared test
- Wrapper methods: Evaluate the predictor on feature subsets
- Embedded methods: Selection occurs during model creation (e.g., regularization) Feature extraction methods:
- Principal Component Analysis (PCA): Creates linearly uncorrelated features
- Neural networks: Hidden layers can extract useful features

### 4.6 Model Selection and Evaluation

### 4.6.1 Underfitting and Overfitting

- Underfitting: Model is too simple to capture the underlying pattern (high bias)
- Overfitting: Model fits the training data too closely, capturing noise (high variance)

### 4.6.2 Bias-Variance Decomposition

For a target function y = f(x) + ϵ and an approximation ˆf(x; D):

E\[(y −ˆf(x; D))2\] = Bias\[ ˆf(x; D)\]2 + Var\[ ˆf(x; D)\] + σ2 (74) where:

Bias\[ ˆf(x; D)\] = ED\[ ˆf(x; D)\] −f(x) (75)

Var\[ ˆf(x; D)\] = E\[( ˆf(x; D) −E\[ ˆf(x; D)\])2\] (76)

### 4.6.3 Basic Model Selection Techniques

- Hold-out method: Reserve a subset of training data for validation
- K-fold Cross-Validation: Partition data into k sets, train on k−1 sets and validate on the remaining set, rotating k times
- Leave-One-Out Cross-Validation: Special case with k equal to the dataset size

### 4.6.4 Advanced Model Selection

**Nested Cross-Validation** When both hyperparameter tuning and model evaluation are needed:

1. Outer loop: Split data into training and test folds

2. Inner loop: For each training fold, perform k-fold CV to select hyperparameters 3. Evaluate final model on the outer test fold

This prevents information leakage from test to training.

**Stratified Cross-Validation** Ensures that each fold maintains the same class distribution as the full dataset, critical for imbalanced datasets.

**Time Series Cross-Validation** For time series data, maintains temporal ordering:

- Expanding window: Training set grows as time progresses
- Sliding window: Fixed-size training window moves forward in time

### 4.6.5 Hyperparameter Tuning

**Grid Search** Exhaustively search through a manually specified subset of hyperparameter space:

- Define grid of hyperparameter values
- Train model for each combination of hyperparameters
- Select combination with best validation performance

Computational complexity grows exponentially with the number of hyperparameters.

**Random Search** Sample hyperparameter values randomly from specified distributions:

- Define probability distribution for each hyperparameter
- Randomly sample from these distributions
- More efficient than grid search when some hyperparameters have minimal impact

**Bayesian Optimization** Sequential model-based optimization approach:

1. Build a probabilistic model (often Gaussian Process) of the objective function 2. Use an acquisition function to determine which hyperparameters to evaluate next 3. Update the probabilistic model with new results

4. Repeat until convergence or budget exhaustion

More efficient than random or grid search, especially for expensive evaluations.

### 4.6.6 Handling Class Imbalance

Techniques to address imbalanced datasets:

**Resampling Techniques**

- Under-sampling: Reduce majority class samples
- Over-sampling: Increase minority class samples
- SMOTE (Synthetic Minority Over-sampling Technique): Generate synthetic minority class samples

**Cost-sensitive Learning** Assign different misclassification costs to different classes:

- Weighted loss functions
- Class-weight adjustments in algorithms

**Ensemble Methods for Imbalanced Data**

- SMOTE + Boosting
- Balanced Random Forest
- Easy Ensemble: Train on balanced bootstrap samples from majority class with all minority samples

### 4.6.7 Evaluation Metrics for Classification

For binary classification:

- Accuracy: TP+TN

![Formula, read automatically: TP+TN+FP+FN](images/f45dd7e536b0.webp)

- Precision: TP

![Formula, read automatically: TP+FP](images/c9c04d47ea68.webp)

- Recall: TP

![Formula, read automatically: TP+FN](images/9f6db2aaa6b2.webp)

- F-measure: (1+β2)πρ β2π+ρ , where β controls the precision-recall tradeoff

### 4.6.8 Multiclass Classification

Approaches to multiclass classification:

- One-vs-Rest: Train one classifier per class, against all other classes
- One-vs-One: Train a classifier for each pair of classes

Evaluation metrics for multiclass:

- Confusion Matrix: Shows predicted vs. actual classes
- Precision and Recall per class
- Micro-averaging: Calculate from grand totals
- Macro-averaging: Average metrics across classes

### 4.7 Bayesian Learning

### 4.7.1 Bayes Theorem and Hypotheses

Bayes theorem relates the posterior probability of a hypothesis given the data to the likelihood and prior:

![Formula, read automatically: P(h\|D) = P(D\|h)P(h) = P(D\|h)P(h) P(D) �h′ P(D\|h′)P(h′)](images/f7fdb552326b.webp)

(77) where:

- P(h): Prior probability of hypothesis h
- P(D): Prior probability of training data
- P(h\|D): Posterior probability of h given D
- P(D\|h): Likelihood - probability of D given h

### 4.7.2 Maximum a Posteriori (MAP) and Maximum Likelihood (ML)

The maximum a posteriori hypothesis:

hMAP = arg max P(h\|D) = arg max P(D\|h)P(h) (78)

![Formula, read automatically: h∈H h∈H](images/4a5a90d1e89b.webp)

With uniform priors, this simplifies to the maximum likelihood hypothesis:

hML = arg max P(D\|h) (79)

![Formula, read automatically: h∈H](images/8d587911ed59.webp)

### 4.7.3 Bayesian Justification for Common Error Functions

For a regression problem with Gaussian noise, maximizing the likelihood is equivalent to minimizing the squared error:

m hML = arg min �(di −h(xi))2 (80)

![Formula, read automatically: h∈H](images/7aa4a230daa4.webp)

i=1

For binary classification with a probabilistic function, maximizing the likelihood is equivalent to minimizing the cross-entropy:

m hML = arg max � di ln(h(xi)) + (1 −di) ln(1 −h(xi))

![Formula, read automatically: h∈H](images/29cb844c77c0.webp)

### 4.7.4 Bayes Optimal Classification

The optimal Bayesian prediction averages over all hypotheses weighted by their posterior probabilities:

![Formula, read automatically: P(vj\|D) = � P(vj\|hi)P(hi\|D) hi∈H](images/5b80270e9354.webp)

(82)

The Bayes optimal classification maximizes this probability:

![Formula, read automatically: arg max � P(vj\|hi)P(hi\|D) vj∈V hi∈H](images/8c4831da2038.webp)

(83)

### 4.7.5 Naive Bayes Classifier

The Naive Bayes classifier applies Bayes’ theorem with the "naive" assumption that features are conditionally independent given the class:

![Formula, read automatically: P(a1, a2, . . . , an\|vj) = � P(ai\|vj) i](images/86164f9b82c8.webp)

(84)

Classification is performed by:

vNB = arg max P(vj) � P(ai\|vj) (85)

![Formula, read automatically: vj∈V i](images/5959438c3b60.webp)

### 4.7.6 Generative Models

**Gaussian Mixture Models (GMM)** A GMM models the probability density of the data as a weighted sum of Gaussian distributions:

![Formula, read automatically: p(x) = � πkN(x\|µk, Σk) K](images/4a0f5b434536.webp)

(86) k=1 where πk are the mixture weights, µk are the means, and Σk are the covariance matrices of the K Gaussian components.

**Expectation Maximization (EM) Algorithm** The EM algorithm is used to estimate the parameters of latent variable models, such as GMM:

1. Initialize parameters θ = {πk, µk, Σk}

2. **E-step**: Compute the responsibilities (posterior probabilities)

![Formula, read automatically: γik = P(zi = k\|xi, θ) = �K πkN(xi\|µk, Σk) j=1 πjN(xi\|µj, Σj)](images/7762ef6feecd.webp)

(87) 3. **M-step**: Update parameters to maximize the expected log-likelihood

![Formula, read automatically: Nk = � γik N](images/a0219265e698.webp)

(88) i=1

![Formula, read automatically: πnew k = Nk N](images/8a172ea425f8.webp)

(89)

![Formula, read automatically: µnew � k = 1 N γikxi Nk i=1](images/93e68a2419ae.webp)

(90)

![Formula, read automatically: Σnew � k = 1 N γik(xi −µnew k Nk i=1 k )(xi −µnew)T](images/8b0691ba736d.webp)

4. Iterate until convergence

**Hidden Markov Models (HMM)** HMMs model sequential data with hidden states:

![Formula, read automatically: • States S = {s1, . . . , sN}](images/1066714d1c2c.webp)

![Formula, read automatically: • Observations O = {o1, . . . , oT }](images/d9086308dd9d.webp)

```
• Initial state probabilities π = {πi}
• State transition probabilities A = {aij}
• Emission probabilities B = {bi(ot)}
```

Key algorithms:

- Forward-Backward algorithm: Computes the probability of an observation sequence
- Viterbi algorithm: Finds the most likely state sequence
- Baum-Welch algorithm: EM algorithm for HMMs to estimate parameters

**Variational Autoencoders (VAE)** VAEs are generative models that learn a probabilistic mapping between data and a latent space:

- Encoder: Maps input x to parameters of a distribution qϕ(z\|x) in latent space
- Decoder: Maps samples z from the latent space to reconstructed data pθ(x\|z)
- Training objective: Evidence Lower Bound (ELBO)

![Formula, read automatically: L(θ, ϕ; x) = Eqϕ(z\|x)\[log pθ(x\|z)\] −DKL(qϕ(z\|x)\|\|p(z))](images/a949022372c4.webp)

(92) where the first term is the reconstruction term and the second is a regularization term.

**Generative Adversarial Networks (GAN)** GANs learn to generate data through a two-player game:

- Generator G tries to produce data indistinguishable from real data
- Discriminator D tries to distinguish between real and generated data
- Training objective: Min-max game min max

G D V (D, G) = Ex∼pdata(x)\[log D(x)\] + Ez∼pz(z)\[log(1 −D(G(z)))\] (93)

Key variants:

- DCGAN: Uses convolutional architectures
- Conditional GAN: Generates data conditioned on class labels
- Wasserstein GAN: Uses Wasserstein distance instead of JS divergence
- StyleGAN: Separates high-level attributes and stochastic variations

**Differences between VAE and GAN**

- VAEs are trained by maximizing a lower bound on data likelihood
- GANs are trained through adversarial training without explicit density estimation
- VAEs tend to produce blurrier samples but offer a more stable training process
- GANs can produce sharper, more realistic samples but suffer from mode collapse and training instability

### 4.8 Ensemble Methods

### 4.8.1 Motivation for Ensemble Methods

Ensemble methods combine multiple models to improve performance. Dietterich’s "three reasons" for their effectiveness:

- Statistical: Reduces the risk of choosing a wrong classifier
- Computational: Helps escape local optima
- Representational: Expands the space of representable functions

### 4.8.2 Types of Ensembles

- Parallel ensembles: Base learners are independent
- Voting: Select the prediction with the most votes
- Bagging: Build models from different samples of the training set
- Sequential ensembles: Base learners depend on previous ones
- Boosting: Focus on examples that previous models misclassified

### 4.8.3 Bagging (Bootstrap Aggregating)

Bagging creates diversity through bootstrapping:

1. Create k bootstrap samples (sampling with replacement)

2. Train a distinct classifier on each sample

3. Classify by majority vote (classification) or average (regression)

Bagging works best with unstable base learners and reduces variance at the expense of slightly increased bias.

### 4.8.4 Random Forests

Random forests extend bagging for decision trees:

1. Use k bootstrap replicates to train k different decision trees

2. At each node, pick a random subset of features

3. Aggregate predictions across all trees

### 4.8.5 Boosting and AdaBoost

AdaBoost (Adaptive Boosting) sequentially builds classifiers with increased focus on difficult examples:

1. Initialize a uniform distribution over training examples

2. For t = 1 to T:

- Train a weak classifier ht on the weighted training set
- Calculate the weighted error ϵt
- Set the classifier weight αt = 1 ϵt ) 2 ln(1−ϵt
- Update example weights, increasing weights for misclassified examples 3. Final classifier: H(x) = sign(�T

![Formula, read automatically: t=1 αtht(x))](images/ff4e6d77052a.webp)

AdaBoost minimizes an exponential loss function: E = �n

![Formula, read automatically: i=1 e−yiH(xi).](images/60ccc036bb14.webp)

### 4.8.6 Stacking

Stacking combines an arbitrary set of base models using a meta-model:

1. Train multiple base models on the training set

2. Generate predictions from each base model

3. Train a meta-model on these predictions

Common meta-models include averaging, majority voting, linear regression, and logistic regression.

## 5 Unsupervised Learning

### 5.1 Clustering

### 5.1.1 The Clustering Problem

Clustering groups similar objects together without class labels. Formally, given:

- A set of instances X = {x1, . . . , xn}
- A measure of similarity
- A desired number of clusters K

The goal is to find an assignment function γ : X →{1, . . . , K} that optimizes some criterion.

### 5.1.2 Evaluation of Clustering

Clustering quality can be assessed through:

- Internal criteria: Based on the chosen similarity measure
- Example: V (X, γ) = �K

![Formula, read automatically: k=1 �i:γ(xi)=k \|\|xi −ck\|\|2](images/9506c2c75a1b.webp)

- External criteria: Comparison to a ground truth
- Purity: Ratio of dominant class elements to cluster size
- Rand Index: Proportion of correctly grouped pairs
- Adjusted Rand Index: Corrects for chance agreement

### 5.1.3 K-Means Clustering

K-Means optimizes the squared distance between examples and cluster centroids:

**Algorithm 3** K-Means Algorithm

Generate K initial centroids (e.g., random examples) **repeat**

Assign each example to the closest centroid

Recalculate centroids as means of assigned examples **until** centroids stabilize

### 5.1.4 Hierarchical Clustering

Hierarchical clustering builds a tree-based taxonomy (dendrogram):

- Agglomerative (bottom-up): Start with singleton clusters and merge the closest pairs
- Divisive (top-down): Start with one cluster and recursively split

Inter-cluster distance measures:

- Single-link: Distance between closest points
- Complete-link: Distance between furthest points
- Centroid: Distance between centroids
- Average-link: Average distance between all pairs

### 5.1.5 Advanced Clustering Methods

**DBSCAN (Density-Based Spatial Clustering of Applications with Noise)** A density-based clustering algorithm that groups points that are closely packed together:

- Core points: Points with at least minPts neighbors within distance ϵ
- Directly density-reachable: A point q is directly reachable from p if p is a core point and q is within distance ϵ from p
- Density-reachable: A point q is reachable from p if there is a path of directly reachable points from p to q
- Density-connected: Points p and q are connected if there exists a point o such that both p and q are density-reachable from o
- Clusters: Maximal sets of density-connected points
- Noise: Points not belonging to any cluster

Algorithm:

1. For each unvisited point p:

- Mark p as visited
- Find all points density-reachable from p
- If p is a core point, form a new cluster
- If p is not a core point, mark as noise

Advantages:

- No need to specify number of clusters
- Can find arbitrarily shaped clusters
- Can identify noise points

**Spectral Clustering** Leverages the spectrum (eigenvalues) of the similarity matrix of the data:

1. Construct a similarity graph G from the data (e.g., k-nearest neighbors or ϵneighborhood)

2. Compute the Laplacian matrix L = D −W where W is the adjacency matrix and D is the degree matrix

3. Compute the first k eigenvectors of L (or normalized variants of L) 4. Form a matrix U ∈Rn×k containing these eigenvectors as columns

5. Apply k-means or another clustering algorithm on the rows of U

Advantages:

- Can detect complex cluster shapes
- Often outperforms traditional clustering when clusters have complicated structures
- Mathematically well-founded

**Mean Shift** An iterative, non-parametric clustering technique that seeks modes in a density function:

1. For each point xi:

![Formula, read automatically: � K(xj−xi)xj � K(xj−xi) −xi xj](images/caf6f1b25a27.webp)

- Compute the mean shift vector m(xi) = xj
- Update xi ←xi + m(xi)
- Repeat until convergence

2. Group points that converge to the same mode

Where K is a kernel function (e.g., Gaussian kernel).

### 5.2 Representation Learning

### 5.2.1 Introduction to Representation Learning

Representation learning aims to transform data into representations that make subsequent tasks easier. Good representations have properties like smoothness, multiple explanatory factors, hierarchical organization, and sparsity.

### 5.2.2 Principal Component Analysis (PCA)

PCA finds a linear transformation that projects data onto orthogonal axes of maximum variance:

1. Center the data by subtracting the mean

2. Compute the covariance matrix SX = 1

![Formula, read automatically: nXX⊤](images/45fa67ec960e.webp)

3. Find the eigenvectors and eigenvalues of SX

4. Project data onto the eigenvectors with largest eigenvalues

PCA minimizes the squared reconstruction error while maximizing variance along the principal components.

### 5.2.3 Autoencoders

Autoencoders are neural networks trained to reconstruct their input:

- Encoder: Maps input to a code (typically smaller dimension)
- Decoder: Reconstructs input from the code
- Bottleneck layer: Forces the network to learn a compact representation The loss function is typically the reconstruction error:

![Formula, read automatically: L(x, ˜x) = \|\|x −˜x\|\|2](images/46e13931961d.webp)

(94) 2

Variants include:

- Sparse autoencoders: Add regularization to encourage sparse representations
- Denoising autoencoders: Train to reconstruct clean inputs from corrupted ones
- Variational autoencoders: Learn a probabilistic latent space

### 5.2.4 Deep Learning Architectures

**Convolutional Neural Networks (CNN) in Detail** CNNs are specialized neural networks designed for grid-like data (e.g., images) that use convolution operations instead of general matrix multiplication. The key components are:

- **Convolution layers:** Apply learnable filters to input data
- Input: I ∈RW×H×C (Width, Height, Channels)
- Filters: F ∈RK×K×C×N (K × K kernel size, C input channels, N filters) **–** Output: O ∈RW ′×H′×N where W ′ = W−K+2P

S + 1 and H′ = H−K+2P S + 1 **–** P is padding, S is stride

- **Padding:** Adding zeros around the input
- Valid padding (no padding): Output size smaller than input
- Same padding: Output size equals input size (typically P = K−1 2 for odd kernel sizes)
- **Stride:** Step size when applying the filter
- Stride = 1: Check every position
- Stride \> 1: Skip positions, reducing spatial dimensions
- **Pooling layers:** Reduce spatial dimensions and create invariance
- Max pooling: Take maximum value in each window
- Average pooling: Take average value in each window
- Global pooling: Reduce entire feature map to a single value
- **Fully connected layers:** Combine features for classification

CNNs progressively learn more abstract features:

- Early layers: Edges and simple patterns
- Middle layers: Textures and parts
- Deep layers: Objects and concepts

**Recurrent Neural Networks (RNN)** RNNs are designed to work with sequential data by maintaining a hidden state:

![Formula, read automatically: ht = f(Whxxt + Whhht−1 + bh)](images/1ede868223c6.webp)

(95)

![Formula, read automatically: yt = g(Wyhht + by)](images/4abeaa440ae0.webp)

(96) where ht is the hidden state at time t, xt is the input, yt is the output, and W and b are weights and biases.

Standard RNNs suffer from vanishing and exploding gradient problems during training.

**Long Short-Term Memory (LSTM)** LSTM networks address the vanishing gradient problem through gating mechanisms:

ft = σ(Wf · \[ht−1, xt\] + bf) (forget gate) (97) it = σ(Wi · \[ht−1, xt\] + bi) (input gate) (98) ˜Ct = tanh(WC · \[ht−1, xt\] + bC) (candidate cell state) (99)

Ct = ft ∗Ct−1 + it ∗˜Ct (cell state update) (100) ot = σ(Wo · \[ht−1, xt\] + bo) (output gate) (101) ht = ot ∗tanh(Ct) (hidden state) (102)

**Gated Recurrent Unit (GRU)** GRU is a simplified version of LSTM with fewer parameters:

zt = σ(Wz · \[ht−1, xt\] + bz) (update gate) (103) rt = σ(Wr · \[ht−1, xt\] + br) (reset gate) (104) ˜ht = tanh(Wh · \[rt ∗ht−1, xt\] + bh) (candidate hidden state) (105) ht = (1 −zt) ∗ht−1 + zt ∗˜ht (hidden state update) (106)

**Transformers** Transformers rely entirely on attention mechanisms instead of recurrence:

- **Self-Attention:** Allow each position to attend to all positions in the sequence

![Formula, read automatically: � QKT �](images/9892469b7023.webp)

Attention(Q, K, V ) = softmax √dk V (107) where Q (queries), K (keys), and V (values) are projections of the input.

- **Multi-Head Attention:** Apply attention multiple times in parallel
- **Position Encoding:** Add positional information since there’s no inherent order
- **Feed-Forward Networks:** Apply point-wise fully connected layers
- **Layer Normalization and Residual Connections:** Stabilize training Transformer architecture consists of an encoder and a decoder stack, each with multiple identical layers.

### 5.2.5 Word Embeddings - Word2Vec

Word2Vec learns vector representations of words by predicting:

- CBOW (Continuous Bag of Words): Context words predict target word
- Skip-gram: Target word predicts context words

Word embeddings capture semantic and syntactic relationships, allowing operations like "King - Man + Woman ≈Queen".

### 5.2.6 Knowledge Graph Embeddings

Knowledge graph embeddings represent entities and relations as vectors:

- TransE: Represents a relation as a translation in the embedding space
- The goal is that h + r ≈t for valid triples (h, r, t)

These embeddings enable link prediction and knowledge base completion.

## 6 Recommender Systems

### 6.1 Introduction to Recommender Systems

### 6.1.1 Definition and Purpose

Recommender Systems (RSs) are software tools that provide suggestions for items that are likely of interest to users. They help address the "paradox of choice" where too many options can overwhelm users.

### 6.1.2 Taxonomy of Recommender Systems

- Non-personalized: Same recommendations for all users
- Most popular items
- Highest rated items
- Personalized
- Content-based: Recommend similar items to those the user liked **–** Collaborative filtering: Use patterns in user-item interactions
- Context-aware: Consider contextual information (time, location, etc.) **–** Hybrid: Combine multiple approaches

### 6.1.3 Types of Feedback

- Explicit feedback: Direct ratings or reviews (reliable but hard to collect)
- Implicit feedback: Behavioral signals like clicks or purchases (easier to collect but noisy)

### 6.1.4 The Rating Matrix

The core of many recommender systems is the rating matrix:

- Users are arranged in rows, items in columns
- Entry rui is the rating of user u for item i
- Typically very sparse (\< 0.01% density)
- User activity and item popularity follow long-tail distributions

### 6.1.5 Recommendation Tasks

- Rating prediction: Estimate missing values in the rating matrix
- Top-N recommendation: Suggest N items the user will like most

### 6.1.6 Evaluation of Recommender Systems

Evaluation methods:

- Offline: Use historical data split into training and test sets **–** Rating prediction: MAE, RMSE
- Top-N: Precision, Recall, AUC, DCG, MRR
- Beyond accuracy: Diversity, Novelty
- Online: Involve actual users
- Direct feedback through questionnaires
- A/B testing comparing systems

### 6.2 Collaborative Filtering

### 6.2.1 Approaches to Collaborative Filtering

Collaborative Filtering can be categorized as:

- Similarity-wise
- Item-based: Recommendations based on item similarity **–** User-based: Recommendations based on user similarity
- Algorithm-wise
- Memory-based: Use rating data directly to compute similarities **–** Model-based: Develop models to predict ratings

### 6.2.2 Notation

- U is the set of users, with \|U\| = n
- I is the set of items, with \|I\| = m
- R is the set of ratings/interactions
- R ∈Rn×m is the rating matrix
- Iu is the set of items rated by user u
- Ui is the set of users who rated item i
- Iuv is the set of items rated by both users u and v
- Uij is the set of users who rated both items i and j

### 6.2.3 Computing Similarity

For implicit feedback, cosine similarity is commonly used:

- User-based: suv = cos(ru, rv) = rur⊤

![Formula, read automatically: v √ \|\|ru\|\|·\|\|rv\|\| = \|Iu∩Iv\| \|Iu\|·\|Iv\|](images/803dad5258e8.webp)

- Item-based: sij = cos(ri, rj) = i rj

![Formula, read automatically: r⊤ √ \|\|ri\|\|·\|\|rj\|\| = \|Ui∩Uj\| \|Ui\|·\|Uj\|](images/939cd925fdd2.webp)

For explicit feedback, Pearson correlation is often used:

![Formula, read automatically: �i∈Iuv (rui−µu)(rvi−µv) ��i∈Iuv (rui−µu)2·�i∈Iuv (rvi−µv)2](images/d5dc885f31bd.webp)

- User-based: suv =

![Formula, read automatically: � (rui−µi)(ruj−µj) �� (rui−µi)2·� (ruj−µj)2 u∈Uij u∈Uij](images/ece5b360b65e.webp)

- Item-based: sij = u∈Uij

Adjusted cosine similarity centers ratings on their user mean rather than item mean.

### 6.2.4 K-Nearest Neighbors

K-NN in collaborative filtering:

![Formula, read automatically: i (u) ≡{v ∈Ui \| \|{v′ ∈Ui \| suv′ \> suv}\| \< k}](images/0bfe1a719cef.webp)

- User-based: Nk
- Item-based: Nk

![Formula, read automatically: u(i) ≡{j ∈Iu \| \|{j′ ∈Iu \| sij′ \> sij}\| \< k}](images/8b62033b0082.webp)

Recommendations are computed as weighted averages:

- Explicit feedback:

![Formula, read automatically: �v∈Nk �v∈Nk i (u) suv](images/2780ecb2fe62.webp)

- User-based: ˆrui = i (u) suv·rvi

![Formula, read automatically: �j∈Nku(i) sij·ruj](images/6e91686bce43.webp)

- Item-based: ˆrui = �j∈Nku(i) sij
- Implicit feedback:
- User-based: ˆrui = 1 i (u) suv

![Formula, read automatically: k �v∈Nk](images/1590f9cd07e8.webp)

- Item-based: ˆrui = 1 u(i) sij

![Formula, read automatically: k �j∈Nk](images/db3d132ab691.webp)

### 6.2.5 Matrix Factorization

Matrix factorization decomposes the rating matrix into lower-dimensional factors:

- Each item i is associated with a vector qi ∈Rk
- Each user u is associated with a vector pu ∈Rk
- The dot product puq⊤ i captures their interaction

The objective function is:

![Formula, read automatically: L(P, Q) = min � �rui −puq⊤�2 P,Q (u,i)∈Tr i + λ(\|\|pu\|\|2 + \|\|qi\|\|2)](images/10ec7e0838ce.webp)

(108)

This can be optimized using:

- Stochastic Gradient Descent (SGD)

![Formula, read automatically: pu ←pu + 2η(ϵuiqi −λpu) qi ←qi + 2η(ϵuipu −λqi)](images/13aea8d26d99.webp)

- Alternating Least Squares (ALS)

![Formula, read automatically: pu = ruQ(Q⊤Q + λI)−1 qi = r⊤ i P(P ⊤P + λI)−1](images/59983f0fd68a.webp)

(112)

## 7 Reinforcement Learning

### 7.1 Introduction to Reinforcement Learning

Reinforcement Learning (RL) is a paradigm where an agent learns to make decisions by taking actions in an environment to maximize cumulative reward. Unlike supervised learning, there are no labeled training examples; instead, the agent learns from feedback received through interaction with the environment.

### 7.1.1 Components of RL

- Agent: The decision-maker or learner
- Environment: Everything the agent interacts with
- State (s): Complete description of the environment
- Action (a): Choices available to the agent
- Reward (r): Scalar feedback signal indicating how well the agent is doing
- Policy (π): Strategy the agent follows to determine actions
- Value function (V or Q): Prediction of future rewards
- Model: Agent’s representation of the environment

### 7.1.2 Markov Decision Processes (MDPs)

MDPs provide a formal framework for RL problems with the Markov property (future states depend only on the current state and action, not on past history):

- State space S
- Action space A
- Transition probability function P(s′\|s, a)
- Reward function R(s, a, s′)
- Discount factor γ ∈\[0, 1\]

The goal is to find a policy π that maximizes the expected cumulative discounted reward:

![Formula, read automatically: Gt = � γkRt+k+1 ∞](images/49af30b66b29.webp)

(113) k=0

### 7.2 Value Functions and Bellman Equations

### 7.2.1 Value Functions

- State-value function: Expected return starting from state s and following policy π

![Formula, read automatically: V π(s) = Eπ \[Gt\|St = s\]](images/c953eccd483f.webp)

(114)

- Action-value function: Expected return starting from state s, taking action a, and then following policy π

![Formula, read automatically: Qπ(s, a) = Eπ \[Gt\|St = s, At = a\]](images/3f3dd224dd62.webp)

### 7.2.2 Bellman Equations

Recursive relationships for value functions:

![Formula, read automatically: V π(s) = � π(a\|s) � P(s′\|s, a)\[R(s, a, s′) + γV π(s′)\] a∈A s′∈S](images/bbedb9699d62.webp)

(116)

![Formula, read automatically: Qπ(s, a) = � P(s′\|s, a)\[R(s, a, s′) + γ � π(a′\|s′)Qπ(s′, a′)\] (117) s′∈S a′∈A](images/bc8348c5dc54.webp)

Bellman optimality equations (for the optimal policy π∗):

![Formula, read automatically: V ∗(s) = max � P(s′\|s, a)\[R(s, a, s′) + γV ∗(s′)\] a s′∈S](images/cf38f9508711.webp)

(118)

![Formula, read automatically: Q∗(s, a) = � P(s′\|s, a)\[R(s, a, s′) + γ max Q∗(s′, a′)\] s′∈S a′](images/f79a71993fa8.webp)

(119)

### 7.3 Dynamic Programming Methods

### 7.3.1 Policy Evaluation

Compute V π for a given policy π:

1. Initialize V (s) arbitrarily for all s ∈S

2. Repeat until convergence:

![Formula, read automatically: V (s) ← � π(a\|s) � P(s′\|s, a)\[R(s, a, s′) + γV (s′)\] a∈A s′∈S](images/1591fccdf51a.webp)

(120)

### 7.3.2 Policy Improvement

Improve the policy using the value function:

![Formula, read automatically: π′(s) = arg max � P(s′\|s, a)\[R(s, a, s′) + γV π(s′)\] a s′∈S](images/9d108b494f82.webp)

(121)

### 7.3.3 Policy Iteration

Alternating policy evaluation and policy improvement:

1. Initialize π arbitrarily

2. Repeat until convergence:

- Policy Evaluation: Compute V π
- Policy Improvement: Compute π′ and update π ←π′

### 7.3.4 Value Iteration

Combine policy evaluation and improvement into a single step:

1. Initialize V (s) arbitrarily for all s ∈S

2. Repeat until convergence:

![Formula, read automatically: V (s) ←max � P(s′\|s, a)\[R(s, a, s′) + γV (s′)\] a s′∈S](images/d831fcc87aab.webp)

(122)

### 7.4 Model-Free Methods

### 7.4.1 Monte Carlo Methods

Learn directly from episodes of experience without knowing the MDP:

- First-visit MC: Average returns from first visit to each state in episodes
- Every-visit MC: Average returns from all visits to each state in episodes MC Control:

1. Initialize Q(s, a) arbitrarily

2. Repeat for each episode:

- Generate an episode following π
- For each state-action pair (s, a) in the episode:

![Formula, read automatically: Q(s, a) ←Q(s, a) + α\[Gt −Q(s, a)\]](images/c53546d8a7f8.webp)

(123)

- Improve policy: π(s) ←arg maxa Q(s, a)

### 7.4.2 Temporal Difference Learning

Learn from incomplete episodes by bootstrapping:

- TD(0) for prediction:

![Formula, read automatically: V (st) ←V (st) + α\[rt+1 + γV (st+1) −V (st)\]](images/f2a5240d14c4.webp)

(124)

- SARSA (on-policy TD control):

![Formula, read automatically: Q(st, at) ←Q(st, at) + α\[rt+1 + γQ(st+1, at+1) −Q(st, at)\] (125)](images/81b5c0a9754e.webp)

- Q-learning (off-policy TD control):

![Formula, read automatically: Q(st, at) ←Q(st, at) + α\[rt+1 + γ max Q(st+1, a) −Q(st, at)\] (126) a](images/37fb4a5109f8.webp)

### 7.5 Function Approximation in RL

### 7.5.1 Linear Function Approximation

Represent value functions as linear combinations of features:

ˆV (s, **w**) = **w**T **x**(s) (127)

![Formula, read automatically: ˆQ(s, a, w) = wT x(s, a)](images/7e12dfcc63f8.webp)

(128) where **x**(s) or **x**(s, a) are feature vectors and **w** are weights.

### 7.5.2 Deep Reinforcement Learning

Use neural networks to approximate value functions or policies:

- Deep Q-Networks (DQN):
- Use neural network to approximate Q(s, a)
- Experience replay to break correlations in the training data
- Target network to stabilize learning
- Policy Gradient Methods:
- Directly optimize the policy without value functions
- REINFORCE algorithm updates policy parameters θ to maximize expected return:

![Formula, read automatically: ∇θJ(θ) = Eπθ \[∇θ log πθ(a\|s)Gt\]](images/b9b33b6e390e.webp)

(129)

- Actor-Critic Methods:
- Combine policy gradient (actor) with value function approximation (critic) **–** Actor updates policy parameters θ based on the advantage function:

![Formula, read automatically: ∇θJ(θ) = Eπθ \[∇θ log πθ(a\|s)A(s, a)\]](images/da413195b2ea.webp)

(130) **–** Critic updates value function parameters w to minimize TD error

## 8 Ethics and Interpretability in Machine Learning

### 8.1 Model Interpretability

### 8.1.1 Importance of Interpretability

Interpretable ML is critical for:

- Trust: Users need to understand why models make certain decisions
- Debugging: Identifying and fixing errors in models
- Regulatory compliance: Many domains require explainable decisions
- Scientific discovery: Extracting insights from complex relationships

### 8.1.2 Interpretable Models

Some models are inherently more interpretable:

- Linear/logistic regression: Coefficients indicate feature importance
- Decision trees: Decision paths represent logical rules
- Rule-based systems: Explicit if-then rules
- Generalized additive models (GAMs): Show contribution of each feature independently

### 8.1.3 Post-hoc Explanation Methods

Techniques to explain black-box models after training:

- Feature importance:
- Permutation importance: Randomly shuffle features and measure impact on performance
- Partial dependence plots: Show relationship between features and predictions
- Local explanations:
- LIME (Local Interpretable Model-agnostic Explanations): Approximates complex models locally with simpler models
- SHAP (SHapley Additive exPlanations): Uses game theory to assign importance values to features
- Global explanations:
- Global surrogate models: Train interpretable models to mimic black-box models
- Rule extraction: Derive rules from model behavior

### 8.2 Fairness and Bias

### 8.2.1 Sources of Bias

Biases can enter ML systems through various channels:

- Data collection bias: Unrepresentative sampling
- Prejudice bias: Historical discrimination reflected in data
- Measurement bias: Different accuracy across groups
- Algorithmic bias: Model design choices amplify bias

### 8.2.2 Fairness Metrics

Quantitative measures of fairness:

- Group fairness:
- Demographic parity: P( ˆY = 1\|A = a) = P( ˆY = 1\|A = b)
- Equalized odds: P( ˆY = 1\|Y = y, A = a) = P( ˆY = 1\|Y = y, A = b) **–** Equal opportunity: P( ˆY = 1\|Y = 1, A = a) = P( ˆY = 1\|Y = 1, A = b)
- Individual fairness: Similar individuals should receive similar predictions

### 8.2.3 Bias Mitigation Strategies

Approaches to reduce bias in ML systems:

- Pre-processing: Modify training data to remove bias
- In-processing: Incorporate fairness constraints during model training
- Post-processing: Adjust model outputs to ensure fairness

### 8.3 Privacy and Security

### 8.3.1 Privacy Concerns

ML systems can compromise privacy through:

- Membership inference attacks: Determining if data was used in training
- Model inversion attacks: Reconstructing training data
- Attribute inference: Inferring sensitive attributes

### 8.3.2 Privacy-Preserving ML

Techniques to protect privacy:

- Differential privacy: Add noise to ensure individual data cannot be identified
- Federated learning: Train across devices without sharing raw data
- Secure multi-party computation: Compute on encrypted data
- Homomorphic encryption: Perform computations on encrypted data

## 9 Conclusion

Machine Learning has evolved into a rich field with diverse algorithms and approaches. From supervised learning methods like decision trees, neural networks, and SVMs to unsupervised techniques like clustering and representation learning, the field offers powerful tools for pattern recognition, prediction, and recommendation.

The theoretical foundations of learning, including PAC learning and VC theory, provide a rigorous understanding of generalization and model complexity. Practical issues like preprocessing, feature selection, and model evaluation are crucial for successful application.

Advanced topics such as deep learning architectures, reinforcement learning, and generative models have expanded the capabilities of machine learning systems. Meanwhile, concerns about interpretability, fairness, and privacy have led to new research directions aimed at making machine learning more trustworthy and responsible.

As machine learning continues to advance, the integration of these diverse approaches and considerations is pushing the boundaries of what’s possible, enabling systems that can learn from data in increasingly sophisticated and responsible ways.
