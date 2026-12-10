```py
{{code: din_parcurgeri}}


from collections import deque


class Nod:
    def __init__(self, valoare):
        self.valoare = valoare
        self.stanga = None
        self.dreapta = None


# Scrie un arbore inapoi pe o linie, nivel cu nivel, ca la intrare.
def arbore_in_linie(radacina):
    if radacina is None:
        return "null"
    bucati = [str(radacina.valoare)]
    # Cate bucati se termina cu o valoare: null-urile de dupa ea se lasa deoparte.
    pastrat = 1
    coada = deque([radacina])
    while coada:
        nod = coada.popleft()
        for copil in (nod.stanga, nod.dreapta):
            if copil is None:
                bucati.append("null")
            else:
                bucati.append(str(copil.valoare))
                pastrat = len(bucati)
                coada.append(copil)
    return " ".join(bucati[:pastrat])


n = int(input())
preordine = list(map(int, input().split()))
inordine = list(map(int, input().split()))
print(arbore_in_linie(din_parcurgeri(preordine, inordine)))
```
