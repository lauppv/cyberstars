```c
#include <stdbool.h>

int largest_island(void) {
    static int queue[MAX_SIDE * MAX_SIDE][2];
    bool seen[MAX_SIDE][MAX_SIDE] = {{false}};
    int dr[] = {-1, 1, 0, 0};
    int dc[] = {0, 0, -1, 1};
    int largest = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != '#' || seen[r][c]) {
                continue;
            }
            int head = 0;
            int tail = 0;
            seen[r][c] = true;
            queue[tail][0] = r;
            queue[tail][1] = c;
            tail++;
            while (head < tail) {
                int cr = queue[head][0];
                int cc = queue[head][1];
                head++;
                for (int k = 0; k < 4; k++) {
                    int nr = cr + dr[k];
                    int nc = cc + dc[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                            && grid[nr][nc] == '#' && !seen[nr][nc]) {
                        seen[nr][nc] = true;
                        queue[tail][0] = nr;
                        queue[tail][1] = nc;
                        tail++;
                    }
                }
            }
            // every cell of the island went through the queue once
            if (tail > largest) {
                largest = tail;
            }
        }
    }
    return largest;
}
```
