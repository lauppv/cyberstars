PAIRS = {"CM": 900, "CD": 400, "XC": 90, "XL": 40, "IX": 9, "IV": 4}
SINGLE = {"M": 1000, "D": 500, "C": 100, "L": 50, "X": 10, "V": 5, "I": 1}

text = input()
result = 0
pos = 0
while pos < len(text):
    two = text[pos:pos + 2]
    if two in PAIRS:
        result += PAIRS[two]
        pos += 2
    else:
        result += SINGLE[text[pos]]
        pos += 1
print(result)
