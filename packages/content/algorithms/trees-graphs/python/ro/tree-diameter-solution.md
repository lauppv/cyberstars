```py
def diametru(radacina):
    maxim = 0

    # Cate noduri are cel mai lung drum in jos din nod
    def cel_mai_lung_in_jos(nod):
        nonlocal maxim
        if nod is None:
            return 0
        stanga = cel_mai_lung_in_jos(nod.stanga)
        dreapta = cel_mai_lung_in_jos(nod.dreapta)
        maxim = max(maxim, stanga + dreapta)
        return 1 + max(stanga, dreapta)

    cel_mai_lung_in_jos(radacina)
    return maxim
```
