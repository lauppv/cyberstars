```py
# cabluri[i] e cablul de pe linia i, o pereche [u, v].
def cablul_in_plus(cabluri):
    # grup[v] duce spre turnul care tine locul grupului lui v
    grup = list(range(len(cabluri)))

    def gaseste(v):
        while grup[v] != v:
            v = grup[v]
        return v

    for i in range(len(cabluri)):
        a = gaseste(cabluri[i][0])
        b = gaseste(cabluri[i][1])
        # capetele sunt deja legate, deci cablul acesta inchide cercul
        if a == b:
            return i
        grup[a] = b
    return -1
```
