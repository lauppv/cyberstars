```py
n = int(input())

intervals = []
i = 0
while i < n:
    parts = input().split()
    intervals.append([int(parts[0]), int(parts[1])])
    i = i + 1

# Sorting by start puts every interval right after the ones it can
# overlap with. Sorting is not the point here, so we use sort().
intervals.sort()

merged = [intervals[0]]

i = 1
while i < len(intervals):
    start = intervals[i][0]
    end = intervals[i][1]
    last = merged[len(merged) - 1]

    if start <= last[1]:
        # It overlaps the last merged interval (or touches it).
        # Keep the larger end: the new interval may sit fully inside.
        if end > last[1]:
            last[1] = end
    else:
        merged.append([start, end])

    i = i + 1

for interval in merged:
    print(interval[0], interval[1])
```
