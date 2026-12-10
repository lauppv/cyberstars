from collections import deque


def one_letter_apart(a, b):
    diff = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            diff += 1
    return diff == 1


# words lists the words a step can land on.
def ladder_length(begin, end, words):
    seen = [False] * len(words)
    queue = deque([(begin, 1)])
    while queue:
        word, size = queue.popleft()
        # steps straight onto end, even when end isn't in the list
        if one_letter_apart(word, end):
            return size + 1
        for i in range(len(words)):
            if not seen[i] and one_letter_apart(word, words[i]):
                seen[i] = True
                queue.append((words[i], size + 1))
    return -1
