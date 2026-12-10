A network has `n` servers joined by links. Each link joins two servers and works both ways, and through the links every server can reach every other server. A link is **critical** when removing it leaves some server unable to reach some other server. The network comes as a graph, one vertex per server and one edge per link. Print every critical link, or `-1` if no link is critical.

### How a graph is written

The first line has the number of vertices `n` and the number of edges `m`. Then come `m` lines, one per edge, each with the two vertices it joins. The vertices are numbered from `0` to `n - 1`, and an edge works both ways.

```
0 --- 2
 \   /
  \ /
   1 --- 3 --- 4
```

This graph is written:

```
5 5
0 1
1 2
2 0
1 3
3 4
```

It is the first example below.

The hidden part of the program already reads the graph into the global arrays `adj` and `count`, where `adj[u][0]` to `adj[u][count[u] - 1]` are the neighbours of `u`. It takes the links `critical_links` writes into `links`, writes each one with the smaller vertex first, sorts them and prints them, or prints `-1` when it returns 0. You write `critical_links`, which writes each critical link into `links` as `links[i][0]` and `links[i][1]`, in any order and with either vertex first, and returns how many links it wrote.

### Input

- Line 1: `n` and `m`. There are between 2 and 500 vertices, and between `n - 1` and 2000 edges.
- The next `m` lines: the edges. No edge joins a vertex to itself, no two edges join the same two vertices, and every vertex can reach every other vertex.

### Output

The critical links, one per line, each written `u v` with `u` smaller than `v`. They are sorted by `u`, then by `v`. If no link is critical, `-1`.

### Examples

```
Input:
5 5
0 1
1 2
2 0
1 3
3 4

Output:
1 3
3 4
```

Without `1 3`, vertices `3` and `4` are cut off from the rest. Without `3 4`, vertex `4` is alone. The links of the triangle `0`, `1`, `2` are not critical: if one goes, the other two still link the triangle.

```
Input:
6 7
0 1
1 2
2 0
3 4
4 5
5 3
3 2

Output:
2 3
```

Every vertex has at least two links, but `3 2` is the only link between the two triangles. It is printed as `2 3`, the smaller vertex first.

```
Input:
4 4
0 1
1 2
2 3
3 0

Output:
-1
```

The links make a ring, so without any one of them the others still link every vertex.
