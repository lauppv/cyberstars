```c
#include <stdbool.h>

void fill_lakes(void) {
    static int queue[MAX_SIDE * MAX_SIDE][2];
    bool sea[MAX_SIDE][MAX_SIDE] = {{false}};
    int dr[] = {-1, 1, 0, 0};
    int dc[] = {0, 0, -1, 1};
    int head = 0;
    int tail = 0;
    // the sea starts from every water cell on the edge
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            bool on_edge = r == 0 || r == rows - 1 || c == 0 || c == cols - 1;
            if (on_edge && grid[r][c] == '.') {
                sea[r][c] = true;
                queue[tail][0] = r;
                queue[tail][1] = c;
                tail++;
            }
        }
    }
    while (head < tail) {
        int cr = queue[head][0];
        int cc = queue[head][1];
        head++;
        for (int k = 0; k < 4; k++) {
            int nr = cr + dr[k];
            int nc = cc + dc[k];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                    && grid[nr][nc] == '.' && !sea[nr][nc]) {
                sea[nr][nc] = true;
                queue[tail][0] = nr;
                queue[tail][1] = nc;
                tail++;
            }
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '.' && !sea[r][c]) {
                grid[r][c] = '#';
            }
        }
    }
}
```
