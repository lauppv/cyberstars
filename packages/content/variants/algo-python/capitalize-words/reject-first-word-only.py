words = input().split()
out = []
for i, w in enumerate(words):
    if i == 0:
        out.append(w[0].upper() + w[1:].lower())
    else:
        out.append(w.lower())
print(" ".join(out))
