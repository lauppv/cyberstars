input()
nums = input().split()
k = int(input())
for _ in range(k):
    nums.insert(0, nums.pop())
print(" ".join(nums))
