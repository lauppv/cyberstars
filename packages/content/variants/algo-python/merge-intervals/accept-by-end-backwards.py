def merge(spans):
    spans.sort(key=lambda s: s[0], reverse=True)
    out = []
    current = spans.pop()
    while spans:
        nxt = spans.pop()
        if nxt[0] <= current[1]:
            current = [current[0], max(current[1], nxt[1])]
        else:
            out.append(current)
            current = nxt
    out.append(current)
    return out


count = int(input())
spans = [[int(x) for x in input().split()] for _ in range(count)]
for a, b in merge(spans):
    print(f"{a} {b}")
