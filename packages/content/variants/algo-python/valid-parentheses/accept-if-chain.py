s = input()
stack = []
ok = True
for ch in s:
    if ch in "([{":
        stack.append(ch)
    elif not stack:
        ok = False
        break
    else:
        top = stack.pop()
        if (top, ch) not in (("(", ")"), ("[", "]"), ("{", "}")):
            ok = False
            break
print(ok and not stack)
