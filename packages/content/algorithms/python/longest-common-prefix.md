Given a list of words, find their **longest common prefix**: the longest start that every word shares.

For example, `flower`, `flow` and `flight` all start with `fl`, but not all of them start with `flo`. So the answer is `fl`.

### Input

- Line 1: an integer `n`, the number of words (1 <= n <= 10^4).
- Line 2: `n` words separated by spaces. Each word has 1 to 100 lowercase letters `a`-`z`.

### Output

The longest common prefix. If the words have no common start at all, print `-`.

### Examples

```
Input:
3
flower flow flight

Output:
fl
```

```
Input:
3
dog racecar car

Output:
-
```

The words don't even share their first letter, so there is no common prefix.

```
Input:
3
ab abc abcd

Output:
ab
```

A whole word can be the prefix, when it is the start of every other word.

```
Input:
1
interview

Output:
interview
```

With only one word, the whole word is the answer.
