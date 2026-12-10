line = input()
out = ""
start = True
for ch in line:
    if ch == " ":
        out += ch
        start = True
    elif start:
        out += ch.upper()
        start = False
    else:
        out += ch.lower()
print(out)
