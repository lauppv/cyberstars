input()
nums = set(int(x) for x in input().split())
for x in nums:
    pass
nums.remove(max(nums))
print(max(nums))
