s = input()
depth = 0
ok = True
for ch in s:
    if ch in "([{":
        depth += 1
    else:
        depth -= 1
    if depth < 0:
        ok = False
print(ok and depth == 0)
