```py
n = int(input())
parts = input().split()

nums = []
i = 0
while i < n:
    nums.append(int(parts[i]))
    i = i + 1

# We copy every non-zero number to the front, in the order we meet it.
# "write" is the next free place at the front.
write = 0
i = 0
while i < n:
    if nums[i] != 0:
        nums[write] = nums[i]
        write = write + 1
    i = i + 1

# Every place after the non-zero numbers gets a zero.
while write < n:
    nums[write] = 0
    write = write + 1

out = ""
i = 0
while i < n:
    out = out + str(nums[i])
    if i < n - 1:
        out = out + " "
    i = i + 1

print(out)
```
