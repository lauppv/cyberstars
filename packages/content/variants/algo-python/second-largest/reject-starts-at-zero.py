input()
nums = [int(x) for x in input().split()]
first = 0
for x in nums:
    if x > first:
        first = x
second = 0
for x in nums:
    if x < first and x > second:
        second = x
print(second)
