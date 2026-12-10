def to_int(numeral):
    worth = dict(zip("IVXLCDM", [1, 5, 10, 50, 100, 500, 1000]))
    total, biggest = 0, 0
    for letter in reversed(numeral):
        v = worth[letter]
        if v < biggest:
            total -= v
        else:
            total += v
            biggest = v
    return total


print(to_int(input()))
