```py
def afiseaza_zigzag(radacina):
    if radacina is None:
        return
    coada = deque([radacina])
    spre_dreapta = True
    while coada:
        valori = []
        for _ in range(len(coada)):
            nod = coada.popleft()
            valori.append(str(nod.valoare))
            if nod.stanga is not None:
                coada.append(nod.stanga)
            if nod.dreapta is not None:
                coada.append(nod.dreapta)
        if not spre_dreapta:
            valori.reverse()
        print(" ".join(valori))
        spre_dreapta = not spre_dreapta
```
