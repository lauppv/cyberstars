```py
def din_parcurgeri(preordine, inordine):
    if not preordine:
        return None
    nod = Nod(preordine[0])
    # Valorile dinaintea radacinii in inordine formeaza subarborele stang
    k = inordine.index(preordine[0])
    nod.stanga = din_parcurgeri(preordine[1:k + 1], inordine[:k])
    nod.dreapta = din_parcurgeri(preordine[k + 1:], inordine[k + 1:])
    return nod
```
