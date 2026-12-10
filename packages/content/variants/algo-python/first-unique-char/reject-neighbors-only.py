s = input()
answer = -1
for i in range(len(s)):
    left = i > 0 and s[i - 1] == s[i]
    right = i + 1 < len(s) and s[i + 1] == s[i]
    if not left and not right:
        answer = i
        break
print(answer)
