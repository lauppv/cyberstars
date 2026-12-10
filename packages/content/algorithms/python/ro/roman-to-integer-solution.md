```py
roman = input()

valori = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}

total = 0
i = 0
while i < len(roman):
    valoare = valori[roman[i]]

    # O litera mai mica chiar inaintea uneia mai mari se scade (IV = 4).
    if i + 1 < len(roman) and valoare < valori[roman[i + 1]]:
        total = total - valoare
    else:
        total = total + valoare
    i = i + 1

print(total)
```
