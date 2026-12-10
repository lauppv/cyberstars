Write your own version of `strcmp`: a function `int my_strcmp(const char *a, const char *b)` that compares two words the way a dictionary orders them. It returns a negative number if `a` comes first, `0` if the words are equal, and a positive number if `b` comes first.

Walk through both words at the same time, one character at a time. At the first position where the characters are different, the word with the smaller character comes first (`'c' < 'd'`, so `cat` comes before `dog`). If one word ends (`'\0'`) and all its characters matched, the shorter word comes first: `car` comes before `cart`.

`main` reads the two words, calls `my_strcmp` and prints the sign of the result.

### Input

- Line 1: the first word, 1 to 100 lowercase letters.
- Line 2: the second word, 1 to 100 lowercase letters.

### Output

- `-1` if the first word comes first, `0` if the words are equal, `1` if the second word comes first.

### Examples

```
Input:
apple
banana
Output:
-1
```

```
Input:
cart
car
Output:
1
```

`car` ends first and all its letters match, so `car` comes first and `cart` second.

```
Input:
code
code
Output:
0
```

Do not use `strcmp`, `strncmp` or `memcmp`: the point is to write the comparison yourself.
