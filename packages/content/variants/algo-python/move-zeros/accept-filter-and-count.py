input()
nums = [int(x) for x in input().split()]
kept = [x for x in nums if x != 0]
print(*(kept + [0] * (len(nums) - len(kept))))
