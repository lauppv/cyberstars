```py
n = int(input())
parts = input().split()
k = int(input())

nums = []
i = 0
while i < n:
    nums.append(int(parts[i]))
    i = i + 1

# Every n steps the list is back where it started,
# so only the remainder of k divided by n matters.
k = k % n

# After k steps, the last k numbers are at the front.
# The number at position i moves to position (i + k) % n.
result = [0] * n
i = 0
while i < n:
    result[(i + k) % n] = nums[i]
    i = i + 1

out = ""
i = 0
while i < n:
    out = out + str(result[i])
    if i < n - 1:
        out = out + " "
    i = i + 1

print(out)
```
