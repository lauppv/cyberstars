```py
n = int(input())
parts = input().split()

nums = []
i = 0
while i < n:
    nums.append(int(parts[i]))
    i = i + 1

# Compare each number with the one before it.
# One number smaller than its neighbor on the left is enough to break the order.
is_sorted = True
i = 1
while i < n:
    if nums[i] < nums[i - 1]:
        is_sorted = False
        break
    i = i + 1

print(is_sorted)
```
