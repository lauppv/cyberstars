s = input().strip()
window = set()
best = 0
for ch in s:
    if ch in window:
        window = set()
    window.add(ch)
    best = max(best, len(window))
print(best)
