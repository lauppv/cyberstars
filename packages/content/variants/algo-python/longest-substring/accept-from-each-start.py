def longest(text):
    best = 0
    for begin in range(len(text)):
        used = set()
        for ch in text[begin:begin + 37]:
            if ch in used:
                break
            used.add(ch)
        best = max(best, len(used))
    return best


print(longest(input().strip()))
