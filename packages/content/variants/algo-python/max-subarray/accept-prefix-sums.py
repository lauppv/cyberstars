values = list(map(int, input().split()))
prefix = 0
lowest_prefix = 0
answer = None
for v in values:
    prefix += v
    candidate = prefix - lowest_prefix
    if answer is None or candidate > answer:
        answer = candidate
    if prefix < lowest_prefix:
        lowest_prefix = prefix
print(answer)
