Read an integer **N**, then read **N** integers. Sort them using the **quick sort** algorithm and print the sorted result.

Quick sort is a divide-and-conquer algorithm. Pick one element, the **pivot**. Move the elements smaller than the pivot to its left and the others to its right: this step is the **partition**, and after it the pivot is in its final place. Then sort the left part and the right part the same way, recursively. A part with 0 or 1 elements is already sorted.

A simple partition takes the last element as the pivot. An index `i` marks the end of the "smaller than the pivot" zone at the front. Walk `j` over the other elements, and when `a[j]` is smaller than the pivot, swap it into the zone. At the end, swap the pivot right after the zone.

On average quick sort runs in O(N log N) time. A bad pivot every time, like the last element of an array that is already sorted, makes it O(N^2).

### Input

- First line: an integer `N` (1 <= N <= 5000)
- The next `N` lines: one integer per line (-10^9 <= x <= 10^9)

### Output

The `N` integers sorted in ascending order, space-separated, on one line.

### Examples

```
Input:
5
38
27
43
3
9
Output: 3 9 27 38 43
```

```
Input:
6
4
-1
4
0
-1
2
Output: -1 -1 0 2 4 4
```

Negative numbers and duplicates sort the same way as any other integers.

```
Input:
1
42
Output: 42
```

The base case: a single element is already sorted.

Do not use `qsort`: write the partition and the recursion yourself.
