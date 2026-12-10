```py
s = input()

# Pentru fiecare paranteza inchisa, paranteza deschisa de care are nevoie.
perechi = {")": "(", "]": "[", "}": "{"}

# Stiva pastreaza parantezele deschise care nu sunt inca inchise.
# Ultima din stiva este cea care trebuie inchisa prima.
stiva = []
este_valid = True

i = 0
while i < len(s):
    c = s[i]
    if c == "(" or c == "[" or c == "{":
        stiva.append(c)
    else:
        if len(stiva) == 0 or stiva[-1] != perechi[c]:
            este_valid = False
            break
        stiva.pop()
    i = i + 1

# Parantezele inca deschise la final nu au fost inchise niciodata.
if len(stiva) > 0:
    este_valid = False

print(este_valid)
```
