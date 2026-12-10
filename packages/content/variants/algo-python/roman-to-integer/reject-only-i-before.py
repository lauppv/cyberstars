values = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
roman = input()
total = 0
for i, ch in enumerate(roman):
    if ch == "I" and i + 1 < len(roman) and roman[i + 1] in "VX":
        total -= 1
    else:
        total += values[ch]
print(total)
