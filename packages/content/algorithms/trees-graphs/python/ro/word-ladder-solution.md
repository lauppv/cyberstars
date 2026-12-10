```py
from collections import deque


def difera_o_litera(a, b):
    diferente = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            diferente += 1
    return diferente == 1


# cuvinte are cuvintele pe care poate ajunge un pas.
def lungime_scara(inceput, sfarsit, cuvinte):
    # lungime[i] e numarul de cuvinte din cea mai scurta scara pana la cuvinte[i], 0 daca nu e atins inca
    lungime = [0] * len(cuvinte)
    coada = deque()
    for i in range(len(cuvinte)):
        if difera_o_litera(inceput, cuvinte[i]):
            lungime[i] = 2
            coada.append(i)
    while coada:
        u = coada.popleft()
        if cuvinte[u] == sfarsit:
            return lungime[u]
        for i in range(len(cuvinte)):
            if lungime[i] == 0 and difera_o_litera(cuvinte[u], cuvinte[i]):
                lungime[i] = lungime[u] + 1
                coada.append(i)
    return -1
```
