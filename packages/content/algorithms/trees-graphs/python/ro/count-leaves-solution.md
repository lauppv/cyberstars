```py
def numara_frunze(radacina):
    if radacina is None:
        return 0
    if radacina.stanga is None and radacina.dreapta is None:
        return 1
    return numara_frunze(radacina.stanga) + numara_frunze(radacina.dreapta)
```
