```py
n = int(input())
cuvinte = input().split()

# Pornim cu primul cuvant ca prefix.
# Fiecare cuvant urmator il poate doar scurta: il taiem pana cand cuvantul incepe cu el.
prefix = cuvinte[0]

i = 1
while i < n:
    cuvant = cuvinte[i]

    lungime = 0
    while lungime < len(prefix) and lungime < len(cuvant) and prefix[lungime] == cuvant[lungime]:
        lungime = lungime + 1

    prefix = prefix[:lungime]
    i = i + 1

if prefix == "":
    print("-")
else:
    print(prefix)
```
