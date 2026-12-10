```py
roman = input()

values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}

total = 0
i = 0
while i < len(roman):
    value = values[roman[i]]

    # A smaller letter just before a larger one is subtracted (IV = 4).
    if i + 1 < len(roman) and value < values[roman[i + 1]]:
        total = total - value
    else:
        total = total + value
    i = i + 1

print(total)
```
