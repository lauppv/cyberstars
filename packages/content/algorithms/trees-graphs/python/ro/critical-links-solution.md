```py
# vecini[u] are vecinii nodului u.
def legaturi_critice(vecini):
    n = len(vecini)
    # gasit[u] e pasul la care cautarea ajunge prima data in u, -1 pana atunci
    gasit = [-1] * n
    # minim[u] e cel mai mic pas la care ajung u si nodurile de sub el printr-o muchie inapoi in sus
    minim = [0] * n
    legaturi = []
    pas = 0

    def viziteaza(u, parinte):
        nonlocal pas
        gasit[u] = pas
        minim[u] = pas
        pas += 1
        for v in vecini[u]:
            if v == parinte:
                continue
            if gasit[v] == -1:
                viziteaza(v, u)
                minim[u] = min(minim[u], minim[v])
                # nimic de sub v nu ajunge deasupra lui, deci u v e singura cale
                if minim[v] > gasit[u]:
                    legaturi.append((u, v))
            else:
                minim[u] = min(minim[u], gasit[v])

    viziteaza(0, -1)
    return legaturi
```
