s = input()
ok = True
for a, b in ("()", "[]", "{}"):
    depth = 0
    for ch in s:
        if ch == a:
            depth += 1
        elif ch == b:
            depth -= 1
        if depth < 0:
            ok = False
    if depth != 0:
        ok = False
print(ok)
