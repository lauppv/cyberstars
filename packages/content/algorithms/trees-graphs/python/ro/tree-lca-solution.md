```py
# Intoarce raspunsul daca ambele valori sunt sub nod, altfel pe cea gasita acolo
def cauta(nod, p, q):
    if nod is None or nod.valoare == p or nod.valoare == q:
        return nod
    stanga = cauta(nod.stanga, p, q)
    dreapta = cauta(nod.dreapta, p, q)
    if stanga is not None and dreapta is not None:
        return nod
    return stanga if stanga is not None else dreapta


def stramos_comun(radacina, p, q):
    return cauta(radacina, p, q).valoare
```
