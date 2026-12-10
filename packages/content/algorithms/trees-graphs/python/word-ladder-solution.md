```py
from collections import deque


def one_letter_apart(a, b):
    diff = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            diff += 1
    return diff == 1


# words lists the words a step can land on.
def ladder_length(begin, end, words):
    # size[i] is the number of words in the shortest ladder to words[i], 0 if not reached yet
    size = [0] * len(words)
    queue = deque()
    for i in range(len(words)):
        if one_letter_apart(begin, words[i]):
            size[i] = 2
            queue.append(i)
    while queue:
        u = queue.popleft()
        if words[u] == end:
            return size[u]
        for i in range(len(words)):
            if size[i] == 0 and one_letter_apart(words[u], words[i]):
                size[i] = size[u] + 1
                queue.append(i)
    return -1
```
