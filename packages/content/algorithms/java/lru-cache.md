Create an **LRUCache** class. A cache keeps a small number of key and value pairs, so a program can find them again quickly. It has a fixed capacity C. When it is full and a new key comes in, it removes the **least recently used** key: the key that was used the longest time ago.

The class should have:

- `get(int key)`: returns the value of the key, or `-1` if the key is not in the cache
- `put(int key, int value)`: saves the value under the key

Both `get` (when it finds the key) and `put` make the key the most recently used one. When `put` gets a key that is already in the cache, it only changes the value. When `put` gets a new key and the cache is full, it first removes the least recently used key.

Read the capacity and the commands, and print the result of every `get`.

### Input

- Line 1: two integers C and N separated by a space, the capacity and the number of commands (1 <= C <= 1000, 1 <= N <= 2·10^4)
- The next N lines: one command per line, in one of these forms:
  - `put K V`: save value V under key K
  - `get K`: print the value saved under key K
- Keys and values are whole numbers (0 <= K <= 10^9, 0 <= V <= 10^9)

### Output

- For each `get`: the value saved under the key, or `-1` if the key is not in the cache

### Examples

```
Input:
2 7
put 1 10
put 2 20
get 1
put 3 30
get 2
get 3
get 1

Output:
10
-1
30
10
```

`get 1` makes key 1 the most recently used one. So when key 3 comes in, the cache removes key 2.

```
Input:
1 4
put 5 50
put 5 55
get 5
get 6

Output:
55
-1
```

```
Input:
2 6
put 1 1
put 2 2
put 1 100
put 3 3
get 2
get 1

Output:
-1
100
```

`put 1 100` changes the value of key 1 and also makes it the most recently used one. So key 2 is the one that leaves.

```
Input:
3 1
get 0

Output:
-1
```
