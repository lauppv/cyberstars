n = int(input())
nums = input().split()
k = int(input()) % n
print(" ".join(nums[n - k:] + nums[: n - k]))
