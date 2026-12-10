```py
{{code: alien_order}}


n = int(input())
words = [input() for i in range(n)]
order = alien_order(words)
print(order if order else -1)
```
