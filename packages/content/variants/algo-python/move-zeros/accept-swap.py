def move_zeros(values):
    last = 0
    for i in range(len(values)):
        if values[i] != 0:
            values[last], values[i] = values[i], values[last]
            last += 1
    return values


input()
print(" ".join(str(v) for v in move_zeros([int(x) for x in input().split()])))
