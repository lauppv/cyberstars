def pascal(count):
    line = [1]
    for _ in range(count - 1):
        line = [a + b for a, b in zip([0] + line, line + [0])]
    return line


print(" ".join(str(x) for x in pascal(int(input()))))
