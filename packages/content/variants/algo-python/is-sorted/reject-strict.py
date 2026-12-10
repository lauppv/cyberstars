input()
nums = [int(x) for x in input().split()]
ok = True
for i in range(1, len(nums)):
    if nums[i] <= nums[i - 1]:
        ok = False
print(ok)
