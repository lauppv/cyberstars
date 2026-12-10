A building has `n` rooms, numbered from `0` to `n - 1`. Every room except room `0` is locked, and some rooms hold keys to other rooms. You start in room `0`. In each room you go into, you pick up all the keys in it, and a key opens its room for you. Print `true` if you can open every room, `false` if you can't.

### How the keys are written

The first line has the number of rooms `n` and the number of keys `m`. Then come `m` lines, one key `u v` each: room `u` holds the key to room `v`. This is a directed graph: each key is an edge from `u` to `v`, and it works only that way.

```
0 --> 1 --> 2 --> 3
```

These are the keys of the first example below: room `0` holds the key to room `1`, room `1` the key to room `2`, and room `2` the key to room `3`.

The hidden part of the program already reads the keys into the global arrays `adj` and `count`, where `adj[u][0]` to `adj[u][count[u] - 1]` are the rooms whose keys are in room `u`, then prints `true` or `false` by what `can_open_all` returns. You write `can_open_all`.

### Input

- Line 1: `n` and `m`. There are between 1 and 500 rooms and at most 2000 keys.
- The next `m` lines: the keys. No key is in the room it opens, and no key is written twice.

### Output

`true` if you can open every room, `false` otherwise.

### Examples

```
Input:
4 3
0 1
1 2
2 3

Output:
true
```

You take the key to room `1` from room `0`, then the key to room `2` from room `1`, then the key to room `3` from room `2`.

```
Input:
4 3
0 1
2 3
3 2

Output:
false
```

Rooms `2` and `3` each hold the key to the other, so both keys stay locked away.

```
Input:
3 2
0 1
2 1

Output:
false
```

No room holds the key to room `2`. Room `2` holds a key, but you can't go in to take it.
