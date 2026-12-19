# 8 Advanced Topics

## 8.1 Objectives

- To further explore and expand a number of the ideas presented earlier.
- To be able to implement a linked list.
- To understand the RSA algorithm for public key encryption using some recursive mathematical functions.
- To understand the expected behavior of a skip list as an alternative implementation for dictionaries.
- To understand octrees and their use in image processing.
- To understand string-matching as a graph problem.

## 8.2 Python Lists Revisited

In [Chapter 2](algorithm-analysis.md) we introduced some Big-O performance limits on Python's list data type. However, we did not yet have the knowledge necessary to understand how Python implements its list data type. in [Chapter 3](basic-data-structures.md) you learned how to implement a linked list using the nodes and references pattern. However, the nodes and references implementation still did not match the performance of the Python list. In this section we will look at the principles behind the Python list implementation. It is important to recognize that this implementation is not going to be the same as Python's since the real Python list is implemented in the C programming language. The idea in this section is to use Python to demonstrate the key ideas, not to replace the C implementation.

The key to Python's implementation of a list is to use a data type called an *array* common to C, C++, Java, and many other programming languages. The array is very simple and is only capable of storing one kind of data. For example, you could have an array of integers or an array of floating point numbers, but you cannot mix the two in a single array. The array only supports two operations: indexing and assignment to an array index.

The best way to think about an array is that it is one continuous block of bytes in the computer's memory. This block is divided up into $n$-byte chunks where $n$ is based on the data type that is stored in the array. [Figure 8.2.1](#array) illustrates the idea of an array that is sized to hold six floating point values.

![An Array of Floating Point Numbers](pictures/advanced-topics/array.png "Figure 8.2.1. An Array of Floating Point Numbers")

In Python, each floating point number uses 16 1 bytes of memory. So the array in [Figure 8.2.1](#array) uses a total of 96 2 bytes. The base address is the location in memory where the array starts. You have seen addresses before in Python for different objects that you have defined. For example: `<__main__.Foo object at 0x5eca30>` shows that the object `Foo` is stored at memory address `0x5eca30`. The address is very important because an array implements the index operator using a very simple calculation:

```text
item_address = base_address + index * size_of_object
```

For example, suppose that our array starts at location `0x000040`, which is 64 in decimal. To calculate the location of the object at position 4 in the array we simply do the arithmetic: $64 + 4 \cdot 8 = 96$. Clearly this kind of calculation is $O(1)$. Of course this comes with some risks. First, since the size of an array is fixed, one cannot just add things on to the end of the array indefinitely without some serious consequences. Second, in some languages, like C, the bounds of the array are not even checked, so even though your array has only six elements in it, assigning a value to index 7 will not result in a runtime error. As you might imagine this can cause big problems that are hard to track down. In the Linux operating system, accessing a value that is beyond the boundaries of an array will often produce the rather uninformative error message “segmentation violation.”

The general strategy that Python uses to implement a linked list using an array is as follows:

- Python uses an array that holds references (called *pointers* in C) to other objects.
- Python uses a strategy called *over-allocation* to allocate an array with space for more objects than is needed initially.
- When the initial array is finally filled up, a new, bigger array is over-allocated and the contents of the old array are copied to the new array.

The implications of this strategy are pretty amazing. Let's look at what they are first before we dive into the implementation or prove anything.

- Accessing an itema at a specific location is $O(1)$.
- Appending to the list is $O(1)$ on average, but $O(n)$ in the worst case.
- Popping from the end of the list is $O(1)$.
- Deleting an item from the list is $O(n)$.
- Inserting an item into an arbitrary position is $O(n)$.

Let's look at how the strategy outlined above works for a very simple implementation. To begin, we will only implement the constructor, a `__resize` method, and the `append` method. We will call this class `ArrayList`. In the constructor we will need to initialize two instance variables. The first will keep track of the size of the current array; we will call this `max_size`. The second instance variable will keep track of the current end of the list; we will call this one `last_index`. Since Python does not have an array data type, we will use a list to simulate an array. Listing [Listing 8.2.2](#82-python-lists-revisited) contains the code for the first three methods of `ArrayList`. Notice that the constructor method initializes the two instance variables described above and then creates a zero element array called `my_array`. The constructor also creates an instance variable called `size_exponent`. We will understand how this variable is used shortly.

```python title="Listing 8.2.2."
class ArrayList:
  def __init__(self):
      self.size_exponent = 0
      self.max_size = 0
      self.last_index = 0
      self.my_array = []

  def append(self, val):
      if self.last_index > self.max_size - 1:
          self.__resize()
      self.my_array[self.last_index] = val
      self.last_index += 1

  def __resize(self):
      new_size = 2 ** self.size_exponent
      print("new_size = ", new_size)
      new_array = [0] * new_size
      for i in range(self.max_size):
          new_array[i] = self.my_array[i]

      self.max_size = new_size
      self.my_array = new_array
      self.size_exponent += 1
```

Next, we will implement the `append` method. The first thing `append` does is test for the condition where `last_index` is greater than the number of available index positions in the array (line ). If this is the case then `__resize` is called. Notice that we are using the double underscore convention to make the `resize` method private. Once the array is resized the new value is added to the list at `last_index`, and `last_index` is incremented by one.

The `resize` method calculates a new size for the array using $2 ^ {size\_exponent}$. There are many methods that could be used for resizing the array. Some implementations double the size of the array every time as we do here, some use a multiplier of 1.5, and some use powers of two. Python uses a multiplier of 1.125 plus a constant. The Python developers designed this strategy as a good tradeoff for computers of varying CPU and memory speeds. The Python strategy leads to a sequence of array sizes of $0, 4, 8, 16, 24, 32, 40, 52, 64, 76\ldots$ . Doubling the array size leads to a bit more wasted space at any one time, but is much easier to analyze. Once a new array has been allocated, the values from the old list must be copied into the new array; this is done in the loop starting on line Finally the values `max_size` and `last_index` must be updated, `size_exponent` must be incremented, and `new_array` is saved as `self.my_array`. In a language like C the old block of memory referenced by `self.my_array` would be explicitly returned to the system for reuse. However, recall that in Python objects that are no longer referenced are automatically cleaned up by the garbage collection algorithm.

Before we move on let's analyze why this strategy gives us an average $O(1)$ performance for `append`. The key is to notice that most of the time the cost to append an item $c_i$ is 1. The only time that the operation is more expensive is when `last_index` is a power of 2. When `last_index` is a power of 2 then the cost to append an item is $O(last\_index)$. We can summarize the cost to insert the $i_{th}$ item as follows:

$$
c_i =
\begin{cases}
\text{ if } i \text{ is a power of 2} \\
\text{ otherwise}
\end{cases}
$$

Since the expensive cost of copying `last_index` items occurs relatively infrequently we spread the cost out, or *amortize*, the cost of insertion over all of the appends. When we do this the cost of any one insertion averages out to $O(1)$. For example, consider the case where you have already appended four items. Each of these four appends costs you just one operation to store in the array that was already allocated to hold four items. When the fifth item is added a new array of size 8 is allocated and the four old items are copied. But now you have room in the array for four additional low cost appends. Mathematically we can show this as follows:

$$
\begin{aligned}
cost_{total} &= n + \sum_{j=0}^{\log_2{n}}{2^j}  \\
&= n + 2n \\
&= 3n \\
\end{aligned}
$$

The summation in the previous equation may not be obvious to you, so let's think about that a bit more. The sum goes from zero to $\log_2{n}$. The upper bound on the summation tells us how many times we need to double the size of the array. The term $2^j$ accounts for the copies that we need to do when the array is doubled. Since the total cost to append n items is $3n$, the cost for a single item is $3n/n = 3$. Because the cost is a constant we say that it is $O(1)$. This kind of analysis is called **amortized analysis** and is very useful in analyzing more advanced algorithms.

Next, let us turn to the index operators. Listing [Listing 8.2.3](#82-python-lists-revisited) shows our Python implementation for index and assignment to an array location. Recall that we discussed above that the calculation required to find the memory location of the $i_{th}$ item in an array is a simple $O(1)$ arithmetic expression. Even languages like C hide that calculation behind a nice array index operator, so in this case the C and the Python look very much the same. In fact, in Python it is very difficult to get the actual memory location of an object for use in a calculation like this so we will just rely on list's built-in index operator. To confirm this, you can always get the Python source code and look at the file `listobject.c`.

```python title="Listing 8.2.3."
def __getitem__(self, idx):
    if idx < self.last_index:
        return self.my_array[idx]
    raise LookupError("index out of bounds")

def __setitem__(self, idx, val):
    if idx < self.last_index:
        self.my_array[idx] = val
    raise LookupError("index out of bounds")
```

Finally, let's take a look at one of the more expensive list operations, insertion. When we insert an item into an `ArrayList` we will need to first shift everything in the list at the insertion point and beyond ahead by one index position in order to make room for the item we are inserting. The process is illustrated in [Figure 8.2.4](#insertarray).

![Inserting 27.1 at index 2 in an ArrayList](pictures/advanced-topics/insertArray.png "Figure 8.2.4. Inserting 27.1 at Index 2 in an ArrayList")

The key to implementing `insert` correctly is to realize that as you are shifting values in the array you do not want to overwrite any important data. The way to do this is to work from the end of the list back toward the insertion point, copying data forward. Our implementation of `insert` is shown in the code below. Note how the `range` is set up on line to ensure that we are copying existing data into the unused part of the array first, and then subsequent values are copied over old values that have already been shifted. If the loop had started at the insertion point and copied that value to the next larger index position in the array, the old value would have been lost forever.

```text
def insert(self, idx, val):
    if self.last_index > self.max_size - 1:
        self.__resize()
    for i in range(self.last_index, idx - 1, -1):
        self.my_array[i + 1] = self.my_array[i]
    self.last_index += 1
    self.my_array[idx] = val
```

The performance of the insert is $O(n)$ since in the worst case we want to insert something at index 0 and we have to shift the entire array forward by one. On average we will only need to shift half of the array, but this is still $O(n)$. You may want to go back to [Chapter 3](basic-data-structures.md) and remind yourself how all of these list operations are done using nodes and references. Neither implementation is right or wrong; they just have different performance guarantees that may be better or worse depending on the kind of application you are writing. In particular, do you intend to add items to the beginning of the list most often, or does your application add items to the end of the list? Will you be deleting items from the list or only adding new items to the list?

There are several other interesting operations that we have not yet implemented for our `ArrayList` including: `pop`, `del`, `index`, and making the `ArrayList` iterable. We leave these enhancements to the `ArrayList` as an exercise for you.

## 8.3 Recursion Revisited

One of the most common uses of numerical computing today is in the field of cryptography. Each time you check your bank account, sign on to a secure website to purchase something, or sign on to your computer, you are using cryptography. In a general sense, *cryptography* is concerned with encrypting and decrypting information that you do not want other people to see. In this section we will look at some functions that are used in everyday cryptographic programming. In practice there may be faster ways to implement these functions, but each of them has an interesting recursive implementation.

The algorithms in this section make use of Python's modulo operator (%). Remember that $a \% b$ is what is left over after $a$ is divided by $b$, for example $10 \% 7 = 3$. When we compute the result of any mathematical expression modulo 10, the only possible results are 0–9.

One of the earliest forms of cryptography used only simple modular arithmetic. Take the string `"uryybjbeyq"`, for example. Can you guess what message is encrypted? Listing \[lst\_enc\] shows you the function that produced the message. Look at the listing and see if you can figure it out.

```text
def encrypt(m):
    s = "abcdefghijklmnopqrstuvwxyz"
    n = ""
    for i in m:
        j = (s.find(i) + 13) % 26
        n = n + s[j]
    return n
```

The `encrypt` function illustrates a form of encryption known as the Caesar Cipher. It also goes by the name ROT13, which is a bit more descriptive. `encrypt` simply takes each letter in the message and adds 13 to its ordinal position in the alphabet. If the position goes past the end of the alphabet, it wraps around. This wraparound function is easily accomplished using the modulo operator. In addition, since there are 26 letters in the alphabet, this function is symmetric. The symmetry allows us to use the function to encrypt and decrypt the same message. If you pass the string `"uryybjbeyg"` to the `encrypt` function, it returns `"helloworld"`.

Rotations by amounts other than 13 are possible; however, they are not symmetric with respect to encrypting and decrypting. Asymmetry would require us to write a separate decryption algorithm that subtracts the amount to rotate. In that case, we could generalize both the `encrypt` and `decrypt` functions to take the amount of rotation as a parameter. In cryptographic terms, the rotation parameter is called the *key* and would be the number of positions to rotate. Given the message and the key, the encryption and decryption algorithms can do their jobs. Listing \[lst\_dec\_key\] shows the decryption algorithm that takes the amount of rotation as a parameter. As an exercise you should be able to modify Listing \[lst\_enc\] to accept a parameter that specifies a key.

```text
def decrypt(m, k):
    s = "abcdefghijklmnopqrstuvwxyz"
    n = ""
    for i in m:
        j = (s.find(i) + 26 - k) % 26
        n = n + s[j]
    return n
```

Even if you keep the number `k` from everyone except the person you are sending the message to, this simple form of encryption is not going to stop anyone from stealing your secrets for very long. In the remainder of this section, we will build up to a much more secure form of encryption, the RSA **public key encryption** algorithm.

### 8.3.1 Modular Arithmetic Theorems

If two numbers, $a$ and $b$, give the same remainder when divided by $n$, we say that $a$ and $b$ are “congruent modulo $n$.” In shorthand we write $a \equiv~b~\pmod{n}$. The algorithms in this section make use of three important theorems:

1. If $a \equiv b \pmod{n}$ then $\forall c, a + c \equiv b + c \pmod{n}$.
2. If $a \equiv b \pmod{n}$ then $\forall c, ac \equiv bc \pmod{n}$.
3. If $a \equiv b \pmod{n}$ then $\forall p, p > 0, a^p \equiv b^p \pmod{n}$.

### 8.3.2 Modular Exponentiation

Suppose we wanted to know the last digit of $3^{1,254,906}$. Not only is that a large computation problem, but using Python's arbitrary-precision integers the number has 598,743 digits! All we want to know is the value of the rightmost digit. There are really two problems here. First, how do we compute $x^n$ efficiently? Second, how can we compute $x^n \pmod{p}$ without first calculating all 598,743 digits and then looking at the last one?

The answer to the second question is easy, given the third theorem from above.

1. Initialize result to 1.
2. Repeat $n$ times:

   1. Multiply result by $x$.
   2. Apply modulo operation to result.

The above approach makes the computation simpler because we are keeping the result smaller rather than following it out to its full precision. However, we can do even better using a recursive approach.

$$
x^n =
\begin{cases}
(x \cdot x)^{ n/2 } & \text{if :math:`n` is even} \\
(x \cdot x^{n-1}) = x \cdot (x \cdot x)^{\lfloor n/2 \rfloor} & \text{if :math:`n` is odd}
\end{cases}
$$

Remember that for a floating point number $n$ the floor operation, $\lfloor n \rfloor$, results in the largest integer smaller than $n$. Python's integer division operator returns the floor of the result of the division, so we do not need to do anything special in our code to achieve the results we want. The above equation gives us a very nice recursive definition for computing $x^n$. All we need now is a base case. Recall that for any number $x$, $x^0 = 1$. Since we are reducing the size of our exponent in each recursive call, checking for the condition $n = 0$ is a good base case.

```text
def modexp(x, n, p):
    if n == 0:
        return 1
    t = (x * x) % p
    tmp = modexp(t, n // 2, p)
    if n % 2 != 0:
        tmp = (tmp * x) % p
    return tmp
```

Notice that in the above equation both the even and odd cases include a factor of $(x \cdot x)^{\lfloor n/2 \rfloor}$, so we compute that unconditionally and store it in the variable `tmp`. Also note that since we are computing modulo `p` we still apply the modulo operator at each step of the calculation. The solution in Listing \[lst\_pow\] keeps the result size small and uses many fewer multiplications than a purely iterative approach.

### 8.3.3 The Greatest Common Divisor and Multiplicative Inverses

A *multiplicative inverse* of a positive integer $x$ modulo $m$ is any number $a$ such that $ax \equiv 1 \pmod{m}$. For example, let $x = 3$, $m = 7$, and $a = 5$; $3 \times 5 = 15$ and $15\ \%\ 7 = 1$, so 5 is a multiplicative inverse of 3 modulo 7.

The idea of multiplicative inverses in the world of modulo arithmetic may seem very confusing at first. How did we select 5 in the previous example? Is 5 the only multiplicative inverse of 3 modulo 7? Do all numbers $a$ have a multiplicative inverse for any given $m$?

Let's look at an example that may shed some light on the first question: how did we select 5 as the multiplicative inverse of 3 modulo 7? Look at the following Python session:

```text
>>> for i in range(1, 40):
...    if (3 * i) % 7 == 1:
...        print i
...
5
12
19
26
33
```

This little experiment tells us that there are many multiplicative inverses (modulo 7) for $x=3$ and $m = 7$, namely $5, 12, 19, 26, 33$, and so on. Do you notice anything interesting about the sequence? Each number in the sequence is two less than a multiple of seven.

Do all pairs of numbers $x$ and $m$ have a multiplicative inverse? Let's look at another example. Consider $x=4$ and $m=8$. Plugging 4 and 8 into the loop in the previous example gives us no output. If we take out the conditional and print out the results of $(4 \cdot i)\ \%\ 8$, we get the sequence $(0, 4, 0, 4, 0, 4\dots$). Here we have a case where the remainder alternates between 0 and 4 repeatedly. Clearly the result is never going to be 1. How can we know that ahead of time?

The answer is that a number $x$ has a multiplicative inverse, modulo $m$, if and only if $m$ and $x$ are relatively prime. Two numbers are relatively prime if $gcd(m,x) = 1$. Recall that the greatest common divisor (GCD) is the largest integer that divides both numbers. The next question is how can we compute the greatest common divisor for a pair of numbers?

Given two numbers $a$ and $b$ we can find the GCD by repeatedly subtracting $b$ from $a$ until $a < b$. When $a < b$, we switch roles for $a$ and $b$. At some point $a - b$ becomes 0, so we swap $a$ and $b$ one more time. At that point we have $gcd(a, 0) = a$. This algorithm was first described more than 2,000 years ago and is called Euclid's algorithm.

In terms of recursive algorithm design, Euclid's algorithm is very straightforward. The base case is when $b = 0$. There are two possibilities for a recursive call: when $a < b$, we swap $a$ and $b$ and make a recursive call. Otherwise, we can make a recursive call passing $a - b$ in place of $a$. Euclid's algorithm is shown in Listing \[lst\_gcd1\].

```text
def gcd(a, b):
    if b == 0:
        return a
    elif a < b:
        return gcd(b, a)
    return gcd(a - b, b)
```

Although Euclid's algorithm is quite easy to understand and program, it is not as efficient as we would like, particularly if $a >> b$. Once again, modular arithmetic comes to our rescue. Notice that the result of the last subtraction (when $a - b < b$) is really the same as the remainder of $a$ divided by $b$. With that in mind, we can cut out all of the subtractions and combine the swap of $a$ and $b$ in one recursive call. A revised algorithm is shown in Listing \[lst\_gcd2\].

```text
def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)
```

Now that we have a way to know whether two numbers $x$ and $m$ will have a multiplicative inverse, our next task is to write an efficient algorithm to compute the inverse. Suppose that for any pair of numbers $x$ and $y$ we could compute both $gcd(x,y)$ and a pair of integers $a$ and $b$ such that $d = gcd(x, y) = ax + by$. For example, $1 = gcd(3, 7) = -2 \times 3 + 1 \times 7$, so here $a = -2$ and $b = 1$ are possible values for $a$ and $b$. Rather than any numbers $x$ and $y$, let's use $m$ and $x$ from our previous examples. Now we have $1 = gcd(m, x) = am + bx$. From the discussion at the beginning of this section we know that $bx = 1 \mod{m}$, so $b$ is a multiplicative inverse of $x$ modulo $m$.

We have reduced the problem of computing inverses to the problem of finding integers $a$ and $b$ that satisfy the equation $d = gcd(x, y) = ax + by$. Since we started this problem with the GCD algorithm, we can finish it with an extension of this algorithm as well. We will take two numbers $x >= y$ and return a tuple $(d, a, b)$ such that $d = gcd(x, y)$ and $d = ax + by$. The extension to Euclid's algorithm is shown in Listing \[lst\_gcd3\].

```text
def ext_gcd(x, y):
    if y == 0:
        return (x, 1, 0)
    else:
        (d, a, b) = ext_gcd(y, x % y)
        return (d, b, a - (x // y) * b)
```

Notice that when we get the base case $y = 0$, we return $d = x$ just like the original Euclid's algorithm. However, we return two additional values $a =1$ and $b = 0$. Together these three values satisfy the equation $d = ax + by$. If $y > 0$, then we recursively compute values $(d, a, b)$ such that $d = gcd(y, x \mod{y})$ and $d = ay + b(x \mod{y})$. As with the original algorithm, $d = gcd(x, y)$. But what about the other two values, $a$ and $b$? We know that $a$ and $b$ must be integers, so let's call them $A$ and $B$. Further, we know that $d = Ax + By$. To figure out what $A$ and $B$ should be, let's rearrange the equation as follows:

$$
\begin{aligned}
d = & ay + b(x \mod{y}) \\
= & ay + b(x - \lfloor x / y \rfloor y) \\
= & bx + (a - \lfloor x / y \rfloor b)y\end{aligned}
$$

Note the substitution made in the second line, $x \mod{y} = x - \lfloor x / y \rfloor$. This is legal because this is how we would normally calculate the remainder of x / y ($x \mod{y}$). Looking at the rearranged equation, we can see that $A = b$ and $B = a - \lfloor x / y \rfloor b$. Notice that this is exactly what line does! To check this, note that at each return step in the algorithm the return values satisfy the equation $d = ax + by$. To understand how our extended GCD algorithm works, let's start with an example: let $x = 25$ and $y = 9$. Figure 1 illustrates the call and return values for the recursive function.

![Call Tree for Extended GCD Algorithm](pictures/advanced-topics/gcd-call.png "Figure 8.3.1. Call Tree for Extended GCD Algorithm")

### 8.3.4 RSA Algorithm

Now we have all the tools we need to write the RSA encryption algorithm. The **RSA algorithm** is perhaps the easiest to understand of all the public key encryption algorithms. Public key cryptography was invented by Whitfield Diffie and Martin Hellman and independently by Ralph Merkle. The major contribution of public key cryptography was the idea that keys could come in pairs: an encryption key to convert the plaintext message to ciphertext, and a decryption key to convert the ciphertext back to plaintext. The keys only work one way so that a message encrypted with the private key can only be decrypted with the public key, and vice versa.

RSA gets its security from the difficulty of factoring large numbers. The public and private keys are derived from a pair of large (100–200 digit) prime numbers. Since long integers are native to Python, this is a fun and easy algorithm to implement.

To generate the two keys, choose two large prime numbers $p$ and $q$. Then compute the product

$$
n = p \times q
$$

The next step is to randomly choose the encryption key $e$ such that $e$ and $(p - 1) \times (q - 1)$ are relatively prime; that is

$$
gcd(e, (p - 1) \times (q-1)) = 1
$$

Finally, the decryption key $d$ is simply the multiplicative inverse of $e$ modulo $(p - 1) \times (q - 1)$. For this we can use our extended version of Euclid's algorithm.

The numbers $e$ and $n$ taken together are the public key. The number $d$ is the private key. Once we have computed $n, e$, and $d$, the original primes $p$ and $q$ are no longer needed. However, they should not be revealed.

To encrypt a message we simply use the equation $c = m^e \pmod{n}$. To decrypt the message we use $m = c^d \pmod{n}$.

It is easy to see that this works when you remember that $d$ is the multiplicative inverse of $e \pmod{n}$.

$$
\begin{aligned}
c^d & = (m^e)^d  \pmod{n} \\
& = m^{ed}   \pmod{n} \\
& = m^1  \pmod{n} \\
& = m \pmod{n} \end{aligned}
$$

Before we turn all these equations into Python code, we need to talk about a couple of other details. First, how do we take a text message like “hello world” and turn it into a number? The easiest way is to simply use the ASCII values associated with each character and concatenate all the numbers together. However, since the decimal versions of the numbers of the ASCII values vary in the number of digits needed to represent them, we will use the hexadecimal numbers where we know very reliably that two hexadecimal digits represent a single byte or character.

**Table 8.3.2.**

|  |  |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| h | e | l | l | o |  | w | o | r | l | d |
| 104 | 101 | 108 | 108 | 111 | 32 | 119 | 111 | 114 | 108 | 100 |
| 68 | 65 | 6c | 6c | 6f | 20 | 77 | 6f | 72 | 6c | 64 |

Putting all the hexadecimal digits together we could convert that large hex number into a decimal integer:

$$
m =
126207244316550804821666916
$$

Python can handle this large number just fine. However, there are two reasons that real programs using RSA encryption break the message up into smaller chunks and encrypt each chunk. The first reason is performance. Even a relatively short email message, say 1k of text, will generate a number with 2,000 to 3,000 digits! If we raise that to a power of $d$ which has 10 digits, we are talking about a very long number indeed.

The second reason for breaking the message into chunks is the restriction that $m \le n$. We must be sure that the message has a unique representation modulo $n$. With binary data, choose the largest power of two that is less than $n$. For example, let's choose $p$ and $q$ to be 5563 and 8191. So $n = 5563 \times 8191 = 45,566,533$. To keep the integer value of our chunks less than $m$, we will divide up our word into chunks that use less than the number of bytes needed to represent $n$. This is easy to find in Python using the integer method `bit_length`. Given the number of bits needed to represent a number, we can divide by eight to find the number of bytes. Since each character in the message can be represented by a single byte, this division tells us the number of bytes we can put in each chunk. Conveniently, this lets us simply break the message up into chunks of $n$ characters and convert the hexadecimal representation of each chunk into an integer. For this example we can represent $45,566,533$ using 26 bits. Using integer division and dividing by eight tells us that we should break our message into chunks of three characters.

The characters “h,” “e,” and “l” have the hexadecimal values of $68$, $65$, and $6c$, respectively. Concatenating those together gives us $68656c$ and converting that to a decimal gives us $6841708$.

**Table 8.3.3.**

|  |  |  |  |
| --- | --- | --- | --- |
| :math:\` m\_1 = 6841708\` | :math:\` m\_2 = 7106336\` | :math:\` m\_3 = 7827314\` | :math :m\_4 = 27748 |

Note that breaking the message into chunks can be very tricky, in particular when the result of applying the RSA transformation to a chunk produces a number that is less than seven digits long. In this case we need to be careful to add a leading zero to the result when we glue our chunks back together again. You can see how this might happen in $m_1$ and $m_4$ above.

Now let's choose a value for $e$. We can select values randomly and use the GCD algorithm to test them against $(p - 1) \times (q - 1) = 45552780$. Remember that we are looking for an $e$ that is relatively prime to 45,552,780. The number 1,471 will work nicely for this example.

$$
\begin{aligned}
d & = ext\_gcd(45552780, 1471) \\
& = -11705609  \\
& = 45552780-11705609  \\
& = 33847171\end{aligned}
$$

Let's use this information to encrypt the first chunk of our message:

$$
c = 6841708^{1471} \pmod{45566533} = 16310024
$$

To check our work, let's decrypt $c$ to make sure we recover the original value:

$$
m = 16310024^{33847171} \pmod{45566533} = 6841708
$$

The remaining chunks of the message can be encrypted using the same procedure and sent all together as the encrypted message.

Finally, let's look at three Python functions.

- `gen_keys` creates a public and private key, given $p$ and $q$.
- `encrypt` takes a message, the public key, and $n$ and returns an encrypted version of the message.
- `decrypt` takes the encrypted message, the private key, and $n$ and returns the original message.

```text
def gen_keys(p, q):
    n = p * q
    m = (p - 1) * (q - 1)
    e = int(random.random() * n)
    while gcd(m, e) != 1:
        e = int(random.random() * n)
    d, a, b = ext_gcd(m, e)
    if b < 0:
        d = m + b
    else:
        d = b
    return (e, d, n)

def encrypt(msg, e, n):
    chunk_size = n.bit_length() // 8
    all_chunks = str_to_chunks(msg, chunk_size)
    return [
        modexp(msg_chunk, e, n)
        for msg_chunk in all_chunks
    ]

def decrypt(cipher_chunks, d, n):
    chunk_size = n.bit_length() // 8
    plain_chunks = [
        modexp(cipher_chunk, d, n)
        for cipher_chunk in cipher_chunks
    ]
    return chunks_to_str(plain_chunks, chunk_size)
```

Here is a session that uses these functions to create public and private keys, encrypt, and decrypt as we did in the example above.

```text
>>> msg = "Python"
>>> e, d, n = gen_keys(5563, 8191)
>>> print(e, d, n)
2646697 33043453 45566533
>>> c = encrypt(msg, e, n)
>>> print(c)
[22810070, 18852325, 34390906, 22805081]
>>> m = decrypt(c, d, n)
>>> print(m)
Python
>>>
```

The last thing to look at is the two helper functions that break our string into chunks and merge chunks into a string (Listing \[lst\_chunk\]). These functions make use of Python `bytearray` objects, which allow us to store any string as a sequence of bytes. This makes it very convenient for us to convert a string to a sequence of hexadecimal digits and allows us to convert a sequence of hexadecimal digits back to a string.

```text
def str_to_chunks(msg, chunk_size):
    msg_bytes = bytes(msg, "utf-8")
    hex_str = "".join([f"{b:02x}" for b in msg_bytes])
    num_chunks = len(hex_str) // chunk_size
    chunk_list = []
    for i in range(
        0, num_chunks * chunk_size + 1, chunk_size
    ):
        chunk_list.append(hex_str[i : i + chunk_size])
    chunk_list = [
        eval("0x" + x) for x in chunk_list if x
    ]
    return chunk_list


def chunks_to_str(chunk_list, chunk_size):
    hex_list = []
    for chunk in chunk_list:
        hex_str = hex(chunk)[2:]
        clen = len(hex_str)
        hex_list.append(
            "0" * ((chunk_size - clen) % 2) + hex_str
        )

    hstring = "".join(hex_list)
    msg_array = bytearray.fromhex(hstring)
    return msg_array.decode("utf-8")
```

In Listing \[lst\_chunk\] we see the procedure for turning a string into a list of chunks. One important thing to note is that we must always make sure that our hexadecimal number corresponds to a character that is exactly two digits long. This means that sometimes we may need to add a leading zero. We can do this easily by using the string formatting expression `f"{b:02x}"`. This expression creates a string that is exactly two characters long, with a leading zero at the beginning if necessary. Once we have created a single long hexadecimal string out of the entire message, we can then break up that long string into `num_chunks` chunks of hexadecimal numbers. This is what is happening in the `for` loop (starting on line 6). Finally, we can transform each hexadecimal number into an integer using the `eval` function and the list comprehension.

Transforming the decrypted chunks back to a string is as easy as creating a single long hex string and turning that hexadecimal string into a `bytearray`. The `bytearray` has a built-in `decode` function to turn the `bytearray` into a string. The only tricky part of this procedure is that after the transformation process the number represented by the chunk may end up significantly smaller than the original. If this is the case we may need to add a leading zero to make sure that all of the chunks are the same length when we concatenate them back together again. The extra zeros are prepended to any chunk by using the string repetition operator in the expression `"0" * ((chunk_size) - clen) % 2)` where `chunk_size` represents the number of digits that should be present in the string and `clen` represents the actual number.

## 8.4 Dictionaries Revisited: Skip Lists

One of the most versatile collections available in Python is the **dictionary**. Dictionaries, often referred to as **maps**, store a collection of key-value pairs. The key, which must be unique, is assigned an association with a particular data value. Given a key, it is possible to ask the map for the corresponding associated data value. The abilities to put a key-value pair into the map and then look up a data value associated with a given key are the fundamental operations that all maps must provide.

For example, Figure 1 shows a map containing key-value pairs. In this case, the keys are integers and the values are small, two-character words. From a logical perspective, there is no inherent order or organization within the pairs themselves. However, as the example shows, if a key (93) is provided to the map, the associated value (be) is returned.

![An Example Map](pictures/advanced-topics/mappic.png "Figure 8.4.1. An Example Map")

### 8.4.1 The Map Abstract Data Type

The map abstract data type is defined by the following structure and operations. The structure of a map, as described above, is a collection of key-value pairs where values can be accessed via their associated key. The map operations are given below:

- `Map()` creates a new map that is empty. It needs no parameters and returns an empty map.
- `put(key,value)` adds a new key-value pair to the map. It needs the key and the associated value and returns nothing. Assume the key is not already in the map.
- `get(key)` searches for the key in the map and returns the associated value. It needs the key and returns a value.

It should be noted that there are a number of other possible operations that we could add to the map abstract data type. We will explore these in the exercises.

### 8.4.2 Implementing a Dictionary in Python

We have already seen a number of interesting ways to implement the map idea. In Chapter \[sorting-and-searching\] we considered the hash table as a means of providing map behavior. Given a set of keys and a hash function, we could place the keys in a collection that allowed us to search and retrieve the associated data value. Our analysis showed that this technique could potentially yield an $O(1)$ search. However, performance degraded due to issues such as table size, collisions, and collision resolution strategy.

In Chapter \[trees\] we considered a binary search tree as a way to store such a collection. In this case the keys were placed in the tree such that searching could be done in $O(\log n)$. However, this was only true if the tree was balanced; that is, the left and the right subtrees were all of similar size. Unfortunately, depending on the order of insertion, the keys could end up being skewed to the right or to the left. In this case the search again degrades.

The problem we would like to address here is to come up with an implementation that has the advantages of an efficient search without the drawbacks described above. One such possibility is called a **skip list**. Figure 2 shows a possible skip list for the collection of key-value pairs shown in Figure 1 (the reason for saying “possible” will become apparent later). As you can see, a skip list is basically a two-dimensional linked list where the links all go forward (to the right) or down. The *head* of the list can be seen in the upper left corner. Note that this is the only entry point into the skip list structure.

![An Example Skip List](pictures/advanced-topics/initskiplist.png "Figure 8.4.2. An Example Skip List")

Before moving on to the details of skip-list processing it will be useful to explain some vocabulary. Figure 3 shows that the majority of the skip list structure consists of a collection of data nodes, each of which holds a key and an associated value. In addition, there are two references from each data node. Figure 4 shows a detailed view of a single data node.

![The Body of the Skip List Is Made Up of Data Nodes](pictures/advanced-topics/vocabskiplist1.png "Figure 8.4.3. The Body of the Skip List Is Made Up of Data Nodes")

![A Single Data Node](pictures/advanced-topics/datanode.png "Figure 8.4.4. A Single Data Node")

Figure 5 shows two different vertical columns. The leftmost column consists of a linked list of header nodes. Each header node holds two references called `down` and `next`. The `next` reference refers to a linked list of data nodes. The `down` reference refers to the next lower header node. A detailed view of a header node can be seen in Figure 6.

![Header Nodes and Towers](pictures/advanced-topics/vocabskiplist2.png "Figure 8.4.5. Header Nodes and Towers")

![Each Header Node Holds Two References](pictures/advanced-topics/headernode.png "Figure 8.4.6. Each Header Node Holds Two References")

The columns of data nodes are known as **towers**. Towers are linked together by the `down` reference in the data node. We can see that each tower corresponds to a particular key-value pair, and towers can have different heights. We will explain how the height of the tower is determined later when we consider how to add data to the skip list.

Finally, Figure 7 shows a horizontal collection of nodes. If you look closely, you will notice that each level is actually an ordered linked list of data nodes where the order is maintained by the key. Each linked list is given a name, commonly referred to as its **level**. Levels are named starting with 0 at the lowest row. Level 0 consists of the entire collection of nodes. Every key-value pair must be present in the level-0 linked list. However, as we move up to higher levels, we see that the number of nodes decreases. This is one of the important characteristics of a skip list and will lead to an efficient search. Again, it can be seen that the number of nodes at each level is directly related to the height of the towers.

![Each Horizontal Group of Data Nodes Is a Level](pictures/advanced-topics/vocabskiplist3.png "Figure 8.4.7. Each Horizontal Group of Data Nodes Is a Level")

Classes for the two types of nodes described above can easily be constructed in the same fashion as for simple linked lists in the previous section. A header node consists of two references, `next` and `down`, both of which are initialized to `None` in the constructor (see Listing \[lst\_headnode\]).

```text
class HeaderNode:
    def __init__(self):
        self._next = None
        self._down = None

    @property
    def next(self):
        return self._next

    @next.setter
    def next(self, value):
        self._next = value

    @property
    def down(self):
        return self._down

    @down.setter
    def down(self, value):
        self._down = value
```

A data node has four fields: two for the key and value, and two additional for the references `next` and `down`. Again, the references are initialized to `None` and wrapped into `properties` for data manipulation (see Listing \[lst\_datanode\]).

```text
class DataNode:
    def __init__(self, key, value):
        self._key = key
        self._data = value
        self._next = None
        self._down = None

    @property
    def key(self):
        return self._key

    @property
    def data(self):
        return self._data

    @data.setter
    def data(self, value):
        self._data = value

    @property
    def next(self):
        return self._next

    @next.setter
    def next(self, value):
        self._next = value

    @property
    def down(self):
        return self._down

    @down.setter
    def down(self, value):
        self._down = value
```

The constructor for the entire skip list is shown in Listing \[lst\_constructor\]. When a skip list is created, there are no data and therefore no header nodes. The head of the skip list is set to `None`. As key-value pairs are added to the structure, the list head refers to the first header node which in turn provides access to a linked list of data nodes as well as access to lower levels.

```text
class SkipList:
    def __init__(self):
        self._head = None
```

#### 8.4.2.1 Searching a Skip List

The search operation for a skip list will require a key. It will find a data node containing that key and return the corresponding value that is stored in the node. Figure 8 shows the search process as it proceeds through the skip list looking for the key 77. The nodes marked by stars represent those that are considered during the search process.

![Searching for the Key 77](pictures/advanced-topics/searchskiplist.png "Figure 8.4.8. Searching for the Key 77")

As we search for 77, we begin at the head of the skip list. The first header node refers to the data node holding 31. Since 31 is less than 77, we move forward. Now since there is no next data node from 31 at that level (level 3), we must drop down to level 2. This time, when we look to the right, we see a data node with the key 77. Our search is successful and the word *of* is returned. It is important to note that our first comparison, data node 31, allowed us to skip over 17 and 26. Likewise, from 31 we were able to go directly to 77, bypassing 54.

Listing \[lst\_skiplistsearchcode\] shows the Python implementation of the `search` method. The search starts at the head of the list and searches through nodes until either the key is found or there are no more nodes to check. The basic idea is to start at the header node of the highest level and begin to look to the right. If no data node is present, the search continues on the next lower level (lines \[check1:lst\_skiplistsearchcode\]–\[down1:lst\_skiplistsearchcode\]). On the other hand, if a data node exists, we compare the keys. If there is a match, we have found a data node with the key we are looking for and we can return its value (lines \[check2:lst\_skiplistsearchcode\]–\[found:lst\_skiplistsearchcode\]).

```text
def search(self, key):
    current = self._head
    while current:
        if current.next is None:
            current = current.down
        else:
            if current.next.key == key:
                return current.next.data  # found
            if key < current.next.key:
                current = current.down
            else:
                current = current.next
    return None
```

Since each level is an ordered linked list, a key mismatch provides us with very useful information. If the key we are looking for is less than the key contained in the data node (line \[check3:lst\_skiplistsearchcode\]), we know that no other data node on that level can contain our key since everything to the right has to be greater. In that case, we drop down one level in that tower (line \[down2:lst\_skiplistsearchcode\]). If no such level exists (we drop to `None`), we have discovered that the key is not present in our skip list. We break out of the loop and return `None`. On the other hand, as long as there are data nodes on the current level with key values less than the key we are looking for, we continue moving to the next node (line \[next1:lst\_skiplistsearchcode\]).

Once we enter a lower level, we repeat the process of checking to see if there is a next node. Each level lower in the skip list has the potential to provide additional data nodes. If the key is present, it will have to be discovered no later than level 0 since level 0 is the complete ordered linked list. Our hope is that we will find it sooner.

#### 8.4.2.2 Adding Key-Value Pairs to a Skip List

If we are given a skip list, the `search` method is fairly easy to implement. Our task here is to understand how the skip list structure was built in the first place and how it is possible that the same set of keys, added in the same order, can give us different skip lists.

Adding a new key-value pair to the skip list is essentially a two-step process. First, we search the skip list looking for the position where the key should have been. Remember that we are assuming the key is not already present. Figure 9 shows this process as we look to add the key 65 (data value “hi”) to the collection. We have used the stars once again to show the path of the search process as it proceeds through the skip list.

![Searching for the Key 65](pictures/advanced-topics/addskiplist.png "Figure 8.4.9. Searching for the Key 65")

As we proceed using the same search strategy as in the previous section, we find that 65 is greater than 31. Since there are no more nodes on level 3, we drop to level 2. Here we find 77, which is greater than 65. Again, we drop, this time to level 1. Now the next node is 54, which is less than 65. Continuing to the right, we hit 77, which again causes us to drop down until eventually we hit the `None` at the base of the tower.

The second step in the process is to create a new data node and add it to the level 0 linked list (Figure 10). However, if we stop at that point, the best we will ever have is a single linked list of key-value pairs. We also need to build a tower for the new entry, and this is where the skip list gets very interesting. How high should the tower be? The height of the tower for the new entry will not be predetermined but instead will be completely probabilistic. In essence, we will flip a coin to decide whether to add another level to the tower. Each time the coin comes up heads, we will add one more level to the current tower.

![Adding the Data Node and Tower for 65](pictures/advanced-topics/addskiplist2.png "Figure 8.4.10. Adding the Data Node and Tower for 65")

It is easy to use a random number generator to simulate a coin flip. We can use `randrange` from the `random` module and interpret 1 as heads.

Listing \[lst\_insert\] shows the `insert` method. You will note immediately in line 2 that we need to check to see if this is the first node being added to the skip list. This is the same question we asked for simple linked lists. If we are adding to the head of the list, a new header node as well as data node must be created. The iteration in lines 7–14 continues as long as the `randrange` function returns a 1 (the coin toss returns heads). Each time a new level is added to the tower, a new data node and a new header node are created.

In the case of a non-empty skip list (line 15), we need to search for the insert position as described above. Since we have no way of knowing how many data nodes will be added to the tower, we need to save the insert points for every level that we enter as part of the search process. These insert points will be processed in reverse order, so a stack will work nicely to allow us to back up through the linked lists inserting tower data nodes as necessary. The stars in Figure 10 show the insert points that would be stacked in the example. These points represent only those places where we dropped down during the search.

Starting at line 34, we flip our coin to determine the number of levels for the tower. This time we pop the insert stack to get the next higher insertion point as the tower grows. Only after the stack becomes empty will we need to return to creating new header nodes. We leave the remaining details of the implementation for you to trace.

```text
def insert(self, key, value):
    if self._head is None:
        self._head = HeaderNode()
        temp = DataNode(key, value)
        self._head.next = temp
        top = temp
        while randrange(2) == 1:
            newhead = HeaderNode()
            temp = DataNode(key, value)
            temp.down = top
            newhead.next = temp
            newhead.down = self._head
            self._head = newhead
            top = temp
    else:
        tower = Stack()
        current = self._head
        while current:
            if current.next is None:
                tower.push(current)
                current = current.down
            else:
                if current.next.key > key:
                    tower.push(current)
                    current = current.down
                else:
                    current = current.next

        lowest_level = tower.pop()
        temp = DataNode(key, value)
        temp.next = lowest_level.next
        lowest_level.next = temp
        top = temp
        while randrange(2) == 1:
            if tower.is_empty():
                newhead = HeaderNode()
                temp = DataNode(key, value)
                temp.down = top
                newhead.next = temp
                newhead.down = self._head
                self._head = newhead
                top = temp
            else:
                next_level = tower.pop()
                temp = DataNode(key, value)
                temp.down = top
                temp.next = next_level.next
                next_level.next = temp
                top = temp
```

We should make one final note about the structure of the skip list. We had mentioned earlier that there are many possible skip lists for a set of keys, even if they are inserted in the same order. Now we see why. Depending on the random nature of the coin flip, the height of the towers for any particular key is bound to change each time we build the skip list.

#### 8.4.2.3 Building the Map

Now that we have implemented the skip list behavior allowing us to add data to the list and search for data that is present, we are in a position to finally implement the map abstract data type. As we discussed above, maps must provide two operations, `put` and `get`. Listing \[lst\_mapclass\] shows that these operations can easily be implemented by constructing an internal skip list collection (line \[init:lst\_mapclass\]) and using the `insert` and `search` operations shown in the previous two sections.

```text
class Map:
    def __init__(self):
        self.collection = SkipList().

    def put(self, key, value):
        self.collection.insert(key, value)

    def get(self, key):
        return self.collection.search(key)
```

#### 8.4.2.4 Analysis of a Skip List

If we had simply stored the key-value pairs in an ordered linked list, we know that the search method would be $O(n)$. Can we expect better performance from the skip list? Recall that the skip list is a probabilistic data structure. This means that the analysis will be dependent upon the probability of some event, in this case, the flip of a coin. Although a rigorous analysis of this structure is beyond the scope of this text, we can make a strong informal argument.

Assume that we are building a skip list for $n$ keys. We know that each tower starts off with a height of 1. As we add data nodes to the tower, assuming the probability of getting heads is $\frac{1}{2}$, we can say that $\frac{n}{2}$ of the keys have towers of height 2. As we flip the coin again, $\frac{n}{4}$ of the keys have a tower of height 3. This corresponds to the probability of flipping two heads in a row. Continuing this argument shows $\frac{n}{8}$ keys have a tower of height 4 and so on. This means that we expect the height of the tallest tower to be $\log_{2}(n) + 1$. Using our Big-O notation, we would say that the height of the skip list is $O(\log (n))$.

To analyze the `search` method, recall that there are two scans that need to be considered as we look for a given key. The first is the down direction. The previous result suggests that in the worst case we will expect to consider $O(\log (n))$ levels to find a key. In addition, we need to include the number of forward links that need to be scanned on each level. We drop down a level when one of two events occurs. Either we find a data node with a key that is greater than the key we are looking for or we find the end of a level. If we are currently looking at some data node, the probability that one of those two events will happen in the next link is $\frac{1}{2}$. This means that after looking at two links, we would expect to drop to the next lower level (we expect to get heads after two coin flips). In any case, the number of nodes that we need to look at on any given level is constant. The entire result then becomes $O(\log (n))$. Since inserting a new node is dominated by searching for its location, the `insert` operation will also have $O(\log(n))$ performance.

## 8.5 Trees Revisited: Quantizing Images

Next to text, digital images are the most common element found on the internet. However, the internet would feel much slower if every advertisement-sized image required 196,560 bytes of memory. Instead, a banner ad image requires only 14,246, just 7.2% of what it could take. Where do these numbers come from? How is such a phenomenal savings achieved? The answers to these questions are the topic of this section.

### 8.5.1 A Quick Review of Digital Images

A digital image is composed of thousands of individual components called **pixels**. The pixels are arranged as a rectangle that forms the image. Each pixel in an image represents a particular color in the image. On a computer, the color of each pixel is determined by a mixture of three primary colors: red, green, and blue. A simple example of how pixels are arranged to form a picture is shown in Figure 1.

![A Simple Image](pictures/advanced-topics/8by8image.png "Figure 8.5.1. A Simple Image Composed of Pixels")

In the physical world colors are not discrete quantities. The colors in our physical world have an infinite amount of variation to them. Just as computers must approximate floating point numbers, they also must approximate the colors in an image. The human eye can distinguish between 200 different levels in each of the three primary colors, or a total of about 8 million individual colors. In practice we use one byte (8 bits) of memory for each color component of a pixel. Eight bits gives us 256 different levels for each of the red, green, and blue components, for a total of 16.7 million different possible colors for each pixel. While the huge number of colors allows artists and graphic designers to create wonderfully detailed images, the downside of all of these color possibilities is that image size grows very rapidly. For example, a single image from a one-megapixel camera would take 3 megabytes of memory.

In Python we might represent an image using a list of a list of tuples, where the tuples consist of three numbers between 0 and 255, one for each of the red, green, and blue components. In other languages, such as C++ and Java, an image could be represented as a two-dimensional array. The list of lists representation of the first two rows of the image in Figure 1 is shown below:

```text
im = [[(255,255,255),(255,255,255),(255,255,255),(12,28,255),
      (12,28,255),(255,255,255),(255,255,255),(255,255,255),],
      [(255,255,255),(255,255,255),(12,28,255),(255,255,255),
       (255,255,255),(12,28,255),(255,255,255),(255,255,255)],
 ... ]
```

The color white is represented by the tuple $(255, 255, 255)$. A bluish color is represented by the tuple $(12, 28, 255)$. You can obtain the color value for any pixel in the image by simply using list indices, for example:

```text
>>> im[3][2]
(255, 18, 39)
```

With this representation for an image in mind, you can imagine that it would be easy to store an image to a file just by writing a tuple for each pixel. You might start by writing the number of rows and columns in the image and then by writing three integer values per line. In practice, the Python package `Pillow` provides us with some powerful classes. Using the `Image` class we can get and set pixels using `getpixel((col, row))` and `putpixel((col, row), color)`. Note that the parameters for the image methods are in the traditional $x, y$ order but many people forget and think in terms of row, column order.

### 8.5.2 Quantizing an Image

There are many ways of reducing the storage requirements for an image. One of the easiest ways is to simply use fewer colors. Fewer color choices means fewer bits for each red, green, and blue component, which means reduced memory requirements. In fact, one of the most popular image formats used for images on the World Wide Web uses only 256 colors for an image. Using 256 colors reduces the storage requirements from three bytes per pixel to one byte per pixel.

Right now you are probably asking yourself how to take an image that may have as many as 16 million colors and reduce it to just 256? The answer is a process called **quantization**. To understand the process of quantization let's think about colors as a three-dimensional space. Each color can be represented by a point in space where the red component is the *x* axis, the green component is the *y* axis, and the blue component is the *z* axis. We can think of the space of all possible colors as a $256 \times 256 \times 256$ cube. The colors closest to the vertex at $(0, 0, 0)$ are going to be black and dark color shades. The colors closest to the vertex at $(255, 255, 255)$ are bright and close to white. The colors closest to $(255, 0, 0)$ are red and so forth.

The simplest way to think about quantizing an image is to imagine taking the $256 \times 256 \times 256$ cube and turning it into an $8 \times 8 \times 8$ cube. The overall size of the cube stays the same, but now many colors in the old cube are represented by a single color in the new cube. Figure 2 shows an example of the quantization just described.

![Color Quantization](pictures/advanced-topics/quantizeCube.png "Figure 8.5.2. Color Quantization")

We can turn this simple idea of color quantization into the Python program shown in Listing \[lst\_simplequant\]. The `simple_quant` algorithm works by mapping the color components for each pixel represented by its full 256 bits to the color at the center of the cube in its area. This is easy to do using integer division in Python. In the `simple_quant` algorithm there are seven distinct values in the red dimension and six distinct values in the green and blue dimensions.

```text
from PIL import Image


def simple_quant(filename):
    im = Image.open(filename)
    w, h = im.size
    for row in range(h):
        for col in range(w):
            r, g, b = im.getpixel((col, row))
            r = r // 36 * 36
            g = g // 42 * 42
            b = b // 42 * 42
            im.putpixel((col, row), (r, g, b))
    im.show()

simple_quant("bubbles.jpg")
```

Figure \[fig\_simplecompare\] shows a before and after comparison of original and quantized images. Of course, these are color pictures that have been converted to gray scale for publication. You can use any JPEG color image from your collection and run the program to see the real difference in full color. Notice how much detail is lost in the quantized picture. The grass has lost nearly all its detail and is uniformly green, and the skin tones have been reduced to two shades of tan.

### 8.5.3 An Improved Quantization Algorithm Using Octrees

The problem with the simple method of quantization just described is that the colors in most pictures are not evenly distributed throughout the color cube. Many colors may not appear in the image, so parts of the cube may go completely unused. Allocating an unused color to the quantized image is a waste. Figure 3 shows the distribution of the colors that are used in the example image. Notice how little of the color cube space is actually used.

![Plot of Colors Used in Image as Points in Color Cube](pictures/advanced-topics/colorcube.png "Figure 8.5.3. Plot of Colors Used in Image as Points in Color Cube")

To make a better quantized image we need to find a way to do a better job of selecting the set of colors we want to use to represent our image. There are several algorithms for dividing the color cube in different ways to allow for the better use of colors. In this section we are going to look at a tree-based solution. The tree solution we will use makes use of an **octree**. An octree is similar to a binary tree; however, each node in an octree has eight children. Here is the interface we will implement for our octree abstract data type:

- `Octree()` creates a new empty octree.
- `insert(r, g, b)` adds a new node to the octree using the red, green, and blue color values as the key.
- `find(r, g, b)` finds an existing node, or the closest approximation, using the red, green, and blue color values as the search key.
- `reduce(n)` reduces the size of the octree so that there are $n$ or fewer leaf nodes.

Here is how an octree is used to divide the color cube:

- The root of the octree represents the entire cube.
- The second level of the octree represents a single slice through each dimension ($x$, $y$, and $z$) that evenly divides the cube into eight pieces.
- The next level of the tree divides each of the eight sub-cubes into eight additional cubes for a total of 64 cubes. Notice that the cube represented by the parent node totally contains all of the sub-cubes represented by the children. As we follow any path down the tree we are staying within the boundary of the parent, but getting progressively more specific about the portion of the cube.
- The eighth level of the tree represents the full resolution of 16.7 million colors in our color cube.

Now that you know how we can represent the color cube using an octree, you may be thinking that the octree is just another way to divide up the color cube into even parts. You are correct. However, because the octree is hierarchical, we can take advantage of the hierarchy to use larger cubes to represent unused portions of the color cube and smaller cubes to represent the popular colors. Here is an overview of how we will use an octree to do a better job of selecting a subset of the colors in an image:

1. For each pixel in the image:

   1. Search for the color of this pixel in the octree. The color will be a leaf node at the eighth level.
   2. If the color is not found create a new leaf node at the eighth level (and possibly some internal nodes above the leaf).
   3. If the color is already present in the tree increment the counter in the leaf node to keep track of how many pixels are this color.
2. Repeat until the number of leaf nodes is less than or equal to the target number of colors.

   1. Find the deepest leaf node with the smallest number of uses.
   2. Merge the leaf node and all of its siblings together to form a new leaf node.
3. The remaining leaf nodes form the color set for this image.
4. To map an original color to its quantized value simply search down the tree until you get to a leaf node. Return the color values stored in the leaf.

The ideas outlined above are encoded as a Python function to read, quantize, and display an image in the function `build_and_display()` in Listing \[lst\_bad\].

```text
def build_and_display(filename):
    img = Image.open(filename)
    w, h = img.size
    ot = Octree()
    for row in range(h):
        for col in range(w):
            r, g, b = img.getpixel((col, row))
            ot.insert(r, g, b)
    ot.reduce(256)

    for row in range(h):
        for col in range(w):
            r, g, b = img.getpixel((col, row))
            nr, ng, nb = ot.find(r, g, b)
            img.putpixel((col, row), (nr, ng, nb))
    img.show()
```

The `build_and_display` function follows the basic process just described. First, the loops in lines \[lst\_bad:line\_bldotstrt\]–\[lst\_bad:line\_bldotend\] read each pixel and add it to the octree. Second, the number of leaf nodes is reduced by the `reduce` method on line \[lst\_bad:line\_callotreduce\]. Finally, the image is updated by searching for a color, using `find`, in the reduced octree on line \[lst\_bad:line\_otfind\].

We are using the Python image library to open an existing image file (`Image.open`), read a pixel (`getpixel`), write a pixel (`putpixel`), and display the result to the screen (`show`). `build_and_display` interacts with the octree using an instance of the `Octree` class (Listing \[lst\_octreedef\]).

```text
class octree:
    def __init__(self):
        self.root = None
        self.max_level = 5
        self.num_leaves = 0
        self.all_leaves = []

    def insert(self, r, g, b):
        if not self.root:
            self.root = self.OTNode(outer=self)
        self.root.insert(r, g, b, 0, self)

    def find(self, r, g, b):
        if self.root:
            return self.root.find(r, g, b, 0)

    def reduce(self, max_cubes):
        while len(self.all_leaves) > max_cubes:
            smallest = self.find_min_cube()
            smallest.parent.merge()
            self.all_leaves.append(smallest.parent)
            self.num_leaves = self.num_leaves + 1

    def find_min_cube(self):
        min_count = sys.maxsize
        max_level = 0
        min_cube = None
        for i in self.all_leaves:
            if (
                i.count <= min_count
                and i.level >= max_level
            ):
                min_cube = i
                min_count = i.count
                max_level = i.level
        return min_cube
```

First notice that the constructor for an `Octree` initializes the root node to `None`. Then it sets up three important attributes that all the nodes of an octree may need to access. Those attributes are `max_level`, `num_leaves`, and `all_leaves`. The `max_level` attribute limits the total depth of the tree. Notice that in our implementation we have initialized `max_level` to five. This is a small optimization that simply allows us to ignore the two least significant bits of color information. It keeps the overall size of the tree much smaller and doesn't hurt the quality of the final image at all. The `num_leaves` and `all_leaves` attributes allow us to keep track of the number of leaf nodes and allow us direct access to the leaves without traversing all the way down the tree. We will see why this is important shortly.

The `insert` and `find` methods behave exactly like their cousins in chapter \[chap\_tree\]. They each check to see if a root node exists, and then call the corresponding method in the root node. Notice that `insert` and `find` both use the red, green, and blue components (`(r, g, b)`) to identify a node in the tree.

The `reduce` method is defined on line \[lst\_octreedef:line\_otreduce\] of Listing \[lst:octreedef\]. This method simply loops until the number of leaves in the leaf list is less than the total number of colors we want to have in the final image (defined by the parameter `max_cubes`). `reduce` makes use of a helper function `find_min_cube` to find the node in the octree with the smallest reference count. Once the node with the smallest reference count is found, that node is merged into a single node with all of its siblings (see line \[lst\_octreedef:line\_otredmerge\]).

The `find_min_cube` method is implemented using the `all_leaves` and a simple find minimum loop pattern. When the number of leaf nodes is large, and it could be as large is 16.7 million, this approach is not very efficient. In one of the exercises you are asked to modify the `Octree` class and improve the efficiency of `find_min_cube`.

One of the things to mention about the `Octree` class is that it uses an instance of the class `OTNode` which is defined inside the the `Octree` class. A class that is defined inside another class is called an *inner class*. We define `OTNode` inside `Octree` because each node of an octree needs to have access to some information that is stored in an instance of the `Octree` class. Another reason for making `OTNode` an inner class is that there is no reason for any code outside of the `Octree` class to use it. The way that an octree is implemented is really a private detail that nobody else needs to know about. This is a good software engineering practice known as *information hiding*.

Now let's look at the class definition for the nodes in an octree (Listing \[lst\_otnodedef\]). The constructor for the `OTNode` class has three optional parameters: `parent`, `level`, and `outer`. These parameters allow the `Octree` methods to construct new nodes under a variety of circumstances. As we did with binary search trees, we will keep track of the parent of a node explicitly. The level of the node simply indicates its depth in the tree. The most interesting of these three parameters is the `outer` parameter, which is a reference to the instance of the `octree` class that created this node. `outer` will function like `self` in that it will allow the instances of `OTNode` to access attributes of an instance of `Octree`.

The other attributes that we want to remember about each node in an `octree` include the reference `count` and the red, green, and blue components of the color represented by this tree. As you will note in the `insert` function, only a leaf node of the tree will have values for `red`, `green`, `blue`, and `count`. Also note that since each node can have up to eight children we initialize a list of eight references to keep track of them all. Rather than a left and right child as in binary trees, an octree has 0–7 children.

```text
class OTNode:
    def __init__(self, parent=None, level=0, outer=None):
        self.red = 0
        self.green = 0
        self.blue = 0
        self.count = 0
        self.parent = parent
        self.level = level
        self.oTree = outer
        self.children = [None] * 8
```

Now we get into the really interesting parts of the octree implementation. The Python code for inserting a new node into an octree is shown in Listing \[lst\_otninsert\]. The first problem we need to solve is how to figure out where to place a new node in the tree. In a binary search tree we used the rule that a new node with a key less than its parent went in the left subtree, and a new node with a key greater than its parent went in the right subtree. But with eight possible children for each node it is not that simple. In addition, when indexing colors it is not obvious what the key for each node should be. In an `octree` we will use the information from the three color components. Figure 4 shows how we can use the red, green, and blue color values to compute an index for the position of the new node at each level of the tree. The corresponding Python code for computing the index is on line \[lst\_otninsert:line\_otci\] of Listing \[lst\_otninsert\].

```text
def insert(self, r, g, b, level, outer):
    if level < self.oTree.max_level:
        idx = self.compute_index(
            r, g, b, level
        )
        if self.children[idx] == None:
            self.children[idx] = outer.OTNode(
                parent=self,
                level=level + 1,
                outer=outer,
            )
        self.children[idx].insert(
            r, g, b, level + 1, outer
        )
    else:
        if self.count == 0:
            self.oTree.num_leaves = (
                self.oTree.num_leaves + 1
            )
            self.oTree.all_leaves.append(self)
        self.red += r
        self.green += g
        self.blue += b
        self.count = self.count + 1

def compute_index(self, r, g, b, l):
    shift = 8 - l
    rc = r >> shift - 2 & 0x4
    gc = g >> shift - 1 & 0x2
    bc = b >> shift & 0x1
    return rc | gc | bc
```

The computation of the index combines bits from each of the red, green, and blue color components, starting at the top of the tree with the highest order bits. Figure 4 shows the binary representation of the red, green, and blue components of 163, 98, 231. At the root of the tree we start with the most significant bit from each of the three color components; in this case the three bits are 1, 0, and 1. Putting these bits together we get binary 101 or decimal 5. You can see the binary manipulation of the red, green, and blue numbers in the `compute_index` method on line \[lst\_otninsert:line\_otci\] in Listing \[lst\_otninsert\].

The operators used in the `compute_index` may be unfamiliar to you. The `>>` operator is the right shift operation. The `&` is bitwise `and`, and `|` is logical `or`. The bitwise `or` and bitwise `and` operations work just like the logical operations used in conditionals, except that they work on the individual bits of a number. The shift operation simply moves the bits $n$ places to the right, filling in with zeros on the left and dropping the bits as they go off the right.

Once we have computed the index appropriate for the current level of the tree, we traverse down into the subtree. In the example in Figure 4 we follow the link at position 5 in the `children` array. If there is no node at position 5, we create one. We keep traversing down the tree until we get to `max_level`. At `max_level` we stop searching and store the data. Notice that we do not overwrite the data in the leaf node, but rather we add the color components to any existing components and increment the reference counter. This allows us to compute the average of any color below the current node in the color cube. In this way, a leaf node in the `octree` may represent a number of similar colors in the color cube.

![Computing an Index to Insert a Node in an octree](pictures/advanced-topics/OctTreeIndex.png "Figure 8.5.4. Computing an Index to Insert a Node in an octree")

The `find` method, shown in Listing \[lst\_otnfind\], uses the same method of index computation as the `insert` method to traverse the tree in search of a node matching the red, green, and blue components.

```text
def find(self, r, g, b, level):
    if level < self.oTree.max_level:
        idx = self.compute_index(r, g, b, level)
        if self.children[idx]:
            return self.children[idx].find(
                r, g, b, level + 1
            )
        elif self.count > 0:
            return (
                self.red // self.count,
                self.green // self.count,
                self.blue // self.count,
            )
        else:
            print("No leaf node to represent this color")
    else:
        return (
            self.red // self.count,
            self.green // self.count,
            self.blue // self.count,
        )
```

The `find` method has three exit conditions:

1. We have reached the maximum level of the tree and so we return the average of the color information stored in this leaf node (see lines 17–21).
2. We have found a leaf node at a height less than `max_level` (see lines 9–13). This is possible only after the tree has been reduced. See below.
3. We try to follow a path into a nonexistent subtree, which is an error.

The final aspect of the `OTNode` class is the `merge` method. It allows a parent to subsume all of its children and become a leaf node itself. If you remember back to the structure of the `octree` where each parent cube fully encloses all the cubes represented by the children, you will see why this makes sense. When we merge a group of siblings we are effectively taking a weighted average of the colors represented by each of those siblings. Since all the siblings are relatively close to each other in color space, the average is a good representation of all of them. Figure 5 illustrates the merge process for some sibling nodes.

![Merging Four Leaf Nodes of an ``octree``](pictures/advanced-topics/otMerge.png "Figure 8.5.5. Merging Four Leaf Nodes of an octree")

Figure 5 shows the red, green, and blue components represented by the four leaf nodes whose identifying color values are (101, 122, 167), (100, 122, 183), (123, 108, 163), and (126, 113, 166). As you can see in Listing \[lst\_otnfind\] the identifying values are calculated dividing the color values by the count. Notice how close they are in the overall color space. The leaf node that gets created from all of these has an ID of (112, 115, 168). This is close to the average of the four, but weighted more towards the third color tuple due to the fact that it had a reference count of 12.

```text
def merge(self):
    for child in [c for c in self.children if c]:
        if child.count > 0:
            self.o_tree.all_leaves.remove(child)
            self.o_tree.num_leaves -= 1
        else:
            print("Recursively merging non-leaf...")
            child.merge()
        self.count += child.count
        self.red += child.red
        self.green += child.green
        self.blue += child.blue
    for i in range(8):
        self.children[i] = None
```

Because the `octree` uses only colors that are really present in the image and faithfully preserves colors that are often used, the final quantized image from the `octree` is much higher quality than the simple method we used to start this section. Figure \[fig\_otquantcompare\] shows a comparison of the original image with the quantized image.

There are many additional ways to compress images using techniques such as run-length encoding, discrete cosine transform, and Huffman coding. Any of these algorithms are within your grasp and we encourage you to look them up and read about them. In addition, quantized images can be improved by using a technique known as **dithering**. Dithering is a process by which different colors are placed near each other so that the eye blends the colors together, forming a more realistic image. This is an old trick used by newspapers for doing color printing using just black plus three different colors of ink. Again you can research dithering and try to apply it to some images on your own.

## 8.6 Graphs Revisited: Pattern Matching

Even with the growing interest in computer graphics, processing textual information is still an important area of study. Of particular interest here is the problem of finding patterns, often referred to as **substrings**, that exist in long strings of characters. The task is to perform some type of search that can identify at least the first occurrence of the pattern. We can also consider an extension of this problem to find all such occurrences.

Python includes a built-in substring method called `find` that returns the location of the first occurrence of a pattern in a given string. For example,

```text
>>> "ccabababcab".find("ab")
2
>>> "ccabababcab".find("xyz")
-1
>>>
```

shows that the substring `"ab"` occurs for the first time starting at index position `2` in the string `"ccabababcab"`. `find` also returns a `-1` if the pattern does not occur.

### 8.6.1 Biological Strings

Some of the most exciting work in algorithm development is currently taking place in the domain of bioinformatics; in particular, finding ways to manage and process large quantities of biological data. Much of this data takes the form of coded genetic material stored in the chromosomes of individual organisms. Deoxyribonucleic acid, more commonly known as DNA, is a very simple organic molecule that provides the blueprint for protein synthesis.

DNA is basically a long sequence consisting of four chemical bases: adenine(A), thymine(T), guanine(G), and cytosine(C). These four symbols are often referred to as the *genetic alphabet* and we represent a piece of DNA as a string or sequence of these base symbols. For example, the **DNA string** ATCGTAGAGTCAGTAGAGACTADTGGTACGA might code a very small part of a DNA strand. It turns out that within these long strings, perhaps thousands and thousands of base symbols long, small pieces exist that provide extensive information as to the meaning of this genetic code. We can see then that having methods for searching out these pieces is a very important tool for the bioinformatics researcher.

Our problem then reduces to the following ideas. Given a string of symbols from the underlying alphabet A, T, G, and C, develop an algorithm that will allow us to locate a particular pattern within that string. We will often refer to the DNA string as the *text*. If the pattern does not exist, we would like to know that as well. Further, since these strings are typically quite long, we need to be sure that the algorithm is efficient.

### 8.6.2 Simple Comparison

Our first approach is likely the solution that comes immediately to your mind for solving the DNA string pattern-matching problem. We will simply try all possibilities for matching the pattern to the text. Figure 1 shows how the algorithm will work. We will start out comparing the pattern from left to right with the text, starting at the first character in both. If there is a match, then we proceed to check the second character. Whenever a mismatch occurs, we simply slide the pattern one position to the right and start over.

![A Simple Pattern-Matching Algorithm](pictures/advanced-topics/simplematch.png "Figure 8.6.1. A Simple Pattern-Matching Algorithm")

In this example, we have found a match on the sixth attempt, starting at position 5. The shaded characters denote the partial matches that occurred as we moved the pattern. Listing \[lst\_simplematcher\] shows the Python implementation for this method. It takes the pattern and the text as parameters. If there is a pattern match, it returns the position of the starting text character. Otherwise, it returns `-1` to signal that the search failed.

```text
def simple_matcher(pattern, text):
   i = j = 0

   while True:
      if text[i] == pattern[j]:
            j = j + 1
      else:
            j = 0
      i = i + 1

      if i == len(text):
            return -1
      if j == len(pattern):
            return i - j
```

The variables `i` and `j` serve as indices into the text and pattern respectively. The loop repeats until either the text or the pattern ends.

Line \[lst\_simplematcher:line\_checkmatch\] checks for a match between the current text character and the current pattern character. If the match occurs, pattern index is incremented. If the match fails, we reset the pattern back to its beginning (line \[lst\_simplematcher:line\_patternreset\]). In both cases we move to the next position in the text. At every iteration of the loop we check if there is more text to process (line \[lst\_simplematcher:line\_textended\]) and return -1 if not. Line \[lst\_simplematcher:line\_patternended\] checks to see if every character in the pattern has been processed. If so, a match has been found and we return its starting index.

If we assume that the length of the text is $n$ characters and the length of the pattern is $m$ characters, then it is easy to see that the complexity of this approach is $O(nm)$. For each of the $n$ characters we may have to compare against almost all $m$ of the pattern characters. This is not so bad if the size of $n$ and $m$ are small. However, if we are considering thousands (or perhaps millions) of characters in our text in addition a large pattern, it will be necessary to look for a better approach.

### 8.6.3 Using Graphs: Finite State Automata

It is possible to create an $O(n)$ pattern matcher if we are willing to do some preprocessing with the pattern. One approach is to build what is known as a **deterministic finite automaton**, or **DFA**, that represents the pattern as a graph. Each vertex of the **DFA graph** is a state, keeping track of the amount of the pattern that has been seen so far. Each edge of the graph represents a transition that takes place after processing a character from the text.

Figure 2 shows a DFA for the example pattern from the last section (ACATA). The first vertex (state 0) is known as the *start state* (or *initial state*) and denotes that we have not seen any matching pattern characters so far. Clearly, before processing the first text character, this is the situation.

![A Deterministic Finite Automaton](pictures/advanced-topics/dfa.png "Figure 8.6.2. A Deterministic Finite Automaton")

The DFA works in a very simple way. We keep track of our current state, setting it to 0 when we start. We read the next character from the text. Depending on the character, we follow the appropriate transition to the next state, which in turn becomes the new current state. By definition, each state has one and only one transition for each character in the alphabet. This means that for our DNA alphabet we know that each state has four possible transitions to a next state. Note that in the figure we have labeled some edges (transitions) with multiple alphabet symbols to denote more than one transition to the same state.

We continue to follow transitions until a termination event occurs. If we enter state 5, known as the *final state* (the two concentric circles denote the final state in the DFA graph), we can stop and report success. The DFA graph has discovered an occurrence of the pattern. You might note that there are no transitions out of the final state, meaning that we must stop at that point. The location of the pattern can be computed from the location of the current character and the size of the pattern. On the other hand, if we run out of text characters and the current state is somewhere else in the DFA, known as a *nonfinal* state, we know that the pattern did not occur.

Figure 3 shows a step-by-step trace of the example DFA as it works through the text string ACGACACATA looking for the substring ACATA. The next state computed by the DFA always becomes the current state in the subsequent step. Since there is one and only one next state for every current state–current character combination, the processing through the DFA graph is easy to follow.

![A Trace of the DFA Pattern Matcher](pictures/advanced-topics/steptable.png "Figure 8.6.3. A Trace of the DFA Pattern Matcher")

Since every character from the text is used once as input to the DFA graph, the complexity of this approach is $O(n)$. However, we need to take into account the preprocessing step that builds the DFA. There are many well-known algorithms for producing a DFA graph from a pattern. Unfortunately, all of them are quite complex mostly due to the fact that each state (vertex) must have a transition (edge) accounting for each alphabet symbol. The question arises as to whether there might be a similar pattern matcher that employs a more streamlined set of edges.

### 8.6.4 Using Graphs: Knuth-Morris-Pratt

Recall the simple pattern matcher presented earlier. Every possible substring of the text was tested against the pattern. In many cases this proved to be a waste of time since the actual starting point for the match was farther down the text string. A possible solution to this inefficiency would be to slide the pattern more than one text character if a mismatch occurs. Figure 4 shows this strategy using the rule that we slide the pattern over to the point where the previous mismatch happened.

![Simple Pattern Matcher with Longer Shifts](pictures/advanced-topics/simplematch2.png "Figure 8.6.4. Simple Pattern Matcher with Longer Shifts")

In step 1, we find that the first two positions match. Since the mismatch occurs in the third character (the shaded character), we slide the entire pattern over and begin our next match at that point. In step 2, we fail immediately so there is no choice but to slide over to the next position. Now, the first three positions match. However, there is a problem. When the mismatch occurs, our algorithm says to slide over to that point. Unfortunately, this is too far and we miss the actual starting point for the pattern in the text string (position 5).

The reason this solution failed is that we did not take advantage of information about the content of the pattern and the text that had been seen in a previously attempted match. Note that in step 3, the last two characters of the text string that occur at the time of the mismatch (positions 5 and 6) actually match the first two characters of the pattern. We say that a two-character prefix of the pattern matches a two-character suffix of the text string processed up to that point. This is valuable information. Had we been tracking the amount of overlap between prefixes and suffixes, we could have simply slid the pattern two characters, which would have put us in the right place to start step 4.

This observation leads to a pattern matcher known as **Knuth-Morris-Pratt** (or **KMP**), named for the computer scientists who first presented it. The idea is to build a graph representation that will provide information as to the amount of “slide” that will be necessary when a mismatch occurs. The **KMP graph** will again consist of states and transitions (vertices and edges). However, unlike the DFA graph from the previous section, there will be only two transitions leaving each state.

Figure 5 shows the complete KMP graph for the example pattern. There are two special states for a KMP graph, the initial state and the final state. The initial state, marked “get,” is responsible for reading the next character from the input text. The subsequent transition, marked with an asterisk, is always taken. Note that the start transition enters this initial state, which means that we initially get the first character from the text and transition immediately to the next state (state 1). The final state (state 6), this time labeled with an “F,” again means success and represents a termination point for the graph.

![An Example KMP Graph](pictures/advanced-topics/kmp.png "Figure 8.6.5. An Example KMP Graph")

Each remaining vertex is responsible for checking a particular character of the pattern against the current text character. For example, the vertex labeled “C?” asks whether the current text character is C. If so, then the edge labeled “Y” is used. This means “yes,” there was a match. In addition, the next character is read. In general, whenever a state is successful in matching the character it is responsible for, the next character is read from the text.

The remaining transitions, those labeled “N,” denote that a mismatch occurred. In this case, as was explained above, we need to know how many positions to slide the pattern. In essence, we want to keep the current text character and simply move back to a previous point in the pattern. To compute this, we use a simple algorithm that basically checks the pattern against itself, looking for overlap between a prefix and a suffix (see Listing \[lst\_mismatchedlinks\]). If such an overlap is found, its length tells us how far back to place the mismatched link in the KMP graph. It is important to note that new text characters are not processed when a mismatched link is used.

```text
def mismatched_links(pattern):
    aug_pattern = "0" + pattern
    links = {1: 0}
    for k in range(2, len(aug_pattern)):
        s = links[k - 1]
        while s >= 1:
            if aug_pattern[s] == aug_pattern[k - 1]:
                break
            else:
                s = links[s]
        links[k] = s + 1
    return links
```

Here is the example pattern as it is being processed by the `mismatched_links` method:

```text
>>> mismatched_links("ACATA")
{1: 0, 2: 1, 3: 1, 4: 2, 5: 1}
>>>
```

The value returned by the method is a dictionary containing key-value pairs where the key is the current vertex (state) and the value is its destination vertex for the mismatched link. It can be seen that each state, from 1 to 5 corresponding to each character in the pattern, has a transition back to a previous state in the KMP graph.

As we noted earlier, the mismatched links can be computed by sliding the pattern past itself looking for the longest matching prefix and suffix. The method begins by augmenting the pattern so that the indices on the characters match the vertex labels in the KMP graph. Since the initial state is state 0, we have used the `'0'` symbol as a placeholder. Now the characters 1 to $m$ in the augmented pattern correspond directly with the states 1 to $m$ in the graph.

Line \[lst\_mismatchedlinks:line\_initdict\] creates the first dictionary entry, which is always a transition from vertex 1 back to the initial state where a new character is automatically read from the text string. The iteration that follows simply checks larger and larger pieces of the pattern, looking for prefix and suffix overlap. If such an overlap occurs, the length of the overlap can be used to set the next link.

Figure 6 shows the KMP graph as it is being used to locate the example pattern in the text string ACGACACATA. Again, notice that the current character changes only when a match link has been used. In the case of a mismatch, as in steps 4 and 5, the current character remains the same. It is not until step 6, when we have transitioned all the way back to state 0, that we get the next character and return to state 1.

Steps 10 and 11 show the importance of the proper mismatched link. In step 10 the current character, C, does not match the symbol that state 4 needs to match. The result is a mismatched link. However, since we have seen a partial match at that point, the mismatched link reverts back to state 2 where there is a correct match. This eventually leads to a successful pattern match.

![A Trace of the KMP Pattern Matcher](pictures/advanced-topics/steptable2.png "Figure 8.6.6. A Trace of the KMP Pattern Matcher")

As with the DFA graph from the previous section, KMP pattern matching is $O(n)$ since we process each character of the text string. However, the KMP graph is much easier to construct and requires much less storage as there are only two transitions from every vertex.

## 8.7 Summary

- Maps (dictionaries) are associative memory organization structures.
- Skip lists are linked lists that provide expected $O(\log(n))$ searches.
- An octree provides an efficient way to reduce the number of colors used to represent an image.
- Text-based pattern matching is a very common problem in many application areas.
- Simple pattern matching is inefficient.
- DFA graphs are easy to use but complex to build.
- KMP graphs are easy to use and easy to build.

## 8.8 Key Terms

**Table 8.8.1.**

|  |  |
| --- | --- |
| amortized analysis | map |
| deterministic finite automaton (DFA) | octree |
| DFA graph | pixel |
| dictionary | public key encryption |
| dithering | quantization |
| DNA string | RSA algorithm |
| KMP graph | skip list |
| Knuth-Morris-Pratt (KMP) | substring |
| level | tower |

## 8.9 Exercises

1. Where do skip lists get their name?
2. Compare the notion of a perfectly balanced binary search tree and a skip list. Can you draw pictures to describe these notions?
3. What would it mean if all towers in a skip list were one level high?
4. Given a set of 20 keys, is it possible that one of the towers could have a height of 20?
5. Run the octree quantization program on an image of your choice. Try some different settings for the maximum depth of the tree as well as the final number of colors.
6. Explain why the indices for an octree node are calculated starting with the most significant bit and going to the least significant bit.
7. Draw the nodes in an octree, down to level 5, after inserting the following two colors: (174, 145, 229) and (92, 145, 85).
8. Draw a DFA graph for the pattern ATC.
9. Compute the mismatched links for the pattern ATC.
10. Create a KMP graph for the pattern ATCCAT.
11. Implement the following methods for the `ArrayList` class and then analyze their performance.

    - `__delitem__`: Delete the item at the given index from the list.
    - `pop`: Implement the pop method with and without a positional parameter.
    - `index`: Search for a given value in the `ArrayList`. Return its position in the list if it is found and -1 if the item is not present.
    - `__iter__`: Make the `ArrayList` iterable.
12. Modify `encrypt` method of the Caesar cipher (Listing \[lst\_enc\]) to accept a parameter that specifies the encryption key.
13. The Python list supports both concatenation and repetition. Add support for the `+` and `*` operators to the `ArrayList`.
14. Implement the `delete` method for a skip list. You can assume that the key is present.
15. Implement methods for a skip list that will allow the map to perform the following operations:

    - `__contains__()` will return a boolean result as to whether a key is present in the map.
    - `keys()` will return a list of keys in the map.
    - `values()` will return a list of values in the map.
16. Implement the `__getitem__()` and the `__setitem__()` methods for a skip list.
17. Modify the `Octree` class to improve the performance of the `reduce` method by using a more efficient data structure for keeping track of the leaf nodes.
18. Add two methods to the `Octree` class, one to write a quantized image to a disk file and one to read a file of the same format you wrote.
19. Some versions of `Octree` quantization look at the total count for all the children of a node and use that information to decide which nodes to reduce. Modify the `Octree` implementation to use this method of node selection for reducing the tree.
20. Implement a version of the simple pattern-matcher that will locate all occurrences of the pattern in the text.
21. Modify the graph implementation from Chapter \[graphs\] so that it can be used to represent KMP graphs. Using the `mismatched_links` method, write a method that will take a pattern and create the complete KMP graph. With the graph complete, write a program that will run an arbitrary text against the KMP graph and return whether a match exists.
