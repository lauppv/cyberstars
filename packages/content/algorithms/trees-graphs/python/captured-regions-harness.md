```py
{{code: fill_lakes}}


rows, cols = map(int, input().split())
grid = [list(input()) for r in range(rows)]
fill_lakes(grid)
for row in grid:
    print("".join(row))
```
