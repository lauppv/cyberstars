```py
# Adevarat cand arborele a e imaginea in oglinda a arborelui b
def in_oglinda(a, b):
    if a is None and b is None:
        return True
    if a is None or b is None:
        return False
    return a.valoare == b.valoare and in_oglinda(a.stanga, b.dreapta) and in_oglinda(a.dreapta, b.stanga)


def este_simetric(radacina):
    return radacina is None or in_oglinda(radacina.stanga, radacina.dreapta)
```
