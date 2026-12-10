```py
cuvinte = input().split(" ")

# Construim din nou fiecare cuvant: prima litera mare,
# apoi restul literelor mici.
rezultat = []
i = 0
while i < len(cuvinte):
    cuvant = cuvinte[i]
    rezultat.append(cuvant[0].upper() + cuvant[1:].lower())
    i = i + 1

print(" ".join(rezultat))
```
