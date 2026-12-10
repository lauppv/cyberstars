```py
def suma_maxima_pe_drum(radacina):
    maxim = radacina.valoare

    # Cea mai mare suma a unui drum care pleaca din nod in jos, 0 daca toate sunt negative
    def castig(nod):
        nonlocal maxim
        if nod is None:
            return 0
        stanga = castig(nod.stanga)
        dreapta = castig(nod.dreapta)
        maxim = max(maxim, nod.valoare + stanga + dreapta)
        return max(0, nod.valoare + max(stanga, dreapta))

    castig(radacina)
    return maxim
```
