```py
n = int(input())

rand = [1]

# Construim fiecare rand urmator din cel de deasupra, de n - 1 ori.
pas = 1
while pas < n:
    rand_nou = [1]
    i = 1
    while i < len(rand):
        rand_nou.append(rand[i - 1] + rand[i])
        i = i + 1
    rand_nou.append(1)
    rand = rand_nou
    pas = pas + 1

text = ""
i = 0
while i < len(rand):
    text = text + str(rand[i])
    if i < len(rand) - 1:
        text = text + " "
    i = i + 1

print(text)
```
