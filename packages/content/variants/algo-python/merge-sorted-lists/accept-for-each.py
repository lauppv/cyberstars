def merge(left, right):
    result = []
    j = 0
    for value in left:
        while j < len(right) and right[j] < value:
            result.append(right[j])
            j += 1
        result.append(value)
    return result + right[j:]


input()
left = list(map(int, input().split()))
input()
right = list(map(int, input().split()))
print(" ".join(map(str, merge(left, right))))
