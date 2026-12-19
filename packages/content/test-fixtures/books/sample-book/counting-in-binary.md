# Counting in binary

A computer keeps every number as a row of switches. Each switch is on or off, so it holds one of two digits: 1 or 0. A row of these digits is a number in **binary**, or base 2.

## Ten fingers, two digits

We count in base 10 because we have ten fingers. When a digit passes 9, it goes back to 0 and the digit on its left goes up by one. Binary does the same, only sooner: after 1 comes 10.

| Base 10 | Base 2 | Switches on |
| ------: | -----: | :---------- |
|       0 |      0 | none        |
|       1 |      1 | the first   |
|       2 |     10 | the second  |
|       3 |     11 | the first<br>and the second |
|       4 |    100 | the third   |

> [!NOTE]
> A switch is called a **bit**, short for *binary digit*. Eight bits make a **byte**.

## What a row of bits is worth

Each place is worth twice the place on its right. With $n$ bits, the place on the far left is worth $2^{n-1}$, and the whole row can hold $2^n$ numbers, from $0$ to $2^n - 1$:

$$
b_{n-1} \cdot 2^{n-1} + \dots + b_1 \cdot 2 + b_0 = \sum_{i=0}^{n-1} b_i \cdot 2^i
$$

So one byte holds the numbers from 0 to 255[^byte].

> [!TIP] Try it
> Write your age in binary. Start from the biggest power of 2 that fits, then fill the places to its right.

Next, the computer has to add these numbers: see [Adding two numbers](adding-two-numbers.md#one-bit-at-a-time).

- [x] Count from 0 to 4 in binary
- [ ] Count to 15 with four bits

[^byte]: $2^8 = 256$ numbers, and the first one is 0.
