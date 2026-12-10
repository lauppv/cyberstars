def fix(word):
    letters = []
    for k, ch in enumerate(word):
        code = ord(ch)
        if k == 0 and 97 <= code <= 122:
            code -= 32
        elif k > 0 and 65 <= code <= 90:
            code += 32
        letters.append(chr(code))
    return "".join(letters)


print(" ".join(fix(w) for w in input().split()))
