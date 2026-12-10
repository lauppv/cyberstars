# words is the list, sorted the alien way.
def alien_order(words):
    present = [False] * 26
    for word in words:
        for letter in word:
            present[ord(letter) - ord("a")] = True
    before = [[False] * 26 for x in range(26)]
    waiting = [0] * 26
    for i in range(len(words) - 1):
        upper = words[i]
        lower = words[i + 1]
        if len(upper) > len(lower) and upper.startswith(lower):
            return ""
        # learns from every place the words differ, not only the first
        for k in range(min(len(upper), len(lower))):
            x = ord(upper[k]) - ord("a")
            y = ord(lower[k]) - ord("a")
            if x != y and not before[x][y]:
                before[x][y] = True
                waiting[y] += 1
    order = ""
    done = [False] * 26
    while True:
        pick = -1
        for x in range(26):
            if present[x] and not done[x] and waiting[x] == 0:
                pick = x
                break
        if pick == -1:
            break
        done[pick] = True
        order += chr(ord("a") + pick)
        for y in range(26):
            if before[pick][y]:
                waiting[y] -= 1
    if len(order) < sum(present):
        return ""
    return order
