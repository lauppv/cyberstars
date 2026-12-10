Write **one** generic method that does a binary search on any sorted array whose values can be compared:

`static <T extends Comparable<T>> int binarySearch(T[] items, T target)`

It returns the position (0-based index) of `target` in `items`, or `-1` if `target` is not there. Use the same method for numbers (`Integer[]`) and for words (`String[]`). Compare two values with `compareTo`, and look at the middle of the part that is left each time, so every step throws away half of it.

Do not use a library search (`Arrays.binarySearch`, `Collections.binarySearch`, `indexOf`) or a map.

### Input

- Line 1: the type of the values, `int` or `word`
- Line 2: an integer N, the number of values (1 <= N <= 2·10^4)
- Line 3: N values separated by spaces, in strictly increasing order (no value appears twice)
  - for `int`: whole numbers between -10^9 and 10^9
  - for `word`: words of 1 to 20 lowercase English letters (`a` to `z`), in the order `compareTo` gives for strings
- Line 4: an integer Q, the number of searches (1 <= Q <= 2·10^4)
- Line 5: Q values separated by spaces, of the same type, the values to search for

### Output

- Q lines: for each search, the index of the value in the array, or `-1` if it is not there

### Examples

```
Input:
int
5
-5 0 3 8 12
4
8 1 -5 12

Output:
3
-1
0
4
```

```
Input:
word
4
apple banana cherry grape
3
cherry kiwi apple

Output:
2
-1
0
```

```
Input:
int
1
7
2
7 6

Output:
0
-1
```

An array with one value still needs one comparison.

```
Input:
word
3
ant bee cat
2
dog aardvark

Output:
-1
-1
```

`dog` comes after every word in the array and `aardvark` comes before all of them, so neither is found.
