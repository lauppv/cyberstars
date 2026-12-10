def encode(text):
    out = []
    start = 0
    for i in range(1, len(text) + 1):
        if i == len(text) or text[i] != text[start]:
            out.append(f"{text[start]}{i - start}")
            start = i
    return "".join(out)


print(encode(input().strip()))
