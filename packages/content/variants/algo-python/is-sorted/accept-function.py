def in_order(values):
    for i in range(1, len(values)):
        if values[i - 1] > values[i]:
            return False
    return True


input()
print(in_order(list(map(int, input().split()))))
