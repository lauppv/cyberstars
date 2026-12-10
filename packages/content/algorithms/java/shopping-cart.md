Create a **Cart** class for an online shop. It should have:

- `addItem(String name, int price, int quantity)`: puts units of a product in the cart
- `removeItem(String name, int quantity)`: takes units of a product out of the cart
- `getTotal()`: returns the price of everything in the cart

Read commands and print what the `total` and `list` commands ask for.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line:
  - `add NAME PRICE QTY`: adds QTY units of NAME, each one costs PRICE euros. If NAME is already in the cart, only its quantity grows, and it keeps its first price
  - `remove NAME QTY`: removes QTY units of NAME. If the cart has fewer units, it removes all of them. A product with 0 units left is no longer in the cart. If NAME is not in the cart, print `Not in cart`
  - `total`: prints `Total: X`, the price of everything in the cart
  - `list`: prints every product in the cart, in the order it came into the cart, as `NAME x QTY = SUBTOTAL`, where SUBTOTAL is QTY × PRICE. If the cart is empty, it prints `Empty cart`
- NAME has 1 to 20 English letters. Upper and lower case letters are different, so `Tea` and `tea` are two products
- 1 <= PRICE <= 10^4 and 1 <= QTY <= 100
- There are at most 100 `list` commands, and the cart never holds more than 100 different products

### Output

- The lines that the `remove`, `total` and `list` commands print, in order

The total and a subtotal can be bigger than the largest `int`, so use a `long` for them.

### Examples

```
Input:
6
add Milk 2 3
add Bread 3 1
add Milk 5 2
list
remove Bread 1
total

Output:
Milk x 5 = 10
Bread x 1 = 3
Total: 10
```

The second `add Milk` adds 2 units at the first price, 2 euros, so Milk costs 5 × 2 = 10.

```
Input:
4
remove Apple 1
list
add Apple 4 2
total

Output:
Not in cart
Empty cart
Total: 8
```

```
Input:
4
add Tea 7 2
remove Tea 5
list
total

Output:
Empty cart
Total: 0
```

The cart has only 2 units of Tea, so `remove Tea 5` removes both.

```
Input:
5
add Tea 7 2
add Rice 3 1
remove Tea 2
add Tea 9 1
list

Output:
Rice x 1 = 3
Tea x 1 = 9
```

Tea left the cart, so when it comes back it has a new price and goes after Rice.
