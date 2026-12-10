```py
s = input()

# Prima trecere: numaram de cate ori apare fiecare litera.
aparitii = {}
for litera in s:
    if litera in aparitii:
        aparitii[litera] = aparitii[litera] + 1
    else:
        aparitii[litera] = 1

# A doua trecere: prima litera care apare o data este raspunsul.
raspuns = -1
i = 0
while i < len(s):
    if aparitii[s[i]] == 1:
        raspuns = i
        break
    i = i + 1

print(raspuns)
```
