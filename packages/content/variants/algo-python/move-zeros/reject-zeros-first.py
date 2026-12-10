input()
nums = [int(x) for x in input().split()]
zeros = [x for x in nums if x == 0]
others = [x for x in nums if x != 0]
print(*(zeros + others))
