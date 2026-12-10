p = input()
w = input().split()
ok = len(p) == len(w) and len(set(p)) == len(set(w)) == len(set(zip(p, w)))
print(ok)
