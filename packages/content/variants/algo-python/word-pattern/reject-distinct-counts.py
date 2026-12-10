pattern = input()
words = input().split()
print(len(pattern) == len(words) and len(set(pattern)) == len(set(words)))
