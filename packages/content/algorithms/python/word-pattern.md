Given a **pattern** of letters and a line of words, check if the words **follow the pattern**.

The words follow the pattern when both of these are true:

- There are as many words as letters, and each letter matches the word at the same position.
- Each letter always matches the **same word**, and two **different** letters never match the same word.

For example, the pattern `abba` matches `red blue blue red`: `a` is always `red` and `b` is always `blue`.

### Input

- Line 1: the pattern, a string of lowercase English letters (`a`-`z`), with 1 <= length <= 2·10^4.
- Line 2: 1 to 2·10^4 words separated by single spaces. Each word has 1 to 8 lowercase English letters.

### Output

Print `True` if the words follow the pattern, `False` otherwise.

### Examples

```
Input:
abba
red blue blue red

Output:
True
```

```
Input:
abba
red blue blue blue

Output:
False
```

The last `a` should be `red` again, but it is `blue`.

```
Input:
ab
red red

Output:
False
```

`a` and `b` are different letters, so they can't both match `red`.

```
Input:
aaa
red red

Output:
False
```

There are 3 letters but only 2 words.
