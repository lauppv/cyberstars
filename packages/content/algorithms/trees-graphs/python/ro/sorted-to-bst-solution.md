```py
# Construieste arborele din valori[jos..sus]
def construieste(valori, jos, sus):
    if jos > sus:
        return None
    mijloc = (jos + sus) // 2
    nod = Nod(valori[mijloc])
    nod.stanga = construieste(valori, jos, mijloc - 1)
    nod.dreapta = construieste(valori, mijloc + 1, sus)
    return nod


def din_sir_sortat(valori):
    return construieste(valori, 0, len(valori) - 1)
```
