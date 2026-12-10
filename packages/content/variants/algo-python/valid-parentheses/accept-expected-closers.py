def balanced(text):
    closers = {"(": ")", "[": "]", "{": "}"}
    waiting = []
    for ch in text:
        if ch in closers:
            waiting.append(closers[ch])
        elif not waiting or waiting.pop() != ch:
            return False
    return len(waiting) == 0


print(balanced(input()))
