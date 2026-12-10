```py
{{code: ladder_length}}


begin, end = input().split()
n = int(input())
words = [input() for i in range(n)]
print(ladder_length(begin, end, words))
```
