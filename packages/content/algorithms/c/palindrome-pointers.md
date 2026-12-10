Read a word and check if it is a **palindrome**: a word that reads the same from left to right and from right to left, like `level` or `racecar`.

Use **two pointers**. `left` starts at the first character and `right` at the last one. Compare the characters they point to. If they are equal, move `left` one step to the right and `right` one step to the left. Stop when the pointers meet. If two characters are different, the word is not a palindrome.

In C, a pointer to a character (`char *`) can walk through a string: `*left` is the character it points to, and `left++` moves it to the next one.

### Input

- Line 1: a word of 1 to 10^5 lowercase letters (no spaces).

### Output

- `true` if the word is a palindrome, `false` if it is not.

### Examples

```
Input:
level
Output:
true
```

```
Input:
hello
Output:
false
```

```
Input:
abba
Output:
true
```

A word with an even number of letters has no middle letter: the pointers pass each other between the two `b`s.

```
Input:
x
Output:
true
```

A single letter is a palindrome.

Use a `char *` pointer for each end, and `*` to read the character it points to.
