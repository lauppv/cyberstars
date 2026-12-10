```py
n = int(input())
prima = [int(x) for x in input().split()]
m = int(input())
a_doua = [int(x) for x in input().split()]

# i arata spre inceputul primei liste, j spre inceputul celei de-a doua.
# La fiecare pas luam numarul mai mic din fata si mutam acel indice mai departe.
interclasata = []
i = 0
j = 0
while i < n and j < m:
    if prima[i] <= a_doua[j]:
        interclasata.append(prima[i])
        i = i + 1
    else:
        interclasata.append(a_doua[j])
        j = j + 1

# O lista s-a terminat: ce a ramas din cealalta este deja sortat.
while i < n:
    interclasata.append(prima[i])
    i = i + 1

while j < m:
    interclasata.append(a_doua[j])
    j = j + 1

print(" ".join(str(x) for x in interclasata))
```
