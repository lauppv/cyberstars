```py
parts = input().split()

nums = []
for part in parts:
    nums.append(int(part))

# current = the best sum of a group that ends at the current number.
# best = the best sum seen so far, anywhere in the list.
current = nums[0]
best = nums[0]

i = 1
while i < len(nums):
    # Either continue the group that ends just before, or start a new one here.
    if current + nums[i] > nums[i]:
        current = current + nums[i]
    else:
        current = nums[i]

    if current > best:
        best = current
    i = i + 1

print(best)
```
