```py
{{code: largest_island}}


rows, cols = map(int, input().split())
grid = [list(input()) for r in range(rows)]
print(largest_island(grid))
```
