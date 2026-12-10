n = int(input())
nums = input().split()
k = int(input()) % n
print(" ".join(nums[k:] + nums[:k]))
