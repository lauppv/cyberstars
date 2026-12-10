```py
s = input()

# For each closing bracket, the opening bracket it needs.
pairs = {")": "(", "]": "[", "}": "{"}

# The stack keeps the opening brackets that are not closed yet.
# The last one on the stack is the one that must be closed first.
stack = []
is_valid = True

i = 0
while i < len(s):
    ch = s[i]
    if ch == "(" or ch == "[" or ch == "{":
        stack.append(ch)
    else:
        if len(stack) == 0 or stack[-1] != pairs[ch]:
            is_valid = False
            break
        stack.pop()
    i = i + 1

# Brackets still open at the end were never closed.
if len(stack) > 0:
    is_valid = False

print(is_valid)
```
