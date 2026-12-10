nums = [int(x) for x in input().split()]
total = 0
for x in nums:
    if x > 0:
        total += x
if total == 0:
    total = max(nums)
print(total)
