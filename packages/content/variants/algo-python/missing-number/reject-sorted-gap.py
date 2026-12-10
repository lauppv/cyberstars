input()
nums = sorted(int(x) for x in input().split())
for i in range(1, len(nums)):
    if nums[i] != nums[i - 1] + 1:
        print(nums[i - 1] + 1)
        break
