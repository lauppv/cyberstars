Given a line of words, print it again with **every word capitalized**: the first letter of each word in uppercase and all the other letters in lowercase.

### Input

A single line of 1 to 10^5 characters. It holds words made only of letters (`a`-`z`, `A`-`Z`), separated by exactly one space. There is no space at the start or at the end.

### Output

The same words in the same order, each with its first letter in uppercase and the rest in lowercase, separated by one space.

### Examples

```
Input:  hello world
Output: Hello World
```

```
Input:  pYTHON is FUN
Output: Python Is Fun
```

The letters after the first one become lowercase, even if they were uppercase.

```
Input:  a b c
Output: A B C
```

A word can have a single letter.

```
Input:  Already Fine
Output: Already Fine
```
