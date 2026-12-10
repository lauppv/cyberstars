Create an **ExpressionEvaluator** class with a method `evaluate(String expression)` that works out the value of a math expression, such as `2 + 3 * 4`.

An expression has whole numbers, the operators `+`, `-`, `*`, `/` and parentheses. The rules are the usual ones:

- Parentheses are worked out first.
- `*` and `/` come before `+` and `-`.
- Operators of the same level go from left to right: `10 - 4 - 3` is `(10 - 4) - 3`, which is 3.
- `/` is whole-number division that drops the part after the point, as `/` does for `int` in Java: `7 / 2` is 3 and `(1 - 8) / 2` is -3.

If the expression divides by zero anywhere, print `Division by zero` instead of a value.

Do not use a ready-made script engine (`ScriptEngineManager`) to do the work.

### Input

- Line 1: an integer N, the number of expressions (1 <= N <= 100)
- The next N lines: one expression per line, 1 to 200 characters long
- Numbers are whole numbers from 0 to 10^4. There is no minus sign in front of a number: a negative value only comes out of a subtraction.
- Spaces can appear anywhere between the numbers, operators and parentheses, or not at all
- Every expression is written correctly, and every value worked out along the way stays between -10^9 and 10^9

### Output

- N lines: the value of each expression, or `Division by zero`

### Examples

```
Input:
3
2 + 3 * 4
(2 + 3) * 4
10 - 4 - 3

Output:
14
20
3
```

```
Input:
2
7 / 2
(1 - 8) / 2

Output:
3
-3
```

`(1 - 8) / 2` is -7 / 2, which is -3.5. Dropping the part after the point gives -3, not -4.

```
Input:
2
5 / (2 - 2)
42

Output:
Division by zero
42
```

```
Input:
2
100 / 10 / 5
2*(3+(4-1))*2

Output:
2
24
```
