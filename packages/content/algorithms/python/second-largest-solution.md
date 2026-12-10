```py
n = int(input())
parts = input().split()

nums = []
i = 0
while i < n:
    nums.append(int(parts[i]))
    i = i + 1

# First pass: find the maximum.
largest = nums[0]
i = 1
while i < n:
    if nums[i] > largest:
        largest = nums[i]
    i = i + 1

# Second pass: the biggest number that is smaller than the maximum.
# None means we haven't found one yet.
second = None
i = 0
while i < n:
    if nums[i] < largest:
        if second is None or nums[i] > second:
            second = nums[i]
    i = i + 1

print(second)
```
