```py
def vedere_din_dreapta(radacina):
    vedere = []
    coada = deque([radacina] if radacina is not None else [])
    while coada:
        # Ultimul nod din coada e cel mai din dreapta de pe nivelul lui
        vedere.append(coada[-1].valoare)
        for _ in range(len(coada)):
            nod = coada.popleft()
            if nod.stanga is not None:
                coada.append(nod.stanga)
            if nod.dreapta is not None:
                coada.append(nod.dreapta)
    return vedere
```
