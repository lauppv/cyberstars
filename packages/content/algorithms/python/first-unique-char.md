Given a word, find the **first letter that appears only once** in it and print its position.

Positions start at 0. If every letter appears more than once, print `-1`.

### Input

- A single line: a word `s` of lowercase English letters (`a`-`z`), with 1 <= length of `s` <= 10^5.

### Output

The 0-based index of the first letter that appears exactly once in `s`, or `-1` if there is no such letter.

### Examples

```
Input:
swiss

Output:
1
```

The letter `s` appears three times. The next letter, `w`, appears only once, so the answer is its index, `1`.

```
Input:
aabbcc

Output:
-1
```

Every letter appears twice, so there is no answer.

```
Input:
banana

Output:
0
```

```
Input:
abcabd

Output:
2
```

`a` and `b` both appear again later. `c` is the first letter that appears only once.
