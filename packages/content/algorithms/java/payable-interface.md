Create an **interface** `Payable` with one method, `getPayment()`, that returns how much money must be paid. Three classes implement it:

- `SalariedEmployee`: gets a fixed salary S
- `HourlyEmployee`: works H hours for R per hour. Every hour over 40 is paid double (2 × R)
- `Invoice`: a bill for Q pieces of a product that costs P per piece, so the payment is Q × P

Read a list of payments, keep them all as `Payable` objects, and print each payment and then the total.

### Input

- Line 1: an integer N, the number of payments (1 <= N <= 100)
- The next N lines: one payment per line, in one of these forms:
  - `salaried NAME S` (1 <= S <= 10^6)
  - `hourly NAME H R` (0 <= H <= 100, 1 <= R <= 1000)
  - `invoice NAME Q P` (1 <= Q <= 1000, 1 <= P <= 10^4)
- NAME has 1 to 20 English letters

### Output

- N lines, in the input order: `NAME: AMOUNT`
- A last line: `Total: X`, the sum of all payments

### Examples

```
Input:
4
salaried Alice 3000
hourly Bob 45 20
invoice Laptop 2 900
hourly Chen 10 15

Output:
Alice: 3000
Bob: 1000
Laptop: 1800
Chen: 150
Total: 5950
```

Bob works 5 hours over 40, so he gets 40 × 20 = 800 plus 5 × 40 = 200.

```
Input:
2
invoice Paper 1000 10000
salaried Maria 1000000

Output:
Paper: 10000000
Maria: 1000000
Total: 11000000
```

```
Input:
1
hourly Zoe 0 50

Output:
Zoe: 0
Total: 0
```

```
Input:
2
hourly Omar 40 10
hourly Lena 41 10

Output:
Omar: 400
Lena: 420
Total: 820
```

Exactly 40 hours are all paid normally. Only the 41st hour is paid double.
