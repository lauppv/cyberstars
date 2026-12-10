```py
board = []
i = 0
while i < 9:
    board.append(input().strip())
    i = i + 1

# One list of 9 sets for the rows, one for the columns and one for the
# boxes. Each set holds the digits we have already seen there.
rows = []
cols = []
boxes = []
i = 0
while i < 9:
    rows.append(set())
    cols.append(set())
    boxes.append(set())
    i = i + 1

valid = True

r = 0
while r < 9:
    c = 0
    while c < 9:
        digit = board[r][c]
        if digit != ".":
            # Boxes are numbered 0 to 8, left to right, then top to bottom.
            box = (r // 3) * 3 + c // 3
            if digit in rows[r] or digit in cols[c] or digit in boxes[box]:
                valid = False
            rows[r].add(digit)
            cols[c].add(digit)
            boxes[box].add(digit)
        c = c + 1
    r = r + 1

print(valid)
```
