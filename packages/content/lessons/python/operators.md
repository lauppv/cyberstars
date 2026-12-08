We already saw that we can do addition with +. But Python knows much more than that. Let’s take a closer look at what we can do with numbers

```py
a = 17
b = 5

print(a + b)   # addition
print(a - b)   # subtraction
print(a * b)   # multiplication
print(a / b)   # division
```

Output

```text
22
12
85
3.4
```

Nothing too crazy so far. `+ - *` behave exactly like in math. The only "interesting" one is **/**, since **17 / 5** gives back **3.4** (a number with decimals), not 3

But what if we only want the whole part of the division? 17 / 5 = 3 with a remainder of 2. We have a special operator for that

```py
a = 17
b = 5
print(a // b)   # integer division
```

This will print **3**. We threw away the remainder. **//** is called **integer division**

And what if we only want the remainder? Same idea, different operator

```py
a = 17
b = 5
print(a % b)   # remainder (modulo)
```

This will print **2**. The **%** operator gives us the remainder of the division. It’s called the **modulo** operator. Don’t worry about the name, just remember what it does :)

% is extremely useful. For example, how do we know if a number is even? An even number is one that divides by 2 with no remainder, so its remainder is 0

```py
print(10 % 2)
print(7 % 2)
```

This prints **0** and then **1**. 10 is even, 7 is odd. In the next lesson, If/Else, you will use this to let the program decide on its own

There is one more operator, used for powers

```py
print(2 ** 3)   # 2 to the power of 3
```

This will print **8**, because `2 * 2 * 2 = 8`. The `**` operator means **power**. So `5 ** 2` is **25**, `3 ** 4` is **81**, and so on

---

A very important detail is the **order of operations**. Python respects math rules: multiplication and division happen before addition and subtraction

```py
print(2 + 3 * 4)    # 14, not 20
print((2 + 3) * 4)  # 20
```

Just like in math, parentheses **()** force what to do first. When in doubt, add parentheses. They make the code easier to read anyway

---

## Mission: The Calculation Panel

The station receives two whole numbers, stored in `a` and `b`, and must display the result of each operation. Print, one per line, in this order:

- the sum (`a + b`)
- the difference (`a - b`)
- the product (`a * b`)
- the division (`a / b`)
- the integer division (`a // b`)
- the remainder (`a % b`)
- `a` to the power of `b` (`a ** b`)

**Input** (already set at the top of your code, change the values to test):

- `a`, `b`: two whole numbers (you may assume `b` is not 0)

**Example**

With the starter values, `a = 17` and `b = 5`, your program should print

```text
22
12
85
3.4
3
2
1419857
```
