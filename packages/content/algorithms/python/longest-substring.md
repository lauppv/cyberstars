Given a string, find the length of the **longest substring without repeating characters**.

A substring is a group of characters that sit next to each other in the string. In `kaabxa`, `abx` is a substring, but `kabx` is not, because its characters are not next to each other.

### Input

- A single line: the string `s`, with 1 <= length of `s` <= 10^5. It holds only lowercase letters `a`-`z` and digits `0`-`9`.

### Output

A single integer: the length of the longest substring of `s` in which no character appears twice.

### Examples

```
Input:
xyzxyzyy

Output:
3
```

For example `xyz`, with length 3.

```
Input:
qqqq

Output:
1
```

Every substring longer than one character repeats `q`, so the longest substring is `q` and the answer is 1.

```
Input:
kaabxa

Output:
3
```

The longest ones are `abx` and `bxa`, with length 3. The string `kabx` is longer, but it is not a substring.

```
Input:
abba

Output:
2
```

When the second `a` comes, the first `a` is already out of the window `ba`, so the window must not move back.
