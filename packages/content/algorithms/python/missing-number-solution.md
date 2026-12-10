```py
n = int(input())
parts = input().split()

# The numbers from 1 to n add up to n * (n + 1) / 2.
# Whatever the list is missing from that total is the missing number.
expected = n * (n + 1) // 2

total = 0
i = 0
while i < len(parts):
    total = total + int(parts[i])
    i = i + 1

print(expected - total)
```
