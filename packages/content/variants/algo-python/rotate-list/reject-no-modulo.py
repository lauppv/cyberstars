input()
nums = input().split()
k = int(input())
print(" ".join(nums[-k:] + nums[:-k]))
