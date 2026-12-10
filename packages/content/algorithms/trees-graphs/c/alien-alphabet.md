An alien language writes its words with the English letters `a` to `z`, but its alphabet puts them in another order. You get a list of words sorted the alien way, like the words in a dictionary. Print the letters that appear in the words, from the first one in the alien alphabet to the last one, as one word.

### What a sorted list shows

A dictionary compares two words letter by letter from the start. At the first place where they differ, the word with the earlier letter comes first. If one word ends before any difference, it is the start of the other word, and the shorter word comes first.

So two words next to each other in the list tell you at most one thing. At the first place where they differ, the letter of the upper word comes before the letter of the lower word. When the shorter word is the start of the longer one, they tell you nothing about the letters, but the shorter word has to be the upper one.

You can see these rules as a directed graph: one vertex per letter, and an edge from `x` to `y` for each rule "`x` comes before `y`". The list may not say where every letter goes. When several letters could come next, take the one that comes first in the English alphabet, so only one answer is right. If no order of the letters fits the list, print `-1`. That happens when the rules go round in a circle, or when a word comes right before a shorter word that is its start, like `abc` right before `ab`.

The hidden part of the program already reads the list into the globals `n` and `words`, where `words[i]` is word `i`, then prints the letters `alien_order` writes into `order`, or `-1` when it returns 0. You write `alien_order`, which writes the letters in order into `order` and returns how many letters it wrote, or 0 when no order fits.

### Input

- Line 1: `n`, the number of words, between 1 and 500.
- The next `n` lines: the words, all different, each with 1 to 20 lowercase letters.

### Output

The letters that appear in the words, each one once, in the alien order, or `-1`.

### Examples

```
Input:
4
bca
bcd
ab
ad

Output:
bacd
```

`bca` and `bcd` first differ at `a` and `d`, so `a` comes before `d`. In the same way `bcd` and `ab` put `b` before `a`, and `ab` and `ad` put `b` before `d`. Nothing says where `c` goes. At the start `b` and `c` are free, and `b` is first in English. Then `a` and `c` are free, so `a`. Then `c` comes before `d`.

```
Input:
3
ca
ab
cb

Output:
-1
```

`ca` before `ab` puts `c` before `a`, and `ab` before `cb` puts `a` before `c`. That is a circle.

```
Input:
2
abc
ab

Output:
-1
```

`ab` is the start of `abc`, so in any alphabet it comes before `abc`.
