def one_letter_apart(a, b):
    diff = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            diff += 1
    return diff == 1


# words lists the words a step can land on.
def ladder_length(begin, end, words):
    seen = [False] * len(words)

    def climb(word, size):
        if word == end:
            return size
        for i in range(len(words)):
            if not seen[i] and one_letter_apart(word, words[i]):
                seen[i] = True
                found = climb(words[i], size + 1)
                if found > 0:
                    return found
        return -1

    return climb(begin, 1)
