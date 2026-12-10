Create a **final** class `Money` for an amount of money in one currency. Its fields are `final` too, so a `Money` object never changes after it is made. Instead, its methods return a new `Money`:

- `plus(Money other)`: a new `Money` with the two amounts added
- `minus(Money other)`: a new `Money` with the other amount taken away
- `times(int k)`: a new `Money` with the amount multiplied by k

Keep the amount as a whole number of cents (a `long`), not as a `double`, so that no cent is lost in rounding.

You can only add or take away money in the same currency. Start from one amount, read commands, and print the money when asked.

### Input

- Line 1: the starting money, as `AMOUNT CUR`
- Line 2: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line:
  - `plus AMOUNT CUR`: adds the amount
  - `minus AMOUNT CUR`: takes the amount away. The money can go below zero
  - `times K`: multiplies the money by K (0 <= K <= 10)
  - `show`: prints the money
- AMOUNT has exactly two digits after the point (0.00 <= AMOUNT <= 10^6)
- CUR is 3 uppercase English letters, like `EUR` or `USD`
- The money always stays between -10^12 and 10^12

### Output

- For each `show`: the money as `AMOUNT CUR`, with two digits after the point and a `-` in front when it is below zero, like `-0.50 EUR`
- For a `plus` or `minus` in a different currency: `Currency mismatch`. The money does not change

### Examples

```
Input:
10.00 EUR
5
plus 2.50 EUR
show
times 3
minus 40.00 EUR
show

Output:
12.50 EUR
-2.50 EUR
```

```
Input:
5.00 USD
4
plus 1.00 EUR
show
minus 5.00 USD
show

Output:
Currency mismatch
5.00 USD
0.00 USD
```

You cannot add euros to dollars, so the money stays at 5.00 USD.

```
Input:
0.00 GBP
2
minus 0.05 GBP
show

Output:
-0.05 GBP
```

```
Input:
999999.99 CHF
4
times 10
show
times 0
show

Output:
9999999.90 CHF
0.00 CHF
```
