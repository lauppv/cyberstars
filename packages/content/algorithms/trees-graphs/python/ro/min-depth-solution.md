```py
def adancime_minima(radacina):
    if radacina is None:
        return 0
    if radacina.stanga is None:
        return 1 + adancime_minima(radacina.dreapta)
    if radacina.dreapta is None:
        return 1 + adancime_minima(radacina.stanga)
    return 1 + min(adancime_minima(radacina.stanga), adancime_minima(radacina.dreapta))
```
