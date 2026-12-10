from collections import deque


# words lists the words a step can land on.
def ladder_length(begin, end, words):
    unused = set(words)
    unused.discard(begin)
    queue = deque([(begin, 1)])
    while queue:
        word, size = queue.popleft()
        if word == end:
            return size
        for i in range(len(word)):
            for letter in "abcdefghijklmnopqrstuvwxyz":
                next_word = word[:i] + letter + word[i + 1:]
                if next_word in unused:
                    unused.remove(next_word)
                    queue.append((next_word, size + 1))
    return -1
