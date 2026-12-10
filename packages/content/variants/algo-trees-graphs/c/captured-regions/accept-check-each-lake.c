#include <stdbool.h>

void fill_lakes(void) {
    static int group[MAX_SIDE * MAX_SIDE][2];
    bool seen[MAX_SIDE][MAX_SIDE] = {{false}};
    int dr[] = {-1, 1, 0, 0};
    int dc[] = {0, 0, -1, 1};
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != '.' || seen[r][c]) {
                continue;
            }
            int size = 0;
            seen[r][c] = true;
            group[size][0] = r;
            group[size][1] = c;
            size++;
            for (int i = 0; i < size; i++) {
                for (int k = 0; k < 4; k++) {
                    int nr = group[i][0] + dr[k];
                    int nc = group[i][1] + dc[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                            && grid[nr][nc] == '.' && !seen[nr][nc]) {
                        seen[nr][nc] = true;
                        group[size][0] = nr;
                        group[size][1] = nc;
                        size++;
                    }
                }
            }
            bool touches_edge = false;
            for (int i = 0; i < size; i++) {
                int cr = group[i][0];
                int cc = group[i][1];
                if (cr == 0 || cr == rows - 1 || cc == 0 || cc == cols - 1) {
                    touches_edge = true;
                }
            }
            if (!touches_edge) {
                for (int i = 0; i < size; i++) {
                    grid[group[i][0]][group[i][1]] = '#';
                }
            }
        }
    }
}
