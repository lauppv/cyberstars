```py
def insereaza(radacina, valoare):
    if radacina is None:
        return Nod(valoare)
    if valoare < radacina.valoare:
        radacina.stanga = insereaza(radacina.stanga, valoare)
    else:
        radacina.dreapta = insereaza(radacina.dreapta, valoare)
    return radacina
```
