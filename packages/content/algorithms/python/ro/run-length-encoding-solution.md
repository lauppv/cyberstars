```py
s = input().strip()

# Parcurgem string-ul si numaram cat de lunga este secventa curenta.
# Cand litera se schimba, secventa s-a terminat: o salvam si incepem una noua.
bucati = []
curenta = s[0]
numar = 1

i = 1
while i < len(s):
    if s[i] == curenta:
        numar = numar + 1
    else:
        bucati.append(curenta + str(numar))
        curenta = s[i]
        numar = 1
    i = i + 1

# Ultima secventa nu are nicio litera dupa ea, asa ca o salvam aici.
bucati.append(curenta + str(numar))

print("".join(bucati))
```
