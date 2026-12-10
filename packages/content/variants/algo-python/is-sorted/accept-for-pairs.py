input()
nums = [int(x) for x in input().split()]
ok = True
for a, b in zip(nums, nums[1:]):
    if b < a:
        ok = False
print(ok)
