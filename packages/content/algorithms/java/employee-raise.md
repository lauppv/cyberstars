Create an **Employee** class that stores a name and a salary (a whole number). It should have a `raise(int percent)` method that makes the salary bigger by that percent.

The new salary is `salary * (100 + percent) / 100`, rounded down to a whole number. For example, 999 with a raise of 10% is 1098.9, so the new salary is 1098.

Read a list of employees and one percent. Give every employee the raise, then print each employee with the new salary.

### Input

- Line 1: an integer N, the number of employees (1 <= N <= 100)
- The next N lines: a name and a salary separated by a space. The name has 1 to 20 English letters, and the salary is an integer (1 <= salary <= 10^6)
- The last line: an integer P, the raise in percent (0 <= P <= 100)

### Output

- N lines, in the same order as the input: the name and the new salary, separated by a space

### Examples

```
Input:
3
Emma 1000
Brian 2500
Chloe 999
10

Output:
Emma 1100
Brian 2750
Chloe 1098
```

```
Input:
1
Omar 50000
0

Output:
Omar 50000
```

A raise of 0% does not change the salary.

```
Input:
2
Lucas 1
Mia 1000000
100

Output:
Lucas 2
Mia 2000000
```

```
Input:
1
Noah 199
50

Output:
Noah 298
```

199 with a raise of 50% is 298.5, and rounding down gives 298, not 299.
