```py
# Adancimea subarborelui, sau -1 cand un nod din el nu e echilibrat
def adancime_verificata(nod):
    if nod is None:
        return 0
    stanga = adancime_verificata(nod.stanga)
    dreapta = adancime_verificata(nod.dreapta)
    if stanga == -1 or dreapta == -1 or abs(stanga - dreapta) > 1:
        return -1
    return 1 + max(stanga, dreapta)


def este_echilibrat(radacina):
    return adancime_verificata(radacina) != -1
```
