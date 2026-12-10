values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
roman = input()
total = 0
prev = 0
for ch in roman:
    v = values[ch]
    if prev < v:
        total += v - prev
    else:
        total += v
    prev = v
print(total)
