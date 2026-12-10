```py
# cuvinte e lista, sortata dupa regula extraterestra.
def ordinea_literelor(cuvinte):
    apare = [False] * 26
    for cuvant in cuvinte:
        for litera in cuvant:
            apare[ord(litera) - ord("a")] = True
    # inainte[x][y] e True cand litera x vine inaintea literei y
    inainte = [[False] * 26 for x in range(26)]
    # asteapta[y] numara literele care mai trebuie sa vina inaintea lui y
    asteapta = [0] * 26
    for i in range(len(cuvinte) - 1):
        sus = cuvinte[i]
        jos = cuvinte[i + 1]
        k = 0
        while k < len(sus) and k < len(jos) and sus[k] == jos[k]:
            k += 1
        if k == len(sus) or k == len(jos):
            # un cuvant e inceputul celuilalt, deci cel mai scurt trebuie sa fie sus
            if len(sus) > len(jos):
                return ""
            continue
        x = ord(sus[k]) - ord("a")
        y = ord(jos[k]) - ord("a")
        if not inainte[x][y]:
            inainte[x][y] = True
            asteapta[y] += 1
    ordine = ""
    gata = [False] * 26
    while True:
        # prima litera libera in ordinea din engleza
        aleasa = -1
        for x in range(26):
            if apare[x] and not gata[x] and asteapta[x] == 0:
                aleasa = x
                break
        if aleasa == -1:
            break
        gata[aleasa] = True
        ordine += chr(ord("a") + aleasa)
        for y in range(26):
            if inainte[aleasa][y]:
                asteapta[y] -= 1
    if len(ordine) < sum(apare):
        return ""
    return ordine
```
