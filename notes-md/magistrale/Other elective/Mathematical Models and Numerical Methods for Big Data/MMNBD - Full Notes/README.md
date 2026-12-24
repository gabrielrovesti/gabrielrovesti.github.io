---
title: "MMNBD - Full Notes"
lang: en
pages: 74
---

# MMNBD - Full Notes

## Comprehensive Course Notes

*Academic Year 2024/2025*

## Table of Contents

1. Introduction to Data Analysis Methods

Motivation and Basic Concepts

Mathematical Foundations

Overview of Applications

2. Data Analysis with the SVD

Singular Value Decomposition (SVD)

Optimal Low-Rank Matrix Approximation

Principal Component Analysis (PCA)

Latent Semantic Analysis

Movie Recommendation with Latent Factor Models

SVD and Least-Squares Problems

3. Multiway Data Analysis

Higher-Order SVD of Tensors

Canonical Polyadic Decomposition

4. Spectral Graph Theory

How to Calculate Eigenvalues/Eigenvectors and the SVD Numerically Graphs and the Graph Laplacian

Graph Fourier Transform

Dimensionality Reduction with Laplacian Eigenmaps

5. Ranking with Eigenvectors

Vector Iteration

Perron-Frobenius Theorem

PageRank

6. Numerical Methods for Large Scale Linear Systems

Krylov Methods for Eigenvalue Problems

Krylov Methods for Large Systems of Equations

Krylov Methods for Matrix Functions

7. Clustering Algorithms

K-center Clustering

The K-means Algorithm

Spectral Clustering

8. Mathematical Background

Linear Algebra Review

Numerical Analysis Basics

## Introduction to Data Analysis Methods

### Motivation and Basic Concepts

This course explores advanced mathematical and computational methods for analyzing large-scale data. We focus on matrix and tensor decompositions, graph-based methods, dimension reduction techniques, and numerical algorithms for large-scale problems that form the foundation of modern data science applications.

The key challenges in big data analysis include:

Efficient handling of high-dimensional data

Extracting meaningful patterns from massive datasets

Developing scalable algorithms for large-scale problems

Dimensionality reduction while preserving essential information

Finding appropriate mathematical representations for complex data

Big data typically has characteristics often referred to as the "4 Vs":

**Volume**: Extremely large amounts of data

**Velocity**: Data that is generated or must be processed quickly

**Variety**: Heterogeneous data from multiple sources

**Veracity**: Uncertainty or inconsistency in data

### Mathematical Foundations

Throughout this course, we rely on concepts from linear algebra, numerical analysis, graph theory, and optimization. Essential mathematical tools include:

**Vector spaces and linear transformations**: The foundational concept for representing data and transformations

**Matrix decompositions (particularly SVD)**: For uncovering latent structure in data matrices

**Graph theory and spectral methods**: For analyzing relational data and networks **Numerical algorithms for large-scale eigenproblems**: Essential for processing big data efficiently

**Tensor representations and decompositions**: For analyzing multi-way data **Optimization techniques**: For fitting models to data

### Overview of Applications

The methods covered in this course are applied in various domains:

**Recommender systems and collaborative filtering**: Suggesting products, movies, or content to users based on their preferences and behavior

**Web search and page ranking**: Determining the importance of web pages in search results

**Image and signal processing**: Denoising, compression, and feature extraction **Network analysis and community detection**: Finding structures in social, biological, or information networks

**Dimensionality reduction and data visualization**: Converting high-dimensional data to lower dimensions for analysis and visualization

**Clustering and classification**: Grouping similar data points or assigning data to predefined categories

## Data Analysis with the SVD

### Singular Value Decomposition (SVD)

The Singular Value Decomposition (SVD) is a fundamental matrix factorization technique that provides insights into the structure of a matrix and forms the basis for many data analysis methods.

#### Definition and Properties

**Definition (Singular Value Decomposition):** For any matrix A ∈Rm×n with m ≥n, there exists a decomposition

A = UΣV T where:

U ∈Rm×m is an orthogonal matrix whose columns are the left singular vectors of A Σ ∈Rm×n is a diagonal matrix containing the singular values σ1 ≥σ2 ≥⋯≥σn ≥0 V ∈Rn×n is an orthogonal matrix whose columns are the right singular vectors of A

For computational efficiency, we often use the "thin" or "economy" SVD:

A = UnΣnV T where Un ∈Rm×n contains only the first n columns of U and Σn ∈Rn×n is a square diagonal matrix.

The SVD provides important relationships:

Avi = σiui

ATui = σivi

**Theorem:** The columns of U form an orthonormal basis for the column space of A, while the columns of V form an orthonormal basis for the row space of A.

**Proposition:** The SVD provides direct connections to the fundamental subspaces of A:

Left singular vectors u1, … , ur form a basis for the range of A: R(A)

Right singular vectors v1, … , vr form a basis for the range of AT: R(AT)

Right singular vectors vr+1, … , vn form a basis for the null space of A: N (A) Left singular vectors ur+1, … , um form a basis for the null space of AT: N (AT) where r = rank(A) is the number of non-zero singular values.

**Theorem (Matrix Norms via SVD):** For matrix A with SVD A = UΣV T:

\|A\|2 = σ1

- n \|A\|F = ∑ σ2 ⎷ i i=1

**Computational Considerations:**

Computing the full SVD requires O(mn2) operations when m ≥n, which can be prohibitive for large matrices. Randomized algorithms and iterative methods can be used to compute approximate SVDs more efficiently.

**Example:** Consider the matrix A = \[ 4 0 3 −5 \]. We can compute its SVD as follows:

First, we compute ATA = \[ 25 −15 −15 25 \]. The eigenvalues are λ1 = 40 and λ2 = 10, so the singular values are σ1 = √40 = 2√10 and σ2 = √10.

The right singular vectors are the eigenvectors of ATA, which are v1 = 1 √2 \[1, −1\]T and v2 = 1 √2 \[1, 1\]T.

The left singular vectors are computed from ui = 1 σi Avi, giving u1 = 1 √10 \[2√2, √2\]T and u2 = 1 √10 \[0, −√10\]T.

Therefore, the SVD of A is:

A = UΣV T = \[ \] \[ \] \[ \] 2√2 0 √2 −1 √10 √10 2√10 0 0 √10 1 1 √2 √2 √2 √2 − 1 1

### Optimal Low-Rank Matrix Approximation

## reduction, denoising, and data compression. •

One of the most important applications of the SVD is finding optimal low-rank approximations to matrices.

**Theorem (Eckart-Young-Mirsky):** Let A ∈Rm×n have rank r \> k ≥1. The rank-k matrix Ak that minimizes \|A −Ak\|F is given by k

Ak = ∑ σiuivT i = UkΣkV T k i=1 where Uk = \[u1, … , uk\], Vk = \[v1, … , vk\], and Σk = diag(σ1, … , σk).

The approximation error is

- r \|A −Ak\|F = ∑ σ2 ⎷ i i=k+1

This optimality also holds for the spectral norm:

\|A −Ak\|2 = σk+1

**Proof Sketch:** For any rank-k matrix B, the dimension of its null space N (B) is at least n −k. Therefore, there exists a unit vector w ∈N (B) ∩spanv1, … , vk+1. For such a vector:

\|A −B\|2 ≥\|(A −B)w\|2 = \|Aw\|2 ≥σk+1

For Ak, we have \|A −Ak\|2 = σk+1, showing that Ak achieves the minimum possible error.

**Remark:** The truncated SVD provides the optimal rank-k approximation in terms of both the Frobenius norm and the 2-norm. This is a powerful result with applications in dimensionality **Implementation (Python):**

import numpy as np from scipy.linalg import svd def low\_rank\_approximation(A, k):

\# Compute the SVD

U, s, Vt = svd(A, full\_matrices=False) \# Truncate to rank k

U\_k = U\[:, :k\] s\_k = s\[:k\]

Vt\_k = Vt\[:k, :\] \# Reconstruct the rank-k approximation

A\_k = U\_k @ np.diag(s\_k) @ Vt\_k \# Compute the error

![Image on page 6, not described yet](images/7045501a4852.webp)

**Example:** Consider the matrix A = \[ 1 1 1 1 1 2 3 4 1 3 6 10 \]. Its singular values are approximately σ1 ≈14.07, σ2 ≈1.30, and σ3 ≈0.10. If we create a rank-2 approximation, the error in the Frobenius norm will be \|A −A2\|F = σ3 ≈0.10, which is quite small compared to the largest singular value. This indicates that the data in A is well-approximated by a rank- 2 structure.

### Principal Component Analysis (PCA)

Principal Component Analysis is a statistical method for dimensionality reduction that uses the SVD as its computational foundation.

#### Mathematical Formulation

Consider a data matrix X ∈Rm×n where rows represent m observations and columns represent n features. We typically center the data by subtracting the mean of each column to obtain the centered data matrix A.

**Definition (PCA):** The principal components of the centered data matrix A are the eigenvectors of the covariance matrix C = 1 m−1 ATA.

The SVD provides a direct way to compute the principal components:

**Theorem:** If A = UΣV T is the SVD of the centered data matrix, then:

The columns of V are the principal components (eigenvectors of C)

The eigenvalues of C are λi = σ2i m−1

The projections of the data onto the principal components are given by AV = UΣ (these are called the principal component scores)

**Example (PCA in Action):** In a dataset of face images, each row of A might represent a single image (flattened to a vector), and each column represents a pixel position. PCA can extract "eigenfaces" (principal components) that capture the main directions of variation in the image set. The first eigenface might capture variations in lighting, the second might capture facial expressions, etc.

#### Variance Explained and Component Selection

A key aspect of PCA is selecting the number of components to retain. This is typically done by examining the proportion of variance explained:

Proportion of variance explained by first k components = i=1 λi = i=1 σ2 ∑k ∑k i ∑n i=1 λi ∑n i i=1 σ2

Common approaches for selecting k include:

Setting a threshold for cumulative explained variance (e.g., 90%)

Examining the scree plot for an "elbow" point (where the explained variance drops off sharply)

Using cross-validation to determine optimal k for a specific task

**Computational Complexity:** For a data matrix of size m × n:

Computing the covariance matrix: O(mn2)

Computing the eigendecomposition of the covariance matrix: O(n3)

Computing the SVD directly on the data matrix: O(mn2) when m ≥n

For high-dimensional data where n ≫m (e.g., gene expression data), it's more efficient to compute the SVD of A rather than the eigendecomposition of ATA.

**Implementation (Python):**

import numpy as np from sklearn.decomposition import PCA import matplotlib.pyplot as plt \# Create a simple dataset np.random.seed(42) n\_samples = 100 n\_features = 2

X = np.dot(np.random.randn(n\_samples, 1), np.random.randn(1, n\_features)) X += np.random.randn(n\_samples, n\_features) \* 0.3 \# Apply PCA pca = PCA()

X\_pca = pca.fit\_transform(X) \# Plot the data and principal components plt.figure(figsize=(8, 6)) plt.scatter(X\[:, 0\], X\[:, 1\], alpha=0.5) for i, (component, variance) in enumerate(zip(pca.components\_, pca.explained\_variance\_)):

plt.arrow(pca.mean\_\[0\], pca.mean\_\[1\], component\[0\] \* variance, component\[1\] \* variance, head\_width=0.1, head\_length=0.1, color=f'C{i+2}') plt.axis('equal') plt.title(f'PCA: Explained variance ratio =

```
{pca.explained_variance_ratio_}')
```

plt.xlabel('Feature 1') plt.ylabel('Feature 2') plt.grid(True)

#### PCA vs SVD

While PCA and SVD are mathematically related, they have different interpretations:

PCA is a statistical technique that finds directions of maximum variance in the data SVD is a matrix factorization method that decomposes a matrix into orthogonal factors

In practice, when computing PCA:

1. Center the data matrix X to get A

2. Either:

Compute the eigendecomposition of 1 m−1 ATA

Compute the SVD of A and use the right singular vectors as principal components

### Latent Semantic Analysis

Latent Semantic Analysis (LSA) is an application of SVD to natural language processing for discovering hidden relationships between terms and documents.

#### Term-Document Matrix

In LSA, we construct a term-document matrix A ∈Rm×n where:

Each row represents a term in the vocabulary

Each column represents a document

Entry Aij represents the frequency of term i in document j, often weighted by term frequency-inverse document frequency (TF-IDF):

Aij = TFij × IDFi where:

TFij = Count of term i in document j

Total terms in document j

Total number of documents

IDFi = log

Number of documents containing term i

#### LSA via SVD

LSA applies the truncated SVD to the term-document matrix:

A ≈Ak = UkΣkV T k where k ≪min(m, n).

The resulting decomposition reveals:

Uk: term vectors in the latent semantic space

Vk: document vectors in the latent semantic space

Σk: importance of each latent semantic dimension

**Example:** After performing LSA, document similarity can be measured by the cosine distance between document vectors in the latent space:

similarity(di, dj) = (VkΣk)i ⋅(VkΣk)j \|(VkΣk)i\|\|(VkΣk)j\|

This allows for semantic search, where documents can be retrieved based on conceptual content rather than exact keyword matching.

**Concrete Example:** Consider a small corpus with three documents:

1. "The cat sat on the mat."

2. "The dog ran across the yard."

3. "The cat chased the dog across the yard."

The term-document matrix (after stemming and removing stop words) might look like:

![Image on page 9, not described yet](images/429b231fd50d.webp)

After applying the SVD and reducing to 2 dimensions, terms and documents are mapped to the same latent semantic space, revealing that "cat" and "dog" are semantically related (both are pets), and that Doc1 and Doc2 are more similar than either is to Doc3.

**Implementation Considerations:**

For large vocabularies and document collections, the term-document matrix is extremely sparse

Specialized algorithms for sparse SVD computation should be used

Dimensionality reduction typically retains 100-300 dimensions, depending on corpus size

### Movie Recommendation with Latent Factor Models

Recommender systems use latent factor models to predict user preferences for items based on observed ratings.

#### Matrix Completion Problem

Given a partially observed rating matrix R ∈Rm×n where Rij represents the rating of user i for item j (when known), the goal is to predict the missing entries.

#### Latent Factor Model

We approximate the rating matrix as a product of lower-dimensional matrices:

R ≈PQT where:

P ∈Rm×k represents user factors

Q ∈Rn×k represents item factors k ≪min(m, n) is the number of latent factors

Intuitively, each user and each item is represented by a k-dimensional vector of latent factors. The predicted rating is the inner product of these vectors.

#### Computing the Latent Factors

When R is fully observed, we can use the truncated SVD:

R ≈UkΣkV T k )(Σ1/2 k ) = PQT k = (UkΣ1/2 k V T

When R is partially observed, we use methods like Funk SVD, which minimizes:

P,Q ∑ (Rij −pT i qj)2 + λ(\|P\|2 F)

F + \|Q\|2 min (i,j)∈Ω where Ω is the set of observed entries and λ is a regularization parameter.

This is typically solved using stochastic gradient descent (SGD):

![Image on page 10, not described yet](images/f1759f3187d8.webp)

where α is the learning rate.

**Advanced Models:**

**Biased Matrix Factorization**: Adds user and item biases

Rij ≈μ + bi + bj + pT i qj

**Temporal Dynamics**: Incorporates time-varying factors

**Factorization Machines**: Generalizes matrix factorization to include additional features

**Implementation (Python):**

import numpy as np def funk\_svd(R, k=10, alpha=0.01, lambda\_reg=0.1, iterations=50):

Implement Funk SVD (Regularized Matrix Factorization)

Parameters:

R: Rating matrix with missing values as NaN k: Number of latent factors alpha: Learning rate lambda\_reg: Regularization parameter iterations: Number of SGD iterations

Returns:

P, Q: Factor matrices """ m, n = R.shape

P = np.random.normal(0, 0.1, (m, k))

Q = np.random.normal(0, 0.1, (n, k)) \# Indices of observed ratings observed = np.where(~np.isnan(R)) for \_ in range(iterations):

\# Shuffle the observed ratings indices = np.arange(len(observed\[0\])) np.random.shuffle(indices) \# SGD update for idx in indices:

i, j = observed\[0\]\[idx\], observed\[1\]\[idx\] error = R\[i, j\] - np.dot(P\[i\], Q\[j\]) \# Update latent factors

P\[i\] += alpha \* (error \* Q\[j\] - lambda\_reg \* P\[i\])

Q\[j\] += alpha \* (error \* P\[i\] - lambda\_reg \* Q\[j\]) return P, Q

**Evaluation Metrics:**

**RMSE (Root Mean Squared Error)**: √ 1 \|test set\| ∑(i,j)∈test set(Rij −^Rij)2

**MAE (Mean Absolute Error)**: 1 \|test set\| ∑(i,j)∈test set \|Rij −^Rij\|

**Precision@k**: Proportion of recommended items in the top-k that are relevant **Recall@k**: Proportion of relevant items found in the top-k recommendations

**Practical Considerations:**

Cold start problem: How to handle new users or items with no ratings

Scalability: For large systems with millions of users and items

Interpretability: Understanding why certain recommendations are made

### SVD and Least-Squares Problems

The SVD provides a robust method for solving least-squares problems, particularly when the system is ill-conditioned.

#### Least-Squares via SVD

For the overdetermined system Ax ≈b where A ∈Rm×n with m \> n, the least-squares solution minimizes \|Ax −b\|2.

Using the SVD A = UΣV T, the solution is:

x = V Σ†U Tb where Σ† is the pseudoinverse of Σ, obtained by taking the reciprocal of each non-zero singular value and leaving zeros unchanged.

**Theorem (Moore-Penrose Pseudoinverse):** The Moore-Penrose pseudoinverse of A is:

A† = V Σ†U T

For a full-rank matrix with m \> n, this simplifies to:

A† = (ATA)−1AT

**Derivation:** Starting with Ax ≈b, we want to minimize \|Ax −b\|2. Using the SVD:

\|Ax −b\|2 = \|UΣV Tx −b\|2 = \|ΣV Tx −U Tb\|2

Let z = V Tx and c = U Tb. Then we want to minimize \|Σz −c\|2. This has the component-wise solution:

```
zi = {
```

ci/σi if σi \> 0 arbitrary if σi = 0

Setting zi = 0 when σi = 0 gives the minimum-norm solution:

z = Σ†c

Therefore, x = V z = V Σ†U Tb = A†b.

**Numerical Example:** Consider the overdetermined system:

\[ 1 1 2 0 0 3 2 1 3 \]x = \[ \]

Using the SVD to compute the pseudoinverse:

1. Find the SVD: A = UΣV T

2. Compute Σ†

3. Calculate x = V Σ†U Tb

The solution is approximately x = \[0.3, 1.0\]T, which minimizes \|Ax −b\|2.

#### Regularized Least-Squares

When A is ill-conditioned (i.e., some singular values are very small but nonzero), the solution can be highly sensitive to perturbations in b. Regularization can improve stability.

**Tikhonov Regularization:** Instead of minimizing \|Ax −b\|2 2, we minimize \|Ax −b\|2 2 for 2 + λ\|x\|2 some λ \> 0.

The solution is:

xλ = (ATA + λI)−1ATb

Using the SVD, this becomes:

r σi xλ = ∑ i + λ (uT i b)vi i=1 σ2

**Filter Factors:** The regularization can be seen as applying filter factors to the SVD components:

xλ = ∑ fi i b vi r uT i=1 σi where fi = σ2i σ2i +λ are filter factors that reduce the contribution of small singular values.

**L-Curve Method for Choosing** λ**:** The L-curve plots the norm of the solution \|xλ\|2 against the residual norm \|Axλ −b\|2 for different values of λ. The optimal λ is often found at the "corner" of this curve.

**Implementation (Python):**

import numpy as np from scipy.linalg import svd def tikhonov\_regularization(A, b, lambda\_reg):

\# Compute the SVD

U, s, Vt = svd(A, full\_matrices=False) \# Compute filter factors filter\_factors = s\*\*2 / (s\*\*2 + lambda\_reg) \# Compute regularized solution

UTb = U.T @ b x\_lambda = Vt.T @ (filter\_factors \* (UTb / s)) \# Compute residual norm and solution norm residual\_norm = np.linalg.norm(A @ x\_lambda - b) solution\_norm = np.linalg.norm(x\_lambda) return x\_lambda, residual\_norm, solution\_norm

### Multiway Data Analysis

#### Higher-Order SVD of Tensors

Tensors are multi-dimensional arrays that generalize the concept of matrices. For complex data with multiple modes, tensor decompositions offer more flexibility than matrix methods.

##### Tensor Basics

**Definition (Tensor):** A k-way or k-mode tensor A ∈Rm1×m2×⋯×mk is a multidimensional array with elements Ai1,i2,…,ik for indices ij ∈1, … , mj and j ∈1, … , k.

**Definition (Tensor Operations):** For a 3-way tensor A ∈Rm1×m2×m3:

**Fibers**: One-dimensional slices, e.g., A:,i2,i3, Ai1,:,i3, Ai1,i2,:

**Slices**: Two-dimensional slices, e.g., Ai1,:,:, A:,i2,:, A:,:,i3

**Mode-**n **product**: B = A ×n U means Bi1,…,j,…,ik = ∑in Ai1,…,in,…,ikUj,in

**Mode-**n **unfolding**: Reshapes the tensor into a matrix by arranging the mode-n fibers as columns

**Inner Product and Norm:** The inner product of two tensors A, B ∈Rm1×m2×⋯×mk is:

m1 m2 mk ⟨A, B⟩= ∑ ∑ ⋯ ∑ Ai1,i2,…,ikBi1,i2,…,ik i1=1 i2=1 ik=1

The Frobenius norm is:

- \|A\|F = √⟨A, A⟩= m1 ∑ ∑ i1,i2,…,ik ∑ m2 ⋯ mk A2 ⎷ i1=1 i2=1 ik=1

**Rank-One Tensor:** A tensor A is rank-one if it can be written as an outer product of vectors:

A = a(1) ∘a(2) ∘⋯∘a(k) where ∘ denotes the outer product and a(n) ∈Rmn.

##### Higher-Order SVD (HOSVD)

**Theorem (HOSVD):** A 3-way tensor A ∈Rm1×m2×m3 can be decomposed as:

A = S ×1 U (1) ×2 U (2) ×3 U (3) where:

U (1) ∈Rm1×m1, U (2) ∈Rm2×m2, and U (3) ∈Rm3×m3 are orthogonal matrices S ∈Rm1×m2×m3 is the core tensor

The HOSVD is computed by:

1. For each mode n, unfold the tensor to obtain matrix A(n)

2. Compute the SVD of each unfolding: A(n) = U (n)Σ(n)(V (n))T

3. Compute the core tensor: S = A ×1 (U (1))T ×2 (U (2))T ×3 (U (3))T

**Algorithm (HOSVD Computation):**

Input: Tensor A ∈ ℝ^(m₁×m₂×m₃)

Output: Factors U^(1), U^(2), U^(3) and core tensor S

For n = 1 to 3:

A\_(n) = unfold A along mode n

Compute SVD: A\_(n) = U^(n)Σ^(n)(V^(n))^T

End For

S = A ×₁ (U^(1))^T ×₂ (U^(2))^T ×₃ (U^(3))^T

**Computational Complexity:**

Computing the unfoldings: O(m₁m₂m₃)

Computing the SVDs: O(m₁²m₂m₃ + m₂²m₁m₃ + m₃²m₁m₂)

Computing the core tensor: O(m₁²m₂m₃ + m₁m₂²m₃ + m₁m₂m₃²)

##### Low-Rank Tensor Approximation

Similar to matrices, we can truncate the HOSVD to obtain a low-rank approximation:

A ≈Sr ×1 U (1) r r r ×2 U (2) ×3 U (3) where r = (r1, r2, r3) specifies the multilinear rank, and U (n) r contains the first rn columns of

U (n).

**Theorem:** The rank-(r1, r2, r3) approximation from truncated HOSVD satisfies:

\|A −Ar\|F ≤√3\|A −Aopt\|F where Aopt is the optimal rank-r approximation.

**Proof Sketch:** The error can be bounded by considering one mode at a time and applying the Eckart-Young theorem to each unfolding.

**Implementation (Python):**

import numpy as np from scipy.linalg import svd def hosvd(tensor, ranks=None):

Compute the Higher-Order SVD of a 3-way tensor

Parameters: tensor: 3D numpy array ranks: tuple (r1, r2, r3) for truncation, defaults to full rank Returns:

U\_list: List of factor matrices \[U1, U2, U3\]

S: Core tensor """ dims = tensor.shape if ranks is None:

ranks = dims \# Compute factor matrices via SVD of unfoldings

U\_list = \[\] for mode in range(3):

\# Unfold tensor along current mode unfolded = unfold\_tensor(tensor, mode) \# Compute SVD

U, \_, \_ = svd(unfolded, full\_matrices=False) \# Truncate if necessary

U\_truncated = U\[:, :ranks\[mode\]\]

U\_list.append(U\_truncated) \# Compute core tensor

S = tensor.copy() for mode in range(3):

S = mode\_n\_product(S, U\_list\[mode\].T, mode) return U\_list, S def unfold\_tensor(tensor, mode):

\# Implementation of tensor unfolding \# ...

def mode\_n\_product(tensor, matrix, mode):

\# Implementation of mode-n product \# ...

##### Applications

**Example (Hyperspectral Imaging):** In hyperspectral imaging, data can be represented as a 3D tensor where dimensions correspond to spatial coordinates (x, y) and wavelength. The HOSVD can decompose this data into spatial patterns and spectral signatures, enabling efficient compression and feature extraction.

**Example (Social Network Analysis):** For temporal social networks, a 3D tensor can represent interactions where dimensions correspond to sender, receiver, and time. The HOSVD can identify temporal patterns and community structures.

**Example (EEG Analysis):** Electroencephalogram (EEG) data can be represented as a 3D tensor (channels × time × trials). The HOSVD can extract spatial, temporal, and trialdependent patterns.

#### Canonical Polyadic Decomposition

The Canonical Polyadic (CP) decomposition, also known as CANDECOMP/PARAFAC, expresses a tensor as a sum of rank-one tensors.

**Definition (CP Decomposition):** The rank-R CP decomposition of a 3-way tensor A ∈Rm1×m2×m3 is:

R

A ≈ ∑ a(1) r r r ∘a(2) ∘a(3) r=1 where ∘ denotes the outer product, and a(n) r ∈Rmn are the factor vectors.

In matrix form, the factor matrices are:

A(n) = \[a(n) 2 , … , a(n) 1 , a(n) R \] ∈Rmn×R

**Tensor Rank:** The tensor rank is the minimum number R such that the CP decomposition holds exactly. Unlike matrices, determining the rank of a tensor is NP-hard.

##### Computing the CP Decomposition

The CP decomposition is typically computed using an alternating least squares (ALS) algorithm:

**Algorithm (CP-ALS):**

Input: Tensor A, target rank R

Output: Factor matrices A^(1), A^(2), A^(3)

Initialize A^(1), A^(2), A^(3) randomly

Repeat until convergence:

For n = 1 to 3:

V = (A^(n-1) ⊙ A^(n-2))^T(A^(n-1) ⊙ A^(n-2))

A\_(n) = unfolding of A along mode n

A^(n) = A\_(n)((A^(n-1) ⊙ A^(n-2))V^†)

Normalize columns of A^(n) if desired

End For

End Repeat where ⊙ denotes the Khatri-Rao product (columnwise Kronecker product).

**Implementation (Python):**

import numpy as np def cp\_als(tensor, rank, max\_iter=100, tol=1e-6):

CP decomposition using alternating least squares

Parameters: tensor: 3D numpy array rank: Target rank of the decomposition max\_iter: Maximum number of iterations tol: Convergence tolerance

Returns: factors: List of factor matrices \[A1, A2, A3\] """ dims = tensor.shape \# Initialize factor matrices factors = \[np.random.random((dim, rank)) for dim in dims\] \# Normalize columns for r in range(rank):

for n in range(3):

norm = np.linalg.norm(factors\[n\]\[:, r\]) factors\[n\]\[:, r\] /= norm prev\_error = float('inf') for iteration in range(max\_iter):

for mode in range(3):

\# Compute Khatri-Rao product of all matrices except current mode kr\_product = khatri\_rao\_product(\[factors\[n\] for n in range(3) if n != mode\]) \# Unfold tensor along current mode unfolded = unfold\_tensor(tensor, mode) \# Update factor matrix factors\[mode\] = unfolded @ kr\_product @ np.linalg.pinv(kr\_product.T @ kr\_product) \# Normalize columns for r in range(rank):

norm = np.linalg.norm(factors\[mode\]\[:, r\]) if norm \> 0:

factors\[mode\]\[:, r\] /= norm \# Check convergence reconstructed = reconstruct\_from\_cp(factors) error = np.linalg.norm(tensor - reconstructed) / np.linalg.norm(tensor) if abs(prev\_error - error) \< tol:

break prev\_error = error return factors def khatri\_rao\_product(matrices):

\# Implementation of Khatri-Rao product \# ...

def reconstruct\_from\_cp(factors):

\# Reconstruction of tensor from CP factors \# ...

##### Properties and Challenges

**Uniqueness:** Unlike the matrix SVD, the CP decomposition is often unique (up to scaling and permutation of the components) under mild conditions, which is a significant advantage for interpretability.

**Example (Chemometrics):** In chemometrics, fluorescence spectroscopy data forms a 3D tensor (excitation wavelengths × emission wavelengths × samples). The CP decomposition can separate contributions from different chemical compounds, where each rank-one component corresponds to a distinct chemical.

**Challenges:**

The CP decomposition may not always exist for a given rank R

The ALS algorithm can converge slowly or to local minima

The optimal rank is often unknown and difficult to determine

**Degeneracy:** For some tensors, attempting to find the best rank-R approximation can lead to a degenerate case where components have extremely large norms that cancel each other. This phenomenon has no matrix analog.

**Comparison with HOSVD:**

CP: Decomposes tensor into sum of rank-one tensors; often unique but can be harder to compute

HOSVD: Generalizes matrix SVD; always exists but typically not optimal for fixed multilinear rank

### Spectral Graph Theory

#### How to Calculate Eigenvalues/Eigenvectors and the

#### SVD Numerically

For large-scale problems, direct methods for computing eigenvalues and singular values become impractical. Instead, we use iterative methods that are more efficient for large matrices.

##### Schur Decomposition

**Theorem (Schur Decomposition):** For any square matrix A ∈Cn×n, there exists a unitary matrix U ∈Cn×n such that:

A = UTU ∗ where T ∈Cn×n is upper triangular with the eigenvalues of A on the diagonal.

The Schur decomposition is the foundation for numerical eigenvalue algorithms, as it can be computed in a stable manner.

##### QR Algorithm

The QR algorithm is a fundamental method for computing the Schur decomposition:

**Algorithm (Basic QR Algorithm):**

Input: Matrix A

Output: Schur form T with eigenvalues on diagonal

A₀ = A

For k = 1, 2, ...

Compute QR factorization: Aₖ₋₁ = QₖRₖ

Form Aₖ = RₖQₖ

End For

With successive iterations, Ak converges to an upper triangular matrix with eigenvalues on the diagonal.

**Practical QR Algorithm:** In practice, the QR algorithm incorporates:

1. **Initial reduction to Hessenberg form**: A = QHQ∗ where H is upper Hessenberg (zeros below the first subdiagonal)

2. **Shifts**: To accelerate convergence, work with Ak −μkI where μk is a carefully chosen shift

3. **Deflation**: Once an eigenvalue has converged, the problem is reduced in size 4. **Implicit QR steps**: Avoid explicit computation of Q and R

**Computational Complexity:**

Reduction to Hessenberg form: O(n3)

Each QR iteration: O(n2)

Total complexity: O(n3)

##### Power Method and Inverse Iteration

**Algorithm (Power Method):**

Input: Matrix A, initial vector x₀

Output: Dominant eigenvector and eigenvalue

For k = 1, 2, ...

yₖ = Axₖ₋₁ xₖ = yₖ/‖yₖ‖ λₖ = xₖᵀAxₖ

The power method converges to the eigenvector corresponding to the largest (in magnitude) eigenvalue, with convergence rate \|λ2/λ1\| where λ1, λ2 are the largest and second-largest eigenvalues in magnitude.

**Algorithm (Inverse Iteration with Shift):**

Input: Matrix A, initial vector x₀, shift μ

Output: Eigenvector corresponding to eigenvalue closest to μ

For k = 1, 2, ...

Solve (A - μI)yₖ = xₖ₋₁ xₖ = yₖ/‖yₖ‖ λₖ = xₖᵀAxₖ

End For

Inverse iteration converges to the eigenvector corresponding to the eigenvalue closest to μ, with convergence rate \|μ −λi\|/\|μ −λj\| where λi is the closest eigenvalue to μ and λj is the second closest.

**Practical Considerations:**

The power method is simple but converges slowly if \|λ1\| ≈\|λ2\|

Inverse iteration is more flexible but requires solving linear systems

For clustered eigenvalues, more sophisticated methods like subspace iteration or the Arnoldi/Lanczos methods are needed

##### Arnoldi and Lanczos Algorithms

For large, sparse matrices, Krylov subspace methods like Arnoldi and Lanczos are more efficient.

**Algorithm (Arnoldi Iteration):**

Input: Matrix A, initial vector q₁ with ‖q₁‖ = 1

Output: Orthonormal basis {q₁, ..., qₘ} for Krylov subspace and upper Hessenberg matrix Hₘ

For j = 1, 2, ..., m v = Aqⱼ

For i = 1, 2, ..., j hᵢⱼ = qᵢᵀv v = v - hᵢⱼqᵢ hⱼ₊₁,ⱼ = ‖v‖

If hⱼ₊₁,ⱼ = 0 then break qⱼ₊₁ = v/hⱼ₊₁,ⱼ

Arnoldi iteration computes an orthonormal basis for the Krylov subspace

Km(A, q1) = spanq1, Aq1, A2q1, … , Am−1q1, and reduces A to upper Hessenberg form Hm, whose eigenvalues approximate some eigenvalues of A.

**Lanczos Algorithm (for Symmetric Matrices):** For symmetric matrices, Arnoldi simplifies to the Lanczos algorithm, which reduces A to a tridiagonal form:

Input: Symmetric matrix A, initial vector q₁ with ‖q₁‖ = 1

Output: Orthonormal basis {q₁, ..., qₘ} and tridiagonal matrix Tₘ β₀ = 0, q₀ = 0

For j = 1, 2, ..., m v = Aqⱼ - βⱼ₋₁qⱼ₋₁ αⱼ = qⱼᵀv v = v - αⱼqⱼ βⱼ = ‖v‖

If βⱼ = 0 then break qⱼ₊₁ = v/βⱼ

End For

**Lanczos-Golub-Kahan Bidiagonalization (for SVD):** For computing the SVD, the Lanczos-Golub-Kahan (LGK) bidiagonalization is useful:

Input: Matrix A, initial vector x with ‖x‖ = 1

Output: Bidiagonal matrix B and orthonormal bases {u₁, ..., uₘ}, {v₁, ...,

```
vₙ}
```

β₀ = 0, u₀ = 0, v₁ = x

```
For j = 1, 2, ..., min(m, n)
```

uⱼ = Avⱼ - βⱼ₋₁uⱼ₋₁ αⱼ = ‖uⱼ‖ uⱼ = uⱼ/αⱼ vⱼ₊₁ = Aᵀuⱼ - αⱼvⱼ βⱼ = ‖vⱼ₊₁‖ vⱼ₊₁ = vⱼ₊₁/βⱼ

End For

This algorithm computes matrices U and V such that U TAV is bidiagonal, from which the SVD can be computed efficiently.

**Arnoldi/Lanczos in Practice:**

Reorthogonalization is often necessary to maintain numerical stability Implicit restarts can reduce memory requirements for large problems Preconditioning can improve convergence rates

##### Implementation and Software Libraries

**MATLAB/Octave:**

% Power method function \[lambda, v\] = power\_method(A, tol, max\_iter)

```
n = size(A, 1);
v = randn(n, 1);
v = v / norm(v);
```

for iter = 1:max\_iter

```
w = A * v;
lambda = v' * A * v;
w = w / norm(w);
```

if norm(w - v) \< tol break; end

```
v = w;
```

end end % Arnoldi iteration function \[Q, H\] = arnoldi(A, q1, m)

```
n = size(A, 1);
Q = zeros(n, m+1);
H = zeros(m+1, m);
Q(:,1) = q1 / norm(q1);
```

for j = 1:m

```
v = A * Q(:,j);
```

for i = 1:j

```
H(i,j) = Q(:,i)' * v;
v = v - H(i,j) * Q(:,i);
```

end

```
H(j+1,j) = norm(v);
```

if H(j+1,j) \< 1e-12 break;

```
Q(:,j+1) = v / H(j+1,j);
```

**Python (NumPy/SciPy):**

import numpy as np from scipy.sparse.linalg import eigs, svds \# For eigenvalue problems eigenvalues, eigenvectors = eigs(A, k=5, which='LM') \# For singular value problems

U, s, Vt = svds(A, k=5)

#### Graphs and the Graph Laplacian

Graphs provide a powerful way to model relationships between entities in data. Spectral graph theory analyzes graphs through the eigendecomposition of their associated matrices.

##### Basic Graph Concepts

**Definition (Graph):** A graph G = (V , E, A) consists of:

A set of vertices V = v1, v2, … , vn

A set of edges E ⊂V × V connecting pairs of vertices

A symmetric adjacency matrix A ∈Rn×n with entries Ai,j ≥0 representing the weight of edge (vi, vj)

**Definition (Degree Matrix):** The degree matrix D ∈Rn×n is a diagonal matrix with entries:

n

Di,i = ∑ Ai,j j=1 representing the sum of weights of all edges connected to vertex vi.

**Definition (Graph Types):**

**Undirected Graph**: If A is symmetric, i.e., Ai,j = Aj,i

**Weighted Graph**: If Ai,j can take values other than 0 and 1

**Complete Graph**: If all vertices are connected, i.e., Ai,j \> 0 for all i ≠j

**Regular Graph**: If all vertices have the same degree

**Bipartite Graph**: If vertices can be divided into two disjoint sets such that no edges connect vertices in the same set

**Construction of Graphs from Data:** Given a dataset of points in Rd, we can construct a similarity graph by:

1. ε**-Ball Graph**: Connect points within distance ε

2. k**-Nearest Neighbor Graph**: Connect each point to its k nearest neighbors 3. **Fully Connected Graph**: Connect all points with weights based on similarity (e.g., Gaussian kernel wij = exp(−\|xi −xj\|2/σ2))

##### Graph Laplacian and its Properties

**Definition (Graph Laplacian):** The graph Laplacian matrix L ∈Rn×n is defined as:

L = D −A

**Definition (Normalized Laplacian):** The normalized Laplacian LN ∈Rn×n is defined as:

LN = D−1/2LD−1/2 = I −D−1/2AD−1/2

**Definition (Random Walk Laplacian):** The random walk Laplacian LRW ∈Rn×n is defined as:

LRW = D−1L = I −D−1A

**Theorem (Properties of the Graph Laplacian):** For the Laplacian matrix L:

L is symmetric and positive semidefinite

The smallest eigenvalue of L is λ1 = 0 with eigenvector 1 (the constant vector) The multiplicity of the eigenvalue 0 equals the number of connected components in the graph 2 ∑n

For any vector x ∈Rn: xTLx = 1 i,j=1 Ai,j(xi −xj)2

**Proof Sketch:** The positive semidefiniteness follows from:

xTLx = 1 n 2 ∑ Ai,j(xi −xj)2 ≥0 i,j=1

The constant vector is an eigenvector with eigenvalue 0 because:

L1 = (D −A)1 = D1 −A1 = d −d = 0 where d is the vector of vertex degrees.

**Theorem (Properties of the Normalized Laplacian):** For the normalized Laplacian LN:

All eigenvalues lie in the interval \[0, 2\]

The multiplicity of the eigenvalue 0 equals the number of connected components A bipartite graph is characterized by having an eigenvalue λn = 2

**Example:** For the path graph with n vertices, the eigenvalues of the Laplacian are:

λk = 2 −2 cos ( π(k −1) n ), k = 1, 2, … , n

**Cheeger Inequality:** The second-smallest eigenvalue λ2 of the normalized Laplacian (also called the algebraic connectivity or Fiedler value) provides bounds on the Cheeger constant hG, which measures how well-connected the graph is:

h2

G ≤λ2 ≤2hG

##### Graph Construction from Data

When working with high-dimensional data, constructing an appropriate graph is crucial. Common approaches include:

1. **Complete Graph with Gaussian Weights:**

Aij = exp (−\|xi −xj\|2 2σ2 ) where σ is a scale parameter.

2. **k-Nearest Neighbor Graph:**

Aij = {1 if xj is among the k nearest neighbors of xi 0 otherwise

To ensure symmetry, either make an edge if either xi is a neighbor of xj or vice versa (symmetric kNN), or only if both are neighbors of each other (mutual kNN).

3. **ε-Ball Graph:**

Aij = {1 if \|xi −xj\| \< ε 0 otherwise

**Implementation (Python):**

import numpy as np from sklearn.neighbors import kneighbors\_graph from scipy.spatial.distance import pdist, squareform def construct\_graph(X, method='knn', param=5, weighted=True):

Construct a graph from data points

Parameters:

X: Data points, shape (n\_samples, n\_features) method: 'knn', 'epsilon', or 'full' param: k for knn, epsilon for epsilon-ball weighted: whether to use Gaussian weights

Returns:

A: Adjacency matrix

D: Degree matrix

L: Laplacian matrix n\_samples = X.shape\[0\] if method == 'knn':

\# k-nearest neighbors graph

A = kneighbors\_graph(X, param, mode='connectivity', include\_self=False).toarray() \# Make symmetric

A = np.maximum(A, A.T) elif method == 'epsilon':

\# Epsilon-ball graph dist\_matrix = squareform(pdist(X))

A = (dist\_matrix \< param).astype(float) np.fill\_diagonal(A, 0) elif method == 'full':

\# Fully connected graph dist\_matrix = squareform(pdist(X))

A = np.ones((n\_samples, n\_samples)) - np.eye(n\_samples) if weighted:

sigma = param

A = np.exp(-dist\_matrix\*\*2 / (2 \* sigma\*\*2)) np.fill\_diagonal(A, 0) \# Compute degree matrix

D = np.diag(np.sum(A, axis=1)) \# Compute Laplacian

L = D - A return A, D, L

#### Graph Fourier Transform

The graph Fourier transform extends the classical Fourier transform to functions defined on graphs, providing a way to analyze signals in the graph spectral domain.

##### Definition and Properties

**Definition (Graph Fourier Transform):** Let G = (V , E, A) be a graph with Laplacian L = UΛU T, where U = \[u1, u2, … , un\] contains the eigenvectors and

Λ = diag(λ1, λ2, … , λn) contains the eigenvalues.

For a signal x ∈Rn defined on the vertices, the graph Fourier transform is:

^x = U Tx

The inverse graph Fourier transform is:

x = U^x

**Interpretation:**

The classical Fourier transform decomposes a signal into sine and cosine waves of different frequencies

The graph Fourier transform decomposes a signal into the eigenvectors of the Laplacian, which can be interpreted as oscillation modes on the graph

Low eigenvalues correspond to smooth variations across the graph, while high eigenvalues correspond to rapid oscillations

**Example (Path Graph):** For the path graph, the eigenvectors of the Laplacian resemble discrete cosine functions, making the graph Fourier transform analogous to the discrete cosine transform.

**Analogies with Classical Fourier Transform:**

| Classical Domain | Graph Domain |
| --- | --- |
| Frequency | Eigenvalue |
| Sine/Cosine | Laplacian eigenvector |
| Convolution | Graph convolution |
| Low-pass filter | Eigenvalue function that attenuates high eigenvalues |

##### Graph Filtering

Graph filtering is performed via pointwise multiplication in the graph Fourier domain:

y = Ug(Λ)U Tx where g(Λ) = diag(g(λ1), g(λ2), … , g(λn)) is a function applied to the eigenvalues.

Common filter types:

**Low-pass**: g(λ) = e−αλ (heat kernel)

**Band-pass**: g(λ) = e−α(λ−μ)2 (spectral graph wavelet)

**High-pass**: g(λ) = 1 −e−αλ

For large graphs, explicitly computing the eigendecomposition becomes infeasible. Instead, we can approximate filters using polynomial expansions:

K g(L) ≈ ∑ αkLk k=0 which requires only matrix-vector multiplications.

**Chebyshev Polynomial Approximation:** For a filter function g(λ) defined on \[0, λmax\], we can use Chebyshev polynomials Tk(x) to approximate g:

K k=0 ckTk ( 2L −I) g(L) ≈ ∑ λmax where ck are the Chebyshev coefficients of g.

**Implementation (Python):**

import numpy as np from scipy.sparse.linalg import eigsh def graph\_fourier\_transform(L, x):

Compute the graph Fourier transform

Parameters:

L: Graph Laplacian x: Signal on graph vertices

Returns: x\_hat: Fourier coefficients

U: Eigenvectors of L """ \# Compute eigendecomposition of L eigenvalues, U = eigsh(L, k=len(x), which='SM') \# Compute Fourier coefficients x\_hat = U.T @ x return x\_hat, U, eigenvalues def graph\_inverse\_fourier\_transform(U, x\_hat):

Compute the inverse graph Fourier transform

Parameters:

U: Eigenvectors of L x\_hat: Fourier coefficients

Returns: x: Signal on graph vertices """ return U @ x\_hat def graph\_filter(L, x, filter\_func):

Apply a filter to a graph signal

L: Graph Laplacian x: Signal on graph vertices filter\_func: Function that takes eigenvalues and returns filter coefficients

Returns: y: Filtered signal """ \# Compute eigendecomposition of L eigenvalues, U = eigsh(L, k=len(x), which='SM') \# Compute Fourier coefficients x\_hat = U.T @ x \# Apply filter in frequency domain y\_hat = filter\_func(eigenvalues) \* x\_hat \# Transform back to vertex domain y = U @ y\_hat return y \# Example filter functions def low\_pass\_filter(alpha):

```
return lambda lambda_: np.exp(-alpha * lambda_)
```

def high\_pass\_filter(alpha):

```
return lambda lambda_: 1 - np.exp(-alpha * lambda_)
```

def band\_pass\_filter(alpha, mu):

```
return lambda lambda_: np.exp(-alpha * (lambda_ - mu)**2)
```

##### Applications

**Signal Denoising:** Graph-based denoising applies a low-pass filter to remove highfrequency noise while preserving the signal structure:

\# Denoise a signal on a graph noisy\_signal = original\_signal + noise denoised\_signal = graph\_filter(L, noisy\_signal, low\_pass\_filter(alpha=0.1))

**Community Detection:** The eigenvectors corresponding to small non-zero eigenvalues can be used to detect communities in the graph:

\# Get the Fiedler vector (eigenvector corresponding to λ₂) \_, U, \_ = graph\_fourier\_transform(L, np.ones(n)) fiedler\_vector = U\[:, 1\] communities = fiedler\_vector \> 0 \# Simple thresholding

**Graph Signal Compression:** By keeping only the most significant Fourier coefficients, graph signals can be efficiently compressed:

\# Compress a signal by keeping top k Fourier coefficients x\_hat, U, \_ = graph\_fourier\_transform(L, signal) k = 10 \# Number of coefficients to keep indices = np.argsort(np.abs(x\_hat))\[-k:\] x\_hat\_compressed = np.zeros\_like(x\_hat) x\_hat\_compressed\[indices\] = x\_hat\[indices\] signal\_compressed = graph\_inverse\_fourier\_transform(U, x\_hat\_compressed)

#### Dimensionality Reduction with Laplacian Eigenmaps

Laplacian Eigenmaps is a nonlinear dimensionality reduction technique that preserves the local structure of the data by embedding it in a low-dimensional space using the graph Laplacian.

##### Algorithm

**Algorithm (Laplacian Eigenmaps):**

Input: Data points {x₁, x₂, ..., xₙ} ∈ ℝᵈ, target dimension k

Output: Embedding coordinates {y₁, y₂, ..., yₙ} ∈ ℝᵏ

1. Construct a similarity graph G from the data points

2. Compute the graph Laplacian L = D - A

3. Solve the generalized eigenvalue problem Lf = λDf

4. Use the eigenvectors corresponding to the k smallest non-zero eigenvalues as the embedding coordinates

##### Mathematical Formulation

Laplacian Eigenmaps finds the embedding coordinates y that minimize:

n y ∑ Ai,j\|yi −yj\|2 subject to yTDy = I min i,j=1

This can be reformulated as:

yTLy subject to yTD1 = 0 min y yTDy

The solution is given by the eigenvectors of the generalized eigenvalue problem Lf = λDf corresponding to the smallest non-zero eigenvalues.

**One-Dimensional Embedding:** For a 1D embedding, the solution is the Fiedler vector (eigenvector corresponding to λ2). This minimizes:

min yTLy yTD1=0,yTDy=1

**Why It Works:** The objective function penalizes placing connected vertices far apart in the embedding space, proportional to their edge weights. This preserves the local neighborhood structure.

**Implementation (Python):**

import numpy as np from scipy.sparse.linalg import eigsh from sklearn.neighbors import kneighbors\_graph def laplacian\_eigenmaps(X, n\_components=2, n\_neighbors=5):

Perform dimensionality reduction using Laplacian Eigenmaps

Parameters:

X: Data points, shape (n\_samples, n\_features) n\_components: Dimension of the embedding n\_neighbors: Number of neighbors for graph construction

Returns:

Y: Embedding coordinates, shape (n\_samples, n\_components) """ n\_samples = X.shape\[0\] \# Construct the graph

A = kneighbors\_graph(X, n\_neighbors, mode='connectivity', include\_self=False)

A = 0.5 \* (A + A.T) \# Make symmetric

A = A.toarray() \# Compute the degree matrix

D = np.diag(np.sum(A, axis=1)) \# Compute the Laplacian matrix

L = D - A \# Solve the generalized eigenvalue problem eigenvalues, eigenvectors = eigsh(L, k=n\_components+1, M=D, which='SM') \# Sort eigenvalues and eigenvectors idx = np.argsort(eigenvalues) eigenvalues = eigenvalues\[idx\] eigenvectors = eigenvectors\[:, idx\] \# Discard the eigenvector corresponding to eigenvalue 0

Y = eigenvectors\[:, 1:n\_components+1\] return Y

##### Comparison with Other Methods

**Laplacian Eigenmaps vs. PCA:**

PCA: Linear method that maximizes variance; global structure preservation Laplacian Eigenmaps: Nonlinear method that preserves local distances; local structure preservation

**Laplacian Eigenmaps vs. t-SNE:**

t-SNE: Probabilistic method that emphasizes cluster structure; better for visualization Laplacian Eigenmaps: Spectral method with solid mathematical foundation; faster for large datasets

**Laplacian Eigenmaps vs. Diffusion Maps:**

Diffusion Maps: Based on diffusion process on the graph; captures multi-scale structures Laplacian Eigenmaps: Special case of Diffusion Maps with specific time parameter

**Example (Swiss Roll):** The Swiss roll dataset is a classic example where nonlinear dimensionality reduction is needed. Laplacian Eigenmaps can successfully "unroll" the data to reveal its intrinsic 2D structure, while linear methods like PCA fail.

**Practical Considerations:**

Choice of graph construction method (kNN, ε-ball, fully connected) affects results Selection of eigenvectors impacts the quality of the embedding

For large datasets, approximate eigensolvers like Lanczos can be used

### Ranking with Eigenvectors

#### Vector Iteration

Vector iteration (or power method) is a simple iterative technique for finding the dominant eigenvector of a matrix, with applications in ranking algorithms like PageRank.

##### Power Method

**Algorithm (Power Method):**

Input: Matrix A, initial vector x⁽⁰⁾ with ‖x⁽⁰⁾‖ = 1

Output: Dominant eigenvector and eigenvalue

For k = 1, 2, ...

y⁽ᵏ⁾ = Ax⁽ᵏ⁻¹⁾

```
μₖ = ‖y⁽ᵏ⁾‖
```

x⁽ᵏ⁾ = y⁽ᵏ⁾/μₖ

End For

**Theorem (Convergence of Power Method):** Let the eigenvalues of a diagonalizable matrix A ∈Rn×n be ordered as \|λ1\| \> \|λ2\| ≥⋯≥\|λn\|. Then the sequence x(k) generated by the power method converges to the eigenvector corresponding to λ1 at a rate:

\|λ1\| )k sin θ(k) ≤C( \|λ2\| where θ(k) is the angle between x(k) and the dominant eigenvector, provided the initial vector has a non-zero component in the direction of the dominant eigenvector.

**Proof Sketch:** For a diagonalizable matrix A = XΛX −1, we can write:

n x(0) = ∑ αivi i=1 where vi are the eigenvectors. Then:

Akx(0) = ∑ αiλk 1 (α1v1 + n i=2 αi( λi )kvi) n ∑ λ1 i vi = λk i=1

As k increases, the terms with i \> 1 become negligible since \|λi/λ1\| \< 1, and the sequence converges to a multiple of v1.

**Example:** Consider the matrix A = \[ \]. The eigenvalues are λ1 = 3.62 and λ2 = 1.38 3 1 1 2 . Starting with x(0) = \[1, 0\]T, the power method converges to the dominant eigenvector v1 ≈\[0.92, 0.38\]T at a rate determined by \|λ2/λ1\| ≈0.38.

**Implementation (Python):**

import numpy as np def power\_method(A, tol=1e-10, max\_iter=1000):

Compute the dominant eigenvector and eigenvalue using the power method Parameters:

A: Input matrix tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: eigenvalue: Dominant eigenvalue eigenvector: Corresponding eigenvector """ n = A.shape\[0\] x = np.random.rand(n) x = x / np.linalg.norm(x) for i in range(max\_iter):

\# Power iteration y = A @ x \# Compute Rayleigh quotient (eigenvalue estimate) lambda\_est = x.T @ A @ x \# Normalize y\_norm = np.linalg.norm(y) y = y / y\_norm \# Check convergence if np.linalg.norm(y - x) \< tol:

return lambda\_est, y x = y return lambda\_est, x

##### Inverse Iteration

Inverse iteration is a variant of the power method that can find eigenvectors corresponding to eigenvalues close to a specified shift.

**Algorithm (Inverse Iteration with Shift):**

Input: Matrix A, initial vector x⁽⁰⁾ with ‖x⁽⁰⁾‖ = 1, shift μ

Output: Eigenvector corresponding to eigenvalue closest to μ

For k = 1, 2, ...

Solve (A - μI)y⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾

## from scipy.linalg import solve ∣∣

```
x⁽ᵏ⁾ = y⁽ᵏ⁾/‖y⁽ᵏ⁾‖
```

**Theorem:** If μ is close to an eigenvalue λi of A, then inverse iteration converges to the corresponding eigenvector at a rate determined by the ratio of distances to the nearest eigenvalues:

μ −λj k μ −λi where λj is the second closest eigenvalue to μ.

**Implementation (Python):**

import numpy as np def inverse\_iteration(A, mu, tol=1e-10, max\_iter=1000):

Compute the eigenvector corresponding to eigenvalue closest to mu Parameters:

A: Input matrix mu: Shift parameter tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: eigenvalue: Estimated eigenvalue eigenvector: Corresponding eigenvector """ n = A.shape\[0\] x = np.random.rand(n) x = x / np.linalg.norm(x) for i in range(max\_iter):

\# Inverse iteration y = solve(A - mu \* np.eye(n), x) \# Compute Rayleigh quotient lambda\_est = x.T @ A @ x \# Normalize y\_norm = np.linalg.norm(y) y = y / y\_norm if np.linalg.norm(y - x) \< tol:

return lambda\_est, y x = y return lambda\_est, x

### Rayleigh Quotient Iteration

Rayleigh quotient iteration combines the power method with a shifting strategy based on the Rayleigh quotient.

**Algorithm (Rayleigh Quotient Iteration):**

Input: Matrix A, initial vector x⁽⁰⁾ with ‖x⁽⁰⁾‖ = 1

Output: Eigenvector and eigenvalue

For k = 1, 2, ...

Compute μₖ = (x⁽ᵏ⁻¹⁾)ᵀA(x⁽ᵏ⁻¹⁾)

Solve (A - μₖI)y⁽ᵏ⁾ = x⁽ᵏ⁻¹⁾

```
x⁽ᵏ⁾ = y⁽ᵏ⁾/‖y⁽ᵏ⁾‖
```

End For

**Convergence Rate:** For symmetric matrices, Rayleigh quotient iteration exhibits cubic convergence near the solution, making it much faster than the power method or inverse iteration.

**Implementation (Python):**

import numpy as np from scipy.linalg import solve def rayleigh\_quotient\_iteration(A, tol=1e-10, max\_iter=100):

Compute an eigenvector and eigenvalue using Rayleigh quotient iteration Parameters:

A: Input matrix (symmetric) tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: eigenvalue: Estimated eigenvalue eigenvector: Corresponding eigenvector n = A.shape\[0\] x = np.random.rand(n) x = x / np.linalg.norm(x) for i in range(max\_iter):

\# Compute Rayleigh quotient mu = x.T @ A @ x \# Inverse iteration with current shift try:

y = solve(A - mu \* np.eye(n), x) except np.linalg.LinAlgError:

\# If (A - μI) is singular, perturb μ slightly mu += 1e-10 y = solve(A - mu \* np.eye(n), x) \# Normalize y\_norm = np.linalg.norm(y) y = y / y\_norm \# Check convergence if np.linalg.norm(y - x) \< tol:

return mu, y x = y return mu, x

### Perron-Frobenius Theorem

The Perron-Frobenius theorem provides important guarantees about the dominant eigenvalue and eigenvector of non-negative matrices, which is crucial for ranking algorithms.

#### Non-negative Matrices

**Definition (Non-negative Matrix):** A matrix A is non-negative if all its entries are nonnegative: Aij ≥0 for all i, j.

**Definition (Positive Matrix):** A matrix A is positive if all its entries are positive: Aij \> 0 for all i, j.

**Definition (Irreducible Matrix):** A non-negative matrix A is irreducible if for any i, j, there exists a positive integer k such that (Ak)ij \> 0. Equivalently, the directed graph associated with A is strongly connected.

#### Perron-Frobenius Theorems

**Theorem (Perron-Frobenius, Version 1):** If A ∈Rn×n is non-negative, then:

The spectral radius ρ(A) is an eigenvalue of A

There exists a non-negative eigenvector x such that Ax = ρ(A)x

**Theorem (Perron-Frobenius, Version 2):** If A ∈Rn×n is non-negative and irreducible, then:

The spectral radius ρ(A) is an eigenvalue of A ρ(A) \> 0

There exists a positive eigenvector x such that Ax = ρ(A)x ρ(A) is a simple eigenvalue

**Theorem (Perron):** If A ∈Rn×n is positive, then:

The spectral radius ρ(A) is an eigenvalue of A ρ(A) \> 0

There exists a positive eigenvector x such that Ax = ρ(A)x ρ(A) is a simple eigenvalue and is larger in magnitude than all other eigenvalues

**Consequences for the Power Method:**

For a positive matrix, the power method always converges to the unique positive eigenvector corresponding to ρ(A)

For a non-negative irreducible matrix, the power method converges to the positive eigenvector if ρ(A) is the only eigenvalue with magnitude ρ(A)

If there are multiple eigenvalues with magnitude ρ(A), the power method may not converge

**Example (Stochastic Matrix):** For a stochastic matrix S (non-negative with column sums equal to 1), ρ(S) = 1. If S is irreducible, then there exists a unique positive vector π such that Sπ = π and ∑i πi = 1. This vector π is the stationary distribution of the Markov chain represented by S.

**Example (Circulant Matrix):** Consider the circulant matrix A = \[ \].

0 1 0 0 0 1 1 0 0

This matrix is irreducible but has three eigenvalues of magnitude 1: λ1 = 1, λ2 = e2πi/3, λ3 = e4πi/3. The power method applied to this matrix will not converge.

### PageRank

PageRank is an algorithm developed by Larry Page and Sergey Brin that assigns importance scores to web pages based on the link structure of the web.

#### The PageRank Model

The PageRank model is based on a random surfer who follows links on web pages with probability μ and randomly jumps to any page with probability 1 −μ.

Let xi be the importance of page i. The basic model equation is:

xi = ∑ xj j:Aj,i=1 Dj,j where A is the adjacency matrix of the web graph and D is the diagonal matrix of outdegrees.

In matrix form:

x = Sx where S = ATD−1 is the stochastic transition matrix.

**Problems with the Basic Model:**

Pages with no incoming links get zero importance

Pages with no outgoing links act as "sinks"

The graph may not be strongly connected, leading to multiple eigenvectors with eigenvalue 1

To handle these issues, the model is modified to:

x = 1 −μ 1 + μSx = Gx n n 11T + μS is the Google matrix and μ ≈0.85 is a damping factor.

where G = (1 −μ) 1

**Theorem:** The Google matrix G has the following properties:

G is stochastic and positive

The largest eigenvalue of G is 1, and all other eigenvalues have magnitude at most μ The power method applied to G converges to the PageRank vector at a rate of approximately μk

**Proof Sketch:** Since G is positive, by the Perron theorem, it has a unique dominant eigenvalue λ1 = 1 with a positive eigenvector. For any eigenvalue λ ≠1 of G, we can show that \|λ\| ≤μ.

**Algorithm (PageRank Computation):**

Input: Adjacency matrix A, damping factor μ

Output: PageRank vector x

Initialize x⁽⁰⁾ = (1/n)1

Compute D = diag(sum(A, 2)) \# Out-degree matrix

Compute S = A^T D^(-1) \# Transition matrix

For k = 1, 2, ...

x⁽ᵏ⁾ = ((1-μ)/n)1 + μS x⁽ᵏ⁻¹⁾

If ‖x⁽ᵏ⁾ - x⁽ᵏ⁻¹⁾‖ \< tol

Return x⁽ᵏ⁾

**Implementation (Python):**

def pagerank(A, mu=0.85, tol=1e-10, max\_iter=100):

Compute the PageRank vector for a web graph

Parameters:

A: Adjacency matrix (A\[i,j\] = 1 if there is a link from j to i) mu: Damping factor tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: x: PageRank vector """ n = A.shape\[0\] \# Initialize PageRank vector x = np.ones(n) / n \# Compute out-degree matrix out\_degrees = np.sum(A, axis=0) \# Handle dangling nodes (pages with no outlinks) dangling = np.where(out\_degrees == 0)\[0\] if len(dangling) \> 0:

for j in dangling:

A\[:, j\] = 1/n \# Uniform transition from dangling nodes out\_degrees = np.sum(A, axis=0) \# Normalize adjacency matrix by out-degrees to get transition matrix S = A / out\_degrees \# Power iteration for \_ in range(max\_iter):

x\_new = (1-mu)/n \* np.ones(n) + mu \* S @ x \# Check convergence if np.linalg.norm(x\_new - x, 1) \< tol:

return x\_new x = x\_new return x

#### Personalized PageRank

A generalization of PageRank allows for personalization by replacing the uniform teleportation distribution with a custom vector:

x = (1 −μ)v + μSx where v is a personalization vector. This allows emphasizing certain types of pages based on user preferences or query context.

**Implementation (Python):**

def personalized\_pagerank(A, v, mu=0.85, tol=1e-10, max\_iter=100):

Compute the Personalized PageRank vector

Parameters:

A: Adjacency matrix v: Personalization vector (must sum to 1) mu: Damping factor tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: x: Personalized PageRank vector """ n = A.shape\[0\] \# Initialize PageRank vector x = np.ones(n) / n \# Compute out-degree matrix out\_degrees = np.sum(A, axis=0) \# Handle dangling nodes dangling = np.where(out\_degrees == 0)\[0\] if len(dangling) \> 0:

for j in dangling:

A\[:, j\] = v \# Personalized transition from dangling nodes out\_degrees = np.sum(A, axis=0) \# Normalize adjacency matrix

S = A / out\_degrees \# Power iteration for \_ in range(max\_iter):

x\_new = (1-mu) \* v + mu \* S @ x if np.linalg.norm(x\_new - x, 1) \< tol:

return x\_new x = x\_new return x

#### Applications and Extensions

**HITS Algorithm (Hyperlink-Induced Topic Search):** An alternative to PageRank that computes both hub scores (nodes that point to many authorities) and authority scores (nodes that are pointed to by many hubs):

def hits(A, max\_iter=100, tol=1e-10):

Compute HITS hub and authority scores

Parameters:

A: Adjacency matrix max\_iter: Maximum number of iterations tol: Convergence tolerance

Returns: hub: Hub scores authority: Authority scores """ n = A.shape\[0\] \# Initialize hub and authority scores hub = np.ones(n) / np.sqrt(n) authority = np.ones(n) / np.sqrt(n) for \_ in range(max\_iter):

\# Update authority scores authority\_new = A.T @ hub norm\_auth = np.linalg.norm(authority\_new) if norm\_auth \> 0:

authority\_new = authority\_new / norm\_auth \# Update hub scores hub\_new = A @ authority\_new norm\_hub = np.linalg.norm(hub\_new) if norm\_hub \> 0:

hub\_new = hub\_new / norm\_hub if (np.linalg.norm(authority\_new - authority) \< tol and np.linalg.norm(hub\_new - hub) \< tol):

![Image on page 45, not described yet](images/b425e2ce74a8.webp)

**Trust Rank:** A variant of PageRank that combats web spam by biasing the random jump to a set of trusted pages.

**SimRank:** A measure of similarity between vertices based on the structural context, computed as:

C s(a, b) = \|I(a)\|\|I(b)\| ∑ ∑ s(i, j) i∈I(a) j∈I(b) where I(a) is the set of in-neighbors of vertex a and C is a decay factor.

### Numerical Methods for Large Scale Linear

### Systems

#### Krylov Methods for Eigenvalue Problems

Krylov subspace methods are iterative techniques for solving large-scale eigenproblems, based on projections onto Krylov subspaces.

##### Krylov Subspaces

**Definition (Krylov Subspace):** For a matrix A ∈Rn×n and a vector x ∈Rn, the m-th Krylov subspace is:

Km(A, x) = spanx, Ax, A2x, … , Am−1x

**Properties:**

dim(Km(A, x)) ≤m

Km(A, x) ⊆Km+1(A, x)

AKm(A, x) ⊆Km+1(A, x)

Km(αA + βI, x) = Km(A, x) for α ≠0

**Theorem:** If A is an n × n matrix and p is the degree of the minimal polynomial of A with respect to x, then dim(Km(A, x)) = min(m, p) and Kp(A, x) = Kp+1(A, x) = … = Kn(A, x).

##### Arnoldi Method

The Arnoldi method builds an orthonormal basis for the Krylov subspace and reduces A to upper Hessenberg form:

**Algorithm (Arnoldi):**

Input: Matrix A, initial vector q₁ with ‖q₁‖ = 1, dimension m

Output: Orthonormal basis {q₁, ..., qₘ} for Kₘ(A, q₁) and upper Hessenberg matrix Hₘ

For j = 1, 2, ..., m v = Aqⱼ

For i = 1, 2, ..., j hᵢⱼ = qᵢᵀv v = v - hᵢⱼqᵢ

End For hⱼ₊₁,ⱼ = ‖v‖

If hⱼ₊₁,ⱼ = 0 then break qⱼ₊₁ = v/hⱼ₊₁,ⱼ

End For

The Arnoldi relation can be written as:

AQm = QmHm + hm+1,mqm+1eT m where Qm = \[q1, … , qm\] and Hm is the m × m upper Hessenberg matrix with elements hij.

**Implicit Restarting:** To manage storage and computational requirements, implicit restarting selectively keeps information about desired eigenvalues while discarding the rest:

1. Run m steps of Arnoldi to get AQₘ = QₘHₘ + h\_{m+1,m}q\_{m+1}e\_m^T 2. Compute eigenvalues of Hₘ and identify k wanted and (m-k) unwanted eigenvalues

3. Apply (m-k) shifted QR steps on Hₘ with shifts equal to unwanted eigenvalues

4. Truncate to k-step Arnoldi decomposition

5. Expand back to m steps

**Implementation (Python):**

import numpy as np from scipy.linalg import hessenberg def arnoldi(A, q1, m):

Arnoldi iteration for computing an orthonormal basis of the Krylov subspace

A: Input matrix q1: Starting vector (will be normalized) m: Maximum dimension of Krylov subspace

Returns:

Q: Orthonormal basis for Krylov subspace

H: Upper Hessenberg matrix """ n = A.shape\[0\]

Q = np.zeros((n, m+1))

H = np.zeros((m+1, m)) \# Normalize the initial vector

Q\[:, 0\] = q1 / np.linalg.norm(q1) for j in range(m):

\# Compute v = A\*q\_j v = A @ Q\[:, j\] \# Orthogonalize against previous vectors for i in range(j+1):

H\[i, j\] = Q\[:, i\].T @ v v = v - H\[i, j\] \* Q\[:, i\] \# Get next vector

H\[j+1, j\] = np.linalg.norm(v) \# Check for invariant subspace if abs(H\[j+1, j\]) \< 1e-12:

return Q\[:, :j+1\], H\[:j+1, :j+1\]

Q\[:, j+1\] = v / H\[j+1, j\] return Q\[:, :m\], H\[:m, :m\]

##### Lanczos Method for Symmetric Matrices

For symmetric matrices, the Arnoldi method simplifies to the Lanczos algorithm, generating a tridiagonal matrix:

**Algorithm (Lanczos):**

Input: Symmetric matrix A, initial vector q₁ with ‖q₁‖ = 1, dimension m Output: Orthonormal basis {q₁, ..., qₘ} for Kₘ(A, q₁) and tridiagonal matrix Tₘ β₀ = 0, q₀ = 0

For j = 1, 2, ..., m v = Aqⱼ - βⱼ₋₁qⱼ₋₁ αⱼ = qⱼᵀv v = v - αⱼqⱼ βⱼ = ‖v‖

If βⱼ = 0 then break qⱼ₊₁ = v/βⱼ

End For

The tridiagonal matrix Tm has diagonal elements αj and subdiagonal elements βj.

**Numerical Issues:** In practice, the computed Lanczos vectors lose orthogonality due to round-off errors. This can be addressed by reorthogonalization:

def lanczos\_with\_reorthogonalization(A, q1, m):

Lanczos algorithm with full reorthogonalization

Parameters:

A: Symmetric matrix q1: Starting vector m: Maximum dimension of Krylov subspace

Returns:

Q: Orthonormal basis for Krylov subspace

T: Tridiagonal matrix """ n = A.shape\[0\]

Q = np.zeros((n, m+1))

T = np.zeros((m+1, m+1)) \# Normalize the initial vector

Q\[:, 0\] = q1 / np.linalg.norm(q1) beta = 0 q\_prev = np.zeros(n) for j in range(m):

```
# Compute v = A*q_j - beta*q_{j-1}
```

v = A @ Q\[:, j\] - beta \* q\_prev \# Full reorthogonalization for i in range(j+1):

coef = Q\[:, i\].T @ v v = v - coef \* Q\[:, i\] if i == j:

T\[i, i\] = coef \# Diagonal element \# Reorthogonalize again for numerical stability for i in range(j+1):

coef = Q\[:, i\].T @ v v = v - coef \* Q\[:, i\] beta = np.linalg.norm(v) \# Check for invariant subspace if beta \< 1e-12:

return Q\[:, :j+1\], T\[:j+1, :j+1\] if j \< m:

Q\[:, j+1\] = v / beta

T\[j, j+1\] = beta \# Subdiagonal element

T\[j+1, j\] = beta \# Superdiagonal element q\_prev = Q\[:, j\] return Q\[:, :m\], T\[:m, :m\]

##### Eigenvalue Approximation and Convergence

The eigenvalues of the Hessenberg matrix Hm (or tridiagonal matrix Tm for symmetric A) are called Ritz values and approximate some eigenvalues of A.

**Theorem (Convergence of Ritz Values):** The Ritz values tend to approximate the extreme eigenvalues of A first. For symmetric matrices, the convergence rate depends on the separation of eigenvalues.

**Theorem (Kaniel-Paige-Saad):** For a symmetric matrix A with eigenvalues λ1 \> λ2 \> ⋯\> λn and corresponding orthonormal eigenvectors u1, u2, … , un, the error in the largest Ritz value θ(m) 1 after m steps of the Lanczos method satisfies:

1 ≤(λ1 −λ2) tan2(∠(q1, u1)) ⋅ 1 , 0 ≤λ1 −θ(m) m−1( λ1−λ2 )

T 2 λ2−λn where Tm−1 is the Chebyshev polynomial of degree m −1.

##### Practical Considerations

**Choosing the Starting Vector:** The choice of starting vector q1 affects convergence. A random vector typically works well as it will have components in all eigendirections with high probability.

**Stopping Criteria:** A common criterion is the residual norm \|Ax −λx\|2 \< tol for approximate eigenpairs (λ, x).

**Implicit Restarting:** The ARPACK library implements an implicitly restarted Arnoldi method, which SciPy's eigsh and eigs functions use.

#### Krylov Methods for Large Systems of Equations

Krylov subspace methods provide efficient iterative solvers for large linear systems Ax = b, especially when A is sparse.

##### Conjugate Gradient Method

For symmetric positive definite matrices, the Conjugate Gradient (CG) method minimizes the quadratic function f(x) = 1 2 xTAx −xTb over successive Krylov subspaces.

**Algorithm (Conjugate Gradient):**

Input: SPD matrix A, right-hand side b, initial guess x₀

Output: Approximate solution x r₀ = b - Ax₀ p₀ = r₀

For k = 0, 1, ...

αₖ = (rₖᵀrₖ)/(pₖᵀApₖ) xₖ₊₁ = xₖ + αₖpₖ rₖ₊₁ = rₖ - αₖApₖ

If ‖rₖ₊₁‖ \< tol then break βₖ = (rₖ₊₁ᵀrₖ₊₁)/(rₖᵀrₖ) pₖ₊₁ = rₖ₊₁ + βₖpₖ

End For

**Theorem (Convergence of CG):** If A is SPD with eigenvalues λ1 ≥λ2 ≥⋯≥λn \> 0, then the error in the CG method satisfies:

\|x\_k - x\_\_\|\_A \\leq 2 \\left(\\frac{\\sqrt{\\kappa} - 1}{\\sqrt{\\kappa} + 1}\\right)^k \|x\_0 - x\_\_\|\_A, where \|v\|A = √vTAv is the A-norm, x∗ is the exact solution, and κ = λ1/λn is the condition number of A.

**Implementation (Python):**

![Image on page 50, not described yet](images/44323bb281aa.webp)

Conjugate Gradient method for solving Ax = b

A: Symmetric positive definite matrix b: Right-hand side vector x0: Initial guess (default: zero vector) tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: x: Approximate solution """ n = len(b) if x0 is None:

x = np.zeros(n) else:

x = x0.copy() if max\_iter is None:

max\_iter = n r = b - A @ x p = r.copy() rsold = r.T @ r for i in range(max\_iter):

Ap = A @ p alpha = rsold / (p.T @ Ap) x = x + alpha \* p r = r - alpha \* Ap \# Check convergence rsnew = r.T @ r if np.sqrt(rsnew) \< tol:

break p = r + (rsnew / rsold) \* p rsold = rsnew return x

##### Generalized Minimal Residual Method (GMRES)

For general (non-symmetric) matrices, GMRES minimizes the residual norm \|b −Ax\|2 over successive Krylov subspaces.

**Algorithm (GMRES):**

Input: Matrix A, right-hand side b, initial guess x₀

Output: Approximate solution x r₀ = b - Ax₀ β = ‖r₀‖₂ q₁ = r₀/β

For j = 1, 2, ..., until convergence

Compute w = Aqⱼ

For i = 1, 2, ..., j hᵢⱼ = qᵢᵀw w = w - hᵢⱼqᵢ

End For hⱼ₊₁,ⱼ = ‖w‖₂

If hⱼ₊₁,ⱼ ≈ 0 then break qⱼ₊₁ = w/hⱼ₊₁,ⱼ \# Minimize ‖βe₁ - H̄ᵏy‖₂ to find yᵏ \# Update xₖ = x₀ + Qₖyᵏ

End For

The least-squares problem miny \|βe1 −¯Hjy\|2 is typically solved using Givens rotations to transform ¯Hj into upper triangular form.

**Restarted GMRES:** Since GMRES requires storing all basis vectors, a restarted version GMRES(m) is often used, which restarts after m iterations:

def gmres\_restarted(A, b, x0=None, m=20, tol=1e-10, max\_restarts=100):

Restarted GMRES method for solving Ax = b

Parameters:

A: Square matrix b: Right-hand side vector x0: Initial guess (default: zero vector) m: Maximum subspace dimension before restart tol: Convergence tolerance max\_restarts: Maximum number of restarts

Returns: x: Approximate solution """ n = len(b) if x0 is None:

x = np.zeros(n) else:

x = x0.copy() for restart in range(max\_restarts):

r = b - A @ x beta = np.linalg.norm(r) if beta \< tol:

break \# Initialize Krylov subspace

Q = np.zeros((n, m+1))

H = np.zeros((m+1, m))

Q\[:, 0\] = r / beta \# Build Krylov subspace for j in range(m):

\# Arnoldi process w = A @ Q\[:, j\] for i in range(j+1):

H\[i, j\] = Q\[:, i\].T @ w w = w - H\[i, j\] \* Q\[:, i\]

H\[j+1, j\] = np.linalg.norm(w) if abs(H\[j+1, j\]) \< 1e-14:

\# Lucky breakdown m = j+1 break

Q\[:, j+1\] = w / H\[j+1, j\] \# Apply Givens rotations to H \# ... (implementation details omitted) \# Check convergence if residual \< tol:

break \# Solve least squares problem and update x y = np.linalg.lstsq(H\[:m, :m\], beta \* np.eye(m+1, 1)\[:m\], rcond=None)\[0\] x = x + Q\[:, :m\] @ y return x

##### Biconjugate Gradient Stabilized (BiCGSTAB)

BiCGSTAB is another Krylov subspace method for non-symmetric systems that avoids some of the issues with the original BiCG method:

def bicgstab(A, b, x0=None, tol=1e-10, max\_iter=None):

BiCGSTAB method for solving Ax = b

Parameters:

A: Square matrix b: Right-hand side vector x0: Initial guess tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: x: Approximate solution """ n = len(b) if x0 is None:

x = np.zeros(n) else:

x = x0.copy() if max\_iter is None:

max\_iter = n r = b - A @ x r0\_hat = r.copy() \# Shadow residual rho\_prev = 1 alpha = 1 omega = 1 v = np.zeros(n) p = np.zeros(n) for i in range(max\_iter):

rho = r0\_hat.T @ r \# Check for breakdown if abs(rho) \< 1e-14:

break beta = (rho / rho\_prev) \* (alpha / omega) p = r + beta \* (p - omega \* v) v = A @ p alpha = rho / (r0\_hat.T @ v) s = r - alpha \* v

![Image on page 55, not described yet](images/67e52a84f9ea.webp)

##### Preconditioning

Preconditioning is crucial for accelerating the convergence of Krylov methods. Instead of solving Ax = b, we solve the equivalent system M −1Ax = M −1b where M is a preconditioner that approximates A but is easier to invert.

**Common Preconditioners:**

**Jacobi**: M = diag(A)

**Symmetric Gauss-Seidel**: M = (D + L)D−1(D + L)T where A = D + L + LT **Incomplete LU (ILU)**: M = ~L ~U where ~L and ~U are sparse approximations to the LU factors

**Algebraic Multigrid (AMG)**: Hierarchical preconditioner based on coarse-grid corrections

**Example (Preconditioned CG):**

def preconditioned\_cg(A, b, M\_inv, x0=None, tol=1e-10, max\_iter=None):

Preconditioned Conjugate Gradient method

Parameters:

A: Symmetric positive definite matrix b: Right-hand side vector

M\_inv: Function that computes M^{-1}v x0: Initial guess tol: Convergence tolerance max\_iter: Maximum number of iterations

Returns: x: Approximate solution n = len(b) if x0 is None:

x = np.zeros(n) else:

x = x0.copy() if max\_iter is None:

max\_iter = n r = b - A @ x z = M\_inv(r) p = z.copy() rz\_old = r.T @ z for i in range(max\_iter):

Ap = A @ p alpha = rz\_old / (p.T @ Ap) x = x + alpha \* p r = r - alpha \* Ap \# Check convergence if np.linalg.norm(r) \< tol:

break z = M\_inv(r) rz\_new = r.T @ z beta = rz\_new / rz\_old p = z + beta \* p rz\_old = rz\_new return x

#### Krylov Methods for Matrix Functions

Krylov subspace methods can also be used to compute matrix functions f(A)v without explicitly forming f(A).

##### Functions of Matrices

**Definition (Matrix Function):** For a function f with sufficient regularity, f(A) is defined via the Jordan canonical form or by a contour integral:

1 f(A) = 2πi ∮C f(z)(zI −A)−1dz where C is a contour enclosing the spectrum of A.

**Example (Matrix Exponential):** The matrix exponential eA is especially important in solving systems of ODEs.

##### Krylov Approximation

The idea is to project the problem onto a smaller Krylov subspace:

f(A)v ≈\|v\|2Qmf(Hm)e1 where Qm and Hm are from the Arnoldi (or Lanczos) process.

**Algorithm (Arnoldi Method for** f(A)v**):**

Input: Matrix A, vector v, function f

Output: Approximation to f(A)v β = ‖v‖₂ q₁ = v/β

Apply m steps of Arnoldi to get Qₘ and Hₘ

Compute f(Hₘ) (small problem)

Return βQₘf(Hₘ)e₁

**Implementation (Python):**

import numpy as np from scipy.linalg import expm def krylov\_matrix\_function(A, v, f, m=30):

Compute f(A)v using Krylov subspace approximation Parameters:

A: Square matrix v: Vector f: Matrix function (e.g., expm for matrix exponential) m: Dimension of Krylov subspace

Returns: w: Approximation to f(A)v """ n = len(v) beta = np.linalg.norm(v) q = v / beta \# Initialize Krylov subspace

Q = np.zeros((n, m+1))

H = np.zeros((m+1, m))

Q\[:, 0\] = q \# Arnoldi process for j in range(m):

w = A @ Q\[:, j\] for i in range(j+1):

H\[i, j\] = Q\[:, i\].T @ w w = w - H\[i, j\] \* Q\[:, i\]

H\[j+1, j\] = np.linalg.norm(w) def krylov\_matrix\_function(A, v, f, m=30): """

Compute f(A)v using Krylov subspace approximation Parameters:

A: Square matrix v: Vector f: Matrix function (e.g., expm for matrix exponential) m: Dimension of Krylov subspace

Returns: w: Approximation to f(A)v """ n = len(v) beta = np.linalg.norm(v) q = v / beta \# Initialize Krylov subspace

Q = np.zeros((n, m+1))

H = np.zeros((m+1, m))

Q\[:, 0\] = q \# Arnoldi process for j in range(m):

w = A @ Q\[:, j\] for i in range(j+1):

H\[i, j\] = Q\[:, i\].T @ w w = w - H\[i, j\] \* Q\[:, i\]

H\[j+1, j\] = np.linalg.norm(w) \# Check for invariant subspace if abs(H\[j+1, j\]) \< 1e-14:

\# Reduce dimension

H\_reduced = H\[:j+1, :j+1\]

Q\_reduced = Q\[:, :j+1\] \# Compute f(H) (small matrix) f\_H = f(H\_reduced) \# Project back to full space return beta \* Q\_reduced @ f\_H\[:, 0\]

Q\[:, j+1\] = w / H\[j+1, j\] \# Compute f(H) (small matrix)

H\_reduced = H\[:m, :m\] f\_H = f(H\_reduced) \# Project back to full space return beta \* Q\[:, :m\] @ f\_H\[:, 0\]

### Clustering Algorithms

#### K-center Clustering

K-center clustering is a method that aims to minimize the maximum distance between any point and its nearest center.

##### Definition and Problem Formulation

**Definition (K-center Clustering):** Given a set of points X = x1, x2, … , xn ⊂Rd and an integer k, find k centers C = c1, c2, … , ck ⊂X that minimize:

max min d(x, c) x∈X c∈C where d(x, c) is the distance between point x and center c.

This objective function aims to minimize the radius of the largest cluster, making K-center clustering particularly useful when we want to ensure that no point is too far from its assigned center.

##### Greedy Algorithm

Finding the optimal solution to the K-center problem is NP-hard. However, a simple greedy algorithm provides a 2-approximation:

**Algorithm (Greedy K-center):**

Input: Set of points X, number of centers k

Output: Set of k centers C

1. Choose any point c₁ ∈ X as the first center

2. For i = 2 to k:

- For each point x ∈ X, compute d(x) = min\_{c ∈ C} d(x, c)
- Choose the next center cᵢ = argmax\_{x ∈ X} d(x)

3. Return C = {c₁, c₂, ..., cₖ}

The algorithm iteratively selects the point that is farthest from the current set of centers as the next center.

**Theorem:** The greedy algorithm achieves a 2-approximation of the optimal solution, i.e., if r^\_ is the optimal radius, the algorithm returns a solution with radius at most 2r^\_.

**Proof Sketch:** Let rj be the distance from the j-th selected center to the nearest previously selected center. The sequence rj is non-increasing. At the end of the algorithm, every point is within distance rk of some center. If r\_k \> 2r^\_, then the optimal solution must place two points that are at distance rk from each other in the same cluster, which contradicts the definition of r^\_.

**Implementation (Python):**

import numpy as np from scipy.spatial.distance import cdist def greedy\_kcenter(X, k):

Greedy algorithm for k-center clustering

Parameters:

X: Data points, shape (n\_samples, n\_features) k: Number of centers to select

Returns: centers: Indices of selected centers """ n = X.shape\[0\] \# Initialize with a random point centers = \[np.random.randint(n)\] \# Select remaining centers for \_ in range(k-1):

\# Compute distances to nearest centers distances = cdist(X, X\[centers\]).min(axis=1) \# Select the point with maximum distance next\_center = np.argmax(distances) centers.append(next\_center) return centers

##### Hierarchical Approach

K-center clustering can be extended to a hierarchical approach, which builds a sequence of clusterings with increasing numbers of centers:

**Algorithm (Hierarchical K-center):**

Input: Set of points X, maximum number of centers k\_max

Output: Hierarchical clustering with 1 to k\_max centers

1. Initialize C₁ = {c₁} where c₁ is any point in X

2. For i = 2 to k\_max:

- Compute Cᵢ by adding to Cᵢ₋₁ the point farthest from Cᵢ₋₁

3. Return {C₁, C₂, ..., C\_{k\_max}}

This provides a sequence of clusterings where each level adds one center to the previous level.

##### Applications and Limitations

K-center clustering is particularly useful in:

Facility location problems (e.g., placing fire stations to minimize maximum response time)

Network design (e.g., locating routers to ensure good connectivity)

Emergency service planning

**Limitations:**

Sensitive to outliers (a single outlier can significantly increase the objective function) Does not consider the distribution of points

May result in some centers being very close to each other

#### The K-means Algorithm

K-means is one of the most popular clustering algorithms, aiming to partition a dataset into k clusters that minimize the within-cluster sum of squares.

##### Problem Formulation

**Definition (K-means Clustering):** Given a set of points X = x1, x2, … , xn ⊂Rd and an integer k, find k centers C = c1, c2, … , ck ⊂Rd and an assignment f : X →C that minimizes:

n ∑ \|\|xi −f(xi)\|\|2 i=1

This can also be formulated as finding a partition S1, S2, … , Sk of the dataset that minimizes:

k ∑ ∑ \|\|x −μj\|\|2 j=1 x∈Sj where μj = 1 \|Sj\| ∑x∈Sj x is the centroid of cluster Sj.

##### Lloyd's Algorithm

The standard K-means algorithm, also known as Lloyd's algorithm, is an iterative method:

**Algorithm (Lloyd's K-means):**

Input: Set of points X, number of clusters k

Output: k clusters and their centroids

1. Initialize k centroids c₁, c₂, ..., cₖ (e.g., randomly)

2. Repeat until convergence:

a. Assign each point to the nearest centroid:

```
S_j = {x ∈ X | j = argmin_i ||x - c_i||}
```

b. Update centroids:

c\_j = (1/\|S\_j\|) ∑\_{x ∈ S\_j} x

3. Return {S₁, S₂, ..., Sₖ} and {c₁, c₂, ..., cₖ}

**Convergence Properties:**

The algorithm always converges in a finite number of steps

Each iteration reduces the objective function

However, it may converge to a local optimum rather than the global optimum

**Implementation (Python):**

import numpy as np from sklearn.cluster import KMeans def kmeans\_clustering(X, k, max\_iter=100, tol=1e-4):

K-means clustering algorithm

Parameters:

X: Data points, shape (n\_samples, n\_features) k: Number of clusters max\_iter: Maximum number of iterations tol: Convergence tolerance

Returns: centroids: Cluster centroids labels: Cluster assignments for each point \# Initialize centroids randomly indices = np.random.choice(X.shape\[0\], k, replace=False) centroids = X\[indices\].copy() for \_ in range(max\_iter):

\# Assign points to nearest centroids distances = np.sqrt(((X\[:, np.newaxis, :\] - centroids\[np.newaxis, :, :\]) \*\* 2).sum(axis=2)) labels = np.argmin(distances, axis=1) \# Update centroids new\_centroids = np.array(\[X\[labels == j\].mean(axis=0) for j in range(k)\]) \# Check for empty clusters for j in range(k):

if np.sum(labels == j) == 0:

\# Replace with a random point new\_centroids\[j\] = X\[np.random.randint(X.shape\[0\])\].copy() \# Check convergence if np.sum((new\_centroids - centroids) \*\* 2) \< tol:

break centroids = new\_centroids return centroids, labels

##### Initialization Strategies

The initialization of centroids greatly affects the final result:

1. **Random Initialization:** Select k points randomly from the dataset

2. **K-means++:** Select centers with probability proportional to their squared distance from already chosen centers

3. **K-means\|\|:** A parallel version of K-means++ that selects O(k) candidate centers in each round

**Algorithm (K-means++):**

Input: Set of points X, number of clusters k

Output: Initial centroids

1. Choose the first centroid c₁ uniformly at random from X

2. For i = 2 to k:

a. Compute D(x) = min\_{j\<i} d(x, c\_j)² for each x ∈ X b. Choose the next centroid cᵢ with probability proportional to D(x) 3. Return {c₁, c₂, ..., cₖ}

**Theorem:** K-means++ achieves an O(log k) approximation in expectation.

##### Variants and Extensions

**Mini-batch K-means:** Processes subsets of the data in each iteration, making it suitable for large datasets:

def minibatch\_kmeans(X, k, batch\_size=100, max\_iter=100):

Mini-batch K-means clustering

Parameters:

X: Data points k: Number of clusters batch\_size: Size of mini-batches max\_iter: Maximum number of iterations

Returns: centroids: Cluster centroids """ \# Initialize centroids using k-means++ n\_samples = X.shape\[0\] centroids = kmeans\_plus\_plus\_init(X, k) for iteration in range(max\_iter):

\# Sample a mini-batch indices = np.random.choice(n\_samples, batch\_size, replace=False) batch = X\[indices\] \# Assign samples to centroids distances = np.sqrt(((batch\[:, np.newaxis, :\] - centroids\[np.newaxis, :, :\]) \*\* 2).sum(axis=2)) labels = np.argmin(distances, axis=1) \# Update centroids using learning rate schedule for j in range(k):

mask = (labels == j) if np.any(mask):

\# Use learning rate that decreases with iterations lr = 1.0 / (iteration + 1) centroids\[j\] = (1 - lr) \* centroids\[j\] + lr \* batch\[mask\].mean(axis=0) return centroids

**Fuzzy C-means:** Allows points to belong to multiple clusters with different degrees of membership.

**K-medoids:** Uses actual data points as centers, making it more robust to outliers and applicable to arbitrary distance metrics.

##### Determining the Optimal Number of Clusters

Several methods exist to determine the optimal number of clusters:

1. **Elbow Method:** Plot the objective function against the number of clusters and look for an "elbow" point

2. **Silhouette Score:** Measures how similar points are to their own cluster compared to other clusters

3. **Gap Statistic:** Compares the within-cluster dispersion to that expected under a null reference distribution

**Implementation (Elbow Method):**

def elbow\_method(X, max\_k=10):

Implement the elbow method to find optimal k

Parameters:

X: Data points max\_k: Maximum number of clusters to consider

Returns: inertias: Within-cluster sum of squares for each k """ inertias = \[\] for k in range(1, max\_k + 1):

kmeans = KMeans(n\_clusters=k, random\_state=42) kmeans.fit(X) inertias.append(kmeans.inertia\_) return inertias

#### Spectral Clustering

Spectral clustering is a technique that uses the spectrum (eigenvalues) of the similarity matrix of the data to perform dimensionality reduction before clustering in a lowerdimensional space.

##### Graph-Based Formulation

Spectral clustering represents data as a similarity graph:

1. Each vertex represents a data point

2. Edges represent similarities between points

3. The weight of an edge indicates the strength of similarity

**Construction of Similarity Graphs:**

**ε-neighborhood Graph:** Connect vertices with distance less than ε **k-nearest Neighbor Graph:** Connect each vertex to its k nearest neighbors **Fully Connected Graph:** Connect all vertices with weights based on similarity (e.g., Gaussian kernel)

**Definition (Graph Laplacian):** Given a weighted adjacency matrix W, the unnormalized graph Laplacian is defined as:

L = D −W where D is the diagonal degree matrix with Dii = ∑j Wij.

**Definition (Normalized Laplacian):** The normalized Laplacian is defined as:

Lnorm = D−1/2LD−1/2 = I −D−1/2WD−1/2

##### Spectral Clustering Algorithms

**Algorithm (Unnormalized Spectral Clustering):**

Input: Similarity matrix W, number of clusters k

Output: Clusters C₁, C₂, ..., Cₖ

1. Construct the graph Laplacian L = D - W

2. Compute the first k eigenvectors u₁, u₂, ..., uₖ of L

3. Let U ∈ ℝⁿˣᵏ be the matrix containing u₁, u₂, ..., uₖ as columns 4. For i = 1 to n, let yᵢ ∈ ℝᵏ be the i-th row of U

5. Cluster the points {y₁, y₂, ..., yₙ} with k-means into clusters C₁, C₂, ..., Cₖ

**Algorithm (Normalized Spectral Clustering - Shi-Malik):**

Input: Similarity matrix W, number of clusters k

Output: Clusters C₁, C₂, ..., Cₖ

1. Construct the graph Laplacian L = D - W

2. Compute the first k generalized eigenvectors of Lv = λDv

3. Let V ∈ ℝⁿˣᵏ be the matrix containing these eigenvectors as columns 4. For i = 1 to n, let yᵢ ∈ ℝᵏ be the i-th row of V

5. Cluster the points {y₁, y₂, ..., yₙ} with k-means into clusters C₁, C₂, ..., Cₖ

**Algorithm (Normalized Spectral Clustering - Ng-Jordan-Weiss):**

Input: Similarity matrix W, number of clusters k

Output: Clusters C₁, C₂, ..., Cₖ

1. Construct the normalized Laplacian L\_{norm} = I - D^{-1/2} W D^{-1/2} 2. Compute the first k eigenvectors u₁, u₂, ..., uₖ of L\_{norm} 3. Form the matrix U ∈ ℝⁿˣᵏ by stacking the eigenvectors as columns 4. Normalize each row of U to have unit length

5. Cluster the points with k-means into clusters C₁, C₂, ..., Cₖ

**Implementation (Python):**

import numpy as np from sklearn.cluster import KMeans from scipy.sparse.linalg import eigsh from scipy.spatial.distance import pdist, squareform def spectral\_clustering(X, k, similarity='gaussian', sigma=1.0):

Perform spectral clustering

Parameters:

X: Data points, shape (n\_samples, n\_features) k: Number of clusters similarity: Type of similarity ('gaussian', 'knn', or 'epsilon') sigma: Parameter for Gaussian similarity

Returns: labels: Cluster assignments """ n\_samples = X.shape\[0\] \# Compute similarity matrix if similarity == 'gaussian':

\# Compute pairwise distances distances = squareform(pdist(X, 'euclidean')) \# Apply Gaussian kernel

W = np.exp(-distances\*\*2 / (2 \* sigma\*\*2)) \# Set diagonal to zero np.fill\_diagonal(W, 0) \# Compute degree matrix

D = np.diag(np.sum(W, axis=1)) \# Compute graph Laplacian

L = D - W \# Compute normalized Laplacian (Ng-Jordan-Weiss)

D\_sqrt\_inv = np.diag(1.0 / np.sqrt(np.sum(W, axis=1) + 1e-10))

L\_norm = np.eye(n\_samples) - D\_sqrt\_inv @ W @ D\_sqrt\_inv \# Compute eigenvectors eigenvalues, eigenvectors = eigsh(L\_norm, k=k, which='SM') \# Normalize rows to unit length

U = eigenvectors row\_norms = np.sqrt(np.sum(U\*\*2, axis=1))

U = U / row\_norms\[:, np.newaxis\] \# Apply k-means kmeans = KMeans(n\_clusters=k, random\_state=42) labels = kmeans.fit\_predict(U) return labels

##### Relationship to Graph Cuts

Spectral clustering is related to graph partitioning problems:

**Definition (Graph Cut):** The cut between two subsets A and B of vertices is:

cut(A, B) = ∑ Wij i∈A,j∈B

**Definition (Ratio Cut):** The ratio cut for a k-way partition A1, A2, … , Ak is:

– k cut(Ai, Ai)

RatioCut(A1, A2, … , Ak) = ∑ i=1 \|Ai\|

**Definition (Normalized Cut):** The normalized cut is:

– k cut(Ai, Ai)

NCut(A1, A2, … , Ak) = ∑ i=1 vol(Ai) where vol(Ai) = ∑j∈Ai dj is the volume of Ai.

**Theorem:** Relaxing the RatioCut minimization problem leads to unnormalized spectral clustering, while relaxing the NCut problem leads to normalized spectral clustering.

##### Determining the Number of Clusters

The eigenspectrum of the Laplacian can help determine the number of clusters:

1. **Eigengap Heuristic:** Look for a significant gap in the sorted eigenvalues

2. **Stability Analysis:** Run spectral clustering for different values of k and measure the stability of the resulting partitions

**Implementation (Eigengap Heuristic):**

def eigengap\_heuristic(L\_norm, max\_k=10):

Use the eigengap heuristic to estimate the number of clusters Parameters:

L\_norm: Normalized Laplacian matrix max\_k: Maximum number of clusters to consider

Returns: k: Estimated number of clusters eigenvalues: First max\_k eigenvalues """ eigenvalues, \_ = eigsh(L\_norm, k=max\_k, which='SM') eigenvalues = sorted(eigenvalues) \# Compute gaps between consecutive eigenvalues gaps = np.diff(eigenvalues) \# Return the index of the maximum gap + 1 return np.argmax(gaps) + 1, eigenvalues

##### Applications and Advantages

Spectral clustering has several advantages:

Can identify clusters of complex shapes

Based on the spectrum of the similarity matrix, not on explicit density or convexity assumptions

Often outperforms traditional clustering methods when clusters have complex structures

Successful applications include:

Image segmentation

Social network analysis

Bioinformatics (protein sequence clustering)

Document clustering

### Mathematical Background

#### Linear Algebra Review

Linear algebra provides the fundamental mathematical tools for many algorithms in data science and numerical methods.

##### Vector Spaces and Subspaces

**Definition (Vector Space):** A vector space V over a field F is a set with operations of addition and scalar multiplication that satisfy certain axioms.

**Definition (Subspace):** A subset W ⊂V is a subspace if it is closed under addition and scalar multiplication.

**Important Subspaces:**

**Column Space (Range):** R(A) = Ax\|x ∈Rn

**Null Space (Kernel):** N (A) = x\|Ax = 0

**Row Space:** R(AT)

**Left Null Space:** N (AT)

**Fundamental Theorem of Linear Algebra:** For a matrix A ∈Rm×n:

dim(R(A)) + dim(N (A)) = n dim(R(AT)) + dim(N (AT)) = m dim(R(A)) = dim(R(AT)) = rank(A)

##### Linear Transformations

**Definition (Linear Transformation):** A function T : V →W between vector spaces is a linear transformation if:

T(u + v) = T(u) + T(v) for all u, v ∈V

T(αv) = αT(v) for all v ∈V , α ∈F

Every linear transformation between finite-dimensional vector spaces can be represented as a matrix.

##### Matrix Decompositions

**LU Decomposition:** A = LU where L is lower triangular and U is upper triangular.

**QR Decomposition:** A = QR where Q is orthogonal and R is upper triangular.

**Eigendecomposition:** For a diagonalizable matrix A ∈Rn×n, A = XΛX −1 where Λ is diagonal with eigenvalues and X contains the eigenvectors.

**SVD (Singular Value Decomposition):** A = UΣV T where U and V are orthogonal and Σ is diagonal with non-negative entries.

**Schur Decomposition:** For any square matrix A, there exists a unitary matrix Q such that Q∗AQ = T is upper triangular.

##### Matrix Properties and Operations

**Matrix Norms:**

**Frobenius Norm:** \|\|A\|\|F = √∑i,j \|aij\|2 = √trace(ATA)

**Operator Norm (2-norm):** \|\|A\|\|2 = max\|\|x\|\|2=1 \|\|Ax\|\|2 = σ1(A) **1-Norm:** \|\|A\|\|1 = maxj ∑i \|aij\| **∞-Norm:** \|\|A\|\|∞= maxi ∑j \|aij\|

**Matrix Properties:**

**Positive Definite:** A symmetric matrix A is positive definite if xTAx \> 0 for all non-zero x .

**Condition Number:** κ(A) = \|\|A\|\|2\|\|A−1\|\|2 = σ1(A)/σn(A)

**Trace:** trace(A) = ∑i aii = ∑i λi

**Determinant:** det(A) = ∏i λi

##### Vector Calculus

**Gradient:** For a scalar function f : Rn →R, the gradient ∇f is the vector of partial derivatives.

**Jacobian:** For a vector function F : Rn →Rm, the Jacobian JF is the matrix of partial derivatives.

**Hessian:** For a scalar function f : Rn →R, the Hessian Hf is the matrix of second partial derivatives.

#### Numerical Analysis Basics

Numerical analysis provides the theoretical foundation for algorithms that solve mathematical problems on computers.

##### Floating-Point Arithmetic

**IEEE 754 Standard:** Defines formats and operations for floating-point arithmetic.

**Machine Epsilon:** The smallest number ε such that 1 + ε \> 1 in floating-point arithmetic.

**Relative Error:** \|^x −x\|/\|x\| where ^x is the computed value and x is the exact value.

**Loss of Significance:** Occurs when subtracting nearly equal numbers.

##### Error Analysis

**Sources of Error:**

**Rounding Error:** Due to finite precision of floating-point representation

**Truncation Error:** From approximating infinite processes with finite ones

**Propagation Error:** How errors in input propagate through a computation

**Stability:** A numerical algorithm is stable if small changes in input produce small changes in output.

**Condition Number:** Measures how sensitive a problem is to changes in input.

##### Numerical Linear Algebra

**Direct Methods for Linear Systems:**

**Gaussian Elimination:** O(n3) operations

**LU Decomposition:** A = LU, then solve Ly = b and Ux = y

**Cholesky Decomposition:** For SPD matrices, A = LLT

**Iterative Methods for Linear Systems:**

**Jacobi Method:** x(k+1) = D−1(b −(L + U)x(k))

**Gauss-Seidel Method:** x(k+1) = (D −L)−1(b + Ux(k))

**Successive Over-Relaxation (SOR):** Weighted average of current estimate and Gauss- Seidel update

**Convergence Criteria:**

**Spectral Radius:** For iterative methods to converge, the spectral radius of the iteration matrix must be less than 1

**A-norm:** \|\|x\|\|A = √xTAx is useful for analyzing convergence of methods like CG

##### Interpolation and Approximation

**Polynomial Interpolation:** Find a polynomial p(x) of degree at most n such that p(xi) = yi for i = 0, 1, … , n.

**Lagrange Form:** p(x) = ∑n i=0 yiLi(x) where Li(x) = ∏j≠i x−xj xi−xj

**Newton Form:** p(x) = a0 + a1(x −x0) + a2(x −x0)(x −x1) + …

**Spline Interpolation:** Piecewise polynomial functions with continuity conditions.

**Least Squares Approximation:** Find coefficients αi to minimize ∑m j=1(yj −∑n i=1 αiϕi(xj))2

##### Numerical Integration

**Newton-Cotes Formulas:**

**Trapezoidal Rule:** ∫b a f(x)dx ≈b−a 2 (f(a) + f(b))

**Simpson's Rule:** ∫b a f(x)dx ≈b−a 6 (f(a) + 4f( a+b 2 ) + f(b))

**Gaussian Quadrature:** ∫b a w(x)f(x)dx ≈∑n i=1 wif(xi) where xi are the roots of orthogonal polynomials.

**Adaptive Quadrature:** Adjusts the step size based on the estimated error.

##### Numerical Optimization

**Gradient Descent:** x(k+1) = x(k) −αk∇f(x(k))

**Newton's Method:** x(k+1) = x(k) −\[Hf(x(k))\]−1∇f(x(k))

**Quasi-Newton Methods:** Approximate the Hessian (e.g., BFGS, L-BFGS)

**Constrained Optimization:**

**Lagrange Multipliers:** For equality constraints

**KKT Conditions:** For inequality constraints

##### Numerical Solutions of ODEs

**Euler Methods:**

**Forward Euler:** yn+1 = yn + hf(tn, yn)

**Backward Euler:** yn+1 = yn + hf(tn+1, yn+1)

**Runge-Kutta Methods:**

**RK4:** Fourth-order method with 4 function evaluations per step

**Multi-step Methods:**

**Adams-Bashforth:** Explicit methods using multiple previous values

**Adams-Moulton:** Implicit methods using multiple previous values

**Stability Analysis:**

**Absolute Stability:** Behavior when applied to the test equation y′ = λy

**Region of Absolute Stability:** Set of values hλ for which the method is stable

These sections provide a comprehensive overview of clustering algorithms and mathematical background topics that are essential for understanding numerical methods for big data analysis.
