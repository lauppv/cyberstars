```py
{{code: from_traversals}}


from collections import deque


class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


# Writes a tree back as one line, level by level, like the input.
def tree_to_line(root):
    if root is None:
        return "null"
    tokens = [str(root.value)]
    # How many tokens end with a value: the nulls after it are left out.
    kept = 1
    queue = deque([root])
    while queue:
        node = queue.popleft()
        for child in (node.left, node.right):
            if child is None:
                tokens.append("null")
            else:
                tokens.append(str(child.value))
                kept = len(tokens)
                queue.append(child)
    return " ".join(tokens[:kept])


n = int(input())
preorder = list(map(int, input().split()))
inorder = list(map(int, input().split()))
print(tree_to_line(from_traversals(preorder, inorder)))
```
