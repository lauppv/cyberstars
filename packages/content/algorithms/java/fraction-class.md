Create a **Fraction** class that stores a fraction as a whole-number numerator and denominator, like `3/4`. It should have four methods. Each one takes another fraction and returns a **new** `Fraction` with the result:

- `add(Fraction other)`
- `subtract(Fraction other)`
- `multiply(Fraction other)`
- `divide(Fraction other)`

Every result must be in **lowest terms**: the numerator and the denominator have no common divisor bigger than 1, so `2/4` becomes `1/2`. The denominator is always positive, and the minus sign, if any, goes on the numerator: `-1/2`, never `1/-2`.

Read two fractions and print their sum, difference, product and quotient.

### Input

- Line 1: the first fraction, as `A/B`
- Line 2: the second fraction, as `C/D`
- Numerators and denominators are integers (-1000 <= A, C <= 1000, 1 <= B, D <= 1000). An input fraction may not be in lowest terms

### Output

Four lines: the first fraction plus, minus, times and divided by the second one. Print each result as `A/B`, or only as `A` when the denominator is 1 (so zero is `0`). When the second fraction is zero, you cannot divide by it, so the last line is `Undefined`.

### Examples

```
Input:
1/2
1/3

Output:
5/6
1/6
1/6
3/2
```

```
Input:
3/4
-3/4

Output:
0
3/2
-9/16
-1
```

```
Input:
2/4
0/1

Output:
1/2
1/2
0
Undefined
```

`2/4` is the same as `1/2`, and you cannot divide by zero.

```
Input:
5/1
2/1

Output:
7
3
10
5/2
```

Results with a denominator of 1 print as whole numbers.
