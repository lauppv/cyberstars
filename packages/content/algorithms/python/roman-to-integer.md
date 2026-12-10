Convert a **Roman numeral** to a normal number.

Roman numerals use seven letters:

| Letter | Value |
| ------ | ----- |
| `I`    | 1     |
| `V`    | 5     |
| `X`    | 10    |
| `L`    | 50    |
| `C`    | 100   |
| `D`    | 500   |
| `M`    | 1000  |

Usually the letters go from the largest value to the smallest, and you add their values: `XVI` is 10 + 5 + 1 = 16. But when a smaller letter comes **just before** a larger one, you subtract it: `IV` is 5 - 1 = 4, and `XC` is 100 - 10 = 90. Only six such pairs exist: `IV` (4), `IX` (9), `XL` (40), `XC` (90), `CD` (400) and `CM` (900).

### Input

- A single line: a valid Roman numeral of 1 to 15 uppercase letters from `I V X L C D M`, with a value `x` such that 1 <= x <= 3999.

### Output

The value of the numeral as a normal integer.

### Examples

```
Input:
XLII

Output:
42
```

`XL` is 40 and `II` is 2.

```
Input:
MMXXVI

Output:
2026
```

```
Input:
IX

Output:
9
```

```
Input:
CDXLIV

Output:
444
```

`CD` is 400, `XL` is 40 and `IV` is 4.
