A **word ladder** goes from one word to another by changing one letter at a time. Each step changes exactly one letter, keeps the other letters in their places, and has to land on a word from a list. Read a start word `begin`, an end word `end` and the list, then print how many words the shortest ladder from `begin` to `end` has, counting `begin` and `end` too. Print `-1` if there is no ladder.

`begin` doesn't have to be in the list, but every other word of the ladder does, `end` included.

### The words as a graph

Think of every word as a vertex, with an edge between two words that differ in exactly one letter. A ladder is a path from `begin` to `end`, and its length counts the words on it, not the steps. This is the shortest ladder of the first example below:

```
cold --- cord --- card --- ward --- warm
```

The hidden part of the program already reads the input into the globals `begin`, `end`, `n` and `words`, where `words[i]` is word `i` of the list, then prints what `ladder_length` returns. You write `ladder_length`.

### Input

- Line 1: `begin` and `end`, two different words.
- Line 2: `n`, the number of words in the list, between 1 and 500.
- The next `n` lines: the words of the list, all different.

All the words, `begin` and `end` included, have the same length, between 1 and 10, and use only the lowercase letters `a` to `z`.

### Output

The number of words in the shortest ladder, or `-1`.

### Examples

```
Input:
cold warm
8
cord
lord
lard
card
ward
warm
word
worm

Output:
5
```

`cold`, `cord`, `card`, `ward`, `warm` is one shortest ladder. There are longer ones too, like `cold`, `cord`, `lord`, `lard`, `ward`, `warm`, but they don't count.

```
Input:
cold warm
4
cord
card
ward
word

Output:
-1
```

`ward` is one letter away from `warm`, but `warm` isn't in the list, so no step can land on it.

```
Input:
a c
3
a
b
c

Output:
2
```

One step changes `a` straight into `c`.
