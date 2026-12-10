Create a **VendingMachine** class. The machine sells products, and each product has a code, a price and a number of items in stock. It also keeps the money the customer has put in, called the credit. The credit starts at 0. The class should have:

- `insert(int amount)`: adds the amount to the credit
- `select(String code)`: tries to sell one item of the product
- `refund()`: gives back all the credit

Read the products and then the commands from stdin, and print the result of each `select` and `refund` command.

### Input

- Line 1: an integer P, the number of products (1 <= P <= 20)
- The next P lines: a product as `CODE PRICE STOCK`, separated by spaces. CODE is one uppercase letter and one digit (like `A1`), and no two products have the same code (1 <= PRICE <= 1000, 0 <= STOCK <= 100)
- The next line: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line

Commands:

- `insert X`: add X to the credit (1 <= X <= 1000). Print nothing.
- `select CODE`: check these rules in this order:
  1. If no product has this code, print `Unknown product`.
  2. If the product has no items left, print `Sold out`.
  3. If the credit is smaller than the price, print `Insert X more`, where X is the price minus the credit.
  4. Otherwise print `Dispensed CODE`. The price is taken from the credit, and the stock goes down by 1.
- `refund`: print `Refund X`, where X is the credit (it can be 0), and set the credit to 0.

### Output

- One line for each `select` and `refund` command

### Examples

```
Input:
2
A1 150 2
B2 90 0
5
insert 100
select A1
insert 100
select A1
refund

Output:
Insert 50 more
Dispensed A1
Refund 50
```

```
Input:
1
C3 50 1
5
select D4
insert 200
select C3
select C3
refund

Output:
Unknown product
Dispensed C3
Sold out
Refund 150
```

```
Input:
1
B2 90 0
2
select B2
refund

Output:
Sold out
Refund 0
```

A product with no items left is `Sold out`, even when the credit is too small to pay for it.

```
Input:
1
E5 30 5
4
insert 100
select E5
select E5
select E5

Output:
Dispensed E5
Dispensed E5
Dispensed E5
```

The credit stays in the machine after a sale, so it can pay for the next item: 100, then 70, then 40, and 10 is left.
