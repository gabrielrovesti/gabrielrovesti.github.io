---
title: "Computability simple (for real)"
lang: en
pages: 363
---

# Computability simple (for real)

![Image on page 1, not described yet](images/5445ef9832f7.webp)

## COMPUTABILITY SIMPLE (FOR REAL)

![Image on page 1, not described yet](images/e92630c50c47.webp)

Gabriel Rovesti

**Disclaimer**

This file is the result of months of work, on a subject which is on paper the most interesting, but it’s math all over again (oh no, Mario like) and a very formal one at that. The teacher is really good, but problem is: too much forced formal stuff and no real explanation on how to think and reason on the exercises, so you see stuff in front of your eyes which you never know where it comes from (because you were never told).

Here, every single concept is explained in precision, trying to simplify as much as possible concepts without loss of formality and generality. You will hopefully get the grasp and you will also find a lot of exercises trying to be solved or that were solved like that by the teacher or tutors of this course.

This subject is not for everybody; it is followable, but you have to reason in abstract and expect to be confused a lot. It’s totally normal, still. Apart from a few geniuses (which I am not - this is all hard work, would love to get things first time, yeah), you are not alone. That’s the reason of this file existence.

Hopefully, given this course is unfollowable in class without having absolutely complete notes on it first (you just write, or you just listen), this is a resource for you have just that. Consider also this is a work by a single person; the notes present on Moodle were translated in LaTeX by three different people and the professor gave assistance.

Here I did everything alone. Hope it will be useful; I was rarely thanked for works like this (I did many over the years, with the goal of being *simple for real*), but if at least I gave you some help, well, at least this makes something out of it. But I always do this for passion and never for any other goal rather than spreading knowledge and hopefully improve, making a change directly, in people. I believe in this (this is not slogan, it’s what I think) – it can be me or anyone else. The only thing I care is doing something nice.

Learning can be fun, even with subjects like this. Humbly, this tries to display passion and careful precision over everything. Here, nothing is took for granted. Each notation, concept, function, is explained in words and tries to be understood in a simple and concrete way.

On this course organization:

- Consider the lessons are done until half of December, then the professor dedicates two/three lessons only for exercises
- The tutoring lessons are done until the end of January; in the dedicated chapter for exercises, you find the link to find recordings of old tutorings and even the ones of this year’s file writing (23-24) - The course had a partial exam up until it was in Italian, almost up until 19/20; topics touched for those were just before universal function
- In any case, the exam is written, oral is optional (if you are crazy enough to want “cum laude”) Consider also:
- there is an entire chapter with subsections of solved exercises, both from “exercises.pdf” or exams (even Italian exercises absent from “exercises.pdf” of Moodle, which I translated)
- for each exercises I try to give my take following Baldan notes as close as possible – I do not assume those to be correct, just consider them for your own idea and in case just for reference
- given the file of this work for a single person, I think you should understand :-D We are computer scientists, yes. But we are also human beings, at least sometimes.

So, help is needed and do not be afraid to leave feedback over this file, we can discuss it together. Also, to thank me, it doesn’t kill me that much.

### 2 A USEFUL INTRODUCTION: SWISS KNIFE FOR EVERYTHING NEEDED

This chapter includes explanation for every possible thing:

- an entire subsection dedicated first thing first to understand exercises (because that’s what we all want to know, given for most of the course everything is taken for granted and never explained everywhere in detail, yay!)
- an entire subsection dedicated to make you get the grasp of the single concepts and understand everything in practice (so, it will be basically “get the idea”)
- an entire subsection dedicated to symbols (which were never written comprehensively anywhere, yay again!)
- an entire subsection dedicated to theory definitions (for proofs, just take the notes – these are both for the crazy ones of you who want to take the oral exam but also for us ordinary people to easily get the grasp on where to use stuff and we care about it)

#### 2.1 HOW TO DO THE EXERCISES AND FAQ

This entire subsection represents what an introduction should be: something useful and mandatory in a logical way. We like to understand stuff, right? This is actually meant for that, no more and no less. This is the result of careful observation and putting puzzle pieces together of concepts never actually explained by anybody. Here you go then.

2.1.1 How to prove implications for URM machines

This type of exercise and kind of straightforward (and usually asked in partial exams, so not focusing so much on those, I’d say, but always be prepared).

Usually here there is a language with more/different capabilities from the normal URM machine and there are two ways for this implication:

- set which contains more/different capabilities contained inside normal set
- normal set contained inside which contains more/different capabilities

This can be done in two ways (alternative to each other):

- Less formal proof showing how the new instruction can be encoded using a combination of “normal” instructions and a subroutine
- More rigorous proof showing inductively on the number of steps, that the maximum of the values contained in the registers at any time is bounded by the maximum value in the initial configuration (see exercise 1.5 inside “exercises.pdf” for this one)

This kind of exercises was mainly present only inside partial exams. More precisely:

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

![Formula, read automatically: ′(k) = fP(k)](images/bb1b93e60c22.webp)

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

Exercise to follow fairly complete on this: 1.5.

2.1.2 How to prove the primitive recursive exercises

These basically follow an intuitive track:

- We give the definition of Pℛ
- We define a function inside the set of primitive recursive functions by cases, covering base case and inductive case
- Assume these functions are primitive recursive
- In case this function needs other functions to describe it, other can be combined via primitive recursion themselves, hence proving the first one
- I suggest making a lot of practical exercises, for example also considering proofs here

Exercise to follow complete on this: 2.4 from “exercises.pdf” 2.1.3 What are those Ex and Wx I see everywhere?

Hard to write it explicitly, hey? No worries because here will be specified multiple times, but having a dedicated subsection to this is crucial.

![Image on page 9, not described yet](images/0915a1903731.webp)

![Image on page 9, not described yet](images/c61806b7d8c2.webp)

- Wx: *domain* of function
- “Where the function is allowed to hit”
- All possible input values
- Ex: *codomain* of function
- “Where the function *does* hit”
- All possible output values

The *image* (or range) is a subset of codomain and are the values reached when you substitute x to get y on a subset (like the image you see); codomain are *all* the possible values reached.

2.1.4 What is exactly φx I see everywhere?

This is represented as “phi” as letter (many times here φ) – in LaTeX it’s “/varphi” (so, φ).

The first time this term is introduced is inside diagonalization, meaning “the function computed by the program of index x” where we mean “index 0”, so φ0, “index 1”, so φ1, etc.

Specifically, φx can be defined as the x-th partial computable function, where x is the index of a Turing machine (or an equivalent formalism like the URM model) in some fixed effective enumeration.

Later on, we can see φx is simply f(x) given it is defined. Consider the following infact:

![Image on page 9, not described yet](images/421531d08528.webp)

Specifically, inside theory, when talking about programs enumeration, we have:

![Formula, read automatically: • φn](images/fbeda08d9e9c.webp)

(k): ℕk→ℕ (as the function of k arguments (k-ary function) computed by the program

![Formula, read automatically: Pn= γ(−1)(n) can be seen as φn (k)) (k) = fPn](images/128582939f89.webp)

Consider this is justified by the universal function, which is always computable, and one can say φx is computable for program e: ΨU(e, x⃗) = φek(x⃗).

![Formula, read automatically: So: φx(x) is f(x), φx(y) is f(y)](images/04f094b1eec7.webp)

2.1.5 Why the subtraction has a point on top?

![Image on page 10, not described yet](images/8dcdf13cd46d.webp)

This represent a subtraction which *will never give you negative results*, so it’s always positive and welldefined with no problems (if the subtraction gives say −1, the calculation will give 0, something like that). More precisely:

- the subtraction with a point on top indicates something like a normal subtraction, it saturates to zero when we get a negative value (not like a normal subtraction but defined only for natural numbers). Examples:

![Formula, read automatically: • 3 −4 = −1 ∉ℕ • 3 −.= 0](images/b4ca427c2556.webp)

- this is technically called “truncated subtraction”, as shown here

![Image on page 10, not described yet](images/d51d5449132a.webp)

You can see here it’s called *monus* (or also *cut-off subtraction* as evidenced by Cutland, p. 241). As you can see above, the function is primitive recursive and usually you put a point because you subtract from the highest value the lowest, so this ensures “it’s all good”.

2.1.6 How to prove the smn-theorem exercises

Here we have to prove there exists a total computable function which has a particular and defined domain/codomain or both of them.

- In this case, simply define a function of two parameters which is the combination of other computable functions (so, it will probably use minimalization and things like sign functions) - Use the smn-theorem definition to prove there exist an index capable of computation - Use domain and codomain accordingly substituting the right indexes

Specifically:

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
- Ws(x) = {x \| g(x, y) ↓} = prove you stay inside domain, getting the same value
- Es(x) = {g(x, y) \| x∈ℕ} = prove you stay inside codomain, getting the same value

In case you have Ek(n) and Wk(n) inside the function definition (just notation here, folks, the concept holds the same way, you simply have n in place of x):

- simply use a function f(n, x)
- by smn theorem, there is a total computable function k: ℕ→ℕ s. t. φk(n)(x) = f(n, x) ∀n, x∈ℕ - As observed above
- Ws(x) = {x \| f(n, x) ↓} = prove you stay inside domain, getting the same value
- Es(x) = {f(n, x) \| x∈ℕ} = prove you stay inside codomain, getting the same value 2.1.7 How to write non-computable functions

Consider this one to get the concrete idea. Such functions are always total, since they are always defined (basically, covered by all cases in function definition).

We have different choices to follow:

- diagonalization (subsection ahead)
- use a known non computable function, like χK
- conditions are dependent on exercise, here reported just as an example

![Formula, read automatically: f(x) = { 0, if x≤1 χK(x), otℎerwise](images/e0172550080f.webp)

- the general structure would be using χK somewhere, it can be both on positive/otherwise case
- sometimes, it happens that we use functions and subfunctions

![Formula, read automatically: θ(x) = {f(x), general condition (e. g. if x\< x0) ↑, otℎerwise](images/9af46496935e.webp)

![Formula, read automatically: f(x) = { θ(x), general condition (e. g. if x\< x0) value (e. g. 0, k), otℎerwise](images/f25a7bb511f6.webp)

- since the subfunction is finite, the function is too, and one can write it as a computable function 2.1.8 How to use diagonalization

This one is a direct consequence of the previous one.

The idea of these exercises is to build a function which itself is built to be different from every single other function of the same family, otherwise it is undefined.

Then, we have that the recursion of the function, say φx(x) ≠f(x), which happens because the domain is built to be different from every value. An example that puts this explicitly:

![Image on page 12, not described yet](images/c19dfaea4c0f.webp)

- In this case, consider the function are total
- So, they have to define and handle all cases by definition
- In this case, there are notable total non-computable functions; the function is built to differ from its own values by recursion
- We then say f(x) ≠φx(x) since this holds by construction (just use the problem conditions replacing f(x) with φx(x))

Consider (conditions are dependent on exercise, here reported just as an example):

![Formula, read automatically: g(x) = {φx(x) + 1, x∈Wx 0, otℎerwise](images/de398d12238f.webp)

More generally, it might be something like:

![Formula, read automatically: f(x) = {sometℎing involving φx, x∈Wx 0, otℎerwise (so, x∉Wx)](images/c315429212af.webp)

- Consider the following notable examples from the course:

![Image on page 13, not described yet](images/b428b874c74d.webp)

The book specifies the following over diagonalization:

![Image on page 13, not described yet](images/56ae88b4ff9e.webp)

Keep in mind that if you consider this one (quantification), this is universal and if one component is computable, also the other one is, because it is decidable.

TL; DR

- use K and χK
- use φx(x) in some form different by construction 2.1.9 How to prove decidability/semidecidability

In this case, we follow the definition, and we try to build a characteristic/semicharacteristic function, and we know respectively something is decidable/semidecidable. This kind of exercises basically refers to projection/structure theorem and usually involves building predicates in between them and prove those definitions while respecting the meaning of giving characteristic/semicharacteristic functions.

In such cases, projection theorem and structure theorem definitions and proofs come to help. Consider this correspondence (might seem obvious to you, but useful to know):

- recursive = decidable
- recursively enumerable = semidecidable

Consider also:

- structure says that starting from a semidecidable predicate, you build a semidecidable one such that it will terminate in a number of steps t
- projection says that starting from a semidecidable predicate, then you can apply the previous one and encode another semidecidable predicate 2.1.10 How to write computable functions

This is kinda hard to answer because there's no truly generic way to do this, but there are a lot of common situations.

For semicharacteristic functions the general approach is to write them as 1(μw. . . . ), and then you need to handle the ..., which you need to write as some sort of search where the condition is decidable/a total function. Writing such search/condition is the hardest part and also what the exercise is all about.

Initially you can write this condition using predicates (for example =, \>, that is not just functions) and introducing new variables whenever you have a condition in the form "there exists ..." (often this comes up with the number of steps, but not only in those cases).

When you're done you can start bundling all the variables in the w, for example if you used the variables y, t and k you can say that w= (y, t, k), then you can replace all the uses of those variables with (w)i where i is the index of those variables in w (in this case all the y\`s become (w)1\`, all the t\`s become (w)2\` and all the k\`s become (w)3\`.

What's important to remember here is to not duplicate variables (that is, each variable should be present in w only once, you should not have something like w= (y, t, y)) and that x should not be listed in w because it already exists as the function argument (it may also happen that you have a function with two parameters when using the SMN theorem, in that case you need to exclude both parameters from w).

For the sign functions, I think the most "mechanical" way to do it is to:

- replace every predicate with its characteristic function (H becomes χH for example). Remember that those are 1 when the predicate is true, 0 otherwise. Use the negated sign to make them 0 if true, 1 if false
- a= b becomes sg(\|a−b\|), which is 0 if true and 1 if false

![Formula, read automatically: - a\> b becomes sg(a − b) - a≥b becomes sg(a + 1 − b)](images/58f79f3f309e.webp)

- OR operations become multiplications
- AND operations become additions
- NOT operations become negated signs

In the end you get 0 if true and 1 if false, which is what you need to end the unbounded minimalization when the condition is true.

Other things:

![Image on page 15, not described yet](images/87140ca53ecd.webp)

- we use cut-off subtraction (or monus, as you can see here) to define values search and “something greater than something else”.
- we use the sign function (or negated sign) whenever we have something which depends on “greater/lesser” like before, but also can be either 1 or 0 (if first 1, second case 0, use sign, otherwise use negated sign).

Consider the examples of remainder function definition or bounded minimalisation:

![Image on page 15, not described yet](images/3b9c6f1b587c.webp)

![Image on page 15, not described yet](images/a7be830d491a.webp)

- decidable predicates have to be transformed into semicharacteristic functions, for example like:

![Image on page 15, not described yet](images/7f3f89635b7a.webp)

We define different cases:

![Image on page 15, not described yet](images/1e55de4d998e.webp)

- constants will be multiplied by their expression

![Image on page 15, not described yet](images/19c8155dd232.webp)

![Image on page 15, not described yet](images/b932613d46a3.webp)

- equalities become absolute values subtractions from right value to left value

![Image on page 15, not described yet](images/520f826f93ac.webp)

![Image on page 15, not described yet](images/c05f53331696.webp)

- “less than” becomes subtraction from bigger value to lesser value

![Image on page 15, not described yet](images/87fde638f26b.webp)

![Image on page 15, not described yet](images/5bd80751224c.webp)

Note that “less than” and not “less or equal then” (so, \< instead of ≤) is expressed via (+1), as follows:

![Image on page 16, not described yet](images/d0a6763b33b2.webp)

![Image on page 16, not described yet](images/96b8cedae73d.webp)

- “greater than” becomes subtraction between bigger value and lesser one as cutoff subtraction

![Image on page 16, not described yet](images/0db1d288fde3.webp)

- ∀ values smaller than another one require a minimum bound

![Image on page 16, not described yet](images/fc119e7b4822.webp)

![Image on page 16, not described yet](images/b7213f52a587.webp)

![Image on page 16, not described yet](images/46c7c15c6123.webp)

- we subtract 1 when we consider the effect of unbounded minimalisation, which can give 0 as you will see after these ones, considering predicates, like here, might be true (so give 1), we consider that in the writing

![Image on page 16, not described yet](images/bd65e5ed0c66.webp)

![Image on page 16, not described yet](images/f67972c5ddd3.webp)

![Image on page 16, not described yet](images/8b018a1ea824.webp)

2.1.11 What is that set K I always see?

That set is the halting set, so we are talking about this one specifically:

![Image on page 16, not described yet](images/5ad5d3a8cb9f.webp)

The set is recursively enumerable, since it can be written with a semicharacteristic function, but it is not recursive and so not computable.

We use this set with reduction from the set we have to this one; if proven correct, the set is not recursive.

Its complement, instead, so K is not r.e. and a reduction from this one proves your set is not r.e.

2.1.12 How to use the minimalisation

This is intended in words as: “I am looking for something”. This holds in two cases:

- the “normal use”, because you use partially recursive functions, you use *unbounded* minimalisation - in the case of primitive recursive functions, you have to use the *bounded* minimalisation

Look at the definition:

![Image on page 16, not described yet](images/8bde151af4d1.webp)

As you can see, the computation is always bounded, specifically in the range 0 ≤x≤f(x⃗, z). Unlike unbounded minimization, the bounded version is guaranteed to halt due to the restriction on the search range.

The unbounded minimalisation, instead, is similar to the last one but the search is not bounded, given the underlying function is not total, this operation is not guaranteed to halt for all inputs. Look at the following definition; the function might never halt and so might not never give the desired output.

![Image on page 17, not described yet](images/a35ad4d15669.webp)

We often use these ones to guarantee the desired function will terminate for sure, depending on the nature of said functions and cases to consider.

The broader class of partial recursive functions is defined by introducing an unbounded search operator. The use of this operator may result in a partial function, that is, a relation with at most one value for each argument but does not necessarily have any value for any argument. An equivalent definition states that a partial recursive function is one that can be computed by a Turing machine. A total recursive function is a partial recursive function that is defined for every input.

Consider oftentimes we use a “fake” minimalization, which means we minimize on a variable not present inside our set (so, for instance μz. (and z is not present) or μw) or instead do a “real” one when we look for “the smallest y compared to x” say for instance, so you have μy. (expression witℎ y and x) 2.1.13 What are those (w)1, (w)2… I see everywhere? (w)1, (w)2 are meant to be encoding in pairs and represent basically tuples – they are used to correctly replace w, z, y and variables like that *inside* minimalization operator. They exist basically because there is not a pair-minimizing operator. Nested minimalization doesn’t work either, because I would scroll the table first only on the columns and then only on the rows.

Basically, they are used to map x, y as projection elements to transform a predicate into a mathematical expression (coding a couple as an integer). Consider this example which extends what was written before; basically, we use this encoding to replace x, y, t (example taken from exercise 8.26 – one of the very few to make us understand because the process is clearly written – would love it if was always like that):

![Image on page 17, not described yet](images/3235699821ec.webp)

Usually, in other cases (but the encoding depends on the specific problem, remember):

![Formula, read automatically: - (w)1: y](images/20ee8432f33c.webp)

- (w)2:t (number of steps)

The introduction of their variables is explained at the end of the Universal Function lesson; basically, when we talk about the inverse function to determine if it terminates over input x in a defined number of steps, we might use the encoding in pairs π, but instead we use the exponent of the first prime number 1 and the exponent of the second prime number 2. So, we have:

![Image on page 18, not described yet](images/7c0b6b802654.webp)

Consider we do a minimalization on w on these ones given we are using the encoding with w letters.

Important: 95% of the cases, you are forced to use w encoding because you do not have π (which is the encoding in pairs as just said). So, if the exercises gives you π(x, y), use that instead. Check for reference exercise 8.52 (which can be used in 8.20) – both are using π.

From here, the predicate over index e, on input x, produces y in n steps. When we found w, we get x as first component. The encoding is not injective, but we don’t care about this: we only care it’s done in a defined number of steps, hence finitely described.

![Image on page 18, not described yet](images/44fa1df7f53b.webp)

2.1.14 What is that subscript 1 over function composition?

I simply mean (… )1 . It simply means “get the first component of such composition/minimalization, etc.” This is often used in semicharacteristic functions writing, but often it’s simply forgot, because it’s often implied by the reasoning of said writing.

![Image on page 18, not described yet](images/add6813ece79.webp)

For instance, the following are equivalent

![Image on page 18, not described yet](images/6b6939c6778f.webp)

and Baldan is not strict if you don’t put that 1.

2.1.15 What is the universal function and how to use it?

Consider this is always computable and one can say φx is computable for program e: ΨU(e, x⃗) = φek(x⃗) From what I got looking at the exercises solutions, it is a very limited case:

- basically, when you write semicharacteristic functions, so you are doing r.e./not r.e. exercises considering exercises with φx(x) inside the exercise definition, there is:

![Formula, read automatically: • scA(x) = (… − φx(x))](images/fe1be0a1ddc3.webp)

- you simply replace φx with ΨU(x, x)

![Formula, read automatically: • scA(x) = (… − ΨU(x, x))](images/f9bb8ec71f98.webp)

Consider also (to make you understand how to write this):

![Formula, read automatically: - φx(z) = ΨU(x, z) - φy(z) = ΨU(y, z)](images/5e8f5cd5c298.webp)

2.1.16 What are those S and H functions I see everywhere?

In this kind of exercises, there are also parts of proofs that use S and H function, never actually explained properly, apart from putting the puzzle pieces together, present but not in a straightforward way.

General form of semicharacteristic function writing:

![Formula, read automatically: H(x, y, t) ∧ S(x, y, z, t)](images/32e2b4f13c29.webp)

Syntax:

- S - function defined to stop in a defined number of steps
- S(x, y, z, t) is the usual form – constrain execution to x, depend on y and z, terminate in t steps
- When using the program code φe= f you can write
- S(e, x, y, t) – constrain execution to e, depend on x and y, terminate in t steps
- e is the code, x is the input, y is the output, t the number of steps
- This is also written as χS when expressed as semicharacteristic function and often it’s better, when writing the semicharacteristic functions, to pass to this form instead (so, from S to χS to transform it from predicate to function) – Baldan it’s not strict on this one
- H– this is the “halts” function, defining where the function will stop, specifically on which input and which output
- H(e, x, t) checks if e on input x terminates in t steps
- e is the code, x is the input, y is the output, t the number of steps
- The usual form of this one is H(x, x, y) used in the case of the halting set
- x is the code, x is the input, y the number of steps
- It’s often used in the case of K which means ¬H(x, x, y) holds (does not halt)
- This is also written as χH when expressed as semicharacteristic function when expressed as semicharacteristic function and often it’s better – see above

Nice explanation by this year tutor:

- The S function is almost the same as the H function, except it has an additional argument (the 3rd one) that constrains the output of the program execution
- That is, H(e, x, t) only checks if the program with index e on input x halts after t steps, while S(e, x, y, t) checks if the program with index e on input x halts with output y after t steps - You would use H when you only care whether a program halts or not, and S when you also care about its output
- the usual example is the inverse of a function, where you want to know whether there exists an input x such that f(x) = y, in which case you do care that the output is y

Found inside page 79 of notes their notation:

![Image on page 19, not described yet](images/377bd816ad7d.webp)

Also inside page 96 (a bit late I would say) – S should be uppercase there:

![Image on page 20, not described yet](images/849666d3e1ff.webp)

From what I investigated:

- if you have to express the fact the program halts or not (or you care about the input/domain), use the function H (useful especially when writing semicharacteristic functions)
- if you care about halting and the output, use S (so we are talking about the codomain - useful especially when writing semicharacteristic functions) 2.1.17 How to do recursive/r.e. exercises

For dummies:

- start to see if set is saturated
- usually if saturated, then not recursive, but can be r.e.
- if it is saturated, see also if it is r.e. (so, you can write a semicharacteristic function) - if it is r.e., check if recursive
- use Rice’s Theorem/halting set to prove it’s not
- 98% of the times sets are not recursive – apart from exercise 8.58, usually “cool proof but not real case” exercise to consider for this
- if it is not r.e. use Rice-Shapiro or negation of halting set
- if not r.e. then it is not recursive

Also consider all logical implications, written in detail later.

Longer explanation; two macro-cases:

- We use Rice-Shapiro (this usually happens with functions with definitions like Wx or Ex) and show the set is saturated, then show both the set and its complement are not r.e.
- Since they are not r.e., they are not recursive
- Basically we have at the same time a function which is defined but a finite subfunction which is not defined
- Conversely we have at the same time a function which is not defined but a finite subfunction which is defined
- On this arises the contradiction given by Rice’s theorem
- If we have a set r.e. (because we can write its semicharacteristic function)
- Then we have to use Rice’s Theorem to understand if it’s recursive or not - We use the reduction (see also what was written here) from the halting set (this happens for more “practical” cases, which happens when we have definitions that do not include domain/codomain)
- If a function can be reduced from K it is not recursive
- In this case, the function is assumed to terminate (so, you have H(x, x, y) terminating)
- Since the set is not recursive, the complement is not recursive or r.e.
- If a function can be reduced from K it is not r.e.
- In this case, the function is assumed to not terminate (so, you have ¬H(x, x, y))
- Since the set is not r.e., it is not recursive and also the same holds from the normal set, so not recursive or r.e.

We know a set is not saturated if there is y depending on x or f(x) ∈Wx/Ex

Practical observations:

- Exercises with only domain and codomain in the definition (so, Wx and Ex) always require the use of Rice-Shapiro
- Exercises with more normal definitions (like combination of y, x), something using φx or both of them, then it requires a reduction from K (or its complement)

How to use Rice-Shapiro correctly? Well, considering id as the identity (always defined for every natural number) and ∅ as the always undefined function (so, always undefined for every natural number).

- A is not r.e. (the cases are alternative between each other – so, if one holds, the other does not)
- We can have notable functions like id/∅∈A and a function θ∉A
- Where the subfunction needs to be defined by cases
- Other times we have f∈A (f is the original definition function) and θ∉A
- We can have id/∅∉A and a function θ∈A
- Same observation for finite subfunction
- Other times we have f∉A and θ∈A
- A is not r.e. (the cases are alternative between each other)
- We can have notable functions like id/∅∈A and a function θ∉A
- Where the subfunction needs to be defined by cases
- Other times we have f∈A (f is the original definition function) and θ∉A
- We can have id/∅∉A and a function θ∈A
- Same observation for finite subfunction
- Other times we have f∉A and θ∈A

A general schema coming from an old tutor:

![Image on page 21, not described yet](images/a1eee2aef5e4.webp)

![Image on page 22, not described yet](images/01233363774d.webp)

*2.1.17.1* *Rice-Shapiro*

- We use this one if A is saturated
- This usually happens when the exercises gives Wx, Ex or both of them

![Formula, read automatically: • A= {x ∈ℕ\| φx∈A} and A= {f \| … }](images/8491339ec3cd.webp)

- You replace Wx with dom(f) and Ex with cod(f)
- This way, we show A and A are not r.e.
- This may not always be the case; sometimes a set is saturated, but the set is r.e. (it means you can write a semicharacteristic function χA)
- In this case, if A is r.e. A is not r.e (hence not recursive)
- Conversely, if A is r.e., A not r.e. (hence not recursive)
- Applying the definition it means either:
- we have a function which is in the set but a finite subfunction not in the set
- we have a function which is not in the set but a finite subfunction which is in the set - Usually, we use id and ∅
- identity = defined for all natural numbers
- always undefined function = undefined for all natural numbers
- Sometimes, one can use the constant 1 function
- It usually works showing you have (as above, but replace f with a logically correlated function to the exercise definition of specified set)

![Formula, read automatically: • f∉A, but ∃θ finite, θ∈A • f∈A, but ∀θ finite, θ ∉A](images/160d6afd597f.webp)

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

![Formula, read automatically: ▪ for example e0 s. t. φe0 = id/1 or e1s. t. φe1 = ∅](images/7afbe5125c79.webp)

*2.1.17.2* *Reduction*

- We use this one if A is not recursive (K≤mA)
- usually something like g(x, y) = {y (or value), x∈K

![Formula, read automatically: ↑, otℎerwise](images/533eeb138d30.webp)

- a variant with the same meaning is g(x, y) = {1 (or value), x∈Wx

![Formula, read automatically: ↑, otℎerwise](images/773ca503ae3e.webp)

- it is computable and thus, by the smn theorem, we deduce that there is a total computable function s: ℕ→ℕ such that, for each x, y∈ℕ, g(x, y) = φs(x)(y)
- It can be shown to be the correct reduction function

![Formula, read automatically: • if x∈K, φs(x)(y) = g(x, y) = y (or value) ∀y∈ℕ. Therefore s(x) ∈Ws(x) = ℕ and φs(x)(s(x)) = s(x). Therefore, s(x) ∈A](images/7bbb94a18264.webp)

![Image on page 23, not described yet](images/15b63d26c1d8.webp)

- the function here is the value; if we had y2 it would have been (s(x))2

![Formula, read automatically: • if x∉K, φs(x)(y) = g(x, y) ↑∀ y∈N. Therefore s(x) ∉Ws(x) = ∅ and so s(x) ∉A](images/a550a664c808.webp)

- We can also use the complement of the same set to show it is not r.e. (K≤mA)
- usually something like g(x, y) = {y (or value), ¬H(x, x, y)

![Formula, read automatically: ↑, otℎerwise](images/38d34bc2e1a4.webp)

- this starts from a computable function, like g(x, y) = {1 (or value), x∈K

![Formula, read automatically: ↑, otℎerwise](images/29b2364e2cfc.webp)

- it is computable since we have g(x, y) = value∗scK(x) and thus, by the smn theorem, we deduce that there is a total computable function s: ℕ→ℕ such that, for each x, y∈ℕ,

![Formula, read automatically: g(x, y) = φs(x)(y)](images/9ac8f7cdbe46.webp)

The problem is that the reduction may not work for cases x ∉K =\> f(x) not in the set, since g(x, y) may still have some values in the domain/codomain before it starts to always diverge, and those may be enough to satisfy the set’s requirements.

- It can be shown to be the correct reduction function
- if x∈K, φs(x)(y) = g(x, y) = y (or value) ∀y∈ℕ. Also, we can say H(x, x, y) is false ∀y∈ℕ. Therefore s(x) ∈Ws(x) = ℕ and φs(x)(s(x)) = s(x). Therefore, s(x) ∈A
- if x∉K, φs(x)(y) = g(x, y) ↑∀ y∈N. Also, we can say H(x, x, y) is true ∀y∈ℕ

![Formula, read automatically: Therefore s(x) ∉Ws(x) = ∅ and so s(x) ∉A](images/730042c2ca49.webp)

- If this reduction from complement holds, A is not r.e.
- It can also happen K ≤mA and so A is not r.e.
- If both are valid (so K≤mA and K ≤mA), both sets (A, A) are not r.e.

Some logical implications I had also written in another subsection:

- Any recursive set is also recursively enumerable
- A set is recursive iff the set and its complement are r.e.
- If a set is not r.e. then is not recursive
- A set is not recursive when a reduction from the halting set (K) works
- A set is r.e. if one can write the semicharacteristic function, which is computable
- A set can be shown to be not r.e. using a reduction from halting set complement (K) or via Rice- Shapiro
- Usually, if a set is r.e., the complement is not r.e. (this depends on the problem conditions) hence not recursive (otherwise, they would be both recursive hence r.e.)
- If a set is saturated, then it is not recursive (can be shown via Rice’s theorem)
- If a function does not terminate, we argue ¬H(x, x, y) otherwise it terminates so H(x, x, y)

Some from reading the book:

- An infinite set is recursive iff it is the range of a total increasing computable function i.e. if it can be recursively enumerated in increasing order 2.1.18 How to write the negated sets

In Rice-Shapiro exercises, it’s useful to write the negated sets to actually understand the track to follow. Remember the following rules (they come from logic, so consider this and De Morgan laws to be precise):

- ∃ becomes ∀
- ∀ becomes ∃
- ∧ becomes →

All other obvious ones regard: = becomes ≠, \> becomes \< etc. Consider as examples:

![Image on page 24, not described yet](images/b4037b50d0ca.webp)

![Image on page 24, not described yet](images/04460bef0952.webp)

![Image on page 24, not described yet](images/32dff2a369f3.webp)

2.1.19 How to do the Second Recursion Theorem exercises

The process here is fairly simple:

- you state the theorem
- you define a function of two arguments which is computable
- by the smn-theorem, this works (simply write its definition)
- by the second recursion theorem, there exists only a single index on which this holds - use the second recursion theorem definition substituting e inside the function definition

Here you have two cases:

- use the theorem to prove there exist a single index respecting a problem definition - use the theorem to prove a function is not computable
- use the theorem to prove a function is total
- use the theorem to prove the set is not saturated

In all three cases previously written, just to what was written above and

- if the function was not computable or total to begin with, with the second recursion theorem, any possible index won’t be inside the domain or just will not be defined
- if the function is total or there exists a single index, simply substitute e in place of x inside the function definition and call it a day

For the fourth case (set not saturated):

- everything is the same, just change the conclusions
- Given any e′ ≠e and such φe′ = φe, we have that f(e′) ≠f(e) and so (after proving that on the exercise definition), e′ ∉A/C
- where A is the set, other times there is calligraphic C to represent the class of computable functions *2.1.19.1* *Show there exist an index s.t. function is total/computable*
- Give the theorem definition
- Give a function of two arguments g(x, y) for instance defined by cases
- case for the normal condition
- case for otherwise
- Since it is defined by cases, it's computable (since it is total, holds)
- By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) - By the Second Recursion Theorem, there exists e∈ℕ such that φe= φs(e)
- You use the function previously defined and replace g(x, y) with φe(y) = φs(e)(y) = g(e, y)
- inside the function, replace x with e
- You conclude since you fixed the point in which all the condition you posed hold *2.1.19.2* *Show there exist an index s.t. function is not computable*
- Give the theorem definition
- Note the function is computable but it is usually total, so you have say φx≠φℎ(x)
- By the Second Recursion Theorem, there exists e∈ℕ such that φe≠φs(e)
- So, the original function cannot be computable *2.1.19.3* *Show that a set A is not saturated*
- Give the theorem definition
- Give a function of two arguments g(x, y) for instance defined by cases
- case for the normal condition
- case for otherwise
- Since it is defined by cases, it's computable
- By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) - By the Second Recursion Theorem, there exists e such that φe= φs(e)
- You use the function previously defined and replace g(x, y) with φe(y) = φs(e)(y) = g(e, y)
- inside the function, replace x with e
- Now, just take e′ ≠e such that φe′ = φe (which exists since there are infinitely many indices for the same computable function)
- So, we have e in A and e′ ∉A So, A is not saturated

#### 2.2 SWISS KNIFE OF PRACTICAL DEFINITIONS

2.2.1 Totality and diagonalization

Total = defined for all natural numbers (*all set*), assigning a unique element to each output from input - A function is total if it’s defined for cases and returns an output for every single possible input (covers all possibilities, in other terms) – so, a function by cases is total by construction - Technically, a function is total when f is defined for every input on set X

- Diagonalization here is a powerful tool
- We can use diagonalization to make a partial computable function that differs from every total computable function
- It states that there are sets where you can’t list all of their members sequentially. It assumes to have an infinite list of elements, which can’t be because the underlying thing is total
- If a list of a set of these strings exists…
- …then there also exists a string that is not in the list
- Given it does not happen, there is the contradiction: the function is total, but you find a value which is not on the list, while being defined for all values
- Tl;dr – use φx(x) as this section specifies

Partial: defined *only on a subset* of a specified set. Consider a partial function from x to y, this will assign at most one element of y to every element of x

Computable = when referred to a specific model of computation (usually Turing Machines, here also URM machines). Recall the definition given here:

- A computable problem/function is one where the steps of computation are precisely defined and execution of the algorithm will always terminate in a finite number of steps, yielding a well-defined output.
- Examples of computable problems include addition, multiplication, exponentiation for integer inputs, as well as problems like determining if a number is prime or solving linear equations - all of which can be solved by unambiguous, terminating algorithms.
- In contrast, problems like the halting problem are not computable as there is no single algorithm that can correctly determine the behavior of all programs in a finite number of steps.

2.2.2 Minimalization

Minimalization is the process of finding the smallest value that satisfies a given property within a certain range or domain. In the context of computability theory, minimization often involves searching for the smallest input that makes a specific function output. Integrate this section with this one.

We use the so called μ-operator, denotes as μy, can be either unbounded or bounded. In the unbounded form, it searches for the least natural number y such that a given predicate R(y, x1, . . . , xk) holds. The bounded form, as described by Kleene, involves finding the least y\< z s. t. R(y) with appropriate conditions.

Let’s clarify the differences between bounded and unbounded minimalization.

- unbounded

The unbounded minimization of a partial computable function φ(x, y) with respect to y searches for the smallest y s.t. φ(x, y) = 0 (0 in the context of this example, keep in mind). If such y exists, the function returns that value, otherwise it doesn’t halt.

![Formula, read automatically: In formula: μy\[φ(x, y) = 0\]](images/be706f5f6128.webp)

- bounded

The bounded minimization of a partial computable function φ(x, y) with respect to y searches for the smallest y less than or equal to k s.t. φ(x, y) = 0. If such y exists, the function returns that value, otherwise it doesn’t halt.

![Formula, read automatically: In formula: μy≤k\[φ(x, y)\] = 0](images/2292c824ca0c.webp)

2.2.3 Why do we need to focus this much on Ackermann Function?

It is never required inside the exercises, but it’s fundamental for many things:

- we need an order of elements, at least partial
- by induction, this can be proven to be defined on more elements respecting a specific property, becoming well-founded
- for loops (bounded minimalization/PR definitions) cannot be general, given there are also non total functions and there while loops (unbounded minimalization) is needed

At the end of the day:

- To be able to define all total functions you also need minimalization: otherwise, some functions might be too powerful to express traditionally, like happens here.

Consider this one:

- We can't do unbounded loops with only composition and primitive recursion b/c composition is necessarily finite and primitive recursion "counts down" as it were, to the base case.
- In other words, when we use primitive recursion we must specify a base case (usually when y = 0) and a "demoting case", that is, a case that starts with y′ and ends with y (when y ! = 0).
- This clearly describes a bounded loop - yet in order to compute all the functions that Turing machines can compute, we must be allowed to execute unbounded loops
- in a sense, we need to be able to ask questions that may or may not have any answer (we need to be able to run our program forever, since we know not where the answer lies –

![Formula, read automatically: f(0), f(1), f(2), f(3), etc..)](images/a45e3e883418.webp)

- This is what minimization seems to get us - since it asks the question - "At what point does the function f return 0 for some inputs x1, . . . , xn?" - even though the function may never return 0 for that input.
- The quintessential example of a function which is not definable without minimization is the Ackermann function 2.2.4 Recursiveness and types
- recursive: A set is recursive if it can be computed in a finite amount of time/number of steps
- Concretely, it means the characteristic function (gives 1 or 0) is computable
- In function terms, it simply means we have a function giving 1 or 0 with letter “chi” (χ)

![Formula, read automatically: χA= { 1, x∈A 0, otℎerwise](images/c2f1c2ee8f86.webp)

- Consider recursive is a subset of recursively enumerable, which means that recursive first depends on the fact the set is r.e. or not (so check that first)
- primitive recursive: A function is primitive recursive if it can be obtained from basic initial functions through a finite number of applications of certain predefined recursion schemes.
- According to a useful practical definition here:
- any function you can write where the only loops are those of the form

![Formula, read automatically: • "for i= 1 to n do . .."](images/9873f98c80d8.webp)

- Here n is fixed in advance (before the loop starts), and you cannot (explicitly) change i nor n inside the loop. So the number of times the loop executes is determined in advance. These conditions make infinite loops impossible.
- In other terms:
- A simplified answer is that primitive recursive functions are those which are defined in terms of other primitive recursive functions, and recursion on the structure of natural numbers.
- Primitive recursive functions are a (mathematician's) natural response to the halting problem, by stripping away the power to do arbitrary unbounded self-recursion (because you can define a function *recursively going only on function you decide yourself, not out of* *all the possible ones present out there*) – this reasoning and phrasing comes from here

A good enough distinction from here:

- *Primitive recursive* functions are those that can be computed (from the trivial initial functions) by using *for* loops as the basic programming structure.

There are *bounded* loops \[we know as we enter how many cycles to execute\]. We can, though, nest them one inside the other, and chain together such nested loops. 'For loops' correspond to definitions by primitive recursion.

- *Recursive* functions are those that can be computed (from the trivial initial functions) by using *for* *loops* and/or *do until* loops.

'Do until' loops involve *unbounded* searches until some condition is satisfied \[as we enter the loop, we don't know how many times we will need to cycle around\], so correspond to definitions by minimization.

- partial recursive: A function is partial recursive is if it can be built up in finitely many steps from the basic functions by use of the operations of composition, primitive recursion and minimization.
- In other words, the function might be undefined (or "partial") for certain inputs. The set of partial recursive functions includes both recursive and primitive recursive functions
- Again: this one include minimalisation, while primitive recursive functions do not.

2.2.5 Recursively enumerable and enumeration

- enumeration: An enumeration is a listing or indexing of elements of a set in some order. It provides a way to iterate through all elements of the set one by one.
- recursively enumerable: A set is recursively enumerable if we can enumerate recursively the number of steps (which means “sometimes” we find a function terminating/TMs accepting the language)
- Concretely, it means its semicharacteristic function is computable (so, it’s a superset of recursive) and mean
- The semicharacteristic function is a partial function that indicates membership in the set for certain elements but may not provide information for others.
- Usually we write:

![Formula, read automatically: scA(x) = {1, x∈A ↑, otℎerwise](images/160f68359819.webp)

Quoting Wikipedia, “for these sets, it is only required that there is an algorithm that correctly decides when a number *is* in the set; the algorithm may give no answer (but not the wrong answer) for numbers not in the set”. So you see that:

- we can list the elements, so we are able to describe recursively a set
- but not always this set ends
- it may happen *on a finite set of indices* and not for the other – meaning of saturated

Precisely, on the recursive/r.e. nature some logical implications:

- Any recursive set is also recursively enumerable
- A set is recursive iff the set and its complement are r.e.
- If a set is not r.e. then is not recursive
- A set is not recursive when a reduction from the halting set (K) works
- A set is r.e. if one can write the semicharacteristic function, which is computable
- A set can be shown to be not r.e. using a reduction from halting set complement (K) or via Rice- Shapiro
- Usually, if a set is r.e., the complement is not r.e. (this depends on the problem conditions) hence not recursive (otherwise, they would be both recursive hence r.e.)
- If a set is saturated, then it is not recursive (can be shown via Rice’s theorem)
- If a function does not terminate, we argue ¬H(x, x, y) otherwise it terminates so H(x, x, y)

Some from reading the book:

- An infinite set is recursive iff it is the range of a total increasing computable function i.e. if it can be recursively enumerated in increasing order 2.2.6 Decidability and Semidecidability
- decidable: A predicate is decidable if its characteristic function is (URM) computable (and so it is total)
- Concretely, it means there is a characteristic function like the following for a predicate:

![Image on page 31, not described yet](images/d196c16c6ae1.webp)

- If you look better at this, you will see it’s something like the recursive set case - semidecidable: A predicate is semidecidable if and only if the predicate is r.e. – so there is a semicharacteristic function for that
- In other words, a set is recursively enumerable if there is an algorithm that can list its elements, though this algorithm might not halt for elements not in the set
- Concretely, you will see this is similar to the recursively enumerable case

![Image on page 31, not described yet](images/29d9665aa1fd.webp)

Of a set, such that there is a deterministic algorithm such that if an element is a member of the set, the algorithm halts with the result "positive", and if an element is not a member of the set, the algorithm does not halt, or if it does, then with the result "negative".

- saturated: A subset A⊆ℕ is considered saturated or extensional if for every pair of natural numbers m and n, if m belongs to A and the functions represented by the programs φm and φn are equal, then n must also belong to A.
- In simpler terms, this definition asserts that if a program with a specific property is part of the set, then all programs that compute the same function must also be part of the set.
- This notion is essential to try to use Rice-Shapiro 2.2.7 Functionals and Fixed Points
- functional: A functional (also called “operator”) is a total function Φ: F(ℕk) →F(ℕℎ) (considering F is the set of all the functions and the others are the arguments and the indices of the k arguments)
- A functional has to be effective, given both input and output can be infinite
- They calculate in finite time using only a finite part of the input function (according to Cutland book definition)
- In general, a *functional type*, in which a function takes in input a function of same type and gives as output another function of same type
- To do this, we introduce the concept of recursive functionals
- A functional Φ: F(ℕk) →F(ℕℎ) is recursive if there is a total computable function

![Formula, read automatically: φ: ℕℎ+1 →ℕ s. t. ∀ f∈F(ℕk) ∀x⃗∈ℕℎ Φ(f)(x⃗) = y iff tℎere exists θ⊆f s. t. φ(θ̃, x⃗) = y](images/bfb11a01f9a0.webp)

- In simpler terms, recursive functionals essentially produce outputs of the same type as a finite part of the input function, acting as both input and output themselves.
- fixed point: A function is a fixed point/fixpoint of a functional Φ (a function which is not changed from the transformation and is an element mapped to itself by the function) , i.e. f: ℕ→

![Formula, read automatically: ℕ s. t. Φ(f) = f.](images/c2fe421d1ea1.webp)

- Looking here, a fixed point x in a set X s.t. x∈X is a fixed point with a map to itself such

![Formula, read automatically: that f(x) = x.](images/dcb1aa2c7004.webp)

#### 2.3 SYMBOLS AND ACRONYMS

First thing first:

- Inside “notes.pdf” on Moodle, you will often find the subtraction with a point, something like −.

What does this mean (because never explicitly told, not even by the book)? This represent a subtraction which *will never give you negative results*, so it’s always positive and well-defined with no problems (if the subtraction gives say −1, the calculation will give 0, something like that). More precisely:

- the subtraction with a point on top indicates something like a normal subtraction, it saturates to zero when we get a negative value (not like a normal subtraction but defined only for natural numbers). Examples:

![Formula, read automatically: • 3 −4 = −1 ∉ℕ • 3 −.= 0](images/b4ca427c2556.webp)

- this is technically called “truncated subtraction”, as shown here

![Image on page 32, not described yet](images/a12b2db3ed23.webp)

You can see here it’s called *monus* (or also *cut-off subtraction* as evidenced by Cutland, p. 241) Just to pinpoint in grammar:

- according to the English language, minimalization, better minimization, it’s the right term. Here, both the book and the notes use the “s” writing (minimalisation), which is less correct in English. Both are used here, mainly the first one being more correct (at least from what I found myself).

Continuing with other explanations:

- (… )1: when you see an expression like this, with a 1 as a subscript (it doesn’t matter what’s inside), means “projection on the first component of the computation”, which in other words means “take the output from the first register” and will always hold as such for the other ones given it is defined.
- ↑ (does not terminate/halt)
- ↓ (terminates/halts)

The symbol specifies the end of a proof.

![Image on page 33, not described yet](images/3d93bbe7b8aa.webp)

Moving on:

- ∈ = inside a set
- ∉ = not inside a set
- s. t. or the pipe sign \| = such that (“tale che” in italiano)
- ≡ = congruent to
- ∑ = sum of all things / ∏ = product of all things
- ¬ = negation
- ∘ = composition
- ≤m = reduction (simplification hence usage of smn-theorem for parametrize) of function of left of the symbol to the one on the right
- ⊆ = For a given set B, the set A is a subset of B if every element that is in A is also in B. This is denoted by A ⊆ B
- x⃗ = vector of inputs for a given function (which means we take them all and apply projection), so we have all of the inputs on a possible computation
- γ: effective bijective enumeration of set of all programs
- π: encoding in pairs of natural numbers (n-tuples defined by recursion)

Just to clarify:

- Set Intersection (∩):

The intersection of two sets A and B, denoted A ∩ B, contains only the elements that are common to both sets A and B.

It "filters out" elements that are not in both sets.

Examples:

```
{1, 2, 3} ∩ {2, 3, 4} = {2, 3}
{a, b} ∩ {b, c} = {b}
```

- Set Union (∪):

The union of two sets A and B, denoted A ∪ B, contains all elements that are in either set A or set B or both.

It combines the elements of both sets without removing any.

Examples:

```
{1, 2, 3} ∪ {2, 3, 4} = {1, 2, 3, 4}
{a, b} ∪ {b, c} = {a, b, c}
```

So we can describe in symbols:

- ∨ = or
- ∧ = and

Continuing with other symbols:

#### -  ↦ = maps to

2.3.1 URM Machines Symbols

- *zero* Z(n), which sets the content of register Rn to zero: rn←0
- *successor* S(n), which increments by 1 the content of register Rn: rn←rn+ 1
- *transfer* T(m, n), which transfers the content of register Rm into Rn, which Rm staying untouched:

![Formula, read automatically: rn←rm](images/a425c7a632ea.webp)

- *conditional jump*: J(m, n, t), which compares the content of register Rm and Rn, so:
- if rm= rn then jumps to It (jumps to t-th instruction)
- otherwise, it will continue with the next instruction
- Uik: projection

The jump actually does many things:

- J(1,1, SUB) = it’s a jump on a subroutine, which you can define, to encode further instructions of a machine
- J(1,1, END) = jumps to the end of program

Other ones to note (considering a URM program P):

- l(P) = program length/number of instructions
- ρ(P) = largest register index (the letter is “rho”) 2.3.2 General Functions and Notation
- μ: minimalization (there is a “point” (.) between μ and bounded function)
- It uses a random w to only prove the minimalization argument for which the expression is less than w thanks to μ
- sg: sign function (used to represent a binary condition, usually something you don’t want to become zero)
- sg (negative sign function, same for binary, opposite of the last one)

The two “sign functions” are often used to properly represent all the possible combinations of computation when dealing with a defined function. It means we usually consider “binarily” the cases we have; if we have two cases, for example, we use sign or negated sign “to represent f(x) subtracted from the other case in the expression”, hence representing it is computable otherwise. Often it is used with minimalization.

- qt: quotient function)
- φx : primitive recursive k−ary function given by the x−tℎ step of enumeration, so it can be different from the function (so, subinputs over following computations of a function). Usually, this is useful for diagonalization arguments, which is different from f(x)
- rm: remainder, will give 1 if the division does not have an null remainder, 0 otherwise)

Many times you will find these ones, not so often explicitly told:

- Wx: function domain
- Letter W *probably* stands for *writable*, so it is possible to write down all the inputs for which the function is defined)
- Ex : image of a function (aka, all the function outputs or the values in the codomain – the first definition is less math-like and more human-like, I’d say, but let’s try to be precise)
- remember the codomain is also written as cod(f), where f is a function
- remember also the image can be written as img(f)
- Letter E *probably* stands for *enumerable* because it is possible to enumerate all the outputs that the function can produce.

Specifically, we can precise that:

- image, codomain is always N if we use the classical convention
- codomain = target set and image = set of images of domain elements
- E is the image while the codomain is N

Other notable ones:

- π(x, y): a pairing function
- γ: program coding

One thing important to remember is that (may seem confusing, but all cases are listed thoroughly):

- If you have *computable* functions and perform *computable* operations (addition, multiplication, composition of computable functions), the result is always *computable*.
- If you have *computable* elements but perform operations that involve *non-computable functions*, the result may be non-computable.
- If you have *non-computable* elements but perform *computable* operations, the result can be either computable or non-computable, depending on the specific nature of the non-computable elements.
- In the specific case of functions, if you combine a *computable* function with a *non-* *computable* function through a *computable* operation, the result is *computable*.
- However, if you combine a *computable* function with a *non-computable* function through a *non-computable* operation, the result may be *non-computable*.
- If both elements and operations involved are *non-computable*, the result is typically *non-* *computable*. Non-computability tends to propagate, and complex interactions may lead to undecidable or incomputable outcomes.

2.3.3 Sets, Predicates and Characteristic Functions

- Pℛ = set of primitive recursive functions (useful in the dedicated exercises and with specific properties specified here)
- K = halting function set (we can have its complement K)
- if a set reduces to K is r.e. (but not recursive)
- if a set reduces to K is not r.e. (also not recursive)

![Image on page 36, not described yet](images/9cf2fb2c3f10.webp)

- A = decidable predicate (many other times, simply a set, which can also be B)
- consider many times we need to write the negated set, useful for recursiveness exercises

Other notable sets: ℙ - set of even numbers, Pr set of prime numbers

- Q(x1, … xk): k-ary predicate
- Sometimes you will find A which is the *set of computable functions* (called “calligraphic A”)
- many times in this file, will be written as A and the normal set as A
- this was because I discovered late the solution of calligraphic A (bear with me, given the quality of file)
- Similarly, you will find C (definable normally as “calligraphic C”) which represents the *class of* *computable functions*
- Similarly, you will find ℱ (definable normally as “calligraphic F”) which represents the *set of all* *functions* (possibly not computable)
- χK: characteristic function of the halting set, which is 1 if input halts (n∈K), 0 otherwise) - Greek letter here is “chi” (the strange X here)
- χA: characteristic function of set A which is 1 if input ∈A), 0 otherwise)
- scA: semi-characteristic function (0/1 cases) of a predicate
- if the semicharacteristic function is decidable, the function is semidecidable - ΨU: universal function (Greek letter is “Psi”)
- it is usually of two arguments: e (program) and x⃗ (input arguments)
- it is generally used when there is a fixed index for the function or a fixed input
- in many cases, it simply substitutes φx(x) as ΨU(x, x) (as written here)
- 1: characteristic function, seen also in LaTeX as \\mathbb{1} (for your reference)
- both in Moodle notes and here is used the bold notation, for easiness of use
- Over functions, you will see many times combinations of binary function which are trying to express the binary conditions, as you can see by the following example. In this case, it can be read as “all the possible combinations thanks to which in can be either 1 or 0” - θ: finite subfunction
- used in Rice-Shapiro context to show there is at least one part which has properties the rest of the considered set does not have
- e: index of computation for functions (also called many times simply “program”)
- φe = partial recursion over the specific index
- usually, it is used inside the Second Recursion Theorem exercises or simply to compose function by compositions (so, f= φe and then you write f(x) as the combination of tuples with e as index)

In Rice-Shapiro exercises, the following functions are often used:

- id (identity function)
- it used usually for the normal version of set to show for every natural number the finite subfunction does not respect the conditions of the specified set and is not inside of it
- this holds because it is defined for every natural number
- it has finite indices hence finite programs calculating it
- a subvariant sometimes used is id(x), so you can define a subfunction, like constant 1 or constant 0
- ∅ (always undefined function – same symbol as empty set)
- it is used usually inside the complement of set to show the finite subfunction does not respect the conditions of the complement and is not inside the set
- it has infinite indices hence infinite programs calculating it
- this holds because it is not defined for any natural number

Inside last part of notes, there is:

- Φ (uppercase phi), which represents a functional
- fΦ, which represents a least fixed point 2.3.4 All book notations

Just because I am a good person, I compiled every notation here stole by courtesy of Cutland book.

![Image on page 38, not described yet](images/71db19a7d07b.webp)

![Image on page 38, not described yet](images/553f856ece10.webp)

![Image on page 38, not described yet](images/f70d7ee8c9d4.webp)

![Image on page 39, not described yet](images/334183f94fdb.webp)

![Image on page 39, not described yet](images/1b9a815374a9.webp)

#### 2.4 SWISS KNIFE OF USEFUL THEORETICAL DEFINITIONS

You don’t need all the definitions to know here – e.g. computable function, URM machine/URM- Computable/Myhill theorem/First Recursion theorem/finite function one are here for clarification. The other ones actually came out in exercises or exams. Each one will be clarified concretely and by the point of view of the specific exercise in which it is used.

2.4.1 Computable function

![Image on page 40, not described yet](images/01b0de07275b.webp)

2.4.2 URM-Machine

A URM-machine formalizes the notion of computable function by using an abstract machine called URMmachine (Unlimited Register Machine) which computes instructions effectively and finitarily thanks to the Church-Turing thesis. It has:

- unbounded memory that consists of an infinite sequence of registers, each of which can store a natural number
- a computing agent capable of executing an URM program
- a URM program, i.e. a finite sequence of instructions that can “locally” alter the configuration of the URM

It has different instructions:

- *zero* Z(n), which sets the content of register Rn to zero: rn←0
- *successor* S(n), which increments by 1 the content of register Rn: rn←rn+ 1
- *transfer* T(m, n), which transfers the content of register Rm into Rn, which Rm staying untouched:

![Formula, read automatically: rn←rm](images/57887659a122.webp)

- *conditional jump*: J(m, n, t), which compares the content of register Rm and Rn, so:
- if rm= rn then jumps to It (jumps to t-th instruction)
- otherwise, it will continue with the next instruction 2.4.3 URM-Computable function

![Image on page 40, not described yet](images/0e1b0f77b275.webp)

2.4.4 Reduction

![Image on page 40, not described yet](images/aab719cdc52e.webp)

More concisely:

![Image on page 40, not described yet](images/60951f4b6ad0.webp)

Usually, we use these reductions:

- K≤mA: to prove a set is not recursive
- K≤mA: to prove a set is not r.e.

Why do we care?

Usually, we use K (also, respectively K) which is not a recursive set (respectively not r.e.), and we show A is not recursive (respectively not r.e)

How to use it

We write a function of two arguments which basically goes on like this:

- if x∈K, it means there is a function of two arguments defined by cases
- its positive case will be x∈K or H(x, x, y) (meaning it halts)
- its negative case will be otherwise

The function is computable, given it can be written as the composition of computable functions or just the product/composition of scK (semicharacteristic function which gives 1 or 0) and f.

Use the smn-theorem proving there exists s: ℕ→ℕ total and computable s.t. f(x, y) = φs(x)(y) ∀x, y∈ℕ and so K≤mA.

- if x∈K, we will have the positive case, so the domain will usually be the natural set and conditions/indices will be respected, hence s(x) ∈A
- if x∉K we will have ↑ and the domain will be the empty set, so indices/conditions will not be define, hence s(x) ∉A 2.4.5 Recursive Set

![Image on page 41, not described yet](images/6f01c2ceeac9.webp)

Also, remember, in words:

- A set is recursive if it can be expressed finitely and totally by cases and holds a trivial property
- if the property is not trivial, it's not recursive
- Specifically, a set is recursive because it is finite 2.4.6 Recursively Enumerable Set

![Image on page 41, not described yet](images/3e5b82429a81.webp)

Specifically:

- A set is r.e. if I can check a property on a finite number of points
- A set is not r.e. if I have to check the property on an infinite number of points

If I am able to determine the property finitely because there are values “which I can search and find”, then I use and write a semicharacteristic function.

2.4.7 Decidable Predicate

![Image on page 42, not described yet](images/3a5ff14704c3.webp)

The correspondence for functions is the recursive case.

2.4.8 Bounded Minimalisation

![Image on page 42, not described yet](images/58b330f86f21.webp)

2.4.9 Unbounded Minimalisation

![Image on page 42, not described yet](images/899d65988a0e.webp)

2.4.10 Semi-decidable predicate

![Image on page 42, not described yet](images/3c93cc043640.webp)

Again:

- If I am able to determine the property finitely because there are values “which I can search and find”, then I use and write a semicharacteristic function

The correspondence for functions is the recursively enumerable (r.e.) case.

2.4.11 Partially recursive functions

![Image on page 43, not described yet](images/14cbcea335cf.webp)

2.4.12 Primitive Recursive Functions

Definition

The general one is:

![Image on page 43, not described yet](images/39edd8ff3f84.webp)

The one to use in the exam is:

![Image on page 43, not described yet](images/0dcb9ed475d1.webp)

A shorter one from an exam (I don’t exactly know how precise you should be, this here is just for logical reference, given it was as said inside of one):

![Image on page 43, not described yet](images/9eb059eeb716.webp)

2.4.13 Smn-Theorem

Definition

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/88c4a1d8da29.webp)

What does it mean

It means that, whatever the exercise and the argument, we are parametrizing the function “to get where we want”. Concretely, this uses a function of two parameters thanks to which we are proving some conditions. Consider this as an intermediate to get to other things and it’s used everywhere.

The smn-theorem states that given a function g(x, y) which is computable, there exists a total and computable function s such that φs(x)(y) = g(x, y), basically "fixing" the first argument of g – usually, we fix x in favor of y. It's like partially applying an argument to a function. This is generalized over m, n tuples for x, y.

Usually, you use it to create a reduction function by first finding an appropriate g(x, y) and then using the smn-theorem to say that there exists the previously cited function s, which is also the reduction function. The difficult part is finding the appropriate function g(x, y), then the application of the smn-theorem is always the same (so, finding a “mapping function” computable, then parametrize and showing it is).

Note there is the simplified version of said theorem here (we refer to the definition present above anyway) The Cutland book says: “The smn theorem is often useful in reducing x∈Wx to other problems”.

2.4.14 Structure Theorem

Definition

Let P(x⃗) ⊆ℕk a predicate. Then P(x⃗) is semidecidable iff there is a dedicable predicate Q(t, x⃗) ⊆ℕk+1

![Formula, read automatically: s.t. P(x⃗) = ∃t. Q(t, x⃗)](images/7a37cf5e1212.webp)

![Image on page 45, not described yet](images/e7c36ca677e7.webp)

Note: in the “notes.pdf” the predicate is written as “decidable”, but prof. says it’s semidecidable like written here. Keep this in mind.

Why do we care

It’s often asked in the oral exam; you need this theorem to show the second one (projection).

This reasoning is useful inside theoretical exercises about decidability/semidecidability because it’s literally the same reasoning, reported here for the sake of completeness.

![Image on page 45, not described yet](images/abf612e2672a.webp)

The converse does not hold, for example P(x⃗, y) ≡(x∈Wx) ∃x. P(x, y⃗)

Alternatively:

![Formula, read automatically: - P(x, y) ≡(y= 1) ∧(x∉Wx)Q(y) ≡∃x. P(x, y) ≡(y= 1)](images/9a5fd03d253a.webp)

- Suppose P(x, y) holds if ϕx(x) ↑, P(x, y) non-semi-decidable, otherwise K would be r.e.. We know there are programs inside K, e.g. the ones calculating the always undefined function, but then ∃x. P(x⃗, y) always holds and so it would always be inevitably undecidable 2.4.15 Projection Theorem

Definition

![Image on page 46, not described yet](images/d9281e849c54.webp)

Why do we care

It’s often asked in the oral exam.

This reasoning is useful inside theoretical exercises about decidability/semidecidability because it’s literally the same reasoning, reported here for the sake of completeness.

*Proof*

Let P(x, y⃗) ⊆ℕk+1 semi-decidable. Hence, by the structure theorem, there is Q(t, x, y⃗) ⊆ℕk+2 decidable

![Formula, read automatically: s.t. P(x, y⃗) ≡∃t. Q(t, x, y⃗).](images/259fdf65f1c9.webp)

![Formula, read automatically: Now R(y⃗) ≡∃x. P(x, y⃗) ≡∃x. ∃t. Q(t, x, y⃗) ≡∃w. Q((w)1, (w)2, y⃗) is decidable.](images/2005aee4945a.webp)

Hence, R is the existential quantification of a decidable predicate and by the structure theorem is semidecidable.

2.4.16 Saturated set

![Image on page 46, not described yet](images/5b8b69fed0e4.webp)

- A set is saturated if it describes non trivial properties or if it contains/regards properties of functions – it means that, taking two indices of a computation, not always they would have to compute the same property, so it is non-trivial (I think in words this gives you the idea, thank me later)
- Conversely, is not saturated if it does not regard a property of a function 2.4.17 Rice’s Theorem

Definition

![Image on page 46, not described yet](images/0b012b62e1ab.webp)

What does it mean in practice?

It’s used to show that a set is not recursive – usually, it’s more of an help when we know the set is saturated, but we don’t want to use the reduction from K (much longer).

Consider you usually need to know the idea of the proof of this one, because it allows you to say φe= f (so you use e as the index of computation to prove some properties over a defined number of steps).

How to use it

You need to prove the conditions above hold, particularly using the fact the set is saturated.

Remember a set A⊆ℕ is considered saturated or extensional if for every pair of natural numbers m and n, if m belongs to A and the functions represented by the programs φm and φn are equal, then n must also belong to A.

There are a few examples of usage inside the exercises on Moodle or in this section.

Basically, if you used Rice-Shapiro for proving set is not r.e., just use Rice Theorem conditions to prove is not recursive, which is basically an extension and it’s way shorter than doing a reduction.

2.4.18 Finite Function and Sub-function

![Image on page 47, not described yet](images/f822888970fc.webp)

Also, we define the *subfunction* this way:

![Image on page 47, not described yet](images/8a158c43e25f.webp)

This concept might appear obvious, but it’s not. It’s used in the following one, so Rice-Shapiro.

2.4.19 Rice-Shapiro’s Theorem

Definition

Let A⊆C be a set of computable functions. Then if set A= {x \| φx∈A} is r.e. then

![Formula, read automatically: ∀f (f∈A⇔∃θ⊆f, θ finite s.t. θ∈A)](images/d2f3e811c6a4.webp)

What does it mean in practice?

It’s used to show that sets are not r.e. – alternatively (in a few cases), it can be shown a set is not r.e. using a reduction from the complement of the halting set K. Usually, it’s the easiest way. If a set is not r.e., then it is also not recursive (given r.e. it’s a superset of recursive).

How to use it

Generally, it can be used in two ways:

![Formula, read automatically: - ∃f∈C. f∉A∧∃θ⊆f finite, θ∈A⇒A not r. e. - ∃f∈C. f∈A∧∀θ⊆f finite, θ∉A⇒A not r. e.](images/7ac1a05a6c74.webp)

First, the set has to be saturated (which means there is a set of computable functions holding the exercise property, just writing dom/cod in place of W/E). We can use here functions like:

- id, which is the identity function, always defined for every natural number
- This one is *usually* used to show id∈A and ∃θ∉A (or viceversa) is not r.e.
- So, this is a function and also requires the use of subfunctions
- ∅, which is not the empty set, but a function with empty domain, called “always undefined function”
- This one is usually used as a subfunction (so first you need to have a function, such as the identity or something), so like f∈A but ∅∉A (or viceversa) so A is not r.e.
- Other times, constant functions fit the bill (like 0, 1) or just create custom functions/subfunctions

Not always a set and its complement are not r.e. – infact, sometimes a semicharacteristic function can be written and the set is r.e. Just consider the problem conditions and see if you can find such a function – often, it is just not recursive and not r.e. but don’t go autopilot.

You can start from either the function or the subfunction - just prove that f is outside. Technically it is enough to find a pair of functions (f, θ) where theta is finite subfunction of f, theta is in the set and f is not in the set, this is because both are under an existential quantifier (f exists... and θ exists...). Thus there is no order between the two, it is just that introducing f first is generally preferable.

Why it’s used

Because it makes recursiveness proofs much shorter than using a reduction. If you don’t believe me, you will understand overtime and prove me right.

2.4.20 Myhill-Shepherdson Theorem

Definition (1) Let Φ: F(ℕk) →F(ℕi) be a recursive function. Then, there exists a total computable function ℎΦ: ℕ→

![Formula, read automatically: ℕ s. t. ∀e∈ℕ, Φ (φe (i)](images/c9f3afa1b078.webp)

(k)) = φℎ(Φ)(e) and ℎΦ is extensional.

(2) Let ℎ: ℕ→ℕ be a total computable function and ℎ extensional.

Then, there is a unique recursive functional Φ: F(ℕk) →F(ℕi) s.t. for all e∈ℕ (possible programs)

![Formula, read automatically: Φ (φe (i) (k)) = φℎ(e)](images/dfa51942e02b.webp)

What does it mean

Myhill-Shepherdson's theorem establishes a significant relationship between recursive functions and total computable functions. In the first part, it states that for any recursive function Φ mapping functions from ℕk→ℕi, there exists a total computable function ℎφ: ℕ→ℕ that captures the behavior of Φ on computable functions. This means that the actions of the recursive functional on computable functions can be entirely represented by a total extensional function operating on the indices of those functions.

In the second part, the theorem addresses the reverse scenario. Given a total computable and extensional function ℎ: ℕ→ℕ, there exists a unique recursive functional Φ such that, for all possible programs e, Φ (φe (i) . This implies that computable extensional functions uniquely identify computable

![Formula, read automatically: (k)) = φℎ(e)](images/c0542ae68f75.webp)

functions through program transformations.

Why do we care

This is basically a bridge for the two recursion theorems, and it is essential to understand the true meaning of the second one, which is quite powerful given the general result it holds.

In particular, if you look at the definition of it, you see that we’re actually using this theorem every time we plug an index inside of Second Recursion Theorem, describing a property holds extensionally because there is at least one fixed point to consider.

2.4.21 First Recursion Theorem

Definition

![Image on page 49, not described yet](images/d7524bd062db.webp)

What does it mean

*Prerequisites*: the definitions of functionals and fixed points given here.

This is also called “Kleene’s First Recursion Theorem” or Fixed-point theorem (of recursion theory). The Cutland Computability book specifies it is used to give “meaning” to programs, computing a recursive program, ensuring implementing the program will be defined rigorously over its inputs in a correct way.

The theorem above implies the closure of the set of computable functions with respect to extremely general forms of recursion.

Why do we care

This theorem allows us to characterize a program, considering a fixed point, with a single index. This index succinctly represents the entire set through a computable function. In practical terms, this means having a single program that encapsulates the entire problem definition or a specific exercise.

The function recursively defined are always computable as a consequence of this one.

How to use it

While the practical application might not be directly evident, the theoretical understanding gained from this theorem is foundational. It serves as a crucial tool in proving the existence of a single program that precisely defines an entire problem or exercise. This program is not just a static solution but is defined recursively on itself, making it computable.

In essence, understanding and applying Kleene's First Recursion Theorem is fundamental for asserting that "there exists a single program that clearly defines the whole problem definition" and that "it is defined recursively on itself," thus ensuring its computability.

This is used only as a theoretical result to understand the following theorem. No more, no less.

2.4.22 Second Recursion Theorem

Definition

![Image on page 50, not described yet](images/510ca94eb021.webp)

What does it mean

Imagine you have a total computable function, let's call it f, which takes natural numbers as inputs and produces natural numbers as outputs. The theorem asserts that there exists a program, denoted as e0, such that when this program is applied to its own code, it computes the same function as f.

In other words, there's a program that, when executed, transforms itself into another program (denoted as φe0) that computes the exact same function as the original function f. The key here is that the program is changed during this transformation, but the function it computes remains the same.

The theorem emphasizes that this transformation is not just about making an identical copy of the original program. Even if two programs compute the same thing (they have the same input-output behavior), the Second Recursion Theorem tells us that they can be transformed into each other while still computing the same function. This property holds true even when the function f is not extensional, meaning it doesn't depend on the specific representations of its programs.

How to use it

There is a dedicated category of exercises on this explained fairly well what do precisely here.

Basically, we use a single index to prove there is a fixed point and the whole set will respect on that function the overall definition. I think intuitively is just this.

### 3 INTRODUCTION TO THE COURSE

Course reference page: http://www.math.unipd.it/~baldan/Computability (This lesson is based on the only set of slides of the course, available as “Intro-en.pdf”)

We start by a simple reflection; can we give the enumeration of all numbers and store them efficiently? A suggestion might be, “rather than the phone number itself, you might store a program that generates the number”. So, instead of 0123456789 …. We can write for i= 0 to 39 do print (i mod 10) It isn’t convenient; there are *numbers* n such that, for all *program P* generating *n*, size(n) ≤size (P). These are defined as *random numbers*; we observe there are an infinite number of them. There is no program capable of determining whether a number is random or not, because such a program does not exist.

Exercise (coming from the 8th slide – solution of this exercise made at the end of the course and present here; in any case, see it after having at least a grasp of everything, like 100% completion of the course):

1) Prove that there are infinitely many random numbers

2) Prove there is no program able whether a number is random or not

Notes on the previous:

What we do know is that not all problems are not solvable by a computer, because of power constraints and limitations of machines, e.g. the halting problem and the program correctness (it’s impossible for even simple specifications). A natural question we naturally ask: “Which problems can we solve by a computer / by an effective procedure?”. Some problems are intrinsically theoretical, so they are completely independent from the underlying computation model.

Other specific questions:

- What is an *effective procedure*?
- Maybe the simple program can do the job, but we must prove it formally
- What does it mean that *a problem is solved by an effective procedure*?
- Characterize the problems that can and those that cannot be solved
- Problems that are not always binary
- Relating *unsolvable* problem (degree of unsolvability)

We tend to classify *solvable/unsolvable problems without limitations on the use of resources* (memory and time). For example, the complexity theory, considering the resources and classifying solvable problems in an hierarchy according to their “difficulty”.

*Computability theory* is a branch of computer science and mathematics that explores the theoretical limits of computation, this well before its proper birth. It revolves around the concept of decidability and undecidability, focusing on what can and cannot be computed algorithmically.

So, *computer science* may be described as “the ability of building and using tools, according to some (codified) procedure, is a distinctive feature of human beings”. It depends on “how we use the tools and what we find out when we do”, according to *Dijkstra.*

We don’t tend to think meaningfully always, but to think *according to patterns*, because there is a general combinatoric procedure to find all truths, reasoning and deriving consequences from a set of premises.

Thing is, it doesn’t depend on the language, but we can try to represent things abstractly as a set of customized symbols (creating laws or languages), compute them logically (arithmetically) without contradiction and evaluating problems with procedures, to avoid controversies of decidability and solvability as criteria (*Leibniz, Boole, Lullus and others*) using *logic* as the main foundation.

Others posed the need of an artificial language, formally with syntactic and manipulation rules that can be programmed via *variables* and *statements*.

Using cases like Russell’s paradox, we can use the same tools we already have to contradict ourselves and pushing further, even finding new meanings, possibly having a *consistent* system, where it proves itself as correct solidly (*Hilbert*). Many times, this observation led to creation of special-purpose machines, able to compute a specific class of problems.

We might try to take problems considering a small set of rules, which may not be always complete or prove the consistency of the theory (*Godel*). There may be a machine which computes a problem given a computable function and the same language, given a specific input and an output (*Turing*).

We may express a universal machine to make *any kind of calculation*, storing the result of operations (memory) and solving problem discretely (*Von Neumann*).

Other things:

- On Moodle there are unofficial notes
- There are the exercises with solutions
- note for the reader: the exercises, sadly, are not in order of difficulty
- There will be tutoring activities for this course
- thank God, you will see more later why :D
- in this section, you can also find some recordings of tutorings

### 4 ALGORITHMS, EFFECTIVE PROCEDURES, NON-COMPUTABLE FUNCTIONS

An effective procedure it’s just a sequence of *elementary steps* which are describing a procedure intended to solve a problem (reaching some objective mechanically), transforming some *input* into some *output*.

We can see an algorithm as a black box of sort:

![Image on page 53, not described yet](images/dc2673e8a86b.webp)

![Image on page 53, not described yet](images/de0728330b20.webp)

If this is deterministic, we can mathematically describe a function f: {inputs} →{outputs}, where each possible input will uniquely determine the corresponding output (we will see later this happens on *partial* *functions*, so maps between two sets X and Y that may not be defined on the entire set X; an example might be the square root, where not all real numbers have real square roots so *we can compute it but not* *always solve it*).

A function f is computable if *there exist*s an algorithm such that the induced function is f (so f is the function computed if f is *effectively computable*). It’s important to note the algorithm that computer f must exist.

We informally expect some functions to be computable, given the definition above, such as:

![Formula, read automatically: - GCD(x, y) = greatest common divisor (Euclid′s algoritℎm) - f(n) = {1, n is prime 0, otℎerwise](images/af24729e3cce.webp)

- g(n) = pn, wℎere pn is tℎe ntℎ prime number (eventually an n-th prime will be found)

![Formula, read automatically: - ℎ(n) = ntℎdigit in π](images/f3415e62e1d9.webp)

- this is a series that converge to π and we work with techniques to allow rounding the error, such as truncating the series or rounding the computation

Let’s give an interesting example:

![Formula, read automatically: - f(n) = {1, if in π tℎere are exactly n consecutive 5′s 0, otℎerwise • example: if π= 3.14 … . 755552 … • f(4) = 1](images/97c1c180c4a5.webp)

- More generally, it can be written, for example as g(3) = 1 iff π= 3.14 … i555j… i, j≠5
- (where iff means “if and only if”)

The naïve idea of this last one is:

- compute all the digits of π
- check if there are n digits of 5 in a row

This, however, is not an algorithm, because we can’t exclude entirely the generation on n 5′s at some point.

Since π’s decimal expansion is non-repeating and doesn't follow a simple pattern, we cannot guarantee that the algorithm won't eventually find the desired sequence of n 5's (given π is an irrational number), so we may run it indefinitely and will eventually become infeasible, because we have no way of returning 0.

Is this function computable? In the case of this one, we don't have an effective procedure known to us to determine whether it's computable or not (hence, it’s *not an effective procedure*). The fact that we can't exclude the existence of an effective procedure *doesn't mean* the function is computable, but it also *doesn't definitively prove* that it is computable.

Let’s consider now a slightly different example, for a function g: N→N:

![Formula, read automatically: - g(n) = {1, if π includes at least n digits 5 in a row 0, otℎerwise • if π= 3.14 … 755552 …](images/b5acde287e52.webp)

- We deduce that, somehow, we will reach 1 as constant substituting the values

![Formula, read automatically: ▪ g(4) = 1, g(3) = 1, g(2) = 1, g(1) = 1, g(0) = 0](images/3313250eee31.webp)

- More generally:

![Formula, read automatically: ▪ if g(n) = 1 tℎen g(m) = 1, ∀m≤n,](images/eb416830a2c9.webp)

![Formula, read automatically: Consider K= sup{n \| tℎere are n digits 5 in a row in π}](images/8ac6e3fba34a.webp)

We then have two possibilities (with plot of the functions reported here, given its quite simple shape):

![Formula, read automatically: - K finite, so g(n) = {1, if n≤k 0, otℎerwise](images/d6a41496a224.webp)

![Image on page 54, not described yet](images/ba65c2e9e162.webp)

![Image on page 54, not described yet](images/74f30782f78a.webp)

![Image on page 54, not described yet](images/aae8e18a8dff.webp)

![Image on page 54, not described yet](images/78a9ebfb717f.webp)

![Formula, read automatically: - K infinite, so g(n) = 1, ∀n∈N](images/4cea3db112e9.webp)

![Image on page 54, not described yet](images/8ac3e2d4884a.webp)

![Image on page 54, not described yet](images/c2ec351dd96a.webp)

This implies the function is computable, because it behaves regularly (step function, so either 1 or 0, or just a constant function, so they can be computed by simple programs). Even though we won’t know the exact shape of the function, this way we proved it’s computable (the function shape is irrelevant in knowing which program will compute the function, but if finite, they can be a simple tool to see it).

Can we use the same argument for f?

![Formula, read automatically: f(n) = {1, if in π tℎere are exactly n consecutive 5′s 0, otℎerwise](images/0d5a700a99fd.webp)

![Formula, read automatically: Let A= {n \| tℎere are exactly n digits 5 in a row in π}](images/a420dc034447.webp)

and take:

![Image on page 54, not described yet](images/1be42ce0afdf.webp)

![Image on page 54, not described yet](images/38b4f3ffd3bc.webp)

Problem is, f(n) is not computable in the slightest, because the set A is possibly infinite and there is no such a thing as a finite representation for it (in the notes, it’s also present an example of a function G: N→ N which is 1 if P= NP, 0 otherwise; since the condition does not depend on the variable, it can have either way 1 or 0 as value, so the function G remains computable, but if posed inside the set A would be equally incomputable).

#### 4.1 EXISTENCE OF NON-COMPUTABLE FUNCTIONS

This poses the question for the existence of non-computable functions, because it suggests f(n) is computable, because the set is possibly infinite, so we can’t provide a finite representation.

A good algorithm should satisfy the following characteristics which can be ideally implemented in a theoretical machine we call *computational model*, this way being considered *effective*:

- it has a *finite length*
- there exists a *computing agent* able to execute the algorithm instructions
- this agent has a *memory* to store the input, results and steps and it is *unbounded*
- even if the algorithm will be finite, we assume it is unbounded for the sake of analyzing if it’s computable or not (large, but never using the full space)
- this way, we will be able to define algorithms working on any possible input and there is no limit on the memory that can be used
- the computation consists in *discrete steps*, not probabilistic or not-deterministic
- finite limit to number of instructions and the power of their complexity
- this way representing a finite machine
- the computation can
- terminate in a finite yet unbounded number of steps → output
- diverge (never terminate) → no output

Let’s recall the *math notation* needed to understand the subsequent inference of non-computable functions for every “effective” computational model.

- ℕ= {0,1,2 … } set of *natural numbers* (so finite and always with a successor)
- A x B= {(a, b) \| a∈A, b∈B} as *Cartesian product* (combine two sets to create an ordered one)
- We will write, having A set, An= A x A x A… x A (n times)

![Image on page 55, not described yet](images/ad13e7a31eb4.webp)

- *binary relation* or *predicate* as r⊆A x B

![Image on page 55, not described yet](images/605cb1ca1e96.webp)

![Image on page 55, not described yet](images/bc716974ebe5.webp)

![Image on page 55, not described yet](images/6a890e30f0cc.webp)

![Image on page 55, not described yet](images/6bfea160e7c9.webp)

![Image on page 55, not described yet](images/73b452631ad9.webp)

![Image on page 55, not described yet](images/7d9c11566a0c.webp)

![Image on page 55, not described yet](images/d80943d40444.webp)

![Image on page 55, not described yet](images/78ea0634aac9.webp)

![Image on page 55, not described yet](images/8ce58d992018.webp)

![Image on page 55, not described yet](images/5c68d34570db.webp)

- f∶A→B, the *partial* function, special relation f⊆A x B such that

![Formula, read automatically: ∀a∈A, ∀b, b′ ∈B, (a, b), (a, b′) ∈f→b= b′](images/15565e255027.webp)

![Image on page 55, not described yet](images/1a2310e3b1b8.webp)

![Image on page 55, not described yet](images/c456920d4685.webp)

![Image on page 55, not described yet](images/2805bc8e7117.webp)

![Image on page 55, not described yet](images/002bbec0475f.webp)

![Formula, read automatically: • dom(f) = {a \|∃b∈B, (a, b) ∈F} • We write f(a) ↓for a∈dom(F) and f(a) ↑for a∉dom(f)](images/fce291614829.webp)

- In words, we essentially say it’s a mathematical relationship that associates elements from a set A to elements in a set B, but it may not be defined for all elements in A (for example, not all pairs) - When you apply the partial function to an element a in its domain, you write f(a) ↓ to indicate that the function is defined and yields a result. Conversely, if you try to apply the function to an element a outside its domain, you write f(a) ↑ to signify that the function is undefined for that input.

Given a set A, we indicate with \|A\| the cardinality (number of elements), then we define, for sets A and B:

- \|A\| = \|B\| if tℎere is f: A→B *bijective* (unique and complete mapping)

![Image on page 56, not described yet](images/8176e316f97a.webp)

![Image on page 56, not described yet](images/adc468e1e208.webp)

![Image on page 56, not described yet](images/e5675e713186.webp)

![Image on page 56, not described yet](images/4e64203daaf8.webp)

![Image on page 56, not described yet](images/22d558571b9b.webp)

- \|A\| ≤B if tℎere is f: A→B *injective* (no two different inputs map to the same output)

![Image on page 56, not described yet](images/2ef8e85df353.webp)

- equivalently, if there is a *surjection* g: B→A (covering the entire codomain – all possible outputs)

![Image on page 56, not described yet](images/1b63315188bb.webp)

![Image on page 56, not described yet](images/afd332bdccbb.webp)

![Image on page 56, not described yet](images/af9b1bb6ed9e.webp)

Observe also that if A⊆B, \|A\| ≤\|B\|, having injectivity in between.

![Formula, read automatically: - A countable (denumerable), \|A\| ≤ℕ, ℎaving a surjective function f: ℕ→A (listing all the](images/694de1c48896.webp)

elements one after the other)

![Image on page 56, not described yet](images/a745ecb99139.webp)

![Formula, read automatically: - If A, B countable→A x B countable](images/62c661dfdcc1.webp)

- A countable union of countable sets is countable: A0, A1, A2 countable sets→⋃ Ai countable

![Formula, read automatically: i∈N](images/3b027e011a8f.webp)

Idea (just to visualize the whole thing, place the elements in a matrix and enumerate them in diagonals):

![Image on page 57, not described yet](images/d8b2546a88cb.webp)

![Image on page 57, not described yet](images/422d6c8c07b1.webp)

![Image on page 57, not described yet](images/3814399e9fda.webp)

![Image on page 57, not described yet](images/423bf8274769.webp)

![Image on page 57, not described yet](images/30bd60d0b7b4.webp)

![Image on page 57, not described yet](images/aff394a9efa5.webp)

![Image on page 57, not described yet](images/ebea335143ca.webp)

![Image on page 57, not described yet](images/96cb2a6df32a.webp)

![Image on page 57, not described yet](images/b7f4c3cd10f6.webp)

![Image on page 57, not described yet](images/b80f0f708683.webp)

![Image on page 57, not described yet](images/ca15df687e6b.webp)

![Image on page 57, not described yet](images/822b9076657b.webp)

![Image on page 57, not described yet](images/339d524c927b.webp)

![Image on page 57, not described yet](images/1d8ccec02593.webp)

![Image on page 57, not described yet](images/fe3e35a18e37.webp)

![Image on page 57, not described yet](images/108444743086.webp)

![Image on page 57, not described yet](images/2c190ce44fc3.webp)

![Image on page 57, not described yet](images/4fdf8318fc44.webp)

![Image on page 57, not described yet](images/8ab06a42f973.webp)

![Image on page 57, not described yet](images/0de15a9bd278.webp)

![Image on page 57, not described yet](images/8c1879c61b9d.webp)

![Image on page 57, not described yet](images/aa197ea4e06f.webp)

![Image on page 57, not described yet](images/0c7045320a87.webp)

![Image on page 57, not described yet](images/034e2e62047b.webp)

![Image on page 57, not described yet](images/7eadef42da2a.webp)

![Image on page 57, not described yet](images/77d321e289cc.webp)

![Image on page 57, not described yet](images/a47e9f7d8493.webp)

![Image on page 57, not described yet](images/7f98ae523cb8.webp)

![Image on page 57, not described yet](images/87ed4b330358.webp)

![Image on page 57, not described yet](images/502894c145ce.webp)

![Image on page 57, not described yet](images/bc3458532efb.webp)

![Image on page 57, not described yet](images/094d13591af5.webp)

![Image on page 57, not described yet](images/95c1faba5caf.webp)

This so called “dove tail enumeration” means systematically listing all functions from A to B:

- Begin by listing the element at position (0, 0) in the matrix, which is the function that maps a0 to b0.
- Then, move along the diagonals of the matrix, listing the elements in order

Let’s come back to the existence of non-computable functions: we focus on unary function over the natural numbers (function that takes a single argument or input variable and produces a single output):

![Formula, read automatically: ℱ= {f \| f: ℕ→ℕ} set of all partial unary functions on ℕ](images/946b54dbf67b.webp)

We then fix a model of computation, which then induces a set of algorithms, for example a set A of all algorithms inside of it. Given an algorithm A∈A, we compute a function fA∶ℕ→ℕ, which is said to be *computable* in our model if there exists an algorithm that computes it.

Hence, we define *functions computable in* A like:

![Formula, read automatically: ℱA= {f \| tℎere exists A∈A s. t. FA= ℱ} = {FA \| A∈A}](images/a83040c0ca3b.webp)

![Image on page 57, not described yet](images/e2e78d96b8cc.webp)

![Image on page 57, not described yet](images/56fa42f32be7.webp)

Clearly we have ℱA⊆ℱ. Is this inclusion strict? (so, , which means (is there a non-computable

![Image on page 57, not described yet](images/20bdb504c0a3.webp)

function?)

The answer is yes, because the algorithms are too few to compute all the functions, so they must be countable in some way, hence by logical closure computable.

By assumption, an algorithm is a finite sequence of instructions from an instruction set I, which we assume finite. We can interpret all of this as a big union of finite algorithms.

![Formula, read automatically: A= I∪I x I∪I x I x I∪… = ⋃ In](images/8e854772894e.webp)

i≥1,i∈N (countable union of countable sets → countable)

Given \|A\| ≤ℕ and since we have A→ℱA, A→FA (which means it is surjective be definition), we have:

![Formula, read automatically: \|FA\| ≤\|A\| ≤\|ℕ\|](images/79f63ba8d26a.webp)

What we say in words is this: the set of all algorithms A in our fixed computational model and FA, the set of computable functions are as many as the natural numbers.

On the other hand, the set of all functions F is not countable. Why? Assume for the sake of contradiction that it is so:

![Formula, read automatically: \|F\| ≤\|N\|](images/d038587fc299.webp)

We can list the elements of F like we did before (taking, with diagonalization, the main diagonal, then systematically changing diagonal values):

![Image on page 58, not described yet](images/e73553aab02d.webp)

![Image on page 58, not described yet](images/89c470dc7676.webp)

![Image on page 58, not described yet](images/645b96b5b3a0.webp)

![Image on page 58, not described yet](images/ec5e3654b21f.webp)

![Image on page 58, not described yet](images/7591731b4dee.webp)

![Image on page 58, not described yet](images/51c8e6064a74.webp)

![Image on page 58, not described yet](images/2269732a52c4.webp)

![Image on page 58, not described yet](images/ed104be9ddf6.webp)

![Image on page 58, not described yet](images/08a59542d1d2.webp)

![Image on page 58, not described yet](images/26d1c30a3000.webp)

![Image on page 58, not described yet](images/9ed6fdca26b7.webp)

![Image on page 58, not described yet](images/12002272b726.webp)

then build a function on that, like this one:

![Image on page 58, not described yet](images/397b367bda46.webp)

![Image on page 58, not described yet](images/7a43365128bc.webp)

![Image on page 58, not described yet](images/87dd9670520d.webp)

![Image on page 58, not described yet](images/ee29367f7143.webp)

![Image on page 58, not described yet](images/70c1f4b63138.webp)

![Image on page 58, not described yet](images/daaa16036034.webp)

![Image on page 58, not described yet](images/54264a6a7e29.webp)

![Image on page 58, not described yet](images/fd3c6694a76c.webp)

d is a function which is *total* (so, defined for every natural number) in F so there is n∈ℕ s. t. d= fn - if fn(n) ↓ tℎen d(n) ↑ ≠fn(n) (meaning d is not defined at n, since f(n) = fn(n) + 1 ≠fn(n) and it means we are not enumerating the current function inside the natural numbers, which we assume we can always do since is countable; so there is the contradiction)

- if fn(n) ↑ tℎen d(n) = 0 ≠fn(n) (again, d not defined in n and we do not enumerate the function assuming we can, hence another contradiction)

Since d is distinct from all the functions in the enumeration, it demonstrates that the set of all functions F is uncountable, because it cannot be put in one-to-one correspondence with the set of natural numbers N.

Summing up in math notation (there are more function than natural numbers, even though finite algorithms are as many as natural numbers):

![Formula, read automatically: ℱ not countable, \|ℱ\| \> \|ℕ\|](images/eb84b450386e.webp)

![Formula, read automatically: ℱA⊆ℱ](images/a35640199777.webp)

![Formula, read automatically: \|ℱA\| ≤\|ℕ\| ≤\|ℱ\| →ℱa⊈ℱ](images/4a5f28376909.webp)

Note that we can’t count non-computable functions, so:

![Formula, read automatically: \|ℱ\\ ℱA\| \> \|ℕ\|](images/a83f7b9508fc.webp)

We conclude that:

- no computational model can compute all functions
- there are more non-computable than computable functions

### 5 URM COMPUTABILITY

To give a good notion of computability, we must choose a good model of computation, inducing a class of algorithms and computable functions. There can be:

- Turing Machines (finite-state control, reading, writing, initial/final configuration)
- λ-calculus (a design of programming where one designs/applies functions based on primitives) - Partial recursive functions (functions calculated with specific function that build partially) - Canonical deduction systems (system used to create proofs logically via connectives and trees) - URM (Unlimited Register Machines)

Whatever the model, we may concern if a specific theory may be valid for the specific model.

According to the Church-Turing thesis, a function is computable by an *effective procedure* if and only if it’s *computable by a Turing machine* (we resort to this to shorten the proof that a certain function is computable and it’s used informally as notion of effectiveness, then must be supported by evidence). This says that a function if computationally robust and we can choose whatever model one likes.

The notion of computable function will be formalized by using the URM-machine, abstraction based on the Von Neumann’s model. It has many characteristics:

- *memory is unbounded*, using an infinite number of *registers* storing each a natural number (where a

```
sequence of registers is called configuration);
```

![Image on page 59, not described yet](images/437dff58c8e3.webp)

![Image on page 59, not described yet](images/0605f77b4f78.webp)

![Image on page 59, not described yet](images/fe535b1aeffc.webp)

![Image on page 59, not described yet](images/8087baac151a.webp)

- it executes a program, based on a finite list of instructions (and a *computing agent* able to execute

```
it);
```

![Image on page 59, not described yet](images/d7ba0d84c632.webp)

![Image on page 59, not described yet](images/42b67636cbb8.webp)

![Image on page 59, not described yet](images/39ba34895126.webp)

![Image on page 59, not described yet](images/883ddb979394.webp)

- it has *arithmetic instructions*, characterized by the fact that the instruction to be executed in the next step is the one following the current instruction in the program. They are:
- *zero* Z(n), which sets the content of register Rn to zero: rn←0
- *successor* S(n), which increments by 1 the content of register Rn: rn←rn+ 1
- *transfer* T(m, n), which transfers the content of register Rm into Rn, which Rm staying untouched: rn←rm
- *conditional jump*: J(m, n, t), which compares the content of register Rm and Rn, so:
- if rm= rn then jumps to It (jumps to t-th instruction)
- otherwise, it will continue with the next instruction

The computation:

- starts from an initial configuration of registers and executes I1
- terminates if
- the instruction to be executed does not exist
- it’s the last instruction
- you jump out of the program yourself

![Image on page 60, not described yet](images/b5ff7b25c8a4.webp)

An example might be the following one:

![Image on page 60, not described yet](images/70de84ad6eff.webp)

![Image on page 60, not described yet](images/afdfa9500eb8.webp)

![Image on page 60, not described yet](images/7d9caeea7309.webp)

![Image on page 60, not described yet](images/88fbbfad2fab.webp)

![Image on page 60, not described yet](images/11ef8d01b3c0.webp)

![Image on page 60, not described yet](images/d3e8ccd3115e.webp)

![Image on page 60, not described yet](images/b3d9bb9bcfa5.webp)

![Image on page 60, not described yet](images/c66a7e3f6919.webp)

![Image on page 60, not described yet](images/9a7558004986.webp)

![Image on page 60, not described yet](images/14b29b706a7c.webp)

![Image on page 60, not described yet](images/28ade5e4e923.webp)

![Image on page 60, not described yet](images/710b9b153da6.webp)

![Image on page 60, not described yet](images/0d25639a54ec.webp)

![Image on page 60, not described yet](images/d3750e2bcb09.webp)

![Image on page 60, not described yet](images/95e674495cf0.webp)

![Image on page 60, not described yet](images/8e4c4b58be36.webp)

![Image on page 60, not described yet](images/2b6b2a9abcea.webp)

![Image on page 60, not described yet](images/2000e6e176d3.webp)

In LaTeX form, to not kill your eyes that much, coming from the notes:

![Image on page 60, not described yet](images/d1d501e86df6.webp)

As we’re using the Church-Turing thesis, we’re defining a machine, so we must describe which *states* it has: there is a *register configuration* c, taking the register content and index the next instruction via a program *counter* t. Also, *operational semantics* can be defined via \< c, t\>.

A computation can possibly diverge (not terminate); consider for instance this program:

![Formula, read automatically: I1: S(1)](images/6e38c82043ea.webp)

![Formula, read automatically: I2:J(1,1,1)](images/1016e6184dd9.webp)

![Image on page 60, not described yet](images/19095282df34.webp)

Let P be an URM program. Given a sequence of natural numbers a1, a2, … . ∈ℕ, P(a1, a2, … ) indicates the computation of P from (a1, a2, … ):

![Image on page 60, not described yet](images/39238d4adaa1.webp)

- P(a1, a2, … ) ↓ if the computation eventually terminates (*halts*)
- P(a1, a2, … ) ↑ if the computation diverges (*never halts*)

We work on computations that start from an initial configuration where only a *finite number of registers* *contain a non-zero value*. So, given a1, … ak∈ℕ, P(a1, … ak) denotes P(a1, … ak) for P(a1, … ak, 0, … . 0).

The notation then extends to the previous ones, stating that at the end of a program we will have a valid value → P(a1, … ak) ↓a for P(a1, , … ak) ↓a and in final configuration r1 = a.

#### 5.1 URM-COMPUTABLE FUNCTIONS AND EXAMPLES

For URM-computable functions, given a function f: ℕk→ℕ (possibly partial), we say is URM-computable if there is a URM program P such that, ∀(a1, . . ak) ∈ℕk , ∀a∈ℕ, P(a1, … ak) ↓if and only if (a1, … ak) ∈

![Formula, read automatically: dom(f) and f(a1, … ak) = a.](images/e9f0349b979d.webp)

In words, for any input tuple of natural numbers, if you run the URM program on this input it will eventually have a result equal to the output of the function for input. This way, P computes f.

We then define, Ck= {f \|f: ℕk→ℕ computable (URM)} as the *classes of computable functions*. Therefore C= ⋃ Ck k≥1 is the union of all of them.

We next list some examples of URM-computable functions, providing the corresponding programs:

![Image on page 61, not described yet](images/3ad14f771dfb.webp)

![Image on page 61, not described yet](images/a995c2358fa6.webp)

![Image on page 61, not described yet](images/95c345390f25.webp)

![Image on page 61, not described yet](images/1ee33219b7bd.webp)

![Image on page 61, not described yet](images/ef934c2bd61b.webp)

Idea: Incrementing R1 and R3 until R2 and R3 contain the same value, resulting in adding to R1 the content of R2. Specifically:

![Image on page 61, not described yet](images/c68e68260b23.webp)

![Image on page 61, not described yet](images/0aa5838883c1.webp)

![Image on page 61, not described yet](images/e775287b4709.webp)

![Image on page 61, not described yet](images/80f3cb39006b.webp)

![Image on page 61, not described yet](images/ad00f9597c1e.webp)

![Image on page 61, not described yet](images/923b1ad37f0d.webp)

![Image on page 61, not described yet](images/00ee971dad78.webp)

Now, let's analyze how this program works:

- If x= 0, it will jump to instruction 8, which presumably indicates the end of the program.
- If x= 1, it will go through instructions 2, 3, and 7, effectively setting R1(x) to 0.
- If x\> 1, it will go through instructions 2, 3, 4, 5, 6, and 7, effectively setting R1(x) to x − 1.

![Image on page 62, not described yet](images/6ba168526642.webp)

![Image on page 62, not described yet](images/b8b6ecd1fe8b.webp)

![Image on page 62, not described yet](images/bf47a2890b02.webp)

![Image on page 62, not described yet](images/f61833a95ad3.webp)

![Image on page 62, not described yet](images/3a0d259d1841.webp)

![Image on page 62, not described yet](images/9e2a984ceb4f.webp)

![Image on page 62, not described yet](images/2975e5d340c9.webp)

![Image on page 62, not described yet](images/9401c5fafe8d.webp)

![Image on page 62, not described yet](images/7bf634157a0f.webp)

![Image on page 62, not described yet](images/7e4c7433f168.webp)

![Image on page 62, not described yet](images/e8c23f582125.webp)

![Image on page 62, not described yet](images/1eb1c925b04d.webp)

The core concept behind this program is to continually subtract from the input value, considering the partial nature of the function. This means that the program might not always terminate, even if the function is computable, or it might terminate when the function is not computable.

In this specific example, the program checks if two values are equal; if they are, it jumps to a different instruction. If they are not equal, it subtracts one from the value. This subtraction continues until there is memory available for further operations.

Courtesy of notes (slightly different, but same example):

![Image on page 62, not described yet](images/79a1c9a56a20.webp)

Let’s consider a different function:

![Image on page 62, not described yet](images/4c332c10a5f1.webp)

![Image on page 62, not described yet](images/11d9ebae22b7.webp)

![Image on page 62, not described yet](images/aa564da4e57d.webp)

![Image on page 62, not described yet](images/45ef8ec855e0.webp)

The function behaves as follows:

- If the input number x is even, the function returns half of x (store an increasing even number in R2 then storing its’ half in R3)
- If the input number x is odd, the function does not terminate (indicated by the symbol ↑).

The program continues executing these instructions in a loop. If the initial input x is even, it will eventually reach a point where R1(x) equals the even number in R2, and it will jump to instruction 6, halving the input x. If x is initially odd, the program keeps increasing the even number in R2, and it never reaches the halting condition, resulting in a non-termination, as indicated by ↑ .

![Image on page 63, not described yet](images/5e30d86f3be8.webp)

![Image on page 63, not described yet](images/bf73020ece10.webp)

![Image on page 63, not described yet](images/566b519210ee.webp)

Given a program P, for some fixed number of parameters k≥1, there exists a unique function computed by P that we denote as follows as fpk: ℕk→ℕ. More precisely:

![Image on page 63, not described yet](images/d2fe1c30f273.webp)

In words: given a fixed number of parameters, the program halts if there is a final character of computation, otherwise the function will terminate when the program terminates. Remember:

- a program terminates or not, a function is defined or not. A function is not computing, only the program does (they are correlated, of course).
- the same function can be computed via different algorithms, which means different problems

*Question*: given f: ℕk→ℕ how many computing are there computing F?

*Answer*: We can have infinitely many if and the only if the function is computable; so, 0 or infinitely many

#### 5.2 EXERCISES

Exercise

Consider URM−, class of URM machines without transfer instructions (so, no T(m, n)). We indicate C− the

```
class of URM computable functions. How does C− compare to C? (in math notation, C= C−)
```

(Thoughts)

We can use T(m, n) as we can zero in and increment the register m until it reaches n.

The idea is:

![Formula, read automatically: Z(n)](images/0ef7b812ba15.webp)

LOOP: J(m, n, DONE) (if the registers are equal, it exits the loop)

![Formula, read automatically: S(n)](images/6563898b64ed.webp)

J(1,1, LOOP) (back the program to the loop beginning)

In plain terms, this program aims to achieve a similar effect as the transfer instruction T(m, n) by repeatedly incrementing the value in register Rn until it matches the value in register Rm. Once they are equal, it exits the loop.

Proof

We show that C−= C. Let f: ℕk→ℕ computable in URM− f∈C− i.e. there is P in URM−. Just observe that P is also a URM program → f∈C. As said in thoughts, ideally we replace the transfer instruction T(m, n) as the t−tℎ step with the previous subroutine:

![Image on page 64, not described yet](images/07f65e17bc4d.webp)

Let then f∈C, f: ℕk→ℕ. Hence there is a URM program P such that f= fpk.

We show there exists P− URM− machine such that fp′

![Formula, read automatically: k= fpk.](images/85f4f868926f.webp)

Remember: We’re assuming P is well formed: if it terminates, it will at instruction n+ 1.

We proceed by induction on ℎ, which is the number of transfer instructions T(m, n) in P. We can assume, without loss of generality, that when a program halts it does so at the index of the last instruction plus one (induction logic at its core, in words).

- ℎ= 0: trivial, as P with no transfer instructions is already a URM− program, hence P−= P - ℎ→ℎ+ 1: let P be the URM program with ℎ+ 1 transfer instructions. Hence, we replace T with a jump to the subroutine:

![Image on page 64, not described yet](images/148c46fd4737.webp)

![Image on page 64, not described yet](images/2e588d182bc0.webp)

![Image on page 64, not described yet](images/58b73c6fc02e.webp)

![Image on page 64, not described yet](images/c83a35f879cc.webp)

![Image on page 64, not described yet](images/c994be46c49f.webp)

![Image on page 64, not described yet](images/3f2c5724fe57.webp)

![Image on page 64, not described yet](images/b957209d4ea3.webp)

![Image on page 64, not described yet](images/ab86a21af9d5.webp)

![Image on page 64, not described yet](images/7e75640457e0.webp)

![Image on page 64, not described yet](images/49d7a1edac5a.webp)

![Image on page 64, not described yet](images/6fe5b5fe0ac2.webp)

![Image on page 64, not described yet](images/641a6aed5392.webp)

![Image on page 64, not described yet](images/704e584f885e.webp)

![Image on page 64, not described yet](images/db26c519b043.webp)

![Image on page 64, not described yet](images/437d86f3eef9.webp)

![Image on page 64, not described yet](images/ad1560b93b4a.webp)

![Image on page 64, not described yet](images/824304b811dd.webp)

![Image on page 64, not described yet](images/6e7e5e703df2.webp)

![Image on page 64, not described yet](images/9dd72b534843.webp)

![Image on page 64, not described yet](images/8c136ed31bfa.webp)

![Image on page 64, not described yet](images/9f238b1bba96.webp)

![Image on page 64, not described yet](images/c394192224e1.webp)

![Image on page 64, not described yet](images/1df79759a0cf.webp)

![Image on page 64, not described yet](images/cff8cdd146ce.webp)

![Image on page 64, not described yet](images/ea0694aa04dc.webp)

![Image on page 64, not described yet](images/bac8291e7785.webp)

![Image on page 64, not described yet](images/e31b40352d13.webp)

![Image on page 64, not described yet](images/1e30960408ec.webp)

We call this program P′′ which has ℎ transfer instructions and fpk= fp′′ k. By inductive hypothesis there is a

P′ URM− program such that fp′ k. Putting things together:

![Formula, read automatically: k= fp′′](images/17148f62daf9.webp)

![Image on page 64, not described yet](images/092ab2a3f4ef.webp)

![Formula, read automatically: fpk= fp′′ k witℎ P′ URM− program k= fp′](images/3b3f26186cf8.webp)

![Image on page 64, not described yet](images/7941577617f4.webp)

![Image on page 64, not described yet](images/39267a3fd555.webp)

*Note*: for any URM-program P there is a well-formed program P′ computing the same function. In fact:

![Formula, read automatically: I1, … IS, J(m, n, t), if t\> S, replace it witℎ J(m, n, S+ 1)](images/6003ef45f3da.webp)

In words:

For any URM program P, you can create an equivalent well-formed program P′ that computes the same function. To do this, you replace any conditional jump instruction J(m, n, t) where t is greater than the total number of instructions (S) with J(m, n, S + 1). This ensures that the program always jumps to a valid instruction and remains well-formed while achieving the same computational result as the original program.

Exercise

Variant URMs machine where there are no traditional transfer instructions such that T(m, n), but Ts(m, n) (swap instructions) like rm⇔rn to exchange context of registers.

How does Cs compare to C? (is Cs= C? )

My take on the proof

Let us prove Cs⊆C. We can replace the swap instructions with a few transfer instructions, formalizing how Ts(m, n) can be encoded in means of the routine. We can explain this in terms of how a swap instruction works in programming: we allocate a new register/new variable, we assign the variable to save to the new variable, then the new variable will get assigned to the second variable.

So, we create something like:

![Formula, read automatically: T(n, new)](images/15098f0c3b30.webp)

![Formula, read automatically: T(m, n)](images/4ccaf56e3d22.webp)

![Formula, read automatically: J(new, m)](images/f7b9c08e3be6.webp)

k=

Formally, having a function f∈CS, f: ℕ→ℕ, we have a program P as a URMS program such that fp′ fpk. Proceeding by induction:

- ℎ= 0, the program is already a URM program and P′ = P (such as before)
- ℎ→ℎ+ 1, where the program, by injection, must have at least some transfer instructions to k= fpk only if this program uses both URM and URMS realize how a swap works. So, if fp′ instructions (the swap can’t be explained otherwise, and we need this statement to make this work correctly).
- This way we can prove that with the (ℎ+ 1)tℎ swap, will have at least ℎ swap instructions, given the swap will be given via a jump instruction reaching the transfer instructions, hence creating the swap.
- Inductively, there exists a URM program P1 s. t. fp1 k= fpk for P1 and P2, concluding fp1 k= fpk for P1 having ℎ+ 1 swaps recursively

Consider URM−− without jump (where the apex indicates “minus minus”). How does C−− compare with C? (is C−−= C?). \[To note: it’s difficult, but one can start characterizing the shape of the functions in C−−\] My take on the proof

Let us prove C−−⊆C. As said from the hint, we can characterize the shape of functions inside of it. We first observe that C−− is strictly contained in C, since there are total computable functions in C that cannot be computed by a URM−− machine due to the lack of jumps.

If we try to think logically, we have zero, transfer, successor as the available functions. This means this function is strictly linear and can only perform execution as a fixed sequence of inputs, potentially up until a constant number of operations. This says they always terminate, so we can have:

![Formula, read automatically: f(x) = c](images/0552a38d573f.webp)

Or also (having c as the constant we were discussing above, which will be inside N):

![Formula, read automatically: f(x) = x+ c](images/54448f23c3fa.webp)

This can be proven by induction, but operating with something that makes the computation possible. In this case, it should be something with a number, just to prove x can come out of it. So, recursively it must recreate the shape of x+ c. We will use a register r1 describing the execution of a given number of steps, say s, so (s, x) is equal to x+ c.

- ℎ= 0, we have r1(0, x) = x, fine because with c= 0 the base case is trivial, having already f(x) = c or f(x) + c which will turn it 0 as f(x) alone
- ℎ→ℎ+ 1, so in this case the only thing this can do is the other three functions:
- Z(n), concluding trivially because the next step, r1(s+ 1, x) = r1(ℎ, x) having x= 0 fr n= 1 and we conclude we’re inside and this is hence respected. When n= 1, infact, the operation resets to 0 and the function will keep its form
- S(n), so r1(s+ 1, x) will allow us to get the sum of the instruction, given r1(s+ 1, x) = r1(s+ x), again concluding by inductive hypothesis. This way the function will have its expanded form f(x) = x+ c, because we continuously sum
- T(m, n); this is uncertain because the function depends on two values this time around, m, n; when they are different from each other, the result way be unknown (one can be 1, the other we can’t know for sure, making the underlying function assume shapes unknown.)
- When n\> 1 (or n, m equal) we will know r1(s+ 1, x) = r1(s, x) will do exactly the transfer of x steps; otherwise, if m\> 1, we won’t know what happen for sure, it can jump many instructions
- The proof goes well if we assume we have exactly s steps, so the function for c or even c+ x can go exactly linearly assuming we will execute exactly *only that* number of steps. This happens because we will keep inside the function

![Formula, read automatically: f(x) = x+ c](images/5ccd37eb1c31.webp)

Let’s give the official solution to the previous exercises:

- URMs, where we replace the transfer instruction (T(m, n)) with the swap one (Ts(m, n)).

Proof

We want to prove the two sets are equal.

- (Case C⊆Cs)

![Formula, read automatically: Given f∈C, f: Nk→N, so f∈Cs.](images/43ec3b864821.webp)

If f∈C then there is a program P URM program s. t. fpk= f. We know that there is P′ URM program k= fpk. But P′ is also a URMs-machine program.

without T instructions s. t. fp′

In this case, so fp′k= fpk= f∈Cs.

- (Case Cs⊆C)

Take f: Nk→N, f∈Cs and let P a URMs program s. t. f= fpk. We want to “transform” P into a URM

![Formula, read automatically: program P′s. t. fp′k= fpk.](images/0b689cde1738.webp)

So, the instruction Ts(m, n) can be encoded in a new subroutine, using i which is something new and not used by the program. So:

![Image on page 67, not described yet](images/626296ec3402.webp)

![Image on page 67, not described yet](images/5ebe1ccf83ce.webp)

![Image on page 67, not described yet](images/9857141824f6.webp)

![Image on page 67, not described yet](images/77e2d457b75d.webp)

Ts(m, n) is replaced with:

1. T(m, i): This moves the value at location m to a new, unused location i.

2. T(n, m): This swaps the value at location n with the value at location m, performing the swap.

3. T(i, m): Finally, it restores the original value at location m to the new location i.

A URMs program P can be transformed into a URM-program P′ s. t. fpk= fp′k. We proceed by induction on ℎ, which is the number of Ts instructions in P.

- (ℎ= 0) → P is already a URM program, take P′ = P
- (ℎ→ℎ+ 1) → Let P has (ℎ+ 1) Ts instructions. The program can be seen as:

![Image on page 67, not described yet](images/57b9026fc767.webp)

![Image on page 67, not described yet](images/9981ff50d75d.webp)

![Image on page 67, not described yet](images/a262adf08968.webp)

![Image on page 67, not described yet](images/ec7b240cf720.webp)

![Image on page 67, not described yet](images/d7a375463f16.webp)

![Image on page 67, not described yet](images/93770caa6b1f.webp)

![Image on page 67, not described yet](images/3f1bcdbb1489.webp)

![Image on page 67, not described yet](images/fa0a1750c8e0.webp)

![Image on page 67, not described yet](images/66d5773a5645.webp)

![Image on page 67, not described yet](images/9187a012969c.webp)

![Image on page 67, not described yet](images/89feefea8133.webp)

![Image on page 67, not described yet](images/a41d8df129e0.webp)

![Image on page 67, not described yet](images/3feda42ad51e.webp)

![Image on page 67, not described yet](images/f0e5d3e9c2e2.webp)

![Image on page 67, not described yet](images/61d1fe70c48d.webp)

![Image on page 67, not described yet](images/d877864585a0.webp)

![Image on page 67, not described yet](images/9d955bf9ac1f.webp)

![Image on page 67, not described yet](images/93f6ce89bbc6.webp)

![Image on page 67, not described yet](images/b23e02588ffe.webp)

To complete the proof, we need:

- P always terminates (if it does) at time s+ 1

![Formula, read automatically: - i= max ({n \|Rn is used in P} ∪{k}) + 1](images/0043ed779593.webp)

- This equation calculates the maximum of two sets: the set of registers used in program P and the set k. The purpose of this is to ensure that the value of i is chosen to be greater than any register used in the program P.

Then, fp′k= fpk and P′′ has ℎ Ts instructions (hence, they compute the same instruction). Hence, by inductive hypothesis, there is a URM program P′s. t. fp′k= fp′′k. Thus, f= fpk= fp′′k= fp′k, i. e. f∈C The proof is wrong: we’re using the inductive hypothesis on P′′ which is not a URMs-program (it contains both T and Ts). You can make it work by proving a stronger assertion, specifically:

“Every program P which uses all instructions, including T and Ts can be transformed in a URM-program P′s. t. fpk= fp′k.” This way, using all we already know up until now, we can conclude the proof solidly (so, if it works for all values in induction, we can safely conclude).

- Consider URM−− without jump instructions. C−−⊈C

Proof

A URM−− program has this structure, and we know it terminates after l(p) = \# instructions in P steps:

![Image on page 68, not described yet](images/64a70a11f894.webp)

![Image on page 68, not described yet](images/a7bcff674c66.webp)

![Image on page 68, not described yet](images/cc49ac4a366b.webp)

![Image on page 68, not described yet](images/f94677641b38.webp)

![Image on page 68, not described yet](images/bdbc271bfa73.webp)

All functions in C−− are total (defined for all possible input values from its domain), so C−−⊈C, e.g. f: N→N, f(x) ↑∀x∈N (meaning it diverges for all values, because “program without jump always terminate”)

![Formula, read automatically: f∈C J(1,1,1)](images/0b14d1e7d0aa.webp)

![Formula, read automatically: f∉C−− because it is not total](images/a87330c1957b.webp)

(not sufficient to say “it uses jump” J(1,1,2) computes f(x) = x∈C−−; we’re basically saying this does not hold inside C−− because not in all cases can terminate if there’s a jump it doesn’t terminate and diverges).

Let’s restrict the program executing to unary functions (which take one argument or input); since there is no jump and it was the only way to alter the control independently from the input, we will always do the same thing

![Image on page 68, not described yet](images/5c1083b04743.webp)

![Image on page 68, not described yet](images/173b873ae1e4.webp)

The shape of the functions will be either f(x) = c or f(x) = x+ c, for a c suitable constant.

![Image on page 68, not described yet](images/c060a37d6fe6.webp)

![Image on page 68, not described yet](images/45f2885203c8.webp)

Denote r1(x, k) = content of R1 after k−step of computation starting from

We prove by induction on k that r1(x, k) = c or r1(x, k) = x+ c

![Formula, read automatically: - (k= 0) → r1(x, 0) = x= x+ 0, so c= 0 → OK](images/feae23327213.webp)

- (k→k+ 1) → By inductive hypothesis r1(x+ k) = c or r1(x, k) = x+ c for c∈ℕ

In this case we will have only three possibilities (given the fact that we can’t jump):

![Image on page 69, not described yet](images/a1023e332174.webp)

![Image on page 69, not described yet](images/137fceb20d17.webp)

![Image on page 69, not described yet](images/a52cafe749df.webp)

As said, three cases, so:

1) Ik+1 = Z(n), then we have two subcases (ind. hypoth.):

- n= 1, r1(x, k+ 1) = 0 (base case)
- n\> 1, r1(x, k+ 1) = r1(x, k) → OK, by inductive hypothesis, we have zeroed correctly 2) Ik+1 = S(n), again two subcases:
- n= 1, r1(x, k+ 1) = r(x, k) + 1 → OK, by inductive hypothesis (successor zero and all good) - n\> 1, r1(x, k+ 1) = r(x, k) → OK, by inductive hypothesis (proceeding inductively works) 3) Ik+1 = T(m, n), again two subcases:
- n\> 1 or m= 1, r1(x, k+ 1) = r1(x, k) → OK by inductive hypothesis

![Formula, read automatically: - n= 1 and m\> 1](images/411be8564654.webp)

In this subcase we’re lost, because transfer instructions can cause issues when trying to maintain a specific structure for *unary functions*, particularly when the transfer instructions lead to values that cannot be effectively controlled within the defined structure of unary functions (in other case, as seen inductively, we know which instruction comes next, here we don’t know it for sure).

![Image on page 69, not described yet](images/5deb02f3aa89.webp)

![Image on page 69, not described yet](images/21ef22ed3bb4.webp)

![Image on page 69, not described yet](images/68332a2c0a16.webp)

![Image on page 69, not described yet](images/53d387063a49.webp)

So, how do we proceed?

Idea 1: T(m, n) is “useless”. Ok, but this observation requires the jump to make it work.

The key observation is that the same property holds for all registers:

![Image on page 69, not described yet](images/714869ba82fe.webp)

r1(x, k) = content of Rn after k steps of computation, starting from

Show by induction on k that for all k

![Image on page 69, not described yet](images/91ab200abb32.webp)

![Image on page 69, not described yet](images/c3b9e9e3a3bb.webp)

![Image on page 69, not described yet](images/99bc085304f2.webp)

The proof goes smoothly in this case (exercise here, so we get one input plus the constant for the specific function). For ℎ−ary functions:

![Image on page 70, not described yet](images/df6cb4848cd5.webp)

![Image on page 70, not described yet](images/ac5e517fee24.webp)

![Image on page 70, not described yet](images/420f1a8894a6.webp)

Solution (made by me, to take with a grain of salt):

Given all these values, let’s try to solve this inductively in cases as seen until now. We have the function here, which will be used to compute all values and rj will store the intermediate computation value. We will express such function, for f(x1, … xn) with a new function g that computes ℎ+ 1 steps as:

![Formula, read automatically: f(x1, … xn) = g(r1(xk), r2(xk), … rn(xk))](images/80461a80a069.webp)

where this function operates on its arguments. Let’s show this inductively:

![Formula, read automatically: - k= 0 → rj(xj, 0) = 0 + c= c or rj(xj, 0) = xj+ c](images/1846c547f550.webp)

- k→k+ 1, assuming that for step k, rj(x, k) = c or rj(x, k) = x+ c, we will now show how this assumption extends to step k+1. rj(x, k) = c or rj(x, k) = x+ c, we will assume rj(x, k+ 1) =

![Formula, read automatically: c or rj(x, k+ 1) = x+ c](images/d141050a4e7b.webp)

- We introduce the function g as f(x1, . . . xn) = g(r1(xk), r2(xk), . . . , rn(xk) to represent the inductive computation. We will consider all the subcases as before, given the instruction Ik+1 for g and for a suitable constant c:

![Formula, read automatically: ▪ Z(n) • n= 1, rj(x, k+ 1) = 0, g(r1(x)) →OK • n\> 1, rj(x, k+ 1) = rj(x, k), g(r1(x, k)) →OK ▪ S(n) • n= 1, rj(x, k+ 1) = rj(x, k) + 1, g(r1(x, k+ 1) →OK • n\> 1, rj(x, k+ 1) = rj(x, k), g(r1(x, k) →OK ▪ T(m, n) • n\> 1 or m= 1, rj(x, k+ 1) = rj(x+ k)](images/9f1c5b0f0a65.webp)

- n= 1 and m\> 1, here it will hold for each instruction before given the property can be seen as transfer of data so rj(ℎ+ 1, x) is given by g(r1(xk), r2(xk) … rj−1(xk) given it’s defined linearly for all the function before

After examining the inductive step, we have shown that the properties we assumed for rj(x, k), namely rj(x, k) = c or rj(x, k) = x+ c, extend to step k+ 1. This extension has been demonstrated through the function g, which operates on the intermediate values r1(xk), r2(xk), . . . , rn(xk) to represent the inductive computation for f(x1, . . . xn).

In summary, we have successfully established that for all steps k, the properties for rj(x, k) hold, and by extension, the computed function f(x1, . . . xn) is of the desired form:

![Formula, read automatically: f(x1, . . . xn) = c or f(x1, . . . xn) = xj+ c](images/1df078cd7941.webp)

This completes the inductive proof, confirming that the functions adhere to the specified structure.

### 6 DECIDABLE PREDICATES

In mathematics, we often want to express *properties*. Consider as mathematical property the *divisor*:

![Formula, read automatically: div(x, y) = x divides y, div⊆ℕ x ℕ](images/7e5f5b83c4c1.webp)

![Formula, read automatically: div= {(n, m∗k) \| n, k∈ℕ}](images/dcacbc242092.webp)

As computer scientists, we can also see the divisor as a function:

![Formula, read automatically: div: ℕ x ℕ→{true, false}](images/3dccf7afee32.webp)

![Image on page 71, not described yet](images/d3eee8668f9f.webp)

In the context of computability and formal logic, we introduce the concept of a predicate, which is a statement or function that takes one or more inputs and evaluates to either *true* or *false*, typically based on some condition or relationship.

The k−ary predicate on ℕ indicates the property Q(x1, … xk) can be true or false for a set of values, formally describing:

- a function Q∶ℕk→{true, false} (note that we represent 0 = true, 1 = false as values) - a set Q⊆ℕk

We write Q(x1, … xk) to denote (x1, … xk) ∈Q or Q(x1, … xk) = true. This means Q will be computable if there exists a k-tuple (x1, … xk) returning true if Q(x1, … xk), false otherwise.

Then, given Q(x1, xk) ⊆ℕk. We say it’s decidable if the *characteristic function* (also called *indicator* *function*, used to represent a specific property or set membership in a binary way) is like:

![Formula, read automatically: xQ: ℕk→ℕ](images/a14d98aa09f4.webp)

![Formula, read automatically: xQ(x1, xk) = {1 if Q(x1, … , xk) is URM−computable } 0 otℎerwise](images/a817e5957428.webp)

Remember also xQ is a total function (again, defined for all possible input values from its domain and decidability of predicates involves only total functions in the process).

Let’s give some examples of decidable predicates:

1) Equality

![Formula, read automatically: Q(x1, x2) ⊆ℕ2](images/6cd7ee7d5bdd.webp)

![Formula, read automatically: Q(x1, x2) = x1 = x2 decidable xQ: ℕ2 →ℕ](images/ee177d233410.webp)

![Formula, read automatically: xQ(x1, x2) = {1 if x1 = x2 0 otℎerwise}](images/cd6d83d9619f.webp)

![Image on page 71, not described yet](images/0bcc004ed0e5.webp)

![Image on page 71, not described yet](images/d09c9e1c0059.webp)

![Image on page 71, not described yet](images/4db38716a500.webp)

This function essentially encodes the result of applying the predicate Q(x1, x2) to a pair of natural numbers. It returns 1 if the numbers are equal (satisfying the predicate Q) and 0 if they are not.

Now, let's see how this program works to compute xQ(x1, x2):

- If x1 = x2, the program executes the jump in instruction 1, which sends it to instruction 3. It then increments register 3, making it 1, and transfers this value to register 1 (x1).
- If x1 ≠x2, the program keeps looping at instruction 2 (the self-jump) without changing the value of register 3. Therefore, register 1 (x1) remains 0.

So, after the execution of this program, register 1 will contain either 1 (if x1 = x2) or 0 (if x1 ≠x2), which corresponds to the value of xQ(x1, x2).

2) Parity of a number

![Formula, read automatically: Q(x) = "x is even" decidable](images/87a37b250489.webp)

![Image on page 72, not described yet](images/682df31e0f36.webp)

![Image on page 72, not described yet](images/3a02acbd6573.webp)

![Image on page 72, not described yet](images/795747b9fd7b.webp)

![Image on page 72, not described yet](images/bcc1eb0b0662.webp)

![Image on page 72, not described yet](images/9b72f1bf59a5.webp)

![Image on page 72, not described yet](images/8370e00f27d4.webp)

![Image on page 72, not described yet](images/203bab17e80e.webp)

![Image on page 72, not described yet](images/23f78a6bd53a.webp)

The program essentially starts with k at 0 and checks whether x is equal to k. If x is equal to k, it means that x is even, so it increments the result r. If x is not equal to k, the program increments k and repeats the process. This continues until x is equal to k, at which point r is set to 1, indicating that x is even.

In memory, there is the following situation:

![Image on page 72, not described yet](images/c067419a11c8.webp)

The program employs a simple iterative approach to determine if a given number x is even, and it does so by incrementing k until it matches x. If the program exits with r equal to 1, it means that x is even. This program effectively computes the characteristic function for the predicate "x is even," making it a decidable problem.

Let’s make a digression, using computability not only confined to a specific model, but resorting to the notion of effective encoding (used to map elements from one set \[the domain\] to elements in another set, typically inside natural numbers) in a way that is algorithmically or effectively computable.

#### 6.1 COMPUTABILITY ON OTHER DOMAINS

This allows us to extend the concept to other domains, defining then the computability on other domains. Consider we’re interested in computability of a domain D of objects, which is countable (so one-to-one correspondence with natural numbers), and:

![Formula, read automatically: α: D→ℕ, bijective "effective"](images/6fd1846761ad.webp)

Let’s specify each notation verbally:

- *bijective* means “establishing a one-to-one correspondence (bijective mapping) between elements in the domain and the set of natural numbers”.
- *effective* means “the process of encoding an element from the domain to a natural number should be algorithmically computable”
- there exists an *inverse function*, which should map natural numbers back to elements in the domain *effectively* (so α and a−1 are effective)
- once an effective encoding is established (α: D →ℕ), it can be employed to define computability on the domain D. This means that functions and predicates over D can be represented using natural numbers through the encoding.

Consider for example the strings domain Σ, where its size is smaller than real numbers set and it’s countable or other sets like Aω (infinite sequences of elements from a given set, also called *streams*), Q, Z.

Let’s define a *computable function on a generic domain*; given f: D→D function we say is computable if:

![Image on page 73, not described yet](images/0e9b7c12cf27.webp)

is URM-computable (the symbol ∘ means the composition of functions)

In words: if f is defined, if α and its inverse are effective, f∗ is computable (you can see the mapping).

Practically, if we act on domains unrelated to that of natural numbers and want to check whether such a function is computable, it will be sufficient if its respective encoded function is.

Let’s see this more concretely, shall we? Suppose we want to pose *computability on the integer numbers* (over Z). We the need an encoding α: Z→ℕ, given the following encoding:

![Image on page 73, not described yet](images/0e1f8ac915cb.webp)

![Image on page 73, not described yet](images/e63c43d2dfc1.webp)

![Image on page 73, not described yet](images/ed93ffd3d4e7.webp)

![Image on page 73, not described yet](images/b242586364a3.webp)

![Image on page 73, not described yet](images/2cdf29349ee1.webp)

![Image on page 73, not described yet](images/bf779a5a8165.webp)

![Image on page 73, not described yet](images/e1ce1c236afb.webp)

![Image on page 73, not described yet](images/eb70409f63ab.webp)

![Image on page 73, not described yet](images/127233c2c339.webp)

which is an effective function with inverse:

![Formula, read automatically: n 2 , n is even](images/0a47644f9319.webp)

![Formula, read automatically: α−1(n) = {−(n+ 1)](images/75be9d469953.webp)

![Formula, read automatically: 2 , n is odd](images/6cf758dbbd1b.webp)

Consider then the absolute value function:

![Formula, read automatically: f(z) = \|z\|](images/107978948411.webp)

Is this one computable? In this encoding, it is.

![Image on page 74, not described yet](images/31e389a8dad7.webp)

In the final part where f(n) is expressed for even and odd cases, it shows how the composition of functions and the encoding function α results in a computable function (for all cases). Specifically:

1. If n is even: In this case, f(n) is computed as α(\|n\|), which simplifies to α(n). This means that when n is even, the absolute value of n is the same as n itself, and the composition function f is equal to α(n).

2. If n is odd: In this case, f(n) is computed as α(\|n\|), which simplifies to \`α(n+ 1)\`. When n is odd, the absolute value of n is n+ 1 because the negative of an odd integer is one more than its absolute value. Therefore, the composition function f is equal to α(n+ 1) when n is odd.

The expressions show how f(n) behaves for even and odd values of n in terms of the encoding function α. The goal of these expressions is to demonstrate that f is URM-computable for all cases, making the function f(z) = \|z\| computable on the integers Z by encoding and decoding integers using α and its inverse α⁻¹.

### 7 GENERATION OF COMPUTABLE FUNCTIONS

A function will be *computable* if it can be obtained from a set of basic operations that are known to be computable. Essentially, we show that having two functions f1, f2 we produce an operation inside op(f1, f2) in a way that composing them (for example, via op(f1, f2)) is still in C.

The class C will be closed under:

![Image on page 75, not described yet](images/251c1c33e8bf.webp)

- (generalized) composition

![Image on page 75, not described yet](images/b8f06949e7ee.webp)

- primitive recursion
- unbounded minimalisation

To prove a function f is computable, we can write a

URM program of use the closure theorems of C choosing the operations carefully (the ones listed above).

The basic functions following are URM-computable:

1) Constant zero

![Formula, read automatically: Z: ℕk→ℕ, Z(x⃗) = 0, (x1, … xk) ↦0, ∀x⃗∈ℕk](images/324df0fe1cbc.webp)

2) Successor

![Formula, read automatically: S: ℕ→ℕ, S(x) = x+ 1, ∀x∈ℕ](images/9d85af80b362.webp)

3) Projection

![Formula, read automatically: Ujk, Ujk(x⃗) = xj, (x1, … xk) ↦xi, ∀x∈ℕk](images/89fd5809f3b1.webp)

They are in C as they are computed respectively by:

1) z computed by Z(1)

2) s computed by S(1)

3) Uikcomputed by T(i, 1)

Consider also, as a side note, identity is a special projection, basically over all natural numbers.

To prove the closure properties we will need to “combine” programs so we need some notation that we will give now. Given a URM program P, we define:

- ρ(P) = max{n \| register Rn is referred in P} \[aka *largest register index*\]
- l(P) = lengtℎ of P \[aka *number of instructions* in P\]
- P if in *standard form* if, whenever it terminates, it does so at an instruction l(P) + 1
- for each J(m, n, t) instruction, t≤l(P) + 1 (stopping at instruction l(P) + 1 as just said)

We can define concatenation of programs: given P, Q programs (from now on we assume they are standard), we combine programs in such a way that is computable.

So, starting from P, Q, their concatenation is obtained by considering P followed by the instructions of Q and updating instructions properly:

![Image on page 76, not described yet](images/527099c5a44e.webp)

![Image on page 76, not described yet](images/8a86d00c1566.webp)

![Image on page 76, not described yet](images/35d3ca6f5743.webp)

![Image on page 76, not described yet](images/beb720f4dbba.webp)

![Image on page 76, not described yet](images/3965b7a47228.webp)

- Given P a program we write P\[i1, … ik→i\] program taking the input from Ri1, … , Rik and outputs in Ri without assuming registers different from the input are set to 0. We do this by using transfer and reset operations, executing up until ρ, so last instruction given the whole register space.
- More precisely, it we express P\[i1, … ik→i\] as follows:

![Image on page 76, not described yet](images/66bd659b7ddd.webp)

![Image on page 76, not described yet](images/39f1bbba4657.webp)

![Image on page 76, not described yet](images/5a8dd255c208.webp)

![Image on page 76, not described yet](images/e3f75f2027e4.webp)

![Image on page 76, not described yet](images/b0d8d6a01049.webp)

![Image on page 76, not described yet](images/d89484328561.webp)

![Image on page 76, not described yet](images/fc4f68937de6.webp)

![Image on page 76, not described yet](images/d7aa9fe3fff3.webp)

![Image on page 76, not described yet](images/948e9a6a4dd4.webp)

![Image on page 76, not described yet](images/c33f936289ab.webp)

![Image on page 76, not described yet](images/0ea94a1741f9.webp)

![Image on page 76, not described yet](images/05b9a890c04b.webp)

Exercise: Write (\*) properly in this case

Solution: We write the program as T(2,1), Z(2), P, T(1,1), so we just transfer a value from the output register, do a reset operation and transfer the value back again inside the original register, considering the problem structure.

#### 7.1 GENERALIZED COMPOSITION

We define the composition, given f: ℕk→ℕ, g1, … gk:ℕn→ℕ you define ℎ: ℕn→ℕ for x⃗∈ℕn

![Image on page 76, not described yet](images/b26b9a199c6f.webp)

(In words: the composition function will be made on all the subfunctions if they all halt)

For example, consider:

![Formula, read automatically: z(x) = 0, ∀x](images/9f4cd2187e02.webp)

![Formula, read automatically: ∅(x) ↑∀x z(∅(x)) ↑∀x](images/a46439090636.webp)

(In words: we use the empty set function, so the emptying on all values is defined for all x and subdomains) Another example:

![Formula, read automatically: U1 2(x, y) = x U1 2(x, ∅(y)) ↑ ∀x, y](images/0346bf50ba9e.webp)

(In words: composition holds for both values inside functions and if value is not zero, it will output the first, otherwise it just diverges)

Now, we argue C is closed under *generalized composition*.

Proof

Given f: ℕk→ℕ, g1, … gk:ℕn→ℕ in C and consider ℎ: ℕ→ℕ, ℎ(x⃗) = f(g1(x⃗), … gk(x⃗)) is in C.

Let F, G1, … Gk be programs (in standard form) for f, g1, … gk. The program for ℎ can be:

![Image on page 77, not described yet](images/6f79aee735b9.webp)

It is important to note that the registers from m+ 1 onwards can be used freely without the risk of interferences. Let us consider here the largest possible register, so m= {max (ρ(F), ρ(G1), . . ρ(Gk), k, n}.

The program ℎ for composition then is:

![Image on page 77, not described yet](images/b01c35b45ef9.webp)

In words, the composition program provides inputs using additional registers and auxiliary input, then applying transfer operation on each following register and finally computing the result.

Because the following registers can compute the result, if it was defined before, the property continues to hold.

We then conclude that ℎ∈C

Let’s give another example: f(x1, xn) = x1 + x2 known to be in C. We define g: ℕ2 →ℕ with g(x1, x2, x3) = x1 + x2 + x3 = f(f(x1, x2), x3). Are we really doing generalized composition? Yes, but we can use projection.

3(x⃗), ℕ3 →ℕ (we use projection on x1) and then x2 as

We define such projection on f(f(x1, x2), x3) as U1 3(x), ℕ3 →ℕ (again, projection on x2). This way, we will have a function of three arguments correctly U2 using generalized composition, having finally:

![Image on page 77, not described yet](images/959f4c2dfa91.webp)

Basically, in drawing form:

![Image on page 78, not described yet](images/66fbddb9ead3.webp)

![Image on page 78, not described yet](images/c6da5cc4d624.webp)

![Image on page 78, not described yet](images/89fefe04d04a.webp)

![Image on page 78, not described yet](images/bac5b48f3480.webp)

![Image on page 78, not described yet](images/2c374348f570.webp)

![Image on page 78, not described yet](images/43b9abcd4712.webp)

![Image on page 78, not described yet](images/8a2112b8df03.webp)

![Image on page 78, not described yet](images/265bf4ccece6.webp)

![Image on page 78, not described yet](images/f14e86ec0c26.webp)

![Image on page 78, not described yet](images/b7d9384797f5.webp)

Another example: let F: ℕ→ℕ computable, Qf(x, y) = "f(x) = y" decidable?

![Formula, read automatically: χQf(x, y) = {1 if f(x) = y, 0 otℎerwise} computable?](images/9ced05829bbe.webp)

![Formula, read automatically: χQf(x, y) = {1, if f(x) = y 0, otℎerwise](images/9e6d5e9a8669.webp)

We know that χEq: ℕ2 →ℕ, χEq(x, y) = {1, if f(x) = y 0, otℎerwise is computable. We then obtain the computable result via composition (χEq means equality and we know it’s computable).

![Image on page 78, not described yet](images/76817d8da6e1.webp)

There is a big problem: we’re not considering the case of F undefined (we assumed F was total, but that seems not to be the case, because the function is partial, so we map *some* values). To have it correct, change the definition of the predicate putting: “let F: ℕ→ℕ computable and total”, thus it will work.

#### 7.2 PRIMITIVE RECURSION

Recursion is a familiar concept to us computer scientists: it allows to define a function specifying its values in terms of other values of the same function (while other functions are possibly already defined).

Two classic examples of those:

(1) the *factorial* (the product of all positive integers less than or equal to a given positive integer)

![Image on page 78, not described yet](images/5e7b35a85948.webp)

(2) *Fibonacci* (a sequence in which each number is the sum of the two preceding ones)

![Image on page 78, not described yet](images/938e5fb3c4ad.webp)

In our case we define a very basic and “controlled” version of recursion (also from domains, you can see they are recursively defined). Let’s give a proper definition then.

Given f: ℕk→ℕ and g: ℕk+2 →ℕ functions, define ℎ: ℕk+1 →ℕ by primitive recursion as follows:

![Image on page 79, not described yet](images/ca3c18691b16.webp)

So, the definition of ℎ combines f and g to compute its value for different inputs. It starts with a base case where ℎ equals f for input 0 and then uses the recursive case to compute ℎ for other values by using both g and the previously computed values of ℎ.

The function ℎ exists or that it is unique, and circularity of the definition is avoided by thinking of the values for ℎ(x, y). Unless f, g are total, then ℎ may not be total.

We define a set of functions over the natural numbers, an operator for computing the recursive formula, a function of fixed points (definition of this given here – will become useful later on) where there is always an upper bound which allows us to do operation in the continuous (so, always inductively defined).

This can be drawn as:

![Image on page 79, not described yet](images/d65fda11cef3.webp)

![Image on page 79, not described yet](images/3cb4cbdda980.webp)

![Image on page 79, not described yet](images/e5d3131f98fb.webp)

![Image on page 79, not described yet](images/43fb1121f461.webp)

![Image on page 79, not described yet](images/519d3882b19c.webp)

![Image on page 79, not described yet](images/6e25d774c3cf.webp)

![Image on page 79, not described yet](images/275653107b9c.webp)

We just say here: there might be problems given the recursive nature of computation if it doesn’t match our requirements. Even more concisely: it’s possible to show this is defined for every natural number “on the same function”, given there are fixed points involved and it’s continuous (always holds).

Let’s give other examples.

Consider the sum function:

![Formula, read automatically: ℎ: ℕ2 →ℕ, ℎ(x, y) = x+ y](images/827bc2cb8ddd.webp)

![Image on page 79, not described yet](images/8823e4d129df.webp)

![Image on page 79, not described yet](images/902543a92a50.webp)

Then we define the product function:

![Formula, read automatically: ℎ′: ℕ2 →ℕ, ℎ′(x, y) = x∗y](images/2f276ebd6579.webp)

![Image on page 79, not described yet](images/23deb9ff225d.webp)

![Image on page 79, not described yet](images/2096f50c458d.webp)

Proposition

C is closed by primitive recursion, so:

- functions obtained from total functions by generalized composition are total
- functions obtained from total functions by primitive recursion are total

Proof

Let: f: ℕk→ℕ, g: ℕk+2 →ℕ be in C and let F, G programs in standard form for f, g. We want to prove that ℎ: ℕk+1 →ℕ defined through primitive recursion:

![Image on page 79, not described yet](images/8f5913fbba4c.webp)

is computable.

![Image on page 80, not described yet](images/d1868c6d399b.webp)

Basically, we compute and instruction, then save the next and use registers not used to save the next instruction which needs to be computed.

![Image on page 80, not described yet](images/9462c4ac87c0.webp)

![Image on page 80, not described yet](images/5df903d1ec0f.webp)

![Image on page 80, not described yet](images/71739017fab9.webp)

![Image on page 80, not described yet](images/e298e5011a66.webp)

![Image on page 80, not described yet](images/964122ecae28.webp)

![Image on page 80, not described yet](images/4a9ba86fb967.webp)

![Image on page 80, not described yet](images/8bfe74848ae7.webp)

![Image on page 80, not described yet](images/3acb6f0461e5.webp)

![Image on page 80, not described yet](images/7274715dc4b9.webp)

![Image on page 80, not described yet](images/af4654eb5c5b.webp)

![Image on page 80, not described yet](images/cc94829b73f8.webp)

Essentially, we compute the following instruction until we get to i= y.

![Image on page 80, not described yet](images/3a5d11c2d3be.webp)

![Image on page 80, not described yet](images/60902405344a.webp)

![Image on page 80, not described yet](images/2551d032ebfb.webp)

![Image on page 80, not described yet](images/34befc598650.webp)

In words: we’re just making a for loop using closure under primitive recursion (a function that can be computed by a computer program whose loops are all "for" loops) and under composition (so, each previous function can be used to compute the following one).

We simply go ahead until we reach i= y; to avoid conflicts, we determine the maximum register m ensuring there’s enough space to do so, simply compute continuously given the problem conditions. It’s basically like implementing recursion through iteration, given each instruction gets taken and handled iteratively to a possible next register.

7.2.1 Functions defined by primitive recursion

We define a list of computable functions, implementing recursion through composition.

- *sum* x+ y

![Image on page 81, not described yet](images/bec9f5a6a49c.webp)

- *product* x∗y

![Image on page 81, not described yet](images/31533f2e2a89.webp)

- *exponential* xy

![Image on page 81, not described yet](images/6c6f9ddbebde.webp)

- *predecessor* y−1

![Image on page 81, not described yet](images/51d625d2850b.webp)

![Image on page 81, not described yet](images/99e2a47f21c3.webp)

- *difference*

![Image on page 81, not described yet](images/fa5ce795a711.webp)

![Image on page 81, not described yet](images/a68c070a1613.webp)

![Image on page 81, not described yet](images/20033845fa20.webp)

- *sign*

![Image on page 81, not described yet](images/5bb4dc4ce5b5.webp)

- *negative sign* (or *complement sign*)

![Image on page 81, not described yet](images/6506c85197e0.webp)

![Image on page 81, not described yet](images/166f0baed7ee.webp)

![Image on page 82, not described yet](images/53f5ed066807.webp)

![Image on page 82, not described yet](images/7b6d81df7f22.webp)

- *minimum*

![Image on page 82, not described yet](images/a0ebd7631bb7.webp)

- *maximum*

![Image on page 82, not described yet](images/055f3d083d23.webp)

![Image on page 82, not described yet](images/1fa18ea442c0.webp)

- *remainder*, specifically the remainder of the integer division of y by x

![Image on page 82, not described yet](images/879083008fb5.webp)

We might see it visually like the following: increment the number and the results changes, incrementing the remainder and the y value accordingly, only if next multiple is not hit.

![Image on page 82, not described yet](images/c6e3e9d1768e.webp)

By far, we use the definition by primitive recursion:

![Image on page 82, not described yet](images/7e49615e64da.webp)

![Image on page 82, not described yet](images/e0b7fae3d110.webp)

- *quotient*,

![Image on page 82, not described yet](images/ec6a0b2a9550.webp)

![Image on page 82, not described yet](images/f6c3ec4f279d.webp)

![Image on page 82, not described yet](images/c551bdc7df18.webp)

Let’s give a *definition* *by cases*; let f1, … fn: ℕk→ℕ total and computable and Q1(x⃗), … Qn(x⃗) ⊆ℕk decidable (mutually exclusive between each other) predicates ∀x ∃! j Qj(x⃗) (so, for each, exactly one of Q1, … Qn holds) and let f: ℕk→ℕ total computable where:

![Image on page 82, not described yet](images/62dff517e074.webp)

then f is computable and total.

![Image on page 83, not described yet](images/e0f7c29ec442.webp)

![Image on page 83, not described yet](images/b67e547e96d3.webp)

![Image on page 83, not described yet](images/5bfa12e45229.webp)

![Image on page 83, not described yet](images/07fea9433e67.webp)

![Formula, read automatically: f(x⃗) = f1(x⃗) ∗xQ1(x⃗) + f2(x⃗) ∗xQ2(x⃗) + ⋯fn(x⃗) ∗xQn(x⃗)](images/eced78c9a1f5.webp)

So essentially, the right function will be selected and effectively computed, given all the marked functions are computable (sum and product) and composition is itself computable. We then conclude f is computable.

Still, there is a mistake one can do: not assuming the functions are total; this way, the proof will never be correct. Let’s show a counterexample:

![Formula, read automatically: n= 2 f1(x) = x ∀x computable Q1(x) = true ∀x](images/3b9f4f164066.webp)

![Formula, read automatically: f2(x) ↑ ∀x Q2(x) = false ∀x](images/9bb8d29fd78f.webp)

![Formula, read automatically: f(x) = {f1(x) if Q1(x), f2(x) if Q2(x)} = f1(x) = x ∀x](images/f79755fddcc0.webp)

![Image on page 83, not described yet](images/c39624819e2a.webp)

![Image on page 83, not described yet](images/0ec61e276c74.webp)

![Image on page 83, not described yet](images/9e3cd1d55724.webp)

The mistake in the given statement is the assumption that f2(x) is computable for all x, which is not the case in this counterexample (because it’s explicitly told it diverges). Therefore, the statement is not valid.

Important: We have a proof only if the component functions are total, otherwise it will be always undefined. *The proof is wrong if we don’t assume totality of functions*; keep in mind that *for now*.

Let’s define the algebra of decidability. Let Q1(x⃗), Q2(x⃗) ⊆ℕk be decidable predicates. Then:

![Formula, read automatically: 1) ¬Q1(x⃗) 2) Q1(x⃗) ∧Q2(x⃗) 3) Q1(x⃗) ∨Q2(x⃗)](images/64f36b570cb9.webp)

can be considered decidable.

Proof

1) x¬Q1(x⃗⃗) = {1 if ¬Q1(x⃗⃗),0 if Q1(x⃗⃗) = sg(xQ1(x⃗⃗)) (evaluates to 1 if true, 0 if false) 2) xQ1∧Q2(x⃗⃗) = xQ1(x⃗⃗) ∗xQ2(x⃗⃗)) (evaluates to 1 if both are true, to 0 if one of them is false) 3) xQ1∨Q2 = sg(xQ1(x⃗⃗) + xQ2(x⃗⃗) (evaluates to 1 if either of them is true, to 0 if both are false)

#### 7.3 BOUNDED SUM, BOUNDED PRODUCT AND BOUNDED QUANTIFICATION

Let f(x⃗, z), f: ℕk+1 be a total computable function and let’s define ℎ: ℕk+1 →ℕ.

Then, we define the bounded sum as follows (composition of primitive recursive functions – total since f is:

![Formula, read automatically: ℎ(x⃗, y) = f(x⃗, 0) + f(x⃗, 1) + f(x⃗, y−1) = ∑f(x⃗, z) z\<y](images/a131b79d8bc0.webp)

![Image on page 83, not described yet](images/964e8e0e2b9c.webp)

In simpler terms, it’s like adding up the values of the function for all z starting from 0 up to y. It starts with 0 for ℎ(x⃗⃗, 0) and then, for each increment of y, adds the value of f(x⃗⃗, y) to the previous total.

The bounded product ∏ f(x⃗⃗, z) z\<y is defined as follows:

![Image on page 84, not described yet](images/df2f5eee9f4e.webp)

It's like taking the product of the results for all z starting from 0 up to y.

By closure under composition, the bound can be a total computable function. Another consequence concerns the decidability of the bounded quantification of predicates.

Let Q(x⃗, z) decidable:

![Image on page 84, not described yet](images/a1b40e215d00.webp)

![Image on page 84, not described yet](images/aa5edfa4d79c.webp)

![Formula, read automatically: 1) ∀z\< y, Q(x⃗, z) 2) ∃z\< y, Q(x⃗, z)](images/2401f9ced845.webp)

Solution

Essentially, use this lemma from notes:

![Image on page 84, not described yet](images/c0489ee24798.webp)

and consider everything is defined by primitive recursion, so you have:

1)

![Formula, read automatically: g(x⃗, 0) = 0](images/eb1496dce3ba.webp)

![Formula, read automatically: g(x⃗, y+ 1) = g(x⃗, y) ∗f(x⃗, y)](images/7ec1ef9e0a9f.webp)

2)

![Formula, read automatically: g(x⃗, 0) = 0](images/c2d6ab2a1d73.webp)

![Formula, read automatically: g(x⃗, y+ 1) = g(x⃗, y) ∗f(x⃗, y)](images/30db8bc0fc46.webp)

We can also determine, since bound is computable, bounded quantification is decidable.

![Image on page 84, not described yet](images/76e3172b9e24.webp)

![Image on page 84, not described yet](images/f2c82a88044c.webp)

#### 7.4 BOUNDED MINIMALISATION

Let’s also define the bounded minimalisation. Given a total function f: ℕk+1 →ℕ, define a function ℎ: ℕk+1 →ℕ as follows:

![Formula, read automatically: ℎ(x,⃗⃗⃗⃗y) = {z, minimum z\< y s. t. f(x⃗, z) = 0 if it exists y, if tℎere is no sucℎ z](images/7ee447204728.webp)

![Image on page 85, not described yet](images/57a893f4d5ac.webp)

![Image on page 85, not described yet](images/c5cd88e4fa47.webp)

This is very useful to prove computability of functions; here, we would write ℎ(x,⃗⃗⃗⃗y) = μz\< y(f(x⃗⃗⃗,z) = 0). As such, this is called *bounded minimalisation operator/bounded* μ−*operator*.

In simpler terms, ℎ searches for the smallest integer z (less than y) at which the function f(x⃗, z) becomes equal to 0. If it finds such a z, it returns that value. If there is no such z, it returns y.

![Image on page 85, not described yet](images/1e930b91ac36.webp)

Observation: If f is computable then ℎ(x⃗, y) = μz\< y. f(x⃗, z) = 0 computable

The observation correctly emphasizes that when the original function f is computable, the process of finding this minimum value z, as described, is also computable (via composition of computable sum/product/sign)

Proof

![Image on page 85, not described yet](images/064db2a213e4.webp)

We then prove the above, defined this way, is then defined by primitive recursion. Let’s observe the following functions are computable:

1)

![Formula, read automatically: div: ℕ2 →ℕ](images/28b0b2a805a8.webp)

![Formula, read automatically: div(x, y) = { 1, if x divides y 0, otℎerwise= sg(rm(x, y))](images/55118a90e109.webp)

(the division can be also written as the negation of remainder, so it will be 1 if there is no rest, 0 otherwise, as you see here for dividing)

![Image on page 86, not described yet](images/ecd9c0158097.webp)

2)

We can put the non-strict bound there, like z\< x. Formally, we can say that is defined via composition over the previous function, posing y\< x+ 1 (given its recursive nature, we compute the current one if the last one was computed already, so if y\< x holds, it will hold y\< x+ 1).

3)

![Formula, read automatically: Pr(x) = {1 x is prime, 0 otℎerwise}](images/135fc4e333dd.webp)

![Formula, read automatically: x is prime iff tℎe only divisors of x are x and 1 witℎ x≠1](images/3bf5e69e2d5e.webp)

![Formula, read automatically: x ℎas exactly z divisors](images/002759f6ce25.webp)

![Formula, read automatically: Pr(x) = sg(\|D(x) −z\|)](images/aef3449cb69c.webp)

(So, it calculates the absolute difference between the number of divisors of x and the given value z. This difference measures how far the number of divisors of x is from z, in other terms, we can compute this absolute difference as \|x−y\| = (x−y) + (y−x)).

4)

![Formula, read automatically: Px= xtℎ prime number](images/7197a7739820.webp)

![Formula, read automatically: p0 = 0, p1 = 2, p3 = 5, p4 = 7 …](images/170704717178.webp)

We use primitive recursion to do this.

![Formula, read automatically: {px+1 = " " μz z prime and z \> px " " p0 = 0](images/f2cdd2abe714.webp)

The goal is to find a number z that is prime and greater than the xtℎ prime (px); there, we use quotes there because this is not a formal definition. So, let’s define the search for the prime number properly, bounded to the recursive product of all the other factors.

![Formula, read automatically: Pz(z) ∧z\> px](images/46a5c6e20797.webp)

![Formula, read automatically: = μz≤(∏Pi) + 1 sg(Pz(z) ∗sg(z−px)) n i=1](images/40ff10e68286.webp)

n

![Formula, read automatically: infact px+1 ≤(∏pi) + 1](images/57d71dccfe65.webp)

![Image on page 87, not described yet](images/c2723fd0a1c7.webp)

![Image on page 87, not described yet](images/00392c46139b.webp)

Let p be a prime divisor of then p≠pi ∀i= 1 … x,

![Image on page 87, not described yet](images/0ce49dc313a2.webp)

![Formula, read automatically: otℎerwise if p= pj for j≤x](images/8f359c8d91a9.webp)

![Formula, read automatically: i=1](images/69a057c2d4c5.webp)

x

![Formula, read automatically: but p \| (∏pi) + 1](images/5e09977ffe6c.webp)

![Formula, read automatically: i=1](images/a63c5e6210ed.webp)

![Formula, read automatically: →p \| 1 →p= 1 not prime](images/f30cf942aa80.webp)

x

![Formula, read automatically: ⇒p≥px+1 ⇒(∏pi) + 1 ≥p≥px+1](images/2013bfd37b17.webp)

![Formula, read automatically: i=1](images/81021514b76d.webp)

In summary, this argument demonstrates that if p is a prime divisor of the product of the first n prime numbers plus 1, it cannot be equal to any of the first x primes. Instead, it must be greater than or equal to the (x+ 1)tℎ prime, which is the next one in the sequence. This establishes the relationship between prime divisors and the order of primes in the sequence, recursively because it’s bounded.

5)

![Formula, read automatically: (x)y= exponent of py in tℎe prime factorisation of x](images/e89e2325a775.webp)

![Formula, read automatically: E. g. 20 = 22 30 51](images/be60327b11bc.webp)

![Formula, read automatically: (20)1 = exponent of p1 = 2 →(20)1 = 2](images/ced6d2a7346d.webp)

![Formula, read automatically: (20)2 = ⋯p2 = 3 →(20)2 = 0](images/771fab286a43.webp)

![Formula, read automatically: (20)3 = 1](images/3108892d092e.webp)

![Formula, read automatically: (20)4 = 0](images/5004a5ff2ec5.webp)

![Formula, read automatically: (x)y= maxz s. t. pyz divides x](images/f2e66d5b913e.webp)

![Formula, read automatically: = max z s. t. div (pyz, x) = 1](images/9071817c0f37.webp)

![Formula, read automatically: = minz s, t, div(pyz+1, x) = 0](images/4d1ffbcc128d.webp)

![Formula, read automatically: = μz s. t. div(pyz+1, x)](images/177c1a27597c.webp)

When we calculate (x)y, we're essentially finding the exponent to which the prime number py is raised in the prime factorization of x. This implies that we're looking for the minimum z such that if we consider py raised to (z+ 1), it's no longer a divisor of x. Via bounded minimalisation, (x)y represents the highest exponent to which the prime number py can be raised in the prime factorization of x.

Hence, we conclude this is computable by bounded minimalisation.

Also, the following functions are computable:

![Image on page 88, not described yet](images/100cec2c2d6c.webp)

This seems strictly rigid, but let’s reason on another example, the *Fibonacci function*.

The Fibonacci function, as conventionally defined with two base cases and a recursive relationship involving the previous two values, is not a strictly primitive recursive function in the traditional sense of primitive recursion within computability theory.

The reason for this lies in the binary nature of the recursive relationship (adding the previous two values), which goes beyond the simple predecessor relationship found in typical primitive recursive functions. Given that f(y+ 2) is defined in terms of f(y) and f(y+ 1), it does not completely adhere to the classical primitive recursion schema (because the inductive step requires a prior pair of values).

![Formula, read automatically: { f(1) = 1 f(0) = 1 f(n+ 2) = f(n) + f(n+ 1)](images/26a59b558b4a.webp)

![Image on page 88, not described yet](images/c38d0a0b4333.webp)

We can show that f is computable by resorting to a new function g:

![Formula, read automatically: g: ℕ→ℕ2](images/7c93a647ffcb.webp)

![Formula, read automatically: g(n) = (f(n), f(n+ 1))](images/93635e55b809.webp)

#### 7.5 ENCODING IN PAIRS

Let’s see an encoding in ℕ of pairs (and n-tuples) of natural numbers that will be useful for some considerations on recursion. Define a pair encoding as, given D= ℕ2

![Image on page 89, not described yet](images/5a7655c62085.webp)

A pair encoding refers to a method of representing ordered pairs (and n-tuples) of natural numbers using a single natural number. The goal is to encode the information in a way that preserves the relationship between the elements of the pair or tuple while allowing for effective (computable) operations on these encodings.

Note π is bijective (uniquely decode for original pair to encoding) and effective (encoding/decoding are computable), so computable. For example, if you have a pair (x, y), you can use π to encode it as a single natural number π(x, y). Later, you can use the inverse operation to decode the original pair from the encoded value.

We also have π−1 effective and can be characterized in terms of two computable functions π1 and π2 that give the first and second component of a natural number n seen as pair:

![Image on page 89, not described yet](images/1c74d3e123f6.webp)

It can be easily generalized in case for encoding n-tuples, defining the recursive nature over functions previously computed and with projection always obtain a natural number given π as factor.

On this encoding, let’s consider the Fibonacci function, which is defined as:

![Formula, read automatically: { f(1) = 1 f(0) = 1 f(n+ 2) = f(n) + f(n+ 1)](images/26a59b558b4a.webp)

Given the function is not totally defined as the primitive recursion definition, we can show this is computable using the encoding in pairs. We then define:

![Formula, read automatically: g: ℕ→ℕ](images/f7c9e785b459.webp)

![Formula, read automatically: g(n) = π(f(n), f(n+ 1))](images/ee1125dc58af.webp)

therefore, by primitive recursion, we can write fib by primitive recursion:

![Formula, read automatically: {g(n+ 1) = π(f(n+ 1), f(n+ 2) = π(π2(g(n)), π1(g(n)) + π2(g(n))) g(0) = π(f(0), f(0 + 1)) = π(1,1) = 21(2 ∗1 + 1) −1 = 5](images/13fc664702d0.webp)

and so g is computable by primitive recursion and f(n) = π1(g(n)) is defined computable by composition.

More in detail:

- using the primitive recursion principle, g(0) and g(n+ 1) are defined based on the pair encoding and the previously computed values
- since g(n) encodes the pair (f(n), f(n+ 1)), f(n) can be derived as π₁(g(n)), where π₁ is a projection function that extracts the first component of an encoded pair. This means that f(n) is defined and computable by composition

#### 7.6 UNBOUNDED MINIMALISATION

Generalized composition and primitive recursion produce total functions when starting from total functions. We then introduce unbounded minimalisation (same as the bounded, but here the search *is not* *bounded,* hence *not necessarily total*). The key point of this one is this: it allows us to obtain non total functions starting from total functions and we use it basically to “search for something”.

Given f: ℕk+1 →ℕ (not necessarily total), specifically as f(x⃗, y), define ℎ: ℕk→ℕ,ℎ(x⃗) = μy. f(x⃗, y) =

![Image on page 90, not described yet](images/597a6c3ff39a.webp)

![Formula, read automatically: = least y s. t. f(x⃗, y) = 0](images/9e3acf1446be.webp)

![Formula, read automatically: → sucℎ y could not exist](images/39b41a39db79.webp)

![Formula, read automatically: → f(x⃗, z) could be undefined before finding y](images/21fd52db4daf.webp)

(so, we set the minimum μ as before, but if f(x⃗, z) is always ≠0, then ℎ↑)

![Formula, read automatically: = {y, if tℎere is y s. t. f(x⃗, y) and ∀z\< y, f(x⃗, z) ↓ ≠0 ↑, if sucℎ a y does not exist](images/6b52a13d9d8b.webp)

You can compute μy. f(x⃗, y), but the result of such minimalisation is undefined.

![Formula, read automatically: f(x⃗, 0) = 0 ? yes→stop out 0](images/cc6e2c4415a1.webp)

![Image on page 90, not described yet](images/5f9a1d9f66eb.webp)

no

![Formula, read automatically: f(x⃗, 1) = 0 ? yes→stop out 1](images/9f54eab2592b.webp)

![Image on page 90, not described yet](images/a85670bbd2e2.webp)

no

![Formula, read automatically: f(x⃗, 2) = 0 ? yes→stop out 0](images/57098a4ad069.webp)

There also can be problems is the function is undefined on a value z′ less than z which zeroes the function and ℎ will be undefined also in this case.

Proposition: Class C is closed under (unbounded) minimalisation

Proof

Let f: ℕk+1 →ℕ in C. We want to prove ℎ∈C, ℎ: ℕk→ℕ, ℎ(x⃗) = μy. f(x⃗, y)

Let P be a program (std form) for f, like:

![Image on page 90, not described yet](images/e2cad59b2c83.webp)

![Image on page 90, not described yet](images/b672fcfb65dd.webp)

![Image on page 90, not described yet](images/f3e80cc65db6.webp)

![Image on page 90, not described yet](images/e933c44ad2eb.webp)

Pose m= max {ρ(P), k+ 1} to get the largest possible register (not used by the program F). The program for ℎ can be:

![Formula, read automatically: T(1, m+ 1) //save input x⃗](images/a0fa3a95ea70.webp)

![Formula, read automatically: T(k, m+ k)](images/53ed4039f423.webp)

![Formula, read automatically: LOOP: P\[m+ 1, … m+ k, m+ k+ 1 →1\] //f(x⃗, i) in R1](images/ce263a4c0323.webp)

![Formula, read automatically: J(1, m+ k+ 2, END) ⇐ //f(x⃗, i) = 0?](images/f0150e53b321.webp)

![Formula, read automatically: J (m+ k+ 1) //i+ +](images/54dd319b92ee.webp)

![Formula, read automatically: J(1,1, LOOP)](images/1090bfe122f7.webp)

![Formula, read automatically: END: T(m+ k+ 1,1) //output i](images/83b8631e30e3.webp)

In essence, the program for ℎ extends the program for f to perform a minimization operation by iteratively searching for the minimal value of i that makes f(x⃗, i) equal to 0.

Observe F may not terminate and this program does not terminate; hence:

- the μ allows us to obtain non-total functions starting from total ones
- unbounded minimalisation is nothing more than a while implemented with goto.

Example 1 (Perfect square)

![Formula, read automatically: f: ℕ→ℕ, f(x, y) = \|x−y2\|](images/8a0c586a3ce7.webp)

![Image on page 91, not described yet](images/8421ec7db790.webp)

![Image on page 91, not described yet](images/96108b58825c.webp)

![Formula, read automatically: f(x) = μy. "y2 = x"](images/1ba36fe7176f.webp)

![Formula, read automatically: = μy. \|y∗y−x\| →computable by minimalisation](images/6138378a2fc3.webp)

Example 2 (Inverse function)

![Formula, read automatically: g: ℕ2 →ℕ](images/1e96dcec70f0.webp)

![Image on page 91, not described yet](images/df990cdbd542.webp)

We can use only computable functions, like:

![Formula, read automatically: g(x, y) = μz. \[z∗y−x\]](images/c0eb2748c507.webp)

![Image on page 91, not described yet](images/ca1bf89c6527.webp)

![Image on page 91, not described yet](images/6918768c07cb.webp)

![Image on page 91, not described yet](images/49b539fee2a2.webp)

![Image on page 91, not described yet](images/ef635d07c5db.webp)

![Formula, read automatically: g(x, y) = μz . (\[z∗y−x\] + sg(y))](images/d36a75657b7f.webp)

![Image on page 92, not described yet](images/802174e5b0a3.webp)

![Image on page 92, not described yet](images/169712f619fb.webp)

![Image on page 92, not described yet](images/e42cab90b181.webp)

So, we get:

![Image on page 92, not described yet](images/26fc89cd01bc.webp)

Observation

Every finite (domain) function is computable.

Proof

Let θ: ℕ→ℕ a finite domain function (for example, let’s define the domain as dom (θ) = {x1, … xn}):

![Image on page 92, not described yet](images/eff9404b4cb1.webp)

then:

![Formula, read automatically: θ= {(x1, y1), (x2, y2), … , (xn, yn)}](images/fb3988709895.webp)

is computable (note, we use the weighted sum and product, and we map values in pairs).

![Image on page 92, not described yet](images/3157e2a9507a.webp)

![Image on page 92, not described yet](images/077a9a7f23d6.webp)

![Formula, read automatically: θ(x) = ∑yi∗sg(\|x−xi\|) + μz. ∏\|x−xi\| n i=1](images/2ce524434477.webp)

![Image on page 92, not described yet](images/a45f7f026d08.webp)

![Image on page 92, not described yet](images/c43ed5c75712.webp)

![Image on page 92, not described yet](images/64720c0a930f.webp)

![Image on page 92, not described yet](images/38df9a787407.webp)

![Image on page 92, not described yet](images/164570b182e9.webp)

![Image on page 92, not described yet](images/427a24e531cd.webp)

Example (where both are computable and respect the 0/1/undefined definition for bounded minimalisation given just before):

![Image on page 92, not described yet](images/9df26ffe1053.webp)

![Image on page 92, not described yet](images/a6215e1e08b8.webp)

Observation

Let f: ℕ→ℕ computable and injective. Then:

![Image on page 92, not described yet](images/740a183d50e1.webp)

is computable.

![Formula, read automatically: f−1(y) = μx. \|f(x) −y\|](images/52f47775ca3c.webp)

The challenge arises because, in some cases, certain input values may not be defined by the function. This problem is consistently related to the concept of a "non-total" function, where not all possible inputs have corresponding outputs. This, in turn, can lead to difficulties in finding inverse values, as there may exist output values for which no valid input exists.

Hence, not working for non-total functions.

![Formula, read automatically: f: ℕ→ℕ](images/389a85adf0c2.webp)

![Formula, read automatically: f(x) = {x−1 if x\> 0, ↑ if x= 0 } computable](images/d42bc963a72d.webp)

![Formula, read automatically: = (x−1) + μz. sg(x)](images/4a3ebd8b4508.webp)

![Formula, read automatically: f−1(y) = y+ 1 ≠ μx. \|f(x) −y\|](images/008d2e9fb18b.webp)

![Image on page 93, not described yet](images/a9c3ca68f744.webp)

![Image on page 93, not described yet](images/a49593fe055a.webp)

![Image on page 93, not described yet](images/bae591240c52.webp)

The key point in this context is that for computable, injective functions, you can define their inverse in a computable way using the minimalization operator. Then, it depends when is defined or not.

If f is non-total:

![Image on page 93, not described yet](images/158c9196345b.webp)

Let's consider the function f and examine its behavior when applied to various inputs.

In words, this is doing in a dove-tail execution pattern (different computations simultaneously):

- 0 steps of the program on argument 0
- 1 step on 0
- 0 steps on 1
- 2 steps on 0

In this graphical representation, each point on the input axis corresponds to a specific input value. We can see that for some inputs, f yields valid output values (red values).

However, there are regions on the graph where there are gaps or undefined points. These gaps represent cases where f is not defined for certain inputs, which makes it a non-total function. This non-totality can pose challenges when attempting to find the inverse function f−1 for every possible output (so the red computation continues and goes on and on).

To formalize this process, we can use program P to compute f for every possible number of steps on every possible input, but it's important to be aware of the regions where f may not yield valid results.

Every time the program *terminates* in a certain number of steps k given the argument y, we check the output f(y); if f(y) = x we stop, otherwise we continue.

### 8 PARTIAL RECURSIVE FUNCTIONS

The URM is just one of the various possible computation models to formalize computability. We can alternatively use what we briefly described in the beginning of the course, like:

- Turing Machine
- λ-calculus
- Post system (canonical deduction)

All of these refer to the same class of computable functions, leading to the following thesis (yeah, always this one, for obvious reasons):

Church-Turing Thesis: A function is computable if and only if it is URM-computable (so, a URM-model) For our program:

- class ℛ of partial recursive functions
- prove ℛ= C (remember the C we’re talking about was defined here and we want to prove is equivalent to the URM)

We define then the class of partial recursive functions ℛ, which is the least class w.r.t (with respect to) C of functions which *contains*:

(a) zero function (b) successor function (c) projections and *closed* under:

1. composition

2. primitive recursion

*3. minimalisation*

We argue this is a well given definition and we will give some remarks in detail.

We can define a rich class of functions if:

1. it contains (a), (b), (c) \[so, all basic operations\]

2. it is closed w.r.t. (1), (2) (3)

R is a rich class s.t. for all rich classes A, we have ℛ⊆A.

- Note: given Ai, i∈I a family of rich classes then ⋂ Ai i∈I is rich (so, a rich class is closed under intersection).
- Another note: the class of all functions is rich ⇒ℛ= ⋂

A ricℎ class A (it's a way of showing that there is a fundamental set of functions that are rich and that encompasses the richness of other classes)

Equivalently, we note R is the class of functions (a), (b), (c) which you can obtain from the basic functions using a finite number of times (1), (2), (3).

Theorem: C= A (we’re now showing that the class of URM-computable functions coincides with the class of partial recursive functions)

- (ℛ⊆C): just keep in mind ℛ is a rich class, while C is the smallest rich class, so this inclusion is trivial and simply →ℛ⊆C
- (C⊆ℛ): this is quite more difficult; let f: ℕk→ℕ, f∈C be a computable function, so there is a URM-program for f, call it P for instance, such that fpk= f. We want to show f∈ℛ, so we reach with program after all input a function computing all its things (the vector one):

![Image on page 96, not described yet](images/cab738ddcb09.webp)

![Formula, read automatically: {cp1(x⃗, t) = content of R1 after t steps of computation of P(x⃗) cp1: ℕk+1 →ℕ](images/2aa5ce9a435e.webp)

p which is the content of R1 after t steps of P(x⃗) and will give the output of function (Above we consider c1 if the program terminates in less than t steps. This function is clearly total).

Now, we’re defining the function for the instruction to be executed after t steps of P(x⃗) (also a total function), which is

![Formula, read automatically: jp1:ℕk+1 →ℕ](images/c8c3f19fe857.webp)

![Image on page 96, not described yet](images/4fd612150692.webp)

![Formula, read automatically: Let x∈ℕk](images/0579dade8049.webp)

![Formula, read automatically: →if f(x⃗), tℎen P(x⃗) ↓in a number of steps](images/241293f0dab0.webp)

t0 = μt. jp(x⃗, t) (the least number of steps to reach a state where jump is undefined) ℎence f(x⃗) = cp1(x⃗, t0) = cp1(x⃗, μt. jp(x⃗, t)) (the value of function is determined by number of steps to have it undefined) →if f(x⃗), tℎen P(x⃗) ↑ (must be undefined, given the undefined behavior of jump)

![Formula, read automatically: ℎence μt. jp(x⃗, t) ↑](images/b4ee121f87dc.webp)

therefore:

![Formula, read automatically: f(x⃗) = cp1 (x⃗, μt. jp(x⃗, t)) ↑](images/fc1e12cec783.webp)

In all cases (in words: the combination of these functions is able to describe a URM program):

![Formula, read automatically: f(x⃗) = cp1 (x⃗, μt. jp(x⃗, t))](images/695df1aa1cdf.webp)

If we knew cp1, jp∈ℛ, we would conclude f∈ℛ. To resolve the problem and complete the proof, you need to demonstrate that the functions are indeed partial recursive functions.

Let’s then try to cp1, jp are in ℛ. We take a program P in standard form (composed by a list of instructions).

What we’re going to do is working on sequences encoding representing the registers and program counter configurations (respectively, cp and jp in general form, so “computation” and “jump” defined by composition and primitive recursion), then manipulate these with functions that are also composite and recursive, obtaining as a result cp1 and jp themselves.

We can see this as:

![Image on page 97, not described yet](images/ccbab82592ae.webp)

![Image on page 97, not described yet](images/4630fc47f03f.webp)

![Image on page 97, not described yet](images/47a386943248.webp)

![Image on page 97, not described yet](images/4364cca44aa4.webp)

![Image on page 97, not described yet](images/f778eda3b1dd.webp)

![Image on page 97, not described yet](images/f70f64b7edfa.webp)

![Image on page 97, not described yet](images/ae0b3f0b27bd.webp)

![Image on page 97, not described yet](images/37f6dd111e53.webp)

![Image on page 97, not described yet](images/319ff9644bd1.webp)

In the context of this memory encoding, we establish a representation for the configuration of registers. This representation, denoted as c, is calculated as the product of prime numbers, with each prime number raised to the power of the value stored in the corresponding register.

The product spans over all prime numbers, and the allocation position is indicated by the factorization of the prime numbers. In formal terms, this can be expressed as:

![Formula, read automatically: c= ∏Piri= ∏Piri n i≥1 i=1](images/9685af67e844.webp)

with Pi representing the prime numbers and ri representing the values stored inside registers.

Consider cp and jp with the recursive definition given before:

![Image on page 97, not described yet](images/d9e762ff5a0f.webp)

![Image on page 97, not described yet](images/48f702913e28.webp)

We define cp, jp by primitive recursion as follows (first, the base cases):

![Formula, read automatically: cp(x⃗, 0) = ∏Pixi k i=1](images/a93ea682fa41.webp)

![Image on page 98, not described yet](images/8b898d05e443.webp)

![Image on page 98, not described yet](images/b920b6f29379.webp)

![Formula, read automatically: jp(x⃗, 0) = 1](images/cbc8e3c4c872.webp)

The recursion cases follow. We define:

![Formula, read automatically: cp(x⃗, t+ 1)](images/ce38e7114199.webp)

![Formula, read automatically: jp(x⃗, t+ 1)](images/7baccbb12101.webp)

using a simplified notation:

![Formula, read automatically: cp(x⃗, t) = c](images/6d358a34f6d9.webp)

![Formula, read automatically: jp(x⃗, t) = j](images/652330b0b3f5.webp)

![Image on page 98, not described yet](images/6225ea705678.webp)

![Image on page 98, not described yet](images/b5c2e263fff5.webp)

![Image on page 98, not described yet](images/703cb25d6933.webp)

![Image on page 98, not described yet](images/91eaf54d10ba.webp)

In words, to explain properly everything that was defined above for each case in the same order:

- In case 1 the quotient of the number to be reset to zero is done so as to reset the exponent relative to the register in the numeric representation of the memory.
- In case 2 the multiplication of the prime number associated with the register is done to increase the exponent of the prime number associated with the register in the numeric representation of memory by 1.
- The case otherwise occurs when the program terminates or the jump instruction points outside the program, in either case the program memory does not change

We the define the transfer of said program:

![Image on page 98, not described yet](images/dca5e58a6968.webp)

- In case 1, if the instruction is not jump, or it is a jump but with condition false, the instruction t + 1 is the next one.
- If the jump has condition is true and the instruction to jump to is internal to the program, the next instruction is q.
- Otherwise if the program is terminated or the jump instruction is finished outside the program 0 is returned.
- The two functions are then defined using a "per case" definition and combining previously defined functions with basic operations (recursive primitives), so these two functions are in Pℛ and therefore are also in ℛ.

Hence jp, cp∈R and thus f(x⃗) = (cp(x⃗, μt. jp(x⃗, t)) and therefore f∈ℛ.

1

In this context, relying solely on unbounded minimalization and composition, we can confidently assert that the instruction pointer and program counter consistently yield valid outcomes. This assurance guarantees that the instruction pointer performs computations within defined boundaries, with a particular emphasis on the input for the first component (indicated by the subscript '1'), which is the register computation guaranteeing the successor instruction will be defined.

This way, the program will compute its code effectively, without going out of bounds.

### 9 PRIMITIVE RECURSIVE FUNCTIONS

We define the class of primitive recursive functions Pℛ as the smallest class of functions which:

- Includes the basic functions
- *Zero* function
- *Successor* function
- *Projections*
- Is closed under
- *Composition*
- *Primitive recursion*
- Minimalisation (not defined in all cases, *because this is unbounded* e.g. while loops)

Intuitively, PR corresponds to *bounded* iterations, e.g. for loops. This way, we use a model to formalize *structured program* replacing jumps with for/while loops. This model can correspond to a class called Cfor,wℎile, which coincides with C= ℛ.

We also know that Pℛ⊈ℛ, because Cfor coincides with PR only with the for construct, this way we can include all cases if well-defined.

- Pℛ *does not contain all computable functions*, because PR has always total functions inside, obtained by composition and primitive recursion. We study this class to understand the expressive power of for/while loops.

One can still suppose Pℛ includes all total recursive functions, defining a set containing them all as Tot, so Pℛ= ℛ∩Tot (as was theorized by Hilbert). This is *false* (hence Pℛ⊈ℛ∩Tot).

- The key reason for this is the while construct. Primitive recursive functions, as defined within the class PR, are inherently based on bounded iterations, such as for loops
- Total functions always terminate, and while loops may not

Essentially, the while construct allows for both total/ending computations but also unbounded, even when considering total functions, potentially opening to unbounded results. As a consequence:

- only minimalization can be used to define non-total functions
- the Pℛ class is not able to define non-total functions and cannot define all total functions

#### 9.1 THE ACKERMANN FUNCTION

A function which witnesses the inclusion PR⊈ℛ∩Tot is the Ackermann function (the Greek letter below is “Psi” and an animation of the function here and my general summary on its point here)

The function is an example of a total recursive function that is not primitive recursive (so, not primitive recursive but computable, only *not using the set of primitive recursive operations,* as it has more cases). Its definition involves unbounded recursion, which is not guaranteed to terminate.

![Image on page 100, not described yet](images/5dcc06182c3c.webp)

![Image on page 100, not described yet](images/a63cba7b0785.webp)

![Image on page 100, not described yet](images/754e65ace870.webp)

![Image on page 100, not described yet](images/1236a6235616.webp)

The function takes as argument two non-negative integers, so x and y. Specifically:

- Base case: the result is simply one more than the second argument y, which resembles the behavior of a successor function.
- In another base case where the second argument y is 0, the function behaves as follows: ψ(x, 0) = ψ(x−1, 1). Here, when y is 0, the function recursively calls itself with x decreased by 1 and y set to 1. So, first argument simply diminishes.
- In the most complex case, when both x and y are greater than 0, the Ackermann function proceeds with deep nested recursion. It evaluates as ψ(x, y) = ψ(x−1, ψ(p, y−1)). This case involves two levels of recursion. Initially, it calculates ψ(x, y−1), effectively decreasing the second argument y. Then, it calculates ψ(x−1, ψ(x, y−1)), resulting in a nested recursive structure.
- So, in this case, we have a case in which the first argument gets smaller, another when the second argument gets smaller

In other terms, the arguments of the function diminish in a *lexicographical order* on N2 (two-dimensional, because it depends on both x and y) inside sequences of numbers: (N2, ≤lex), (x, y) ≤lex(x′, y′) if x\< x′or (x= x′) and (y≤y′). We can show (N2, ≤lex) does not allow for infinite descending sequences.

This means that given two pairs (x, y) and (x′, y′), the lexicographical order ≤lex dictates that (x, y) is considered less than or equal to (x′, y′) if either x is less than x′ or, in the case of equal x values, y is less than or equal to y′.

![Formula, read automatically: (1000, 1000000) \<lex(1001, 0)](images/d628900756e5.webp)

![Formula, read automatically: (1000, 1000000) \>lex(1001, 0)](images/57b18ed54bd9.webp)

Here, when you compare (1000, 1000000) and (1001, 0):

- The lexicographical order first compares the first elements: 1000 and 1001. Here, 1000 is less than 1001, so (1000, 1000000) \<lex(1001, 0) because the first element x in the first pair is smaller than the first element x in the second pair.
- If the first elements were equal, the lexicographical order would then compare the second elements y. In this case, the second elements are 1000000 and 0. Because the first elements x have already determined the order (1000 \< 1001), there's no need to further compare the second elements y. In lexicographical order, if the first elements are different, the comparison stops at that point.

Concretely: the function grows enormously, but the argument diminish according to an order.

An example:

![Formula, read automatically: f: ℤ→ℤ](images/bb7a349c8f34.webp)

![Formula, read automatically: f(z) = { 0, z≥0 f(z−1), z\< 0](images/0be7256099d6.webp)

Simply, we say that this has a finite recursion → f(−1) →f(−2) →f(−3) …

In the example of f(z), when the input is initially negative (z\< 0), the function repeatedly reduces the value of z by 1. This process continues until z reaches a non-negative value.

Ackermann function has a logically sound recursion and to show so, we use need more notions.

#### 9.2 PARTIALLY ORDERED/WELL FOUNDED POSETS

Definition (partially ordered set)

We define then a partially ordered set (abbreviated as “poset”, elements defined in an increasing order) as:

![Formula, read automatically: (D, ≤) ≤reflexive x≤x](images/2d8474c35486.webp)

![Formula, read automatically: ≤antisymmetric x≤y and y≤x⇒x= y](images/da024dda7c30.webp)

![Formula, read automatically: ≤transitive x≤y and y≤z⇒x≤z](images/0e509ef1f304.webp)

So basically, we analyze a binary relation in which elements are ordered (reflexive), there are no circular relations between elements because elements are different (antisymmetric) and elements have a predictable order (transitive).

In a partially ordered set, some pairs of elements may be related, while others may not be related at all.

Definition (Well-founded posets)

![Formula, read automatically: (D, ≤) is well−founded if ∀x⊆D , x≠0, ℎas a minimal element](images/4dbd0577b477.webp)

In other words, within any non-empty subset, you can always find an element that is minimal with respect to the given partial order (so, we have no infinite descending chains) – this is what happens in Ackermann.

- This means there's no other element in X that is strictly smaller than d in terms of the order relation (≤).
- If the computation is well-founded, there is always a step which leads to a smaller value and eventually the program will terminate, given *we will always find a minimal* element.

![Image on page 102, not described yet](images/b4a26ee7137e.webp)

![Image on page 102, not described yet](images/15580dbf6df1.webp)

![Image on page 102, not described yet](images/babc9a25cb6f.webp)

![Formula, read automatically: d∈X minimal s. t. if d′ ≤d tℎen d′ = d](images/24dc25167228.webp)

(given the partial order, “we can’t mix different things together” aka “you can’t mix pears with apples”).

![Formula, read automatically: D= {(pear, n), (apple, n) \| n∈N}](images/9803051b82c4.webp)

![Formula, read automatically: (x, y) ≤(x′, y′) if (x= x′) and (y≤y′)](images/e07426355f56.webp)

![Image on page 102, not described yet](images/85c080b3c9cf.webp)

![Image on page 102, not described yet](images/3c2ff4a427ca.webp)

![Image on page 102, not described yet](images/3ade649df85a.webp)

![Image on page 102, not described yet](images/e038e6e2d345.webp)

![Image on page 102, not described yet](images/905553cdd216.webp)

In this context, we’re dealing with a partially ordered set (poset) that consists of pairs of elements, where each element is associated with a label (such as "pear" or "apple") and a natural number (n).

The partial order on this set is defined such that elements are ordered first by their labels and then, within the same label, by their associated natural numbers. The key relationship here is "≤," which denotes the partial order on this set.

- An element (x, y) is considered less than or equal to (x′, y′) if and only if both the labels are the same (x = x′) and the natural number associated with the first element is less than or equal to the natural number associated with the second element (y ≤ y′).

Here's the explanation for the example in the context of the partial order:

- Suppose you have two elements, (x, y) and (x′, y′) in D. These elements represent items labeled "pear" and "apple," along with natural numbers, respectively.
- The partial order specifies that you can't mix items of different labels, meaning you can't compare "pears" with "apples" in this order. So, comparing (x, y) and (x′, y′) only makes sense when x and x′ are the same (both "pear" or both "apple").
- Once you've established that the labels match (x = x′), you can compare the natural numbers (y and y′). The element (x, y) is considered "minimal" if there is no other element (x′, y′) in D with the same label (x = x′) where y′ is less than or equal to y.

We note also:

- Is ℤ well-founded? No (we can’t always find a minimal element)
- Is ℕ well-founded? Yes (given it’s a well-ordered set, we can always find a minimal element)

Note: (D, ≤) is well-founded if and only if there is no infinite descending chain d0 \> d1 \> d2 … in D. This way our computation descends a decreasing sequence of values, which is necessarily finite.

(In words: This fact can be useful when dealing with termination problems. If we can conclude that the set of configurations is well-founded, we simply need to prove that inductively this is all defined. This works also here with Ackermann: given the computation is based on smaller values, at some point it will end) Remember from before that (ℕ2 ≤lex) is well-founded.

![Formula, read automatically: Let x⊆ℕ2, x≠0:](images/5e431ee86972.webp)

![Formula, read automatically: x0 = min{x \| ∃y. (x, y) ∈X}](images/ec95dd7d94bb.webp)

![Formula, read automatically: y0 = min{y \| (x0, y) ∈X} →(x0, y0) = min X](images/88f18bf8f12e.webp)

Essentially, what we just said simply means there is always a smallest element according to the lexicographical order and there is always a well-defined order.

To explain the further concepts, we need to properly define induction.

Given P(n), n∈ℕ, P(0) and assuming P(n) you can deduce P(n+ 1) ⇓

![Formula, read automatically: P(n) ℎolds ∀n](images/633da7539167.webp)

(essentially, given a case, if it holds for a base case, it will hold for all natural numbers). Let’s give a simple reasoning by induction: a *binary tree* formation.

![Image on page 104, not described yet](images/69862aa8490b.webp)

Statement: “A binary tree with height ℎ has at most 2n+1 −1 nodes”

- Base case (n= 0) → number of nodes = 1 ≤20+1 −1 = 2 −1 = 1
- Recursive case (n→n+ 1)

![Image on page 104, not described yet](images/6aababbdf71d.webp)

#### 9.3 COMPLETE/WELL-FOUNDED INDUCTION AND ACKERMANN PROOF

As shown here, normal induction reaches cases where it can’t conclude (basically, the height of a binary tree can vary, because it would involve proving that if statement holds for trees of different height using always the same k; this is not linear, and the proof would require *bounding* the height to a value and inductively show the thing).

We then need the complete induction, in which this can be applied to any well-founded poset.

![Image on page 104, not described yet](images/bf184b59b75b.webp)

Specifically, to prove that P(n) holds ∀n∈ℕ, show

![Image on page 104, not described yet](images/ca31afac1690.webp)

All of this is a well-founded induction. We define here (D, ≤) well-founded order, P(x) property over D, if ∀d∈D, assuming ∀d′ \< d, P(d′), we can conclude P(d) “holds everywhere”:

![Formula, read automatically: ∀d∈D P(d)](images/3737466e9de3.webp)

All this tour leads to a conclusion: the Ackermann function is total and if a property holds for all numbers before, then it will hold for all those after.

Formally:

1) Ψ is total

- ∀(x, y) ∈N2, Ψ(x, y) ↓ proceed by well-founded induction of (N2, ≤lex)

Let (x, y) ∈ℕ2, assume ∀(x′, y′) \<lex(x, y), Ψ(x′, y′) ↓, we want to show Ψ(x, y) ↓

We have three cases:

![Formula, read automatically: 1) (x= 0) →Ψ(x, y) = Ψ(0, y) = y+ 1 ↓](images/5e79d5ab9712.webp)

![Image on page 105, not described yet](images/b0425a0efbaf.webp)

(x−1) \<lex(x, y) ℎence Ψ(x−1, 1) ↓ by inductive hypothesis

![Image on page 105, not described yet](images/c2ed47b16df6.webp)

![Image on page 105, not described yet](images/6e3f7901190f.webp)

![Formula, read automatically: 3) (x\> 0, y\> 0) →Ψ(x, y) = Ψ(x−1), Ψ(x, y−1) = Ψ(x−1, u) ↓ (by ind. hyp.)](images/738bcc2a3aec.webp)

\<lex(x, y) →Ψ(x, y−1) ↓ = u by inductive hypothesis

Essentially, we prove Ackermann is total given two non-negative numbers which are well-defined in their order. We consider three cases based on the values of x and y:

- *Case 1* (x= 0)*:* In this case, if x is 0, we know that Ψ(x, y) is Ψ(0, y). This leads to a straightforward result, which is y + 1. The function Ψ(0, y) is guaranteed to terminate, so this case is covered.
- *Case 2* (x\> 0 and y= 0)*:* When x is greater than 0 and y is 0, we have Ψ(x, 0) = Ψ(x−1, 1). We know that Ψ(x−1, 1) terminates because it's part of our induction hypothesis. This means that Ψ(x, 0) also terminates.
- *Case 3* (x\> 0 and y\> 0)*:* In the most complex case, where both x and y are greater than 0, Ψ(x, y) involves a nested recursion. It's defined as Ψ(x−1, Ψ(x, y−1)). Our induction hypothesis ensures that Ψ(x, y−1) terminates (denoted as "u"). Since (x−1, u) is smaller than (x, y), and we've assumed that for all smaller pairs, Ψ terminates, we can conclude that Ψ(x, y) also terminates.

If you want to discuss infinite things:

![Formula, read automatically: (N2, ≤lex)](images/eb2cc0437200.webp)

![Formula, read automatically: (0,0) (0,1) (0,2) …. (1,0) (1,1) (1,2) …. (2,0) (2,1) (2,2) ….](images/bc36f8801b04.webp)

![Image on page 105, not described yet](images/ff475c1a2802.webp)

We are highlighting that, even though this set contains an infinite number of pairs, they are ordered in a systematic and predictable way. As you move through this set, the values in each pair follow a pattern, allowing us to compare and order them consistently.

Within this well-ordered set, the Ackermann function operates by moving through these pairs in a specific manner. It doesn't "jump out" of this structured order.

- The function goes through a process of descending values within this well-ordered set - This way, it can compute values within the natural numbers (N) without running into infinite or unbounded operations.

One could argue by using the Church-Turing thesis: the computation of Ψ(x, y) is always reduced to the computation of ψ on smaller input values until we reach a base case where the successor is used. The above is unsatisfactory. Given it is always defined, it is total.

![Formula, read automatically: 2) Ψ ∈ℝ= C](images/71be992e40eb.webp)

![Formula, read automatically: Ψ(1,1) = Ψ(0, Ψ(1,0)) = Ψ(0,2) = 3](images/ba91e2e68a3a.webp)

![Image on page 106, not described yet](images/004f77e02504.webp)

![Image on page 106, not described yet](images/f9e2e0bda4e8.webp)

![Formula, read automatically: (1,1,3) (0,2,3) (1,0,2) (0,1,2)](images/3414dbbddace.webp)

In words: we reach sets of values defined by recursion, in this case triples defined inside these sets. Especially, we characterize:

![Formula, read automatically: (x, y, z) ∈N3 →Z= Ψ(x, y)](images/66c2d1e7f72d.webp)

![Formula, read automatically: →S contains all triples needed to compute Ψ(x, y)](images/1098e3f029f0.webp)

A set S⊆ℕ3 is considered *valid* if, for all (x, y, z) ∈S, it satisfies two conditions:

1. z equals Ψ(x, y), ensuring that the results in the set are consistent with the Ackermann function.

2. S contains all the triples needed to compute Ψ(x, y) for different values of x and y.

Formally, you just need to recall the function is defined (Ackermann system of equations definition), so S⊆ N3 is valid.

![Formula, read automatically: - (0, y, z) ∈S→z= y+ 1 - (x+ 1,0, z) ∈S→(x, 1, z) ∈S - (x+ 1, y+ 1, Z) ∈S→∃u (x+ 1, y, u) ∈S and (x, u, z) ∈S](images/c170520730c7.webp)

You can show:

![Formula, read automatically: ∀(x, y) ∈N2, z∈N→Ψ(x, y) = z iff ∃ valid set of triples S∈N3 and S finite s. t. (x, y, z) ∈S](images/a61e1a82f83d.webp)

(essentially, we have Ψ(x, y) = z iff a valid finite set of triples is defined by complete induction, knowing the set is preserved under union)

Then (in words: every triple can be encoded as a set of numbers and then as a number using primes)

![Formula, read automatically: Ψ(x, y) = " μ (S, z). (S ∈N3 finite valid set of triples and (x, y, z))"](images/1a3db485d4f5.webp)

![Image on page 106, not described yet](images/e3f5b2eaaa50.webp)

![Formula, read automatically: →Ψ ∈ℛ= C](images/5078e7fda0c0.webp)

(so, there exists the smallest finite number in which a valid set of triples minimizes correctly and gives values recursively enumerable inside the resulting function – aka computable and quantifiable).

![Formula, read automatically: 3) y∉Pℛ](images/a4a3678c3d2a.webp)

This part of the proof wants to show that Ψ is not a primitive recursive function showing it grows faster than every other function in PR. We combine nested primitive recursion to show Ackermann cannot compute a finite number of nested primitive recursions.

By using primitive recursion you can define the sum via the successor:

![Image on page 107, not described yet](images/25dd8c604885.webp)

![Formula, read automatically: - x+ y](images/7e9582529d0b.webp)

![Formula, read automatically: x+ 0 = x](images/817acbeee355.webp)

![Formula, read automatically: x+ (y+ 1) = (x+ y) + 1](images/3abb3abc0ebf.webp)

![Formula, read automatically: - x∗y](images/1b11660751ee.webp)

![Formula, read automatically: x∗0 = 0](images/061cd7af478b.webp)

![Formula, read automatically: x+ (y+ 1) = (x∗y) + x](images/3eb45c8ff2f2.webp)

![Formula, read automatically: - xy](images/66203f3a59ab.webp)

![Formula, read automatically: x0 = 1](images/822605e56337.webp)

![Formula, read automatically: x(y+1) = (xy) ∗x](images/c1aa722f5f64.webp)

(so, essentially, basic arithmetic operations under primitive recursion is defined).

Consider x as first parameter:

![Formula, read automatically: Ψx(y) = Ψ(x, y)](images/d9b808f2d7f9.webp)

![Formula, read automatically: Ψx+1(y) = Ψx(Ψx+1(y−1)) = Ψx(Ψx(Ψx+1(y−2))) = Ψx… Ψx Ψx+1(0)](images/e4fd0e457b3b.webp)

![Image on page 107, not described yet](images/1cbadc9cae04.webp)

![Formula, read automatically: = Ψx… Ψx(1) = Ψx y+1(1)](images/e1dccbf91053.webp)

![Image on page 107, not described yet](images/854a99ac795d.webp)

Roughly: increasing x to x+ 1 you need iterating Ψx , y+ 1 times →additional for loop

So, we need minimalization →Ψ ∉Pℛ (So, number of nested recursions is infinite and with primitive recursion we can’t quantify it prior; it’s necessary to use the unbounded minimalisation, hence Ackermann is not primitive recursive) Yeah, that was quite a ride, wasn’t it?

- Short explanation in words:

Intuitively, if x grows so does the level of nesting in the functions, which is equivalent to say that we need more nested for loops. Since x can grow to infinity and for loops cannot be nested to infinity, a while loop is needed. The for-loops nesting level won’t be able to catch up in a bounded way, so is not in PR.

- Longer explanation in words:

The discussion transitions to Ψx+1(y), representing the Ackermann function for the next value of x. The key insight here is that when you increase x by 1, you need to iterate Ψx(y) a certain number of times, specifically y+ 1 times. This represents additional loops or iterations in the computation.

The key insight is that you need a form of "minimalization" to determine how many additional iterations are required when x increases by 1, *but primitive recursive functions lack this capacity*.

For the final part, to account for this additional looping when increasing x, a process of minimalization is introduced. This is because the Ackermann function doesn't fit neatly into the framework of primitive recursion, as it requires also *unbounded iterations*, giving we need additional loop and iteration “to try to reach a finite value”.

To properly move ahead with the function, you need to iterate the function multiple times, which goes beyond what primitive recursion can handle. This leads to the conclusion that Ψ is not a primitive recursive function, as it necessitates unbounded iteration and minimalization, making it a more powerful and complex function.

- At the end of the day:

To be able to define all total functions you also need minimalization: otherwise, some functions might be too powerful to express traditionally, like happens here.

Mathematically, we have:

![Formula, read automatically: ψ ∈ℛ∩Tot, Ψ ∉Pℛ](images/196265863b53.webp)

and so:

![Formula, read automatically: PR⊊ℛ∩Tot](images/65110c4c217f.webp)

### 10 ENUMERATING URM PROGRAMS

![Image on page 109, not described yet](images/151b7f11b136.webp)

We are postulating the existence of a *universal program* that can take programs (P) represented as numerical input (vector of inputs, so the usual x⃗) and produce computations as output by processing the given instructions (so P(x⃗)). To do that, we will establish the set of all programs is effectively denumerable, having an effective coding of programs by the set of all natural numbers – aka compiler.

The goal is proving the enumeration of URM programs, so we give the following definition:

Definition (Countable set)

A set X is countable if \|X\| ≤\|ℕ\| i.e. there is f: ℕ→X surjective (enumeration/denumerable), in which we can list all elements one after the other with no repetition (so, we can list all URM programs without repetition and without missing any) as:

![Formula, read automatically: f(0) f(1) f(2) … ⏟](images/9b4e5f047ebf.webp)

x

An enumeration is *without repetitions* if it is injective (we map elements from A to B distinctively) and thus bijective (complete mapping).

- If f is also injective, this is called *bijective enumeration*.
- We require this enumeration to be effective (so finite and computable) and this happens if f itself is effective; this doesn’t talk about computability, instead we use already computable components arguing about effectiveness

Lemma

There are bijective enumerations of effective functions (bijective support functions)

![Formula, read automatically: 1) π: ℕ2 →ℕ 2) v: ℕ3 →ℕ 3) τ: ⋃ ℕk k≥1 →ℕ](images/ec3ec268cb34.webp)

Proof

On each set, we give a function which effectively shows the lemma:

1) π

We saw already that the following function:

![Formula, read automatically: π: ℕ2 →ℕ π(x, y) = 2x(2y+ 1) −1](images/87bb17bad75d.webp)

is computable and we give its inverse:

![Formula, read automatically: π−1: ℕ→ℕ2](images/ed05b0c1a668.webp)

![Formula, read automatically: π−1(n) = (π1(n), π2(n))](images/17be8ca77a36.webp)

So, given:

![Formula, read automatically: π1, π2:ℕ→ℕ](images/5062da866ec5.webp)

![Formula, read automatically: π1(n) = (n+ 1)1](images/556fbb41c514.webp)

(for your reference, remember the 1 in subscript represents the first component of output)

![Formula, read automatically: π2(n) = ( 2π1(n) ) −1 = qt(2, qt(2π1, n+ 1)) −1 n+ 1 2](images/ac6647acfdf6.webp)

2) v

Consider the function:

![Formula, read automatically: v: ℕ3 →ℕ](images/f5522bd87ba0.webp)

![Formula, read automatically: v(x, y, z) = π(x, π(y, z))](images/9a5b1cd5b07f.webp)

is computable and its inverse is built upon projections:

![Formula, read automatically: v−1: ℕ→ℕ3](images/66a26dfb31bd.webp)

![Formula, read automatically: v−1(n) = (v1(n), v2(n), v3(n))](images/441cd5fd3ee2.webp)

![Formula, read automatically: v1(n) = π1(n)](images/04399f6da30e.webp)

![Formula, read automatically: v2(n) = π1(π2(n))](images/9e327ad91389.webp)

![Formula, read automatically: v3(n) = π2(π2(n))](images/c8f6a147e6ca.webp)

having v1, v2, v3 computable (so, projections leverage multiple successor functions and allow us to map natural numbers and get back triples effectively).

2) τ (this letter is “tau”)

![Formula, read automatically: τ: ⋃Nk k≥1](images/0afdee18354c.webp)

![Formula, read automatically: τ(x1, … xk) = ∏Pixi−1 k i=1](images/f7c9dbdaac41.webp)

The encoding of tuple is *not injective*, given it probably won’t always map distinct elements (because we calculate a product and if there are same values, we might have multiple tuples mapping to the same value and violate injectiveness); the presence of subtraction further elevates the chance of having a collision.

The idea is *incrementing* the last component in the following way:

![Formula, read automatically: (1,0) →p1 0 −1 = 21 ∗30 −1 = 1 1, p2 (1,0,0) →p1 0 ∗p3 1 ∗p2 0 = 21 ∗30 ∗50 −1 = 1](images/c8832a6be391.webp)

![Formula, read automatically: τ(x1, … xk) = (∏Pixi) ∗Pkxk+1 = 2 k−1 i=1](images/642f3b851d9f.webp)

The function τ is designed to increment the last component of the tuple by 1 and then compute the product of the other components.

We treat in a special way the last component (which is Pkxk+1) to determine the injectivity of the sum, given it will map finite components determined by the following inverse function:

![Formula, read automatically: τ−1:ℕ→⋃ℕk k≥1](images/4b6e9090c9c5.webp)

![Formula, read automatically: τ−1(n) = a(n, 1) a(n, 2) … (n, l(n)) ⏟](images/43b2a77f45ce.webp)

![Formula, read automatically: l(n) l: ℕ→ℕ](images/0e62d122bc47.webp)

The overall idea is to take a natural number n and determine how many components should be in the tuple (length of decoding), as determined by the function l(n). Once you know the length, you can use the function a(n, i) to compute each component of the tuple.

Now, given we can determine the length of the program, we want to determine the value of the single component (the last one l(n) is computable, it’s asked to show it by exercise; this is shown by inserting correctly values via injection):

![Formula, read automatically: n= τ(… ) = (∏Pixi) ∗Pkxk+1 = 2 k−1 i=1 ⏞](images/1eabb2a4bf28.webp)

![Formula, read automatically: k= l(n)](images/ee676b909fe4.webp)

![Formula, read automatically: l(n) = largest k sucℎ tℎat pk divides n+ 2](images/2751a5d8993f.webp)

![Formula, read automatically: (computable, "sℎow it as exercise")](images/d5035a2029e0.webp)

Solution (made by me, best to take with a grain of salt)

To show this is computable, we want to test some k values which will respect the property of l(n).

So, given n= 2 and so l(n) = 2, we must find k:

- Start with k= 1. We check if P1 (first prime number that we have at our disposal across all the possible ones, so 2) divides 2 + 2, which is 4 (given n+ 2 = 2 + 2 = 4). In this case, it happens.
- Continue with k= 2. Check if P2 (second prime number, so 3) divides (2 + 2). This does not happen.

We conclude the length of tuple is k= 1.

(Moving on)

We see another definition of l(n) in notes, which uses bounded minimalization to exist.

In words, we can summarize its reasoning like this: observe there is always a smaller ℎ which is defined as bound for x for which the division of the prime number for (x+ 2) will either give 1 or 0 (hence, the usual negated sign function).

So, given minimalisation is used, we can formalize it like:

![Formula, read automatically: x−μ(ℎ≤x)](images/8e92fdaa719f.webp)

Usually, this is accompanied by usage inside the division function, so:

![Formula, read automatically: sg(div(px−ℎ, (x+ 2)))](images/5fa04a623772.webp)

Finally:

![Image on page 112, not described yet](images/d3e1f8c4d5a0.webp)

Let’s give another function:

![Formula, read automatically: a(n, i) = { (n+ 2)i, i\< l(n) (n+ 2)i−1, i= l(n) l: ℕ→ℕ, a: ℕ2 →ℕ computable](images/b2d3a487ab26.webp)

We can now encode programs or instructions using a mapping that allows us to access program elements by computing the successor function i times, where i is determined by the length of the program. This approach enables effective encoding and decoding of programs using instructions, lists, or other data structures which compute elements continuously.

A more general but alternative encoding is this one (which works with composition on two elements):

![Image on page 112, not described yet](images/aa9be696deb9.webp)

Observation: Let P the set of all URM programs. There is an “effective” enumeration which is bijective:

![Formula, read automatically: γ: P→ℕ ("to every program assign a number")](images/aa1384139a16.webp)

(the Greek letter is “gamma”). The previous one also uses β: IstrURM→ℕ, which “to every instruction assigns a number”. Two key observations:

- Since programs are a sequence of instructions, γ is nothing more than the product of the power elevation of the encoding according to the instructions present.
- Since computable programs are enumerable and since computable functions are those that have a program that computes it, then such functions are also enumerable

Let F= {Z(n), S(n), T(m, n), J(m, n, t): m, n, t≥1}, we consider B: F→ℕ. We then put instructions in numbers in the following way:

![Image on page 112, not described yet](images/94a5281bd03b.webp)

What we want here is achieving a bijective effective correspondence using enumerations of pairs and triples of only computable functions sending. Multiplication by 4 is used to "make room" in the encoding so as to continue to have a biunivocal function. Final sums also serve the same purpose.

- Z(n) instructions to multiples of 4
- S(n) instructions to numbers congruent 1 mod 4
- T(m, n) instructions to numbers congruent 2 mod 4
- J(m, n, t) instructions to numbers congruent 3 mod 4

![Formula, read automatically: B(Z(n)) = 4 ∗(n−1) B(S(n)) = 4 ∗(n−1) + 1](images/1e39e4702f53.webp)

![Formula, read automatically: { B(T(m, n)) = 4 ∗π(m−1, n−1) + 2](images/7ff004fdde62.webp)

![Formula, read automatically: B(J(m, n, t)) = 4 ∗v(m−1, n−1, t−1) + 3](images/aa9817bfc78a.webp)

We can then define the inverse B−1: ℕ→F such that x→r= rm(4, x) and q= qt(4, x).

![Formula, read automatically: Z(q+ 1), if r= 0 S(q+ 1), if r= 1 T(π1(q) + 1, π2(q) + 1), if r= 2](images/a066390d52b2.webp)

![Formula, read automatically: β−1(x) =](images/6a2e993737d1.webp)

![Formula, read automatically: {J(v1(q) + 1, v2(q) + 1, v3(q) + 1), if r= 4](images/fbcdbf269971.webp)

And this way both β and β−1 are effective. Now γ: P→N can be defined as follows; if P URM program is composed by a list of instructions, then via composition we can apply β:

![Formula, read automatically: P{I2 I1 … γp= τ(β(I1)) … β(IS)) IS](images/980fcd4cb414.webp)

This way, putting the inverse γ−1, we will get the number back from the corresponding program:

![Formula, read automatically: inverse: γ−1:N→P](images/d1db08186b06.webp)

![Formula, read automatically: γ−1(n) = P= {I1 … Il(n)} and I1 = β−1(a(n, i))](images/f2808d573c3b.webp)

This ensures γ is bijective because of composition of bijective functions,

From now on, we have a fixed enumeration of URM programs, thus it’s bijective given it comes from program composition and P is denumerable (mapping one-to-one with positive integers of programs).

To define the code of P, given γ the fixed enumeration of URM program, we define the *Gödel number* of P as γ(P) (also called *code* of P), we write Pn to represent γ−1(n) as the ntℎ program of such enumeration. (formally, to a well-formed formula, it assigns a unique natural number).

Given this one, we can determine a fixed enumeration for programs, making us able to effectively compute their codes and to find the ntℎ program in a sequence.

![Image on page 113, not described yet](images/dbc95558a9a3.webp)

Now, let’s consider this program as an example, encoded by the β function:

![Formula, read automatically: P= { T(1,2) →β(T(1,2)) = 4 ∗π(1 −1, 2 −1) + 2 = 4 ∗π(0,1) + 2 = 10 S(2) →β(S(2)) = 4 ∗(2 −1) + 1 = 5 T(2,1) →β(T(2,1)) = 4 ∗π(2 −1, 1 −1) + 2 = 4 ∗π(1,0) + 2 = 6](images/c9e58b55a8fa.webp)

So, given the results here, the program will get these numbers as a list as shown before:

![Formula, read automatically: γ(P) = τ(10,5,6)](images/394fd61ece0e.webp)

![Formula, read automatically: = p1 5 ∗p3 10 ∗p2 6+1 −2 = 210 ∗35 ∗57 −2](images/c022fe4ee649.webp)

![Formula, read automatically: = 19 439 999 998](images/47e97b9ca40e.webp)

So, we want a machine taking in input this very big number and the only thing we care is, given the finite nature and effective enumeration, the program able to execute it and retrieve it as output (hence the wellformed reasoning behind).

This program computes because of μx. x+ 1 (which means that using minimalisation, we’re able to retrieve, from the last computation, the following numbers, hence composing a specific result. This can be mapped back to the corresponding program, given it’s enumerated as “the one able to compute it”) The program P′ able to execute the successor function (so P′: S(1)) computes the same function (and the encoding follows):

![Formula, read automatically: γ(p′) = τ(β(S(1))) = τ(4 ∗(1 −1) + 1) = τ(1) = p1 1+1 −2 = 22 −2 = 2](images/2d56995af208.webp)

Basically, the numbers 19,439,999,998 and 2 represent two programs that calculate the same successor function. So, given n= 100, what is P100? →(γ−1(100))? Let’s show it.

Remember the encoding for n was:

![Formula, read automatically: (∏Pixi) ∗Pkxk+1 = 2 k−1 i=1](images/b53e03c56337.webp)

We can observe:

![Formula, read automatically: n+ 2 = 100 + 2 = 21 ∗31 ∗171](images/fd8126a750ff.webp)

![Image on page 114, not described yet](images/a26dce5034fe.webp)

![Image on page 114, not described yet](images/c3881b3fcf5e.webp)

![Formula, read automatically: = p1 1 ∗p3 0 ∗p5 0 ∗p7 1 ∗p2 1 ∗p4 0 ∗p6 1](images/1b8e7e44b7d1.webp)

And so the program will contain 7 instructions:

![Formula, read automatically: l(100) = 7](images/ae7c0baa1065.webp)

![Image on page 114, not described yet](images/7095795537a6.webp)

All this program does (number 100) is calculating the constant 1.

Clearly, an enumeration of URM programs induces an enumeration of computable functions. So, fixed an effective enumeration γ: P→ℕ, we define:

(k): ℕk→ℕ (as the function of k arguments (k-ary function) computed by the program

![Formula, read automatically: • ϕn](images/78c2af85a3f7.webp)

![Formula, read automatically: Pn= γ(−1)(n) can be seen as φn (k)) (k) = fPn • Wn(k) = dom(φnk) = {x⃗∈Nk\| φn (k)(x⃗) ↓} ⊆ℕk](images/c668df24d1c8.webp)

- (as the domain, representing the set of argument vectors for which φnk converges)

![Formula, read automatically: • En (k) = cod(φn (k)\| x⃗∈Wn (k) = { φn (k)} ⊆ℕ](images/d75c3bb9c812.webp)

- as the codomain, representing the set of values that φn k can produce when applied to arguments in Wn(k)

![Formula, read automatically: (1).](images/1839646bdd8d.webp)

When k= 1, we omit it φn for φn (This statement means that, when dealing with unary functions (functions that take only one argument), the subscript indicating the arity (in this case, k) is typically omitted. In other words, for functions of a single argument, you don't need to explicitly specify k because it's understood that k is 1. So, for k= 1, the function is commonly denoted as simply φn)

What this mess above means

- A function has a domain and a codomain or arguments which are defined over the k combinations of those
- Giving the function is surjective, either there are no programs that calculate it or there are infinite ones

Example

![Formula, read automatically: φ100:N→N](images/eb47c0935bd5.webp)

![Formula, read automatically: φ100(x) = 0 ∀x∈N](images/5e840a131eff.webp)

![Formula, read automatically: W100 = N E100 = {0}](images/018b52d85ec8.webp)

The following is an enumeration of all unary functions:

![Image on page 115, not described yet](images/1335f8b2be03.webp)

![Image on page 115, not described yet](images/6221800933f5.webp)

![Image on page 115, not described yet](images/b2e844fa22fc.webp)

In this list, there are definitely repetitions, which indicate that certain unary computable functions result in the same output, particularly when we compute their successor values.

How many repetitions? Infinitely many (which means there is an unending occurrence of functions that yield the same results).

We’re able to express, for every countable set, that the cardinality of every countable set is less than or equal the cardinality of the set of natural number (holds for set with one element but also any finite value of k):

![Formula, read automatically: \|C(1)\| ≤\|N\|](images/3f2072224741.webp)

![Formula, read automatically: \|C(k)\| ≤\|N\| ∀k](images/ce2bd8ee07b9.webp)

So, the union of all countable set C is countable too.

![Formula, read automatically: ⋃C(k) n K≥1](images/7addc9965499.webp)

This expresses the idea that the union of finite or countable sets remains countable, and the cardinality of each set in the union is bounded by the cardinality of the natural numbers.

#### 10.1 EXERCISES

Exercise

Take ℛ, the class of partial recursive functions, precisely the least rich class which:

- includes basic functions
- is closed under:
- composition
- primitive recursion
- minimalisation

We then consider the originally defined by Gödel-Kleene ℛ0, least rich class which:

- includes basic functions
- is closed under:
- composition
- primitive recursion
- minimalisation used only when result is total

The question for us is trying to compare the original definition of ℛ with this one (*which has more* *constraints*). In math terms, it can be defined as ℛ0 ⊆ℛ∩Tot (? ⊆).

![Image on page 116, not described yet](images/b8670980f474.webp)

![Image on page 116, not described yet](images/bf73fe237156.webp)

This is not obvious since one can obtain total functions from partial ones:

![Formula, read automatically: f: ℕ2 →ℕ](images/f2c3ddcc3760.webp)

![Formula, read automatically: f(x, y) = { 0, if y= x −1, if y\< x ↑, otℎerwise](images/c96b5d137913.webp)

![Formula, read automatically: ℎ(x) = μy. f(x, y) = x](images/d591e5635b60.webp)

So, we use minimalisation to find the smallest element here, which is x. Starting from the partial functions, you use combinators from R and still obtain total functions.

Solution (made by me, to take with a grain of salt)

To show the subset property, we’re essentially trying to cover the case on which the partial recursive functions can use minimalisation, which happens if their result is defined. So, we want to give an example which is defined for “at least some elements” and get back something total.

The building blocks would be the usual ones, all the basic functions (e.g. zero, successor, projection, etc.) and operations (primitive recursion, composition, etc.). One can say for instance this could be easy; one founds a function which can’t be defined in all cases and then call it quits. Thing is, to properly prove this we need a bound, which in partial recursive functions, we don’t always have. Minimalisation allows us to use bounded operations and combine low-level operations like sg, −., sg, etc.

To do this, we can consider a case in which we nest a finite function, which is total, inside a partial function. In this case, the minimalisation would formally ensure “we stay inside bounds as long as the situation is total”. So, we define f(x) as follows:

![Formula, read automatically: f(x) = {1, ifmin(x, x−1) is defined x, otℎerwise](images/9da3619b0cc2.webp)

Then, we define the said total function g(x) that utilizes f(x) to ensure totality and checks the result of

![Formula, read automatically: f(x):](images/59374d7aab2a.webp)

![Formula, read automatically: g(x) = { 0, if f(x) = 0 f(x), otℎerwise](images/2e2368013bfe.webp)

So, the minimalisation can be used like g(x) = μy. f(x), finding the smallest y for which f(x) is defined. Given the class definition, this is defined for the values of the subset for f(x), when the function is total, minimalisation is allowed and allows us to get defined results.

Therefore, we have shown that ℛ0 includes functions that can be derived from partial functions in ℛ (by applying minimalization) and that become total functions when their results are defined.

This confirms that ℛ0 is indeed a subset of ℛ∩Tot, as it includes functions that are both in ℛ and total, in accordance with the additional constraint of ℛ0.

Exercise

![Image on page 117, not described yet](images/fca511cd1194.webp)

![Image on page 117, not described yet](images/8f5ed9e9d323.webp)

![Image on page 117, not described yet](images/103c9ef64672.webp)

![Image on page 117, not described yet](images/063125a0008a.webp)

To prove it, we must define a well-founded order and decreasing it to prove the conjecture.

Solution (made by me, to take with a grain of salt)

Essentially, we want a set in which the minimalisation is always defined and recalling the well-founded poset definition. The well-founded order on N ensures that there are no infinite descending chains, since the problem explicitly tells us we’re dealing with natural numbers.

The property of order in N is as follows:

- given two elements, call them a, b, we know that a\< b if a is less than b, leaving trace for a smaller natural number.

This respect the well-founded order definition, so, given a well-founded poset (P, ≤) every non-empty element has a minimal element d s. t. ∀d′ ∈X, d′ ≤d⇒d′ = d. This says that, from starting from N, we can take any subset of numbers and the well-foundedness will hold.

Given natural numbers are well-ordered, the well-foundedness of the order is trivial, given there is always the least element in the subset and minimalisation is always present. In other words, you can start with any natural number, and by repeatedly applying the "successor" operation (adding 1), you can generate all the natural numbers

Now, let's consider the process of extracting a ball and substituting it with balls labeled with lower numbers. At each step of the process, we extract a ball with a certain number, and by our well-founded order "\<," we know that the number of balls labeled with lower numbers is finite.

Let's provide a concrete example to illustrate the termination of the process. We can consider a box with an arbitrary number of balls labeled with natural numbers (N). The process is as follows:

1. Extract a ball.

2. Substitute the extracted ball with an arbitrary number of balls, each labeled with a number lower than the one extracted.

Let's say we start with the following set of balls in the box (call it S⊆ℕ):

![Formula, read automatically: {5, 3, 7, 1, 4}](images/33ac57e8bf6b.webp)

Now, let's apply the process step by step:

1. *Step 1***:** We extract the ball labeled with 7.

2. *Step 2***:** We substitute the ball with lower-labeled balls: {5, 3, 1, 4}

Now, we repeat the process:

1. *Step 1***:** We extract the ball labeled with 5.

2. *Step 2***:** We substitute the ball with lower-labeled balls: {3, 1, 4}

Once again:

1. *Step 1***:** We extract the ball labeled with 4.

2. *Step 2***:** We substitute the ball with lower-labeled balls: {3, 1}

Now, let's consider the well-founded order defined earlier: a\< b if a is less than b. In this case, the wellfounded order is based on the natural numbers, where each number is less than the next. Since the extracted balls are labeled with natural numbers, and we always replace them with balls labeled with lower numbers, the process is guaranteed to terminate.

In this example, the process terminates when we have no more balls to extract because we always substitute them with balls labeled with lower natural numbers. This demonstrates that the process of extracting and substituting balls will always come to an end, regardless of the initial configuration of the box.

### 11 CANTOR DIAGONALIZATION TECHNIQUE

Roughly speaking, the diagonalization technique allows, starting from one object, to build an object of the same nature that differs from all values inside the collection, because the *object itself is meant to be* *different from all the set values*.

Why do we care then?

- Because *it is a powerful argument to show functions are not computable*, building them in a way and then *using a partial function, the enumeration of such differs from all inputs and is not* *computable* (source of this last one, which is pretty clear here).

The key is that it's different *by construction*, which means that you're choosing the digits of the different number, say d, specifically so that it will be different from every other item in the list (more here in case). This technique was created by Cantor to show that there are different levels of infinity and not all infinity levels are equal.

The idea behind is, given a countable set of objects, xi∈I, we can build another object in the same nature of x s. t. x≠xi. The idea has the following structure:

![Formula, read automatically: x0 x1 x2 x3 …. xi⇐position k of xi](images/00b3da9c5406.webp)

![Formula, read automatically: aim: build x s. t. x≠xi x differs from xi at position i](images/30e800cacbbe.webp)

Cantor introduced the notion of *cardinality*, which is a measure of the size or "number" of elements in a set. He famously showed that not all infinite sets are of the same size. Here, we discuss Cantor's work on demonstrating different degrees of infinity, using the example of finite sets and power sets (sets of all subsets) as a basis for the argument.

For finite sets, the cardinality is clear for each case, as you can see here. This also holds for infinite sets, so this gives the idea there exist *more* infinite sets and *more* different orders of infinite.

![Formula, read automatically: ∀x set, \|X\| \< \|2x\|, 2x= {y\| y⊆x}](images/630684d86f63.webp)

![Formula, read automatically: if x is finite x= {0,1}, 2x= {0, {0}, {1}, {1,2}}](images/d0fc9cfee9d5.webp)

![Formula, read automatically: \|x\| = 2 \< \|2x\| = 2\|x\| = 22 = 4](images/fd23f8cc92d7.webp)

![Formula, read automatically: Example: \|N\| \< \|2N\|](images/c7f0baf7243a.webp)

Proof Assume \|N\| ≥\|2N\|, i.e. \|2N\| countable (so, the thesis is false – we assume the power set to be countable). This means that there exists an enumeration of 2N (ℕ→2ℕ), which is surjective. We take the diagonal here, which is seen as a set. This is taken and then changed systematically; this will be different from all the sets listed above. l

![Image on page 119, not described yet](images/4ee784a6e0e6.webp)

![Image on page 119, not described yet](images/00c01b58f5e3.webp)

![Image on page 119, not described yet](images/a1144bcf2867.webp)

![Image on page 119, not described yet](images/72a08aa4e586.webp)

![Image on page 119, not described yet](images/5ed77b5b03f6.webp)

![Image on page 119, not described yet](images/77e117c85888.webp)

![Image on page 119, not described yet](images/e0ab35b3add7.webp)

![Image on page 119, not described yet](images/c8bfecd2a29a.webp)

![Image on page 119, not described yet](images/bb4a36b099ab.webp)

![Image on page 119, not described yet](images/a7405592b537.webp)

![Image on page 119, not described yet](images/ca39672c8c53.webp)

![Image on page 119, not described yet](images/595010d32034.webp)

We can define a diagonal D such that the i-th element differs from Xi on i, which means that we can always map an element in the diagonal such that “it will always be inside a set”.

![Formula, read automatically: D= {i \| i∉Xi} ⊆ℕ](images/459eddce06bc.webp)

![Formula, read automatically: ⇒∃k∈ℕ s. t. D= xk](images/795384c3f9ce.webp)

Problem: k∈D?

- Yes: k∈D⇒k∉Xk= D → contradiction
- No: k∉D⇒k∈Xk= D → contradiction ⇒2ℕ is not countable, \|ℕ\| \< \|2ℕ\| → the proof can’t be done without contradictions.

In words, the diagonalization holds some logical implications (coming from a great answer here):

- It basically states “There exist some infinite sets that cannot be put into one-to-one correspondence with the set of natural numbers”
- There exist some infinite sets for which one of the following must be true: either such a set has no well-ordering, or it is larger than the set of natural numbers
- No matter what language or formal system one uses to describe mathematical objects, there exists some encoding that maps every different statement in that language or system to a unique natural number.
- Thus, the set of all possible unique descriptions of things is equal in size to the set of natural numbers. This implies that the set of all of the different mathematical things *that could possibly* *exist* is equal in size to the natural numbers
- Under other considerations, the diagonal argument implies that certain sets, those that are referred to as “uncountably infinite”, have no well-ordering. They are uncountable not because they are too large to be counted, but rather because there does not exist any way for them to be arranged in order to be counted.

In a nutshell: this shows there exists infinite sets that are uncountable (like real numbers set).

#### 11.1 EXAMPLES

Exercise:

![Formula, read automatically: F= {f \| f: ℕ→ℕ}](images/cb0047ca3fdd.webp)

![Formula, read automatically: \|F\| \> \|ℕ\| (wℎicℎ means \|\|ℕ\| →\|ℕ\|\| \> \|ℕ\|)](images/bc7b962d61d5.webp)

There are two approaches to consider:

1)

![Formula, read automatically: F2 = {f∈F \| f: ℕ→ℕ total} ⊆F, img(F) ⊆{0,1}](images/8c04de2d4e98.webp)

To be more formal, we need bijection, so \|F2\| = \|2ℕ\| and for bijection F2 →2ℕ, f↦{n \| f(n) = 1}

![Image on page 120, not described yet](images/3d15052c56fb.webp)

![Image on page 120, not described yet](images/95eec695128b.webp)

![Image on page 120, not described yet](images/4f8b3eda9ad8.webp)

In words:

1. Define a subset of F, denoted as F2, which consists of functions in F that are "total" (defined for all natural numbers) and whose image (range) is a subset of {0, 1}.

2. The goal is to establish a bijection between F2 and the power set of N, denoted as 2N.

3. To define this bijection, for each function f in F2, you can associate it with a set of natural numbers where the set contains all n such that f(n) = 1. This association creates a function that maps functions in F2 to subsets of natural numbers, or in other words, F2 → 2N.

It's important to note that the identity function is needed as a component of this bijection in order to have actually enumerable elements; in any case, the function itself is uncountable. (2nd possibility) \|F\| \> \|ℕ\|

Consider an enumeration of elements in F:

![Image on page 121, not described yet](images/cb18321d4b9b.webp)

Here the diagonalization tries to enumerate every single function over the i values, which are not finitely countable hence numerable, since we have more numbers than the natural set like the previous approach. We have f≠fn ∀n since f(n) ≠fn(n) by construction.

Hence, there is no enumeration of all functions in F⇒\|F\| \> \|ℕ\| (since you cannot establish a one-to-one correspondence between F and the natural number).

Observation: There is a total non-computable function f: ℕ→ℕ:

![Formula, read automatically: f(x) = {φn(n) + 1, φn(n) ↓(n∈Wn) 0, φn(n) ↑(n∉Wn)](images/d953642e103c.webp)

![Image on page 121, not described yet](images/4cd87e88107a.webp)

![Image on page 121, not described yet](images/ffc8f1bb39f5.webp)

![Image on page 121, not described yet](images/fd16fac4619c.webp)

![Image on page 121, not described yet](images/592c5a6bda1b.webp)

![Image on page 121, not described yet](images/9b7419a2fe7a.webp)

![Image on page 121, not described yet](images/391229be726d.webp)

![Image on page 121, not described yet](images/8af093e54534.webp)

![Image on page 121, not described yet](images/3710c6b9b51d.webp)

![Image on page 121, not described yet](images/dbb45fb0e722.webp)

We can notice two things:

- f is total (defined for all natural numbers, thanks to diagonalization)
- f is not computable, f≠φn ∀n∈N (letter here is “phi”) – differs from all functions in the diagonal

Consequently, the enumeration does not contain all the functions of F, hence F not enumerable (bottom line: if you have infinite functions, it doesn't mean you have all of them) – so, if you take whatever enumeration of computable functions, you have a function always different from all other computable function.

This means it “exists” but cannot compute all inputs. Infact, ∀n, f(n) ≠φn(n):

![Formula, read automatically: - φn(n) ↓ then f(n) = φn(n) + 1 ≠φn(n) - φn(n) ↑ then f(n) = 0 ≠φn(n)](images/d5b06f2e0ac3.webp)

So, the use of diagonalization actually makes us establish a total function, but actually gives an input which *makes the enumeration incomplete*; in other words, it works based on the idea of creating a new element or object that is systematically distinct from all the elements in the list, thus showing that the list is incomplete. Given we can’t count them, there exists an infinite list of non-computable functions.

f is total since it is always defined. With the fact that the function f(n) = φn(n) + 1 if n∈Wn it will be by definition different from all computable functions, so it will be not computable.

Exercise

Let F: ℕ→ℕ be any function, m∈ℕ. Show that there is a non-computable function g: ℕ→ℕ s. t.

![Formula, read automatically: g(n) = f(n), ∀n\< m](images/0ac814ef5b98.webp)

The idea here is using a “translated diagonal”, which is used to construct a non-computable function g: N→N based on a given function f: N→N and a natural number m. This technique is often employed to show the existence of non-computable functions that are distinct from a given computable function f up to a certain point (n \< m).

![Image on page 122, not described yet](images/190e59d06290.webp)

![Image on page 122, not described yet](images/2fb48901b6e8.webp)

![Image on page 122, not described yet](images/9d667d1d942c.webp)

![Image on page 122, not described yet](images/dc911142c735.webp)

![Image on page 122, not described yet](images/319fe376c5b8.webp)

![Image on page 122, not described yet](images/b3a0b9c87d10.webp)

![Image on page 122, not described yet](images/6719d0892783.webp)

![Image on page 122, not described yet](images/214c6cd7006f.webp)

![Image on page 122, not described yet](images/4f3c0cf43459.webp)

![Image on page 122, not described yet](images/9dac8c27666b.webp)

![Image on page 122, not described yet](images/cd4527b8f36f.webp)

![Image on page 122, not described yet](images/e5274bc91fd1.webp)

![Image on page 122, not described yet](images/4298f2668f42.webp)

![Formula, read automatically: g(n) = {φn−m(n) + 1, n≥m and φn−m(n) ↓ f(n), n\< m 0, n≥m and φn−m(n) ↑](images/68a71c443986.webp)

g is not computable since φn(n+ m) ≠g(n+ m), so ∀n φn≠g

*Hilbert's Hotel* is a famous thought experiment in the field of mathematics, particularly in set theory, proposed by the German mathematician David Hilbert.

Here's a description of it: imagine a hotel with an infinite number of rooms, numbered 1, 2, 3, and so on, extending to infinity. This hotel is fully occupied, with every room containing a guest.

Now, let's consider several paradoxical situations:

- *New Guests Arriving***:** Suppose a new guest arrives at the hotel and wants a room. In a typical finite hotel, this would be a problem because all the rooms are occupied. However, in Hilbert's Hotel, accommodating the new guest is not an issue.
- Solution: The manager can simply ask every current guest to move to the room with a number one greater than their current room. So, the guest in room 1 moves to room 2, the guest in room 2 moves to room 3, and so on. This frees up room 1 for the new guest.
- First drawing below shows this one.
- *Infinite New Guests***:** Now, imagine an infinite bus filled with an infinite number of new guests arriving at the hotel. Each guest needs a room.
- Solution: The manager can accommodate all the new guests. He asks the current guest in room 1 to move to room 2, the guest in room 2 to move to room 4, the guest in room 3 to move to room 6, and so on. In this way, all the odd-numbered rooms are now vacant, and the new guests can be placed in them.
- *Adding More Infinity***:** If an additional infinite bus with infinitely many new guests arrives, you can continue this pattern to free up additional rooms for new guests. For example, by doubling the room numbers, all the rooms originally occupied by guests become vacant.
- Second drawing shows this one.

![Image on page 123, not described yet](images/1fab3a62e297.webp)

![Image on page 123, not described yet](images/8e3204b5410a.webp)

![Image on page 123, not described yet](images/7a36e394435f.webp)

![Image on page 123, not described yet](images/04e843492909.webp)

![Image on page 123, not described yet](images/c124a0fddd84.webp)

![Image on page 123, not described yet](images/a4203e975737.webp)

![Image on page 123, not described yet](images/7e4b5323292c.webp)

![Image on page 123, not described yet](images/1bfc82a95a16.webp)

![Image on page 123, not described yet](images/26994d43a320.webp)

![Image on page 123, not described yet](images/eb1433601a55.webp)

![Image on page 123, not described yet](images/33b545d604f6.webp)

![Image on page 123, not described yet](images/583106d41fd7.webp)

![Image on page 123, not described yet](images/f006f1c3631e.webp)

![Image on page 123, not described yet](images/881a5098439f.webp)

If countably many new guests arrive?

![Image on page 123, not described yet](images/0f422dc84d86.webp)

![Image on page 123, not described yet](images/84a2f4e2cbae.webp)

![Image on page 123, not described yet](images/8419d8d8430f.webp)

![Image on page 123, not described yet](images/ddee147fa9ba.webp)

![Image on page 123, not described yet](images/c78a023c3ee5.webp)

![Image on page 123, not described yet](images/6bd789e5893d.webp)

![Image on page 123, not described yet](images/8943d8f2e426.webp)

![Image on page 123, not described yet](images/d64c5899c6da.webp)

![Image on page 123, not described yet](images/e5a85cb1238c.webp)

![Image on page 123, not described yet](images/32a51ad3a651.webp)

![Image on page 123, not described yet](images/6b7df051d8f5.webp)

![Image on page 123, not described yet](images/37c8e5a3570d.webp)

![Image on page 123, not described yet](images/4449bf9b0f42.webp)

![Image on page 123, not described yet](images/ca3383dce744.webp)

![Image on page 123, not described yet](images/a04695676883.webp)

![Image on page 123, not described yet](images/ddaa7b247b7a.webp)

Alternative:

![Formula, read automatically: g(n) = {φn(n) + 1, if φn(n) ↓, m≥n f(n), n\< m 0, if φn(n) ↑, m≥n](images/8f489b4eded0.webp)

![Image on page 124, not described yet](images/b24dbfb6c669.webp)

![Image on page 124, not described yet](images/cfb6097592b9.webp)

![Image on page 124, not described yet](images/88483d141d17.webp)

g is not computable:

![Image on page 124, not described yet](images/fee9c0d860d0.webp)

![Image on page 124, not described yet](images/a94004720574.webp)

![Image on page 124, not described yet](images/aa3f992f957c.webp)

![Image on page 124, not described yet](images/91a80a421673.webp)

![Image on page 124, not described yet](images/1284e6f9dfd2.webp)

![Image on page 124, not described yet](images/ba919b33d8ea.webp)

![Image on page 124, not described yet](images/32f3c99b4651.webp)

![Image on page 124, not described yet](images/9ea6a5fab9cb.webp)

for all computable functions ℎ ∃n≥m ℎ= φn≠g ⇒g is different from all computable functions ⇒ g not computable (Basically, since each function appears infinitely many times in the enumeration, skipping the first m−1 steps does not create any problem. The contradiction arises because we’ve shown that there exists a computable function ℎ such that g(n) is different from ℎ for some n≥m.

The key insight here is that, by construction, g is designed to be distinct from all computable functions for n greater than or equal to m. This shows that g is non-computable, as there is no algorithm that can compute g for all inputs without contradiction).

Exercise

Show that there is a function g: ℕ→ℕ total, not computable s. t. g(n) = 0, ∀n even (returns 0 when the input is even, because there is no surjection – mapping; you can see the point in the following drawing)

![Image on page 124, not described yet](images/40b012b63f9c.webp)

![Image on page 124, not described yet](images/17616873f80c.webp)

![Image on page 124, not described yet](images/2fe87924ff1a.webp)

![Image on page 124, not described yet](images/6583569c72c4.webp)

![Image on page 124, not described yet](images/75a9f7f82575.webp)

![Image on page 124, not described yet](images/96acfa025736.webp)

![Image on page 124, not described yet](images/18960a89a55b.webp)

![Formula, read automatically: 0, if n is even φn−1(n) + 1, if n is odd and φn−1(n) ↓ 0, if n is odd and φn−1(n) ↑](images/37e34d862a36.webp)

![Formula, read automatically: g(n) = 2](images/b9faac24716d.webp)

{ → g is total →g(n) = 0 for all n even →g not computable since g≠φn for all n∈N

![Formula, read automatically: g(n) = φn(2n+ 1)](images/1805977b4792.webp)

![Image on page 125, not described yet](images/88f78aec184a.webp)

![Image on page 125, not described yet](images/d6cec6b3a767.webp)

![Formula, read automatically: g(1) = φ0(1)](images/57a1214e3452.webp)

![Formula, read automatically: g(3) = φ1(3)](images/c46c6906aa0f.webp)

Solution and idea

It’s total because it’s defined for all natural numbers, but not computable. Consider, for Wn the set of natural numbers for which the function does halt, the following reasoning: if there are even numbers, *in* *any case* there will be natural numbers expressing them, *but we find at least a value* which we cannot compute, given the function was *designed to be different from all others from the start*. This can be seen as:

![Formula, read automatically: - If 2n+ 1 ∈Wn⇒f(2n+ 1) = φn(2n+ 1) + 1 ≠φn(2n+ 1) - If 2n+ 1 ∉Wn⇒f(2n+ 1) = 0 ≠φn(2n+ 1) ↑](images/7e74a3873b82.webp)

g differs for φn for all inputs regardless of whether the computation halts or not, so:

![Formula, read automatically: ∀n f(2n+ 1) ≠φn(2n+ 1)](images/3f016b44c92f.webp)

Exercise f0, f1, f2 … (fi)i∈N given, define f: ℕ→ℕ s. t. dom(f) ≠dom(fi) ∀i∈ℕ

Solution and idea

To define a function f: ℕ→ℕ such that the domain of f is not equal to the domain of any of the functions fi for all i∈ℕ, you can use the concept of disjoint domain selection. The idea is to construct a function that selects values from a different set than the domains of all the fi functions.

For each natural number n∈ℕ, define f(n) as follows:

1. If n is even, let f(n) = 2n. This ensures that f takes even numbers and maps them to even numbers.

2. If n is odd, let f(n) = 2n+ 1. This ensures that f takes odd numbers and maps them to odd numbers.

The key idea here is to make f map even numbers to even numbers and odd numbers to odd numbers.

![Image on page 125, not described yet](images/cd17ca5ad511.webp)

As a result, the domain of f is the set of all natural numbers (ℕ), but the domain of each fi is either the set of even natural numbers or the set of odd natural numbers, depending on the value of i.

Similar to before, g differs for fn for all inputs regardless of whether the computation halts or not.

### 12 PARAMETRISATION/SMN-THEOREM

Here I want to give a careful intuition on what the theorem is all about. In computability theory, we often want to express a function that takes a function as an argument.

The smn-theorem (also called “s-m-n-theorem” on the book, I’ll refer to the first notation) provides a way to represent such functions in a normalized form. It essentially provides a method for encoding and manipulating functions, which is particularly important in understanding the computability of functions.

- This is also called *parametrisation theorem/translation lemma* because it shows an index e for a computable function can be found effectively from a parameter
- some links useful to understand: here, here and here).
- The name of it comes from the three arguments, which infact are S, m, n

![Formula, read automatically: (2) (Pe= γ−1 (e))](images/7ed1d8afc513.webp)

Let F: ℕ→ℕ computable, so there exists e∈N s. t. f= φe

![Formula, read automatically: f(x, y) = φe (2)(x, y)](images/14d04d7140dc.webp)

(with Pe the program which computes F and γ−1 the inverse function to find e).

Let x∈ℕ be fixed, we obtain a function f a single argument:

![Formula, read automatically: fx: ℕ→ℕ](images/3d1b6e015384.webp)

![Formula, read automatically: fx(y) = f(x, y) = φe (2)(x, y)](images/badb07718799.webp)

Given x is fixed (constant), for every value of x, you get a new function with one argument, which we'll call fx. It's like plugging in x and leaving y as a variable, obtaining an index *effectively* from the unary function. The following are examples on this:

![Formula, read automatically: e. g. f(x, y) = yx](images/731ef66c4be5.webp)

![Formula, read automatically: f0(y) = y0 = 1 f1(y) = y1 = 1](images/e9fa509f4ee5.webp)

![Formula, read automatically: f2(y) = y2](images/3dd314bcc26b.webp)

![Image on page 126, not described yet](images/cd6e8d264c48.webp)

![Image on page 126, not described yet](images/15542d6b891d.webp)

![Image on page 126, not described yet](images/3603db602f30.webp)

Since for all fixed x∈ℕ, fx is computable there is d∈N s. t. fx= φd

Now, the key point here is that for every fixed x, the function fx is computable. In other words, you can compute fx using some program represented by a natural number d.

Hence there is a function s: ℕ2 →ℕ, s(e, x) = d

- The smn-theorem introduces a function s that takes two natural numbers, e and x, as inputs and returns another natural number, d. This function maps pairs of natural numbers to another natural number d which is itself computable.
- In simpler terms, there's a way to determine, using some program or procedure, which program computes the function fx for any given x.

The smn-theorem additionally says that s: ℕ2 →ℕ is computable.

![Image on page 127, not described yet](images/16200ff9ffb8.webp)

![Formula, read automatically: def Pe(x, y) def Pe(x, y) … x, y return , , , , return , , , , →{ y](images/47cf79431bfe.webp)

![Formula, read automatically: f(x, y) = {](images/68cc8049b1b8.webp)

![Image on page 127, not described yet](images/548e42bef775.webp)

Idea:

Given e∈ℕ, we structure the program here on the right:

![Image on page 127, not described yet](images/ff312bf7cb49.webp)

for each x∈ℕ fixed,

![Image on page 127, not described yet](images/25f1a59df897.webp)

we want a program P′ as shown here:

![Image on page 127, not described yet](images/5622ff54cd6b.webp)

What is P′ doing?

![Formula, read automatically: move y to R2](images/b2055e6cf41b.webp)

P′ = {write x on R1 (set as constant during execution of P′)

![Formula, read automatically: execute Pe](images/76bba2b203bd.webp)

(P′ runs the program that corresponds to the index e)

To get:

![Formula, read automatically: s(e, x) = γ(P′)](images/7eff0786de39.webp)

Essentially, the computation of s(e, x) involves:

![Formula, read automatically: (2)(x, y)](images/aba49e08d925.webp)

- Get the program Pe= γ−1(e) that computes φe
- Means “find the program for which we can map back the original natural numbers” - Get the program that computes fx= λy. f(x, y) with fixed x from Pe
- Means the function will be bounded over a fixed parameter effectively

Intuitively, we get the program which will map back our couple of inputs and from that we can build a new program able to advance the computation. Even fixing an argument we take, from a transforming function over it, an effective program.

![Formula, read automatically: φe (x)(x, y) computed by Pe= γ−1(e)](images/9f50cb6d77a3.webp)

For any fixed x, one obtains a function of y only. The following are all computable and the program which computes them all is obtained algorithmically.

![Formula, read automatically: x= 0 y↦φe (2)(0, y)](images/ed50c4c983c9.webp)

![Formula, read automatically: x= 1 y↦φe (2)(1, y)](images/ba2cdc04da22.webp)

![Formula, read automatically: … … ..](images/8fd5d910e39a.webp)

The program which computes the functions above for each fixed x can be obtained algorithmically starting from Pe, starting with two arguments and hardcoding the indices, we will get the output effectively.

The name of theorem comes from working with function of form f(x⃗, y⃗): ℕm+n→ℕ starting from a total function called S, as seen before (hence, smn).

![Image on page 128, not described yet](images/883257be23d8.webp)

![Image on page 128, not described yet](images/aef134d4ef0b.webp)

More generally: f: Nm+n→N

![Image on page 128, not described yet](images/867f07866fcd.webp)

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φs(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/976ebe4d6518.webp)

![Image on page 128, not described yet](images/fea2f2991c20.webp)

#### 12.1 SMN-THEOREM

Theorem (smn-theorem) (according to Kleene)

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/88c4a1d8da29.webp)

The smn-theorem states that given a function g(x, y) which is computable, there exists a total and computable function s such that φs(x)(y) = g(x, y), basically "fixing" the first argument of g – usually, we fix x in favor of y. It's like partially applying an argument to a function. This is generalized over m, n tuples for x, y.

Basically, we have that the program over two indices m, n is the same as the transformed function over x inputs. Fixing an index, we obtain a program with the same features.

![Image on page 128, not described yet](images/ccf13b919a72.webp)

Proof

Intuitively, given e∈ℕ, x⃗∈ℕ (m+n), so starting from the first - We get the program Pe= γ−1(e) in standard form that computes φe (m+n) over all inputs (x⃗, y⃗) (so φe

![Formula, read automatically: (m+n)(x⃗, y⃗))](images/e5a380690540.webp)

drawing (this below), in which we compute the φe

![Image on page 128, not described yet](images/d453acdda5fc.webp)

You want, for each x⃗∈ℕm fixed, a program P′ ⇐ depending on e, x⃗ (mapping back its inputs effectively and composing function *parameterizing* its values, this you can see below).

![Image on page 129, not described yet](images/3030032d1b71.webp)

P′ has to

- Move y⃗ to m+ 1, … m+ n (so, move forward computation of m registers)
- Write x⃗ in 1 … m (so, load the value in the free m registers)
- Execute Pe (so, execute the computation)

The program P′ can be:

![Formula, read automatically: T(m, m+ n) // move yn to Rm+n](images/c17abf4dd49d.webp)

![Formula, read automatically: …. ….](images/d54b2213fb35.webp)

![Formula, read automatically: T(1, m+ 1) // move y1 to Rm+1](images/f2df2b792ba0.webp)

![Image on page 129, not described yet](images/496a2b9ed0fc.webp)

![Formula, read automatically: Z(1) // write x1 to R1](images/645a1cd0e59b.webp)

![Formula, read automatically: S(1)](images/56d7f000bc65.webp)

![Image on page 129, not described yet](images/b3b86af0beb1.webp)

![Formula, read automatically: S(1)](images/c2906945e38b.webp)

![Image on page 129, not described yet](images/68ada688b8ad.webp)

![Formula, read automatically: Z(m) // write xm to Rm](images/d3b6d9112e4a.webp)

![Formula, read automatically: S(m)](images/8e4919f57445.webp)

![Formula, read automatically: S(m)](images/8e4919f57445.webp)

Concatenation will update all the jump instructions, hence moving and writing values *for all function* *parameterized inside*, mapping back effectively with Pe= γ−1(e). Once the program P has been built, we have S(e, x⃗) = γ(P′). Given each function is effective, existence, totality and computability of s are informally proven.

In the context of the smn-theorem, φek is the etℎ partial computable function of k variables. The theorem establishes that there exists a total computable function, denoted as s(m,n), which can effectively (m+n)(x, y) into the computation of φS(e,x⃗)

![Formula, read automatically: n (y⃗).](images/4945950fd000.webp)

"translate" or encode the computation of φe

In summary, also given the book example (p. 90), we can establish given the effectiveness of γ and γ−1, that sm n is effectively computable, given the bijective mapping and computability of both.

The formal proof of computability is long and involves the combination of many parametrized functions as auxiliary to construct the smn function (which is primitive recursive for all indices). Consider each for cases:

1) sequential composition of programs

Given two program codes (e1, e2),we want the sequential encoding like →γ(Pe1)

![Formula, read automatically: Pe2](images/9fb7f4314c7a.webp)

Consider the *update* function:

![Formula, read automatically: upd: ℕ2 →ℕ](images/5431ea51ec3b.webp)

where upd(e, ℎ) = (code of the program obtained from Pe= γ−1(e) by updating all jump instructions J(m, n, t) to J(m, n, t+ ℎ)). Basically, this updates a program's jump instructions based on e and ℎ.

We define an auxiliary function working on each single instruction encoded with β:

![Formula, read automatically: upd∼: ℕ2 →ℕ](images/cb35dc926e88.webp)

where upd∼(i, ℎ) = β (code of the instruction obtained from β−1(i), updating the target if it is a jump) Note: β(j(m, n, t)) = v(m−1, n−1, t−1) ∗4 + 3 (calculates an encoded value based on parameters m, n, t) Given i, ℎ∈N, q= qt(4, i), r= rm(4, i), we formally define like:

![Formula, read automatically: upd∼(i, ℎ) = { i, if rm(4, i) ≠3 v(v1(q), v2(q), v3(q) + ℎ) ∗4 + 3, if rm(4, i) = 3, q= qt(4, i)](images/c64bafee8adf.webp)

![Formula, read automatically: = i∗ sg(\|rm(4, i) −3\|) + (v(v1(q), v2(q), v3(q) + ℎ) ∗4 + 3) ∗sg(\|rm(4, i) −3\|)](images/d997fe479a5a.webp)

Overall, this function updates the encoded instruction i based on whether it's a jump instruction or not, adjusting the jump target when required, calculating each time a new value thanks to the present triplet (which consider the two sign functions in order to “encode the two different characteristic functions, covering all cases in which will be either 1 or 0, deciding if it’s useful to jump or not”).

Now:

![Formula, read automatically: upd(e, ℎ) = τ(upd∼(a(e, 1), ℎ)) upd∼(a(e, 2), ℎ) upd∼(a(e, l(e)), ℎ)](images/eec5682d0107.webp)

![Formula, read automatically: = ( ∏pi upd∼(a(e,i),ℎ) upd∼(a(e,l(e)),ℎ)+1 l(e)−1 i=1 ) ∗pi −2](images/550cba4851eb.webp)

This, in words, represents a formal way to express the update of a program by modifying its jump instructions, considering the effect of the other two instructions when applied recursively.

Basically, we are doing a kind of pattern matching via parametrization and making it computable thanks to composition and primitive recursion. The goal is to make the entire program computable by ensuring that jump targets are correctly adjusted, reflecting the desired program behavior, also doing some “fine-tuning” (the minus 2).

We encode the input sequence of values like the following, where each instruction in adjusted to the current one, the next one and the fine-tuning that we quoted above:

![Formula, read automatically: τ(y1, … ym) = ∏Piyi∗Pm yn+1 −2 n−1 i=1](images/e7a6c0649b7c.webp)

Consider l(e) = length of the encoded sequence. For 1 ≤i≤l(e), we get back the corresponding component, which is a(e, i) = itℎ component.

Now we will use the *concatenation of sequences* as a function.

![Formula, read automatically: c: ℕ2 →ℕ](images/000d63bcac51.webp)

The concatenation of sequences follows here, considering the mapping of each encoding with

![Formula, read automatically: c(e1, e2) = τ(a(e1, 1) … . a(e1, l(e1)) a(e2, 1) … . a(e2, l(e2))](images/cb2ab216f3bd.webp)

The *concatenation of programs* can be defined as:

![Formula, read automatically: seq: ℕ2 →ℕ](images/5fd87544e06d.webp)

![Formula, read automatically: seq(e1, e2) = γ(Pe1 Pe2) = c(e1, upd(a, l(e2))](images/3e1384681079.webp)

Essentially, in words, we concatenate the first one with the update over the length of the second one.

![Image on page 131, not described yet](images/afb1ff01eb0d.webp)

![Image on page 131, not described yet](images/33a6d5c6fa86.webp)

Then we use the *transfer function*:

![Image on page 131, not described yet](images/ea2b0b7fba2e.webp)

![Formula, read automatically: 2) transf: ℕ2 →ℕ](images/19e9cbc8005a.webp)

![Image on page 131, not described yet](images/f713f38fd002.webp)

![Formula, read automatically: transf(m, n) = γ(T(n, n+ m) T(1, m+ 1) )](images/81fa50ce1897.webp)

Technically, this one simply shift registers n positions forward.

Continuing, we will use the *set function*:

![Formula, read automatically: 3) set: ℕ2 →ℕ](images/aba4ae5bdd8d.webp)

![Image on page 131, not described yet](images/c6a0ad6664af.webp)

![Image on page 131, not described yet](images/fde06f4c2be1.webp)

![Formula, read automatically: set(i, x) = γ(S(i) Z(i) S(i)](images/8eb880b1429f.webp)

![Image on page 131, not described yet](images/5cf4c5138da9.webp)

It allows you to set a specific value x into a particular register or location i and possibly perform some operations like incrementing the value.

Finally, this brings us to:

![Formula, read automatically: sm,n(e, x⃗) =](images/08dbbc12ae06.webp)

![Formula, read automatically: seq(transf(m, n),](images/ce20509dca73.webp)

![Formula, read automatically: seq(set(1, x1),](images/be106764dfdd.webp)

![Formula, read automatically: … ..](images/8741be586c89.webp)

![Formula, read automatically: seq(set(m, xm), e) … )](images/cb4249ce799f.webp)

All of this mess can refer to the following *prefix* function because it defines a sequence concatenating multiple subsequences “prefixing” other ones, hence obtaining the final function.

This proves that the smn-function is computable and total (actually, we can observe it’s also primitive recursive) since it is a composition of primitive recursive functions, themselves effective.

In other words: sm,n: ℕm+1 →ℕ, sm,n(e, x⃗) = seq(prefm,n(x⃗), e) which is in PR (remember the class definition given here).

#### 12.2 SIMPLIFIED SMN-THEOREM

Corollary (Simplified smn-theorem): Let f: ℕn+m→ℕ be a computable function.

Then there is a total computable function s: ℕm→ℕ s. t. ∀x∈ℕm, y⃗∈ℕn

![Formula, read automatically: f(x⃗, y⃗) = φS(x⃗) (n) (y)⃗⃗⃗⃗⃗](images/782ed9992343.webp)

*Note for the reader*: You need to know the normal definition. This one is used “concretely” inside exercises (e.g. see recursiveness/reduction/second recursion theorem exercises to see how pattern-like it will be) Proof

![Formula, read automatically: (m+n)](images/e4e1090395fa.webp)

Since f is computable, there is e∈ℕ s. t. f= φe

![Formula, read automatically: f(x⃗, y⃗) = φe (m+n)(x⃗, y⃗) = φSm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗ ∀x⃗, y⃗](images/526c67bf16f3.webp)

![Image on page 132, not described yet](images/deeb3c91de35.webp)

We conclude by setting S(x⃗) = Sm,n(e, x⃗)

In words: this is called simplified *because you use a total computable function as index*, simplifying the whole setting of the argument and all of its specifications.

Example of usage of smn-theorem

![Image on page 132, not described yet](images/58ec744b3003.webp)

Prove that there is a total computable function k: ℕ→ℕ such that ∀n∈ℕ, ∀x∈ℕ:

![Formula, read automatically: φK(n)(x) = ⌊√x ⌋ n](images/7905418372e7.webp)

This means that φk is an enumeration of functions in n form ⌊√x ⌋; so, given n, it returns the program n computing ⌊√x ⌋

This is what right figure is saying.

Proof

The function f: ℕ2 →ℕ

![Formula, read automatically: f(n, x) = ⌊√x ⌋ n](images/27025af10b16.webp)

![Formula, read automatically: = maxz. "zn≤x"](images/bc1728ccf659.webp)

![Formula, read automatically: = min z. "(z+ 1)n\> x"](images/891fcc3340c1.webp)

![Formula, read automatically: = μz≤x . x+ 1−. (z+ 1)n](images/b049b30c699d.webp)

is computable (because it is a bounded minimalisation of a composition of known computable functions; as seen here, we put it and bound it correctly).

⇓ by (corollary of) smn theorem there is k: ℕ→ℕ total computable s.t.

![Formula, read automatically: φK(n)(x) = f(n, x) = ⌊√x ⌋ n](images/2838799d9c8b.webp)

#### 12.3 EXAMPLES

Example

There is a total computable function k: ℕ→ℕ s. t. ∀n, φK(n) is defined only on ntℎ powers (on yn for y∈ ℕ), i.e.

![Formula, read automatically: Wk(n) = {x \|∃y s. t. x= yn}](images/64b382fba245.webp)

We define

![Formula, read automatically: f(n, x) = {↓, if ∃y s. t. x= yn ↑, otℎerwise](images/b58610dfe507.webp)

![Formula, read automatically: = μy. "yn= x"](images/4fc536654df4.webp)

![Formula, read automatically: = μy. \|yn−x\|](images/2645b56080a0.webp)

computable.

By the (corollary of the) smn-theorem, ∃k: ℕ→ℕ total computable s. t. ∀n, x∈ℕ:

![Formula, read automatically: φK(n)(x) = f(n, x)](images/62f51f969245.webp)

![Formula, read automatically: φK(n)(x) = f(n, x) = {√x , n if ∃y s. t. x= yn ↑, otℎerwise](images/afa2f58e936a.webp)

Observe that the domain of W is the set of powers:

![Formula, read automatically: WK(n) = {x \| ∃y . x= yn}](images/7dcb45e5d65b.webp)

![Image on page 133, not described yet](images/540034195f21.webp)

In fact:

![Image on page 133, not described yet](images/3cf9161092bd.webp)

![Formula, read automatically: x∈WK(n) iff φK(m)(x) ↓iff ∃y. x= ym](images/961fbdca8338.webp)

Exercise (homework)

![Formula, read automatically: k = {(y1, … yk) \| ∑ yi= x} k i=1](images/3dbf7cf1d608.webp)

Show that there is a total computable function s: N→N s. t. WS(x)

Solution

The smn-theorem states:

![Image on page 133, not described yet](images/f9e0d733b651.webp)

We define a function:

k

![Formula, read automatically: f(x, y⃗) = {0, ∑yi= x](images/24193be44163.webp)

![Formula, read automatically: i=1 ↑, otℎerwise](images/f269c6125b42.webp)

We want essentially to bound the computation to m= k−1 and n= 1 as we are dealing with k projections. We’ll use the smn-theorem to find a function sk−1,1(e, x) s. t.

![Formula, read automatically: φek(x) = φsk−1,1 (1) (y)](images/6e68175e4279.webp)

k

![Formula, read automatically: = μz. " ∑yi−x "](images/2bf485d3b1ac.webp)

![Formula, read automatically: i=1](images/01c20cd67a63.webp)

k

![Formula, read automatically: = μz. \|∑yi−x\|](images/878e290370d1.webp)

![Formula, read automatically: i=1](images/9105f7fe322c.webp)

By the (corollary of the) smn-theorem, ∃k: ℕ→ℕ total computable s. t. ∀n, x∈ℕ

![Formula, read automatically: φS(n)(x) = f(n, x)](images/6458414b7698.webp)

n k

![Formula, read automatically: φS(n)(x) = f(n, x) = {∑yi , if ∑yi= x](images/b4ef7a2b119b.webp)

![Formula, read automatically: i=1](images/2379a0a8ab98.webp)

![Formula, read automatically: i=1 ↑, otℎerwise](images/dd3da96b5e7b.webp)

### 13 UNIVERSAL FUNCTION

We now discuss how the theory developed up to now allows us to prove the computability of a universal function, i.e., a function which, roughly speaking, embodies every computable function of a given arity (which, for a specific value, makes capture all k-ary functions).

![Image on page 135, not described yet](images/0239725afd1e.webp)

Let Ψu: ℕ2 →ℕ, Ψu(e, x) = φe(x) well-defined (where e is the index of the program, x is the input) Is it computable?

![Image on page 135, not described yet](images/c47ccf010fef.webp)

![Image on page 135, not described yet](images/e7237ce2990d.webp)

![Image on page 135, not described yet](images/5b8f3a444fc5.webp)

When e varies on the natural numbers

![Formula, read automatically: Ψu(0, … ) Ψu(1, … ) Ψu(2, … )](images/edf3474accca.webp)

![Formula, read automatically: …. …. ….](images/04fcee682b40.webp)

![Formula, read automatically: φ0 φ1 φ2](images/d90308ab39d1.webp)

The function Ψu is indeed computable because it merely acts as a "translator" or "emulator" for other computable functions. It takes an index e for a computable program and an input x, and it calculates the result of applying the program φe to x. Since φe is a computable function by definition, the computation carried out by Ψu is also computable.

In the context of the example, it means it will be computable for any natural number. The key is that we just introduce the smn-theorem in order to modify arguments of functions and make them computable with introduction of additional parameters, hence computing the function output.

We take a metaphoric example here: a company called Turing s.p.a which is asked to produce a software able to recognize these numbers below.

Instead of programming, we take the universal machine, hardcoding the input instead of real input, giving the desired output:

![Image on page 136, not described yet](images/5e5f6ac94c98.webp)

![Image on page 136, not described yet](images/5679a1d50530.webp)

![Image on page 136, not described yet](images/a1d1daf35f3b.webp)

![Image on page 136, not described yet](images/8412f3200cdf.webp)

![Image on page 136, not described yet](images/adc6b85af26c.webp)

![Image on page 136, not described yet](images/173fd2b60b6a.webp)

![Image on page 136, not described yet](images/a1835b7115cb.webp)

The problem is the index; there is no precise way of working them in writing the program (so, if you put number x, you won’t necessarily get number y universally over all indices). We write for this reason a general theorem working on any number of arguments.

#### 13.1 DEFINITION

Theorem (Universal Program)

Let k≥1. Then the universal function Ψu: ℕk+1 →ℕ, Ψ(e, x⃗) = φe (k)(x⃗) is computable.

(consider e is the index of the program Pe, which we’re given a description of what to run and the arguments x⃗; in words here, the universal function takes the parameterized program inside and over all its values will be able to contain all programs and compute them effectively)

This here is important: it makes ϕx(x) computable, so the program is computable when we are able to effectively describe a computation over itself on its index; a universal program only needs the ability to decode any number e and hence mimic Pe.

Proof

![Image on page 136, not described yet](images/987806c00159.webp)

Fixed k≥1 given e, x⃗

How can Pu work

![Formula, read automatically: ⇒ determine Pe= γ−1(e)](images/770904c8b54e.webp)

![Image on page 137, not described yet](images/df107a40aab7.webp)

![Image on page 137, not described yet](images/100e1c6f6269.webp)

![Image on page 137, not described yet](images/402b375ecee1.webp)

![Image on page 137, not described yet](images/afd0cefc7405.webp)

![Image on page 137, not described yet](images/a770577754d2.webp)

![Image on page 137, not described yet](images/73de35c6799c.webp)

![Image on page 137, not described yet](images/52050ee884e6.webp)

The idea here is:

- Getting the program Pe= γ−1(e)
- Execute Pe on input x⃗
- If Pe(x) ↓, the value ΨU(e, x⃗) is in R1 otherwise the program correctly diverges

Since all operations are effective, that’s why the Church-Turing thesis holds, and the function is computable. The above argument still gives the idea, but it’s not satisfactory on formal terms. Let’s try to give here the idea. We need to encode the content of memory, where the confi*guration of registers* is

![Formula, read automatically: c= ∏ piri](images/88e0fbdd5be4.webp)

i≥1 and from that we can obtain the *value of each register* as ri= (c)i

![Image on page 137, not described yet](images/c9e281574710.webp)

![Image on page 137, not described yet](images/2ba2b4f568f2.webp)

![Image on page 137, not described yet](images/335ade9e5d55.webp)

From the encoding, we can obtain the value of each register and we show how to simulate the execution steps of a program using only computable functions.

![Formula, read automatically: Given ck:ℕk+2 →ℕ:](images/617466517c30.webp)

- ck(e, x⃗, t)= configuration of the memory after t steps of Pe(x⃗) (if Pe(x⃗) terminates in t steps or less → final configuration)

![Formula, read automatically: Given jk:ℕk+2 →ℕ:](images/dd43faaebde1.webp)

![Formula, read automatically: - jk(e, x⃗, t) = {index of instructions to be executed after t steps of Pe(x⃗)if Pe(x⃗)does not ℎalt in t steps or fewer 0 if it does ℎalt after t or fewer steps](images/fede31f26109.webp)

Observe:

- Pe(x⃗) ↓ then it stops in t0 = μt. jx(e, x⃗, t) steps hence φe

![Formula, read automatically: (k)(x⃗) = (ck(e, x⃗, μt. jk(e, x⃗, t))) 1](images/2ca3170b142f.webp)

![Formula, read automatically: (k)(x⃗) ↑= (ck(e, x⃗, μt. jk(e, x⃗, t))) 1](images/fb665f88b189.webp)

- Pe(x⃗) ↑ then μt. jx(e, x⃗, t) ↑, hence φe

We essentially mean we’re interested in the configuration obtained inside the first register.

Therefore, in all cases:

![Formula, read automatically: Ψu (k)(e, x⃗) = φe (k)(x⃗) = (ck(e, x⃗, μt. jp(e, x⃗, t)))](images/5bbc0eccf0f2.webp)

(What we mean by that is the partial recursion gives as result the combination of every possible subinput, effectively – note: usually, composition of computable functions uses this 1, but it’s often implied) (k) is also computable.

If we show that ck, jk are computable, we can conclude that ΨU

*Aim: show* ck, jk *computable* (this allows us to show that, via composition and parametrization, this will prove the computability of cp, jp with a *fixed* program P). We build these functions out of the following smaller components:

- Given i∈N instruction code i.e. i= β(Instr):

![Formula, read automatically: - Zarg(i) = qt(4, i) + 1 i= β(z(n)) = 4 ∗(n−1) - Sarg(i) = qt(4, i) + 1 i= β(s(n)) = 4 ∗(n−1) + 1 - Targ(i) = π1(qt(4, i)) + 1 i= β(T(m, n)) = 4 ∗π(n−1, n−1) + 2 - Targ(i) = π2(… ) + 1](images/3a341bce97e6.webp)

![Image on page 138, not described yet](images/5216a5fd081e.webp)

![Formula, read automatically: jarg1, jarg2, jarg3](images/e1c9a37c7716.webp)

- Effect of executing some algebraic instruction on configuration c

![Image on page 138, not described yet](images/c99255a24400.webp)

![Formula, read automatically: zero(c, n) = qt(pn (c)n, c)](images/06ac3385002d.webp)

![Formula, read automatically: succ(c, n) = c∗pn](images/355cf6d651e8.webp)

![Image on page 138, not described yet](images/ae357bb11c15.webp)

![Formula, read automatically: transf(m, n) = zero(c, n) ∗pn (c)n](images/590e903818f8.webp)

![Image on page 138, not described yet](images/4e92f8f163be.webp)

- Effect on configuration c of executing instruction with code i

![Formula, read automatically: zero(c, zarg(i)), if rm(4, i) = 0 succ(c, sarg(i)), if rm(4, i) = 1](images/5faf6237a7b6.webp)

![Image on page 138, not described yet](images/a2a6ee0fbb0e.webp)

![Formula, read automatically: cℎange(c, i) = { transf(c, targ1(i), targ2(i)), if rm(4, i) = 2](images/cee966f9cb47.webp)

![Formula, read automatically: c, if rm(4, i) = 3](images/dcb2035dbc8e.webp)

- *Configuration of registers* starting from configuration c and executing instruction number t in program Pe

![Formula, read automatically: nextconf(e, c, t) = {cℎange(c, a(e, t), if 1 ≤t≤l(e) c, otℎerwise](images/006d7178194c.webp)

- *Number of the next instruction* to be executed after executing i= β(instr) and this is in position t in the program

![Image on page 138, not described yet](images/bbdc20881f27.webp)

![Image on page 138, not described yet](images/ed8404676739.webp)

![Formula, read automatically: ni(c, i, t) = { t+ 1, if(rm(4, i) ≠3) or(rm(4, i) = 3 and (c)jarg1(i) ≠(c)jarg2(i) jarg3(i), otℎerwise](images/6775dfc07dd4.webp)

![Image on page 138, not described yet](images/06b815e242e1.webp)

- *Next instruction* if we execute instruction in position t of Pe in configuration c

![Formula, read automatically: nextinstr(e, c, t) = {ni(c, a(e, t), t), if 1 ≤t≤l(e) ∧1 ≤ni(c, a(e, t), t) ≤l(e) 0, otℎerwise](images/b607b9be373d.webp)

Now, by primitive recursion, we obtain the state of the program. We start from the initialization and content of the memory, then we apply recursively the next configuration and next instruction, both computable and defined. This way we apply a primitive recursion over single and defined components.

![Formula, read automatically: ck(e, x⃗, 0) = ∏Pixi k i=1](images/5205dba87a94.webp)

![Image on page 139, not described yet](images/53de6ae54f8f.webp)

![Formula, read automatically: jk(e, x⃗, 0) = 1](images/ae6b597a9738.webp)

![Formula, read automatically: ck(e, x⃗, t+ 1) = nextconf(e, ck(e, x⃗, t), jk(e, x⃗, t))](images/439a64a20de4.webp)

![Formula, read automatically: jk(e, x⃗, t+ 1) = nextinstr(e, ck(e, x⃗, t), jk(e, x⃗, t))](images/90d87fb3c935.webp)

ck, jk defined by primitive recursion from computable functions are computable (actually, they are in PR, given we never use minimalisation). Thus, we can now say:

![Formula, read automatically: ΨU (k)(e, x⃗) = ck(e, x⃗, μt. jp(e, x⃗, t)) 1](images/59813816540c.webp)

is computable.

Corollary

The following predicates are decidable:

- Hk(e, x⃗, t) = “Pe(x⃗) ↓ in t steps or fewer”
- Sk(e, x⃗, y, t) = “Pe(x⃗) ↓y in t steps or fewer”

Proof a)

The characteristic function:

![Formula, read automatically: xHk(e, x⃗, t) = {1, ifHk(e, x⃗, t) = sg(jk(e, x⃗, t) = { 0, if Pe(x⃗) ↓in t steps 0, otℎerwise ≠0, otℎerwise](images/6267ff2311eb.webp)

is computable by composition.

b)

The characteristic function:

![Formula, read automatically: xSk(e, x⃗, y, t) = xHk(e, x⃗, t). sg \|y−(ck(e, x⃗, t))1\|](images/393dab87a936.webp)

is computable by composition.

Note: when k= 1, we often omit it → H(e, x, t) for H1(e, x, t)

Exercise: Computability of the inverse, reprise

Let f: N→N total injective and computable then f−1:ℕ→ℕ

![Image on page 140, not described yet](images/0517273b13f3.webp)

![Formula, read automatically: x s. t. f(x) = y if it exists otℎerwise](images/e45289f6f482.webp)

is computable

![Formula, read automatically: f−1(y) = μx . \|f(x) −y\|](images/cafcf7ebc98f.webp)

without totality:

![Image on page 140, not described yet](images/114eb2ceb63c.webp)

![Image on page 140, not described yet](images/9381d156dac0.webp)

f is computable → there is e∈N s. t. f= φe

![Formula, read automatically: look for {number steps n s. t. Pe(x) ↓y in t steps input x](images/2149588f0916.webp)

![Image on page 140, not described yet](images/80eb26e03c5e.webp)

(we are trying to say that given a program over underlying inputs, we are able to execute it and go to the following instruction, effectively halting the program over a finite number of steps)

![Image on page 140, not described yet](images/1103a7f80565.webp)

![Image on page 140, not described yet](images/b248da51fdcb.webp)

![Formula, read automatically: f−1(y) = μx . μn . S(e, x, y, t)](images/ade99bc64d9b.webp)

![Image on page 140, not described yet](images/a42ffe20d46d.webp)

![Formula, read automatically: μx . μn . S(e, x, y, t)](images/ba3b0cb324b3.webp)

(we are trying to see if given a pair, the mapping will be injective: infact, this does not happen, as you can see from following drawings and corresponding mappings)

![Formula, read automatically: f−1(y) = (μw . S(e, (w)1, y, (w)2)1](images/cd215fa64865.webp)

![Image on page 140, not described yet](images/30acdf265e37.webp)

![Formula, read automatically: π−1(w) = (π1(w), π2(w))](images/7d8e86c0fb2a.webp)

![Formula, read automatically: w→(w)1 , (w)2 w= 3 = 20 ∗31 … →(0,1) w= 6 = 21 ∗31 … →(1,1)](images/6203baaf4fdc.webp)

![Image on page 140, not described yet](images/699e68aebc48.webp)

![Formula, read automatically: w= 30 = 21 ∗31 ∗32 … →(1,1)](images/9aa7ae1e9e47.webp)

![Formula, read automatically: not injective](images/8157919db9bc.webp)

Instead of using this injective way, we can omit the totality option given there is at least more than one combination for which \|f(x) −y\| is defined. We then use the minimalisation operator in order to find at least a solution for which it is computable, which does happen *at least for one value*. Given this assumption, *if it is bounded, then we can omit totality from the discussion because it will be computable anyway.*

Observation

Function which is total and not computable

![Image on page 141, not described yet](images/b53c668fe5cc.webp)

![Image on page 141, not described yet](images/42f89b6234f5.webp)

![Image on page 141, not described yet](images/ff7d19d296d7.webp)

![Formula, read automatically: = {ΨU(x, x) + 1, if φx(x) ↓ 0, otℎerwise](images/9b2cc38d7a69.webp)

We define this as total, and we argue the above is not a problem. Infact, for every x, if φx is total, then φx≠f (where φx is the partial recursive k−ary function given by the x−tℎ step of enumeration, so it can be different from the function). Since we said this:

![Formula, read automatically: f(x) = φx(x) + 1 ≠φx(x)](images/7605b4646757.webp)

so f is not computable. It can be seen as computable as a combination of minimalisation and composition of computable functions, but since our function is not computable, it would be absurd anyway (below I put the example in question to see for yourself).

![Image on page 141, not described yet](images/6cea1a220289.webp)

![Image on page 141, not described yet](images/0fc162da92a9.webp)

In words: we look for a w such that we get φx(x) when x is total, 0 otherwise. We add 1, considering the encoding in tuples ((w)1, (w)2, (w)3) will give us φx(x) + 1 or 0 otherwise. It is decidable since only decidable predicates are used and thanks to S we will find the number of steps in which that function ends.

With S, if the function is total I will find the number of steps with which it ends.

#### 13.2 RELATED EXERCISES

Exercise: Show that the predicate below is undecidable (this is the “infamous” Halting Problem)

![Formula, read automatically: Halt(x) = { true, ifφx(x) ↓ (i. e. x∈Wx) false, ifφx(x) ↑ (i. e. x∉Wx)](images/3bd8564b8e68.webp)

Idea: By contradiction: we show that assuming Halt(x) decidable, we can prove f computable. To achieve this, we use the diagonal method constructing a total function which is different from every computable function, yet such that if Halt is computable, so is f. In doing so, we use the universal machine.

![Formula, read automatically: f(x) = {φx(x) + 1, if φx(x) ↓ 0, otℎerwise= {ΨU(π, x) + 1, if Halt(x) 0, otℎerwise](images/790b8495f35e.webp)

![Image on page 141, not described yet](images/5bc8cb241ecc.webp)

![Formula, read automatically: = ΨU(x, x) + 1 ∗xHalt(x)](images/734433c2da21.webp)

![Image on page 141, not described yet](images/7a49a4b199a0.webp)

![Image on page 141, not described yet](images/22ba0bb11270.webp)

![Image on page 141, not described yet](images/3ae9833647f7.webp)

The equality just written is wrong: when φx(x) ↑ then ΨU(x, x) + 1 ⇒ the expression is ↑

Instead (basically; encoding of tuples of all the components, where using bounded minimalisation we express the computability of the current computation).

![Formula, read automatically: f(x) = μ(t, y) . (S(x, x, y, t) ∧z= y+ 1 ∧ Halt(x) ) ∨](images/f829cb516136.webp)

![Formula, read automatically: ( z= 0 ∧ ¬ Halt(x) →0)z](images/2b8e3a6cee32.webp)

![Formula, read automatically: = μw . (s(x, x, (w)2, (w)1) ∧(w)3 = (w)2 + 1 ∧Halt(x)) ∨](images/d2a4a74642c3.webp)

![Formula, read automatically: ((w)3 = 0 ∧¬Halt(x))3](images/6bb63f24c011.webp)

![Formula, read automatically: (w)1 = t, (w)2 = y, (w)3 = z](images/c5a48efa91cb.webp)

```
If you call (in words: the combination of the previous conditions in a function)
```

![Formula, read automatically: Q(x, w) ≡(s(x, x, (w)2, (w)1) ∧(w)3 = (w)2 + 1 ∧Halt(x)) ∨](images/a7c6920d427a.webp)

![Formula, read automatically: ((w)3 = 0 ∧¬Halt(x))](images/b0ed55e9fb68.webp)

decidable.

![Formula, read automatically: = (μw. \|XQ(x, w) −1\|)3](images/4f1decdf6b0d.webp)

(in words: bounding the minimalisation of the characteristic function, which seems computable because it combines also computable functions, but it is not, since from the beginning the function is not computable, hence the problem is not decidable) computable as it arises as minimalisation of computable ⇒ contradiction ⇒Halt(x) not decidable.

Exercise: Let Q(x) be a decidable predicate, f1, f2:ℕ→ℕ computable and define:

![Formula, read automatically: f(x) = {f1(x), if Q(x) f2(x), if ¬Q(x)](images/409aa0e0d0ad.webp)

We want to prove this is computable.

Proof

If f1, f2 total

![Formula, read automatically: f(x) = f1(x) ∗XQ(x) + f2(x) + X¬Q(x)](images/0eee931aa084.webp)

![Image on page 142, not described yet](images/285322c529f4.webp)

![Image on page 142, not described yet](images/16579ca3631f.webp)

![Image on page 142, not described yet](images/e92974703624.webp)

![Image on page 142, not described yet](images/cf2c1658f734.webp)

![Image on page 142, not described yet](images/c258c76f3669.webp)

![Image on page 142, not described yet](images/0837dc072053.webp)

![Image on page 142, not described yet](images/27d7fa707302.webp)

⇒ f computable (in words: we use the bounded product combining the above functions)

![Formula, read automatically: In general, let e1, e2 ∈N s. t. φe1 = f1 and φe2 = f2](images/23141973b738.webp)

![Formula, read automatically: f(x) = μ(t, y). (S(e1, x, y, t)) ∧Q(x)) ∨](images/20f2b4653a7f.webp)

![Formula, read automatically: (S(e2, x, y, t) ∧¬Q(x))](images/4ae2b2fe3269.webp)

![Image on page 142, not described yet](images/6fd558f5ba68.webp)

![Formula, read automatically: = μw. (s(e1, x, (w)2, (w)1) ∧Q(x)) ∨](images/16e087403bee.webp)

![Formula, read automatically: (S(e2, x, (w)1, (w)2) ∧¬Q(x))2](images/8d2a41b95de9.webp)

![Image on page 142, not described yet](images/654521f5d5f0.webp)

![Image on page 142, not described yet](images/f604cae7d3fa.webp)

⇒f is computable (in words: we define two components of the primitive recursion happening above and we bound the composition of the sum on the two combinations of such function, using the smn-theorem. Combining computable functions, basic operations and bounded minimalisation over the recursion, thanks to the universal machine, the indices will give us computable outputs, hence this is computable and decidable).

Exercise

![Formula, read automatically: f(x) = {0, φx(x) ↑](images/1311e2271ecb.webp)

↑, φx(x) ↓ not computable

If Halt(x) is decidable, then f is decidable

Exercise

Let’s start from totality and define this predicate:

![Formula, read automatically: Tot(x) = "φx is total" ≡"Px is terminating on every input"](images/75b60fdcb0ed.webp)

is undecidable.

In fact (in words: we use diagonalization as happened other times to give a computation different from all total computable function, given the primitive recursion is total and will be not equal to the following value. This leads to a contradiction, because if the predicate is decidable so it would be the function, which is not):

![Formula, read automatically: f(x) = {φx(x) + 1, if Tot(x) 0, otℎerwise](images/3c61264c82ad.webp)

![Formula, read automatically: →f is total { Tot(x) ⇒ f(x) = φx(x) + 1 ⇓ ¬Tot(x) ⇒ f(x) = 0](images/a7f909ec7f26.webp)

![Formula, read automatically: →f is different from all total computable functions](images/47869aef7ace.webp)

![Formula, read automatically: (if φx is total⇒f(x) = φx(x) + 1 ≠φx(x))](images/f074bd710e14.webp)

![Formula, read automatically: f not computable](images/8f80ff5e4a4c.webp)

If we assume that Tot(x) is decidable, we derive f computable → contradiction

![Formula, read automatically: f(x) = {f1(x), if Tot(x) f2(x), if ¬Tot(x)](images/deac85bb2cbb.webp)

where:

![Formula, read automatically: f1, f2: N→N](images/d0e73f99eec1.webp)

![Formula, read automatically: f1(x) = φx(x) + 1 = Ψ(x, x) + 1 ∀x](images/a7651ed23d6f.webp)

![Image on page 143, not described yet](images/d0e0464eb841.webp)

![Formula, read automatically: f2(x) = 0 ∀x](images/9f3146cdc86b.webp)

⇒ by the previous exercise, f is computable, which is absurd ⇒Tot(x) not decidable.

(in words: f(x) is essentially saying, "If the Turing machine represented by φx halts on every input, return the value of the machine plus 1. Otherwise, return 0." Now, we assume that Tot(x) is decidable, meaning we can reliably say whether φx halts on every input or not. We run into a contradiction because we can show that f(x) is computable under this assumption).

#### 13.3 EFFECTIVE OPERATIONS OF COMPUTABLE FUNCTIONS

The existence of the universal function, together with the smn-theorem, allows us to formalize operations that manipulate programs and derive their effectiveness. This allows us to combine domains of functions and get indices which can be computed and obtained effectively, allowing us to get effective operations.

1) *Effectiveness of product*: there exists a total computable function S: ℕ2 →ℕ

![Formula, read automatically: ∀x, y φS(x,y)(z) = φx(z) ∗φy(z) ∀z](images/fe9e8ae249df.webp)

![Image on page 144, not described yet](images/175bcb38946f.webp)

![Image on page 144, not described yet](images/c34b34e5ce45.webp)

![Image on page 144, not described yet](images/91f59b23a339.webp)

![Image on page 144, not described yet](images/b7940a44fa6e.webp)

![Image on page 144, not described yet](images/939351872dd8.webp)

Proof

We define g: ℕ3 →ℕ

![Formula, read automatically: φS(x,y)(z) = g(x, y, z) = φx(z) ∗φy(z)](images/5c2e8455d7f9.webp)

![Formula, read automatically: = ΨU(x, z) ∗Ψu(y, z)](images/99f4f60b1a7c.webp)

g is computable (composition of computable functions)

Hence (by corollary of) smn-theorem, there is S: ℕ2 →ℕ total computable such that

![Formula, read automatically: φS(x,y)(z) = g(x, y, z) = φx(z) ∗φy(z)](images/b03cd5753fd3.webp)

![Image on page 144, not described yet](images/911419bec48d.webp)

![Image on page 144, not described yet](images/187a34671289.webp)

![Image on page 144, not described yet](images/d9a526f6547a.webp)

![Image on page 144, not described yet](images/d88504bca741.webp)

![Image on page 144, not described yet](images/f50974656088.webp)

![Image on page 144, not described yet](images/df14178c4333.webp)

2) *Effectiveness of the inverse function*

There is a total computable function k: N→N s. t. ∀x if φx is injective tℎen φK(x) = (φx)−1

![Image on page 144, not described yet](images/4f257020256d.webp)

![Image on page 144, not described yet](images/073f4210b25e.webp)

![Image on page 144, not described yet](images/bddf29c57a15.webp)

![Image on page 144, not described yet](images/0ea7e9c0cebd.webp)

![Image on page 144, not described yet](images/e354f5265c59.webp)

Proof

Define

![Formula, read automatically: g(x, y) = (φx)−1(y) = {z, ∃z s. t. φx(z) = y ↑, otℎerwise](images/b9e559067809.webp)

(if φx is injective)

![Formula, read automatically: = (μ(z, t). S(x, z, y, t))2](images/d31f008c5420.webp)

![Formula, read automatically: = (μw. S(x, (w)1, y, (w)2)1](images/b1c408befeff.webp)

![Formula, read automatically: = μw. (\|Xs(x, (w)1, y, (w)2) −1\|)1](images/4895fb328fc5.webp)

computable (in words: given the inverse function, we get a value from it, and we can map it back injectively to get the original value. Bounded minimalisation ensures, in combination with smn-theorem, that we can parametrize two functions over x and y, hence bounding a finite value via the characteristic function. This results in something computable).

Hence, by smn-theorem, there is K: ℕ→ℕ total computable s. t.

![Formula, read automatically: φK(x)(y) = g(x, y) = (φx)−1(y) if φx injective](images/5202ab7c6f99.webp)

What do we get when φx is not injective? φK(x) is one of the counterimages of y.

Question: Can you get the least counterimage? To put it more explicitly:

Given f: ℕ→ℕ computable, define g(y) = {min{x \| f(x) = y}, if ∃x s. t. f(x) = y

![Formula, read automatically: ↑, otℎerwise](images/336a38c7d101.webp)

Is g computable?

Exercise to do here (tip: define minimalisation before finding the 0, for the current function and all arguments before the current one)

Possible solution (to take with a grain of salt)

We use minimalisation defining a computable function:

![Formula, read automatically: g(x, y) = {z, ∃z s. t. φx(z) = y ↑, otℎerwise](images/d46d4b8b89a1.webp)

And then we apply, defining a function S over the parameters via smn-theorem:

![Formula, read automatically: g(x, y) = (w. S(x, z, y, t))2 = μ(w. (\|Xs(x, (w)1, y, (w)2)\|)1](images/515331677352.webp)

which is computable and via smn-theorem corollary:

![Formula, read automatically: φS(x,y)(z) = g(x, y) = {1, if φx(z) = y ↑, otℎerwise](images/8cc5ca50c63a.webp)

Exercise: There is a total computable function S: ℕ2 →ℕ s. t. WS(x,y) = Wx∪Wy

![Formula, read automatically: φS(x,y)(z) ↓iff φx(z) ↓or φy(z) ↓](images/288d3a28618a.webp)

![Image on page 145, not described yet](images/bd2357cfcb08.webp)

We define a function g: ℕ3 →ℕ s. t.

![Image on page 146, not described yet](images/ed3babc2d2f1.webp)

![Image on page 146, not described yet](images/efe2befada11.webp)

![Formula, read automatically: g(x, y, z) = {↓, if φx(z) ↓or φy(z) ↓(in otℎer words z∈Wx∨z∈Wy) ↑, otℎerwise](images/8ab88e6f364a.webp)

![Formula, read automatically: = 1(μt . H(x, z, t) ∨H(y, z, t))](images/975bbec1bafd.webp)

where 1(x) = 1∀x (keep in mind the bold 1 is the “indicator function”; we use it because it can be true either for x or for y) g is computable and thus by smn-theorem ∃s: ℕ2 →ℕ total computable s.t.

![Formula, read automatically: φS(x,y)(z) = g(x, y, z) = {1, if φx(z) ↓or φy(z) ↓ ↑, otℎerwise](images/59fc4640f4a8.webp)

![Image on page 146, not described yet](images/33a0127f75b4.webp)

![Image on page 146, not described yet](images/625271c5351f.webp)

S is the desired function (this part has borders drawn in red because quoting the professor “in exam you don’t write this, it’s clear S has the desired properties).

![Formula, read automatically: z∈WS(x,y) iff φS(x,y) (z) ↓ iff φx(z) ↓φy(z) ↓](images/b125adf0d0d0.webp)

![Image on page 146, not described yet](images/88c49e9c4e9c.webp)

![Formula, read automatically: iff z∈Wx or z∈Wy](images/8e08af4a9320.webp)

![Formula, read automatically: iff z∈Wx∪Wy](images/f7417b8bdf35.webp)

Exercise

There is a total computable function s: ℕ→ℕ s. t.

![Formula, read automatically: ES(x,y) = Ex∪Ey](images/3f6d57fa8ae3.webp)

(PS(x,y) produces as outputs all values produced by Px and Py and to do this, we simulate φx on even numbers and φy on odd numbers – what the drawing wants to say). We define a function g: ℕ3 →ℕ:

![Image on page 146, not described yet](images/ded8e23cf239.webp)

![Image on page 146, not described yet](images/e077090c601a.webp)

![Image on page 146, not described yet](images/82f4fce59a1d.webp)

![Image on page 146, not described yet](images/03a9fa157957.webp)

![Image on page 146, not described yet](images/aaaa373f190f.webp)

![Formula, read automatically: g(x, y, z) = {φy(z−1), z is odd φx(z 2), z even](images/83ed9429ab96.webp)

One may be tempted to use composition over functions and decidable predicate this way,

![Image on page 146, not described yet](images/49591bc0c781.webp)

which does not work, because one or both functions can be undefined (hence, we mark them in read)

![Formula, read automatically: 2 , v, t) ∧z even) ∨](images/0a28b8836524.webp)

![Formula, read automatically: (S(y, z−1 , v, t) ∧z odd) ∨ v](images/0b2ce3a37251.webp)

![Formula, read automatically: = (μw. (S(x, qt(2, z), (w)1, (w)2) ∧z even) ∨](images/1945c4b0c59a.webp)

![Formula, read automatically: (S(y, qt(2, z), (w)1, (w)2) ∧z odd))1](images/080f4032f910.webp)

![Image on page 146, not described yet](images/c1127d24ec5a.webp)

Here we express the program with bounded minimalisation and so we cover all input cases and express all possibilities for z even or odd. This way, we can ensure that is decidable, given the bounded minimalisation.

An alternative might include the use of max function and remainder, which ensure we take the bounded maximum for the even and odd division, making it computable:

![Image on page 147, not described yet](images/7aa3beba0ee8.webp)

By smn-theorem ∃s: ℕ2 →ℕ total computable s.t. ∀x, y, z:

![Formula, read automatically: φS(x,y)(z) = g(x, y, z) = {φy(z−1), z odd φx(z 2) , z even 2](images/5c16861e471f.webp)

I claim that s is the desired function, i.e. ES(x,y) = Ex∪Ey

![Formula, read automatically: (⊆) v∈ES(x,y)](images/bc49e0429a32.webp)

![Formula, read automatically: ∃z s. t. φS(x,y)(z) = v](images/57d36ae12c20.webp)

![Image on page 147, not described yet](images/18bbce4b9cbc.webp)

hence two possibilities (whatever happens, we are in the codomain, and we still remain inside the union).

![Image on page 147, not described yet](images/7910ece27ff8.webp)

![Formula, read automatically: • v= φx(z 2) →v∈Ex • v= φy(z−1 2 ) →v∈Ey](images/fc9d56fe7724.webp)

![Formula, read automatically: (⊇) v∈Ex∪Ey→v∈ES(x,y)](images/5b7b02b4701e.webp)

![Formula, read automatically: i.e. (1) v∈Ex→ v∈ES(x,y)](images/eb0b0cdb7e22.webp)

![Formula, read automatically: (2) v∈Ey→ v∈ES(x,y)](images/2f00692bbb07.webp)

They are analogous and we prove only one; assume we are in the codomain of x:

![Formula, read automatically: 1) v∈Ex i. e. ∃z s. t. φx(z) = v](images/dd0f11416523.webp)

![Formula, read automatically: Therefore:φS(x,y) = (2z) = φx(2z z) = φx(z) = v→v∈ES(x,y)](images/e9c318d6d142.webp)

![Image on page 147, not described yet](images/80f36abaa257.webp)

![Image on page 147, not described yet](images/d2ff01594838.webp)

2) identical (as said, the computations are the same here as last point)

Exercise: variant of URM machine in which you remove the successor, and you insert the predecessor:

![Formula, read automatically: URMP z(n)](images/a090523616bd.webp)

![Image on page 147, not described yet](images/8a407d1974dc.webp)

![Image on page 147, not described yet](images/c0802abd2314.webp)

![Formula, read automatically: T(m, n)](images/4ccaf56e3d22.webp)

![Formula, read automatically: J(m, n, t)](images/43147aae9959.webp)

ep URMP- computable function. What is the class of relationship between them?

![Formula, read automatically: Cp= C](images/ad01f66c5f2b.webp)

Possible solution (to take with a grain of salt)

Consider the simulation of URMp for URM normal machine to simulate the predecessor, which is not present in URM. In this case, you can consider a combination of both transfer and jump instructions. The predecessor should have the same configuration as current register minus one step of computation. So, we just need to jump back and transfer the content back:

![Formula, read automatically: J(m, n, t+ 1)](images/11b001252aaa.webp)

![Formula, read automatically: T(m, n−1)](images/5d31045c0391.webp)

We will be unlucky here; still, there will always be predecessor instructions, because the model is not powerful enough. So, the inclusion C⊈CP holds.

In the case of URMp simulating the successor, we’re basically doing the same thing forward:

![Formula, read automatically: J(m, n, t+ 1)](images/857afa8d6c6d.webp)

![Formula, read automatically: T(m, n+ 1)](images/385deea333d7.webp)

Exercise: Are there f, g: N→N functions s.t.

1) f computable, g not computable, f∘g computable (composition of those) 2) f not computable, g not computable, f∘ computable

Tip: the answer is “yes” to both (computability is preserved by composition, non-computability is not preserved by composition).

Possible solution (to take with a grain of salt)

The function f can be something simple like:

![Formula, read automatically: f(x) = { 2 , x\> 0 (x+ 1) ↑, otℎerwise](images/cc544e84d88c.webp)

While g can be:

![Formula, read automatically: g(x) = {φx(x) + 1, x∈Wx x, x∉Wx](images/8c63a3b936c9.webp)

In the second one, we have φx(x) ≠f(x) ∀x∈N, hence this is not computable.

In this case, the composition holds computable, defining a predicate XK which is g= xK and:

![Formula, read automatically: f∘g (x) = { 0, x≤0 Xk, otℎerwise](images/bb24b1d03287.webp)

#### 13.4 OTHER EXERCISES SOLVED IN LESSONS

Exercise

URMP instructions

![Formula, read automatically: Z(n)](images/ac16b7aba1fc.webp)

![Formula, read automatically: T(m, n)](images/4ccaf56e3d22.webp)

![Formula, read automatically: J(m, n, t)](images/dd5f1b5ccf4f.webp)

![Formula, read automatically: S(n) P(n) rn←rn−1 = {rn−1, rn\> 0 0, rn= 0](images/5006ec9f9262.webp)

We conjecture if CP⊆C is true and holds or not.

Instead, we will understand from the first part of the following part that the inclusion is strict, so we’ll show CP⊂C. Let’s structure the proof.

![Formula, read automatically: (Cp⊆C)](images/01453b043f08.webp)

Given a program P in URMP:

![Image on page 149, not described yet](images/f609aab29bcb.webp)

![Image on page 149, not described yet](images/52618ec4680a.webp)

![Image on page 149, not described yet](images/b36be07fcfe2.webp)

![Image on page 149, not described yet](images/cb23eadd74e1.webp)

![Image on page 149, not described yet](images/d7fc817a2cea.webp)

![Image on page 149, not described yet](images/5661b3f0e7b3.webp)

![Image on page 149, not described yet](images/bc0215e00b3d.webp)

![Image on page 149, not described yet](images/a110c11536a6.webp)

![Image on page 149, not described yet](images/7ac0d1278a2a.webp)

![Image on page 149, not described yet](images/68acd268cc99.webp)

![Image on page 149, not described yet](images/23cecdf23c84.webp)

*Formal proof*:

![Formula, read automatically: (k) = fp(k) (proof by](images/c910ce9e7d4d.webp)

induction on the number of predecessors).

There is a problem: if you try to replace the predecessor instruction, you will still have other predecessor instructions recursively (a sort of hybrid between the two languages), so the full inclusion is not respected.

*Note (my try on that, so could be wrong, but just to exercise myself):*

There is this part on this exercise which makes the proof work not only for this machine but in general. This can be proven inductively too. In general, given as a base case a URM program P′s. t. fp′0 = fp0, this would be trivially true given the programs are equal.

Inductively, this would be working too, assuming we get fp′m= fpm, computing fp′(m+1) = fpm+1. Assuming the claim works for k= m, we will build a program P′ using a register not referenced here, like q= max{ρ(P), k} + 1, something like.

![Formula, read automatically: Start: I1](images/5e63b1bbde8d.webp)

![Formula, read automatically: j: J(1,1, SUB)](images/61f94bd248ad.webp)

![Formula, read automatically: l(P): Il(P)](images/20d38a537863.webp)

![Formula, read automatically: J(1,1, END)](images/6716b0680f43.webp)

![Formula, read automatically: SUB: J(n, q, ZERO)](images/5ed05943fea4.webp)

![Formula, read automatically: Z(n)](images/ac16b7aba1fc.webp)

![Formula, read automatically: S(n)](images/a8f93f020203.webp)

![Formula, read automatically: T(m, n)](images/4ccaf56e3d22.webp)

![Formula, read automatically: P(n)](images/77e062f82b61.webp)

![Formula, read automatically: ZERO: J(1,1, j+ 1)](images/276d9f86c786.webp)

The program here will contain the ℎ instructions of desired type and will be equally effective, then showing ′((k)) (k), which is the desired program.

![Formula, read automatically: fp = fp](images/285b10971fde.webp)

(*Coming back to the exercise*)

Now we try to prove the other part:

![Image on page 150, not described yet](images/2cf969f64b50.webp)

![Formula, read automatically: (C⊈CP)](images/6da7db2318ec.webp)

![Image on page 150, not described yet](images/d6bfd947336c.webp)

Given a program P of URMP and x⃗∈Nk the maximum value in memory after any number of computation

![Formula, read automatically: of P(x⃗) is ≤max xi 1≤i≤n](images/869c3fd25fe9.webp)

We proceed with a proof by induction of the number t of computation steps.

![Image on page 150, not described yet](images/ea646c506eac.webp)

![Image on page 150, not described yet](images/9e6e874426f6.webp)

(t= 0) the memory is:

(t→t+ 1) the content of memory after t+ 1 steps is:

![Image on page 150, not described yet](images/ed4b007dc2f9.webp)

![Image on page 150, not described yet](images/c6311dbd498c.webp)

![Image on page 150, not described yet](images/71d9779e0820.webp)

![Image on page 150, not described yet](images/1d6981b5cf57.webp)

![Image on page 150, not described yet](images/e4d16381b4f8.webp)

![Image on page 150, not described yet](images/3fbbb87c83a1.webp)

![Image on page 150, not described yet](images/1e95a7954a0e.webp)

![Image on page 150, not described yet](images/d56b44cc800d.webp)

Several cases according to the instruction executed at step t+ 1:

![Formula, read automatically: Z(n) T(m, n) max ri≤max ri′ ≤max xi i i 1≤i≤n](images/33b727f84e34.webp)

![Formula, read automatically: J(m, n, t)](images/dd5f1b5ccf4f.webp)

![Formula, read automatically: P(n)](images/77e062f82b61.webp)

\* The successor S: N→N S(x) = x+ 1 is not URMP- computable.

![Image on page 151, not described yet](images/bf450c582c50.webp)

![Image on page 151, not described yet](images/642f9681014d.webp)

![Image on page 151, not described yet](images/c6e9b4c2206a.webp)

![Image on page 151, not described yet](images/515de56abdef.webp)

![Image on page 151, not described yet](images/12685a91dcd6.webp)

![Image on page 151, not described yet](images/8ff2675a21d0.webp)

![Image on page 151, not described yet](images/cc7d78fcfcc9.webp)

![Image on page 151, not described yet](images/2944b6bbfaf2.webp)

![Image on page 151, not described yet](images/ce1a649d4577.webp)

Note: Termination is decidable for the URMP model (exercise)

![Image on page 151, not described yet](images/56f8329336e4.webp)

![Image on page 151, not described yet](images/eb1d0649cca2.webp)

My take on the solution (to take with a grain of salt)

To prove the termination is decidable for the URMp model, we define a function assuming the model is computable, and we define Wx as the input set composed of the instructions we saw before:

![Formula, read automatically: f(x) = {f(x) + 1, x∈Wx = {ΨU(x) + 1, if x∈Wx 0, x∉Wx 0, if x∉Wx](images/41c9a42a330a.webp)

We can see the problem as:

![Formula, read automatically: g(x, y) = {1, if ΨU(x+ 1) 0, otℎerwise](images/2f710c25bae7.webp)

By the smn-theorem, there is f: N→N total and computable s.t.

![Formula, read automatically: φf(x)(y) = g(x, y) = 1(ΨU(x+ 1))](images/dea06a0dbb5c.webp)

We then constructed a total computable function deciding h, which will give as domain the values of the URMP model and as range its outputs, effectively halting or not. Hence, Wx is decidable and so its model.

Exercise: Show that there is a total computable function k: ℕ→ℕ s. t.

EK(x) = Wx (in words: set of outputs of the function = values of its domain)

![Formula, read automatically: Px→PK(x) witℎ set of outputs](images/8d8ff8e5e610.webp)

![Formula, read automatically: = set of inputs wℎere Px terminates](images/c7f20611b0b5.webp)

![Image on page 152, not described yet](images/a01166981e93.webp)

![Image on page 152, not described yet](images/990bb8802831.webp)

![Image on page 152, not described yet](images/4b4d32ad46e1.webp)

Define f: N2 →N as follows:

![Formula, read automatically: f(x), y= {y, if φx(y) ↓ ↑, otℎerwise](images/3245991f0a98.webp)

![Formula, read automatically: 1(x) = 1 ∀x](images/1f87cc610434.webp)

![Formula, read automatically: = 1φx(y) ∗y](images/0aa6d56ae910.webp)

![Image on page 152, not described yet](images/5aeeb1842210.webp)

![Image on page 152, not described yet](images/0805c8d64de2.webp)

![Formula, read automatically: 1 if φx(y) ↓](images/dc473c38ed88.webp)

![Image on page 152, not described yet](images/4fe5bd6bc010.webp)

![Formula, read automatically: ↑otℎerwise](images/3d64440c51b5.webp)

![Image on page 152, not described yet](images/ec21f78f5ea6.webp)

![Formula, read automatically: = 1(ΨU(x, y)) ∗y](images/96012c71f10b.webp)

![Image on page 152, not described yet](images/94c53a254487.webp)

Hence, by smn-theorem, there is k: ℕ→ℕ total and computable s.t.

![Formula, read automatically: φK(x)(y) = f(x, y) = {y, ifφx(y) ↓ ↑, otℎerwise](images/e67ec119932d.webp)

(in words: partial recursion allows us to cover all cases for true/false thanks to characteristic function, then the smn-theorem allows us to get the function in two parameters as above, effectively terminating).

\* k is the desired function Wx= EK(x)

![Formula, read automatically: (Wx⊆EK(x)) Let y∈Wx⇒φx(y) ↓ ⇒ φK(x)(y) = f(x, y) = y](images/ed6c57992a78.webp)

![Formula, read automatically: hence y∈EK(x)](images/b56cc4329c33.webp)

![Formula, read automatically: (EK(x) ⊆Wx) Let y∈EK(x) i.e. there is z∈N s. t. φK(x)(z) = y](images/a04bfad89a28.webp)

![Image on page 152, not described yet](images/045b17ca15e8.webp)

![Formula, read automatically: ⇒z= y and φx(y) ↓ ⇒y∈Wx](images/5cb0f12978d3.webp)

(in words: all cases, thanks to partial recursion over φx allow us to get to y as output, this thanks to smntheorem)

Exercise: There is a total computable function k: ℕ→ℕ s. t.

![Formula, read automatically: WK(x) = P (P is tℎe set ofeven numbers)](images/ea77a2c95cc3.webp)

![Formula, read automatically: EK(x) = {y∈N \| y≥x}](images/1cea16aae7e3.webp)

Define f: ℕ2 →ℕ as:

![Image on page 152, not described yet](images/afcbc335644f.webp)

![Formula, read automatically: f(x, y) = {x+ y 2 , y is even ↑, otℎerwise](images/855a83a07d61.webp)

![Formula, read automatically: = x+ qt(z, y) + μw. rm(z, y)](images/09b8c3aecae4.webp)

![Image on page 153, not described yet](images/845b8864cb57.webp)

computable.

Hence, by the smn-theorem, there is k: ℕ→ℕ total computable s.t.

![Formula, read automatically: φK(x)(y) = f(x, y) = {x+ y 2 , if y even ↑, otℎerwise](images/4455014e3d54.webp)

k is the desired function:

![Formula, read automatically: →WK(x) = P (ok)](images/b848cfd26725.webp)

![Formula, read automatically: →EK(x) = {y \| y≥x}](images/dad6fa7ff7b8.webp)

![Formula, read automatically: EK(x) = {φK(x)(y) \| y∈Wx}](images/7e36f11d3f17.webp)

![Formula, read automatically: = {φK(x)(y) \| y∈P}](images/62d09639cf31.webp)

![Formula, read automatically: = {φK(x)(2z) \| z∈N}](images/dbb346fcb7f9.webp)

![Formula, read automatically: = {x+ 2z 2 \| z∈N}](images/71f9ad25083c.webp)

![Image on page 153, not described yet](images/be024aaf7660.webp)

![Image on page 153, not described yet](images/30e9737faf74.webp)

![Formula, read automatically: = {x+ z \| z∈N}](images/2b951b461886.webp)

![Formula, read automatically: = {y \| y≥x}](images/9faf63ecc8ad.webp)

Exercise

Are there f, g with f computable, g not computable s. t. f∘g computable?

The usual mistake here is constructing a function with some non-computable parts and assuming this will be not computable. The function is not computable because it’s wildly irregular, as shown here:

![Image on page 153, not described yet](images/f279a89b46a2.webp)

![Image on page 153, not described yet](images/f7391181580a.webp)

![Formula, read automatically: f(g(x)) = 0 ∀x computable (constant function, so it is computable at least once)](images/f80017120337.webp)

![Formula, read automatically: = f(x)](images/ad0496e5a4e6.webp)

Then for the second part of the exercise:

- Are there f, g with f *not* computable, g not computable s. t. f∘g computable?

![Formula, read automatically: - g(x) = {1, φx(x) ↓ 0, otℎerwise not computable](images/8ff60f2d8a75.webp)

![Formula, read automatically: - f(x) = {φx(x) + 1, if x\> 1 and φx(x) ↓ 0, if x≤1 0, if x\> 1 and φx(x) ↑](images/9e91b1a3a75e.webp)

not computable. This is intuitive, but to be more formal:

![Formula, read automatically: f≠φx ∀x\> 1](images/8243d2e9599c.webp)

![Formula, read automatically: (∀y ∃x\> 1 s. t. φx= φy→f≠φx= φy](images/11f20977d0d5.webp)

→f different from all computable functions) but

![Formula, read automatically: f(g(x)) = 0, ∀x computable!](images/7d6cb7b98ebb.webp)

Exercise: Show that every computable function f can be obtained as the composition of two noncomputable functions g, ℎ.

My take on the solution (to take with a grain of salt)

Let’s assume ℎ(x) = f(g(x)) as computable, having the underlying function g: N→N as follows:

![Formula, read automatically: g(x) = {φx(x) + 1, if x∈Wx ↑, otℎerwise](images/057e9ee6efc4.webp)

The function is not computable, given φx(x) + 1 ≠φx, so the composition will be

![Formula, read automatically: ℎ(x) = {φg(x) + 1, if x∈Wx ↑, otℎerwise](images/faa573daa4c5.webp)

Both will not be computable; define an arbitrary computable function such as:

![Formula, read automatically: f(x) = {2x+ 1, x\> 0 0, otℎerwise](images/ba5fb95e953c.webp)

Since g ignores its inputs, (ℎ ∘ g) just effectively applies f to some constant y.

So by choosing a simple computable f, we get a computable function from the composition of noncomputable g and ℎ.

Exercise: Prove that pow2: N→N, pow2(x) = 2x is PR by using only the definition of PR.

(least class of functions including basic functions (zero, successor, projections) and closed under composition and primitive recursion)

One way can be observing the sum is primitive recursive and using:

![Image on page 154, not described yet](images/9a9dc8b95e7c.webp)

![Formula, read automatically: {x+ (y+ 1) = (x+ y) + 1 x+ 0 = x](images/9d7e1487175e.webp)

![Image on page 154, not described yet](images/6e0110fc7ed0.webp)

![Formula, read automatically: {x∗(y+ 1) = (x∗y) + x x∗0 = 0](images/082957cbbbb4.webp)

![Formula, read automatically: {x0 = 1 = succ(0) xy+1 = (xy) ∗x](images/c977cb3c3721.webp)

![Image on page 154, not described yet](images/151c56ab42c7.webp)

![Formula, read automatically: pow2(x) = 2y= succ(succ(0))y succ: N→N succ(x) = x+ 1](images/a7f89ba1d127.webp)

*Alternatively*, one can use primitive recursion directly:

![Formula, read automatically: {pow2(y+ 1) = 2y+1 = 2y+ 2y= pow2(y) + pow2(y) pow2(0) = 20 = 1 = succ(0)](images/8c9c980c39fd.webp)

and observe that + (the sum) is in PR.

*Alternatively*, you don’t need the full sum:

![Formula, read automatically: {pow2(y+ 1) = 2y+1 = twice(2y) pow2(0) = 20 = 1 = succ(0)](images/c76fd76aed49.webp)

![Formula, read automatically: twice: N1 →N1](images/580d9b7642a9.webp)

![Formula, read automatically: {twice(y+ 1) = twice(y) + 2 = succ(succ(twice(y)) twice(0) = 0](images/8655aca9a7bc.webp)

Exercise

![Formula, read automatically: XP∈Pℛ](images/33dc58df2a97.webp)

![Formula, read automatically: XP(x) = {1, if x is even 0, otℎerwise](images/001a53e8eff3.webp)

![Formula, read automatically: XP(x) = sg(rm(2, x))](images/7002a5359bc7.webp)

![Image on page 155, not described yet](images/99ddda659a4b.webp)

directly

![Formula, read automatically: {XP(y+ 1) = sg(XP(y)) XP(0) = 1](images/973c9046bac5.webp)

![Formula, read automatically: {sg(y+ 1) = 0 sg(0) = 1](images/047b978e278a.webp)

### 14 RECURSIVE SETS

Until now, we defined classes of computable/decidable properties and techniques for proving computability, specifically characterizing:

- recursive properties (easy – decidable)
- recursively enumerable properties (less easy – semidecidable \[can only answer in positive case\]) - non-recursive properties (hard – undecidable \[not always you can give an answer\])

![Image on page 156, not described yet](images/08123826e824.webp)

![Image on page 156, not described yet](images/d230a2a082f1.webp)

![Image on page 156, not described yet](images/d2b28eaad3b2.webp)

We are trying to characterise mathematically classes of undecidable predicates/non-computable functions, giving a structure to the class of non-computable functions and sort out general classes of problems which do not admit an algorithmic solution. Every interesting property of program behavior is not computable (correctness, absence of bugs, termination).

Specifically, we are focusing on the *sets of numbers* x⊆ℕ and on the corresponding membership problem

![Image on page 156, not described yet](images/f413c467ec10.webp)

![Formula, read automatically: "x∈X? "](images/17749662e78f.webp)

In most cases X will be seen as a set of program codes and thus it can be seen as a program property, e.g.:

- X= {x \| φx= fact} (factorial function)
- X= {x \| Px ℎas linear complexity} (the program underneath has linear complexity) - X= {x \| Px does not modify Rj} (the program does not modify the registers)

![Formula, read automatically: - X= {x \| Px executes eacℎ of its instructions for at least one input}](images/b05434eb46d8.webp)

We will discuss and distinguish between:

- *decidable properties/recursive sets*, in which it is possible to answer “yes” or “no” when the property holds or not;
- These are those problems for which there exists a corresponding Turing machine that halts on every input with an answer – yes (accepting) or no (rejecting).
- *semidecidable properties/recursively enumerable sets*, in which it is possible to answer “yes” when the property holds or ↑ when the property does not hold.
- These are those problems for which a Turing machine halts on the input accepted by it but can either loop forever or halt on the input which is rejected by the Turing Machine.

Graphically, you can see the correspondence between sets like:

![Image on page 157, not described yet](images/e6ef54fb6bf4.webp)

#### 14.1 DEFINITION

Definition (recursive sets)

A set A∈N s defined as recursive if the characteristic function:

![Formula, read automatically: χA: N→N](images/91e0e6892874.webp)

![Formula, read automatically: χA(x) = {1, x∈A 0, x∉A is computable](images/4832d0080678.webp)

(⇔ in other words if predicate "x∈A" i decidable) - so, a set A is recursive if and only if there is a verifier program, returning “true” on A and “false” on its complement A (partial verifier/semi-verifier) If χA∈Pℛ we will say A is *primitively* recursive and the notion can be extended to subsets of Nk.

Examples

The following sets are recursive:

- N recursive, since χN= 1 ∀x computable
- ∅ recursive, since χ∅(x) = 0 ∀x computable
- P (prime numbers set) recursive, given χP(x) = sg(rm(2, x)) = {1, if x is prime

![Formula, read automatically: 0, otℎerwise](images/6c0ef881a0a2.webp)

- ⋮ \* *Observation*: All finite sets A⊆ℕ are recursive.

Proof

![Formula, read automatically: Let A= {x0, x1, … xk}, with A⊂ℕ and \|A\| \< ∞](images/8a4a573f5e9a.webp)

![Formula, read automatically: XA(x) = sg(∏\|x−xi\|) computable n i=0](images/070195ba3dc1.webp)

The following set is not recursive:

![Formula, read automatically: K= {x∈ℕ \| φx(x) ↓} = {x∈ℕ \| x∈Wx}](images/5c2c7c98c119.webp)

(from now on, K means the halting set, where programs will terminate). Hence:

![Formula, read automatically: χK(x) = {1, if φx(x) ↓ 0, otℎerwise not computable](images/8330a67c5a67.webp)

Also: {x \| φx total} is not recursive.

*Observation*: Let A, B⊆ℕ recursive sets. Then:

![Formula, read automatically: 1) A= ℕ∖A](images/28d127d50a52.webp)

![Formula, read automatically: 2) A∩B](images/9ebf01dfc015.webp)

![Formula, read automatically: 3) A∪B](images/772801379c1f.webp)

are recursive.

![Image on page 158, not described yet](images/0c7b864b46c2.webp)

Proof

![Formula, read automatically: XA(x) = {1, if x∈A 0, otℎerwise= sg(XA(x)) computable](images/425cafc2f8ef.webp)

1)

![Image on page 158, not described yet](images/4feee02300b4.webp)

(2) – (3) \[see decidable predicates – you can describe a bounded product/sum of both predicates and will be computable\]

#### 14.2 REDUCTION AND RELATED PROBLEMS

Now we will define reduction, a simple but powerful tool when studying the decidability status of problems, formalizing the idea of having a problem A which you argue is “simpler” than another problem, calling it B. Intuitively:

![Formula, read automatically: A reduces to B](images/9602fc03d556.webp)

(every instance of A can be transformed easily into an instance of B)

Definition (reduction)

Given A, B⊆ℕ, we say the problem x∈A reduces to "x∈B" (or simply that A reduces to B) if there is a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ

![Formula, read automatically: x∈A iff f(x) ∈B](images/76fc58d54855.webp)

In this case, we say f is the *reduction function*. Graphically:

![Image on page 158, not described yet](images/62724cf5a6b1.webp)

![Image on page 158, not described yet](images/58361610ed83.webp)

![Image on page 158, not described yet](images/b9b0adc3cb4e.webp)

![Image on page 158, not described yet](images/09f85e66986a.webp)

![Image on page 158, not described yet](images/a4e66f739fff.webp)

![Image on page 158, not described yet](images/303ceb0adc95.webp)

![Image on page 158, not described yet](images/38942c881bc2.webp)

![Image on page 158, not described yet](images/ca93cf416065.webp)

In this case A≤mB (the symbol is read like “which reduces to”, with “m” standing for “mapping”: more here on notation and meaning. Translate it as “many-one-reducible” or “m-reducible” \[also look here\]) Observation

![Formula, read automatically: Let A, B⊆ℕ, A≤mB](images/40145524bf34.webp)

1) if B is recursive then A is recursive

2) if A not recursive then B is not recursive

Proof

1) Let B recursive

![Formula, read automatically: χB(x) = { 1, if x∈B 0, otℎerwise computable](images/3863771e7526.webp)

since A≤mB, there is a total computable function f: ℕ→ℕ s. t. ∀x⇒ x∈A iff f(x) ∈B. Then:

![Formula, read automatically: χA(x) = {1, x∈A 0, otℎerwise= χB(f(x)) computable by composition](images/10af2cbcdb80.webp)

→ A is recursive (in other words; we simply observe that χA= χB∘f).

2) this part is equivalent to (1), given the composition works in both ways.

![Image on page 159, not described yet](images/a877dcdd13d0.webp)

![Image on page 159, not described yet](images/794d7bf26827.webp)

![Image on page 159, not described yet](images/a78e217624c3.webp)

![Image on page 159, not described yet](images/6598a1c98d84.webp)

Example

![Formula, read automatically: k= {x \| x∈Wx} = {x \| φx(x) ↓} not recursive](images/da1620a91928.webp)

![Formula, read automatically: T= {x \| Wx= N} = {x \| φx total}](images/b70609da2184.webp)

![Formula, read automatically: k≤mT ?](images/ec2d2c542409.webp)

Proof

Assume that we have:

![Image on page 159, not described yet](images/e962e745e021.webp)

Given Px we construct Pf(x) s. t.

Px(x) ↓ iff Pf(x) is defined everywhere then we could construct:

![Image on page 160, not described yet](images/56b582a4abc5.webp)

![Image on page 160, not described yet](images/f60eff645747.webp)

The idea for defining f:

![Image on page 160, not described yet](images/5ca544e31c7f.webp)

![Image on page 160, not described yet](images/7952ed84d36b.webp)

![Image on page 160, not described yet](images/b9bdc1c09c42.webp)

![Image on page 160, not described yet](images/f27c203e4623.webp)

Given we argue:

![Image on page 160, not described yet](images/0555ce589bd5.webp)

![Formula, read automatically: x∈Wx⇔ φf(x) is total](images/86916976882a.webp)

We define:

![Formula, read automatically: g(x, y) = {1, x∈Wx ↑, otℎerwise](images/34cdd66631a8.webp)

Formally:

![Formula, read automatically: 1(x) = 1 ∀x](images/e1c02abe630f.webp)

![Formula, read automatically: g(x, y) = 1(φx(x))](images/c0a728187a86.webp)

![Formula, read automatically: = 1(ΨU(x, x))](images/7c315a365113.webp)

By the smn-theorem, there is f: N→N total and computable s.t.

![Formula, read automatically: φf(x)(y) = g(x, y) = 1(φx(x)) ∀x, y](images/2610e07d78ba.webp)

We claim that f: N→N is the reduction function for K≤mT i.e. ∀x, x∈K iff f(x) ∈T

![Formula, read automatically: - if x∈K→ f(x) ∈T](images/84330bb6ebd8.webp)

![Formula, read automatically: if x∈K→ φx(x) ↓ ⇒ φf(x)(y) = 1 ∀ y ⇒](images/8992c1626621.webp)

![Formula, read automatically: ⇒ φf(x) total i. e. f(x) ∈T](images/35bb87b19124.webp)

![Formula, read automatically: - if x∉K→f(x) ∉T](images/ce1c3bf6e6d9.webp)

![Formula, read automatically: if x∉K→ φx(x) ↑ ⇒ φf(x)(y) ↑ ∀ y ⇒](images/6f57d6be64c3.webp)

![Formula, read automatically: ⇒ φf(x) not total i. e. f(x) ∉T](images/2387e89616b3.webp)

Therefore, f is the reduction function for K≤mT hence, since K not recursive then T is not recursive.

Example (input problem)

Let n∈N fixed. Consider An= {x \| φx(n) ↓} which is not recursive.

Proof

We will prove K≤mAn

We define a function f s. t. x∈K⇔f(x) ∈An i. e. x∈Wx⇔φf(x)(n) ↓. Ideally:

![Image on page 161, not described yet](images/645ce7ed6bbc.webp)

![Image on page 161, not described yet](images/8030677acf9e.webp)

![Image on page 161, not described yet](images/7b697287567d.webp)

![Formula, read automatically: defined on n iff Px(x) ↓](images/a6796052a6f9.webp)

![Formula, read automatically: - Px(x) ↓ ⇒ Pf(x) ↓∀y in particular Pf(x)(n) ↓ - Px(x) ↑ ⇒ Pf(x)(y) ↑∀y in particular Pf(x)(n) ↑](images/3ff18e874c79.webp)

Define g: N2 →N:

![Formula, read automatically: g(x, y) = 1(φx(x)) = 1(ΨU(x, x)) computable](images/074a841ecfef.webp)

By the smn-theorem there is f: N→N total computable s.t.

![Formula, read automatically: φf(x)(y) = g(x, y) = 1(φx(x))](images/28d946355a21.webp)

The function f is the reduction function for K≤mAn

![Formula, read automatically: \* x∈K→ f(x) ∈An](images/781edbeec991.webp)

if x∈K then φx(x) ↓. Therefore, φf(x)(y) = 1(φx(x)) = 1 ∀y. In particular φf(x)(n) ↓, thus f(x) ∈An.

![Formula, read automatically: \* x∉K→f(x) ∉An](images/b9c2cd14800a.webp)

If x∉K then φx(x) ↑. Therefore, φf(x)(y) = 1(φx(x)) ↑∀y. In particular φf(x)(n) ↑, thus f(x) ∉An

![Image on page 161, not described yet](images/9f50e591a1bc.webp)

K≤mAn since K not recursive, An is not recursive

Exercise An≤mK (home)

My take on the solution (to take with a grain of salt)

Let n∈N fixed. Consider An= {x \| φx(n) ↓} which is not recursive.

We will prove Am≤mK

We define a function f s. t. x∈Am⇔f(x) ∈Wx⇒f(x) ∈K. We define f as a function running over a

![Formula, read automatically: program Px s. t. Px(y) = 1 if y= m, ↑otℎerwise.](images/e0f936438128.webp)

Define g: N2 →N:

![Formula, read automatically: g(x, y) = 1(φx(x)) = 1(ΨU(x, x)) computable](images/074a841ecfef.webp)

By the smn-theorem there is f: N→N total computable s.t.

![Formula, read automatically: φf(x)(y) = g(x, y) = 1(φx(x))](images/c2a57c057629.webp)

The function f is the reduction function for An≤mK

![Formula, read automatically: - x∈An→ f(x) ∈K](images/fa89ef2cac10.webp)

if x∈K then φx(m) ↓. Therefore, φf(x)(y) = 1(φx(m)) = x ∀x. In particular φf(x)(m) ↓, thus f(x) ∈ K.

![Formula, read automatically: - x∉An→f(x) ∉K](images/0141d2df7700.webp)

If x∉K then φx(x) ↑. Therefore, φf(x)(y) = 1(φx(m)) ↑∀x. In particular φf(x)(m) ↑, thus f(x) ∉K

![Formula, read automatically: Example: ONE= {x \| φx= 1}](images/855326df9fe2.webp)

![Image on page 162, not described yet](images/d58d3a425f49.webp)

![Image on page 162, not described yet](images/5c47d5422928.webp)

![Formula, read automatically: K≤m ONE](images/f1ede4754459.webp)

same reduction function as before

Example (output problem)

Let n∈N. Consider Bn= {x \| n∈Ex} not recursive

![Image on page 162, not described yet](images/93c105fc11d3.webp)

![Image on page 162, not described yet](images/e889d517c355.webp)

Show

![Formula, read automatically: k≤mBn](images/7f03ff702b80.webp)

![Image on page 162, not described yet](images/a593e57a1a0b.webp)

![Image on page 162, not described yet](images/978775d2ecf2.webp)

![Image on page 162, not described yet](images/dd4a31126db1.webp)

![Image on page 162, not described yet](images/68d8b9153827.webp)

Define:

![Formula, read automatically: g(x, y) = n∗ 1(φx(x) = n∗1(Ψ(x, x)) computable](images/d68c7b77b018.webp)

By the smn-theorem there is f: N→N total computable s.t. φf(x)(y) = g(x, y) = n∗1(φx(x)) ∀x, y f is the reduction function for k≤mBn

![Formula, read automatically: - if x∈K then φx(x) ↓.](images/fdea9eaa1c5d.webp)

So:

![Formula, read automatically: φf(x)(y) = n∗1(φx(x)) = n ∀y](images/5537e4ba5a38.webp)

Thus:

![Formula, read automatically: n∈Ef(x) = {n}](images/4d37ec391a0f.webp)

![Formula, read automatically: hence f(x) ∈Bn](images/2d52a746bf2a.webp)

- if x∉K then φx(x) ↑. Thus

![Formula, read automatically: φf(x)(y) = n∗1(φx(x)) ↑ ∀y](images/2f3d0c26c26e.webp)

Thus:

![Formula, read automatically: n∉Ef(x) = ∅](images/3243e61e03c6.webp)

![Formula, read automatically: hence f(x) ∉Bn](images/b28a503916f0.webp)

We conclude k≤mBn, hence Bn not recursive.

Exercise

1) There exists f: ℕ→ℕ total computable s.t.

![Formula, read automatically: \|Wf(x)\| = 2x](images/3f5f119423a2.webp)

![Formula, read automatically: \|Ef(x)\| = x](images/6bc9fc2c8d0f.webp)

∀x

Solution

![Image on page 163, not described yet](images/7c5a4632f4a6.webp)

2) Functions computed by programs which can only jump forward

![Formula, read automatically: Ii: J(m, n, t) t\> i](images/fef11fb9b7c9.webp)

are all total (what if we allow only for backward steps?)

My take on the solution (to take with a grain of salt)

We will prove this inductively on a program P by induction on the instruction itℎ over the index t.

- Base case: The first instruction has the instruction t\> i\> 0 (at least 1)
- Inductive case: At step t+ 1tℎ step, the previous instruction has an index \> t, so at step t+ 1, the jump address must be \> t, therefore the instruction will have index \> t+ 1.

After t steps, the index would definitely be greater than the program length, at \> l(P), so the program must halt at the (t+ 1)tℎ step of computation, effectively halting the program.

### 15 SATURATED SETS AND RICE’S THEOREM

Rice’s theorem helps showing program properties are not decidable or not recursive, basically.

More in detail, it roughly states that no property of the behaviour of programs which is related to the input/output (besides the obvious ones) is decidable or, in other words, that no non-trivial property of computable functions is decidable. We can see it like this:

![Image on page 164, not described yet](images/c49b05d95a7a.webp)

Every property of programs which concerns the I/O behaviour of programs is undecidable

We consider properties we already know they are not decidable:

![Image on page 164, not described yet](images/081019fc327f.webp)

“ P is terminating on every input “ “ P has some fixed x∈ℕ as an output “ undecidable “ P computes a function f “ ⋮

![Image on page 164, not described yet](images/d613091c694a.webp)

“ the length of program P is ≤10 “ decidable ⋮

What is a *behavioral property* of a program?

![Formula, read automatically: A⊆ℕ](images/a792997af5b8.webp)

↑ set of programs (program property)

Let’s give then:

```
T= {n | Pn is terminating on every input}
```

![Formula, read automatically: = {n \| φn is total}](images/71d83de86500.webp)

![Formula, read automatically: = {n \| φn∈T}](images/6d3a3ceb954b.webp)

ONE= {n \| Pn is a sound implementation of 1}

![Formula, read automatically: = {n \| φn is 1}](images/6efc1a31ed60.webp)

![Formula, read automatically: = {n \| φn∈{1}}](images/becb17f3d6b6.webp)

A⊆ℕ (program property) is a behavioral property if, for all programs n∈ℕ the facts that n∈A or n ∉ A only depends on φn (the computed function in I/O, nothing else; so, we might say a behavioral property would be a set of programs that share a common behavioral trait during their execution and their behavior reflects how a program behaves during runtime).

#### 15.1 SATURATED SETS

Definition

A subset A⊆ℕ is saturated (or extensional) if ∀ m, n∈ℕ

![Formula, read automatically: if m∈A and φm= φn tℎen n∈A](images/310bdc807967.webp)

(in words:

- given two programs, if the first program is in the set of programs satisfying the property and two programs are computing the same thing, then also the second program satisfies the property - this means that if one program with a certain property is in the set, all programs computing the same function must also be in the set)

The property does not depend on the program but on the function it computes. A saturated set contains all the indices (which are infinite) of programs that compute functions with a particular common characteristic.

A saturated if A= {n \| φn satisfies a property of functions} = {n \| φn∈A} where A⊆F

Examples property of functions set of all functions

```
     -  T= {n | Pn is terminating on every input}
= {n | φn is total}
```

![Formula, read automatically: = {n \|φn∈Τ}](images/de0548fef0d2.webp)

Where Τ = {f∈F \| f total}

- ONE= {n \| Pn is a sound implementation of 1} (which simply means “computes 1”)

![Formula, read automatically: = {n \| φn= 1}](images/90c25f675b4b.webp)

![Formula, read automatically: = {n \| φn∈{1}}](images/bd5b54be7ac8.webp)

![Formula, read automatically: - LEN10 = {n \| Pn has length ≤10}](images/f7f273ebbc5f.webp)

![Formula, read automatically: m∈LEN10](images/7d7d63a154e4.webp)

![Formula, read automatically: and φm= φn](images/d74d0f5d8058.webp)

![Formula, read automatically: φm= φn= 0](images/0389ce492f75.webp)

![Formula, read automatically: m∉LEN10](images/0655620f7513.webp)

constant zero

![Formula, read automatically: e. g.](images/5c77dc6b7c11.webp)

m= γ(Z(1)) ∈LEN10 (program with 10 lines; the next one has more lines, but they do the same thing)

![Image on page 165, not described yet](images/59f3847fb800.webp)

![Formula, read automatically: Z(1) Z(1) ⋮ Z(1)](images/ae5b042984f6.webp)

![Formula, read automatically: m= γ( ) ≥11 ∉LEN10](images/6582fd7c6c72.webp)

- K= {n \| φn(n) ↓} (this is the halting problem, checking if it terminates over the program code)

![Formula, read automatically: = {n \| φn∈ K}](images/12988b163c03.webp)

K= {f \| f(? ) ↓} ? ? ? (here we would like to have a function able to compute the halting problem in the same set, but this does not happen)

It seems that K is not saturated (we can’t conclude the proof, because we are not able to define something which “behaves as the halting problem” itself and then given K does not depend on the underlying function, we would like to have “something able to prove it universally”).

Formally, I should find m, n∈N s.t.

![Formula, read automatically: m∈K φm(m) ↓](images/171ce51c6456.webp)

![Formula, read automatically: and φm= φn](images/f45932ec8b2c.webp)

![Formula, read automatically: m∉K φn(n) ↑](images/9b38f3d36091.webp)

(they have different values, but they are computing the same function).

![Image on page 166, not described yet](images/419ae509d934.webp)

![Image on page 166, not described yet](images/4286ab53ea2f.webp)

we can conclude:

![Formula, read automatically: 1) m∈K φm(m) ↓](images/a8f1ce1ee44a.webp)

2) for a computable function there are infinitely many programs hence there is n≠m s. t. φm= φn

![Formula, read automatically: 3) n∉K](images/1512ccc079fb.webp)

![Formula, read automatically: φn(n) = φm(n) ↑](images/396540b3c459.webp)

![Formula, read automatically: φn= φm n≠m](images/6f40a890e1b9.webp)

![Image on page 166, not described yet](images/dab825a0cf34.webp)

![Formula, read automatically: K is not saturated! (ℎence, tℎey don′t compute tℎe same tℎing)](images/968d9e02902e.webp)

What about (∗) ?

![Formula, read automatically: def P(x):](images/3fb7628cc420.webp)

![Image on page 166, not described yet](images/fc1be20715f4.webp)

![Formula, read automatically: if x= "def P(x):](images/3ad5fffbf308.webp)

![Formula, read automatically: if x∈P tℎen 1](images/9ed36044306c.webp)

![Formula, read automatically: … "](images/c36960186b17.webp)

![Formula, read automatically: if x∉P tℎen↑](images/3c710d75015a.webp)

We check if x corresponds to the program we are defining.

#### 15.2 RICE’S THEOREM

Definition (Rice’s theorem)

Let A be a set and A≠∅, A≠ℕ, A⊆ℕ. If A is saturated, then A is not recursive.

In simpler terms:

- the saturation property implies that A contains all the indices of programs that compute functions with a common characteristic
- this property holds extensionally, meaning it solely depends on the elements within the set without consideration for their internal representations.
- the significance of this in proving non-recursiveness lies in the inherent uncertainty: we cannot definitively determine whether a program possesses a specific property precisely

Proof

We start from the halting problem, making it reducible to A. So:

K≤mA (since K is not recursive →A is not recursive)

To remember, this happens with reduction “behind the scenes”:

![Image on page 167, not described yet](images/e0d2dd3cdd2b.webp)

Let e0 be an in index s. t. φe0(x) ↑∀x (program for the function always undefined – consider, as note, we assume φe0 ≠0, which could be not true). We distinguish two cases depending on e ∈A or e∉A.

1) Assume e0 ∉A

Let e1 ∈A (it exists since A≠∅) and define:

![Formula, read automatically: g(x, y) = { φe1(y), if x∈K φe0(y), if x∈K (or x∉K)](images/83c842e5cbc8.webp)

![Formula, read automatically: = { φe1(y), if x∈K \[φx(x) ↓\] ↑, if x∈K \[φx(x) ↑\]](images/ecf7246cb577.webp)

![Formula, read automatically: = φe1(y) ∗1 (φx(x))](images/d99d494a554b.webp)

![Image on page 167, not described yet](images/d182cfaf74d9.webp)

![Formula, read automatically: = φe1(y) ∗1(ΨU(x, x))](images/95b6e28c9183.webp)

computable!

By the smn-theorem, there is s: N→N total and computable s.t. ∀x, y:

![Formula, read automatically: φs(x)(y) = g(x, y) = { φe1(y), if x∈K φe0(y), if x∈K](images/eb768c2d7fa2.webp)

s is the reduction function for K≤mA

![Formula, read automatically: - x∈K⇒s(x) ∈A](images/c84bc2726c92.webp)

![Formula, read automatically: if x∈K tℎen φs(x)(y) = g(x, y) = φe1(y) ∀y](images/cd911fbf6e68.webp)

i. e. φs(x) = φe1 since e1 ∈A and A saturated → s(x) ∈A

![Formula, read automatically: - x∉K⇒s(x) ∉A](images/a052e24d18cc.webp)

![Formula, read automatically: if x∉K tℎen φs(x)(y) = g(x, y) = φe0(y) ∀y](images/f3410f46120d.webp)

i. e. φs(x) = φe0 since e0 ∉A and A saturated → s(x) ∉A

Hence, as expected by our construction, s is the reduction function and since K is not recursive, we deduce A is not recursive either.

2) if instead e0 ∈A, we have e0 ∉A

A⊆ℕ is saturated (since A is)

A≠∅ (since A≠ℕ)

![Formula, read automatically: A≠N (since A≠∅)](images/c703fa31b9f9.webp)

→ by (1) applied to A we deduce A not recursive →A not recursive either

#### 15.3 EXAMPLES

Example (Output problem)

We proved that Bn= {x \| n∈Ex} and we observed it was not recursive by showing K≤mBn. We can conclude the same using:

- Bn is saturated (hence, given codomain=image, they compute the same values)

![Formula, read automatically: Bn= {x \| φx∈Bn}](images/f05b97bc9535.webp)

![Formula, read automatically: Bn= {f \| n∈cod(f)}](images/289bd547d4dc.webp)

- Bn≠∅ (we get at least one element from natural set, hence it is well-defined and total)

![Formula, read automatically: e.g. let e1 ∈ℕ be s.t. φe1(y) = y ∀y → n∈Ee1 = ℕ](images/26f1a79b5f30.webp)

→e1 ∈Bn≠∅ (so, using the identity, we find all possible numbers as output)

- Bn≠ℕ (there are always different elements we can map)

![Formula, read automatically: e.g. let e2 ∈ℕ s. t. φe2(y) = m (≠n) ∀y](images/1c1c8f69e0a3.webp)

![Formula, read automatically: e2 ∈Bn (since n≠Ee2 = {m})](images/e286a985d876.webp)

⇒ by Rice’s theorem, Bn is not recursive

Example

![Formula, read automatically: I= {x∈ℕ\| Px ℎas infinitely many possible outputs}](images/7c4abd73ab6c.webp)

![Formula, read automatically: = {x∈ℕ \| Ex is infinite}](images/37965314eccd.webp)

Is it saturated? Yes, it is. We are not making assumptions over the underlying program, we’re only interested in the property of functions and its sets. We will argue what we just wrote:

- I saturated

![Formula, read automatically: I= {x \| φx∈I}](images/68c03fb9e4ed.webp)

![Formula, read automatically: with I= {f \| cod(f) infinite}](images/c982e5f69696.webp)

- I≠∅ (it is not empty) if e1 is as previous exercise → Ee1 = N infinite ⇒e1 ∈I

![Formula, read automatically: - I≠ℕ](images/49b0dfcc06c5.webp)

![Formula, read automatically: if e2 is as before →Ee2 = {m} →e2 ∉I](images/5895295355e9.webp)

⇒I not recursive, by Rice’s theorem

Example

A= {x \| x∈Wx∩Ex} (programs halting on their own description)

Is it saturated?

![Formula, read automatically: A= {x \| φx∈A}](images/d39d633fa745.webp)

![Formula, read automatically: A= {f \| ? ∈dom(f) ∩cod(f)}](images/406128c885c8.webp)

we do not know what to put here; essentially, the function is computing its own code, or the syntax, halting on the given input in a predictable way. It doesn’t means it isn’t saturated, only there is no such function “able to do it universally”

Hence, we will not use Rice. We show K≤mA i.e. that there is a total computable function s: N→N s. t.

![Formula, read automatically: x∈K iff s(x) ∈A](images/1a496d664450.webp)

![Formula, read automatically: s(x) ∈Ws(x) … φs(x) ↓](images/4f42b1aa81b6.webp)

![Formula, read automatically: and](images/6ea3ebc81582.webp)

![Formula, read automatically: s(x) ∈Es(x) … φs(x)(y) = s(x) for some y](images/b4119ef87fae.webp)

We define, by the smn-theorem, a function of two arguments as follows (we know nothing about the function discussed before; to be sure, we use a function defined for every natural number and produces code as an output without knowing the code using also universal function; then the opposite case).

![Formula, read automatically: g(x, y) = {y, x∈K ↑, otℎerwise](images/a17625c4d497.webp)

![Formula, read automatically: = y∗1(φx(x))](images/50d92f532477.webp)

![Formula, read automatically: = y∗1(ΨU(x, x) ) computable](images/906c9eb841ba.webp)

By the smn-theorem, there is s: ℕ→ℕ total computable s.t.

![Formula, read automatically: φs(x) = g(x, y) = {y, if x∈K ↑, otℎerwise ∀x, y](images/f11e5543f193.webp)

s is the reduction function

![Formula, read automatically: →x∈K then φs(x)(y) = g(x, y) = y ∀y](images/d763893f5022.webp)

![Formula, read automatically: Hence, Ws(x) = N, Es(x) = N and so s(x) ∈Ws(x) ∩Es(x) = ℕ](images/ecc53d40e35a.webp)

![Formula, read automatically: Thus, s(x) ∈A.](images/9234d4d9b6d3.webp)

![Formula, read automatically: →x∉K then φs(x)(y) = g(x, y) ↑](images/e68ac6580bc9.webp)

![Formula, read automatically: Hence, Ws(x) = ∅, Es(x) = ∅ and so s(x) ∉Ws(x) ∩Es(x) = ∅](images/fdbd0f0ec427.webp)

Thus, K≤mA and since K is not recursive, also A is not recursive.

### 16 RECURSIVELY ENUMERABLE SETS

We started looking at recursive sets, which have properties completely satisfiable, either “yes” or “no”, with a set of numbers associated to code satisfying the property (and understanding if a number is inside the specific set or not). We then move to the larger class, responding “yes” or “does not exist” for all possible elements.

![Image on page 171, not described yet](images/53d8e506bc86.webp)

![Image on page 171, not described yet](images/d1dee558abec.webp)

![Image on page 171, not described yet](images/0cf163916c09.webp)

![Image on page 171, not described yet](images/3d2abb5b1bcc.webp)

![Image on page 171, not described yet](images/6fae91484834.webp)

![Image on page 171, not described yet](images/ba42092ad404.webp)

#### 16.1 DEFINITION

A set A⊆N is recursively enumerable (called from now on “r.e.”) if the semi-characteristic function

![Formula, read automatically: scA: ℕ→ℕ:](images/a5a4d7dd67ed.webp)

![Formula, read automatically: scA(x) = {1, x∈A ↑, otℎerwise is computable](images/8feb2574e46c.webp)

- Enumerable since there is surjective function total and computable f: ℕ→ℕ s.t. cod(f) = A - Recursive since the enumeration can be done via a computable function

A property/predicate Q(x⃗) ⊆ℕk is semi-decidable if

![Formula, read automatically: scQ: ℕk→ℕ](images/ec630fae8b51.webp)

![Formula, read automatically: scQ(x⃗) = {1, if Q(x⃗) ↑, otℎerwise computable](images/db9a0bc56d5c.webp)

Keep in mind that a recursive set is said to be decidable, a r.e. set is said to be semidecidable.

Note

![Formula, read automatically: If Q(x) ⊆ℕ](images/c85ab64a85a7.webp)

Q(x) semidecidable if and only if {x∈N \| Q(x)} r.e.

(we could define also recursive/r.e. sets A⊆ℕk)

Saying that A is r.e. is like saying the predicate Q(x) = "x∈A" is semidecidable and we’re also generalizing to subsets of ℕk and k-ary predicates.

In practice:

- there is an algorithm such that the set of input numbers for which the algorithm halts is exactly A or equivalently:
- there is an algorithm that enumerates the members of A. That means that its output is simply a list of all the members of A: a1, a2, a3 … . If A is infinite, this algorithm will run forever.

A recursively enumerable set is a set where you can write a program that will output each element in the set: E1, E2, E3... it's okay if this program never stops. People usually talk about this in the context of languages. A recursively enumerable language is a language where you could write a program that writes out every valid string in that language. A language is just a set of strings, so "the set of all prime numbers in base 10" is a valid language.

Also, if a set is recursive, it’s also recursively enumerable.

Observation

Let A⊆ℕ be a set.

![Formula, read automatically: A recursive⇔A, A are r. e.](images/383c0dee3624.webp)

Proof (⇒) Let A⊆ℕ be recursive, i.e.

![Formula, read automatically: χA= {1, if x∈A 0, otℎerwise is computable](images/77bce497f6c9.webp)

We want to show A r.e., i.e.

![Formula, read automatically: scA= {1, if x∈A ↑, otℎerwise is computable](images/8d56d74b4f21.webp)

![Image on page 172, not described yet](images/155f7d362696.webp)

![Image on page 172, not described yet](images/adae1326d3b2.webp)

![Image on page 172, not described yet](images/36443df79704.webp)

Intuitively:

![Image on page 172, not described yet](images/8c93590339e3.webp)

You have PχA for “x∈A”

![Image on page 172, not described yet](images/d6aabb2b16ac.webp)

![Image on page 172, not described yet](images/87f9b55a41d3.webp)

![Image on page 172, not described yet](images/ac20cb2846eb.webp)

(we’re defining the semi-characteristic function to show it is r.e.)

Formally:

![Formula, read automatically: scA(x) = 1(μw. \|χA(x) −1\|)](images/69b720a58079.webp)

![Image on page 172, not described yet](images/910d351793d6.webp)

![Image on page 172, not described yet](images/e1fc5a92e7c9.webp)

computable, since it is composition/minimalisation of computable functions

![Image on page 172, not described yet](images/83b9c0ea2e12.webp)

(in words: we use minimalisation to give a finite computation if the argument is in its domain, which will be for the characteristic function minimized and the indicator function, which will express all the possibilities

```
for the expression to be valid or not)
```

Hence, A is r.e.

Concerning A, note that since A recursive, also A recursive. Hence, by the argument above, A is r.e. (just simply do the same and substitute for both characteristic/semi-characteristic function χA and it will work).

(⇐) Let A, A be r.e., i.e. the semi-characteristic functions are computable:

![Image on page 173, not described yet](images/338fd9e9220f.webp)

![Formula, read automatically: scA(x) = {1, if x∈A ↑, otℎerwise](images/8e318b6d3e5a.webp)

![Image on page 173, not described yet](images/aa8e44eab4e4.webp)

![Image on page 173, not described yet](images/d0b2eaeb1dab.webp)

![Formula, read automatically: ↑, otℎerwise](images/a5ddd103c15d.webp)

Here, we combine two machines, in which both are computable, given they are recursive and r.e. This means they will both terminate and since x∈A or x∈A, the process will terminate for sure. Infact, now we consider the results of both computations, then building the characteristic function.

![Formula, read automatically: Let e1, e0 ∈N s.t. scA= φe1 and 1 −. scA= φe0](images/38b7a384461b.webp)

Idea (combining minimalization and encoding in pairs which will terminate):

![Formula, read automatically: “(u(y, t). S(e1, x, y, t) ∨S(e0, x, y, t))↓y”](images/96b57f1b2e25.webp)

Formally (we apply projection and then use negated sign to represent the binary computation over the projection on first component, hence obtaining a computable thing):

![Formula, read automatically: χA(x) = μw. S(e1, x, (w)1, (w)2 ∨S(e0, x, (w)1, (w)2)](images/4f76c735aa60.webp)

![Image on page 173, not described yet](images/dd5b51fbaba3.webp)

![Formula, read automatically: = (μw. sg(max(XS(e1, x, (w)1, (w)2), χS(e0, x, (w)1, (w)2)))) 1](images/f16b29c91c09.webp)

computable. Hence, A is recursive.

![Image on page 173, not described yet](images/f3799eb64a90.webp)

\* K not recursive, it is r.e.

![Formula, read automatically: scK(x) = {1, if x∈K (φx(x) ↓) ↑, otℎerwise](images/36b1598560e4.webp)

![Formula, read automatically: = 1(φx(x))](images/962e134e58ba.webp)

![Formula, read automatically: = 1(ΨU(x, x))](images/1fa5f1f3e5a0.webp)

\* K is not r.e.

Otherwise if K r.e., since K r.e., we would have K recursive

#### 16.2 EXISTENTIAL QUANTIFICATION

![Formula, read automatically: Q(t, x⃗) ⊆ℕk+1 decidable](images/49835c677b5a.webp)

P(x⃗) ≡∃t. Q(t, x⃗) semi-decidable

So, in words: if a decidable predicate is universally quantified existentially, it can become semi-decidable.

An example might help on this:

Consider Q(t, x⃗) be the statement "There exists a natural number t such that the sum of t and the first component of x⃗ is equal to the second component of x⃗."

Mathematically, this could be represented as:

![Formula, read automatically: Q(t, x⃗) ≡(t+ x1 = x2)](images/fb87c32e2237.webp)

In this example, Q asserts that there is a natural number t such that adding t to the first component of x⃗⃗ results in the second component of x⃗⃗. The solutions to Q(t, x⃗) would be tuples (t, x1, x2) where this condition holds true (in our cases, in general, t is the number of steps).

So, we mean, looking at this one, “∃x P(x) is true when P(x) is true for at least one value of x”. Given it is semidecidable, *eventually* some value might be found and there would be an algorithm for that. If you consider this one, you will see quantification it’s basically “minimalisation for predicates”.

#### 16.3 STRUCTURE THEOREM

Structure theorem (Structure of semi-decidable predicates) there is Q(t, x⃗) ⊆ℕk+1 decidable predicate

P(x⃗) semi-decidable ⇔

![Formula, read automatically: s.t. P(x⃗) = ∃t. Q(t, x⃗)](images/224be9622727.webp)

(in words: the predicate P is a generalization of a decidable predicate that is computed over multiple points. In general, existentially quantifying transforms a decidable predicate into a semidecidable one) Proof (⇒) Let P(x⃗) ⊆ℕk be semi-decidable:

![Formula, read automatically: scP(x⃗) = {1, if P(x⃗) ↑, otℎerwise is computable](images/9458eb9d2f3b.webp)

![Formula, read automatically: i.e. there is e∈ℕ s. t. scP= φe (k)](images/8ecb118f78cf.webp)

![Image on page 174, not described yet](images/bf7b9efd1c4d.webp)

Observe:

![Formula, read automatically: P(x⃗) iff scP(x⃗) = 1](images/ade0d47f0d63.webp)

![Formula, read automatically: iff scP(x⃗) ↓](images/814e3c641faf.webp)

![Formula, read automatically: iff Pe(x⃗) ↓](images/33b924e572ea.webp)

![Image on page 174, not described yet](images/28de4e05a040.webp)

![Formula, read automatically: If we let Q(t, x⃗) = H(k)(e, x⃗, t) decidable and P(x⃗) ≡∃t. Q(t, x⃗)](images/63b665fbf0bc.webp)

(⇐) We assume P(x⃗) ≡∃t. Q(t, x⃗) with Q(t, x⃗) decidable

![Formula, read automatically: scP(x⃗) = {1, ifP(x⃗) ⇔∃t. Q(t, x⃗) ⇔∃t. XQ(t, x⃗) = 1 ↑, otℎerwise](images/cbe6b0e243e1.webp)

![Formula, read automatically: = 1(μt. \|XQ(t, x⃗) −1\|)](images/6ac55143ca4e.webp)

![Image on page 174, not described yet](images/3dc8c5983a67.webp)

#### 16.4 PROJECTION THEOREM

Definition (projection theorem) – closure by existential quantification

![Image on page 175, not described yet](images/bdc0293631ad.webp)

Let P(x, y⃗) ⊆ℕk+1 semi-decidable

Then R(y⃗) ≡∃x. P(x, y⃗) is semi-decidable

![Image on page 175, not described yet](images/accd54fa1bea.webp)

![Image on page 175, not described yet](images/5fd5c3e93df1.webp)

In essence, the projection theorem tells us that if we have a property that is semi-decidable for pairs of numbers, then we can define another property about the second part of those pairs, and it will also be semi-decidable. It establishes a connection between the semi-decidability of properties involving pairs and the semi-decidability of properties involving only one part of those pairs.

It also shows ℛℰ class is shown with respect to existential quantification.

Proof

Let P(x, y⃗) ⊆ℕk+1 semi-decidable. Hence, by structure theorem, there is Q(t, x, y⃗) ⊆ℕk+2 decidable s.t.

![Formula, read automatically: P(x, y⃗) ≡∃t. Q(t, x, y⃗)](images/25855a52645f.webp)

Now:

![Image on page 175, not described yet](images/004f7fad3717.webp)

![Formula, read automatically: R(y⃗) ≡∃x. P(x, y⃗) ≡∃x. ∃t. Q(t, x, y⃗)](images/5349b515de78.webp)

![Image on page 175, not described yet](images/da4e1ef66872.webp)

Hence R is the existential quantification of a decidable predicate ⇒ by structure theorem, it is semidecidable.

![Image on page 175, not described yet](images/f3799eb64a90.webp)

Theorem (Closure under conjunction/disjunction – and/or)

Let P(x⃗), Q(x⃗) ⊆ℕk semi-decidable predicates. Then:

![Formula, read automatically: 1) P(x⃗) ∧Q(x⃗)](images/d5e7ec58b10f.webp)

semi-decidable

![Formula, read automatically: 2) P(x⃗) ∨Q(x⃗)](images/855557360127.webp)

Proof

Since P(x⃗), Q(x⃗) are semi-decidable, by structure theorem, there are two decidable predicates such that:

![Formula, read automatically: P(x⃗) ≡∃t. P′(t, x⃗)](images/501a50c9e91e.webp)

with P′(t, x⃗), Q′(t, x⃗) decidable

![Formula, read automatically: Q(x⃗) ≡∃t. Q′(t, x⃗)](images/ac88e1494b53.webp)

![Formula, read automatically: 1) P(x⃗) ∧Q(x⃗) ≡∃t. P′(t, x⃗) ∧∃t. Q′(t, x⃗)](images/d62646e6c47e.webp)

![Formula, read automatically: ≡∃w. (P′((w)1, x⃗) ∧Q′((w)2, x⃗))](images/dba8bdf731e9.webp)

![Image on page 176, not described yet](images/9cb6fb7f3d22.webp)

(here, the projection theorem was used, thanks to structure theorem and minimalisation over decidable predicates)

Hence, by the structure theorem, P(x⃗⃗) ∧Q(x⃗⃗) is semi-decidable.

![Formula, read automatically: 2) P(x⃗) ∨Q(x⃗) ≡∃t. P′(t, x⃗) ∨∃t. Q′(t, x⃗)](images/5d557e2d75dd.webp)

![Formula, read automatically: ≡∃t. (P′(t, x⃗) ∧Q′(t, x⃗))](images/cd89af13fe4d.webp)

![Image on page 176, not described yet](images/c64522a871c3.webp)

Hence, by the structure theorem, P(x⃗⃗) ∨Q(x⃗⃗) is semi-decidable.

![Image on page 176, not described yet](images/607ad852405f.webp)

\* Negation ?

![Formula, read automatically: Q(x) ≡"x∈K" ≡ "φx(x) ↓"](images/c2a7b67877b6.webp)

semi-decidable

![Formula, read automatically: ¬Q(x) ≡" x∉K" ≡ "φx(x) ↑"](images/6e2591dab495.webp)

not semi-decidable

Theorem (Universal quantification)

![Formula, read automatically: R(t, x) ≡¬H(x, x, t) decidable](images/880c00c90e2e.webp)

"x∈K" ≡∀t. R(t, x) ≡∀t. ¬H(x, x, t) non semi-decidable

This means that the set of semi-decidable predicates is closed under ∨, ∧, ∃ but not under ∀ and ¬ - Universal quantification is mangy to deal with because even if a decidable predicate it is universally quantified can become non-semi-decidable. Intuitively this is true because it is indefinite to go and test a predicate on infinite values.

- This is essentially saying that there exists a property R involving universal quantification over terms t and a variable x s.t. R is decidable but you universally quantity over t in the context of ¬H(x, x, t), the resulting property is non-semi-decidable, indicating that determining membership in the complement of set K is not always computationally possible.

#### 16.5 OTHER EXERCISES FROM LESSONS

Exercise: Define a function total and non-computable f: ℕ→ℕ s. t. f(x) = x on infinitely many x∈ℕ 1st idea

![Image on page 177, not described yet](images/b0798a6269cb.webp)

![Formula, read automatically: x, if x is even φx−1(x) + 1, if x is odd and φx−1(x) ↓ 2 0, if x is odd and φx−1(x) ↑ 2](images/5fdf396246db.webp)

![Formula, read automatically: f(x) = 2](images/4809a62c8055.webp)

- f total
- f(x) = x ∀x even (infinite set)
- f not computable (total and ≠ from all total computable functions) (∀x if φx is total, f(2x+ 1) =

![Formula, read automatically: φx(2x+ 1) + 1 ≠φx(2x+ 1))](images/cdf1c520c5ce.webp)

2nd idea

![Formula, read automatically: f(x) = {φx(x) + 1, φx(x) ↓ x, φx(x) ↑](images/cc8944ff1877.webp)

- total
- not computable (∀x if φx is total, f(x) = φx(x) + 1 ≠φx(x)), hence f is different from all total computable functions
- f(x) = x, ∀x∈K (K is infinite, otherwise it would be recursive and so it will be computable) 3rd idea

![Formula, read automatically: f(x) = {x+ 1, if φx(x) ↓ x, otℎerwise](images/bbc5e23ec4c7.webp)

- f total

![Formula, read automatically: - f(x) = x ∀x∈K](images/bcae3f368bc1.webp)

- f not computable (exercise)

My take on the solution

According to the last specification:

- the function is indeed total, because is defined over the natural numbers, hence ∀x over x+ 1 and defined whe φx is defined, undefined otherwise
- the function computes correctly the identity function, so for each value of f(x), it should halt and output a value for x. Since we are outside K (x∉K), this means φx(x) does not halt, however according to the definition, in this case it should be undefined.
- this contradicts the fact f(x) should halt for all inputs and have it undefined for such x, given in this case φx(x) ↑ should happen, but it doesn’t. Given also K is not r.e. f(x) is not computable

Exercise:

If f is computable, and g coincides with f almost everywhere (except for a finite set of inputs) then g is computable.

My take on the solution

If f is computable, there exists a function able to compute it, may it be the identity function, say you have:

![Formula, read automatically: f(x) = {x, x∈Wx 0, otℎerwise](images/4d61285a0d52.webp)

We define g(x) = f(x) ∀x except those elements inside a set S; g(x) can take any value and the set will remain finite. Say for example:

f(x) = 2x ∀x∈N, g(x) to be the same for f(x) except for x= 5; for x= 5, let g(5) = 100. In this case, g(x) coincides for all x≠5 and the overall behavior of g is computable because it’s based on the computable function f.

Because g(x) coincides with f(x) for almost all x, the algorithm that computes f can also be used to compute g and by composition it remains computable.

![Image on page 178, not described yet](images/422113e3911e.webp)

My take on the solution

To prove this, we can use diagonalization. Assume P(x⃗) is semi-decidable but not decidable. This means there exists a semi-decidable predicate Q(t, x⃗) s.t. P(x⃗) ≡∃t. Q(t, x⃗).

Suppose at this point ¬P(x⃗) is semi-decidable and this means there exists a semi-decidable predicate

![Formula, read automatically: R(u, x⃗) s.t. ¬P(x⃗) ≡∃u. R(u, x⃗).](images/5f7db2e652f7.webp)

Using diagonalization, we define S(v) ≡¬R(v, v) which says this does not satisfy the property R(v, v). Now we consider the relationship between S(v) and Q(t, x⃗). If we could semi-decide ∃v. S(v), we would have a semi-decision for ¬P(x⃗). But this leads to a contradiction.

By the smn-theorem, we define ∀w. Q(ℎ(w), w) ≡S(w) which maps w to a term t= ℎ(w) s.t. Q(t, w) ≡ ¬R(w, ). When w= ℎ(w) we have Q(ℎ(w), ℎ(w)) ≡¬R(ℎ(w), ℎ(w)) ≡S(ℎ(w)).

This leads to a contradiction because S(ℎ(w)) ≡¬R(ℎ(w), ℎ(w)) and ¬P(ℎ(w)) ≡¬R(ℎ(w), ℎ(w)) ≡ R(ℎ(w), ℎ(w)). Since those cannot be simultaneously true, we conclude that if ¬P(x⃗) is not semidecidable.

#### 16.6 RECURSIVELY ENUMERABLE SETS AND REDUCIBILITY

We want to adapt the reduction as a tool for recursive enumerability as we did already for recursiveness.

Given two sets A, B⊆ℕ and A≤mB:

1) if B is r.e. then A is r.e.

2) if A is not r.e. then B is not r.e.

Proof

Let A≤mB there is f: ℕ→ℕ total computable

![Formula, read automatically: ∀x, x∈A iff f(x) ∈B](images/b8bdd8d9f35e.webp)

This is what the reduction is doing:

![Image on page 179, not described yet](images/7ddb7e288f09.webp)

(1) Let B r.e.

![Formula, read automatically: scB(x) = {1, x∈B ↑, x∉B computable](images/6a3044f2be18.webp)

then

![Formula, read automatically: scA(x) = {1, x∈A ↑, x∉A = scB(f(x))](images/64189701848c.webp)

![Image on page 179, not described yet](images/c9ed63ae8e6c.webp)

![Image on page 179, not described yet](images/406e784dca8a.webp)

hence scA computable

A is r.e.

(2) equivalent to (1)

- Why recursively enumerable?

We know what enumerable/countable means: our set has the cardinality of natural numbers (or smaller)

![Image on page 180, not described yet](images/4dcdc269bfc4.webp)

![Image on page 180, not described yet](images/dd71ea92a68b.webp)

i.e. there is f: N→A surjective

![Image on page 180, not described yet](images/0fbe1f9e2ad3.webp)

We want to show *recursively enumerable sets are enumerable by a computable function*.

Proposition (in old italian notes indicated as “Etymology theorem”, because it explains why we say r.e.) Let A⊆N be a set.

A is r.e. iff A= ∅ or there exists f: ℕ→ℕ total computable s.t. A= cod(f).

Proof (⇒) Let A⊆N be r.e., i.e.

![Formula, read automatically: scA(x) = {1, if x∈A ↑, otℎerwise computable](images/31b03ead27d1.webp)

We can see it graphically as:

![Image on page 180, not described yet](images/41b085dc4a25.webp)

![Image on page 180, not described yet](images/a1d0f086eb4b.webp)

![Image on page 180, not described yet](images/e9b8e769322e.webp)

![Image on page 180, not described yet](images/71d17a3237b6.webp)

![Image on page 180, not described yet](images/ca8da19e64eb.webp)

![Image on page 180, not described yet](images/97fc898fc1ad.webp)

![Formula, read automatically: f(x) = x∗scA(x) computable](images/adc216570b9c.webp)

![Formula, read automatically: img(f) = {f(x) \| x∈N} = A](images/41fc6eb6d508.webp)

NOT total (which is not, because scA(x) is not total, given it is only if x∈A, which is a limited case) Assume A≠∅, fix a0 ∈A:

![Formula, read automatically: f(x) = { x, if x∈A a0, otℎerwise](images/2729a8e869ef.webp)

is total, given img(f) = A, but it’s not computable given we are distinguishing two cases, it’s only defined “for some values” (only semi-decidable).

not computable

We proceed as follows: fix e∈N s. t. φe= scA

We provide the input (x), the number of steps (t). Basically, if the steps are enough to terminate on x (the function is defined), we give x as output (hence, it provides a definite output).

![Image on page 181, not described yet](images/d23f63275ec4.webp)

![Image on page 181, not described yet](images/0438a3466682.webp)

![Image on page 181, not described yet](images/b0f0275f8341.webp)

![Image on page 181, not described yet](images/d570668d098d.webp)

![Image on page 181, not described yet](images/aba1e17dddfc.webp)

![Image on page 181, not described yet](images/26203737db6d.webp)

![Image on page 181, not described yet](images/f3af1366c329.webp)

![Image on page 181, not described yet](images/c22f92aa2fd9.webp)

![Image on page 181, not described yet](images/e720aa0ac232.webp)

![Formula, read automatically: f(z) = {(z)1, if H(e, (z)1, (z)2) a0, otℎerwise](images/0c40a09cf0e2.webp)

![Formula, read automatically: = (z)1 ∗χH(e, (z)1, (z)2) + a0 ∗ χ¬H(e, (z)1, (z)2)](images/2e88a1548b73.webp)

We check whether the program Pe terminates over x in t steps, otherwise provide as output a0. This is computable given it is defined by cases, using composition and encoding in pairs over the halting set.

f is:

- computable (composition of computable functions)
- total (composition of total functions)

![Image on page 181, not described yet](images/40da75b05aa4.webp)

This last fact is not completely clear, we will prove it in two ways:

![Image on page 181, not described yet](images/2ff81f15e6d3.webp)

![Formula, read automatically: (⊆) let x∈img(f) →x∈A](images/e0d350d48f47.webp)

![Image on page 181, not described yet](images/31de4a170919.webp)

there is z s. t. x= f(z) (this is just what the image is), hence there are two possibilities:

![Formula, read automatically: - x= f(z) = (z)1 with H(e, (z)1, (z)2)](images/17a579649b3a.webp)

hence Pe((z)1) ↓ , thus scA(z)1) ↓1 therefore x= (z)1 ∈A

![Formula, read automatically: - x= f(z) = a0 ∈A](images/165c73b42939.webp)

![Formula, read automatically: (⊇) let x∈A → x∈img(f)](images/bcf151610bb6.webp)

![Image on page 181, not described yet](images/ed0322b71efa.webp)

scA(x) = 1 ↓ and thus Pe(x) ↓ for a suitable number of steps t i.e. H(e, x, t) is true

Therefore, if we take z∈ℕ s. t. (z)1 = x, (z)2 = t

![Formula, read automatically: f(z) = (z)1 = x (e.g. z= 2x∗3t…)](images/8a5eef85f117.webp)

![Formula, read automatically: thus x∈img(f)](images/2ac5db7c3006.webp)

- if A= ∅ then A is r.e. (since ∅ is finite, hence recursive)
- if A= img(f), where the function f is total computable

![Formula, read automatically: x∈A iff tℎere exists z∈ℕ s. t. f(z) = x](images/c590638188ab.webp)

(we search for this input and to do so, we use minimalization) then:

![Formula, read automatically: scA(x) = 1(μz. \|f(z) −x\|)](images/d79706e01cb7.webp)

![Image on page 182, not described yet](images/46baca54ecc0.webp)

![Image on page 182, not described yet](images/b848d0d9669c.webp)

![Image on page 182, not described yet](images/4051b9b04a30.webp)

computable ⇓

A is r.e. (because scA is computable)

Observation Let A⊆ℕ

A is r.e. iff A= dom(f), f computable (hence

W0, W1, W2, … … … … … … enumeration of r.e. sets)

Proof (⇒) Let A⊆ℕ be r.e., i.e.

![Formula, read automatically: scA(x) = { ↑, otℎerwise computable 1, if x∈A](images/a9ef844292d9.webp)

hence, A= dom(scA), as desired.

(⇐) Let A= dom(f) with f computable

![Image on page 182, not described yet](images/f5d85605947b.webp)

![Image on page 182, not described yet](images/bf897884b967.webp)

![Image on page 182, not described yet](images/9c41bc06cfb9.webp)

![Image on page 182, not described yet](images/4e901a173cbb.webp)

![Formula, read automatically: scA(x) = 1(f(x)) computable](images/178bc57f2e8c.webp)

hence A r.e.

Exercise Let A⊆ℕ

![Formula, read automatically: A r. e. iff A= img(f) computable](images/4eb368f5f50b.webp)

My take on the solution (⇒) Let A⊆N be r.e. and we consider:

![Formula, read automatically: scA(x) = { ↑, otℎerwise 1, if x∈A](images/6016e86ef2c9.webp)

We consider for example f(x) = x∗scA(x) which is computable since it involves basic arithmetic operations on the semicharacteristic function.

For any x∈ℕ, if x∈A, then f(x) = x and if x∉A, f(x) is undefined.

(⇐) Supposing A= img(F), we consider scA(x) to be as follows:

![Formula, read automatically: scA(x) = { 1, if f(y) = x ↑, otℎerwise](images/df6aa18d03c5.webp)

This one here respects the definition of being in the image and given the semicharacteristic function is computable, this is r.e.

### 17 RICE-SHAPIRO’S THEOREM

The Rice-Shapiro theorem helps in proving that a set is not r.e.; in particular, the theorem says that any observation made about computable functions can be done by testing the values of the functions at finitely many arguments.

More precisely, the only properties of the behavior of programs which can be semi-decidable are the “finitary properties” (properties which depend on the behaviour on a finite number/amount of inputs).

![Image on page 184, not described yet](images/61774605f8e0.webp)

![Image on page 184, not described yet](images/3a3660f5f417.webp)

Examples

- the program P on input ∅ outputs value 1 finitary
- program P is defined on at least two inputs finitary
- program P is defined on every input not finitary
- program P produces infinitely many values not finitary as outputs
- the program P computes the factorial not finitary

To formalize the notion of a finitary property, we can see from the function plot “we care on what the program is doing only for some inputs” (the blue part), the other parts (the red ones) we don’t care.

![Image on page 184, not described yet](images/084db49ae976.webp)

We need some more tools, like:

→ finite function (function defined only on a finite domain)

A function θ: ℕ→ℕ (this is “theta”) is finite if dom(θ) is finite (considering only the finite inputs, the blue ones, while for the rest it is undefined):

![Formula, read automatically: θ(x) = { yn, if x= xn y1, if x= x1 y2, if x= x2 ⋮, ↑, otℎerwise](images/b571c71d0304.webp)

→ subfunction (part of the original function)

We say that f is a subfunction of g, written f⊆g, if ∀x if f(x) ↓ then g(x) ↓ and f(x) = g(x) (whenever f is defined/undefined, so is g)

![Image on page 185, not described yet](images/5813b93b1eac.webp)

#### 17.1 DEFINITION

Theorem (Rice-Shapiro) – consider this wonderful definition to get the idea, learn it well please

```
Let A⊆C (where A is a property of functions) be a set of computable functions and let A= {x | φx∈A}
```

![Image on page 185, not described yet](images/c3e2673a9178.webp)

![Image on page 185, not described yet](images/d06f4be9473f.webp)

Then if A is r.e. then

![Image on page 185, not described yet](images/a68b72177055.webp)

![Image on page 185, not described yet](images/b143ed9a47d8.webp)

![Image on page 185, not described yet](images/7f8977afd556.webp)

(the validity of a property depends only on a finite part of the function)

- We use it to prove only the way is not r.e./recursive (the blue arrow), not the contrary (red arrow going reverse in way), starting from a finitary property
- So, if a property is r.e. then it is finitary, but the converse does not hold

Note: on Wikipedia it was written wrong the definition, because it was f∈A⇒ and not in the way “if and only if”, which is ⇔ as above, was corrected by prof. Baldan there.

(I also did some contributions using terms of the course in Rice/Rice-Shapiro/smn-theorem English definitions in Wikipedia and also following ones like the recursion theorems, just to clarify the concepts if possible – of course, feel free to discredit/add your comments on those voices)

Exercise

```
Let f: ℕ→ℕ be a computable, let g= f almost everywhere (except for a finite set {x | f(x) ≠g(x)}
```

finite, then g is computable.

Proof

Assume f computable

![Formula, read automatically: and g(x) = f(x) ∀x≠x0 f(x0) ≠g(x0)](images/66efeb148e7b.webp)

![Image on page 185, not described yet](images/8afeac4d94ac.webp)

![Formula, read automatically: (1) if g(x0) ↑ hence f(x0) ↓](images/8261d0f4dd14.webp)

![Formula, read automatically: then g(x) = f(x) + μw. sg\|x−x0\|](images/2711ef315266.webp)

computable.

![Formula, read automatically: 2) if g(x0) = y0 ∈ℕ](images/d48ed7936324.webp)

let e∈N be s.t. f= φe

![Image on page 186, not described yet](images/50a190161f22.webp)

![Formula, read automatically: g(x) = μw. (S(e, x, (w)1, (w)2) ∧(x≠x0)](images/c3dd61e54c79.webp)

![Image on page 186, not described yet](images/55e5b06cae4c.webp)

![Formula, read automatically: (((w)1 = y0) ∧(x= x0)](images/48f2c08cc864.webp)

computable.

An inductive reasoning allows to conclude in the general case.

Alternatively:

![Formula, read automatically: D= {x∈ℕ \| f(x) ≠g(x)} finite](images/e5f0c8c204fa.webp)

![Formula, read automatically: θ(x) = {g(x), x∈D ↑, otℎerwise finite function→computable](images/d76e1c136088.webp)

observe

![Formula, read automatically: g(x) = {f(x),](images/e2974d329c89.webp)

![Image on page 186, not described yet](images/ebd73dd5f206.webp)

computable since it is defined by cases using a decidable predicate and computable function.

Exercise

Define a total non-computable function f: ℕ→ℕ s. t. img(f) = {2n \| n∈ℕ}

Solution

On this, there are two ideas than can be given by diagonalization; one which is a bit long and the other one which uses a simple/clever idea. Graphically, we are seeing if the image is the set of powers of 2, which corresponds to:

![Image on page 186, not described yet](images/df8031df992b.webp)

We can use diagonalization on this based on the power of 2, which may be represented by:

![Formula, read automatically: f(x) = {2φx(x), if φx(x) ↓ 1, if φx(x)](images/16ec24348fd4.webp)

- f total

![Formula, read automatically: - f not computable, f≠φx(x) ≠f(x) + 1 - img(f) = {2n= n∈ℕ} • (⊆) ∀x, f(x) ▪ x+ 1 → 2φx(x) ▪ x= 0, 20 = 1](images/15dab9d5bce5.webp)

![Formula, read automatically: • (⊇) ∃x s. t. f(x) = 2n, x s. t. φx(z) = n ∀z ▪ φx(x) = n↓](images/af4610e342d7.webp)

We are interested, considering a program on I/O, for Rice-Shapiro’s theorem on different things:

![Image on page 187, not described yet](images/a07afa452d5d.webp)

- program properties concerning I/O
- properties of computable functions A⊆C

![Formula, read automatically: • T= {f∈C \| f is total} = {f∈C \| dom(f) = ℕ} • ONE= {1}](images/ddf0b903adbb.webp)

- program properties (extensional/saturated = all the problems computing the same function extend a property, that’s why they are called extensional) as sets of programs A⊆ℕ

![Formula, read automatically: • T= {x \| φx∈τ} • PONE= {x \| φx= 1}](images/4ad4c51e5113.webp)

On this aspect:

- Rice’s theorem explicitly says “no meaningful I/O program property is decidable – only trivial extensional properties are decidable” – no property is decidable, but we can relax the hypotheses a bit with the following one

![Image on page 187, not described yet](images/25c5b7dc5683.webp)

- Rice-Shapiro tries to figure out “if properties of programs (extensional) *can be* semidecidable only if they are *finitary* (it talks about the behaviour of the program *only* on a finite set of inputs)”
- Rice-Shapiro is used to check if something is not semidecidable, not “if it is”

Remember the definition given here. Now we will give the full proof.

For your reference in this section to not go up:

![Image on page 187, not described yet](images/f708575d936c.webp)

#### 17.2 PROOF

We want to show that (∗) ⇒(∗∗)

For this we show ¬(∗∗) ⇒¬(∗)

This amounts to:

(note: A corresponds to the “calligraphic A” (subset of computable functions), A is the set)

![Formula, read automatically: 1) ∃f s. t. f∉A and ∃ θ⊆f, θ finite, θ∈A⇒A not r.e.](images/68b45e051870.webp)

![Formula, read automatically: 2) ∃f s. t. f∈A and ∀ θ⊆f, θ finite, θ∉A⇒A not r.e.](images/b67d974bbbaa.webp)

Now for the proofs:

1) ∃f, f∉A and ∃θ⊆f, θ finite with θ∈A⇒A not r.e.

Let f∉A be s.t. where there is θ⊆f, θ finite, θ∈A.

We consider the set not r.e., which is the complement of halting set, specifically:

![Formula, read automatically: K= {x \| x∉Wx} ≤mA](images/b93ce222a034.webp)

![Image on page 188, not described yet](images/8c3cd315e15f.webp)

To do this, we need a reduction function, considering the halting set and its complement compared with the set itself:

![Image on page 188, not described yet](images/cea35cfb64d9.webp)

Define as usual a function of two arguments (we do this to parametrize it sooner or later, which will happen thanks to smn-theorem):

![Image on page 188, not described yet](images/b67c054d536e.webp)

![Formula, read automatically: g(x, y) = {θ(y), x∈K f(y), x∈K](images/50a13fb20b7d.webp)

This seems not computable, but actually it is. We “explode” the cases this way:

![Image on page 188, not described yet](images/abd95cf4b640.webp)

![Image on page 188, not described yet](images/0aaf3dcfbd3d.webp)

![Formula, read automatically: { ↑, if x∈K and y∉dom(θ) θ(y), if x∈K and y∈dom(θ) f(y), if x∈K](images/060090828d8c.webp)

![Formula, read automatically: = {f(y), if x∈K or y∈dom(θ) ↑, otℎerwise](images/902e81602f62.webp)

![Image on page 188, not described yet](images/194fb704a869.webp)

![Image on page 188, not described yet](images/d2ee4a9e0d4f.webp)

![Image on page 188, not described yet](images/2f92b8fbf455.webp)

![Formula, read automatically: Q(x, y) ≡"x∈K∨y∈dom(θ)"](images/be00b7b89454.webp)

![Image on page 188, not described yet](images/7d1c079dfb1a.webp)

![Image on page 188, not described yet](images/dacd3b31fc40.webp)

![Image on page 188, not described yet](images/96d898f4b843.webp)

![Formula, read automatically: = f(y) ∗scQ(x, y) computable by composition](images/792ca1b673e0.webp)

By the smn-theorem, there is a total computable function s: N→N s. t. ∀x, y:

![Formula, read automatically: φs(x) = g(x, y) = {θ(y), x∈K f(y), x∈K](images/fb52689f29dd.webp)

We show that s is the reduction function for K≤A (proving the picture is correct)

![Formula, read automatically: - if x∈K→s(x) ∈A](images/d066c997d91f.webp)

![Image on page 188, not described yet](images/1be0db145bfb.webp)

let x∈K then ∀y, φs(x)(y) = g(x, y) = θ(y) hence φs(x) = θ∈A⇒ s(x) ∈A (functions same on every input and the program is in the same set)

![Formula, read automatically: - if x∈K→s(x) ∈A](images/ed8b4bf54151.webp)

let x∉K i.e. x∈K then φs(x)(y) = g(x, y) = f(y) hence φs(x) = f∉A⇒s(x) ∉A

Hence K≤mA and since K not r.e. we conclude A not r.e.

2) if there is f∈A s. t. ∀θ⊆f, θ finite, θ∉A⇒A not r.e.

Let f∈A and assume ∀θ⊆f, θ finite, θ∉A (all functions have not the property)

The reduction considers the complement of halting set gives the function, then the halting set gives the finite subfunctions. So, we show K≤mA and we will conclude.

![Image on page 189, not described yet](images/946782b8f51c.webp)

The following is the intuition, considering the second argument exists if the index is fixed over the first argument:

![Formula, read automatically: Px(x) ↑ ←infinite](images/72956ce89529.webp)

![Formula, read automatically: g(x, y) = ” {f(y), x∈K θ(y), x∈K”](images/ca58be576229.webp)

![Image on page 189, not described yet](images/103f1f4f7c69.webp)

![Formula, read automatically: Px(x) ↑ ←finite](images/271dfa8d4ace.webp)

We use y as counter, checking if program does not or does terminate in y steps.

![Formula, read automatically: g(x, y) = {f(y), if ¬H(x, x, y) ↑, if H(x, x, y)](images/7fdec85879ed.webp)

(if we are in first case, the computation will always continue and always be in first case, obtaining f, otherwise if it stops in the defined number of steps, this is undefined – we use a characteristic function for the halting set property just defined here)

![Formula, read automatically: = f(y) + μz. χH(x, x, y)](images/12da7a9608a4.webp)

![Image on page 189, not described yet](images/cda5065c0cc6.webp)

(we use a fake minimalization just to say “it may halt or not according to the underlying predicate”) Hence, by the smn-theorem, ∃s: ℕ→ℕ total computable s.t. ∀x, y:

![Formula, read automatically: φS(x)(y) = g(x, y) = {f(y), if ¬H(x, x, y) ↑, if H(x, x, y)](images/6f5af44dcbc0.webp)

We show that s is the reduction function for K≤mA.

![Formula, read automatically: - x∈K→s(x) ∈A](images/851161fc7fba.webp)

![Image on page 190, not described yet](images/731553649400.webp)

![Formula, read automatically: if x∈K, tℎen φx(x) ↑ i.e. Px(x) ↑](images/904ec5e70769.webp)

![Formula, read automatically: Then ∀y ¬H(x, x, y).](images/6ebbf24bdd9f.webp)

![Formula, read automatically: Thus ∀y, φS(x)(y) = g(x, y) = f(y)](images/e20b6318da85.webp)

![Formula, read automatically: Therefore, φS(x) = f∈A and tℎus s(x) ∈A](images/aff77df0d145.webp)

![Formula, read automatically: - x∈K→s(x) ∈A](images/477ee79378fd.webp)

![Formula, read automatically: if x∈K tℎen φx(x) ↓ i.e. Px(x) ↓](images/2127edae3ee5.webp)

![Formula, read automatically: Then ∃y0 ∈N s. t.](images/885630e01ad0.webp)

∀y\< y0 ¬H(x, x, y) (the computation is still going) y≥y0 H(x, x, y) (the computation has stopped) thus

![Formula, read automatically: φS(x)(y) = g(x, y) = {f(y), if y\< y0 ↑, otℎerwise](images/d94daecba98d.webp)

![Formula, read automatically: Then φS(x) ⊆f](images/76df4a600129.webp)

![Formula, read automatically: dom(φS(x)) ⊆\[0, y0) φS(x) finite](images/ed0776b40f53.webp)

i.e. φs(x) is a finite subfunction of f, hence φs(x) ∈A hence s(x) ∈A

Thus K≤mA and, since K not r.e., A not r.e.

*Typical use of Rice-Shapiro:* Prove that A ⊆N not r.e.

![Formula, read automatically: 1) ∃f s. t. f∉A and ∃ θ⊆f, θ finite, θ∈A⇒A not r.e.](images/04c3b405691d.webp)

(there exists a function which is not in the set and there is a finite subfunction which is in the set)

![Formula, read automatically: 2) ∃f s. t. f∈A and ∀ θ⊆f, θ finite, θ∉A⇒A not r.e.](images/535e8b1af6fd.webp)

(there exists a function which is in the set and, for all finite subfunctions (be precise here, don’t do the mistake I did) there is a finite subfunction which is not the set)

So, here that I wrote it, you see what’s the point of this; use subfunctions to prove your own thing each time working *always for saturated sets, given we think about extensional/saturated properties*.

Rice-Shapiro provides a general framework for proving undecidability based on properties of functions. It doesn't require constructing intricate functions for specific cases each time.

#### -  The key idea is to leverage the existence of finite subfunctions to show undecidability.

#### -  The theorem captures the essence that for certain properties, whether a function is total or not,

there always exists a finite subfunction over which the property can be defined, or vice versa.

#### 17.3 EXAMPLES

Example (Totality)

Consider the following example, for set of total functions:

![Formula, read automatically: τ= {f \| f is total}](images/e2496e2d56e9.webp)

![Formula, read automatically: T= {x \| x∈τ} = {x \| φx is total}](images/0835ac15f6b7.webp)

We can use Rice-Shapiro (1) and (2) present above; find finite subfunctions over which can be defined even if set is not totally defined or viceversa.

- T is not r.e.

Consider the identity or any other total function (the identity is always defined)

![Formula, read automatically: id∈τ dom(id) = ℕ](images/f99732185093.webp)

![Formula, read automatically: ∀θ⊆id θ finite dom(θ) finite≠ℕ⇒θ∉τ](images/38f2411f6aeb.webp)

⇒T is not r.e. (by Rice-Shapiro)

- T is not r.e.

![Formula, read automatically: id∉τ and θ= ∅ finite ∅(x) ↑∀x θ⊆id θ∈τ](images/f040bacd2569.webp)

⇒T is not r.e.

Example

![Formula, read automatically: ONE= {x \| φx= 1}](images/0cb61b2e3193.webp)

![Formula, read automatically: = {x \| φx∈{1}}](images/da42c9202eb1.webp)

![Formula, read automatically: →ONE is not r. e.](images/858e96298612.webp)

1∈{1} and ∀θ⊆1, θ finite, θ∉{1} ⇒ by Rice-Shapiro, this is enough to say ONE is not r.e.

![Formula, read automatically: →ONE is not r. e.](images/621c13dc7054.webp)

1∉{1} and θ= ∅⊆1, θ finite, θ∈{1} ⇒ by Rice-Shapiro, ONE is not r.e.

Observation: The converse implication of Rice-Shapiro is false

![Formula, read automatically: A⊆C A = {x \| φx∈A}](images/daacc7571f75.webp)

![Formula, read automatically: ∀f (f∈A ⇔∃θ⊆f θ finite θ∈A](images/b3d8797c98fe.webp)

![Image on page 191, not described yet](images/631ccd1f9be5.webp)

![Formula, read automatically: A r. e.](images/8700222138a2.webp)

Counterexample

![Formula, read automatically: A⊆C s. t.](images/62b60affb030.webp)

![Formula, read automatically: a) ∀f (f∈A ⇔ ∃θ⊆f, θ finite, θ∈A)](images/a02a21115771.webp)

![Formula, read automatically: b) A = {x \| φx∈A} not r. e.](images/a89128262e1e.webp)

We claim A= {f \| dom(f) ∩ K≠∅} satisfies (a) and (b)

1) let f be a function

![Formula, read automatically: - f∈A⇒dom(f) ∩ K≠∅ i. e. ∃ x0 ∈dom(f) ∩K](images/d271d92352e8.webp)

![Formula, read automatically: if we define θ(x) = {f(x), x= x0 ↑, otℎerwise](images/f30c21ed34b5.webp)

![Formula, read automatically: θ⊆f, θ finite, dom(θ) = {x0}](images/b0ec226b46ba.webp)

![Formula, read automatically: →dom(θ) ∩K= {x0} ≠∅](images/aa0472208b23.webp)

![Formula, read automatically: - if there is θ⊆f, θ finite, θ∈A](images/7ba9ffb08ef0.webp)

![Formula, read automatically: dom(θ) ∩K≠∅](images/139e36ea8f25.webp)

![Image on page 192, not described yet](images/48b20326b355.webp)

![Formula, read automatically: →dom(f) ∩K⊆dom(θ) ∩ K≠∅](images/65e0a511dab5.webp)

![Formula, read automatically: →dom(f) ∩K≠∅ →f∈A](images/4cc1c3430e0d.webp)

![Formula, read automatically: b) A= {x \| φx∈A} = {x \| dom(φx) ∩K≠∅} not r.e.](images/7f7c8ba90693.webp)

Intuition: Assume that you can semidecides if x∈A in order to check x∈K create

![Image on page 192, not described yet](images/5cb65a2ce808.webp)

We show K≤mA

![Formula, read automatically: define g(x, y) = μz. \|y−x\| = {0, y= x ↑, otℎerwise computable](images/0498a9aba4e5.webp)

by the smn-theorem, there exists a function s: ℕ→ℕ total computable s.t.

![Formula, read automatically: g(x, y) = φs(x)(y)](images/5004fcb41a23.webp)

s is the reduction function for K≤mA

![Formula, read automatically: x∈K ⇔dom(φs(x)) ∩K≠∅⇔s(x) ∈A](images/582ad27d8956.webp)

![Image on page 192, not described yet](images/d9c4d9b59f1c.webp)

since K not r.e. then A is not r.e.

### 18 FIRST RECURSION THEOREM

In programming languages, we have higher-order functions that take other functions as arguments and produce functional results.

For example consider this *functional type*, in which a function takes in input a function of same type and gives as output another function of same type. Our computational model is not able to represent that, considering the output function are likely to be infinite objects and hence incapable of being given in a finite time. Consider the following example, written in Go language:

![Formula, read automatically: type T= func (int) int](images/82db5eaee3ef.webp)

![Formula, read automatically: func succ (f: T) T](images/83bcec980050.webp)

![Formula, read automatically: res= func (x: int) int](images/31d367b8bb36.webp)

![Formula, read automatically: return f(x) + 1](images/fbce39404023.webp)

![Formula, read automatically: return res](images/8410feb2615c.webp)

These in computability can be defined as *operators* (as in the book) or *functionals* (as the professor, prefers, this is used here). Specifically here, we take an integer, and we map the sum of the same type, as integer, incrementing by 1 the function as you can see.

This means a functional takes “functions as input” and “produces functions as output”. A key characteristic is its *effectiveness*, meaning it can handle infinite inputs and outputs. They calculate in finite time “using only a finite part of the finite function” (hence, they are called operators because of this – the definition comes from Cutland, more later)

Consider functionals as higher-order functions that take functions as arguments and returns functions as results.

![Formula, read automatically: Φ: F(ℕk) →F(ℕℎ)](images/a7956ff745a5.webp)

in which F is defined as the set of functions this way over k/ℎ tuples:

![Formula, read automatically: F(ℕk) = {f \| f: ℕK→ℕ}](images/ce98c31cbb01.webp)

Both present above are total.

What is a functional Φ recursive (computable)?

Example: successor (from now on, functionals are written in mathematical language)

![Formula, read automatically: succ: F(ℕ1) →F(ℕ1)](images/7d61dcf92ccd.webp)

![Formula, read automatically: f↦succ(f)](images/a38a765a8add.webp)

![Formula, read automatically: wℎere succ(f)(x) = f(x) + 1](images/f46d28b47868.webp)

Example: factorial

![Formula, read automatically: fact: ℕ→ℕ](images/05f001aae987.webp)

![Formula, read automatically: fact(x) = { 1, if x= 0 x∗fact(x−1), if x\> 0](images/a484a1427ccb.webp)

![Formula, read automatically: Φfact:F(ℕ1) →F(ℕ1)](images/b0ba5eff1e12.webp)

![Formula, read automatically: f↦Φfact(f)](images/b920c3c72dab.webp)

where

![Formula, read automatically: Φfact(f)(x) = {x∗f(x−1), if x\> 0 1, if x= 0](images/16e4410d0440.webp)

![Image on page 194, not described yet](images/e4d123e3b3ff.webp)

![Image on page 194, not described yet](images/72955ed1a1e7.webp)

then the factorial fact: ℕ→ℕ is a fixed point/fixpoint of Φfact (a function which is not changed from the transformation and is an element mapped to itself by the function) , i.e. f: ℕ→ℕ s. t. Φfact(f) = f.

Looking here, a fixed point x in a set X s.t. x∈X is a fixed point with a map to itself such that f(x) = x.

We won’t prove the fixed point yet; assume, in this case, the fixpoint exists and it is unique.

Example

![Formula, read automatically: f: ℕ→ℕ](images/406ed150c943.webp)

![Formula, read automatically: f(x) = { 0, if x= 0 f(x+ 1), if x\> 0](images/91e25c7e2554.webp)

![Formula, read automatically: f(0) = 0](images/4a3295405038.webp)

![Formula, read automatically: f(2) = ?](images/4ccac83d7e4e.webp)

(this can go on, so f(2) is f(3), f(3) is f(4)… so it will be defined for all natural numbers or just undefined).

![Formula, read automatically: functional Φ: F(ℕ1) →F(ℕ1)](images/0996fae01f2d.webp)

![Formula, read automatically: Φ(f)(x) = { 0, if x= 0 f(x+ 1), if x\> 0](images/8d57afdd952e.webp)

![Image on page 194, not described yet](images/52d09bfb4980.webp)

there are (infinitely) many fixed points for Φ

![Formula, read automatically: fk(n) = {0, if x= 0 k, if x\> 0 for k∈N](images/841d76540d34.webp)

Example (Ackermann’s function – just to refresh, it was defined here – definition by cases recursively):

![Formula, read automatically: Ψ: ℕ2 →ℕ](images/3d00f8e43856.webp)

![Formula, read automatically: { Ψ(x+ 1, 0) = Ψ(x, 1) Ψ(0, y) = y+ 1 Ψ(x+ 1, y+ 1) = Ψ(x, Ψ(x+ 1, y))](images/22eed3b75cc1.webp)

(I do remember you by courtesy, Ψ is uppercase psi). We introduce the corresponding functional:

![Formula, read automatically: functional: Ψ: F(ℕ2) →F(ℕ2)](images/4522f9775812.webp)

![Formula, read automatically: { Ψ(f)(x+ 1, 0) = f(x, 1) Ψ(f)(0, y) = y+ 1 Ψ(f)(x+ 1, y+ 1) = f(x+ 1, f(x, y+ 1))](images/8f249ab0d3f3.webp)

Ψ Ackermann’s function is some “special” fixpoint of Ψ.

In simpler terms, the statement is asserting that when you apply the functional transformation Ψ to Ackermann’s function, the result is Ackermann’s function itself. This makes Ackermann’s function a fixed point of Ψ, which is special because it behaves as the fixed point of itself.

So, we ask: What is a recursive (computable) functional?

Idea: Given Φ: F(ℕk) →F(ℕℎ) we ask that ∀ x⃗∈ℕℎ, (all the tuples)

Φ(f)(x⃗) is computable (so, value of transformed function is computable) → using a finite amount of information on f i.e. values of f over a finite number of inputs → the finite amount of information is processed in an “effective way”, so in a computable way More precisely, in order to compute Φ(f)(x⃗) → we use a finite subfunction θ⊆f in a computable way i.e. there is φ computable (in the old sense)

![Formula, read automatically: Φ(f)(x) = φ(θ, x⃗)](images/5df259c2a13c.webp)

![Image on page 195, not described yet](images/e6780eb56441.webp)

![Image on page 195, not described yet](images/386dfe04445b.webp)

![Formula, read automatically: = φ(θ̃, x⃗)](images/8b2257c5e686.webp)

(we refer to a number of points which can be referred to as finite subfunctions in order to compute other computable functions; here, the problem is that we have functions, not numbers)

Note: finite functions can be encoded as numbers (*encoding of finite functions*)

![Formula, read automatically: θ→ θ̃ ∈ℕ](images/1079cb60d2fc.webp)

![Formula, read automatically: θ(x) = { yn, if x= xn y1, if x= x1 y2, if x= x2 ⋮ ↑, otℎerwise](images/aab3ca5f9e84.webp)

![Formula, read automatically: θ̃ = ∏Pxi+1 yi+1 n i=1](images/5c408e144648.webp)

(the productory represents uniqueness of the composition of numbers into prime functions) given the above encoding, we can check if values are or not inside the domain:

![Formula, read automatically: x∈dom(θ) iff (θ̃)x+1 ≠0](images/7e4f3acf0332.webp)

![Formula, read automatically: if x∈dom(θ) tℎen θ(x) = (θ̃)x+1−. 1](images/8c6d3690f8b5.webp)

#### 18.1 RECURSIVE FUNCTIONALS

Definition (Recursive functional)

A functional Φ: F(ℕk) →F(ℕℎ) is recursive if there is a total computable function

![Formula, read automatically: φ: ℕℎ+1 →N s. t. for all f∈F(ℕk)](images/729b60f42019.webp)

![Formula, read automatically: for all x⃗∈ℕℎ](images/a5c6da929b86.webp)

![Formula, read automatically: Φ(f)(x⃗) = y iff tℎere exists θ⊆f s. t. φ(θ̃, x⃗) = y](images/4443219cffbc.webp)

In simpler terms, recursive functionals essentially produce outputs of the same type as a finite part of the input function, acting as both input and output themselves.

All the functionals that we considered above are recursive (given they are finite only on limited number of points).

- In simple terms, a recursive functional is a higher-order function that can be effectively computed by a total computable function.
- You only need the value of the function on a single point and then, given it is defined on a finite number of points, it is recursive only from specified set of functions to other sets of the same kind

Observation: Let Φ: F(ℕk) →F(ℕℎ) be a recursive functional and f∈F(ℕk).

If f is computable then Φ(f) is computable.

Observation: Let Φ: F(ℕ1) →F(ℕ1) be a recursive functional and let f∈F(ℕk) be computable.

If f: N→N is computable, then Φ(f): ℕ→ℕ is computable

![Image on page 196, not described yet](images/28106f838e00.webp)

![Image on page 196, not described yet](images/53b09f761f23.webp)

![Image on page 196, not described yet](images/5bb18c0a1962.webp)

![Image on page 196, not described yet](images/005dc23a8a40.webp)

![Image on page 196, not described yet](images/110be2877a42.webp)

![Image on page 196, not described yet](images/6f336597b49b.webp)

![Image on page 196, not described yet](images/b8e9097b52b7.webp)

![Image on page 196, not described yet](images/82022abbb71d.webp)

(everything can be computed by programs, from a starting to a target function) hence Φ induces a function over programs

![Formula, read automatically: ℎΦ: ℕ→ℕ](images/2462780a252b.webp)

![Formula, read automatically: e↦ℎΦ(e) = a s. t. Φ(φe) = φℎΦ(e)](images/39e6a75d5ef1.webp)

(so, from the image of the functional of program computed by program e, what you get is a function computed by the transformed property)

This is defined as extensional function: ∀e, e′ ∈ℕ s. t. φe= φe′ tℎen φℎΦ(e) = φℎ(Φ)(e′) (from programs which compute the same function, if you apply the functional transformation, the two programs will compute the same function)

It should be noted that the book defines precisely the functional as continuous and monotone; I add this because the professor notions given up until this last one precisely state this.

#### 18.2 MYHILL-SHEPHERDSON’S THEOREM

Definition (1) Let Φ: F(ℕk) →F(ℕi) be a recursive function. Then, there exists a total computable function ℎΦ: ℕ→

![Formula, read automatically: ℕ s. t. ∀e∈ℕ, Φ (φe (i)](images/4ea834702f92.webp)

(k)) = φℎ(Φ)(e) and ℎΦ is extensional.

(For this first part - intuitively, the behaviour of the recursive functional on computable functions is captured by a total extensional function on the indices) (2) Let ℎ: ℕ→ℕ be a total computable function and ℎ extensional.

Then, there is a unique recursive functional Φ: F(ℕk) →F(ℕi) s.t. for all e∈ℕ (possible programs)

![Formula, read automatically: Φ (φe (i) (k)) = φℎ(e)](images/6098182921dd.webp)

(For this second part - Computable extensional functions uniquely identify computable functions through program transformations. In contrast, recursive functionals extend this identification to non-computable functions, highlighting that all functions, even non-computable ones, can be approximated precisely by computable functions, like finite subfunctions).

In Wikipedia, I see this can generally extended as “Myhill isomorphism theorem”, which provides a characterization for two numberings (assignments of natural numbers to sets of similar objects) to induce the same notion of computability on a set. Basically, there exists a total computable bijection, which maps elements reducible to each other in both directions, given the functions are extensional.

The Myhill-Shepherdson Theorem, stemming from the Rice-Shapiro Theorem, defines the computable type 2 functionals. These functionals operate on computable partial functions, yielding numbers as results in cases of termination. Notably, they adhere to a specific effectiveness criterion and exhibit continuity as functionals. This can be also found here.

Transforming a function means transforming the program in an effective way, basically.

Consider then the extensional program transformation ℎ (which never uses the syntax, only calls the program over some inputs)

![Image on page 197, not described yet](images/0e599783cf56.webp)

![Image on page 197, not described yet](images/cb2edc30e0e6.webp)

![Image on page 197, not described yet](images/0c32aa8a21a0.webp)

![Image on page 197, not described yet](images/f85f10e73444.webp)

We can characterize a topological structure in order

![Image on page 197, not described yet](images/e51a4a911e61.webp)

![Image on page 197, not described yet](images/3e3ec45ea697.webp)

to represent the computable functions, which are the small

![Image on page 197, not described yet](images/f89813b5f420.webp)

minority, defining functionals as unique over the naturals.

![Image on page 197, not described yet](images/58da28102d9b.webp)

#### 18.3 DEFINITION

Definition (First Recursion Theorem – Kleene)

Let Φ: F(ℕk) →(ℕk) be a *recursive functional*. Then Φ has a *least fixed point* fΦ:ℕk→ℕ which is computable i.e.

![Formula, read automatically: (i) Φ(fφ) = fΦ](images/1767cb9eb27b.webp)

(ii) ∀g∈F(ℕk) s. t. Φ(g) = g it holds that fΦ ⊆g (ii) fΦ is computable

This is also called “Kleene’s First Recursion Theorem” or Fixed-point theorem (of recursion theory). The Cutland Computability book specifies it is used to give “meaning” to programs, computing a recursive program, ensuring implementing the program will be defined rigorously over its inputs in a correct way.

Example: Ackermann function

![Formula, read automatically: Ψ: F(ℕ2) →F(ℕ2)](images/638c43f0efb7.webp)

![Formula, read automatically: { Ψ(f)(x+ 1, 0) = f(x, 1) recursive functional Ψ(f)(0, y) = y+ 1 Ψ(f)(x+ 1, y+ 1) = f(x+ 1, f(x, y+ 1))](images/2026cc24a62f.webp)

the Ackermann function ψ is the least fixed point of ψ which exists and is computable by the First Recursion Theorem (fixpoint is unique since it is total and means applying the functional a certain number of times to get eventually to a base case).

Example

![Formula, read automatically: f(x) = { 0, if x= 0 f(x+ 1), if x\> 0](images/2673016691b0.webp)

![Formula, read automatically: functional Φ: F(ℕ1) →F(ℕ1)](images/2ab554d846f5.webp)

![Formula, read automatically: Φ(f)(x) = {f(x+ 1) 0](images/5afda985298a.webp)

there are many fixed points for Φ:

![Image on page 198, not described yet](images/11f5a83d0836.webp)

![Image on page 198, not described yet](images/e60e6d5828c6.webp)

![Image on page 198, not described yet](images/e43833ccda43.webp)

![Image on page 198, not described yet](images/2df9ff2dbc3a.webp)

![Image on page 198, not described yet](images/ef36878a74b5.webp)

![Image on page 198, not described yet](images/20db81a10cce.webp)

![Image on page 198, not described yet](images/f57aae5d1b8b.webp)

![Image on page 198, not described yet](images/2cdffd876203.webp)

![Formula, read automatically: fk(n) = {0, if x= 0 k, if x\> 0 for k∈ℕ](images/d25761793943.webp)

Example: minimalisation

![Formula, read automatically: f: ℕk+1 →ℕ](images/e9d950274e45.webp)

![Formula, read automatically: μy. f(x⃗, y): ℕk→ℕ](images/c9215348ca6b.webp)

can be seen as a least fixed point (because it uses f on a finite number of points). The important thing is that the recursive functional is defined using only a finite number of times the function it receives as an argument.

![Formula, read automatically: Φ: F(ℕk+1) →F(ℕk+1)](images/b29a4335a907.webp)

![Formula, read automatically: Φ(g)(x⃗, y) = {g(x⃗, y+ 1), if f(x⃗, y) ↓and≠0 y, if f(x⃗, y) = 0 ↑, otℎerwise](images/c63a1107f9b7.webp)

![Image on page 199, not described yet](images/e3b5175e35af.webp)

least fixed point is m: Nk+1 →N

![Formula, read automatically: m(x⃗, y) = μz≥y. f(x⃗, z)](images/28ce4a629596.webp)

hence

![Formula, read automatically: m(x⃗, 0) = μz. f(x⃗, z)](images/f6b39096f4f4.webp)

### 19 SECOND RECURSION THEOREM

Let f: ℕ→ℕ be computable, total and extensional (which takes in input a program and provides in output a transformed program – if the starting program computes a function, the output program computes again the same function, as you can see here):

![Image on page 200, not described yet](images/5e1efcde1b54.webp)

![Image on page 200, not described yet](images/cda5034baf5f.webp)

by Myhill-Shepherdson’s theorem, there exists a (unique) recursive functional Φ: F(ℕ) →F(ℕ) which has the same behavior as f:

![Formula, read automatically: ∀e∈ℕ Φ(φe) = φf(e)](images/2dec9ed1b8bb.webp)

By the First Recursion Theorem, Φ has a least fixed point fΦ:ℕ→ℕ computable. Therefore, there is a

![Formula, read automatically: program e0 ∈ℕ s. t.](images/e931c91a9d6c.webp)

![Formula, read automatically: { Φ(fΦ) = fΦ ∃e0 ∈ℕ s. t. fΦ = φe0](images/6b359af5a80d.webp)

![Formula, read automatically: Φe0 = fΦ = Φ(fΦ) = Φ(φe0) = Φf(e0)](images/e7f0d5d5cbdc.webp)

![Image on page 200, not described yet](images/9c2c55f23168.webp)

In summary, given f: ℕ→ℕ computable total extensional, there is e0 ∈N s. t. φe0 = Φf(e0) (we are saying that we take a program, we apply an effective transformation in an extensional way \[say, replace instructions such as successor, jump, remove lines\], there will always be a program which is not changed by the transformation of the function, even before and after)

In practice:

- same hypotheses as the first recursion theorem, but without the assumption of extensionality - first recursion theorem gives meaning to a program over a certain number of inputs which are confined finitely on some sets/number of points (this is the point of Myhill-Shepherdson)

#### 19.1 DEFINITION AND PROOF IDEA

Definition (2nd Recursion Theorem)

Let f: ℕ→ℕ be a total computable function. Then, there exists a program e0 ∈ℕ s. t. φe0 = φf(e0) (the key is that is the program is transformed, so not the same before and after the transformation; the function, instead, remains the same – this theorem states that this holds also when f is not extensional) It is also called Kleene’s Second Fixed Point Theorem (aka Second Recursion Theorem) and:

- If two programs compute the same thing, that is, with the same input they give the same output, then both programs compute the same function
- As Cutland writes, it has its name because it justifies very general definitions “by recursion”

Let f: ℕ→ℕ be total computable.

Observe x↦ φx(x) computable

![Image on page 201, not described yet](images/205ca20d2ad9.webp)

![Formula, read automatically: x↦ f(φx(x)) computable](images/538937b25cae.webp)

define

![Formula, read automatically: g(x, y) = φf(φx(x))(y) convention φ↑=↑](images/6c5fefb55395.webp)

![Formula, read automatically: = ΨU(f(φx(x)), y)](images/da10922ac4c2.webp)

![Formula, read automatically: = ΨU(f(ΨU(x, x), y) computable](images/4d7407b2d4bd.webp)

By the smn-theorem, there is s: ℕ→ℕ total and computable s.t. ∀x, y

![Formula, read automatically: φs(x)(y) = g(x, y) = φf(φx(x))(y) (∗)](images/05e75898ef17.webp)

Since s is computable, there is m∈ℕ s. t. S= φm.

Substituting in (∗)

![Formula, read automatically: φφm(x)(y) = φf(φx(x))(y) ∀ x, y](images/19f626161f02.webp)

In particular, for x= m

![Formula, read automatically: φφm(m)(y) = φf(φm(m))(y) ∀y](images/a4505a1d39cb.webp)

Hence

![Formula, read automatically: φφm(m) = φf(φm(m))](images/5fd5f05bdd5f.webp)

If we let e0 = φm(m) ↓ and replace in the previous equation, we conclude

![Formula, read automatically: φe0 = φf(e0)](images/bbd59580af02.webp)

(note that φm= s total, hence φm(m) ↓)

This theorem can therefore be interpreted in the following manner “given any effective procedure to transform programs, there is always at a program such that, when modified by the procedure, it does exactly what it did before, or it is impossible to write a program that changes the extensional behaviour of all programs”.

Idea (We discuss the idea behind the proof given, according

![Image on page 201, not described yet](images/8419faf69e46.webp)

to the professor, the “mysterious” nature of the statement and the proof itself – a possible interpretation comes from a diagonalization argument.

This theorem is pretty deep and like the other recursion theorem by Kleene itself, is a really important result) (you can use this enumeration to transform it to a different enumeration; the second one might not be an enumeration of computable functions, but only some of them) you can do the above for ℎ= φi i= 0,1,2 …. (doing it for all the possible computable functions)

![Image on page 202, not described yet](images/b0eacaa06214.webp)

In the proof we took the diagonal transformed by f:

![Formula, read automatically: ℎ(x) = f(φx(x)) = f(ΨU(x, x)) = φm(x)](images/8a3f55c277a6.webp)

![Image on page 202, not described yet](images/9d96fc954c26.webp)

(Since everything is computable, also is the enumeration and so the program must be somewhere, defined as Em – via the diagonal transformation, we find the right element because the sets are saturated and so the element is the same)

Let’s consider again Rice’s theorem; what the next part is essentially saying is that using Second Recursion Theorem, the proof is much shorter, proving it directly in a few lines.

#### 19.2 APPLICATION EXAMPLES

Rice’s Theorem

Let A⊆ℕ saturated, A≠∅, A≠ℕ, then A is not recursive

Proof (alternative proof using 2nd Recursion Theorem)

![Formula, read automatically: Let A⊆ℕ, A≠∅, A≠ℕ saturated](images/03c3425fd201.webp)

(it means all programs inside a set are computing the same functions, so if you have a program, in either sets each one computes the same thing)

![Image on page 203, not described yet](images/e501ee3a613f.webp)

Assume by contradiction A is recursive and define f: ℕ→ℕ

![Formula, read automatically: f(x) = {e0, x∈A e1, x∉A](images/b575934de89b.webp)

![Formula, read automatically: = e0 ∗χA+ e1 ∗χA(x)](images/72e325b5fc6c.webp)

![Formula, read automatically: (if x∈A→ χA(x) = 1 χA(x) = 0 e0 ∗1 + e1 ∗0 = e0 ) if x∉A→xA(x) = 0 χA(x) = 1 e0 ∗0 + e1 ∗1 = e1](images/af5630b4d4ac.webp)

```
If A recursive, f computable total but for all e∈N, φe≠φf(e)
```

- e∈A⇒f(e) = e0 ∉A and since A is saturated (they can’t compute the same function, otherwise they would be both in the same set), so φe≠φf(e)
- e∉A⇒f(e) = e1 ∈A, thus since A is saturated, φe≠φf(e)

This is absurd, given it contradicts the 2nd Recursion Theorem →A not recursive (and this arises by the fact we considered A recursive, but actually it is not).

Proposition: The halting set K= {x∈ℕ \| φx(x) ↓}

Proof (alternative proof using 2nd Recursion Theorem – which again is shorter and easier)

![Image on page 203, not described yet](images/1332f1c44867.webp)

Define f: ℕ→ℕ s.t.

![Formula, read automatically: f(x) = {e0, if x∈K e1, if x∉K](images/3b21c904eeeb.webp)

![Formula, read automatically: = e0 ∗χK(x) + e1 ∗xK(x)](images/10761f34daab.webp)

If K were recursive, then χK, χK would be computable and f would be computable.

Since f is total (it also means it has a fixed point), by 2nd Recursion Theorem there is e∈ℕ s. t. φe= φf(e) (which is impossible this last one, but we assume it is):

![Formula, read automatically: →e∈K⇒f(e) = e0, so φe(e) ↓ ≠ φf(e)(e) = φe0(e) ↑](images/ec49fb5f1e21.webp)

![Formula, read automatically: →e∉K⇒f(e) = e1, so φe(e) ↑ ≠ φf(e)(e) = φe1(e) = 1 ↓](images/9291c6308794.webp)

there is a contradiction again because we assume K to be recursive.

Hence, K is not recursive.

\* K is not saturated

![Formula, read automatically: K= {x∈ℕ \| φx(x) ↓}](images/10538aa41b42.webp)

We want to show that there are e, e′ ∈N s. t.

![Formula, read automatically: φe= φe′ e∈K, e′ ∉K](images/908fd802cc64.webp)

\* Assume that there is e∈N s. t.

![Formula, read automatically: φe(x) = {0, if x= e ↑, otℎerwise](images/7731c30f45e7.webp)

then

![Formula, read automatically: - e∈K since φe(e) = 0 ↓](images/c6078b746094.webp)

- there exists e′ ∈ℕ, e′ ≠e s. t. φe= φe′

![Formula, read automatically: - e′ ∉K φe′(e′) = φe(e′) ↑](images/b18fa5fece0c.webp)

![Image on page 204, not described yet](images/20052bf282d4.webp)

\* We need to show that there exists e∈N s. t.

![Formula, read automatically: φe(x) = {0, if x= e ↑, otℎerwise](images/58feadfa80ab.webp)

(the notes here try to observe that there is an e0 s. t. φe0 = {(e0, e0)}, which I think is clear) We think of a possible program which checks if the input is the program itself, otherwise loop (this is called “quine” if you look in Wikipedia – where I also wrote more notes about the two recursion theorems, basically extending the notion of computable functions and writing the definition of our course).

In words, this theorem essentially proves the existence of such a program, considering it will match any input as its code with no problems.

![Image on page 204, not described yet](images/7c49430d9509.webp)

Formally, we define a function parametrized:

![Formula, read automatically: g(e, x) = {0, if x= e ↑, otℎerwise](images/164b8511b677.webp)

![Formula, read automatically: = μz. \|x−e\| computable](images/6b68f0b25412.webp)

By the smn-theorem, there is s: ℕ→ℕ total computable s.t.

![Formula, read automatically: φs(x)(y) = g(x, y) = {0, if x= e ↑, otℎerwise](images/9145c9e3bb95.webp)

since s is total computable, by the 2nd Recursion Theorem, there is e0 ∈N s. t. φe0 = φs(e0). Hence:

![Formula, read automatically: φe0(x) = φs(e0)(x) = g(e0, x)) = {0, if x= e0 ↑, otℎerwise](images/747d0129e08d.webp)

Observe that e0 ∈K and we also know that there are infinitely many indices for the same function. Thus,

![Formula, read automatically: let e≠e0 s. t. φe= φe0. Then φe(x) = φe0(x) ↑.](images/cd54db60aad2.webp)

So, e0 is the desired program and e∉K. Thus, K is not saturated.

Exercise: Random Numbers (from the 1st Lesson) →n∈ℕ is random if all programs producing n in output are “larger” than n

There were specifically two questions:

→ there are infinitely many random numbers → the property of being random is not decidable

Try again to solve this one:

→ size of a program? \|Pe\| = e (combinatorial, many programs computing the same function) → define n∈ℕ random if for all e∈ℕ s. t. φe(0) = n it holds e\> n (here we need 2nd Recursion Theorem)

Solution

It can be found here.

Exercise

Let f: ℕ→ℕ be a function and consider Bf= {e∈ℕ \| φe= f}

Are Bf, Bf recursive/r.e.?

1) f not computable

![Formula, read automatically: Bf= ∅, Bf= ℕ recursive (ℎence r. e. )](images/327fb5df60a1.webp)

2) f computable

![Formula, read automatically: Bf is saturated, Bf≠∅, Bf≠ℕ ⇒ by Rice, Bf and Bf not recursive](images/e97680cf94a5.webp)

Can it be r.e.? Yes, sometimes it is.

Suppose we have the always undefined function:

![Formula, read automatically: f= ∅ (f(x) ↑ ∀x)](images/ec585fc4ebe3.webp)

![Formula, read automatically: Bf= {e \| φe≠∅}](images/0e32534c99b3.webp)

![Formula, read automatically: = {e \| ∃x. φe(x) ↓}](images/326caa4a1331.webp)

![Image on page 206, not described yet](images/85e94207e23f.webp)

![Formula, read automatically: scBf(x) = 1(μw. H(x, (w)1, (w)2)](images/e751cbca658d.webp)

Complete solution (exercise completion and conclusions)

- More generally, if f= θ finite, take any total g such that θ⊆g g≠Bf, f: θ⊆g finite θ∈Bf⇒ by Rice-Shapiro, Bf is not r.e.
- If f is infinite

![Formula, read automatically: f∈Bf= {f} ∀θ⊆f, θ≠f, θ finite, θ∉Bf⇒Bf is not r.e.](images/713a347b0ec2.webp)

Also, Bf is not r.e.

- if f= ∅ then Bf is r.e. (because of what was said above)
- if f≠∅ then f≠, Bf= {f}, θ= ∅⊆f, θ∈Bf → by Rice-Shapiro, Bf is not r.e.

### 20 ENDING LESSONS – EXERCISES

#### 20.1 EXAM OF 19/01/2022

![Image on page 207, not described yet](images/4a5ce721759e.webp)

![Image on page 207, not described yet](images/f4a239d8edb9.webp)

On this exam just taken as an example, some comments in general (each exercise weights 8 points):

- this is the structure more or less
- you have to try to be as much precise as possible, taking nothing for granted or saying, “this is obvious”, says Baldan – try to articulate proofs and exercises

In case you are (masochist and insane) interested in the oral exam:

![Image on page 208, not described yet](images/f00a3dd3a4c2.webp)

![Image on page 208, not described yet](images/056c17e1a2cc.webp)

(a) We say A≤mB if there exists a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ, x∈A iff f(x) ∈B (∗) (b) We prove the counternominal, i.e. if A≤mB and B recursive, then A is recursive.

Assume B recursive, i.e.

![Formula, read automatically: χB(x) = {1, x∈B 0, otℎerwise is computable](images/fa88cbd5c22f.webp)

![Image on page 208, not described yet](images/7ac7f7b75717.webp)

observe that

![Formula, read automatically: χB(x) = {1, x∈A 0, otℎerwise 0, otℎerwise = {1, f(x) ∈B](images/8f233148ffa7.webp)

![Formula, read automatically: = χB(f(x))](images/4d791986d8d2.webp)

since χA is the composition of computable functions, it is computable ⇒A is recursive

```
(c) A is recursive ⇒A≤m{1}
```

If A is recursive, then

![Formula, read automatically: χA: ℕ→ℕ](images/55ad7377d93e.webp)

![Formula, read automatically: χA(x) = {1, x∈A 0, otℎerwise](images/5f8fd54d4348.webp)

![Formula, read automatically: = χB(x)](images/dcffe3c5c54b.webp)

is computable and total

![Formula, read automatically: x∈A iff χA(x) = 1 iff χA(x) ∈{1}](images/e5d1881ba13e.webp)

```
hence χA is the reduction function for A≤m{1}
```

Extra question: Does the converse hold?

A≤m{1} then A is recursive

Yes, since {1} is finite, hence it is recursive.

*Alternatively*: let f: ℕ→ℕ be the reduction function for A≤m{1}.

Then, ∀x

![Formula, read automatically: x∈A iff f(x) = {1} iff f(x) = 1](images/9bed1f9adc5a.webp)

thus

![Formula, read automatically: χA(x) = sg(\|f(x) −1\|) = {1, if f(x) = 1 0, otℎerwise 0, otℎerwise= {1, x∈A](images/6a53c29c8431.webp)

![Image on page 209, not described yet](images/03c67facec42.webp)

Idea (bruteforce one (1 = diagonalization) – more elegant one (2))

![Image on page 209, not described yet](images/67785a38cc1d.webp)

![Formula, read automatically: g(x) = { φy(x) + 1, if x= 3y for some y and φy(x) ↓ 0, if (x= 3y for some y and φy(x) ↑) or x≠3y ∀y](images/baac1fe821ee.webp)

![Image on page 209, not described yet](images/81917044f3ae.webp)

Note that g is:

→ total → not computable since ∀y, φy(3y) ≠g(3y)

![Formula, read automatically: - if φy(3y) ↓ then g(3y) = φy(3y) + 1 - if φy(3y) ↑ then g(3y) = 0](images/1d10d61abf0e.webp)

→ there are infinitely many x s. t. g(x) = g(x+ 1)

![Formula, read automatically: ∀y if x= 3y+ 1](images/d2fa7c829201.webp)

neither x nor x+ 1 are multiples of 3, hence g(x) = g(x+ 1) = 0 by construction.

(Trying the same argument with multiples of 2 can work – but actually, it’s easier to define the function but more difficult to prove it correct, since it would require showing the function differs each time from an even number of arguments – arguably more difficult to prove)

2) alternative solution

Can I use χK? (characteristic function of the halting set)

![Image on page 210, not described yet](images/0d24d3496bb3.webp)

![Image on page 210, not described yet](images/422b7921de78.webp)

Observation:

Let f: N→N be a function s.t. cod(f) = {0,1} and there is d∈ℕ s.t. ∀x\> d, f(x) ≠f(x+ 1)

![Image on page 210, not described yet](images/b298f93d1f1b.webp)

![Image on page 210, not described yet](images/ddce7bf986d5.webp)

Then, f is computable.

In fact, let:

![Formula, read automatically: f(x) = vx x≤d and vd= 0](images/70f3b3f205d5.webp)

(assuming it stops until a point and then it will start alternating) and define g: ℕ→ℕ by primitive recursion:

![Formula, read automatically: {g(y+ 1) = sg(g(y)) computable g(0) = 0](images/251948514428.webp)

then

![Formula, read automatically: f(x) = ∏sg(\|x−i\|) ∗vi+ g(x −. d) d−1 i=0](images/a66d00e6eee4.webp)

computable.

(trick we used for all the finite functions is to use the productory; the sign function tells us “I want to find exactly x” and then, one multiplies by the right value, subtracting the upper bound)

Hence, the desired function in the exercise can be f= χK

- χK total
- χK non-computable
- ∀d, ∃x≥d s. t. χK(x) = χK(x+ 1) (otherwise, it would be computable)

Again, a diagonalization argument – there are infinitely many inputs and there will always be fixed points such that you can’t possibly compute them all, so the condition x≤d will totally hold, but not effectively)

![Formula, read automatically: ⇒{x∈ℕ \| χK(x) = χK(x+ 1)} is infinite](images/86f25c39b23d.webp)

![Image on page 211, not described yet](images/d945754fa2f7.webp)

Conjecture:

Being quasi-total means it has to be defined on an infinite number of inputs (because it is undefined on a finite number of inputs); because of this, it is not r.e. since you can’t write the semicharacteristic function – the complement will be undefined on an infinite number of inputs; on the complement, again for same conclusion on normal set, it is not r.e.

![Formula, read automatically: A not r. e. A not r. e.](images/d60fbe33cb92.webp)

A is saturated:

![Formula, read automatically: A = {x∈ℕ \| φx∈A}](images/080d5dac286d.webp)

![Formula, read automatically: A= {f \| f is quasi total} = {f \| dom(f) finite}](images/39ced0d1ce0f.webp)

- A is not r.e.

Observe that id∈A since dom(id) = ℕ and so dom(id) = ℕ= ∅ is finite and for all θ⊆id, θ finite, θ∉ A (so, we’re saying this is not quasi-total), since dom(θ) is finite ⇒dom(θ) infinite.

Hence, A is not r.e., by Rice-Shapiro.

![Formula, read automatically: \* A is not r.e. (A= {f \| f not quasi−total} = {f \| dom(f) infinite}](images/943f5a83673f.webp)

note that id∉A and θ= ∅⊆id finite and θ∈A since dom(θ) = ∅= ℕ infinite.

Hence, by Rice-Shapiro, A is not r.e.

(Professor suggests to not proceed by reduction, given you would have to prove Rice-Shapiro again, definitely making the proof longer)

![Image on page 211, not described yet](images/068d881a919d.webp)

Conjecture: B is r.e., not recursive ⇒B not r.e. (otherwise, B recursive) and thus B not recursive.

- B is r.e.

![Image on page 211, not described yet](images/9b79861202d1.webp)

In fact

![Formula, read automatically: scB(x) = 1(μ(z, y, t). (S(x, z, y, t) ∧y\> 2x)))](images/9d6346b66896.webp)

![Formula, read automatically: = 1(μ(z, d, t). (S(x, z, 2x+ 1 + d, t))](images/553555012b5a.webp)

![Formula, read automatically: = 1(μw. S(x, (w)1, 2x+ 1 + (w)2, (w)3))](images/648bf932d76a.webp)

![Formula, read automatically: = 1(μw. \|XS(x, (w)1, 2x+ 1 + (w)2, (w)3) −1\|)](images/bcbcd8e0c23a.webp)

computable, hence B is r.e.

- B is not recursive

We should that K≤mB we need a total computable function f: ℕ→ℕ s. t. x∈K iff S(x) ∈B

![Image on page 212, not described yet](images/6a178f874bf2.webp)

define

![Formula, read automatically: g(x, z) = {z, x∈K ↑, otℎerwise](images/7fd31f2305e6.webp)

![Formula, read automatically: = z∗scK(x)](images/d0541244ba83.webp)

hence, g is computable.

By the smn-theorem, there is s: ℕ→ℕ total and computable s.t. ∀x, z

![Formula, read automatically: φs(x)(z) = g(x, z) = {z, if x∈K ↑, otℎerwise](images/a1a6d40c4ba1.webp)

We claim that s is the reduction function for K≤mB.

![Formula, read automatically: - if x∈K then s(x) ∈B.](images/b105479f09f1.webp)

![Formula, read automatically: Let x∈K. Then, φs(x)(z) = z ∀z](images/163d6636442a.webp)

![Formula, read automatically: hence φS(x)(2s(x) + 1) = 2s(x) + 1 \> 2s(x)](images/d5ffb002e5f6.webp)

![Formula, read automatically: thus s(x) ∈B](images/ae4e620a6a1a.webp)

![Formula, read automatically: - if x∉K then s(x) ∉B](images/3c08392e361b.webp)

![Formula, read automatically: Let x∉K. Hence φS(x)(z) ↑ ∀z](images/cff595e4ccc7.webp)

Thus we have ES(x) = ∅, hence there is no y∈ES(x) s. t. y\> 2S(x) hence S(x) ∉B

Consequently, B is not recursive.

Since B is r.e. and not recursive, then B not r.e. (otherwise, if B, B r.e. we would have B recursive). In turn, this implies that B not recursive.

\* Extra question (not part of the exam)

![Formula, read automatically: If B= {x∈N \| ∃y\> 2x. y∈Ex} saturated?](images/7a9c17cccf54.webp)

Apparently, it is not since it “refers to x in the property”. Let’s prove it by showing that there are

![Formula, read automatically: e∈B e′ ∉B witℎ φe= φe′](images/4796cc611237.webp)

We show that there is e∈ℕ s. t.

![Formula, read automatically: φe(x) = 2e+ 1](images/4bc2fac3d3ae.webp)

Define:

![Formula, read automatically: g(n, x) = 2n+ 1](images/a02a4e0905c0.webp)

computable, hence by smn-theorem about there is s: ℕ→ℕ total and computable s. t. ∀n, x:

![Formula, read automatically: φs(n)(x) = g(n, x) = 2n+ 1](images/816e634aa7b6.webp)

Since s is total and computable, there is e∈ℕ s. t.

![Formula, read automatically: φS(e) = φe](images/e19a7a7db54e.webp)

Thus

![Formula, read automatically: φe(x) = φS(e)(x) = 2e+ 1](images/ad87221a74f4.webp)

Hence

![Formula, read automatically: e∈B since 2e+ 1 ∈Ee](images/07193f4bafa1.webp)

![Image on page 213, not described yet](images/c634d50dca9f.webp)

Now, there are infinitely many indexes for φe, thus we can take e′ ∈N, e′ \> e s. t. φe= φe′.

Note that Ee′ = Ee= {2e+ 1} and 2e+ 1 \< 2e′ thus e′ ∉B.

Summing up, e, e′ ∈N, e∈B, e′ ∉B, φe= φe′ ⇒B is not saturated

#### 20.2 VARIOUS EXERCISES SOLVED (1/2)

Exercise

Given f: ℕ→ℕ a fixed function and define Bf= {e∈ℕ \| φe= f}. Classify this set from the point of view of recursiveness

Solution

The set Bf is saturated, because Bf= {e∈ℕ \| φe∈Bf}, Bf= {f}

We have two cases:

1) f is not computable, so Bf= ∅, Bf= ℕ recursive

2) f is computable

We are using Rice-Shapiro in this case:

- Bf is not r.e.

2.a) if f is finite, f= θ. Let g be a total function s. t. f⊆g.

![Image on page 213, not described yet](images/e864c3b0169b.webp)

We are assuming it is a finite function and then we take another function defined in the same points the other one is defined, only on a subset of points, like you see in figure.

Then, we have g∉Bf and f= θ⊆g and f∈Bf (so, we define a finite subfunction which is in the set, the function is not in there – this holds when the function is finite, otherwise we use the other part of Rice-Shapiro).

hence by Rice-Shapiro, Bf not r.e. (hence not recursive) 2.b) if f is not finite, not that f∈Bf and ∀θ⊆f, θ finite, θ∉Bf then Bf not r.e. by Rice-Shapiro (hence, Bf not recursive)

- Bf is not r.e.

Again we have two cases

![Formula, read automatically: 1) f= ∅ (f(x) ↑∀x)](images/231614a5299b.webp)

Bf is r.e. since e∈Bf iff there is some input φe(x) ↓ hence scBf(e) = 1(μ(x, t). H(e, x, t)) =

![Formula, read automatically: 1(μw. H(e, (w)1, (w)2)](images/a249f12343c7.webp)

(hence, we look for a single point on which the program terminates in t steps, then characterizing it with the encoding in tuples).

This is computable, hence Bf is r.e.

![Formula, read automatically: 2) f≠∅](images/2c7527241bad.webp)

Bf is not r.e by Rice-Shapiro, f∈Bf and θ= ∅⊆f, θ∉Bf hence θ∈Bf hence by Rice-Shapiro, Bf is not r.e.

Exercise

Show that gcd: ℕ2 →ℕ, defined as:

gcd(x, y) = greatest common divisor of x and y is computable (primitive recursive)

Solution

Define:

![Formula, read automatically: gcd(x, y) = max z . z divisor of x and z divisor of y](images/683476258c4e.webp)

This can be expressed as rm(x, z) = 0 for "z divisor of x" and rm(z, y) = 0 for "z divisor of y".

![Formula, read automatically: = max z≤min(x, y) . (rm(x, z) + rm(z, y) = 0](images/5cf8acd4be4d.webp)

(we know that this is bounded, given there exists a minimum in order to find the largest value) What we would want is to find a minimum value subtracted to the bound to find the right value:

![Image on page 214, not described yet](images/7f5c0a79b190.webp)

![Formula, read automatically: = min(x, y) −(μw≤min(x, y) . (z= min(x, y) −w∧rm(z, x) + rm(z, y) = 0))](images/b10db2a8b535.webp)

![Formula, read automatically: = min(x, y) −(μw≤min(x, y) . (rm(min(x, y) −w, x) + rm(min(x, y) −w, y)) = 0](images/300c5f307bf9.webp)

![Image on page 214, not described yet](images/94e10cf7e67c.webp)

![Image on page 214, not described yet](images/c06a4c6a269a.webp)

![Image on page 214, not described yet](images/4e4e3acf26aa.webp)

hence gcd is primitive recursive.

Exercise

Show there are m, n∈N such that

![Formula, read automatically: 1) φn= φn+1](images/9c9d5a9579b1.webp)

![Formula, read automatically: 2) φm≠φm+1](images/a188494136e0.webp)

Solution (We just need to apply the Second Recursion Theorem, observing that at least in one case, the program behavior won’t change, and this happens for the successor).

1) Observe that s(n) = n+ 1 is total and computable, hence by the second recursion theorem, there is n∈

![Formula, read automatically: N, φn= φs(n) = φn+1](images/f3b3787b0080.webp)

2) (one can just try to negate here) if it were that ∀m, φm= φm+1 then inductively φ0 = φ1 = φ2 = φ3 = ⋯ i.e. all computable unary functions would be the same and this is not the case (e.g. 1≠succ) Exercise

Define the class of PR and using only the definition show that

![Formula, read automatically: max2: N→N, max2(x) = max(2, x) is PR](images/129b058a023c.webp)

Two ways:

1) Rebuild max

Define the sum by primitive recursion:

![Formula, read automatically: sum (x+ y)](images/3545f9446414.webp)

![Formula, read automatically: {x+ (y+ 1) = (x+ y) + 1 x+ 0 = x](images/bc4b2b9fa7c1.webp)

Then, define the predecessor by primitive recursion:

![Formula, read automatically: predecessor y−.1](images/c00ab283e9a0.webp)

![Formula, read automatically: {y+ 1−.1 = y 0−.1 = 0](images/7e7f63829646.webp)

Then, define the difference by primitive recursion:

![Formula, read automatically: difference x−.y](images/06a6c45f1e13.webp)

![Formula, read automatically: {x−.(y+ 1) = (x−.y)−.1 x−.0 = x](images/40e736dbe5a2.webp)

![Formula, read automatically: max max(x, y) = x+ (y−. x)](images/5de45b5ea59d.webp)

![Formula, read automatically: max2(x) = max(2, x) = max(((0 + 1) + 1), x)](images/a941a3cf11a2.webp)

2) Define what you really need

![Formula, read automatically: max2(0) = 2](images/ec591ecd55ae.webp)

![Formula, read automatically: max2(y+ 1) = {y+ 1, if y\> 0 = y+ 1 + sg(y) 2, if y= 0](images/bb1391ffe247.webp)

sum as above

![Formula, read automatically: sg(y)](images/8b70c54d3a8e.webp)

![Formula, read automatically: {sg(y+ 1) = 0 sg(0) = 1](images/b26a51d4b11b.webp)

3) An even faster way: if you consider 2 as 2 = 1 + 1 you can write:

![Formula, read automatically: {max2(y+ 1) = max1(y) + 1 max2(0) = 2](images/1d45f4176695.webp)

![Formula, read automatically: max1 = max(1, y)](images/28bb37ce5c3d.webp)

![Formula, read automatically: {max1(y+ 1) = y+ 1 max1(0) = 1](images/08171da38a68.webp)

Exercise

![Formula, read automatically: 1) A= {x \| φx(x) = x2}](images/8b696b2d4f63.webp)

![Formula, read automatically: 2) B= {x \| φx(y) = y2 for infinitely many y′s}](images/43008fe175f2.webp)

Questions:

1) Classify A, B according to recursiveness

2) Are A, B saturated?

(1) Conjecture A r.e. and not recursive → A not r.e. (hence not recursive)

#### -  A r.e.

![Formula, read automatically: scA(x) = 1(μz. \|φx(x) −x2\|) = 1(μz. \|ΨU(x, x) −x2\|)](images/07bc5883dd07.webp)

![Image on page 216, not described yet](images/a22944a36ffa.webp)

computable → A r.e.

#### -  A is not recursive

Define a function over itself: when it terminates, it will always work and then use the reduction from the halting problem.

![Image on page 217, not described yet](images/2f627b7bca65.webp)

define

![Formula, read automatically: g(x, y) = 1(φx(x)) ∗y2 = 1(ΨU(x, x)) ∗y2 = {y2, if φx(x) ↓ ↑, otℎerwise](images/3682085916bc.webp)

computable, hence by the smn-theorem, there is s: N→N total and computable s.t.

![Formula, read automatically: φs(x)(y) = g(x, y) = {y2, φx(x) ↓ ↑, otℎerwise](images/606c5cee111b.webp)

and s is the reduction function for K≤mA.

#### -  if x∈K then φs(x) = y2 ∀y,  hence in particular φs(x)(s(x)) = (s(x))2 → s(x) ∈A

#### -  if x∉K then φs(x)(y) ↑∀y, hence φs(x)(s(x)) ≠(s(x))2 → s(x) ∉A

hence K≤mA and since K not recursive, A is not recursive 2)

![Formula, read automatically: 2.a) Is A= {x \| φx(x) = x2} saturated?](images/4c12f6540db2.webp)

![Formula, read automatically: No, it’s not. Let e∈N s. t. φe(x) = {e2, if x= e ↑, otℎerwise](images/568fe0c3139b.webp)

In fact define

![Formula, read automatically: g(z, x) = {z2, if x= z ↑, otℎerwise= z2. μw. \|x−z\|](images/d41cc1d4d53d.webp)

![Image on page 217, not described yet](images/0323f2cb77c9.webp)

computable. By the smn-theorem, there exists s: ℕ→ℕ total computable function s.t.

![Formula, read automatically: φs(x) = g(z, x) = {z2, if x= z ↑, otℎerwise](images/2a672d2646f5.webp)

By the 2nd recursion theorem, there is e∈ℕ s. t. φe= φs(e)

![Formula, read automatically: φe(x) = φs(e)(x) = g(e, x) = {e2, if x= e ↑, otℎerwise](images/a61006dfab39.webp)

Given this:

![Formula, read automatically: - e∈A (since φe(e) = e2) - let e′ ≠e s. t. φe= φe′ φe′(e′) = φe(e′) ↑≠e′2 ⇒e′ ∉A](images/6bbb9f8ea72e.webp)

So, A is not saturated.

![Formula, read automatically: 2.b) Is B = {x \|φx(y) = y2 for infinitely many y′s} saturated?](images/c9d9d5c3394c.webp)

B is saturated, infact

![Formula, read automatically: B = {x \| φx∈B}](images/c642f9e292e9.webp)

![Formula, read automatically: with B= {f \| f(y) = y2 for infinitely many y′s}](images/e666711fd88a.webp)

conjecture: B, B not r.e. (hence not recursive)

- B is not r.e.

Let f: N→N, f(y) = y2 then f∈B (since {y \| f(y) = y2} = N infinite)

![Formula, read automatically: for all θ⊆f, θ finite, {y \| θ(y) = y2} = dom(θ) finite→θ∉B](images/34c4d6d7b24a.webp)

hence, by Rice-Shapiro, B not r.e.

- B is not r.e.

Note that f as defined above f∉B and θ= ∅⊆f, θ∈B hence, by Rice-Shapiro, B is not r.e.

#### 20.3 VARIOUS EXERCISES SOLVED (2/2)

Exercise

```
Classify from the point of view of recursiveness set A= {x∈ℕ | Wx⊆Ex}
```

Solution

- A is saturated

![Formula, read automatically: A = {x \| φx∈A} A= {f \| dom(f) ⊆cod(f)}](images/fb148caee544.webp)

- A is not r.e.

![Formula, read automatically: Observe 1∉A, dom(1) ⊈cod(1)](images/1b23f2702830.webp)

![Image on page 218, not described yet](images/3187136caba4.webp)

![Formula, read automatically: but θ= ∅⊆1 and θ∈A](images/5eabdfb8354b.webp)

hence A is not r.e. by Rice-Shapiro.

- A is not r.e.

![Formula, read automatically: Take pred(x) = x −. 1](images/ba876ff04e88.webp)

![Formula, read automatically: dom(pred) = cod(pred) = N](images/4aed32db70aa.webp)

![Formula, read automatically: hence pred∈A→pred∉A](images/1c3223e9245b.webp)

but if you take θ⊆pred

![Formula, read automatically: θ(x) = {0, x≤1 ↑, otℎerwise](images/4de6aeef741b.webp)

![Formula, read automatically: dom(θ) = {0,1} ⊈cod(θ) = {0}](images/8899414d5997.webp)

![Formula, read automatically: hence θ∉A→θ∈A](images/bf1de8585c8f.webp)

Therefore, by Rice-Shapiro, A not r.e. (hence A not recursive)

Exercise

Call f: ℕ→ℕ injective if ∀x, y∈dom(f) f(x) = f(y) tℎen x= y

![Image on page 219, not described yet](images/0beb3a12f709.webp)

![Formula, read automatically: A= {x \| φx is injective}](images/9d639d5d3c10.webp)

![Image on page 219, not described yet](images/9e4cd1226bc4.webp)

![Image on page 219, not described yet](images/7222830e6a30.webp)

Conjecture: A r.e., not recursive → A not r.e. (hence not recursive)

- A is r.e.

![Formula, read automatically: scA(x) = look for y, z s. t. φx(y) = φx(z)](images/688291d822b9.webp)

![Formula, read automatically: = 1(μ(y, z, t, v). S(x, y, v, t) ∧S(x, z, v, t))](images/95aa7cfd5d57.webp)

![Image on page 219, not described yet](images/3d0ae0a25cb4.webp)

![Formula, read automatically: = 1(μw. S(x, (w)1, (w)4, (w)3) ∧S(x, (w)2, (w)4, (w)3) ∧(w)1 ≠(w)2)](images/288b8d1d1866.webp)

![Formula, read automatically: = 1(μw. S(x, (w)1, (w)4, (w)3) ∧S(x, (w)1 + 1 + (w)2, (w)4, (w)3))](images/84f7f49c8cc9.webp)

computable → A r.e.

- A not recursive (1st possibility)

Reduction K≤mA define

![Image on page 219, not described yet](images/c1bb2d73d874.webp)

![Formula, read automatically: x∈K x∉K](images/3922432a98ca.webp)

![Formula, read automatically: = scK(x) computable](images/f83b270e35e7.webp)

By the smn-theorem, there is s: ℕ→ℕ total computable such that ∀x

![Formula, read automatically: φs(x)(y) = g(x, y) = {1, if x∈K ↑, otℎerwise](images/a30e57beced0.webp)

Now s is the reduction function for K≤mA

- if x∈K then φs(x)(y) = 1 ∀y ℎence φs(x) = 1∈A and thus s(x) ∈A
- if x∉K then φs(x)(y) = ↑ ∀y ℎence φs(x) = ∅∉A and thus s(x) ∉A

Since K≤A and K not recursive then A not recursive.

(2nd possibility)

Observe that A is saturated and not trivial:

- if e1 is s.t. φe1 = 1 then e1 ∈A≠∅
- if e2 is s.t. φe0 = ∅ then e0 ∉A≠N by Rice’s theorem A not recursive.

Exercise

Say f: N→N is monotone if f is total and ∀x, y∈ℕ if x≤y tℎen f(x) ≤f(y)

Question

Is there a monotone non-computable function?

Consider

![Formula, read automatically: f(x) = {φx(x) + 1, if φx(x) ↓ 0, otℎerwise](images/8755ed45e057.webp)

we know that it is total and not computable.

We can plot the function considering points where function exists and others where it doesn’t. So, anyway, it will stop when defined having only a finite number of points where the sum is finite again.

![Image on page 220, not described yet](images/90f281da5ae7.webp)

![Formula, read automatically: Define g(x) = ∑ f(y) y\<x](images/e0127458912a.webp)

- total

![Formula, read automatically: - not computable ∀x g(x) ≠φx(x)](images/904690cf0860.webp)

![Formula, read automatically: ➔ φx(x) ↓ g(x) = ∑ f(y) ≥f(x) = φx(x) + 1 →g(x) \> φx(x) y≤x](images/027511d1966b.webp)

![Formula, read automatically: ➔ φx(x) ↑ g(x) ↑ ≠ φx(x)](images/424e1656ca99.webp)

![Formula, read automatically: → g is monotone, ∀x, y x≤y](images/321039b5fafa.webp)

![Formula, read automatically: g(x) = ∑f(z) ≤∑f(z) + ∑f(z) = ∑f(z) = g(y) z≤x z≤x x\<z≤y z≤y](images/92eb02ea190c.webp)

- Alternative solution

![Formula, read automatically: g: ℕ→ℕ](images/bd2fe20112ab.webp)

![Formula, read automatically: g(x) = {x+ 1, if φx(x) ↓and φx(x) ≠x+ 1 x, otℎerwise (if φx(x) = x+ 1 or φx(x) ↑)](images/a073a304dbae.webp)

- g total
- g not computable ∀x φx(x) ≠g(x)

![Formula, read automatically: • if φx(x) ↓ {φx(x) ≠x+ 1 tℎen g(x) = x+ 1 ≠φx(x) φx(x) = x+ 1 tℎen g(x) = x≠φx(x)](images/a154bdb3399a.webp)

![Formula, read automatically: • if φx(x) ↑ tℎen g(x) ↓ ≠φx(x)](images/13cac3c80e06.webp)

![Image on page 221, not described yet](images/87a674fa5f95.webp)

![Formula, read automatically: - g is monotone ∀x, y x\< y](images/913cbb31d258.webp)

![Formula, read automatically: g(x) ≤x+ 1 ≤y≤g(y)](images/947a83cab065.webp)

Even simpler

![Formula, read automatically: g(x) = {x+ 1, if φx(x) ↓ x, otℎerwise](images/0f3d13ffeae1.webp)

- total and monotone
- not computable

![Formula, read automatically: χK(x) = g(x)−.x= {1, if φx(x) ↓ 0, otℎerwise](images/b8583dd8d2ab.webp)

If g were computable then χK, composition of computable function would be computable →g not computable.

Exercise

Is there a total computable function f: ℕ→ℕ s. t. g(x) = ∑ f(x) y≤x is computable?

Solution

![Formula, read automatically: No: f(x) = g(x+ 1) −. g(x) = ∑ f(y)−. ∑ f(y) y\<x y\<x+1](images/7c5e7a4da6dd.webp)

(f(0) + f(1) + ⋯f(x)) −(f(0) + ⋯+ f(x−1)) = f(x) this is what the sum is doing hence, if g were computable, also f would be computable, by composition.

What about the case in which f is not total?

![Formula, read automatically: f(x) = { ↑, if x= 0 χK(x), if x\> 0 not computable (exercise)](images/61ec1ed05372.webp)

![Formula, read automatically: g(x) = ∑f(x) = {0, if x= 0 y\<x ↑, otℎerwise](images/386b7c1e807d.webp)

![Formula, read automatically: = μz. x computable](images/d6163dea1382.webp)

Exercise

Show that there is x∈N s. t. φx(y) = x −. y

Solution

State precisely the Second Recursion Theorem and define g(x, y) = x −. y computable

By the smn-theorem, g(x, y) = φs(x)(y) for s: N→N total computable and using the 2nd recursion theorem there is x0 s. t. φx0 = φs(x0)

![Formula, read automatically: φx0(y) = φs(x0)(y) = g(x0, y) = x0−.y](images/f6388e64a7d3.webp)

#### 20.4 SOLUTION OF THE EXERCISE ON RANDOM NUMBERS

There is a video explaining that on Moodle of this year; for convenience, I’ll put this year, commented if possible.

The informal way if having a number n∈ℕ which is random if for every program which outputs n, P is larger than n show that

- there are infinitely many random numbers
- the property of being random is undecidable

Formal view

- program size \|Pe\| = e
- n∈ℕ is random if for all programs e∈ℕ s. t. φe(0) = n it holds e\> n

1) there are infinitely many random numbers

Recall that each computable function is computed by infinitely many programs. Hence, for each k∈ℕ

![Formula, read automatically: there is e1 \< e2 \< ⋯ek s. t. φei= ∅ i= 1, … k](images/c18d461d13ae.webp)

![Formula, read automatically: \|{φi(0) \| i≤ek∧ φi(0) ↓} \| ≤ek−k](images/87af88bc7759.webp)

hence there are at least k numbers n≤ek which can’t be generated by programs e\< n → these numbers are random. Since this holds for every k, there are infinitely many random numbers.

![Formula, read automatically: 2) R= {n \| n is random} is not recursive](images/0bef300fdd72.webp)

Assume R to be recursive, i.e.

![Formula, read automatically: χR(n) = {1, if n∈R 0, otℎerwise](images/4f8bbe7ebdb6.webp)

Define:

![Formula, read automatically: g(n, x) = least random number\> n= μz . z∈R and z\> n= n+ μz. (n+ 1 + z∈R)](images/16bce2263860.webp)

computable.

By the smn-theorem, there is s: ℕ→ℕ total and computable s. t. g(n, x) = φs(n)(x)

![Image on page 223, not described yet](images/b14f9e2c85a6.webp)

By the 2nd recursion theorem there is n0 ∈N s. t. φn0 = φs(n0)

![Formula, read automatically: φn0(0) = φs(n0)(0) = g(n0, 0) = (least random number\> n0)](images/fca859e80422.webp)

hence n0 generates a random number \> n0, contradiction!

⇒R not recursive

Note R is r.e.

![Formula, read automatically: scR(n) = 1(μt. ⋁S(e, 0, n, t)) computable n e=0](images/60d7524873c4.webp)

![Image on page 223, not described yet](images/499bf230cae7.webp)

→R is not r.e.

### 21 TUTORING LESSONS 2023-2024

This year tutoring lessons were recorded and can all be found here.

#### 21.1 TUTORING 1: PRIMITIVE RECURSION EXERCISES

![Formula, read automatically: isqrt(x) = ⌊√x⌋](images/1e2006ca93e4.webp)

![Formula, read automatically: x= 25 \|√25\| = \|5\| = 5](images/d8480a734118.webp)

Note: This is based on this one exam (2nd appeal of 2022-2023 present on MEGA)

![Image on page 224, not described yet](images/98eb481ce285.webp)

1)

![Image on page 224, not described yet](images/27bffc5bcbd8.webp)

This is based for primitive recursive functions (recursion, but kinda limited).

![Formula, read automatically: Z(x) = 0](images/0c583d087f46.webp)

![Formula, read automatically: S(x) = x+ 1](images/233d9451b1fc.webp)

![Formula, read automatically: x1, x2, xn→N](images/fff9a4e1ed30.webp)

This is the partial recursion (defined for zero and successor; every value depends on the previous one, because it’s defined by induction):

![Formula, read automatically: f(x⃗, 0) = ⋯](images/fb86cbec3500.webp)

![Formula, read automatically: f(x⃗, y+ 1) = ⋯](images/994aaaa1646c.webp)

We want to write ⌊√x⌋ with primitive recursive functions. The square root function mathematically can be defined as: y= √x , y2 = x. We want to find the y value eventually and do to that we use minimalisation (in this case it’s not unbounded, so there is no finite number of steps).

Is there a way to bound values of y?

![Formula, read automatically: Let’s say x= 24, y= 0, y2 = 0, y= 1, y2 = 1 … . y= 4, y2 = 16 \< 24, y= 5, y2 = 25 \> 24](images/b7eeb9ea14b6.webp)

We know √x≤x because we’re working with positive values. We search every value until we find x. We think for example, x= 25, y= 5.

We observe that when x changes, y does too.

![Formula, read automatically: x= 23, y= 4](images/da7b50a406fe.webp)

![Formula, read automatically: x= 24, y= 4](images/34a9826fdb41.webp)

![Formula, read automatically: x= 25, y= 5](images/86b1055c25f1.webp)

![Formula, read automatically: x= 26, y= 5](images/6444b38e516a.webp)

To bound the search for y, consider the relationship between y and x. As x changes, y changes as well. When x increases, y also increases, and vice versa. We want to see what happens after the current y. For example, (y+ 1)2 = 25 (the same for 4 for 25 and 5 for 36). So, because it’s recursive, the square root it’s between y2 and (y+ 1)2.

Essentially, we need to cover a case y2 ≤x\< (y+ 1)2. In this case, you can see that (y+ 1)2 changes when y changes. So, the square root is between y2 and (y+ 1)2. This means we need to find a y where y2 is less than or equal to x, but (y+ 1)2 is greater than x.

So, we want to prove:

![Formula, read automatically: (y+ 1)2 \> x](images/9d9b826c246b.webp)

![Formula, read automatically: (y+ 1) = x→{0 (y+ 1)2 ≤x, x0 otℎerwise}](images/aacb0ec4a8cc.webp)

To formally define the isqrt function, we can use minimalization. The minimalization process finds the smallest y such that (y+ 1)2 is greater than x. This can be expressed as:

![Formula, read automatically: isqrt(x) = μy\< x+ 1. ((y+ 1)2 \> x)](images/7e300c9b11b6.webp)

Another step is introducing the negated sign function, so sg which allows us to turn this condition into a binary value (1 for true and 0 for false).

So, by using the negated sign function within the minimalization operator, you are effectively searching for the smallest y for which the condition (y+ 1)2 \> x becomes true, and this condition ensures that you find the largest y such that y2 is less than or equal to x, which is the definition of the isqrt function. To combine everything properly:

![Formula, read automatically: isqrt(x) = μy\< x+ 1. sg((y+ 1)2 \> x)](images/efc99b7f8348.webp)

One can use division and we can assume they’re defined to use “You can define primitive recursiveness…”, for example:

(y+ 1)2 \> x (so, not the square root of x) x (y+1)2 \< 1 (so, the result of square root exists and is less than 1) div(x, (y+ 1)2) (we use this to check if result is less than 1)

We don’t need to use directly primitive recursion, but bounded minimalisation implies there is always a finite number which implies “everything is defined ≥ than the bound”.

So, we write:

![Formula, read automatically: f(x, y) →f(x, 0) = x](images/c9ab63154440.webp)

![Formula, read automatically: f(x, y+ 1) = { f(x, y) if f(x, y) ≠x, y if(y+ 1)2 \> x, x otℎerwise}](images/d70d128c2c44.webp)

(so, base case simply means x, the second case is “we didn’t find the square root yet”, the third one is just x with no root found).

To define with bounded minimalisation, we write:

![Formula, read automatically: isqrt(x) = f(x, x)](images/38b57f375145.webp)

(You're essentially saying, "Let y be x in the function f." This is equivalent to saying you're looking for the value of f when y is x)

To assure to handle all cases for composition and make sure everything is computable, we use:

![Formula, read automatically: f(x, y) = sg(x−f(x, y)) + sg(x−f(x, y)) ∗(y∗sg((y+ 1)2 −x) + x∗sg((y+ 1)2 −x))](images/43a95d847df8.webp)

(so, the sign function is just there to mean “binary variable” on the difference if it holds or not, while the negated sign does the same with opposite values. The middle product ensures that the function returns the value of y, while the last part does the opposite, so just checks if we have found the right root yet).

2)

![Image on page 226, not described yet](images/93b78924b721.webp)

![Formula, read automatically: lp biggest prime divisor, Px x−tℎ prime](images/261d161d83ef.webp)

The problem is that we’re using minimalisation. We need to find, given Px\< x, a number y s. t. y\< Py\< x. So, we note that minimizing to maintain the property of primes, such that x is always bigger than x, so:

![Formula, read automatically: μi\< x. (… )](images/e91ad6f6cbde.webp)

With

![Formula, read automatically: y= x−i](images/24b7b76d2d8e.webp)

![Formula, read automatically: Py divide x](images/dc16cee8f727.webp)

This approach explicitly checks the prime divisors of x starting from px, then px−1, and so on, stopping at the first prime divisor found.

We use the remainder function to obtain the prime number to check if x is divisible by the prime number Py. When the remainder is zero, it means Py divides x.

![Formula, read automatically: rem(x, Py) = 0](images/08c9c7eb5147.webp)

This is the case for minimalisation needed and it happens. Thanks to this, as soon as we find the number, it simply stops. So, we’re looking for:

![Formula, read automatically: x= μi\< x. rem(x, Px−1)](images/5991f854b290.webp)

(note Px−1 = P(x−1) so this is a function call). Everything is defined for P by recursion (this is crucial for the approach because you need a way to generate prime numbers and ensure that they are available for the minimalization process):

![Formula, read automatically: P(x−μi\< x. rem(x, Px−1))](images/6e52aa98a403.webp)

Again, we use the sign to flip and obtain 1/0 for the edge cases, so:

![Formula, read automatically: lp(x) = P(x−μi\< x. rem(x, Px−1)) −sg(x−1)](images/efb0d8fd6a6e.webp)

Actually, the program P is defined for the recursive case, so x−i is the subscript; a proper form is:

![Formula, read automatically: lp(x) = Px−i(x)(x−μi\< x. rem(x, Px−1)) −sg(x−1)](images/af331649a2f4.webp)

The official solution counts the prime divisors, restricting the search for all the prime numbers (defines a function for counting these). Then, simply consider the cases where the count is zero and when the length is not, so using a negated sign function. This is as follows:

![Image on page 227, not described yet](images/eec6531698e9.webp)

Alternatively, a similar idea to the one we used is checking explicitly by recursion the prime divisors of x:

![Image on page 227, not described yet](images/beb8c5feb6f3.webp)

This way, we define the smaller i(x) as an existing value (hence, minimalisation) of the possibility (binary combination) of finding a prime number respecting this property by recursion dividing each time (hence, the division as said, but also the negated sign).

![Image on page 227, not described yet](images/dedcb650f173.webp)

![Image on page 227, not described yet](images/b8821a462565.webp)

Give the definition of 2n:N→N, proving that this is primitive recursive. This exercise is based on the one above. So, define (thanks to zero and successor function):

![Formula, read automatically: double(0) = 0](images/8ae2658dea51.webp)

double(n+ 1) = s(s(double(n))) (doubling the value of 2n, correctly stating this is equivalent of multiplying by 2)

![Formula, read automatically: 20 = s(z, 0)](images/5e795a7f248c.webp)

![Formula, read automatically: 2n+1 = double(2n)](images/1edfec087947.webp)

We need to decompose the function in natural terms. Specifically, 20 = 1, 2n+1 = 2 ∗2n

The basic building blocks for primitive recursive functions include:

1. Zero function (Z(x)): Z(x) = 0 for all x.

2. Successor function (S(x)): S(x) = x + 1 for all x.

3. Projection functions (Proj(x, i)): Proj(x, i) = x\[i\] for all x and for each natural number i

The right solution is simply multiplying continuously by 2 recursively.

![Image on page 228, not described yet](images/4801980b1bb4.webp)

![Image on page 228, not described yet](images/2179bb618a64.webp)

We define the basic functions:

- 0

![Formula, read automatically: 2 = 0 - n+1 0+1 n+1+1 n 2 = { 2 = 0, = 2 + 1}](images/0e81a1e46f2d.webp)

![Image on page 228, not described yet](images/fbf8f0275a82.webp)

Again: given the basic operations, we know we’re dividing, so it can be a good idea to use the remainder function for the division by 2 and then probably the negated sign one to check if the division correctly holds and gives a result.

![Image on page 228, not described yet](images/7896a27b0f4e.webp)

![Image on page 228, not described yet](images/d3d891e472ca.webp)

![Image on page 228, not described yet](images/d722c5509ab9.webp)

![Formula, read automatically: A= {2n−1 \|n∈N}](images/50d6d68d4726.webp)

![Formula, read automatically: XA(x) = {1 if x∈A, 0 otℎerwise}](images/19f115e6665b.webp)

We first define a primitive recursive function for A, something like:

![Formula, read automatically: f(0) = 1](images/629d0210f8b3.webp)

![Formula, read automatically: f(2y) = 1 for y\> 0](images/b9a064ecb0a4.webp)

More generally, given this is defined over n values, we observe a(n) ∈N, so the function is defined as follows:

![Formula, read automatically: a(0) = 0, a(n+ 1) = 2 ∗a(n) + 1](images/c897b0220923.webp)

given for the last part this is formalizing 2n= 2 ∗a(n) and adding one to form the recursive case.

One can possibly define a function which simply checks if we find exactly the ntℎ value needed to prove this property (sign/negated sign, here we use this one to immediately discard if we don’t find the right value) and simply check if the recursive value is different from the one before, this way proving the recursion to be consistent.

![Image on page 229, not described yet](images/b33fc0a9196a.webp)

#### 21.2 TUTORING 2: EXERCISES ON DIAGONALIZATION AND PARTIAL RECURSIVE FUNCTIONS

We have the set of partial recursive functions R which has composition/primitive recursion and zero/successor/transfer function.

Also the set R0 has all of this but also in unbounded in n. So, R0 ⊆⊇ ? R∩Tot

It would be nice to have minimalisation in two ways, so:

C= R, R→C→R. We start with something total, and we end with something total, which is the minimalisation.

1 (x⃗, μt, jpn(x⃗, t)) ∈R0 (we need to recall this one, which allows us to define a vector of values which can CP be minimized and be bounded definitely)

The general idea is to use step by step with f−1(y) = μx. f(x) = y.

So the idea is creating a function in C and showing via inverse this is also in C.

The idea for diagonalization is creating something that is total but shown as not computable. We want to:

f(x) = f(x+ 1) → find a function which has the property of an infinite amount not computable, but total What we’re saying is: there exists a number φn which is different from the other inputs, and it’s taken to show not computability.

Take something like: 0 = 0 ≠φn(2) 0 0 ….

![Formula, read automatically: 0, if rem(x, 3) ≠2 0, if φx−3 ↑and rem(x, 3) = 0 2 φx−3 + 2, otℎerwise](images/b6a5206a697b.webp)

![Formula, read automatically: f(x) =](images/0810c40349a6.webp)

![Formula, read automatically: { 2](images/63732e876623.webp)

![Formula, read automatically: φx−3(x) = ↑0 and y, for y+ 1 2](images/681c478dc62a.webp)

![Formula, read automatically: f(3n) = f(3n+ 1) = 0](images/a5ee12000923.webp)

We’re simply saying: “we want to make the input different over a specific value”.

- The function is designed so that when x is a multiple of 3 (3n), f(x) is set to 0, making it distinct.
- This distinct value (0) for input x= 3n is used to demonstrate non-computability.

The general concept is to create a function with certain inputs (in this case, multiples of 3) that are distinctly different from the rest. These distinct inputs are chosen in such a way that their behavior showcases non-computability.

It's a clever use of diagonalization to introduce distinctness into the function, making it appear noncomputable while ensuring its total definition.

f total non computable, img(f) = {2n \| n∈N} ⇔ (1) non computable, (2) total (easy), (3) f(x) needs to be a power of 2.

![Formula, read automatically: f(x) = { 2 (any value power of 2 anyway), , if φx(x) ↑ 2, if φx(x) ↓≠2 4, ifφx(x) ↓= 2](images/053bd9971e84.webp)

![Formula, read automatically: →img(f) ⊆{2n\|n∈N}](images/ab25e949b00b.webp)

![Formula, read automatically: →img(f) = {2n\|n∈N}](images/8a229f404b7d.webp)

![Formula, read automatically: 2n≠φn(x), φx(x) = n](images/188c8ab7ab55.webp)

![Formula, read automatically: 2n= n](images/a084caa35d17.webp)

![Formula, read automatically: 1 2 4](images/32fe985f0ff0.webp)

The values in the image grow faster and are different from each other: 0 , 1 , 2 , etc. This distinctness and the non-computable nature of f make it challenging to list or generate the entire image of f.

The exercise defines f(x) based on the behavior of φx(x), which is the computation of a function indexed by x on input x. If φx(x) does not halt, f(x) is set to 2. If φx(x) halts but doesn't equal 2, f(x) is set to 2^n, where n is the value of φx(x). If ϕ\_x(x) equals 2, f(x) is set to 4.

Exercise f not computable, total, g(x) = ∏ f(x) y\<x computable.

![Formula, read automatically: (E.g. f(0), f(1), f(2) … not computable, f(0) ∗f(1), f(0) ∗f(1) ∗f(2) computable)](images/8639bb5930e4.webp)

![Formula, read automatically: g(x)](images/f0c453b9b2ec.webp)

Say for example: g(x−1) = f(x)

![Formula, read automatically: f(0) = 0 →f(x) = { 0, if φx−1(x) ↑ 0, ifx\< 0 φx−1(x) + 1, otℎerwise](images/9bd470c0904f.webp)

The key element related to diagonalization is the use of the expression φx−1(x) in the definition of f(x). This expression represents the computation or evaluation of a function indexed by x−1 on input x. Specifically, it represents the behavior of some program φ indexed by x−1 when given the input x.

The use of diagonalization is a critical part of the definition. It ensures that f(x) is different from any computable function. This is achieved by defining f(x) in a way that depends on whether the program φx−1(x) halts or not. The fact that it includes a condition for when the program halts (adding 1 to the result) and when it doesn't (remaining 0) is what makes f(x) non-computable.

#### 21.3 TUTORING 3: SMN-THEOREM EXERCISES

The smn-theorem allows us to partially apply arguments to function.

The formal definition is:

![Formula, read automatically: ∀ m, n≥1, ∃s∶Nm+1 →N s. t. ∀e∈N, x∈Nm, y∈Nn](images/6b896ba3cb99.webp)

You get a function s total and computable

![Formula, read automatically: \|Ws(x)\| = 2x](images/ac03c4f78c05.webp)

![Formula, read automatically: \|Es(x)\| = x](images/0a8f9eceb984.webp)

Usually, we can think a function with two arguments, something like

![Formula, read automatically: f(x, y) = {qt(2, y), y\< 2x ↑ otℎerwise](images/d4a6e3e417a1.webp)

Remember to be able to handle edge cases (e.g. when y holds a value, being careful it is \< 2x). Let’s try to limit ourselves to the first x values. Let’s try to define “something for all x”, which in this case might be the quotient function. This should work as follows:

2x 2 = x for the y part inside f(x, y) and the function becomes 2x−1 = x−1 2

The smn-theorem will give us, by construction:

![Formula, read automatically: S(x)(y) = f(x, y)](images/3105fc24060d.webp)

By construction we have:

![Formula, read automatically: \|Ws(x)\| = \|{y \|f(x, y) ↓}\|= \|{y \| y\< 2x}\| = 2x](images/da0a0fea731f.webp)

![Formula, read automatically: \|Es(x)\| = \|{qt(2, y) \|y\< 2x}\|= \|{z \| z\< x}\| = x](images/decde21b1504.webp)

Exercise S function total and computable, with

![Formula, read automatically: Ws(x,y) = {z \| x∗z= y}](images/c7e0a95f84ce.webp)

There is no condition the co-domain.

We can define a function on three arguments in which we can bound all values here.

![Formula, read automatically: f(x, y, z) = {0, if x∗z= y ↑, otℎerwise](images/8de10a815b9b.webp)

In this case, one can also try to take the definition by cases with partial recursion. It also uses unbounded minimalisation. We’re not defining a specific w value, but just to get to our condition.

![Formula, read automatically: μw. (x∗z −. y) + (y −. x∗z)](images/84c26b2a9704.webp)

Let’s give another example to define unbounded minimalisation:

![Formula, read automatically: g(x) = {2x, if x mod 3 = 1 = 2x+ μw. rm(3, x) ↑, otℎerwise](images/386f16abe019.webp)

Now for a slightly different function:

![Formula, read automatically: g(x) = {2x, if x mod 3 = 1 x, if x mod 2 = 0 ↑, otℎerwise = x∗sg(rm(2, x)) + 2x(rm(2, x) ∗eq(… ) + μw (rm(2, x) ∗sg(eq… )](images/e64f9a60e7df.webp)

![Formula, read automatically: x if mod 2 = 0 2x ifx mod 2 ≠ 0 otℎerwise 0 and x mod 3 = 1](images/c86621dafa6e.webp)

Exercise

![Formula, read automatically: Ws(x) = P (even numbers; in otℎer words {2n \| n∈N}](images/e73d8553b5fb.webp)

![Formula, read automatically: \|Es(x)\| = 2x](images/27f10a540206.webp)

![Formula, read automatically: f(x) = {rm(2x, y 2), if rm(2, y) = 0 ↑, otℎerwise](images/5dd099ed6640.webp)

We want to consider y can be an even number and we want to consider all cases in which is defined for y and \< 2x. What we want to achieve:

![Formula, read automatically: y even⇒ y= 2n ∀n, 2 = 2n y 2 = n ∀n](images/208532fb189a.webp)

We use the remainder to actually limit (thinking of a function plot) “all the possibilities to have it under 2x).

![Formula, read automatically: WS(x) = {y \|rm(2, y) = 0 and x≠0} = {y \| y even} = P](images/e2e9df08c360.webp)

![Formula, read automatically: \|ES(x)\| = {\|m, n (y 2 , 2x−1)\| y} = \|{m, n(m, 2x−1)\|n} = \|{m\| m≤2x−1}\| = 2x](images/462fd1530499.webp)

We use m, n just because we want to reach values over the codomain.

#### 21.4 TUTORING 4: R.E. SETS

We want to show the following is r.e.

![Formula, read automatically: A= {x∈N \| \|Wx\| ≥2}](images/29f84ae0093b.webp)

We define the set A, which is the set of functions in which the domain is ≥2:

![Formula, read automatically: A= {f \| \|dom(f)\| ≥2}](images/6c2ebcc3102a.webp)

We’re saying that is A is saturated, then it is r.e., which means A= {x \| φx∈A}. Given it’s a finite property, the set is r.e., so A is not r.e.

We prove the program halts in t steps in two inputs (x, y), so we give a program H halting in those steps and the computation over an hypothetical z, which we minimize S(x, y, z, t). We’re minimizing all the values at the same time, searching for the minimum after t steps on the w tuple.

![Formula, read automatically: scA(x) = μw. sg(H(x, (w)1, (w)2) ∗H(x, (w)3, (w)4))](images/b87f786e79ac.webp)

We minimize for 0, that’s why we use the negated sign function, so we get:

![Formula, read automatically: = μw. sg(H(x, (w)1, (w)2) ∗H(x, (w)3, (w)4))](images/daf5dccb6f85.webp)

We want to show the following is r.e.

![Formula, read automatically: A= {x∈N \| Wx≤Ex} = {x \| φx∈A}](images/c3365ee40742.webp)

![Formula, read automatically: A = {f \| dom(f) ⊆cod(f)} saturated⇒not recursive](images/773319bc742e.webp)

In words: decide if a set is recursive or not depends on the nature of domain/codomain and possible reductions over the characteristic function of the halting problem K, which is not recursive.

![Formula, read automatically: K≤A x∈K⇔f(x) ∈A⇒A not r.e.](images/054724572f92.webp)

A≤K → A is r.e.

![Formula, read automatically: x∈K (φx(x) ↑) ⇔g(x) ∈A Wg(x) ≤Eg(x)](images/ac9d6d5d4d0f.webp)

We are looking for an index, so this is the smn-theorem, which is ℎ(x, y) →φg(x)(y)

![Formula, read automatically: ℎ(x, y) = { y, ¬H(x, x, y) y+ 1, otℎerwise](images/2696f46ebdc4.webp)

The point is that it differs “on at least one index”:

![Formula, read automatically: φx(x) \[0 1 2 n\]](images/5fd1136e51d4.webp)

![Formula, read automatically: Wg(x) = N](images/219112214467.webp)

![Formula, read automatically: Eg(x) = N∖{m}](images/bfa197e8f984.webp)

and eventually we get an index n which was computed by the original program.

![Formula, read automatically: φx(x) ↑ ⇒ Wg(x) ⊆Eg(x)](images/52d15f1296b1.webp)

- φx(x) ↑ ⇒H(x, x, y) always finite

![Formula, read automatically: ⇒ℎ(x, y) = φg(x)(y) = y](images/3aabb47b83dc.webp)

![Formula, read automatically: Wg(x) = N⊆N= Eg(x)](images/8ab5f918899b.webp)

![Formula, read automatically: - φx(x) ↓ ⇒Wg(x)⊈ Eg(x)](images/53dc39838310.webp)

![Formula, read automatically: ∃m ∀m≥n, H(x, x, m)](images/20564af3017c.webp)

![Formula, read automatically: Wℎ(x) = N](images/d46f96f731ad.webp)

![Formula, read automatically: Eg(x) = {0 ≤j≤n+ 1} ∪{z+ 1 \| z≥n}](images/c4bc896fd036.webp)

![Formula, read automatically: n∈Wg(x), n∉Eg(x)](images/639922a94538.webp)

We want to know if the following is recursive or not (spoiler: it’s not)

![Formula, read automatically: A= {x∈N \| Wx∩Ex= ∅}](images/3859999127a8.webp)

In a less fancy way, we can write:

![Formula, read automatically: A= {f \| dom(f) ∩cod(f) = ∅} A= {x∈N \| φx∈A}](images/763f69187db9.webp)

If we can prove i.e. A is r.e., A won’t be r.e (and viceversa holds).

![Formula, read automatically: scA(x) = 1(μw. H(x, y, t) ∧S(x, z, y, t))](images/99908fc79169.webp)

also written, using the encoding in tuples,

![Formula, read automatically: scA(x) = 1(μw. H(x, (w)1, (w)2) ∧S(x, (w)3, (w)4, t))](images/0f9570fcc5b2.webp)

![Formula, read automatically: if ∃y s. t. then y∈Wx and s. t. y∈Ex](images/cc71626e6bc3.webp)

![Formula, read automatically: ⇒y∈Wx∩Ex⇒Wx∩Ex≠0](images/a247f7c39795.webp)

⇒A is r. e. and so A is not recursive and is not r.e.

#### 21.5 TUTORING 5: R.E. SETS AND REDUCTION

We want to know if the set is recursive/r.e. (this exercise is from the exam of last year):

B non empty set, finite, A= {x \| Ex∩B≠0}

The set is not recursive, because the codomain intersected with x is not defined.

![Formula, read automatically: A= {f \| cod(f) ∩B≠0}](images/e60b6d9ec214.webp)

![Formula, read automatically: A= {x \| φx∈A}](images/61f2c159b8c8.webp)

Using Rice’s theorem, the set is not recursive.

We can also use an index b∈B having g(x) = b= φb(x), e∈ A, A≠0

We give the empty function, which always diverges ℎ(x) ↑. φe= ℎ, e1 ∉A, A≠N.

Now: the set A is not recursive. We want to understand if it is r.e, for example checking if x is in the set.

Proving it is r.e., we show the semi-characteristic function, searching for a specific value:

![Formula, read automatically: scA(x) = μz(…)](images/f2e387f21763.webp)

There’s gotta be an element in the intersection: y∈Ex and y∈B. We use the function if another one halts in a number of steps H and S, computed on the same value (which has as a first argument the function computed, specifically the index, on which input

![Formula, read automatically: φx(w) = y](images/b194fc88f97d.webp)

![Formula, read automatically: S(x, w, y, t)](images/4b765f1906c0.webp)

Use the problem conditions: given the set is finite, we use the conditions in our search to find eventually some elements (for example (y= b1) ∨(y= b2) ∨… (y= bn). We use w as a tuple of three elements

![Formula, read automatically: (ℎ= (z, y, t)](images/28e445e0aa93.webp)

![Formula, read automatically: scA(x) = 1(μw. S(x, (w)1y, (w)3) ∧(y∈B))](images/4376c65bb51f.webp)

This will terminate “if there is such y”. We put the 1 because the semicharacteristic function has to return 1. Given there is semicharacteristic function, A is r.e.

We need to think still about A. This is not recursive. Also it is not r.e., then A would be recursive, but it is not. Starting from finite and total, we have everything done.

Other exercise:

f total computable, A= {x \| x∈f(Wx) ∪Ex (where f(Wx) can mean that, having a set B, f(B) = {f(y) \| y∈B})

We cannot apply Rice theorem, given there are not only domain and codomain, but also x.

Let’s start from the definition: x∈f(Wx) ∨x∈Ex and so it is computable as a search.

We rewrite the condition simplifying bit by bit:

![Formula, read automatically: x∈{f(y) \| y∈Wx}](images/8c9335239842.webp)

![Formula, read automatically: x= f(y) ∧y∈Wx](images/16f0a71ad5a3.webp)

So, the function would be computable step by step.

Consider something that gives x in output, so x∈Ex, with φx(z) = x

We want the function x to stop with input z with t steps, so S(x, z, x, t).

The function will stop eventually, so y∈Wx, given x is total, so φx(y) ↓, so H(x, y, t). Again, w represents a tuple. We check the y (so, the third element in tuple, given w= (z, t, y), halting effectively in t steps over the search of y.

![Formula, read automatically: scA(x) = 1(μw. S(x, (w)1, x, (w)2) ∨((x= f((w)3)) ∧H(x, (w)3, (w)2))](images/94d08c4e342e.webp)

The set is r.e.; we don’t know if it is recursive or not. We ask then about the complement of A, so A. If is it not r.e., we use a reduction or use Rice-Shapiro.

We assume the function is computable x= f(y), and we use an index e such that f= φe, in this way

![Formula, read automatically: φe(y) = x.](images/dab5403bd9ce.webp)

We know A not r.e., so C not r.e. know C≤A. This way x∈C⇔s(x) ∈A.

There is a function which returns the index of another function, which is in this case φs(x)(y), which uses the smn-theorem. So, there is a function of two arguments which exists, call it s, ∃s total computable s. t. φs(x)(y) = g(x, y). To represent it, we use the negation of K, so negation of the halting set, which is K. If x∈K it means that φx(x) ↑ ⇒s(x) ∈A⇔s(x) ∉Es(x) ∧s(x) ∉f(Ws(x)).

The idea is Es(x) = Ws(x) = ∅. So x∉K (so x∈K), we have φx(x) ↓ ⇒s(x) ∈A

This says s(x) ∈f(Ws(x)) ∪Es(x). The idea is Es(x) = N, so it does not compute when undefined, otherwise there is a function which is defined for all natural numbers (so, identity function).

![Formula, read automatically: g(x, y) = {↑, φx(x) ↑ y, φx(x) ↓= {y, if φx(x) ↓ = sck(x) ↑, otℎerwise](images/36bb4d5dc071.webp)

The other condition s(x) ∈A⇒φx(x) ↑ is not so easy to treat and does not make us conclude anything special. Given the function is defined and it is 1 as a value, we will get y∗scK(x).

φs(x) can converge and φx(x) ↓x∈K= y otherwise diverges and φx(x) ↑, x∈K=↑, proving this is the actual reduction function.

If the function is in the complement set, it is not in the other and we want to understand if it is in the union

![Formula, read automatically: or not. So, x∈A, x∉A, ¬(x∈f(Wx) ∪Ex), x∉f(Wx) ∧x∉Ex](images/61c68b2edae1.webp)

The search “will never end”: μy. φx(y) = x, ∀y, φx(y) ↑or φx(y) ≠x

Other exercise:

A = {x \| φx total}. Is this recursive/r.e. and also the complement.

We get the set of computable functions A= {f \| f total} and we have A = {x \| φx∈A}. Because of Rice, this is not recursive. To show it is total, we would need to do it on every possible input.

Again, we use reduction.

![Formula, read automatically: K ≤mA](images/d600b9b34664.webp)

![Formula, read automatically: x∈K⇔s(x) ∈A](images/0d614f4e9225.webp)

![Formula, read automatically: φs(x) = g(x, y) = {0, ¬H(x, x, y) ↑, otℎerwise= μw. H(x, x, y)](images/71a72dbdbf66.webp)

by smn-theorem

![Formula, read automatically: x∈K, φx(x) ↑ ⇒s(x) ∈A, φs(x) total](images/981329899ed6.webp)

![Formula, read automatically: x∉K (x∈K) ⇒s(x) ∉A, φs(x) not total and↑after some point](images/fe55f8e0dfa6.webp)

The deduction from the first of the two hypotheses is that the function does not halt and when it does, there is an element only after some point t0, so ¬H(x, x, y) and H(x, x, t0) and so g(x, y) ↑.

(This is only the first direction: A is not r.e.)

For the complement, we want to understand if the set does or does not halt form some input and the idea is to leverage then A not r.e, because the search requires ∀ steps ¬H(… ).

Again, we use as a reduction K≤mA, so:

- x∈K, φx(x) ↑s(x) ∈A, φs(x) ↑ always undefined

![Formula, read automatically: - x∈K, φx(x) ↓, s(x) ∈A, φs(x) ↓ total](images/de0fd25be97f.webp)

![Formula, read automatically: And so g(x, y) = scK(x).](images/0820ac1c7bfe.webp)

Consider also, then if A is r.e., also A is r.e., then both are recursive. In all other combinations, they will not be recursive.

#### 21.6 TUTORING 6: R.E./RICE-SHAPIRO EXERCISES

We start from this exercise asked by the audience:

![Image on page 238, not described yet](images/bb7472bf1ebd.webp)

If we use bounded minimalization, there will always be an answer (correct bound) for the set:

![Formula, read automatically: μw\< x2. z\> 1 ∧x= yz](images/fbd86086ab3d.webp)

w

Considering: y\< x, z\< x and we see z= rem(x, w) and y= x

Substituting x= yz+2 to have only mathematical operations, we have:

![Formula, read automatically: = μw\< x2](images/7057a62c6a27.webp)

![Formula, read automatically: x= (w rem(x,w)+2 x)](images/16668dbd2f0f.webp)

![Formula, read automatically: \|x−(w rem(x,w)+2\| x)](images/bba97ab30c00.webp)

The important part is that we are trying to find an encoding such that there is only one value which can be found.

Given we are looking for it, we define:

![Formula, read automatically: sg(x2 −(w rem(x,w)+2) x)](images/5354c4938b99.webp)

This approach above it is linear logic, this following one is mathematic:

![Formula, read automatically: f(x, z) = x−μz≤x. ¬(x= y2)](images/e8b5849dc143.webp)

![Formula, read automatically: g(x) = x−μz≤x. sg(f(x, z+ 2))](images/f413cbbb23da.webp)

![Image on page 238, not described yet](images/86ab902523b1.webp)

We define, given f is computable, we say Af is r.e.

We write the semicharacteristic function as follows:

![Formula, read automatically: scA(y) = {1, if ∃x. φ(x, f(x)) −y ↑, otℎerwise](images/6919a7816a2f.webp)

![Formula, read automatically: = 1(μx. π(x, f(x) = y)](images/a2aba4b0a825.webp)

Trying the proof on the other side:

![Image on page 238, not described yet](images/7226345618d1.webp)

![Image on page 238, not described yet](images/c00096c3230c.webp)

Af is r.e. ⇒f computable

![Formula, read automatically: f(x) = y⇔π(x, y) ∈Af](images/2837b3182cb3.webp)

→ search y -→ compute scA(π(x, y)) → if it halts, return y

The search can actually be phrased like (index of function, input of the function, how many steps and take the first component

![Formula, read automatically: f(x) = μw. H(e, π(x, (w)1), (w)2)1](images/fb38c04a5cc9.webp)

![Image on page 239, not described yet](images/db0ad38333fe.webp)

![Image on page 239, not described yet](images/80dc5309e412.webp)

scA computable and there exists e s.t. φe= scA

![Image on page 239, not described yet](images/ee061caee595.webp)

The set is saturated, hence this is not recursive. Specifically:

![Formula, read automatically: A= {f \| dom(f) ∪cod(f) = N} with A = {x∈N \| φx∈A}](images/c402bb360002.webp)

A saturated ⇒ not recursive

Idea: This is not r.e. and we need to look at the complement

![Formula, read automatically: A= {x∈N \| Wx∪Ex≠N }](images/2ad90c9ff94a.webp)

![Formula, read automatically: →∃y∉Wx∪Ex⇒y∉Wx∧y∉Ex](images/c083f9bd4615.webp)

![Formula, read automatically: A is r.e. ⇒∀f (f∈A⇔∃θ⊆f, θ finite, θ∈A)](images/d8e7bb24b7d2.webp)

![Formula, read automatically: 1) ∃f∉A∧θ⊆f, θ finite, θ∈A](images/eda63a937041.webp)

![Formula, read automatically: 2) ∃f∈A, ∀θ⊆f, θ finite, θ∉A](images/e63e3b31c786.webp)

Case 1 does not work: f∉A, θ⊆f→∃y∈dom(f) ∧y∉cod(f)

Let’s try with the second case:

![Formula, read automatically: f∈A, θ⊆f, dom(f) ∪cod(f) = N, wℎere dom(f) is infinite, wℎile dom(θ) is finite](images/448fac705804.webp)

![Formula, read automatically: Let f= id, dom(f) = N⇒dom(f) ∪cod(f) = N⇒f∈A](images/dd2dab0d50e8.webp)

![Formula, read automatically: Consider θ⊆f, θ finite⇒dom(θ) finite, cod(θ) finite⇒dom(θ) ∪cod(θ) finite≠N⇒θ∉A](images/5b86912f6c6b.webp)

Let’s prove it for all conditions for the second part.

![Formula, read automatically: f∉A (f∈A) θ⊆f, θ finite, θ∈A](images/b62d396928d2.webp)

![Formula, read automatically: f= id∈A](images/ca98d0119013.webp)

We use the empty function, θ= ∅ (a function which “as much undefined as possible”), θ∈A and so by Rice-Shapiro, this is not r.e.

![Image on page 240, not described yet](images/387fd81665be.webp)

We argue this is not r.e. and we will use Rice-Shapiro. A r.e., θ= ∅

#### 21.7 TUTORING 7: R.E. AND REDUCTIONS

Consider:

![Formula, read automatically: f(x) = {φx(x) + 1, φy(y) ↓∀y≤x 0, otℎerwise](images/750a245d36e9.webp)

To be complete, this can be written as μw. (sg(x, x, (w)1, (w)2) ∗sg(1 −x)) (not necessary) So, the reasoning would be:

![Formula, read automatically: x= 0 φ0(0) ↓](images/2bbed7742e89.webp)

![Formula, read automatically: x= 1 φ0(0) ↓ ∧ φ1(1)](images/440c005aab9e.webp)

![Formula, read automatically: x= 2 φ0(0) ↓ ∧ φ1(1) ∧ φ2(2)](images/38ed22851987.webp)

![Formula, read automatically: Let i s. t. φj(i) ↓∀j\< i and φi(i) ↑ and you can write:](images/00d8f4670be6.webp)

![Formula, read automatically: f(x) = {φx(x) + 1, if x\< i 0, otℎerwise](images/fed056b80cee.webp)

Consider the reduction K≤mB

![Formula, read automatically: x∈K⇔f(x) ∈B](images/3276b6e68076.webp)

This can be used say with B= {x \| φx inc} which means y\< z in dom(φx) and φx(y) \< φx(z)

![Formula, read automatically: f(x) = {y, if ¬H(x, x, y) 0, otℎerwise](images/74569c31456a.webp)

Is there a total computable function f such that D= {x∈ℕ \| f(x) ≠φx(x)} is finite?

We can see it as:

![Formula, read automatically: f(x) = { an, if x= xn a1, if x= x1 2, if x= x2 … φx(x), otℎerwise](images/9d5e074938bd.webp)

With ai≠φx(x) because it’s built to be different from every value.

We have two functions f, g total and computable and find

![Formula, read automatically: f(x) ≠φx(x) ∀x∈K](images/6a496770a6fd.webp)

![Formula, read automatically: g(x) ≠φx(x) ∀x∉K](images/5fda6a335bbe.webp)

Consider f= φe and f(e) ≠φe(e) and so f cannot be computable. When f(e) ↑ it means f∈K and so f(e) diverges, because f is total.

For g(e) ↓ ≠φe(e) ↑e∉K g(x) ↓∀x∈K⇒g any total function f almost total f(x) ↑ f(x) ↑ only if x∈D finite

![Formula, read automatically: A= {x \| φx almost total}](images/f48b3bceeff2.webp)

![Formula, read automatically: A saturated so you ℎave A= {x \| φx almost total} = {x \| φx∈A}](images/9c239d8b950e.webp)

By Rice-Shapiro:

- A is not r.e. because id∈A but θ= ∅∉A.

![Formula, read automatically: A= {x \| φx not almost total} = {x \| φx(y) ↑for infinite y}](images/f9f331d9e370.webp)

- A is not r.e.

![Formula, read automatically: id∈A, θ finite⊆id→infinite y, θ(y) ↑ ⇒θ∈A](images/49490bbd2280.webp)

#### 21.8 TUTORING 8: ALL KINDS OF EXERCISES

Let’s try to define the following function by primitive recursion:

![Formula, read automatically: And(x, y)](images/416bce0752f8.webp)

![Formula, read automatically: And(0,0) = 0, And(0,1) = 0, And(1,0) = 0, And(1,1) = 1](images/318acd4119b7.webp)

We can define:

![Formula, read automatically: {And(x, y+ 1) = x And(x, 0) = 0](images/49bd5041d5d5.webp)

Underlying, there would be two functions, as follows:

![Formula, read automatically: {f(x+ 1) = 0 and {g(x+ 1) = 1 f(0) = 0 g(0) = 0](images/a1ccbbeee1fd.webp)

We can take for example the least power of two, then representing it as a set:

![Formula, read automatically: lsPow2(x) = χA= μy](images/909568ce3604.webp)

![Formula, read automatically: A= {2y \| y∈ℕ}](images/aac3f15b4ee7.webp)

It depends on the value you are trying to bound upon, consider:

![Formula, read automatically: x= 2y\< 2x](images/e2c8df8c7041.webp)

![Formula, read automatically: 1 20 \< 21 2 21 \< 22 4 22 \< 23](images/a228654698b4.webp)

![Formula, read automatically: Consider \|2y−x\| is 0 if 2y= x, 1 ≠0 if 2y≠x.](images/00a82e7423e8.webp)

We can also have μy\< x \|2y−x\| which can be seen as y if 2y= x→1, x if no y→0

So, to consider all cases, we also subtract the value we are looking for, which is x and it becomes, using the sign function.

![Formula, read automatically: χA= sg\|(μy\< x) ∗\|2y−x\|) −x or also sg(x −. μy\< x∗\|2y−x\|)](images/494e28cc3160.webp)

Is the function:

![Formula, read automatically: f(x) = {φx(x+ 1) + 1, if φx(x+ 1) ↓ 0, otℎerwise](images/24e06f26fc12.webp)

computable?

Nope, because it’s a basic diagonalization argument; consider for instance function ℎ(x) = f and by usual diagonalization ℎ(x+ 1) = f(x) ≠φx(x+ 1) and also f(x+ 1) ≠φx+1(x)

Define a total non-computable function f s.t. f(x) ≠φx(x) on a single x.

![Formula, read automatically: f(x) = {φx(x), ifx≠x0 y0, x= x0](images/b9505ef17298.webp)

Considering y0 = φx(y0). Also define:

![Formula, read automatically: f(x) = {y0, if φx(x) ↓ ∧x= x0 φx(x), if φx(x) ↓ ∧x≠x0 g(x), if φx(x) ↑](images/726eb72f4bd5.webp)

(so, a diagonalization argument)

### 22 MANY SOLVED EXERCISES WITH FULL COMMENTARY

Premise

The exercises solved here are carefully revised, often with professor solution, other times from old tutors, other times solved by me and revised as precisely as possible, both in notation and writing. Here, many more exercises were added looking at past exams, so this can serve as a complement to the good “exercises.pdf” given by the professor.

Here, many exercises were either solved thanks to old tutorings or translated from Italian solutions (mostly complete). Some exercises solved by the old tutor until 21/22 are present (just enter with @unipd mail) here (with full tutoring lessons and solved exercises). Tutorings of 23/24 are instead present here.

All sections and subsections are named following the same names in the Moodle PDF subsections. Given the overall quality of this file and a single person behind of it, I think you would not complain anyway.

#### 22.1 URM MACHINES

Note: this one is for partial exams. Useful to understand how to use induction, not for much else.

![Image on page 243, not described yet](images/a47db68f7a79.webp)

![Image on page 243, not described yet](images/4552d7db9ea8.webp)

![Image on page 243, not described yet](images/db8aef7adbd9.webp)

![Image on page 244, not described yet](images/95a292a109a1.webp)

![Image on page 244, not described yet](images/29df4190359a.webp)

![Image on page 245, not described yet](images/ef6893ac97df.webp)

Reading the text carefully, it seems the only difference present is a jump only when a certain condition happens: this is intended, as jump and successor are replaced with a new instruction which increments a register only if something happens. This can also be encoded as a jump to a subroutine which actually combines the full jump/successor instruction all in one.

Let’s check this one by one:

- C⊆C′: trivial, as every single instruction of C can be easily encoded in the other, simply not using JI(m, n, t). This can be alternatively encoded as a jump to a subroutine which combines, as said, both jump and successor

![Formula, read automatically: i1: S(m)](images/8379a74eb580.webp)

![Formula, read automatically: i1 + 1: J(m, n, t)](images/86f4dd8d6f2b.webp)

- C′ ⊆C: as they both contain the same instruction length, given they’re both close under composition and primitive recursion, the jump will make us intuitively “stay under the C class”, simply by replacing the next instruction with another jump. Because the successor function is defined, this can be easily encoded with the new jump instruction, so instead of having Ij: S(n),

![Formula, read automatically: you can have Ij: JI(n, n, j+ 1).](images/3894207caa32.webp)

![Image on page 246, not described yet](images/12f5dd985b4f.webp)

Any URM∗ machine can be simulated by a standard URM machine. To do this, we simply replace each JS(m, n, t) instruction with the following sequence of instructions:

![Formula, read automatically: J(m, n, l)](images/3d0b3e8f6503.webp)

![Formula, read automatically: S(m)](images/2e9b823a32ff.webp)

![Formula, read automatically: J(l, t, t)](images/8f09ab31f63e.webp)

Or even simply:

![Formula, read automatically: J(m, n, t)](images/43147aae9959.webp)

![Formula, read automatically: S(m)](images/8d279801b946.webp)

This sequence of instructions will compare the contents of registers m and n, and if they coincide, it will jump to instruction t. Otherwise, it will increment the mtℎ register and continue with the next instruction.

Therefore, any function that can be computed by a URM∗ machine can also be computed by a standard URM machine.

The inclusion is not strict, because while you can somehow make the jump, you cannot make the successor, because you will have to both modify the content of register and then moving to next instruction; we can make the first one, but not the second one. So, URM∗ cannot properly encode URM.

![Image on page 246, not described yet](images/d38628553a58.webp)

![Image on page 246, not described yet](images/5317628745fc.webp)

![Image on page 247, not described yet](images/6f46e2f60f2f.webp)

![Image on page 247, not described yet](images/328110835b2e.webp)

![Image on page 247, not described yet](images/839fa31ca68b.webp)

![Image on page 248, not described yet](images/cb4236273217.webp)

![Image on page 248, not described yet](images/e3dfc74b39d2.webp)

Let’s make this exercise discussing the usual two-way implication.

- Let’s start considering C′ ⊆C, which tries to encode the new URM machine, call it URMAC inside the normal URM. The addition can be easily replaced by a jump to the next instruction in which we are trying to reach the successor of m and for the first value possible after the sum.

We consider replacing A(m, n) with jump to the following subroutine, where x is the following index yet to be reached by computation:

![Formula, read automatically: SUB: J(n, x, i+ 1)](images/12c0f0de11f3.webp)

![Formula, read automatically: S(m)](images/da647a203655.webp)

![Formula, read automatically: S(q)](images/ac1a1ae62c30.webp)

![Formula, read automatically: J(1,1, SUB)](images/829bc490ee5c.webp)

- For the sign instruction, this can be encoded to a jump to the following subroutine

![Formula, read automatically: SUB: J(n, x, j+ 1)](images/54cb1609b194.webp)

![Formula, read automatically: Z(n)](images/8801a9bdd22e.webp)

![Formula, read automatically: S(n)](images/5c8f4d2d4a98.webp)

![Formula, read automatically: J(1, 1, j+ 1)](images/5f6a2334aaa1.webp)

Formally, we are trying to prove that the program P′computes the same function of C′ s.t. fp′(k) = fp′(k) and it holds for induction.

- The base case ℎ= 0 is trivial, given ℎ= ℎ+ 1 and it is trivial to conclude
- The inductive case is such that the length of the program is able to contain inductively all of the instructions, such as:

![Formula, read automatically: START: I1](images/db31f7ed6345.webp)

![Formula, read automatically: J(1,1, SUB)](images/e73863efd32f.webp)

![Formula, read automatically: l(P): Il(P)](images/f2b53b512894.webp)

![Formula, read automatically: END](images/9a8f2d8eaa14.webp)

This holds for each subroutine is encoded inside of it and the program P′′ is s.t. fp′′(k) = fpk and contains the analogous instructions as the first one.

Now, for the remaining implication, C⊈C′, because there’s potentially the risk, thanks to the sign instruction, that all instructions could become 0, and so every single register.

Basically the same of this one from 2018-11-12:

![Image on page 249, not described yet](images/8fb5440b9d35.webp)

![Image on page 249, not described yet](images/37f4dff29c10.webp)

![Image on page 249, not described yet](images/d7ac82fa1e6f.webp)

![Image on page 249, not described yet](images/76db58f12e64.webp)

![Image on page 250, not described yet](images/e142d3d89025.webp)

For the converse implication C⊆C∗ observe, analogously, Z(n) and S(n) can be encoded inside the modified machine. More precisely, given a program P and q1, q2 index of registers not used by the program (so initially at 0) consider:

![Image on page 250, not described yet](images/2534e014d804.webp)

(the text says “to make q1 contain 1) where P′ is obtained by P substituting Z8M) with T(q2, m) and each

![Formula, read automatically: S(m) with A(m, q1)](images/d83bd780d197.webp)

![Image on page 250, not described yet](images/ee8194201964.webp)

![Image on page 250, not described yet](images/9960331d7824.webp)

![Image on page 250, not described yet](images/43bc580fddcf.webp)

![Image on page 251, not described yet](images/f7c328674372.webp)

![Image on page 251, not described yet](images/0e07a390f16d.webp)

Another exercise of the same kind (2015-09-03)

Define unbounded minimalization and define C is closed with respect to this operation

![Image on page 252, not described yet](images/7fd73bb80def.webp)

![Image on page 252, not described yet](images/2bdf13001066.webp)

Exercise (2019-11-18-solved)

Consider a variant of the URM machine, in which the zero instruction is replaced by the P(n) instruction whose effect is to replace the contents of the register n with its predecessor, so rn←rn−.1.

Show what relationship there is between C′ the set of computable functions of the new machine and the set C of computable function with the URM machine. Are one contained inside the other? Is the inclusion strict? Motivate your answers.

Solution

We have that C′ = C given the instructions of a machine can be encoded inside the other and to prove C′ ⊆C we show there is a URM program P′ and an index k∈N for which there is a URM program P which computes the same function, s.t. fP(k) = fP′(k) as follows.

Observe P(n) is each instruction, with j its ordering number and m= max{ρ(P′), k} + 1 the first register not used by P′ which can be encoded by a jump to subroutine:

![Image on page 253, not described yet](images/ae31760acbc2.webp)

More formally, we show that for each P′ of URM’ machine, we obtain a program P s.t. fP(k) = fP′(k) which does not use P(n) instructions. Proof goes on by induction:

- ℎ= 0 which is trivial, because P′ is already good
- ℎ→ℎ+ 1, in which case P′ has for sure at least a P(n) instruction and consider as before j the index of said instruction. P′ will have shape:

![Image on page 253, not described yet](images/849d7a1c3bb9.webp)

We build a program P′′ using an index m= max{ρ(P′), k} + 1:

![Image on page 253, not described yet](images/438ca2b210ed.webp)

P′′ by hypotheses contains ℎ instructions of type P(n) and is s.t. fP′′(k) = fP′′(k) which is the desired program.

For the opposite inclusion, we proceed similarly, noting that the instruction Z(n) could be encoded in the URM' machine as follows, where m is, as above, the index of a register beyond the area used by the program (and thus to 0).

![Image on page 254, not described yet](images/0119d721c0c8.webp)

Similar to this one we have (2020-11-23)

Consider a URMp variant of the URM machine in which the zero instruction Z(n) is replaced by the predecessor instruction P(n) that decrements the contents of register n, like rn←rn−.1. Stating Cp the set of functions computable by the URMp machine, establish the relationship between Cp and C Are they one contained in the other? Is the inclusion tight? Motivate the answers.

Solution

Given P(n) can be encoded inside the URM machine, clearly Cp⊆C. More precisely, Ij: P(n) can be replaced by a jump to the following subroutine, using q as the index of first register not used by the program (initially at 0):

![Image on page 254, not described yet](images/ba3e8fb62601.webp)

The routine checks if n contains 0. When it does, there is nothing to do. Otherwise, with Rq starting from 0 and Rq+1 from 1, it continues to increment the two registers. When Rq+1 is equal to Rn, we have Rq contains the predecessor.

More formally, Cp⊆C so for a number of arguments k, we have a program P′ which computes the same function, so fP′(k) = fP(k).

The proof goes on by induction . When ℎ= 0 is trivial, and when ℎ= ℎ+ 1 for sure the program will have at least a P instruction and for an index j instruction:

![Image on page 254, not described yet](images/37e158cee46c.webp)

We build a program P′′ using a register not used by p, so q= max{ρ(P), k} + 1.

![Image on page 255, not described yet](images/6ad84cec3b52.webp)

The program P′′ is a URMp program s.t. fP′′(k) = fP(k) and contains ℎ instructions of P. So, P? is the desired program.

The opposite inclusion and thus equality also applies. In fact, the instruction Z(n) can simply be replaced by an instruction T(q, n), where q is any register not used by the program and thus 0. More precisely, given a URM program P and a fixed number of arguments k∈ℕ, called q= max{ρ(P), k} + 1 the index of the first unused register and thus initially 0, replacing in P each instruction Z(n) by instruction T(q, n), is a URMp program that computes exactly the same function.

#### 22.2 PRIMITIVE RECURSIVE FUNCTIONS

Note: I suggest doing only practice here; useful link to see some primitive recursive functions here. Then proceed by primitive recursion (base case – recursive step) or by bounded minimalization (so, consider both cases in which the variable exists and also it doesn’t)

![Image on page 256, not described yet](images/39b1ca754998.webp)

![Image on page 256, not described yet](images/299dd1a5ddc5.webp)

We can define the primitive recursion “manually”, by crafting for pow2: ℕ→ℕ the following:

![Formula, read automatically: {pow2(y+ 1) = 2 ∗2y= 2 ∗pow2(y) = double(pow2(y)) pow2(0) = 1](images/ad68fc412a97.webp)

where double(x) is a function defined by Pℛ itself, such that double: ℕ→ℕ:

![Formula, read automatically: {double(y+ 1) = 2 + double(y) = 2 + (double(y) + 1) = (1 + double(y)) + 1 double(0) = 0](images/733ba4d0f477.webp)

![Image on page 256, not described yet](images/b823ca4cb457.webp)

![Image on page 256, not described yet](images/299dd1a5ddc5.webp)

To prove the characteristic function χA is primitive recursive, we define it ∈PR, considering a as an element inside recursion s.t. a(n):n∈ℕ:

![Formula, read automatically: {a(n+ 1) = 2n+1 + 1 = 2 ∗a(n) + 1 a(0) = 0](images/a560e14e4ae9.webp)

This is the general case for a(n), so we want to handle all cases in which x= a(n) (and for which the power of n−1 is defined).

This can be defined by primitive recursion as a new function called val: ℕ2 →ℕ s. t.:

![Formula, read automatically: {val(x, n+ 1) = val(x, n) + sg(x, x−1) val(x, 0) = sg(x)](images/5982cb8de4d3.webp)

(where the negated sign makes you obtain 0, while the other considers the recursive definition of the function and basically defines the actual value x with the previous one (x−1), making it defined for all cases).

Definitely more correctly (I tried here a different solution, given the one by the teacher comes out of nowhere for this second part at least):

![Image on page 257, not described yet](images/5eaf804b7ea5.webp)

![Image on page 257, not described yet](images/a5690f0dbf10.webp)

![Image on page 257, not described yet](images/5ec78c3ea84b.webp)

![Image on page 258, not described yet](images/2acf941e4ad3.webp)

![Image on page 258, not described yet](images/797dc1e5b177.webp)

![Image on page 258, not described yet](images/fe29b836818e.webp)

![Image on page 258, not described yet](images/5ec78c3ea84b.webp)

To define the function recursively:

![Formula, read automatically: {p1(y+ 2) = (y+ 2 −1) = (y+ 1 + (1 −1)) = \|y\| = y p1(0) = 1](images/5e41d5c09603.webp)

Therefore p1 can be defined as:

![Formula, read automatically: {p2(y+ 1) = (y+ 1 −2) = \|y−1\| = p1(y) p2(0) = 2](images/e9630003f43d.webp)

Given all basic operations are defined, this is in PR.

![Image on page 258, not described yet](images/4d789a54bc52.webp)

Solution

![Image on page 259, not described yet](images/299dd1a5ddc5.webp)

To show it’s primitive recursive

![Formula, read automatically: {f(y+ 1) = sg(y) f(0) = 1](images/9bedd5181e5f.webp)

Which can also be defined as:

![Formula, read automatically: {sg(y+ 1) = 0 sg(0) = 1](images/d90a3737d53d.webp)

![Image on page 259, not described yet](images/54cb8ff71105.webp)

![Image on page 259, not described yet](images/994ac17a2193.webp)

![Image on page 259, not described yet](images/be32562090a7.webp)

Example of use of bounded minimalisation to write functions primitive-recursive:

![Image on page 260, not described yet](images/987bb125fbef.webp)

Exercise (2019-02-08)

Give the definition of Pℛ set of primitive recursive function and, using only the definition, show that for every k≥2 is primitive recursive the function sumk: ℕk→ℕ defined by sumk(x1 … xk) = ∑ xi

![Formula, read automatically: k i=1](images/20f165e6d19e.webp)

Solution

![Image on page 260, not described yet](images/299dd1a5ddc5.webp)

We then define the function by cases as follows:

![Formula, read automatically: {sum(x, 0) = x1 + x2 = 0 + 0 = 0 sum(x, k+ 1) = sum(x) + xk+2](images/6f45535590a0.webp)

Exercise (2015-04-20)

Give the definition of Pℛ class of primitive recursive functions and show that the function cpr: ℕ2 →ℕ is primitive recursive defined as:

![Formula, read automatically: cpr(x, y) = \|{p \| x≤p\< y∧p prime}\|](images/aca01d627793.webp)

so, cpr(x, y) is the number of primes in the interval \[x, y) (it can be assumed that sum and difference ́between natural numbers as well as the characteristic function of the set of prime numbers χPr are recursive primitives, without proving it.) \[Hint: It may be convenient to initially consider the function

![Formula, read automatically: cpr′(x, k) = {p \| x≤p\< x+ k∧p prime}\|\]](images/b465999dd553.webp)

Solution

![Image on page 261, not described yet](images/5ec78c3ea84b.webp)

We define the function for primitive recursion as:

![Image on page 261, not described yet](images/cf4dde30e57f.webp)

observing cpr(x, y) = cpr′(x, y−.x), composition of primitive recursive functions, so it is primitive recursive.

Exercise (2022-06-17-solved)

![Image on page 261, not described yet](images/b1a86e4426a1.webp)

Solution

![Image on page 262, not described yet](images/5ec78c3ea84b.webp)

We can then define the function f as follows by primitive recursion. The base case is covered, 0 is an even number, no doubt. For the recursive case, consider it can either be 1 or 0, according to the specific underlying number. In this case, one could simply use the negated sign function:

![Formula, read automatically: {f(y+ 1) = sg(y) f(0) = 1](images/01ab60f3f3be.webp)

The negated sign can be defined itself by primitive recursion as follows:

![Formula, read automatically: {sg(y+ 1) = 0 sg(0) = 1](images/cd8452d5934b.webp)

Exercise (2023-02-01)

![Image on page 262, not described yet](images/66385c7091e6.webp)

Solution

![Image on page 262, not described yet](images/4ab05aca4c6e.webp)

![Image on page 263, not described yet](images/4c183ec15f26.webp)

![Image on page 263, not described yet](images/6b35ace9596f.webp)

#### 22.3 SMN-THEOREM

Note: this section requires knowing the definition then the exercises consider that you get exactly what domain and codomain are. Basically, domain is the “if” on which the input is conditioned, and the codomain is the output you get. E.g. f(x) = y if y\< 2x, 0 otℎerwise. 2x is the domain and y the codomain. Then, apply the theorem to prove exactly you fixed x in order to get to that.

![Image on page 264, not described yet](images/58756ef47d8a.webp)

The basic idea of the smn-theorem is creating a computable function sm,n such that for any computable function φe of arity m, there is a computable function φsm,n(e) that behaves similarly to φe for the first m arguments.

Recalling the whole proof given here:

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/b5cad07a8799.webp)

![Image on page 264, not described yet](images/369f060b8022.webp)

Proof

Intuitively, given e∈ℕ, x⃗∈ℕ (m+n), so starting from the first - We get the program Pe= γ−1(e) in standard form that computes φe (m+n) over all inputs (x⃗, y⃗) (so φe

![Formula, read automatically: (m+n)(x⃗, y⃗))](images/ca19585e52d1.webp)

drawing (this below), in which we compute the φe

![Image on page 264, not described yet](images/cf97f1afa66d.webp)

You want, for each x⃗∈Nm fixed, a program P′ ⇐ depending on e, x⃗ (mapping back its inputs effectively and composing function *parametrizing* its values, this you can see below).

![Image on page 264, not described yet](images/78da83af449f.webp)

P′ has to

- Move y⃗ to m+ 1, … m+ n (so, move forward computation of m registers)
- Write x⃗ in 1 … m (loading the value in the free m registers)
- Execute Pe (so, execute the computation)

The program P′ can be;

![Formula, read automatically: T(m, m+ n) // move yn to Rm+n](images/c17abf4dd49d.webp)

![Formula, read automatically: …. ….](images/d54b2213fb35.webp)

![Formula, read automatically: T(1, m+ 1) // move y1 to Rm+1](images/47d24a11b5af.webp)

![Formula, read automatically: Z(1) // write x1 to R1](images/5e4587dc1e89.webp)

![Formula, read automatically: S(1)](images/56d7f000bc65.webp)

![Formula, read automatically: S(1)](images/56d7f000bc65.webp)

![Image on page 265, not described yet](images/68ada688b8ad.webp)

![Formula, read automatically: Z(m) // write xm to Rm](images/366bd41ccd7b.webp)

![Formula, read automatically: S(m)](images/da1962a80a11.webp)

![Formula, read automatically: S(m)](images/8e4919f57445.webp)

Concatenation will update all the jump instructions, hence moving and writing values *for all function* *parametrized inside*, mapping back effectively with Pe= γ−1(e).

Once the program P has been built, we have S(e, x⃗) = γ(P′). Given each function is effective, existence, totality and computability of s are informally proven.

In the context of the smn-theorem, φek is the etℎ partial computable function of k variables. The theorem establishes that there exists a total computable function, denoted as s(m,n), which can effectively (m+n)(x, y) into the computation of φsn(m,n)(e, x)n(y).

"translate" or encode the computation of φe

![Image on page 265, not described yet](images/6bf0832c26a5.webp)

This one is also present inside 2019-09-17 exam.

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/88c4a1d8da29.webp)

Given the domain should be 2x, we find a function in which we can parametrize a value \< 2x; given the range is x, it’s simply a function which allows us to be defined computably over x. Let’s give

![Formula, read automatically: g(x, y) = {qt(x, y), y\< 2x ↑, otℎerwise](images/4f39a6444bde.webp)

g(x, y) is computable and sg(y) ∗qt(x, y) + μz. (y+ 1−. 2x) is computable itself, hence giving as range x.

By the smn-theorem, there is a computable function g: ℕ→ℕ s. t. φs(x)(y) = g(x, y) ∀x, y∈ℕ. Therefore, for each function:

![Formula, read automatically: - Wx= {y \| (g(x, y) ↓} = {y \| y\< 2x} - Ek(n) = {g(x, y)\| x∈Ws(x)} = {qt(2, y) \| y\< 2x} = {y+ 1−.2x \| y+ 1 \< 2x} = \[0, 2x)](images/d485dbe4ff1b.webp)

as desired.

![Image on page 266, not described yet](images/eddbb3f7e879.webp)

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/88c4a1d8da29.webp)

We start by defining a computable function of two arguments f(n, x) which meets the conditions when viewed as a function of x, with n taken as a parameter, e.g.

![Formula, read automatically: f(n, x) = {z, ify multiple of x = qt(x, z) + μz. rm(x, z) x ↑, otℎerwise](images/360296d367c9.webp)

By the smn-theorem, there is a computable total function k: ℕ→ℕ such that φK(n)(x) = f(n, x) ∀n, x∈ ℕ. Therefore:

![Formula, read automatically: - Ws(k,y) = {x\|f(n, x) ↓} = {y: x z} = {z: x∗z= y}](images/9d810d0caf6a.webp)

as desired.

![Image on page 266, not described yet](images/ed9ed4da2792.webp)

We start by a computable function f(n, x) which meets the conditions over the parameter, which uses two functions in order to accomplish the thing. Such function can be, considering the even (division of 2 different from zero, which will happen if x≥z, we can characterize):

![Formula, read automatically: f(n, x) = {2 + n, x is even = qt(2, x) + n+ μz. rm(2, z) x ↑, otℎerwise](images/3fbece3b8079.webp)

By the smn-theorem, there is a computable function g: ℕ→ℕ s. t. φg(n)(x) = f(n, x) ∀n, x∈ℕ. Therefore, for each function:

![Formula, read automatically: - Wk(n) = {x \| (f(n, x) ↓} = {x \| x even } = {x \| x is even} - Ek(n) = {f(n, x)\| x∈ℕ} = {x 2 + n \| x even} = {x+ n≥0} = {y \| y≥ℕ}](images/f8740233b7bb.webp)

as desired.

![Image on page 267, not described yet](images/d5241d3d2abf.webp)

Given m, n≥1 there is a total computable function sm,n: ℕm+1 →ℕ such that ∀x⃗∈ℕm, ∀y⃗∈ℕn, ∀e∈ℕ

![Formula, read automatically: φe (m+n)(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y)⃗⃗⃗⃗⃗](images/af95856219e1.webp)

![Image on page 267, not described yet](images/aafa18f51a23.webp)

Exercise (2023-02-20)

![Image on page 267, not described yet](images/7b9184515281.webp)

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/a16da40cf5c4.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/414f7847ed2d.webp)

We define a computable function g able to compute 2x effectively:

![Formula, read automatically: g(x, y) = {qt(y, 2x) + 2, x∈ℙ, x\> 0, y≤2x ↑, otℎerwise](images/e4a607325b36.webp)

The function is computable, given:

![Formula, read automatically: g(x, y) = qt(2x, y) + 2 + μz. (qt(2x, y)−.2x)](images/b088ee6212cd.webp)

By the smn-theorem, there exists a function ℎ: ℕ→ℕ such that ∀x, y∈ℕ, φs(x)(y) = g(x, y) Hence, we can conclude:

![Formula, read automatically: Ws(x) = {y \| g(x, y) ↓} = {y \| y≤2x} = {x∈ℙ \|y≤2x∈ℙ} = ℙ](images/6befdbbbaf04.webp)

![Formula, read automatically: \|Es(x)\| = {g(x, y) \| x∈Ws(x)} = {y \|y≤2x}\| = {qt(2x, y)−.2x \| y≤2x} = {y \| y= 2x}](images/87392b78d19d.webp)

as desired.

State the smn-theorem and use it to show there exists a total computable function s: ℕ2 →ℕ s.t. ∀x, y∈ℕ

![Formula, read automatically: it holds \|Ws(x,y)\| = x∗y](images/5e02b3802ef0.webp)

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/6efca28abdb4.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/69b35744e538.webp)

We define a function g: ℕ→ℕ able to get as range x∗y, so able to minimize it.

![Formula, read automatically: g(x, y, z) = {0, z\< x∗y ↑, otℎerwise](images/6a71bbd9ec65.webp)

The function g is computable and given the minimum w:

![Formula, read automatically: g(x, y, z) = μw. z+ 1−.(x∗y)](images/0dc0c7a75c1e.webp)

and we can show by the smn-theorem, there is a total computable function s: ℕ→ℕ s.t. g(x, y, z) =

![Formula, read automatically: φs(x,y)(z). So](images/00e60da08813.webp)

![Formula, read automatically: - \|Ws(x)(y)\| = {y \| g(x, y) ↓} = \|z \| z\< x∗y\| and so x∗y as desired.](images/1e902477df82.webp)

Exercise (2019-11-18-solved)

State the smn-theorem and use it to show there exists a total computable function k: ℕ→ℕ s. t. ∀n∈ℕ, φk(n) is total and Ek(n) is the set of integer divisors of n.

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕ, y⃗∈ℕn](images/a35e036f482d.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/69b35744e538.webp)

We define a function g: ℕ→ℕ in which we can define:

![Formula, read automatically: g(n, x) = {x∗n, x is a divisor of n 1, otℎerwise](images/b31e700a5387.webp)

This is computable, given:

![Formula, read automatically: g(n, x) = (x∗n) ∗sg(rm(x, n)) + sg(rm(x, n))](images/55328bf14aad.webp)

For the smn-theorem, there exists a function k: ℕ→ℕ s.t. φk(n)(x) = f(n, x) ∀n, x∈ℕ. So, as desired:

![Formula, read automatically: - Wk(n) = ℕ (total)](images/b9c8d9e1b498.webp)

- Ek(n) = {x \| rm(x, n) = 0} ∪{1}, set of divisors and 1 which is always a divisor for n

![Image on page 269, not described yet](images/630ceb4d50a3.webp)

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/6efca28abdb4.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/cbad2dd2ab6c.webp)

We’re basically using a function which we use as index for the domain and codomain. Define a function of two arguments like:

![Formula, read automatically: g(x, y) = {z, tℎere exists a z s. t. y= 2x = μz. \|(y−2x)\| ↑, otℎerwise](images/0ddedf5ff5cc.webp)

For the smn-theorem, there exists a function k: ℕ→ℕ s.t. φs(x)(y) = g(x, y) ∀x, y∈ℕ. So, as desired:

![Formula, read automatically: - Wk(n) = {x \| g(x, y) ↓} = {2x} - Ek(n) = {g(x, y)\| x∈ℕ} = {z \| z s. t. y= 2x} = {z \| z∈ℕ}](images/c5d585588e54.webp)

Exercise (2015-04-20.partial)

State the smn-theorem and use it to show there exists a total computable function s: ℕ→ℕ s.t. ∀x∈ℕ,

![Formula, read automatically: Ws(x) = {(k+ 2)2 \| k∈ℕ}](images/e0bf0069362e.webp)

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/921cd5126963.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/414f7847ed2d.webp)

To prove it, we define a function of two arguments such that:

![Formula, read automatically: g(x, y) = {k, if tℎere exists some k s. t. y= (x+ k)2 ↑, otℎerwise](images/6cf92388419d.webp)

so we set a minimalization to look for that value, like g(x, y) = μk. \|(x+ k)2 −y\|. Such function is total and computable, and for the smn-theorem, there exists a function k: ℕ→ℕ s.t. φs(x)(y) = g(x, y) ∀x, y∈ ℕ. So, as desired:

![Formula, read automatically: - Ws(x) = {x \| g(x, y) ↓} = {∃k∈ℕ \| y= (x+ k)2} = {x \| (x+ k)2 ∈ℕ}](images/cd506c704844.webp)

Exercise (2018-11-20-parziale)

State the smn-theorem. Use it for proving there exists k: ℕ→ℕ total and computable s.t. ∀n∈ℕ we have Wk(n) = {zn \| z∈ℕ} and Ek(n) is the set of odd numbers

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/921cd5126963.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/fdf522d12b9f.webp)

Define a two-arguments total-computable function f(n, x) respecting the conditions:

![Formula, read automatically: f(n, x) = {2z+ 1, if x= zn for some z = 2 ∗(μz. \|x−.zn\|) + 1 ↑, otℎerwise](images/9a59e4176654.webp)

By the smn-theorem, there exists a total and computable function k: ℕ→ℕ s.t. φk(n)(x) = f(n, x) ∀n, x∈ ℕ. So, as desired:

![Formula, read automatically: - Wk(n) = {x \| f(n, x) ↓} = {x \| ∃z∈ℕ. x= zn} = {zn \| z∈ℕ} - Ek(n) = {f(n, x) \| x∈Wk(n)} = {2 √zn n + 1 \| z∈ℕ} = {2z+ 1 \| z∈ℕ}](images/ccfc8cdb05e0.webp)

Exercise (2017-11-20)

State the smn-theorem. Use it for proving there exists k: ℕ→ℕ total and computable s.t. ∀n∈ℕ we have

![Formula, read automatically: Wk(n) = {x∈ℕ \| x≥n} and Ek(n) = {y∈ℕ \| y even } for all n∈ℕ.](images/ed79e16be0e8.webp)

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/a16da40cf5c4.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/fdf522d12b9f.webp)

Define:

![Image on page 270, not described yet](images/352170f37271.webp)

By the smn-theorem, there exists a total and computable function k: ℕ→ℕ s.t. φk(n)(x) = f(n, x) ∀n, x∈ ℕ. So, as desired:

![Image on page 270, not described yet](images/297e19c735bb.webp)

Exercise (2020-11-23)

State the smn-theorem. Use it for proving there exists k: ℕ→ℕ total and computable s.t. ∀n∈ℕ we have

![Formula, read automatically: \|Wx\| = 2x and \|Ex\| = x+ 1.](images/0812881d8a1e.webp)

Solution

The smn-theorem states that, given m, n≥1 there is a computable total function sm,n: ℕm+1 →ℕ

![Formula, read automatically: s. t. ∀e∈ℕ, x⃗∈ℕm, y⃗∈ℕn](images/6efca28abdb4.webp)

![Formula, read automatically: φem+n(x⃗, y⃗) = φsm,n(e,x⃗) (n) (y⃗)](images/414f7847ed2d.webp)

Define:

![Image on page 270, not described yet](images/a11750e14601.webp)

which is computable.

Infact, g(x, y) when defined, is the greatest z s.t. 2x≤y+ 1 and the minimum s.t. 2z+1 \> y+ 1, so:

![Image on page 270, not described yet](images/00c3e4203935.webp)

So, by the smn-theorem, there exists a function s: ℕ→ℕ s.t. ∀x, y∈ℕ we have g(x, y) = φs(x)(y) and so s is the desired function. Infact:

![Image on page 271, not described yet](images/f2f39b3c49c7.webp)

#### 22.4 DECIDABILITY AND SEMIDECIDABILITY

Note: this section requires knowing or remembering at least structure/projection theorem and the definition of semidecidable/decidable/knowing the implications of quantification.

![Image on page 272, not described yet](images/50207b69a674.webp)

(⇒) Let P(x⃗) ⊆ℕk be semi-decidable

![Formula, read automatically: scP(x⃗) = {1, if P(x⃗) ↑, otℎerwise is computable](images/e98e36c52015.webp)

![Formula, read automatically: i.e. there is e∈ℕ s. t. scP= φe (k)](images/ad7b2f8fdd1b.webp)

![Formula, read automatically: Observe P(x⃗) iff scP(x⃗) = 1](images/8f516370f9aa.webp)

![Formula, read automatically: iff scP(x⃗) ↓](images/814e3c641faf.webp)

![Formula, read automatically: iff Pe(x⃗) ↓](images/81c7c38996b8.webp)

![Formula, read automatically: iff ∃t. H(k)(e, x⃗, t)](images/b22179cc0b9e.webp)

![Formula, read automatically: If we let Q(t, x⃗) = H(k)(e, x⃗, t) decidable and P(x⃗) ≡∃t. Q(t, x⃗)](images/c736c7093e79.webp)

(⇐) We assume P(x⃗) ≡∃t. Q(t, x⃗) with Q(t, x⃗) decidable

![Formula, read automatically: scP(x⃗) = {1, ifP(x⃗) ⇔∃t. Q(t, x⃗) ⇔∃t. XQ(t, x⃗) = 1 ↑, otℎerwise](images/7dd1c6a1c3df.webp)

![Formula, read automatically: = 1(μt. \|XQ(t, x⃗) −1\|)](images/79816f373b93.webp)

![Image on page 272, not described yet](images/8759391de1a8.webp)

![Image on page 272, not described yet](images/9164925d587f.webp)

![Image on page 272, not described yet](images/6eae14371d91.webp)

Proof (Exercise present inside 2017-01-24 exam)

Let P(x, y⃗) ⊆ℕk+1 semi-decidable. Hence, by structure theorem, there is Q(t, x, y⃗) ⊆ℕk+2 decidable s.t.

![Formula, read automatically: P(x, y⃗) ≡∃t. Q(t, x, y⃗)](images/20db176cb427.webp)

Now

![Image on page 272, not described yet](images/21f20076545b.webp)

![Formula, read automatically: R(y⃗) ≡∃x. P(x, y⃗) ≡∃x. ∃t. Q(t, x, y⃗)](images/67432bb25bf3.webp)

![Image on page 272, not described yet](images/a74e1f9dc013.webp)

Hence R is the existential quantification of a decidable predicate ⇒ by structure theorem, it is semidecidable.

![Image on page 273, not described yet](images/99ba53fab6f0.webp)

Exercise (2015-07-16-solved)

Show that a predicate P(x, y)⃗⃗⃗⃗⃗ is semidecidable, then ∃x. P(x, y⃗) is semidecidable. Does the converse hold? Show it or write a counterexample.

Solution

The first one refers to the projection theorem, defined also here. Observe instead that the converse implication is false. Consider, for example, the predicate P(x, y) = x∈Wx, which is not semi-decidable.

The predicate obtained through existential quantification Q(y) = ∃x. P(x, y) is consistently true or false (although not relevant to the proof, note that since K is nonempty, the predicate Q(y) is consistently true), thus decidable.

As a less "degenerate" example, one may consider P(x, y) = (y\> x) ∧(y∉Wx) and the quantification Q(y) = ∃x. (y\> x) ∧(y∉Wx). In this case, note that with e0 ∈N, an index for the always indefinite function, we have Q(y) is true for every y\> e0, thanks to which Q(y) is decidable.

Exercise (2022-06-17)

![Image on page 273, not described yet](images/c87f173cfb23.webp)

Solution

![Image on page 273, not described yet](images/c5b97c02ff2c.webp)

![Image on page 273, not described yet](images/7d0bab8d9c16.webp)

Given two functions f, g: ℕ→ℕ with f total, define predicate Qfg(x) = "f(x) = g(x)". Show that if f and g are computable, then Qfg is semidecidable. Does the converse hold, so if Qfg is semidecidable, can we deduce f and g are computable?

Solution

Let f, g be computable functions. Let e1, e2 ∈ℕ s. t. f= φe1 and g= φe2.

Then scfg= 1(μw. \|f(x) −g(x)\| is computable, hence Qfg is semidecidable.

If Qfg is semidecidable and let e be an index of semicharacteristic function of Q, namely φe= scQfg We have f(x) = (μw. H(e, x, (w)1, (w)2) ∨H(e, y, (w)1, (w)3) which shows f and g should be computable by composition; given the halting problem is not decidable, it means we could easily use by composition the semi-characteristic function of K (scK) and make it work – so the converse does not hold.

Exercise (2023-02-01)

![Image on page 274, not described yet](images/f335a3ab46d0.webp)

Solution

![Image on page 274, not described yet](images/030e819377e7.webp)

![Image on page 274, not described yet](images/a28d7fef293a.webp)

#### 22.5 NUMERABILITY AND DIAGONALIZATION

Note: I understood overtime this category refers to “Is this set countable?” – Basically, a category we never once considered. Here for legacy reasons. See for yourself and you will prove me right.

![Image on page 275, not described yet](images/e74f3a6797e0.webp)

Note cod stays for codomain there. The intuitive answer would be no, we can’t possibly have a mapping one-to-one to each element, given the set over ℕ itself is uncountable.

Let’s suppose the set is countable for the sake of contradiction and make an argument about it.

- Suppose the set of all functions from ℕ→ℕ is countable. There sure would exist a bijection f between the set ℕ and all functions from ℕ→ℕ
- We can construct a function g(n) which maps over the image of F0, a subset only mapping over the number of 0. We define such function to be the output over the ntℎ computation of the image, which is over the set of natural numbers

Even restricting the values to this section, we can’t possibly count them all and the set F0 itself is uncountable.

![Image on page 275, not described yet](images/9f55174b7ace.webp)

Suppose by contradiction the set of total increasing functions is not countable. We first would have to define something total, and this can be an enumeration of such programs, such that:

![Formula, read automatically: f(y) = 1 + ∑fn(x) x n=0](images/ef1584148bf8.webp)

This here is an enumeration which is total by definition, given they are already inside the natural numbers. This also increases respecting the said order, given f(y+ 1) = f(x) + fx+1(x+ 1) + 1 ≥f(y) ≥f(x) ≥

![Formula, read automatically: x n=0 ≥1 + fx(x+ 1) \> fx(x).](images/6934a646f451.webp)

0 (it increases naturally. It also differs f(y) = 1 + ∑ fn(x)

No enumeration can be defined countable over the natural numbers, given we can’t possibly count and enumerate how such recursion will work in the long run, and so it can’t possibly contain all total increasing functions.

![Image on page 275, not described yet](images/0c9e1b459962.webp)

The key here would be defining a function which is bounded, hence showing the enumeration works for all codomain values, or something like that, intuitively. Since ℕ is countably infinite, the possible combination of choices for ℕ0 (in 0,1), can be 2ℕ0 which itself is uncountably infinite. We define as S the set of increasing total functions.

Let’s define instead a total increasing binary function, in which we can assert the ≤ property, which will be defined over all values (mapping each binary sequence to a unique natural number). We define a function in which if f(x) = 1, it means that f(1) = f(2), hence obtaining 0 when this ordering property is defined, 1 otherwise (when they are equal, it would be). So, we define:

![Formula, read automatically: fi(x) = {0, fi(xi) ≤fi+1(xi), wℎen x\< i 1, otℎerwise](images/d374fe994270.webp)

This represents the enumeration of total binary increasing functions, which represents a countable subset. Given the injection maps a binary sequence effectively respecting the property, it remains countable.

Exercise (2019-01-24)

Show that set F= {θ \| θ: ℕ→ℕ∧dom(θ) finite} of unary functions with finite domain is countable.

Solution

![Formula, read automatically: n i=1](images/86a7c4d1d7bb.webp)

Given any enumeration of the finite subfunctions inside of F, let’s define a function g(x) = ∏ θi Such a function is:

- total by definition
- computable, given it is the composition of computable functions

![Formula, read automatically: Define θi(x) = {θi(x) + 1, x∈Wx 0, otℎerwise](images/4a76b6e4b992.webp)

Since θi(x) has a finite domain, g is finite and a unary function. g itself is in the enumeration, considering g(x) = θ(x) + 1, hence F is countable.

An alternative solution (Italian one):

![Image on page 276, not described yet](images/bbb3ef0448ba.webp)

Exercise (2019-02-08)

Given a function f: ℕ→ℕ define Z(f) = {g: ℕ→ℕ \| ∀x∈ℕ. g(x) = f(x) ∨g(x) = 0}. Show that set Z(id) is not countable. It is true that for all f, we have Z(f) is not countable?

Solution

Define

![Formula, read automatically: f(x) = {x, if φx(x) ↓ 0, otℎerwise](images/fba805a30780.webp)

The function is:

- total by definition

![Formula, read automatically: - ∀x∈ℕ, φx(x) ≠f, since φx(x+ 1) ≠f(x+ 1) ≠f(x) ≠g(x)](images/17895a73654c.webp)

Hence, this is not countable.

#### 22.6 FUNCTIONS AND COMPUTABILITY

Note: this requires proving functions are not-computable most of the time. Use diagonalization or some functions which is written as computable but actually uses χK which is not computable by definition.

![Image on page 277, not described yet](images/322cfe4c7719.webp)

In essence, there should be a case in which we compute until the xtℎ computation and then will not be defined, something like the halting problem. Given the function is not computable, we have a function not defined for all inputs, hence not decidable for all input where f(x) = x.

Let’s define a function g: ℕ→ℕ s.t.

![Formula, read automatically: g(x) = {φx(x) + 1, x∈Wx and f(x) total x, otℎerwise](images/6d59365036b0.webp)

This will ensure when ∀x∈ℕ, g(n+ 1) = f(n) + 1 = n+ 1 ≠f(n) since this is not computable and it will hold as x infinite many times, giving each time a different output over the single input. Hence, everything is satisfied.

Official one:

![Image on page 277, not described yet](images/b7f5db64f0d7.webp)

![Image on page 277, not described yet](images/289cef9862f6.webp)

Use a basic diagonalization argument; consider an increasing function like f(x) = ∑ g(y) y≤x and then put:

![Image on page 277, not described yet](images/e17ae36b49d8.webp)

![Image on page 277, not described yet](images/acab71c2e5ad.webp)

![Image on page 277, not described yet](images/36ad3fce1b19.webp)

![Image on page 278, not described yet](images/fb99f1c8a7b1.webp)

![Image on page 278, not described yet](images/53062bc6551b.webp)

If we relax totality, the good idea is to use diagonalization, defining:

![Formula, read automatically: f(x) = {φx(x) + 1, x≠Wx ↑, otℎerwise](images/81e12883d782.webp)

Given φx≠f(x) is not computable, by diagonalization, this will be different from all computable functions.

In any case, one could adapt the following proof reversing the signs for this one.

![Image on page 278, not described yet](images/e30f98d2e3b8.webp)

Let’s start defining a decreasing function, in which we take k= min{f(x) \| x∈ℕ} and let x0 ∈ ℕ s. t. f(x0) = k. Therefore, given f is decreasing, f(x) = k , ∀x≥x0. Define then

![Formula, read automatically: θ(x) = {f(x), if x\< x0 ↑, otℎerwise](images/a92fff76cdc0.webp)

then write f as

![Formula, read automatically: f(x) = {θ(x), if x\< x0 k, otℎerwise](images/6b8640bb4a02.webp)

Given θ is finite, it is computable and if we use the smn-theorem, we can write f(x) as follows (combining both possibilities of the function for whichever case it is decreasing):

![Formula, read automatically: f(x) = (μw. ((x\< x0 ∧S(e, x, (w)1, (w)2) ∨(x≥x0 ∧(w)1 = k)))](images/d0612b614901.webp)

The alternative proof uses induction on x0 = min{x \| f(x) = M}, then defining:

- M= 0, the decreasing function f(x) = 0 is primitive recursive for all x
- M\> 0, given x0
- if x0 = 0, then f is a constant function which is primitive recursive
- if x0 \> 0, decompose f into:

![Formula, read automatically: f1(x) = {f(x), x≥x0 M, x\< x0](images/531fedcd01d4.webp)

The function f1 is total and inductive hypothesis and primitive recursion, we can define:

![Formula, read automatically: g(x) = { 0, x\< x0 M−f(x), x≥x0](images/71cd39366754.webp)

To avoid the function to assume the same value as before, we define f(x) = f1(x) + g(x). Given this is defined by primitive recursion and it is total, it’s computable.

![Image on page 279, not described yet](images/09577af4eda7.webp)

We are essentially saying that for every single non-computable function the quantification f+ g is not computable and it can’t be. However, we know that the sum of two non-computable functions is not necessarily computable. This is because the composition and combination of non-computable functions can still result in a non-computable function.

If we have a case in which g(x) = f(x), the sum itself would be essentially f(x) + g(x) = f(x) + f(x) = 2 ∗f(x). However, this does not imply that f(x) is computable; rather, it suggests that the sum in this specific case is proportional to f(x). The key point remains that the sum of two non-computable functions is not guaranteed to be computable, and the example f(x) + g(x) being proportional to f(x) doesn't change this general conclusion.

![Image on page 279, not described yet](images/6ea8d0f5ba78.webp)

We know the sum of non-computable functions is not expected to be computable if the two underlying functions are themselves not computable. We can have the mixed chance: one is computable, the other is not and again the sum would not be computable. There can exist a case in which we consider a codomain K= {0,1} in which we sum the two functions χK+ χK= 1, where this is computable.

![Image on page 279, not described yet](images/55fef1fcd247.webp)

All elements of image are also the domain. Because we like to understand things, the following is an example of function with these qualities:

![Formula, read automatically: f(x) = x2](images/b80c0ab06631.webp)

![Formula, read automatically: dom(f) = ℝ](images/e778e4bcf880.webp)

![Formula, read automatically: img(f) = ℝ (all real non negative numbers)](images/e01bb5c47c11.webp)

Literally, we give a function “already undefined” since it does not stop on all values – the characteristic function of the halting set, which we know it’s not computable. Define χK as all values which are not inside f(x) and:

![Formula, read automatically: f(x) = { ↑, x≤1 χK(x), x\> 1](images/8e3bd087ca6a.webp)

![Image on page 280, not described yet](images/d39b68789697.webp)

Here, we mean the same thing as before, but know we have a domain of values which are in the image but themselves are not computable; for example, if we define again a predicate χK which contains the set of values which are not present for f(x) and we define a function like:

![Formula, read automatically: f(x) = {χK(⌊x 2 ∗2⌋), if x odd ↑, otℎerwise](images/9a18501ca1b9.webp)

The domain dom(f) is the set of odd numbers, while the codomain cod(f) = {0,2,4 … } is the combination

![Formula, read automatically: x+1](images/73b99dd4e2c1.webp)

of even numbers, so the intersection is empty. Given we defined χK, the 2 ∗2 would be computable, but given it’s not, it’s not even recursive.

![Image on page 280, not described yet](images/0d331d87bf78.webp)

Here we can use diagonalization to prove it is not computable by construction, since it’s different from all values. We can give a function f as follows:

![Formula, read automatically: f(x) = {sg(φx(x)), x∈Wx 0, x∉Wx](images/4902e440a33b.webp)

The function is total by construction, cod(f) ⊆{0,1}, not computable since f(x) ≠φx(x) given when φx(x) ↓ then f(x) = sg(φx(x)) = φx(x) and when φx(x) ↑ then f(x) = 0 ≠φx(x)

![Image on page 280, not described yet](images/ec54ddef17da.webp)

In this case, we have the diagonalization function, and we observe we can simply define:

![Formula, read automatically: g(x) = { 2), φx(x x\< 0 x 2 , x≥0](images/f1339a0060b7.webp)

This is not computable, given g(x) ≠φx(x

2) and if f were computable, g would have been so.

![Image on page 281, not described yet](images/729f02dc5691.webp)

![Image on page 281, not described yet](images/f9fe3378b6bf.webp)

We can define a function as follows:

![Formula, read automatically: f(x) = {φx(x), x∉Wx 0, x∈Wx](images/1dd0a4478588.webp)

By diagonalization, we get instead a function which is recursively defined, and computable, but different from previous input, like ℎ: ℕ→ℕ:

![Formula, read automatically: ℎ(x) = f(x) + 1 = {φx(x) + 1, x∉Wx 1, x∈Wx](images/0b4d1f20b930.webp)

In this case, f(x) + 1 ≠φx, ∀x∈ℕ.

![Image on page 281, not described yet](images/c3c8487f37f3.webp)

We define a function total, which can be

![Formula, read automatically: f(x) = {φx(x), x∉Wx 0, x∈Wx](images/40569b850412.webp)

In this case, the functions remains total in both cases, while also being uncomputable given f(x) ≠φx(x) for the single argument x∈ℕ.

![Image on page 281, not described yet](images/6f67302e60be.webp)

Define by diagonalization:

![Formula, read automatically: f(x) = {φx(x), x∈Wx k, otℎerwise](images/82ee883cd508.webp)

- total by construction
- non-computable, because φx(x) ≠f(x)

![Formula, read automatically: • if φx(x) ↓ then φx(x) ≠f(x) • if φx(x) ↑ then φx(x) ≠k= f(x)](images/34ce1eb10116.webp)

- it differs from a single argument k∉Wx, k∈ℕ, as desired

Define a total non-computable f: ℕ→ℕ s.t. dom(F) ⊆{0,1}. Can the function sg∘f be computable?

Solution

We use diagonalization in order to prove this. We will get a non-computable function anyway, given if a function is computable, the other would be too.

![Formula, read automatically: f(x) = {sg(φx(x)), x∈Wx x, x≥0](images/a7162974012a.webp)

By definition, we find f(x) ≠φx(x) ∀x∈ℕ. But again, given we used diagonalization, the function cannot be computable.

![Image on page 282, not described yet](images/eec9a51d52d4.webp)

We can define a function respecting the asked requirements as follows:

![Formula, read automatically: f(x) = {2φx(x 2) + 2, x∈Wx 0, x∉Wx](images/0bbbb6f01c1f.webp)

This allows us to get access to all even numbers, since this covers all cases for which the codomain (outputs x of function) are even and thanks to diagonalization φx(2) ≠f(x), effectively making it non-computable.

![Image on page 282, not described yet](images/18aced3a4f46.webp)

This exists and to prove it we define a function as follows:

![Formula, read automatically: f(x) = { 0, x∈Wx φx(x) + 1, otℎerwise](images/49ebb270a1a6.webp)

Set D must be finite in order to accompany this proof and we show it is: it’s total by construction, not computable since if φx(x) ↓, f(x) = 0 ≠φx(x), when φx(x) ↑, f(x) ≠φx(x) + 1.

![Image on page 282, not described yet](images/cbadf6bc013e.webp)

We’re essentially arguing if there are total computable functions which are both total and computable different from φx. But this means this is different from all computable functions, actually, because f(x) ≠φx(x), ∀x∈K. For g we can take a constant function, which reveals computable ∀n, say g(x) = k, where k= 1. This exists and makes us conclude g(x) = 1 ≠φx(x) = ↑

![Image on page 282, not described yet](images/9bb9c260e8d4.webp)

It was solved by Baldan in an old 2016 exam.

It can be written as χK= sg(f(x) −. 2x) which would be computable if and only if χK is, but we know K is not recursive, so χK is not computable.

![Image on page 283, not described yet](images/76d1bc05a10f.webp)

This is computable, intuitively, because it is bounded. We need to define the function with a lower bound, considering for example y0 = min{y \| φy is not total}. Then, we consider:

![Formula, read automatically: f(x) = {x, if x\< y0 0, otℎerwise= x∗sg(y0 − x)](images/77eac272625a.webp)

which is computable since it is defined by cases.

![Image on page 283, not described yet](images/80e8fa9fc06f.webp)

Solved by the old tutor, this basically involves using the characteristic function of the halting problem, so the idea behind χK.

![Image on page 283, not described yet](images/678ba3a19fc2.webp)

![Image on page 283, not described yet](images/11233d960b9b.webp)

![Image on page 283, not described yet](images/48a3116d32ed.webp)

![Image on page 283, not described yet](images/d7f0bc6509e7.webp)

Suppose f(x) is computable, we define by contradiction χK= sg(\|f(x) −φx(x+ 1) + 1\|) which would be computable, but χK is not.

![Image on page 284, not described yet](images/bb5cf46c8ac9.webp)

The function is not computable. Given φy(y) ∀y≤x, define a function y0 = min{y \| φy(y) ↓}. We then define a function

![Formula, read automatically: f(x) = {x, x\< y0 0, otℎerwise= x∗sg(y0 −(φx(x) + 1))](images/1d62d482ee4f.webp)

Given the function depends on the behavior of φx, given f(x) ≠φx(x) + 1, we argue the function is not computable – as always by diagonalization.

![Image on page 284, not described yet](images/4d9a6151cf90.webp)

The function is not computable, given φx(x) ≠f(x) + 1 ≠x+ 1 ∀x∈ℕ. We can consider a function g(x) = sg(f(x) −. (x+ 1)), we get a function in the halting set g(x) = XK(x), given it is different from x2 the x+ 1 part thanks to the partial recursion.

![Image on page 284, not described yet](images/9d66103c12ec.webp)

Consider the function f, almost total and ⊆χK. Given this representation, it definitely has to be undefined, given the function χK would be computable itself in that case.

Consider simply:

![Formula, read automatically: χK(x) = {1, x∈K 0, otℎerwise](images/c473d5c41a93.webp)

Since f is computable, it should also be total for every possible input, anyway this does not happen for a finite set of points and therefore it cannot exist. This can equivalently be shown like the “official” solution, using a restriction (the pipe \| sign for xK\|D):

![Image on page 284, not described yet](images/25fd748aa402.webp)

![Image on page 285, not described yet](images/20dd3248142f.webp)

We will prove there is a function with this requirements but computable, constructing a finite subfunction:

![Formula, read automatically: θ(x) = {f(x), if f(x) ≠k ↑, otℎerwise](images/7ea6027dbba8.webp)

Therefore, we write f(x) as follows:

![Formula, read automatically: f(x) = {θ(x), if f(x) ≠k k, otℎerwise](images/97a6eea8927b.webp)

Since the subfunction is finite, it is computable and let θ= φe (so, the finite index of program).

Thanks to this, we can describe the function as:

![Formula, read automatically: f(x) = μw. (f(x) ∈K∧S(e, x, (w)1, (w)2) ∨(f(x) ∉K∧(w)1 = k))1](images/cd2df837ace2.webp)

This way, we are considering all cases for x and also proving the function is computable, since it is defined by cases.

![Image on page 285, not described yet](images/69d6d55c5336.webp)

Yes, we can define such a function, which would essentially compute x2 if φx(x) ↓, for example like:

![Formula, read automatically: f(x) = {x2 + 1, otℎerwise x2, if φx(x) ↓](images/5b532db3ff90.webp)

This holds since f(x) ≠φx(x) + 1, so x2 + 1 ≠x2 and it is not computable since χK(x) = sg(f(x) −x2)

![Image on page 285, not described yet](images/40556b80eddf.webp)

Not necessarily the product of non-computable functions leads to something computable or not computable, it depends on the case. Assume that this function exists; we are not arguing about the nature of the functions themselves but consider f= g and f∗f is computable, so we have (f∗f)(x) = f(x) ∗

![Formula, read automatically: f(x) = f(x2).](images/cd76ffdbbd11.webp)

In this case, consider f(x) = μy. \|f(x2) −y2\| which is computable, leading to a contradiction, considering the function was non-computable before.

![Image on page 286, not described yet](images/ab805b712d32.webp)

1st idea

![Image on page 286, not described yet](images/3a4a96622176.webp)

![Formula, read automatically: x, if x is even φx−1(x) + 1, if x is odd and φx−1(x) ↓ 2 0, if x is odd and φx−1(x) ↑ 2](images/e7689b9972fd.webp)

![Formula, read automatically: f(x) = 2](images/e50c6df8f52c.webp)

- f total
- f(x) = x ∀x even (infinite set)
- f not computable (total and ≠ from all total computable functions) (∀x if φx is total, f(2x+ 1) =

![Formula, read automatically: φx(2x+ 1) + 1 ≠φx(2x+ 1))](images/0cfaa34ee479.webp)

![Image on page 286, not described yet](images/31e9ce98dd97.webp)

Essentially, the problem considers a non-computable function which when subtracted always gives a valuable result, hence “stopping/halting” for each input. So, solution found, the indicator function of the halting problem, which is χK(x). This way, f(x) −. x will give a constant value as 0, otherwise, something that always keeps being inside x∈ℕ, being therefore computable.

![Image on page 286, not described yet](images/42c4bddb2d71.webp)

If the sum is not computable, there is not a non-computable function which can make the sum computable. Let’s argue it more formally; consider the case where gf is the function that is always equal to f, i.e. gf(x) = f(x) ∀x∈ℕ. Since f is non-computable, gf also is not.

The sum would essentially result in 2f which is again not computable; if it was, then f must be computable as well, which is not the case.

![Image on page 286, not described yet](images/8bd34d384b79.webp)

To have a function which has the domain inside the halting set, such function should always halt for all inputs, or at least, be recursively defined and having a constant value in the codomain, which is the case of the constant function over the halting set.

So, we define f(x) = φx(x) and dom(f) = K; we will consider an index of the constant function

![Formula, read automatically: k s. t. f(e) = φe(e) = k and the codomain cod(f) = ℕ](images/493bd3650bff.webp)

Alternatively, one can use the minimalization over the t steps of the halting function, simply saying that “the function will halt on input x, with output x in t steps being sure to stop, hence the −1 and the program will be computable for sure, using γ which is the encoding.

![Image on page 287, not described yet](images/0c927a0b49d6.webp)

![Image on page 287, not described yet](images/1d47911921c2.webp)

![Image on page 287, not described yet](images/a02a6532e993.webp)

![Image on page 287, not described yet](images/9e88067f3109.webp)

Yes, there is. Consider a function which allows us to obtain a prime number while also being different from all computed values, for instance, f(x) ≠φx(x). Consider the set of prime number is not computable, so we would need a diagonalization argument. We can either consider a function in which we give a max or a min of all values, considering “we would never reach that”, so:

![Formula, read automatically: f(x) = {p, x∈Wx 0, otℎerwise In which p= max {p′ ∈Pr \| p′ \< φx(x).](images/1abb62ba8b20.webp)

The functions:

- is total, given it’s defined for all natural numbers in any case of definition
- it’s not computable, since we have ∀x∈ℕ, f(x) ≠φx(x), we would get a prime number smaller than the recursion (which never happens, given the prime set is not computable), otherwise we get 0
- the image is included, because given a definite prime number, using the constant function, we might get back the original value, considering is total and for each valuable index n, the ordering property of natural numbers holds.
- this is like saying f(n) = max {p′ ∈Pr\| p′ \> φn(n)} \> max {p′ ∈Pr \| p′ \> φn(n)}, thus having p′ ∈img(F) and so p

![Image on page 288, not described yet](images/75067cece3d1.webp)

Solution

Such a function can exist, for instance let’s define a function f: ℕ→ℕ s. t.

![Formula, read automatically: f(x) = {φx(x), x∈Wx or x is a multiple of 2 0, x∉Wx or x is not a multiple of 2 2](images/f813a5830ea7.webp)

Such function:

- is total by construction (defined by cases)
- f(x) = f(x+ 1) = 0 when x and x+ 1 are defined, given they are not multiples of 2 - it is not computable, considering ∀x∈N, f≠φx, specifically φx(x) ≠φx(x+ 1) when φx(x) ↓.

![Formula, read automatically: 2 2 2](images/d3817da35333.webp)

When φx(x) ↑, then f(2x) = 0 ≠φx(2x)

![Formula, read automatically: 2 2](images/acb02531b858.webp)

An intricate yet interesting approach from prof. Baldan:

![Image on page 288, not described yet](images/6b9a4f1d1bb8.webp)

![Image on page 288, not described yet](images/a5ea63670f7e.webp)

Exercise (latest lessons 2021-2022)

Is there a total computable function f: ℕ→ℕ s. t. g(x) = ∏ f(y) y\<x is computable?

Solution

![Image on page 288, not described yet](images/c70b70b46c94.webp)

So, it can’t exist. Suppose g(x) = ∏ f(y) y\<x is computable then, f(y) has to be computable, specifically using g as a recursive definition, something like: f(x) = g(x−1) ∗g(x) which should be computable considering it is the composition of computable functions, which actually is not.

Exercise (2010-03-19)

Prove if the function f: ℕ→ℕ defined as:

![Formula, read automatically: f(x) = {x, ∀x≤x, φy total 0, otℎerwise](images/01094deda317.webp)

is computable. Give adequate reasons for your answer.

Solution

The function is computable. Given φy(y) is total, define y0 = min{y \| φy(y) ↓}. We then define a function

![Formula, read automatically: f(x) = {x, x\< y0 0, otℎerwise= x∗sg(y0 −φy(y))](images/e0835a6c6dcb.webp)

which is computable.

Exercise (2019-11-18-solved)

Define a total non-computable function f: ℕ→ℕ s.t. dom(f) ⊆{0,1}.

Can the function sg∘f be computable? Motivate your answer

Solution

Define f: ℕ→ℕ by diagonalization as follows:

![Formula, read automatically: f(x) = {sg(φx(x)), x∈Wx 0, otℎerwise](images/6f392e76e151.webp)

f is total but not computable, given by definition f(x) ≠φx(x) ∀x∈N.

Observe sg∘(sg∘f), so if it sg∘f were computable, also f would be computable by composition, but it is not.

Exercise (2017-11-20)

Is there a total non-computable function f: ℕ→ℕ s.t. cod(f) = {y \| ∃x∈ℕ. f(x) = y} is finite? Show an example or show that this function cannot exist.

Solution

Yes, it exists. Consider:

![Formula, read automatically: f(x) = {sg(φx(x)), x∈Wx 0, otℎerwise](images/bdb86b2d0024.webp)

The function f:

- is total
- is not computable since for all x∈N we have f(x) ≠φx(x); infact, if φx(x) ↓ then f(x) = sg(φx(x)) ≠φx(x) and if instead φx(x) ↑ then f(x) = 0 ≠φx(x)

![Formula, read automatically: - clearly, cod(f) ⊆{0,1}](images/4695353ae59a.webp)

Exercise (2018-11-20-parziale)

Is there an index e∈ℕ and a non-computable function f: ℕ→ℕ, such that denoted by dom(f) and cod(f) domain and codomain of f (such that dom(f) = {x \| f(x) ↓} and cod(f) = {y \| ∃x. f(x) = y}), we have dom(f) = We and cod(f) = Ee? Show an example or bring a counterexample. Can a function f such that dom(f) = We and cod(f) = Ee be found for all e∈ℕ?

Solution

For the first part, consider an index e∈ℕ for the identity function, so We= Ee= ℕ and define:

![Formula, read automatically: f(x) = {φx(x) + 1, x∈Wx ↑, otℎerwise](images/bdf9a8cb0bca.webp)

The function f is total, so dom(f) = ℕ= We. Moreover, dom(f) = ℕ= Ee. In fact, for each n∈ℕ, if n= 0 then, given an index x of the always undefined function, we have f(x) = 0. If n\> 0, then consider whatever index x of the constant function n−1 and we have f(x) = n−1 + 1 = n.

For the second question, the answer is clearly no. For example, if we consider e∈ℕ such that φe is the always undefined function, every f such that dom (f) = We= ∅ coincides with φe and so it is computable.

Exercise (2020-11-23)

Define a total non-computable function f: ℕ→ℕ s.t. img(f) = {2n \| n∈ℕ} (where img(f) =

![Formula, read automatically: {f(x) \| x∈ℕ}](images/fc7e82428d8c.webp)

Solution

Proceed by diagonalization defining:

![Formula, read automatically: f(x) = {2φx(x), if x∈Wx 1, otℎerwise](images/2a6f3abea12c.webp)

The function f is clearly total. Moreover:

- f not computable since ∀x∈ℕ, f≠φx, so f is different from all computable function. Infact, if x∈Wx then f(x) = 2φx(x) \> φx(x) and so x∉Wx we have f(x) = 1 ≠φx(x) given φx(x) ↑.
- It holds img(f) = {2n \| n∈ℕ}. By definition, img(f) ⊆{2n \| n∈ℕ} given x∈Wx and so f(x) = 2φx(x) and x∉Wx then f(x) = 1 = 20. The converse implication also holds. Infact, given any n∈ N, the constant function n is clearly computable. Using x as whatever index for that function, φx(y) = n for all y given x∈Wx= ℕ it holds f(x) = 2φx(x) = 2n.

#### 22.7 REDUCTION, RECURSIVENESS AND RECURSIVE ENUMERABILITY

Note: understand exactly what reduction does and read carefully what you have to prove and try to prove it the simplest way possible (knowing what recursive/semidecidable and other things are). They are “if and only if” – prove the first part and then move to the second one, keeping the conditions.

![Image on page 291, not described yet](images/e97cbefe29bb.webp)

If A is recursive, then its function is computable and so we want to make a function in which f(x) \> x, so we can create for example f(x) = x+ χA(x), where χA is the characteristic function. Given it holds if and only if the function is f(x) \> x, then we can have: χA(x) = sg(f(x)−. x) is computable and therefore A is recursive.

![Image on page 291, not described yet](images/c90f295fcde3.webp)

Let A be recursive, then like before the characteristic function XA is computable. We can give some values for the functions, say f(x) = x

![Formula, read automatically: 2 and g(x) = x](images/acf391e1365b.webp)

3, respecting the condition. The functions are computable if and only if f(x) \> g(x), and so like before we can use χA(x) = sg(f(x) −. g(x)) and therefore A is recursive and χA computable.

![Image on page 291, not described yet](images/3ce9269d6f94.webp)

As before, let A recursive, then χA is computable. We try to give a value to the reducing function, which can be something which can give 0 as a result, which means it terminates. We argue the function can be 1 + χA(x). Conversely, if reduction holds, we have χA(x) = sg(f(x)), giving the appropriate finite value and then A is recursive and the function is computable.

![Image on page 291, not described yet](images/372d4167282b.webp)

Given A is r.e., there exists a scA computable and so y= f(x) for some x∈A. To prove this, we have to define how scA should appear, hence composing f(A) and f together, obtaining this way all inputs.

Hence, we give:

![Formula, read automatically: scF(A)(y) = 1(μw. \|χA−1\|)](images/24d394aa48a7.webp)

considering the possible function to give is

![Formula, read automatically: χf(A)(y) = {1, ∃x∈A s. t. f(x) = y ↑, otℎerwise](images/7a12ea1c6739.webp)

hence, if this one semidecides f(A) it returns the required y if there exists some x∈A s. t. f(x) = y. This makes f(A) recursively enumerable.

The converse is not true, considering for example f(A) = {0}, which is clearly an enumerable set, but A is not r.e.

![Image on page 292, not described yet](images/f7e093c159b9.webp)

![Image on page 292, not described yet](images/ede3a735a7bb.webp)

Since A it’s recursive, there exists a total computable function XA and we consider:

![Formula, read automatically: scf(A)(x) = χA(μw. f(x) −y)](images/f16a01193e2f.webp)

The function semi-decides the predicate whether y∈A but is not necessarily recursive, given the set of f(A) can be infinite and so f(A) is not recursive.

As a counterexample, consider the function f: ℕ→ℕ defined as f(x) = 2x and the recursive set A=

```
{x |x is even}. The set f(A) is cleary r.e., but not recursive, given we know nothing about the nature of the
```

underlying set.

![Image on page 292, not described yet](images/c260513416d0.webp)

If A is recursive, there exists some function able to compute it, which is χA(f(x)). This is infact obtained by the semicharacteristic function this way:

![Formula, read automatically: scf−1(A)(x) = χA(f(x))](images/d9aa89b80ec7.webp)

The set f−1(A) is not recursive, given it is the halting set K (so, it holds scK

![Formula, read automatically: −1(ℕ) = K](images/42b12f59657d.webp)

![Image on page 292, not described yet](images/19362d37f724.webp)

We can prove this in two ways:

(⇒) If A is r.e., there exists a total computable function able to compute its inputs and effectively provide outputs. Hence, the semicharacteristic function can be described by the smn-theorem as the parametrization of the underlying subinputs, specifically as g(x, y) = scA(x, y).

(⇐) If A is reducible to K, it means there is only one x∈A for which f(x) ∈K. This means that the function scA(x) can be defined as scK(f(x)), this way obtaining a single value as shown by the smntheorem, like scA(x, y) = 0/1 if f(x) ∈K or f(x) ∉K

![Image on page 292, not described yet](images/54c61a84f826.webp)

If a set A is r.e., we consider f(x) = x∗scA(x), which means we can either obtain that value or not. Conversely, if A= img(f) for the function f, we can define scA(x) = 1(μw. (f(z) −y), which can be done by partial recursion and composition like f(x) = φe for a suitable e∈N, doing scA(x) =

![Formula, read automatically: 1(μw. S(e, (w)1, x, (w)2)).](images/26eaae95e60a.webp)

![Image on page 293, not described yet](images/1c3505bbeee6.webp)

Let f: ℕ→ℕ be a computable function. Considering the predicate is semidecidable, there exists a semicharacteristic function able to compute f(x). Specifically, if we consider f as the computation of the program on index e such that f= φe then we have scP(x, y) = 1(μw. \|f(x) −y\|) as computable, given Pf(x, y) is semidecidable.

Viceversa, if P is semidecidable, there exists a program e such that φe= scP. Then, we can characterize the semicharacteristic function using the computation of index e over f(x) such that:

![Formula, read automatically: f(x) = μw. (H(e, x, (w)1, (w)2) ∧S(e, (w)1, (w)2)](images/62fd6ee48e73.webp)

which is computable thanks to f. Alternatively, for this last part:

![Image on page 293, not described yet](images/f9733c3793e2.webp)

![Image on page 293, not described yet](images/853b22fba381.webp)

Let’s start defining a function just like the exercise defined. We define a function g: ℕ→ℕ which is both recursive and infinite, like g(x) = ∏χA(y)

![Formula, read automatically: y + φx](images/75c9aa5198cd.webp)

This function, given the productory lists all elements according to the underlying property, assigns values in a monotone way, increasing each time as x increases. Given it is monotone, for each x∈ℕ, g(x) ≤g(x+ 1). This is also infinite, cause the result of recursion is inside the natural and so img(ℕ) = ℕ. We then define the function f as follows, via minimalization, hence making the computation possible (for the property x\< y).

![Formula, read automatically: f(x) = μx. g(x+ 1) = n+ 1](images/253f6417ec03.webp)

The function is computable, given it uses minimalization, and it is total, given the image is always defined recursively over the naturals. By using this definition, it is also increasing, given x\< y, hence constructing

![Formula, read automatically: g(n) \< g(m) = g(f(n) + 1) \< g(f(m) + 1 and therefore f(n) \< f(m)](images/9d35664a4610.webp)

The characteristic function xA allows us to get x, which will get 1 if xA(x) = 1 otherwise will allow us to get

![Formula, read automatically: n+ 1.](images/4865fd47e48f.webp)

For the converse implication, we use the image of function itself as infinite, with a function total computable and increasing. Given the set A is infinite and increasing, we can see f(x) ≥z s. t. z≤y. This y way, the characteristic function can be expressed as XA(x) = sg(∏ g(z) z=0 + f(x)\|). This ensures f(x) ≥ z is satisfied and it’s defined totally on all possible values, hence being computable.

![Image on page 294, not described yet](images/11a2087ae28c.webp)

We will prove this in two ways:

- Assuming we have the π function, which is the encoding in pairs, it holds there exists a computable function f(x) = φx= ΨU(x, x). Considering a suitable index e∈ℕ, we use a function f= φe as follows, considering both input and output will be inside the domain (using π as encoding instead of w:

![Formula, read automatically: scA(x) = 1(μw. S(e, (π)1, x, (π)2) ∧H(e, (π)1, π, (π)3))](images/0c900569f4b1.webp)

Given this definition, we consider a function ℎ: ℕ→ℕ be such that ℎ(x) = π(g(x)) and since g is computable, ℎ(x) also is. Hence, the semicharacteristic function semidecides the predicate and χA(f) is computable and the set is r.e.

- Assume now Af is r.e. hence there exists a total computable function g: ℕ→ℕ s. t. Af= img(g) and it means there exists a corresponding g(y) = π(x, f(x)). By minimalization, the encoding in pairs will give us back exactly one value, the needed one, so we can express:

![Formula, read automatically: f(x) = 1(μx. (g(y) −π(x(f(x))))](images/82ae99784ee0.webp)

Hence showing that if it is r.e., it is computable.

![Image on page 294, not described yet](images/ea99861bc2d5.webp)

If A is recursive, there exists its characteristic function

![Formula, read automatically: χA(x) = {1, x∈A 0, otℎerwose](images/f0782945ebd0.webp)

If A is recursive, by definition such function is computable, and it is total. It is immediate to see that it is a reduction function for A≤m{0} since x∈A iff χA(x) = 0 iff χA(x) ∈{0}.

![Image on page 294, not described yet](images/510607b8637b.webp)

We will prove this in two ways:

If A is a non-empty set, we will prove this is r.e., defining a function for example like:

![Formula, read automatically: f(x) = {p, if x∈Wx and p= min {p′ ∈Pr \| p′ \< φx(x)} 1, otℎerwise](images/50f195e4066e.webp)

The function defined this way:

- is total, given it is defined for all natural numbers
- it’s computable, given we characterize the following:

![Formula, read automatically: scA(x) = 1(μw. S(x, (w)1, p, (w)2)](images/141773de752c.webp)

also, given the condition f(x) \< φx(x) and will halt for its values having φx(x) ↓ when f(x) has a prime number smaller than φx(x), having it defined for all cases

- we have img(f) = A, given from each prime number we can construct a constant function g(x) = p−1 ∀x∈ℕ and the function is computable given for a suitable index n we can construct g= φn

For the converse implication, if A is r.e., there exists a semicharacteristic function s.t. dom(f) = p and img(f) = A. We construct f(x) = x∗scA(x) and this will be well-defined when describing: 1 if elements are in A, ↑ if not (in that case, the function f(x) = 0 for any fixed value to have it well-defined), given it will halt giving in output a definite prime number, making it computable and defined for all possible values.

![Image on page 295, not described yet](images/8f4b2108d798.webp)

Consider in the first case A is not recursive and it is saturated, since {A= x: φx∈A} where A= {f \| φx(x) ↓ } . By Rice’s theorem, we have that A≠∅, A≠ℕ since:

- if e∈ℕ, consider φe= id and so e∈A, since e∈ℕ and φe= 1∈ℕ, but ≠ℕ
- if e′ ∈ℕ consider φe′ = ∅ then e∉A, so e∉∅ and φe= 1≠∅

We already see the set is not recursive. For the converse set it’s literally the same proof. Therefore, given they are both not recursive, they would not be r.e.

![Image on page 295, not described yet](images/c5a077005279.webp)

Looking at the problem definition, it cannot exist, because 2y−1 to be inside Ex must be recursively defined, hence recursively enumerable inside a set. The problem gives us the complement of the halting set, which we know it is not r.e. More precisely, this can be seen as K= {2y−1: y∈Ex} = img(f∘Ex) which would imply the set is r.e., unlike K and they cannot coincide.

![Image on page 295, not described yet](images/098cdacba2c9.webp)

For the first part, we are trying to prove transitivity, so if we consider A, there must be a computable function f: ℕ→ℕ such that f(x) ∈B ∀x∈ℕ and x∈A.

Similarly for B, there will be a total computable function g: ℕ→ℕ s.t. ∀y∈ℕ, y∈B, g(y) ∈C. Using composition ensures that considering a composing function ℎ: ℕ→ℕ as ℎ(x) = g(f(x)), it will happen that ℎ(x) = g(f(x)) ∈C, ensuring the previous properties (given g∘f holds as computable).

For the second part, if A is not inside the naturals, we simply consider a value which is not present inside the set. This way, the always undefined function will reduce to A iff and only if it is defined on a value the original set is never defined upon, giving “empty” as a result (more formally, a fixpoint). We simply consider for example a0 s. t. a0 ∉A, f(x) = a0. This holds for each x∈ℕ, hence working properly.

![Image on page 295, not described yet](images/4053007cf05c.webp)

```
For the first part, we recall the definition given here for reduction. The intersection does not hold, since {0}
```

is part of the naturals, but here can happen x∈ℕ∖{0} and so the reduction cannot work.

In general, this holds, but we have to distinguish cases over the 0 value:

- if 0 ∈A it will hold for all sets A and the function will simply map 0 into A using for example the constant function or the identity function on 0
- if 0 ∉A, given A is finite and ≠ℕ we would have x0 ∉A, x0 ≠0 and so the reduction function can be:

![Formula, read automatically: f(x) = {x0, if x= 0 x, otℎerwise](images/0a6d8bdbe069.webp)

![Image on page 296, not described yet](images/8dc236ab306c.webp)

![Image on page 296, not described yet](images/be329f271831.webp)

Considering A≤mK, we know A is r.e., given K is r.e. too. Specifically, a semicharacteristic function can be defined as:

![Formula, read automatically: scA(x) = {1, x∈K ↑, otℎerwise](images/0e48ccd1cac6.webp)

To properly define it, given A is r.e., we can use the smn-theorem defining a total computable function s: ℕ→ℕ s.t. g(x, y) = scA(x) = φs(x)(y) and this way, given there exists only one index on which this is parametrized, then s can be correctly considered as a reduction function for A≤mK.

![Image on page 296, not described yet](images/096e29fda982.webp)

![Image on page 296, not described yet](images/bf812428633c.webp)

![Image on page 296, not described yet](images/5e68c5ce0ae6.webp)

![Image on page 297, not described yet](images/9dbabc0b9cfd.webp)

Theorem

Let A⊆ℕ be a set, A≠∅, A≠ℕ. If A is saturated, then A is not recursive.

Proof

We start from the halting problem, making it reducible to A. So:

K≤mA (since K is not recursive →A is not recursive)

To remember, this happens with reduction “behind the scenes”:

![Image on page 297, not described yet](images/5eca2626739c.webp)

Let e0 be an in index s. t. φe0(x) ↑∀x (program for the function always undefined)

1) Assume e0 ∉A

Let e1 ∈A (it exists since A≠∅) define

![Formula, read automatically: g(x, y) = { φe1(y), if x∈K φe0(y), if x∈K](images/789b131c518e.webp)

![Formula, read automatically: = { φe1(y), if x∈K \[φx(x) ↓\] ↑, if x∈K \[φx(x) ↑\]](images/90175f204e8a.webp)

![Formula, read automatically: = φe1(y) ∗1 (φx(x))](images/7f4ab175f2c7.webp)

![Image on page 297, not described yet](images/fc7bf6d8dc45.webp)

![Formula, read automatically: = φe1(y) ∗1(ΨU(x, x))](images/69ad7b674b41.webp)

computable.

By the smn-theorem, there is s: ℕ→ℕ total and computable s.t. ∀x, y:

![Formula, read automatically: φs(x)(y) = g(x, y) = { φe1(y), if x∈K φe0(y), if x∈K](images/f26f0bfdc21f.webp)

s is the reduction function for K≤mA

![Formula, read automatically: \* x∈K⇒s(x) ∈A](images/ed6633be5301.webp)

![Formula, read automatically: if x∈K tℎen φs(x)(y) = g(x, y) = φe1(y) ∀y](images/cd911fbf6e68.webp)

i. e. φs(x) = φe1 since e1 ∈A and A saturated → s(x) ∈A

![Formula, read automatically: \* x∉K⇒s(x) ∉A](images/b35ce310b2a9.webp)

![Formula, read automatically: if x∉K tℎen φs(x)(y) = g(x, y) = φe0(y) ∀y](images/f3410f46120d.webp)

i. e. φs(x) = φe0 since e0 ∉A and A saturated → s(x) ∉A

Hence, as expected by our construction, s is the reduction function and since K is not recursive, we deduce A not recursive either.

2) if instead e0 ∈A

![Formula, read automatically: e0 ∉A](images/28192285dd77.webp)

A saturated (since A is saturated)

A≠∅ (since A≠ℕ)

![Formula, read automatically: A≠ℕ (since A≠∅)](images/0c5d60a7af6b.webp)

→ by (1) applied to A we deduce A not recursive →A not recursive

![Image on page 298, not described yet](images/25846f3f3e1d.webp)

Definition

A subset A⊆N is saturated (or extensional) if ∀ m, n∈ℕ

![Formula, read automatically: if m∈A and φm= φn tℎen n∈A](images/d880f7b3fcf7.webp)

(in words: given two programs, if the first program is in the set of programs satisfying the property and two programs are computing the same thing, then also the second program satisfies the property. This means that if one program with a certain property is in the set, all programs computing the same function must also be in the set.).

A saturated if A= {n \| φn satisfies a property of functions} = {n \| φn∈A} where A⊆F property of functions set of all functions \* K= {n \| φn(n) ↓} (this is the halting problem, checking if it terminates over the program code) Formally, I should find m, n∈N

![Formula, read automatically: m∈K φm(m) ↓](images/171ce51c6456.webp)

![Formula, read automatically: and φm= φn](images/f45932ec8b2c.webp)

![Formula, read automatically: m∉K φn(n) ↑](images/6609e21c58a1.webp)

(they have different values, but they are computing the same function).

![Image on page 298, not described yet](images/4fc45de503d8.webp)

![Image on page 298, not described yet](images/4286ab53ea2f.webp)

we can conclude:

![Formula, read automatically: 1) m∈K φm(m) ↓](images/2030efe58299.webp)

2) for a computable function there are infinitely many programs hence there is n≠m s. t. φm= φn

![Formula, read automatically: 3) n∉K](images/ec38ec520828.webp)

![Formula, read automatically: φn(n) = φm(n) ↑](images/3f42e9ffdab3.webp)

![Formula, read automatically: φn= φm n≠m](images/6f40a890e1b9.webp)

![Image on page 299, not described yet](images/3c6414778be1.webp)

![Formula, read automatically: K is not saturated!](images/e0b1b5551d94.webp)

![Image on page 299, not described yet](images/131ef21048a2.webp)

If A is not r.e. then consider the identity function id for which it is defined for all natural numbers and consider as a finite subfunction θ= 1 (constant 1), which might not be defined for all situations.

For example, more formally consider:

![Formula, read automatically: scK(x) = {1, x∈K ↑, otℎerwise](images/6dae5cac009e.webp)

which is not r.e. and a finite subfunction like the previously defined is finite but ∉A

Exercise

Let A⊆ℕ be a set and let f: ℕ→ℕ be a computable function. Is it true if A is r.e. then f−1(A) =

```
{x∈N | f(x) ∈A} is r.e.? And if A is recursive, then A−1 is recursive?
```

Solution

Given A is a computable function, then we know f(x) ∈A s. t. f(x) ↓ and there is a semicharacteristic function able to compute it, for example able to compute scA(f(x)) = 1 where scA is the semicharacteristic function and it exists, giving A as r.e. Then, scf−1(A) = scA(f(x)) computable since it is the composition of computable functions, so f−1(A) is r.e.

For the second part, we’re arguing that if the first set is recursive, a set maintaining the same property on the image is also recursive. This does not happen however; consider the semicharacteristic function of the −1 = {x \|scK(x) ↓} = K not recursive, considering N is halting set defined as scK= {x∈K \| f(x) ↓}, so sck recursive.

Exercise (16-09-2020)

Consider A, B⊆ℕ. Define the reduction notion for A≤mB. Consider set S4 = {4 ∗n \| n∈N}, so the set of multiples of 4. Show that A is recursive iff A≤mS4.

Solution

Recalling the definition for the reduction:

Given A, B⊆ℕ, we say the problem x∈A reduces to "x∈B" (or simply that A reduces to B) if there is a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ

![Formula, read automatically: x∈A iff f(x) ∈B](images/76fc58d54855.webp)

Set A is recursive, consider we can consider g(x, y) = y if x∈S4 and g(x, y) = scS4(x) ∗y. By the smntheorem, there is a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) and this can be shown to be the reduction function of such problem:

- if x∈S4 then g(x, y) = φs(x)(y) = y , ∀y∈ℕ then Es(x) = ℕ and 4 ∗ℕ∈Es(x). So, s(x) ∈S4 - if x∉S4 then g(x, y) = φs(x)(y) ↑, ∀y∈ℕ. In this case Es(x) = ∅ and 4 ∗n∉Es(x), so s(x) ∉S4

Exercise (15-05-2020)

Let A, B⊆ℕ s.t. A is finite and B≠∅, ℕ. Show A≤mB

Solution

Given A, B⊆ℕ, we say the problem x∈A reduces to "x∈B" (or simply that A reduces to B) if there is a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ

![Formula, read automatically: x∈A iff f(x) ∈B](images/1bb882a25df8.webp)

Define:

![Formula, read automatically: g(x, y) = {b1, x∈A x, x∉A](images/ea5b4f3b2c4e.webp)

with b1 ∈B and b2 ∉B (which exist for sure, given B≠0, B≠N). Given A is finite, it means A is recursive, so XA computable.

We can then define g(x, y) = b0 ∗χA(x) + b1 ∗sg(χA(x)) and this is computable. By the smn-theorem, there is a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) and this can be shown to be the reduction function of such problem:

![Formula, read automatically: - x∈A⇒φs(x)(y) = b1 ∀y→s(x) ∈B - x∉A⇒φs(x)(y) = b0 ∀y→s(x) ∉B](images/0dfdb3256066.webp)

Exercise (2022-01-19-solved)

![Image on page 300, not described yet](images/344f2f171ced.webp)

a. Given two sets A, B⊆ℕ, we say A≤mB if there exists a total computable function f: ℕ→ℕ s. t. ∀x∈

![Formula, read automatically: ℕ, x∈A iff f(x) ∈B](images/eaf3f943678f.webp)

b. If A is not recursive, then B is not recursive. Infact, if we consider f: ℕ→ℕ as the reduction function, we can define χA(x) as the characteristic function of A, which in this case is equal to χB(x). This is computable but consider a non-computable f(x) s.t. χA= χB∘f. Given f is not computable since B is not recursive, the whole thing is not recursive, otherwise also A would be recursive. Hence, B is not recursive.

c. To show this, if A is recursive, there exists a characteristic function χA s. t.

![Formula, read automatically: χA(x) = {1, x∈A 0, otℎerwise](images/7c14c45911fa.webp)

Since A is recursive, the function is total and computable and the reduction function for A≤m{1} holds

![Formula, read automatically: since x∈A iff xA(x) = 1 iff xA(x) ∈{1}](images/6e58cc474991.webp)

Exercise (2019-01-24)

Given two sets A, B⊆ℕ, define the reduction A≤mB and show A≤mB and A is not recursive, then B is not recursive. Can a set A⊆ℕ be such that A≤mA? Show an example or show the non-existence of such set.

Solution

Recalling the definition for the reduction given here:

Given A, B⊆ℕ, we say the problem x∈A reduces to "x∈B" (or simply that A reduces to B) if there is a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ

![Formula, read automatically: x∈A iff f(x) ∈B](images/76fc58d54855.webp)

If A is not recursive, B is not either. Suppose for the sake of contradiction A is recursive; then, there would be a total computable function g: ℕ→ℕ s. t. ∀x gA(x) = 1 if x∈A, gA(x) = 0 otℎerwise−Assuming B is recursive, the same holds, specifically gB(y) = gA(x).

In this case, if f(x) ∈B, then gB(f(x)) = 1 and so gA(x) = 1 otherwise gA(f(x)) = 0 and so gA(x) = 0. However, since A is not recursive, B can not be recursive either.

There is not set such that A≤mA because that would imply a set and its complement share basically the same elements.

Infact:

- if x∈A, then f(x) ∈A, but A contains exactly the elements not in A, so f(x) ∉A and the reduction does not hold
- if x∉A, then f(x) ∈A, but A contains exactly the elements not in A, so f(x) ∉A and the reduction does not hold again

Exercise (2016-07-01)

Let A be a recursive set and let f1, f2: ℕ→ℕ be computable functions. Show that f: ℕ→ℕ defined as:

![Formula, read automatically: f(x) = {f1(x), x∈A f2(x), x∉ A](images/3b2eac187882.webp)

Does the result still hold if we weaken the assumptions and assume A r.e.? Explain how the proof fits, if so, or provide a counterexample, if not.

Solution

Giving A is a recursive set, we have that f(x) is defined and computable.

Considering f1 = φe1 and f2 = φe2 and we have:

![Formula, read automatically: f(x) = μw. ((S(e1, x, w1, w2) ∧(sg(XA(w)))) ∨(S(e1, x, w1, w2) ∨(sg(XA(w)))))](images/542c479e05f9.webp)

which is computable. If A is r.e., then χA is not computable, for example considering f1 = 1 and f2 = 0 we have:

![Formula, read automatically: f(x) = {1, x∈A 0, x∉A](images/f9dd0c72a01e.webp)

which is not computable.

Exercise (2016-07-01)

Show that a set A is r.e. iff there exists a function f: ℕ→ℕ computable such that A= img(f) =

![Formula, read automatically: {f(x): x∈ℕ}.](images/e03f61449ca1.webp)

Solution

If a set is r.e., the semicharacteristic function scA(x) is defined. We will define a simple function by composition, which is computable itself. For example, define g(x) = scA(x) ∗x.

Conversely, if there is a computable function with the specified properties, the set is r.e. Looking at the properties, we have the program is defined on itself, which means it uses its own index as computation (fixed point). In simpler terms, just consider e as the index of the program and f= φe as the computation over said program and define scA(x) = 1(μw. (S(e, (w)1, x, (w)2)))

Exercise (2021-09-07.solved)

Let A, B⊆ℕ. Define the reduction A≤mB. Show that A⊆N is r.e. iff A≤mK.

Solution

Let A, B⊆ℕ. We write A≤mK if ∃f: ℕ→ℕ total and computable s.t. ∀x∈ℕ, x∈A iff f(x) ∈B.

Set K is not recursive but is r.e. So, if A≤mK, A is r.e and we can write its semicharacteristic function as scA= scK∘f which is computable by composition.

On the converse implication, if A is r.e. there exists a total computable semicharacteristic function scA and consider the function of two arguments g(x, y) defined as scA(x) which is computable. By the smntheorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y) = scA(x).

It’s easy to see s is a reduction function of A

![Formula, read automatically: - if x∈A, then φs(x)(y) = g(x, y) = scA(x) = 1 ∀y∈ℕ, so s(x) ∈Ws(x) = N and s(x) ∈K - if x∉A, then φs(x)(y) = g(x, y) = scA(x) =↑ ∀y∈ℕ, so s(x) ∈Ws(x) = ∅ and s(x) ∉K](images/a7b767db47e9.webp)

Exercise (16-05-2020)

Let A, B⊆ℕ and consider A is finite and B≠∅, ℕ. Show A≤mB.

Solution

Recall the reduction definition; there exists a total computable function f: ℕ→ℕ s.t. ∀x∈ℕ

![Formula, read automatically: x∈A⇔f(x) ∈B](images/f70b93fd9029.webp)

If we know A is finite, there is a total computable function which describes it

![Formula, read automatically: χA(x) = {1, x∈A ↑, otℎerwise](images/7711dfe4bf5d.webp)

Given B is finite, there exists a function which is able to express the conditions of it:

![Formula, read automatically: g(x, y) = {1, x∈Wx ↑, otℎerwise](images/35f9c11ea808.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x∈ℕ, g(x, y) = φs(x)(y).

This is a correct reduction function:

![Formula, read automatically: - if x∈B, φs(x)(y) = 1, so Es(x) = 1 ≠ℕ≠∅ and so s∈A - if x∉Bφs(x)(y) =↑, so Es(x) = N, Ws(x) ≠∅ and so s∉A](images/f52ee564ee44.webp)

Exercise (15-07-2020)

Let A, B⊆ℕ. Define reduction for A≤mB. Is it true that if A is recursive and B is finite, not empty then A≤mB? Show it or give a counterexample. And without finiteness hypothesis for B? In case in general it doesn’t hold with B infinite and give a condition which allows to restore the property

Solution

Recall the reduction definition; there exists a total computable function f: ℕ→ℕ s.t. ∀x∈ℕ

![Formula, read automatically: x∈A⇔f(x) ∈B](images/4c5763661cd9.webp)

If A is recursive, we can have χA computable. If we consider it as such, we have:

![Formula, read automatically: χA(x) = {1, x∈A ↑, otℎerwise](images/6084578c52a1.webp)

If you consider a recursive set, you can have say A be the set of all even numbers and B containing only the number 2. In this case:

![Formula, read automatically: χA(x) = {1, ifx 2 ∈A ↑, otℎerwise](images/2dff9d336903.webp)

and

![Formula, read automatically: χB(x) = {1, if x= 2 ↑, otℎerwise](images/fc71eae694b6.webp)

Since A contains infinitely many elements and B contains only number 2, we can’t map back a function satisfying all properties of A.

If B is infinite, consider say the set of prime numbers Pr, which is infinite.

![Formula, read automatically: χB(x) = {1, if x∈Pr ↑, otℎerwise](images/f9cb38ea759f.webp)

and you have A recursive:

![Formula, read automatically: χA(x) = {1, x∈A ↑, otℎerwise](images/8837f172375d.webp)

We can’t possibly map all elements inside of the first set, given there are infinitely many non-prime numbers in the second set.

If B is r.e. then A is expressed finitely and recursive, so we can restore the property.

#### 22.8 CHARACTERIZATION OF SETS

Note: Know exactly how to prove recursiveness, particularly Rice-Shapiro exact definition, reduction from K and K and Rice’s theorem (both definition and proof which is used practically here). First see if set is saturated then try to prove if it is r.e. and from this one one move to recursive check.

![Image on page 304, not described yet](images/4b0ab1e7b1cd.webp)

The set is saturated (because it contains a non-trivial property), so {A= x\|ϕx∈A} s. t. A=

```
{f∈C| |dom(f)| ≥2}. We can write here a semicharacteristic function for this set, given it would be
```

possible for sure to find a value greater than 2 inside the domain, so we write:

![Formula, read automatically: scA(x) = 1(μw(H(x, x+ 2, y) = 1(μw(H(x, x+ 2, (w)2)](images/985fb1a192c6.webp)

By Rice’s theorem, this set is not recursive: considering e0 ∈ℕ, e1 ∈∅, we see e0 ∈A, e1 ∉A. Given the set is saturated, it is also not recursive by the theorem.

Given these observations, the complement of this set is also not r.e. and not recursive (otherwise both would be)

![Image on page 304, not described yet](images/df0af5f89dbb.webp)

We prove that K≤mA and define:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/33c9227cbf6b.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y).

We then define the semicharacteristic function of A like:

![Formula, read automatically: χA(x)) = 1(μw. H(x, x, (w)2) ∧S(x, (w)1, x, (w)2)](images/9541ee2c39ad.webp)

We then conclude A is r.e. while A is not.

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 304, not described yet](images/569422e10498.webp)

![Image on page 305, not described yet](images/175f1b92e3da.webp)

![Image on page 305, not described yet](images/53e65ae14098.webp)

We will try to prove the recursiveness of such set showing the reduction from the halting set K, specifically showing K≤mB.

If we can write a total computable function, by the smn-theorem, there will also be a semicharacteristic function showing B is computable and B is not. If we look at the properties of B, we see its domain and its image have common values, hence if we write a function having a value in K, it will easily hold for the main problem condition.

We can then write a function of two parameters, considering we want to accommodate the smn-theorem structure:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/dc8039fdf160.webp)

By the smn-theorem, there is a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y) and we see s is the desired reduction function. We can then write a semicharacteristic function for B as follows, using H (function halting in t steps) and the S function, which represents the “compute in t steps”, giving in this case x, after a number of steps, in this case after (w)2 composed component steps:

![Formula, read automatically: scB(x) = 1(μw. (H(x, x, (w)2) ∨S(x, (w)1, x, (w)2))](images/cd4a2f4c1cd1.webp)

We conclude this way B is r.e., while B is not, given K is not.

![Image on page 305, not described yet](images/a17796e789d3.webp)

We will try to show it is r.e., showing K≤mA as we did until now and we consider:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/dc8039fdf160.webp)

which is computable and by the smn-theorem, there exists a total computable function s: ℕ→ ℕ s. t. g(x, y) = φs(x)(y) and we see s is the desired reduction function. This infact shows that we will get φs(x)(y) = g(x, y) = 1 and the domain is over the naturals Ws(x) = ℕ.

This shows the function is computable, but we are not inside the set of even numbers, considering we halt always on an odd number, so we get Ws(x) ⊈P and so s(x) ∉A, so s(x) ∈A.

When x∉K we have that φs(x)(y) = g(x, y) = ↑, ∀y and so Ws(x) = ∅, Ws(x) ⊆P and so (x) ∈A, so s(x) ∉A. This holds, given A is r.e., given we can write the following semicharacteristic function:

![Formula, read automatically: scA(x) = 1(μw. (H(x, x, (w)2, ) ∨S(x, 2(w)1 + 1, (w)2)](images/311efcda7318.webp)

or even:

![Formula, read automatically: scA(x) = μw. H(x, 2(w)1 + 1, (w)2)](images/407a42a42000.webp)

(we can use directly this one given we are already in the stopping case, and we can see only this one). Therefore, A is not r.e.

![Image on page 306, not described yet](images/bf7d5ab44315.webp)

The set A is r.e. given we can write:

![Formula, read automatically: scA(x) = 1(μw. (S(x, y, z, t) ∧(z\> 1) ∧(x= yz))) = 1(μw. S(x, (w)1, (w)2, (w)3) ∧sg((w)2 −1) ∧sg\|x−(w)2 (w)3\|](images/ffa2d2cbef09.webp)

The set is also not recursive, considering:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/01053d35e14b.webp)

Thanks to smn-theorem, there exists a total computable function s: ℕ→ℕ which we show to be the correct reduction function:

- if x∈K, then φs(x)(y) = g(x, y) = 1 for each y∈ℕ. So, φs(x)(s(x)) = s(x)z for some z∈ℕ and

![Formula, read automatically: φs(x)(s(x)) ↓ thus s(x) ∈A](images/d4714d943c41.webp)

- if x∉K, then φs(x)(y) = g(x, y) ↑ for each y∈ℕ. Therefore, Ws(x) = ∅ and so s(x) ∉A

So, the converse of this set is also not r.e. and not recursive.

![Image on page 306, not described yet](images/c778583fe667.webp)

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 307, not described yet](images/032852feab92.webp)

![Image on page 307, not described yet](images/573c548a3aac.webp)

Let’s understand if the set is saturated, since A= {x \| φx∈A}, where A is the set of computable functions, while A is the set, that A= {f \| dom(f) ⊆img(f)} and it clearly is.

Let’s use Rice-Shapiro to conjecture that

- A is not r.e., since id∉A, dom(id) ⊆img(id) and there exists a finite subfunction θ, θ⊆f∨θ∈ A. Consider for instance ∅∈A, f(x) = x ∀x, f∉B, ∅⊆f
- A is not r.e., since id∉A but it admits ∅ as a finite subfunction and θ∈A

From Baldan 2021/2022 ending lessons:

![Image on page 307, not described yet](images/da61d45406e3.webp)

![Image on page 308, not described yet](images/3825089e0829.webp)

![Image on page 308, not described yet](images/0bf862cd0e03.webp)

![Image on page 308, not described yet](images/89abb96af1ca.webp)

![Image on page 308, not described yet](images/f245634b2c5a.webp)

The set A is saturated, given A= {x \| φx∈A} where A= {f \| dom(f) \> cod(f)\|.

By Rice-Shapiro theorem, we deduce:

- A is not r.e.

![Formula, read automatically: ∃f∉A: f(x) = x −. 1 ∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/ad0bebcc8cdc.webp)

![Formula, read automatically: θ(x) = {x −. 1, x≤1 ↑, otℎerwise](images/aadd76b9e77a.webp)

![Formula, read automatically: - A is not r.e. (A= {x∈ℕ \| \|Wx\| ≤\|Ex\|)](images/ca76e4e53ab4.webp)

![Formula, read automatically: ∃f∉A: 1∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/4b812d048330.webp)

![Formula, read automatically: θ(x) = {1, x= 1 ↑, otℎerwise](images/4d9af3a7181a.webp)

![Image on page 309, not described yet](images/a70c58857ef9.webp)

This appears as a computable function (given it is the composition of computable functions, using the product). We can characterize its semicharacteristic function as

![Formula, read automatically: scA(x) = {1, x∈A ↑, x∉A= 1(μw. S(x, (w)1 ∗x, (w)2 ∗y, (w)2)](images/0ba492ddb745.webp)

which is computable, so A is r.e.

We check if it’s also recursive and to do so we test it with a reduction from the halting set:

![Formula, read automatically: K≤mA (x∈K iff s(x) ∈A iff ∃y∈Ws(x), ∃k∈ℕ s. t. y= k∗s(x))](images/0119e405e21a.webp)

We consider a function of two arguments:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, x∉K= ΨU(scK(x, x))](images/9fe68781a702.webp)

which is computable (given both halting set and the function with usage of smn-theorem work on the same index, that’s why the universal function is used).

Thanks to smn-theorem, there exists a total computable function s: ℕ→ℕ which we show to be the correct reduction function:

- if x∈K, then φs(x)(y) = g(x, y) = 1 for each y∈ℕ. So, φs(x)(1) = 1 = s(x) ∗1 thus s(x) ∈A - if x∉K, then φs(x)(y) = g(x, y) ↑ for each y∈ℕ. Therefore, there is no such y such that

![Formula, read automatically: φs(x)(y) = x∗y. Thus, s(x) ∉A](images/4256502fb9b7.webp)

Since A is r.e. but not recursive, then A is not recursive and also not r.e.

![Image on page 309, not described yet](images/727e4c9d91cc.webp)

The set is saturated, given A = {x \| φx∈A} where A= {f \| \|dom(f) ∩cod(f)\| = 1}.

By Rice-Shapiro theorem, we deduce:

- A is not r.e.

![Formula, read automatically: ∃f∉A: f(x) = id∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/698c916dc492.webp)

![Formula, read automatically: θ(x) = {0, if x= 0 ↑, otℎerwise](images/6c9eddf5cfef.webp)

This way, the domain and codomain of normal set will be 0 (while the same – so, domain/codomain – will be 1 for the complement). Therefore, θ∈A.

- A is not r.e.

![Formula, read automatically: ∃f∉A: f(x) = ∅∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/12deb24be672.webp)

Such function can be the always undefined function, for which it holds ∅∈A, considering cod(θ) = dom(θ) = ∅. Therefore, θ∈A.

Since A is not r.e. then is not recursive, and also the same can be said for the complement.

![Image on page 311, not described yet](images/1c0a0c744387.webp)

Let’s start reasoning from A, which considers an increasing φx, in a way such that ∀y\< z, f(y) \< f(z). This means that for every two values we put inside our total function composed by the two ones, we get the same output, in such a way that ∀y, ∀z, φy= φz. Just a bit of formalization here, it means the set is saturated.

We might use Rice’s theorem to prove this, only needing to define the function not inside the empty set and not over the naturals. So, let’s use the set of computable functions A, in which we know φx is sharply increasing, in which we know A= {x∈ℕ \| φx∈a}.

By Rice-Shapiro, ∃f, f∉A, ∃θ⊆f, θ finite, θ∉A, we want to understand if the set if r.e. or not. A function which is always in A is the identity function, which is total.

![Formula, read automatically: Having id∈A, ∀θ⊆id, θ finite, θ∉A.](images/c729a1372817.webp)

We can also use the empty set function, which is ∅∈A, given it is defined and again, this is inside the identity, so ∅⊆id∉A.

So, we showed A is not r.e., using the computable set A and properties alike.

If A= ∅ on some points, it means this is recursive. The complement, at this point, probably won’t be. We can try to write a semicharacteristic function showing the complement is r.e.

We want the function x to stop with input z with t steps, so S(x, z, x, t). The function will stop eventually, so y∈Wx, given x is total, so φx(y) ↓, so H(x, y, t). Again, w represents a tuple. This will end in t steps, giving in output a value such that the initial property is defined.

We check the y (so, the third element in tuple, given w= (z, t, y), halting effectively in t steps over the search of y, given y, z elements, so its sum will be ordered the same way

![Formula, read automatically: scA(x) = 1(μw. S(x, (w)1, x, (w)2) ∨((x= f((w)3 + (w)4)) ∧H(x, (w)3, (w)2))](images/ecc47ec1e7cf.webp)

Hence, we will write:

![Formula, read automatically: scA(x) = 1(μz. S(x, (w)1, (w)2 + (w)3, t) ∨S(x, (w)1 + (w)2 + 1, (w)3, (w)4)](images/209714f9820c.webp)

This is a combination of tuples, considering the sum will always be in the same order, so combining it this way will allow us to halt obtaining in the S function a value (w)4 effectively.

Therefore, given on the complement Rice’s theorem properties hold, A is not recursive.

![Image on page 312, not described yet](images/1773a5635cc0.webp)

We start from understanding if the set is saturated or not and use Rice-Shapiro to guess the set is not r.e. We also need to see, for Rice’s theorem, it is not empty or not the naturals. A= {f∈C \| f almost total} using Rice-Shapiro and guess it is not r.e.

We show there is, using the identity function, which is total and r.e.

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 312, not described yet](images/c8ce51374812.webp)

![Image on page 312, not described yet](images/fd604b13f9dc.webp)

The set is saturated, considering A = {x∈ℕ: φx∈A} where A= {f \| dom(f) ∩cod(f) = ∅).

We now use Rice-Shapiro to argue both sets are not r.e.

- A not r.e.

In this case a subfunction clearly in this set is θ= ∅ ∈A, while id∉A (because dom(f) ∩cod(f) = ℕ≠ ∅)

- A not r.e.

Consider the complement of this set is A= {x∈ℕ: Wx∩Ex≠∅}.

In this case, simply reuse the functions of before: id∈A, θ= ∅∉A.

Given the two sets are not r.e. they are also not recursive.

![Image on page 313, not described yet](images/8d7e1fc87c6c.webp)

The set is saturated, considering A = {x∈φx∈A}, where A= {f \| cod(f) = dom(f) + 1.

By Rice-Shapiro theorem, we deduce:

- A is not r.e.

![Formula, read automatically: ∃f∉A: f(x) = id∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/698c916dc492.webp)

Infact, define:

![Formula, read automatically: θ(x) = {x+ 1, if x≥0 ↑, otℎerwise](images/564605c236b3.webp)

Using the identity, we have id∉A given cod(id) = ℕ≠dom(f) + 1 = ℕ∖{1}. The always undefined function respects the conditions of this case, so it’s correct also using that (given it exists inside the domain and codomain)

- A is not r.e.

![Formula, read automatically: ∃f∉A: f(x) = 1 ∉A, ∃θ⊆f, θ finite s. t. θ∈A](images/f7f6ed337f79.webp)

In this case, considering there are the complementary conditions, we have to use them to create a function using x and putting it inside its domain.

![Formula, read automatically: f(x) = {1, x≤1 x, otℎerwise](images/4c592628a562.webp)

and

![Formula, read automatically: θ(x) = {1, x= 1 ↑, otℎerwise](images/4d9af3a7181a.webp)

with cod(f) = dom(f) + 1 = ℕ+ 1 and θ⊆f, θ∈A with cod(θ) ≠dom(θ) + 1.

![Image on page 313, not described yet](images/852b193a4422.webp)

The set is saturated, because it’s trivial to check if the codomain it’s made of even numbers. We might argue it is not r.e. using the reduction from the complement of halting set (longer than Rice-Shapiro to do the same thing). Define:

![Formula, read automatically: g(x, y) = {2y, if ¬H(x, x, y) 1, otℎerwise](images/74847d047e82.webp)

The function f can be defined as computable, considering we defined it is even when it does not halt, otherwise it is odd (important later).

So, f can be written as f(x, y) = 2y∗sg(χH(x, x, y)) + χH(x, x, y). By the smn-theorem, φs(x)(y) ∀x, y∈ℕ, which can be used as a reduction function.

- if x∈K

In this case, the computation halts (so, H(x, x, y) = 0) and we get φs(x) = g(x, y) = 2y for all y and so the domain is made by even numbers and s(x) ∈A

- if x∉K, the function halts giving 1 as number, so χH(x, x, y) = 1 and φs(x)(y) = 1, having 1 inside the domain but not as an even number. Hence, s(x) ∉A.

![Image on page 314, not described yet](images/0a5a8b65e501.webp)

In this problem, it’s convenient to try to use a reduction from the halting set, so try to K≤ mA. The reduction function can be shown to be:

![Formula, read automatically: g(x, y) = {0, x∈K ↑, otℎerwise](images/9ed6c19b1b7b.webp)

and is computable since it is defined by cases. By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, this can be shown to be the correct reduction function from K≤mA.

![Formula, read automatically: - if x∈K, g(x, y) = φs(x)(y) = 0. Therefore, s(x) ∈Ws(x) = ℕ and s(x) ∈A - if x∉K, g(x, y) = φs(x)(y) = ↑. Therefore, s(x) ∉Ws(x) = ∅ and s(x) ∉A](images/d0236b541d60.webp)

This set is not recursive, but it is r.e., since we can write its semicharacteristic function:

![Formula, read automatically: scA(x) = sg(x+ 1 −φx(x))](images/77c1a2399805.webp)

Since A not r.e. nor recursive, also A is not r.e.

![Image on page 314, not described yet](images/79b821f0c776.webp)

Again, we try to use a reduction from the halting set, so try to K≤ m A. The reduction function can be shown to be:

![Formula, read automatically: g(x, y) = {y2, x∈K ↑, otℎerwise](images/150aedea595f.webp)

This is computable, since g(x, y) = y2 ∗scK(x). By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y). This can be shown to be the correct reduction function, since:

![Formula, read automatically: - if x∈K, φs(x)(y) = g(x, y) = y2 ∀y∈ℕ. Therefore, s(x) ∈Ws(x) = ℕ and s(x) ∈A](images/7a23d87cadc3.webp)

- if x∉K then φs(x)(y) = g(x, y) ↑∀y∈ℕ. Therefore, s(x) ∉Ws(x) = ∅ and s(x) ∉A

Since we can write the following semicharacteristic function, A is r.e. (we use the universal function since basically we are using as index x to find when the same function is stopping on x (φx) to retrieve x2)

![Formula, read automatically: scA(x) = 1(μw. \|x2 −φx(x)) \|= 1(μw. \|x2 −ΨU(x, x))) \|](images/d91feb728bc2.webp)

which is computable. Since A is not recursive but r.e., A is not r.e. and not recursive.

![Image on page 315, not described yet](images/c590b8662abe.webp)

Given the function does not terminate, one can argue a reduction from the complement of the halting set, so K.

(K≤mA). The reduction function can be shown to be:

![Formula, read automatically: f(x, y) = {0, if H(x, x, y), so if x∈K ↑, otℎerwise](images/4c687a2971a8.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s.t. ∀x, y∈ℕ, φs(x)(y) = f(x, y). This is a correct reduction function, considering:

- if x∈K then φs(x)(y) = g(x, y) = 0 ∀y∈ℕ, with s(x) ∈A
- if x∈K then φs(x)(y) = g(x, y) = ↑ ∀y∈ℕ, with s(x) ∉A

Considering K is not recursive nor r.e., A is not recursive or r.e. either (K≤mA). The reduction function can be shown to be:

![Formula, read automatically: f(x, y) = {0, if ¬H(x, x, y) ↑, otℎerwise](images/b1b84424bff1.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s.t. ∀x, y∈ℕ, φs(x)(y) = g(x, y). This is a correct reduction function, considering:

- if x∈K then φs(x)(y) = g(x, y) = 0 ∀y∈ℕ, with s(x) ∈A
- if x∈K then φs(x)(y) = g(x, y) = ↑ ∀y∈ℕ, with s(x) ∉A

Considering K is not recursive nor r.e., A is not recursive or r.e. either

![Image on page 315, not described yet](images/f437a6064184.webp)

The set A is saturated, since A = {x∶φx∈A}, since A= {f∈C: dom(f) = cod(f)}. We can use Rice- Shapiro’s theorem to prove the following:

- A not r.e.

![Formula, read automatically: ∃f. C, f∈A∧∀θ⊆f finite, θ∈A](images/7d89893a8796.webp)

With the specified requirements, we find:

![Formula, read automatically: f(x) = {1, x∈A ↑, otℎerwise](images/d21f86560b02.webp)

![Formula, read automatically: This way, θ⊆f, θ∈A, dom(f) = {1} ≠cod(f) = {N∖1}.](images/cfc3ef4f2487.webp)

- A not r.e.

![Formula, read automatically: ∃f. C, f∈A ∧∀θ⊆f finite, θ∈A](images/d06c23107a6c.webp)

If we have the previous function definition, we have θ∉A. Moreover, consider the always undefined function θ∈A. Since θ⊆f, θ finite, θ∈A since dom(∅) = cod(∅) = ∅

![Image on page 316, not described yet](images/4e5bc97f51b7.webp)

This is an interesting exercise, similar to 8.51

Set B can be defined as B= {x∈K∧H(x, x, y−1). B is r.e. given we can express it like (using the pair encoding instead of (w) – because we use the latter only because we miss π, this is proven by theory):

![Formula, read automatically: scB(x) = scK(π1(z)) ∗scH(π1(z), π1(z), π2(z) −1)](images/81c4d4c83156.webp)

Set B is recursive, considering B can be defined as:

![Formula, read automatically: χB= {y, Px(x) ↓ ↑, otℎerwise= sg(\|f(x) −y)\|](images/379fdb026051.webp)

which is computable. So, B is considered recursive.

Set B is r.e., considering B is r.e. and also recursive, hence they are both recursive.

![Image on page 316, not described yet](images/9d313aa28b05.webp)

(K≤mA). The reduction function can be shown to be:

![Formula, read automatically: f(x, y) = {y, if ¬H(x, x, y) ↑, otℎerwise](images/c8d6777c77f1.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s.t. ∀x, y∈ℕ, φs(x)(y) = g(x, y). This is a correct reduction function, considering:

- if x∈K then φs(x)(y) = g(x, y) = y ∀y∈ℕ, with φs(x)(s(x)) = y∈ℕ, so s(x) ∈A - if x∈K then φs(x)(y) = g(x, y) = ↑ ∀y∈ℕ, with Ws(x) = ∅, so φs(x)(s(x)) ↑, so s(x) ∉A

Considering K is not recursive nor r.e., A is not recursive or r.e. either.

![Image on page 317, not described yet](images/3ac94d359cc4.webp)

It’s the same exercise as 8.6 and very similar to 8.49. Basically, no finite subfunction can be here, concluding easily by Rice-Shapiro.

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 317, not described yet](images/a8df9ead83af.webp)

![Image on page 317, not described yet](images/6856fcbdd2c3.webp)

![Image on page 317, not described yet](images/a5cc7cd5ae0b.webp)

![Image on page 318, not described yet](images/1e94623b64cb.webp)

![Image on page 318, not described yet](images/aac785037690.webp)

![Image on page 319, not described yet](images/000c08ac63e5.webp)

![Image on page 319, not described yet](images/d97009bcb17c.webp)

![Image on page 320, not described yet](images/782da2838081.webp)

![Image on page 321, not described yet](images/1b7f8684ac08.webp)

(Also present in the exam 2016-07-01)

![Image on page 322, not described yet](images/7eececf0ff2c.webp)

We show that K≤mA and A is not recursive, defining a function like:

![Formula, read automatically: g(x, y) = {y+ 1, if x∈K ↑, otℎerwise](images/19322d5f90fd.webp)

The function g(x, y) is computable since g(x, y) = (y+ 1) ∗scK(x). Bu the smn-theorem, there exists a total computable function s: ℕ→ℕ s.t. ∀x, y∈ℕ, then φs(x)(y) = g(x, y).

This can be shown the correct reduction function, since:

![Formula, read automatically: - if x∈K, we have φs(x) = g(x, y) = y+ 1 ∀y∈ℕ and so s(x) ∈Ws(x) = ℕ and φs(x)(s(x)) = s(x) + 1 \> s(x) and s(x) ∈A.](images/4150593afa73.webp)

- if x∉K then φs(x)(y) = g(x, y) ↑∀y∈ℕ and therefore s(x) ∉Ws(x) = ∅ then s(x) ∉A.

The set A can be expressed by a semicharacteristic function like the following:

![Formula, read automatically: scA(x) = 1(μw. (x+ 1) −. φx(x)) = 1(μw. (x+ 1) −. ΨU(x, x))](images/2fa6f11d05db.webp)

hence it is r.e. Since this holds, A is not r.e. or recursive either.

![Image on page 322, not described yet](images/21f51d4e131e.webp)

Set A is not recursive, given there is a reduction from the halting set, so K≤mA. Consider:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/e32d3fdd1737.webp)

which is computable. Therefore, by the smn theorem there exists a total computable function s: ℕ→ ℕ s. t. g(x, y) = φs(x)(y). This is shown to be a correct reduction function:

![Formula, read automatically: - if x∈K, φs(x)(y) = g(x, y) = 1 ∀y∈ℕ. Hence, Ws(x) = ℕ and f(Ws(x)) = f(ℕ) = img(f). So,](images/41aaa27b68e5.webp)

there exists z∈f(Ws(x)) s. t. x\< z so y∈Ws(x) s. t. s(x) \< f(y). So, s(x) ∈A

- if x∈K, φs(x)(y) = g(x, y) =↑∀y∈ℕ. Hence, Ws(x) = ∅ and so there is no y s. t. s(x) \< f(y).

![Formula, read automatically: So, s(x) ∉A](images/a22ed6d7004f.webp)

![Image on page 323, not described yet](images/8489fce9ef61.webp)

![Image on page 323, not described yet](images/40f6630f55ec.webp)

Set B is not recursive, considering:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/7d862aedab66.webp)

which is computable, given g(x, y) = f(x) ∗scK(x). Therefore, by the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y).

This is a correct reduction function:

![Formula, read automatically: - if x∈K, φs(x)(y) = g(x, y) = 1 ∀y and so Ws(x) = ℕ and s(x)s(x) = ℕ, so x∈B - if x∉K, φs(x)(y) = g(x, y) =↑∀y and so Ws(x) = ∅ and so x∉B](images/47393d3b4b97.webp)

Set B is also r.e., given:

![Formula, read automatically: scA(x) = μw. (H(x, (w)1, (w)2)](images/23c12bc2b8dc.webp)

Therefore, B is not r.e. (also not recursive, otherwise both sets would be recursive).

![Image on page 324, not described yet](images/5a0dd77dd15e.webp)

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 324, not described yet](images/f6598662da8b.webp)

![Image on page 324, not described yet](images/90c4916481bf.webp)

(Basically, it’s adapting exercise 8.32 here)

We try a reduction from the halting problem, so we argue K≤mV:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/c4ffe0774f10.webp)

The function g(x, y) is computable, given g(x, y) = scK(y) and by the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).

This is a correct reduction function, because:

![Formula, read automatically: - if x∈K, φs(x)(y) = y ∀y∈ℕ, so we can take s(x) ∈Ws(x) and 1 ∈Es(x) = ℕ and so s(x) ∈V](images/53cf27614bfb.webp)

![Formula, read automatically: - if x∉K, φs(x)(y) ↑ ∀y∈ℕ, so we can take s(x) ∉Ws(x) = ∅ and so s(x) ∉V](images/d9e63ea21505.webp)

A is r.e. since we can write:

![Formula, read automatically: scA(x) = 1(μw. H(x, y, k, x) ∧(y∗k= x))](images/6402848c6ef1.webp)

![Formula, read automatically: scA(x) = 1(μw. χH(x, (w)1, (w)2, (w)3) ∧((w)2 ∗(w)3 = x))](images/d04dca8e605e.webp)

Given A is r.e. then it is not recursive (one could use Rice’s theorem here) and also A is not recursive (otherwise both would be recursive) or r.e.

![Image on page 325, not described yet](images/7e819fb79887.webp)

We argue V is saturated because B= {x \| φx∈ℬ} where ℬ= {f∈C \| dom(f) \> 1}

- A is not r.e.

![Formula, read automatically: f(x) = {1, x≤1 x, otℎerwise](images/4c592628a562.webp)

![Formula, read automatically: θ(x) = {1, x\< 1 x, otℎerwise](images/b158177ccf10.webp)

We see f∈A but θ∉A and so A is not r.e.

- A is not r.e.

The previously defined θ∈A but consider ∅∉A, given \|Wx\| = ∅≠ℕ (wℎere n\> 1)

Given both sets are not r.e. they are also not recursive.

![Image on page 325, not described yet](images/b230a17becf9.webp)

Following the definition:

x∈P reduces to x∈Pr if there exists a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ, x∈P⇔f(x) ∈Pr Define a function of two arguments as follows:

![Formula, read automatically: g(x, y) = {2 + x, x∈P = qt(2, y) + x+ μz. rm(2, y) y ↑, otℎerwise](images/f57bf7ed9a0d.webp)

which is computable.

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).

This is a correct reduction function, because:

![Formula, read automatically: - if x∈P, φs(x)(y) = y 2 + x ∀y∈ℕ, so we can take s(x) ∈Ws(x) s. t. p∈Pr and so p 2 + x∈Es(x) s.t. 2 + x∈ℕ and 1 ∈Es(x) = ℕ and so s(x) ∈Pr p](images/b7fea0d18b9f.webp)

![Formula, read automatically: - if x∉P, φs(x)(y) ↑ ∀y∈ℕ, so we can take s(x) ∉Ws(x) = ∅ and so s(x) ∉Pr](images/d0d30d1f6b46.webp)

Following the definition:

x∈Pr reduces to x∈P if there exists a total computable function f: ℕ→ℕ s. t. ∀x∈ℕ, x∈Pr⇔f(x) ∈P

![Formula, read automatically: g(x, y) = {p, x∈Pr ↑, otℎerwise= μz. \|sg(g(x, y)−.p)\|](images/77c7a76ad2fd.webp)

which is computable.

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).

This is a correct reduction function, because:

![Formula, read automatically: - if x∈Pr, φs(x)(y) = p ∀y∈ℕ, so we can take s(x) ∈Ws(x) s. t. p∈P and so p∈Es(x) = ℕ s.t. so s(x) ∈P](images/e1075c1b0b4f.webp)

![Formula, read automatically: - if x∉Pr, φs(x)(y) ↑ ∀y∈ℕ, so we can take s(x) ∉Ws(x) = ∅ and so s(x) ∉P](images/5a701f657122.webp)

![Image on page 326, not described yet](images/dbc3f5669107.webp)

![Image on page 326, not described yet](images/a2961257c817.webp)

ù

![Image on page 326, not described yet](images/fe4424b96eee.webp)

B is saturated given B= {x \| φx(x) ∈ℬ} so ℬ= {f∈C \| img(f) ∩cod(f) ≠∅}. Using Rice-Shapiro, we argue that:

- B is not r.e.

Consider for example id∈ℬ given ℬ= {f \| img(f) ∩cod(f)} = ℕ≠∅ and both image and codomain are finite and consider no finite subfunction can be inside B

- B is not r.e.

Consider ∅ (always undefined function) which conversely is definitely in this set given ℬ= {f \| img(f) ∩ cod(f)} = ∅, which is exactly what we want (so θ∈ℬ)

Given both sets are not r.e. they are both not recursive.

![Image on page 326, not described yet](images/1276a6d33ca1.webp)

As solved by Baldan by Moodle 2020-2021.

If A is saturated, A= {x \| φx∈A} where A= {g \| img(f) ∩img(g) = ∅}

- A not r.e.

f∉A img(g) ∩img(f) \| = img(f) ≠∅ because f is total

![Formula, read automatically: ∅⊆f img(f) ∩img(∅) ⇒∅∈A](images/c2db5ceb028f.webp)

So, A is not recursive ⇒A not recursive

- A not r.e.

![Formula, read automatically: Let e s. t. φe= f](images/d09e53dec671.webp)

![Formula, read automatically: scA(x) = look for y common output of "x" and "e"](images/72cff3b7786c.webp)

![Formula, read automatically: ⇒look for y, z1 input for x, z2 input for e s. t. x on z1 produces y and e on z2 produces y](images/47673d02de50.webp)

![Formula, read automatically: = μw. S(x, (w)2, (w)1, (w)4) ∧S(e, (w)3, (w)1, (w)4)](images/99c241692c44.webp)

![Formula, read automatically: where (w)1 = y, (w)2 = z1, (w)3 = z2, (w)4 = t](images/c3e351148da3.webp)

![Image on page 327, not described yet](images/92b3c799b224.webp)

As solved by an old tutor:

![Image on page 327, not described yet](images/4ee11ccb1680.webp)

![Image on page 327, not described yet](images/603dc77d7e16.webp)

![Image on page 327, not described yet](images/60089d8cea80.webp)

![Image on page 328, not described yet](images/df89180f0c9e.webp)

This is present inside 2012-06-20.

Define:

![Formula, read automatically: g(x, y) = {y, if ¬H(x, x, y) ↑, otℎerwise](images/cbacd28a9fee.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y) and this is shown to be the correct reduction function:

- if x∈K, g(x, y) = φs(x)(y) = y and H(x, x, y) does not terminate. So, we have s(x) ∈

![Formula, read automatically: Ws(x), φs(x)(s(x)) = s(x). Therefore, s(x) ∈A](images/cda8813c3466.webp)

![Formula, read automatically: - if x∉K, g(x, y) = φs(x)(y) = g(x, y) ↑∀y∈N. Therefore, s(x) ∉Ws(x) = ∅. So, s(x) ∉A.](images/41171809c50d.webp)

![Image on page 328, not described yet](images/f072da232e21.webp)

As solved by an old tutor mentioned in beginning of this chapter:

![Image on page 328, not described yet](images/664b0235f154.webp)

![Image on page 328, not described yet](images/b9691376cd98.webp)

Given the following ones are not different and are already solved (I solved them myself as exercise, but nothing new to note, I’ll paste them here for the sake of completeness)

![Image on page 329, not described yet](images/27b23067a2b6.webp)

![Image on page 329, not described yet](images/56b91128e23c.webp)

![Image on page 329, not described yet](images/efbf74016fd8.webp)

![Image on page 330, not described yet](images/1a745c65f94b.webp)

![Image on page 330, not described yet](images/a276d49326f7.webp)

![Image on page 331, not described yet](images/933a8715458f.webp)

![Image on page 331, not described yet](images/eb686b728ee3.webp)

![Image on page 331, not described yet](images/84d937701fd9.webp)

![Image on page 332, not described yet](images/0680158bee4b.webp)

![Image on page 332, not described yet](images/bc2b1b860c42.webp)

![Image on page 332, not described yet](images/f87aaa146a43.webp)

![Image on page 332, not described yet](images/d9613478d255.webp)

![Image on page 333, not described yet](images/c94267043469.webp)

![Image on page 333, not described yet](images/292cc56f40c7.webp)

![Image on page 333, not described yet](images/89db2544aa39.webp)

![Image on page 334, not described yet](images/f5b7ce9258c6.webp)

![Image on page 334, not described yet](images/11302115d064.webp)

![Image on page 334, not described yet](images/0a0ec31647ee.webp)

![Image on page 335, not described yet](images/b1eef6ad3835.webp)

![Image on page 335, not described yet](images/0d2deb13b065.webp)

![Image on page 336, not described yet](images/f01c50f70b7b.webp)

![Image on page 336, not described yet](images/9d481c356d6f.webp)

This is also present inside exam 2016-07-01.

Comments aside, set B is saturated, considering B = {x∶yx∈ℬ}, where ℬ= {f∈C: ∀y∈dom(f). ∃z∈ dom(f). (y\< z) ∧(f(y) \> f(z))}}. Using Rice-Shapiro we show that:

- B is not r.e.

Consider id∉B considering all values must be ordered and different from each other, but there exists a finite subfunction θ for which it holds θ⊆id, θ∉ℬ. This subfunction is the always undefined one, so ∅. So, this set is not r.e.

- B is not r.e.

In this case, there is a finite subfunction which is not inside the complement, which again is the always undefined function, so B= C∖{∅}. Consider the modified definition of this set, which is:

![Formula, read automatically: B= {f \| ∃ y∈dom(f). ∀z\> y. (z∉dom(f)) ∨(f(y) ≤f(z))}](images/6d3e5328edc9.webp)

In this case, it is possible to write a semicharacteristic function, considering we are interested in making the set halt and it holds that χB = scB ∗x, where scB= 1(μw. H(x, (w)1, (w)2)).

Given it is r.e, to understand if this is also recursive, we have to use Rice’s theorem.

We showed before already the set ≠∅. There also holds B ≠N and we know B is saturated and it’s easy to see (literally copying what was present before) that B is saturated. So, this is not recursive.

![Image on page 337, not described yet](images/aec4ea55c735.webp)

![Image on page 337, not described yet](images/c4e6aa542235.webp)

![Image on page 338, not described yet](images/097b5451f898.webp)

Exercises (2022-01-19)

![Image on page 338, not described yet](images/9cf0a029a549.webp)

![Image on page 338, not described yet](images/b7615c856ca1.webp)

![Image on page 339, not described yet](images/7f28387c2ea3.webp)

Exercise (2022-06-17)

![Image on page 339, not described yet](images/4468a4bc5aea.webp)

![Image on page 339, not described yet](images/5f381eea320b.webp)

Exercises (2023-02-01)

![Image on page 340, not described yet](images/f29c8902c63b.webp)

![Image on page 340, not described yet](images/3ab4bf05f1e0.webp)

![Image on page 341, not described yet](images/92c543ba0762.webp)

Exercises (2023-02-20)

![Image on page 341, not described yet](images/917397a74d5a.webp)

![Image on page 342, not described yet](images/afc713319b74.webp)

![Image on page 342, not described yet](images/b7a3214e72ab.webp)

Exercise (2021-06-30-solved)

Study from the point of view of recursiveness the set A = {x∈ℕ \| P∩Wx= ∅}, where P is the set of even numbers and determine if A and A are recursive/r.e.

Solution

Observe A is saturated, considering A = {x∈ℕ \| φx∈A} where A= {f \|P∩dom(f) = ∅}.

Using Rice-Shapiro, A is not r.e. Specifically, considering the set of computable functions, we will prove

![Formula, read automatically: ∃f∈C. f∉A ∧∃θ⊆f finite, θ∈A ⇒A not r.e.](images/8e8119f3ce3a.webp)

Consider id∉A, given P∩dom(f) = P≠∅ while the always undefined function ∅∈A, given P∩ dom(f) = ∅∩P= ∅. Using Rice’s theorem, considering A ≠∅ and A ≠N, also A saturated, we conclude this set is not recursive.

Let’s try to show the same for A using Rice-Shapiro in the same way. Define:

![Formula, read automatically: f(x) = {2, x≡0 mod 2 ↑, otℎerwise](images/970c1c7d9afa.webp)

and

![Formula, read automatically: θ(x) = {2, x≥2 ↑, otℎerwise](images/b6edfd6c54cc.webp)

Clearly, f∈A but there isn’t a function θ which is not inside A. So, Rice-Shapiro fails.

This maybe represents A is r.e., so let’s try to write the semicharacteristic function:

![Formula, read automatically: scA = μw. H(x, 2 ∗(w)1, (w)2)](images/2ec3f10769e5.webp)

So, A is r.e. and not recursive, A is neither r.e. nor recursive.

Exercise (2021-06-30-solved)

Study from the point of view of recursiveness the set B= {x∈ℕ \| ∃y, z∈Wx . x= y∗z} and determine if B and B are recursive/r.e.

Solution

Set B is not recursive and we show it via K≤mB. To do so, consider the following function:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise](images/b5236b6d7b5c.webp)

Such function is computable, considering g(x, y) = scK. By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) ∀n∈ℕ.

s can be considered the correct reduction function, infact:

- if x∈K, g(x, y) = φs(x)(y) ∗1 = φs(x)(y) ∀y∈ℕ. Infact, Ws(x) = N having s(x) = 1 ∗s(x)

![Formula, read automatically: and so s(x) ∈B](images/dc1f0db54a91.webp)

- if x∉K, g(x, y) = φs(x)(y) = ↑∀y∈ℕ. Infact, Ws(x) = ∅ and so there cannot exist indices

![Formula, read automatically: y, z s. t. s(x) = y∗z∈Ws(x). So, s(x) ∉B](images/0292aaaffae6.webp)

Is B r.e.? Yes, it is, considering a semicharacteristic function can be defined:

![Formula, read automatically: scB(x) = 1(μw. (H(x, (w)1, (w)3) ∧H(x, (w)2, (w)3) ∧x= (w)2 ∗(w)3)](images/03e038fffde5.webp)

which is computable. So, B is r.e. and not recursive, so B is not r.e. (otherwise, they would be both recursive) so B is not recursive.

Exercise (2021-02-25-solved.pdf)

Study the recursiveness of set A= {x∈N \| Wx= Ex}, i.e. establish if A and A are recursive/r.e.

Solution

We observe first A is saturated, considering it can be defined with the set of computable functions A=

![Formula, read automatically: {x∈N \| dom(f) ∖cod(f)} for the set A = {x∈ℕ \| φx∈A}](images/1fdeb4db86fd.webp)

Using Rice-Shapiro’s theorem, the following are not r.e and not recursive.

- A not r.e.

To show this we define:

![Formula, read automatically: f(x) = {↑, x= 0 x, otℎerwise](images/9ac1f1d2d9a5.webp)

Note f∈A given dom(F) = {N} ∖{0} and cod(f) = {0}. Problem is, there is no finite subfunction able to compute this in the complement set, given dom(θ) and cod(θ) are finite and can’t be complement one of the other, given that set would be infinite, but here is finite. For Rice-Shapiro, we conclude A is not r.e - A not r.e.

In this case, we have that A = {x∈ℕ \| φx∉A}. We use the empty function ∅∈A, θ= ∅ given dom (f) ≠cod(f) = ∅ and they compute a different value, hence there exists a finite subfunction but different from all the set values. So, for Rice-Shapiro, we conclude this is not r.e.

Exercise (2021-02-25-solved.pdf)

Study the recursiveness of set A= {x∈N \| Wx∖Ex finite}, i.e. establish if A and A are recursive/recursively enumerable

Solution

Observe A is a saturated set given A = {x ∈N \| φx∈A} where A= {f \| dom(f) ∖cod(f)} is finite, hence A= {f \| dom(f) = cod(f)}. Using Rice-Shapiro’s theorem, both sets are not r.e.

- A not r.e.

We use the constant function 1∈A, given dom(1) ∖cod(1) = ℕ∖{1} is not finite and with the empty function ∅⊆1, ∅∈A, given dom(f) ∖cod(f) = ∅ finite and by Rice-Shapiro, A is not r.e.

- A not r.e.

Again, the constant function 1∈A but no finite subfunction ∈A, considering dom(θ) and cod(θ) are finite and also dom(f) ∖cod(f) is finite. Hence, by Rice-Shapiro, A is not r.e.

Exercise (2021-02-25-solved.pdf)

Study the recursiveness of set B= {x∈ℕ \| ∃y. (x≤y≤2x∧y∈Wx)}, i.e. establish B and B are recursive/r.e.

Solution

Let’s use a reduction for the halting set showing B is not recursive, arguing that K≤mB and to prove this, we know its semicharacteristic function is made by two arguments and is like:

![Formula, read automatically: scK(x) = g(x, y) = {1, x∈WK ↑, otℎerwise](images/c6d5630ce651.webp)

This function is computable and by the smn-theorem, there exists a total computable function s: ℕ→ ℕ s. t. φs(x)(y) = g(x, y) ∀x, y∈ℕ and this is the reduction function. To argue this last one:

- if x∈K, then g(x, y) = φs(x)(y) = 1 ∀x∈ℕ and for sure y∈Wx s. t. s(x) ≤y≤2s(x) for a

![Formula, read automatically: function y= s(x), so s(x) ∈B](images/054b2402dc27.webp)

- if x∉K, then g(x, y) = φs(x) ↑∀y∈ℕ so Ws(x) = ∅ and there is no such function y=

![Formula, read automatically: 2x s. t. s(x) ≤y≤2s(x) and so x∉B.](images/4be1ca911f49.webp)

Given these assumptions, the set B has a semicharacteristic function, which can be expressed by the halting oracle H and the function S terminating in t steps. In this case, the rule is to respect the definition of function inside x≤y≤2x, s.t.:

![Formula, read automatically: scB(x) = 1(μw. (H(x, (w)1, (w)2) ∧(x≤(w)1 ≤2x))](images/7475dbd3cb6b.webp)

is computable. By the same assumption, there is no function able to express the complement and B is not recursive.

Exercise (2021-02-09-solved.pdf)

Study the recursiveness of set B= {x∈N \| 3x∈Ex}, i.e. establish if B and B are recursive/r.e.

Solution

The set B is not recursive since we can show by a reduction for the halting problem K≤mB. In this case, we consider g(x, y) = y if x∈K and g(x, y) = scK(x) ∗y. By the smn-theorem, there is a total computable function s: ℕ→ℕ s. t. φs(x)(y) = g(x, y) and this can be shown to be the reduction function of such problem:

- if x∈K then g(x, y) = φs(x)(y) = y , ∀y∈ℕ then Es(x) = ℕ and 3 ∗s(x) ∈Es(x). So, s(x) ∈B - if x∉K then g(x, y) = φs(x)(y) ↑, ∀y∈ℕ. In this case Es(x) = ∅ and 3 ∗s(x) ∉Es(x), so s(x) ∉ B

The set B is not recursive but it’s r.e., considering we can write its semicharacteristic function this way:

![Formula, read automatically: scB(x) = 1(μw. (S(x, (w)1, 3x, (w)2)](images/bcf0e052a6d2.webp)

Given B is r.e. but not recursive, the complement by definition of its conditions is not r.e. either and also not recursive.

Exercise (2022-01-19-solved)

![Image on page 345, not described yet](images/5d85b95f3fa1.webp)

Solution

Observe the set is saturated, given A= {x∈ℕ \| φx∈A} since A= {f \| f quasi−total}. By Rice- Shapiro’s theorem, A and A are not r.e. and thus not recursive, so let’s show:

- A is r.e.

Consider the case of the identity function id∈A ∀θ⊆id, θ finite, θ∉A given dom(θ) is finite, the codomain is undefined on a set of points, being quasi-total (this one is defined on all possible values) and dom(θ) is infinite.

- A is not r.e.

Consider the case of ∅ function, given θ= ∅⊆id and ∀θ⊆id, θ finite, θ∉A. Since dom(θ) = ∅ and thus dom(θ) = ℕ is infinite (this one is never defined).

Exercise (2023-07-04.pdf)

![Image on page 345, not described yet](images/4117a54a3c23.webp)

We argue that a set B is not recursive considering K≤mB. The reduction function can be defined as:

![Formula, read automatically: g(x, y) = {4x+ 1, x∈K ↑, otℎerwise](images/22053b693721.webp)

The function g(x, y) can be shown to be the correct reduction function using the smn-theorem via x: N→ N s.t. ∀x, y∈N: g(x, y) = φs(x)(y). Infact, if x∈K, then φs(x)(y) = g(x, y) = 4x+ ∀y∈N and if x∉ K, then g(x, y) =↑, having no such y such that φs(x)(y) = 4x+ 1.

Furthermore, B is r.e., considering we can write the semicharacteristic function:

![Formula, read automatically: scB(x) = 1(μw. H(x, (w)1, (w)3) ∧S(x, (w)1, (w)2, (w)3)1](images/b5eac0afb8ba.webp)

which is computable. Therefore A is not r.e., considering A is r.e. and non-recursive.

Exercise (2023-07-04)

![Image on page 346, not described yet](images/fb67c7efdb8f.webp)

a)

![Image on page 346, not described yet](images/22535dfc95fc.webp)

b)

![Image on page 346, not described yet](images/390680179ca5.webp)

c) Assume A and B are recursive, hence we can write two characteristic functions as follows:

![Formula, read automatically: χA(x) = {1, x∈A ↑, otℎerwise](images/20bd7c1c9845.webp)

and:

![Formula, read automatically: χB(x) = {1, x∈B ↑, otℎerwise](images/983fc09d8f2c.webp)

Also, for A∖B= {x∈A∧x∉B} is recursive because we can define:

![Formula, read automatically: χA∖B(x) = {1, x∈A∧x∉B ↑, otℎerwise](images/61e5d3f789ea.webp)

If this extends to r.e. sets, it means that both for A and B we are able to create semicharacteristic functions. Infact, we can write:

![Formula, read automatically: scA(x) = {1, x∈A ↑, otℎerwise](images/e8a8ba5a717f.webp)

and:

![Formula, read automatically: scB(x) = {1, x∈B ↑, otℎerwise](images/ea27c6e1656b.webp)

Still, A∖B is not r.e. since we can consider for example A and B= A and in this case A∖B is equivalent to A∩A. If A is r.e., also A is r.e. but the intersection gives the empty set, which is recursive, but not r.e.

Exercise (2019-01-24)

Study recursiveness of set B= {x \| φx(x) ↓ ∧ φx(x) odd}, determining if B and B are r.e. or not.

Solution

Observe B is saturated, considering B = {x: φx(x) ∈B} where B= {f∈C \| f(x) ↓ ∧f(x) odd}.

B is r.e. given we can write

![Formula, read automatically: scB(x) = 1(μw. (H(x 2 , (w)1, (w)2) ∧S(x 2 + 1, (w)2, (w)1, (w)3)))](images/b75392c50a0f.webp)

which is computable.

By Rice’s Theorem, B is not recursive, considering e0 and e1 indexes for id and ∅ so e0 ∈B and e1 ∉B not recursive.

B= {f∈C \| f(x) ↓ ∨f(x) odd}. By Rice-Shapiro, this is not r.e.; consider M= max{f(x) \| x∈ℕ} and considering θ is any finite function, then θ≠∅, y= M(dom(θ)), θ∈B. Observe also, given the definition of set, id∉B (because, in words, the property is not satisfied for every natural number) and consider θ⊆

![Formula, read automatically: id, θ≠∅ with θ∈B.](images/c3438c6d3689.webp)

Exercise

Study recursiveness of set A= {x∈ℕ; ∃y∈Wx. ∃z∈Ex. x+ y= z}, so establish if A and A are recursive/r.e.

Solution

This is very similar to 8.32.

We show K≤mA and so A is not recursive. Define:

![Formula, read automatically: g(x, y) = {z, if y∈Wx so H(x, x, y) ↑, otℎerwise](images/b2949ac3c071.webp)

(we say the function terminates, given it outputs a value when whenever value + what we get from image, so f(x), is z, so this allows the function to terminate).

The function is computable, since g(x, y) = z∗χH(x, x, y).

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).

The function s is shown to be a correct reduction function:

- if x∈K, ∀y∈ℕ, H(x, x, y) holds as true and therefore φs(x)(y) = g(x, y) = z ∀y∈ℕ. So s(x) ∈

![Formula, read automatically: A - if x∉K, ¬H(x, x, y) and so φs(x)(y) = ↑, so Ws(x) = ∅. So s(x) ∉A](images/b7f240a71b55.webp)

Set A is r.e. given we can write:

![Formula, read automatically: scA(x) = μw. (H(x, (w)1, (w)2, (w)3 ∧(w)1 + (w)2 = x)](images/052f7e9ee7ea.webp)

Given A is r.e. but not recursive, A is not r.e. (otherwise, they would be both recursive) and also not recursive.

Exercise (16-09-2020)

Study recursiveness of set B= {x∈ℕ: Wx∪Ex= ℕ}, so establish if B and B are recursive/r.e.

Solution

This is similar to 8.74 exercise.

Observe A is saturated because A = {x \| φx∈A} and A= {f \| dom(f) ∪cod(f) = ℕ}.

By Rice-Shapiro, we show that:

- A is not r.e.

This happens because id∈A but no finite subfunction θ⊆id can be in A, since dom(f), cod(f) are finite

![Formula, read automatically: and so cod(f) ∩img(f) ≠ℕ.](images/99691aaceaf3.webp)

- A is not r.e.

This happens because id∈A, but consider the always undefined function ∅ as a finite subfunction θ, so we have θ∈A.

By Rice’s theorem, both sets are effectively not recursive, neither r.e. as we showed.

Exercise (2018-11-20-parziale.pdf)

Is there an index e∈N and a total non-computable function f: ℕ→ℕ s.t. dom(f) and cod(f) (where

![Formula, read automatically: dom(f) = {x \| f(x) ↓} and cod(f) = {y \| ∃x. f(x) = y}) there is dom(f) = We and cod(f) = Ee ∀e∈](images/eec9db2ea998.webp)

ℕ?

Solution

Consider as index e the one of the identity function, so e= φe(id) and so We= Ee= ℕ. Define the function f: ℕ→ℕ as follows:

![Formula, read automatically: f(x) = {φx(x) + 1, x∈Wx 0, otℎerwise](images/c5d569c62683.webp)

The function f is total, so dom(f) = ℕ= We. Also, dom(f) = ℕ= Ee. Infact, ∀n∈N if n= 0 then considering an index x of the always undefined function, you have f(x) = 0.

If n\> 0 consider whatever index x of the constant function n−1 and you have f(x) = (n−1) + 1 = n.

For the second part, the answer is clearly no. Consider e∈ℕ s.t. φe is the always undefined function, every f s.t. dom(f) = We= ∅ coincides with φe and so it is computable.

Study from the point of view of recursiveness the set B= {x \| ∃k∈ℕ. kx∈Wx} so establish if B and B are recursive/r.e.

Solution

B is r.e., given it can be defined as scB(x) = 1(μw. S(x, (w)1 ∗x, (w)2, (w)3)).

We consider K≤mB to show the set is not recursive:

![Formula, read automatically: g(x, y) = {1, x∈K ↑, otℎerwise= scK(x)](images/acf5d201dde1.webp)

g is computable and by the smn-theorem there exists a total computable function s: ℕ→ℕ s.t. ∀x, y we have φs(x)(y) = g(x, y). This is shown to be the correct reduction function:

![Formula, read automatically: - if x∈K, φs(x)(y) = g(x, y) = 1 ∀y∈ℕ, Ws(x) = ℕ and so ∃k∈ℕ . k∗f(x), f(x) ∈Wf(x), so s(x) ∈B - if x∉K, φs(x)(y) = g(x, y) = ↑∀y∈ℕ, Ws(x) = ∅ and so ∃k∈ℕ . ∄k∗f(x), f(x) ∈Wf(x), so s(x) ∉B](images/2805312ce8c7.webp)

Exercise (16-09-2020)

Study from the point of view of recursiveness the set A= {x∈ℕ: ∃y∈Wx, ∃z∈Ex. x= y+ z} so establish if A and A are recursive/r.e.

Solution

The set A is clearly saturated, since we can write A= {x\| φx∈A} where A= {x∈ℕ: ∃y∈dom(f), ∃z∈

![Formula, read automatically: cod(f). x= y+ z}](images/4fe0ba6286fa.webp)

The set is not recursive, since K≤mA to show the set is not recursive:

![Formula, read automatically: g(x, y) = {y, x∈K ↑, otℎerwise= y∗scK(x)](images/66ba0f39ee38.webp)

g is computable and by the smn-theorem there exists a total computable function s: ℕ→ℕ s.t. ∀x, y we have φs(x)(y) = g(x, y). This is shown to be the correct reduction function:

![Formula, read automatically: - if x∈K, φs(x)(y) = g(x, y) = y ∀y∈ℕ, Ws(x) = ℕ and so φs(x)(s(x)) = φs(x) + z∈ℕ, so s(x) ∈A - if x∉K, φs(x)(y) = g(x, y) = ↑∀y∈ℕ, Ws(x) = ∅ and so φs(x)(s(x)) =↑ with Es(x) = Ws(x) = ∅ and so s(x) ∉A](images/232ba3210414.webp)

The set is r.e. since we can write:

![Formula, read automatically: scA(x) = 1(μw. (H(x, x, y) ∧S(x, y+ z, x, t))) = 1(μw. (H(x, x, (w)1) ∧S(x, (w)2 + (w)3, x, (w)4)))](images/ab3c60713366.webp)

Therefore, given A is r.e. but not recursive, also A is not r.e. and not recursive (otherwise both would be recursive).

Let ℙ= {2k \| k∈ℕ} be the set of even numbers. Study recursiveness of set A= {x∈ℕ: \|Wx∩ℙ\| ≥2}, so establish if A and A are recursive/r.e.

Solution

The set A is clearly saturated, since we can write A= {x\| φx∈A} where A= {x∈ℕ: \| dom(f) ∩ℙ≥2}.

We conjecture this set cannot be r.e. since this requirement would involve looking for every possible value on the domain in case of infinite sets to consider.

Let’s use Rice-Shapiro to prove this set is not r.e. A function easily respecting the requirements would be the identity, since \|Wx∩ℙ\| = ℕ≥2 since the intersection with the even numbers set holds, so id∈A. Also, there exists a θ finite, θ∉A since θ= ∅ given \|Wx∩ℙ\| = ∅∗P= ∅ which is no ≥2. So A not r.e.

Consider the complement A= {x∈ℕ: \|Wx∪ℙ\| ≤2}

A function clearly respecting this property would be the constant function 0 which domain with even numbers can be at least in the base case ≤2. Conversely, the subfunction θ= ∅∉A.

Hence, A and A are not r.e. and not recursive.

#### 22.9 SECOND RECURSION THEOREM

Note: This is fairly straightforward, given the theorem is pretty simple and basically says that you use a function of two arguments which by the smn-theorem fixes x. This x is then replaced by the index used inside the theorem to prove the statement. Other times, the set is not saturated and so by the theorem, using the problem conditions, there will be two indices not computing the same thing.

![Image on page 351, not described yet](images/ca05aa552ba5.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

*There goes the proof:*

Let f: ℕ→ℕ be total computable.

Observe x↦ φx(x) computable

![Image on page 351, not described yet](images/ed1e7f7ad2c1.webp)

![Formula, read automatically: x↦ f(φx(x)) computable](images/77bf4fea831e.webp)

define

![Formula, read automatically: g(x, y) = φf(φx(x))(y) convention φ↑=↑](images/6c5fefb55395.webp)

![Formula, read automatically: = ΨU(f(φx(x)), y)](images/32a299489656.webp)

![Formula, read automatically: = ΨU(f(ΨU(x, x), y) computable](images/5bd82a50c022.webp)

By the smn-theorem, there is s: ℕ→ℕ total and computable s.t. ∀x, y

![Formula, read automatically: φs(x)(y) = g(x, y) = φf(φx(x))(y) (∗)](images/904229d94af5.webp)

Since s is computable, there is m∈ℕ s. t. S= φm.

Substituting in (∗)

![Formula, read automatically: φφm(x)(y) = φf(φx(x))(y) ∀ x, y](images/d507c89f2552.webp)

In particular, for x= m

![Formula, read automatically: φφm(m)(y) = φf(φm(m))(y) ∀y](images/0a9bdc80bc3f.webp)

Hence

![Formula, read automatically: φφm(m) = φf(φm(m))](images/2ecdc467626f.webp)

If we let e0 = φm(m) ↓ and replace in the previous equation, we conclude

![Formula, read automatically: φe0 = φf(e0)](images/3a6b93f1f3ad.webp)

(note that φm= s total, hence φm(m) ↓)

![Image on page 352, not described yet](images/38a2bd21ad59.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Consider this comes from the notes and (18.1) refers to the definition just given here.

![Image on page 352, not described yet](images/a3738cf348aa.webp)

![Image on page 352, not described yet](images/c6fcf204bf05.webp)

![Image on page 352, not described yet](images/33fe3700cf26.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

As solved by an old tutor:

![Image on page 352, not described yet](images/4db06669d4f9.webp)

![Image on page 353, not described yet](images/30e8966ee68f.webp)

(Same exercise as 9.18)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Define a function of two arguments as follows:

![Formula, read automatically: g(n, y) = {y, if y= x∗n ↑, otℎerwise](images/86b59365b7a0.webp)

By the smn-theorem, there exists n∈ℕ s. t. g(x, y) = φℎ(x)(y) and by the second recursion theorem, there exists an index ∈ℕ s. t. φn= φℎ(e) and φe(y) = φs(x)(y) = g(e, y) = e, ∀y∈ℕ.

As solved by an old tutor:

![Image on page 353, not described yet](images/d344bd0ab0a9.webp)

![Image on page 354, not described yet](images/472e07da8265.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Define a function of two arguments as follows:

![Formula, read automatically: g(x, y) = {x+ y, x∈Wx ↑, otℎerwise](images/bc5445e815e0.webp)

By the smn-theorem, there exists n∈ℕ s. t. g(x, y) = φℎ(x)(y) and by the second recursion theorem, there exists an index e∈ℕ s. t. φe= φℎ(e) and φe(y) = φs(x)(y) = g(e, y) = e+ y , ∀y∈ℕ.

![Image on page 354, not described yet](images/224ef7c8e608.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Define a function of two arguments as follows:

![Formula, read automatically: g(x, y) = {x−y, x∈Wx ↑, otℎerwise](images/d1159d8984d7.webp)

By the smn-theorem, there exists n∈ℕ s. t. g(x, y) = φℎ(x)(y) and by the second recursion theorem, there exists an index e∈ℕ s. t. φe= φℎ(e) and φe(y) = φs(x)(y) = g(e, y) = e−y ∀y∈ℕ.

As solved by an old tutor:

![Image on page 354, not described yet](images/ec3016df40bd.webp)

![Image on page 354, not described yet](images/6d3c629c549c.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e). Consider:

![Formula, read automatically: g(x, y) = {φx(x), if x∈Wn 0, x≥0](images/99f73733c4e9.webp)

This is computable since g(x, y) = ΨU(x, x). By the smn-theorem, there exists a total computable function

![Formula, read automatically: s: ℕ→ℕ s. t. ∀x, y∈ℕ φs(x)(y) = g(x, y).](images/93f6dd1f22c9.webp)

By the Second Recursion Theorem, there exists an index e∈ℕ s. t. φs(e) = φe and so φe(y) = φs(e)(y) = φe(e), ∀e∈ℕ. In both cases of n≠0, when n= 0, e= 0 ∈ℕ, when n≠0, En∈ℕ and so \|En\| = n

![Image on page 355, not described yet](images/306cac918fb5.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

By the theorem, such function does not have a fixed point, given the function is total and if the fixpoint existed, we would have φx= φy and so φΔ(x) = φx, hence extending the index property over all set, which is the practical definition of what the theorem says.

Here, instead, we have the exact opposite of a definition for the problem, hence Δ(x) is not computable.

![Image on page 355, not described yet](images/51fd333cf5bb.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

The function is total but not computable by definition (uses diagonalization), hence φx≠φℎ(x) ∀x, since φx is total, but φℎ(x) is not. And so, by the second recursion theorem, there exists an index e∈ℕ s. t. φe≠ φs(e) and so ℎ cannot be computable.

![Image on page 355, not described yet](images/a6f4cbc2defa.webp)

![Image on page 355, not described yet](images/c2a87a84b29f.webp)

![Image on page 356, not described yet](images/7355a9923b7e.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Let’s define a computable function of two arguments, like:

![Formula, read automatically: g(x, y) = {2x, y= 2x ↑, otℎerwise](images/15f5c5953931.webp)

which is a computable function and by the smn-theorem, the exists a total computable function s: ℕ→ℕ

![Formula, read automatically: s.t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).](images/b4631c913d34.webp)

By the Second Recursion Theorem, there exists an index e s.t. φs(e) = φe and so φe(y) = 2e.

Therefore, we have Es(x) = y, Ee= {e}, e∈C.

To show that is not saturated, take and index e′ ≠e and it holds that ∀e′ ≠e, e∉Ee′ = Ee and so e∉C. Since for two different indices in the same set, they calculate different values (this is the textual-practical explanation), the set C is not saturated. Infact consider 2e∈We∩Ee≠We′ ∩Ee′.

![Image on page 356, not described yet](images/7493d0d272c2.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Let’s define a computable function of two arguments, like:

![Formula, read automatically: g(x, y) = x](images/bf533ad57169.webp)

which is a computable function and by the smn-theorem, the exists a total computable function s: ℕ→ℕ

![Formula, read automatically: s.t. ∀x, y∈ℕ, φs(x)(y) = g(x, y).](images/65d4d3599552.webp)

By the Second Recursion Theorem, there exists an index e s.t. φs(e) = φe and so φe(y) = e.

Therefore, we have Es(x) = y, Ee= {e}, e∈C.

To show that is not saturated, take and index e′ ≠e and it holds that ∀e′ ≠e, e∉Ee′ = Ee and so e∉C. Since for two different indices in the same set, they calculate different values (this is the textual-practical explanation), the set C is not saturated.

![Image on page 356, not described yet](images/aec6caae43c7.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

The function is total, since φx total when e0 ∈∅ and e1 ∈{1}. By definition, the function is not computable, since if it were, for the Second Recursion Theorem, there would be e∈N s. t. φe= φg(e). Bu definition of g, we have that φe is total when φg(e) is not since it holds ∀x, φg(x) ≠φx.

![Image on page 357, not described yet](images/ef2344c96648.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

![Image on page 357, not described yet](images/5c2857c9c0c8.webp)

![Image on page 357, not described yet](images/4737829985c0.webp)

![Image on page 357, not described yet](images/eff5ed2ed537.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Consider the reduction definition; if you let f be the reduction function, we consider f: ℕ→ℕ s. t. x∈

![Formula, read automatically: C iff f(x) ∈C (so, f(x) ∉C).](images/92082c805d92.webp)

Since f is computable, by the second recursion theorem, there exists an index e∈ℕ s. t. φe= φs(e) so it

![Formula, read automatically: holds φe= φf(e).](images/23823e602074.webp)

Since C is saturated, we have that e′ s. t. φe= φe′ gives two different functions and programs on their computations, so e∉C and the reduction function cannot exist.

![Image on page 357, not described yet](images/c48c4a1b4054.webp)

![Image on page 358, not described yet](images/2fee6e73a984.webp)

![Image on page 358, not described yet](images/8989258a45ae.webp)

![Image on page 358, not described yet](images/fa9ddabbad59.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φe(n).

We must then show the existence of such a function, which can be successfully used with the second recursion theorem.

On example could be given by using the successor function succ: ℕ→ℕ s. t. succ(n) = n+ 1 ∀n∈ℕ. This can be extended to any computable function, considering by the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. φs(x) = g(x, y) with

![Formula, read automatically: g(x, y) = f(x) = {x+ 1, if φx(x) ↓ ↑, otℎerwise = x+ 1 + sg(μw. H(x, y, t) computable](images/e06efceaf8bf.webp)

We can conclude by using Second Recursion Theorem, saying there exists an index e such that φs(e) = φe and then:

![Formula, read automatically: φe(x) = {e+ 1, if φe(x) ↓ ↑, otℎerwise](images/cf5832c05a89.webp)

Considering ∃n∈ℕ s. t. φn= φsucc(n) = φn+1, this hold for any e′ ≠e s. t. φe(n) = φe+1

For the second part, this essentially says all computable do not coincide for every possible index; so, the first case says computable functions can coincide on an index (which happens, because the theorem refers to a fixed point), this second one shows there is at least one where this does not hold.

Conversely from before, we can consider the predecessor function pred: ℕ→ℕ such that:

![Formula, read automatically: pred(n) = { 0, n= 0 n−1, otℎerwise](images/dfb0e248bcc3.webp)

This function is total and computable, by the second recursion theorem, there exists a program e such that φe= φf(e). Specifically, consider ∃m∈ℕ s. t. φm= φpred(m) = φm−1 ≠φm+1, proving what was present above.

![Image on page 359, not described yet](images/cb3abcda9802.webp)

![Image on page 359, not described yet](images/f2fe4a5dbae1.webp)

![Image on page 359, not described yet](images/7af3cc4f021e.webp)

![Image on page 360, not described yet](images/6540fb44b04d.webp)

![Image on page 360, not described yet](images/0d14665d1876.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

![Formula, read automatically: g(x, y) = {px, if φx(x) ↓ ↑, otℎerwise](images/1995343893a6.webp)

For the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y) By the second recursion theorem, there exists an index e s. t. φs(e) = φe and so:

![Formula, read automatically: φe(y) = g(e, y) = {pe, if φe(e) ↓ ↑, otℎerwise](images/5cd31e3b26fa.webp)

Therefore, φe(y) = φs(e)(y) = pe and so p−e is the etℎ prime number ∈We and also We= ℕ, so e∈C.

![Image on page 360, not described yet](images/d574806828b0.webp)

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

![Formula, read automatically: g(x, y) = {0, ∃z s. t. z= x∗y = μw. \|z∗x−y\| ↑, otℎerwise](images/bf669d15547a.webp)

For the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y) By the second recursion theorem, there exists an index e s. t. φs(e) = φe

![Formula, read automatically: φe(y) = g(e, y) = {y, if e∗y∈We ↑, otℎerwise](images/3491ded78a68.webp)

Therefore, φe(y) = φs(e)(y) = e and We= ℕ as intended.

![Image on page 361, not described yet](images/c2facc928c70.webp)

![Image on page 361, not described yet](images/130f9d2c5c9c.webp)

This one is also present inside 2017-01-24 exam.

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

![Formula, read automatically: g(x, y) = {x, if φx(x) ↓ ↑, otℎerwise](images/25fed8cd67ea.webp)

For the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. ∀x, y∈ℕ, φs(x)(y) = g(x, y) By the second recursion theorem, there exists an index e s. t. φs(e) = φe

![Formula, read automatically: φe(y) = {e, if φe(e) ↓ ↑, otℎerwise](images/6c0d469971df.webp)

Therefore, φe(y) = φs(e)(y) = e and so φe(0) = e and also We= ℕ, so e∈C. Consider any e′ ≠ e s. t. φe′ = φe and so We′ = We with φe(0) = φe′(0). Since it is not saturated, we have that this cannot hold, so φe′ ≠φe and so e∉C.

Exercise (15-07-2020)

State the Second Recursion Theorem and use it to show that for all k≥0 there are two indices x, y∈

![Formula, read automatically: ℕ s. t. x−y= k and φx= φy](images/25741e77fa9a.webp)

Solution

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φe(n). Define:

![Formula, read automatically: g(x, y) = {x−y, if φx(y) ↓ ↑, otℎerwise= (x−y) −1(μw. \|k−. φx(y)\| = (x−y) −1(μw. \|k−. ΨU(x, y)\|](images/0938d62db0eb.webp)

which is computable. By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y). By the second recursion theorem, there exists an index e∈ℕ s. t. φs(e)(y) = φe(y). So, we define:

![Formula, read automatically: g(e, y) = {e−y, if φe(y) ↓ ↑, otℎerwise](images/94414263e184.webp)

Therefore, for any index e∈Ee, we have that φe= φe′ since φx= φy, given φs(x) = φs(y), ∀k≥0.

Exercise (30-06-2020)

State the Second Recursion Theorem and use it to show that the set B= {x∈N: \|Wx\| = x+ 1} is not saturated.

Solution

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Define:

![Formula, read automatically: g(x, y) = {y+ 1, x∈Wk ↑, otℎerwise](images/33130726aa1d.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y). By the second recursion theorem, there exists e∈ℕ s. t. φe= φs(e). Therefore:

![Formula, read automatically: φe(y) = φs(e)(y) = g(e, y) = {e+ 1, x∈We ↑, otℎerwise](images/c102ddcf1c32.webp)

e∈Cf, considering We= {e}, e∈C and by the Second Recursion Theorem, φx(y) = φs(x)(y) = ℎ(e, y) =

![Formula, read automatically: e+ 1 ∀y∈N.](images/730a396eee19.webp)

Exercise (2019-01-24)

State the Second Recursion Theorem and use it to show there exists x∈ℕ such that \|Wx\| = x Solution

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

Define:

![Formula, read automatically: g(x, y) = {y, x∈Wk ↑, otℎerwise](images/8dd3a656bc5a.webp)

By the smn-theorem, there exists a total computable function s: ℕ→ℕ s. t. g(x, y) = φs(x)(y). By the second recursion theorem, there exists e∈ℕ s. t. φe= φs(e). Therefore:

![Formula, read automatically: φe(y) = φs(e)(y) = g(e, y) = {e, x∈We ↑, otℎerwise](images/e57d5f93f504.webp)

e∈Cf, considering We= {e}, e∈C and by the Second Recursion Theorem, φx(y) = φs(x)(y) = ℎ(e, y) =

![Formula, read automatically: e ∀y∈ℕ.](images/84d549a7b9dc.webp)

State the Second Recursion Theorem and use it to show the set A= {x \| Wx⊆{x}} is not saturated.

Solution

The second recursion theorem states that for each total computable function ℎ: ℕ→ℕ there exists e∈ℕ such that φe= φℎ(e).

To answer this one, define:

![Formula, read automatically: g(x, y) = {x, x∈Wx ↑, otℎerwise](images/953371347a86.webp)

which is computable and by the smn-theorem, there exists a total computable function s: ℕ→

![Formula, read automatically: ℕ s. t. ∀x, y∈ℕ we have φs(x)(y) = g(x, y).](images/fd19dfa3a31c.webp)

By the second recursion theorem, there exists an index e s.t. φs(e) = φe and so

![Formula, read automatically: φe= φs(e) = φe(y) = g(e, y) = {e, e∈We ↑, otℎerwise](images/db020bd8fd26.webp)

Therefore, we have We⊆e∈ℕ. Consider any e′ ≠e s.t. φe′ = φe and so one would have e∉We′ = We and therefore e∉A, given φe(e) ↓ ≠φe′(e′) ↓. Hence, A is not saturated.
