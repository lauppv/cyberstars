#include <stdbool.h>

int largest_island(void) {
    // a cell can wait in the stack several times
    static int stack[4 * MAX_SIDE * MAX_SIDE][2];
    bool seen[MAX_SIDE][MAX_SIDE] = {{false}};
    int dr[] = {-1, 1, 0, 0};
    int dc[] = {0, 0, -1, 1};
    int largest = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != '#' || seen[r][c]) {
                continue;
            }
            int size = 0;
            int top = 0;
            stack[top][0] = r;
            stack[top][1] = c;
            top++;
            while (top > 0) {
                top--;
                int cr = stack[top][0];
                int cc = stack[top][1];
                seen[cr][cc] = true;
                size++;
                for (int k = 0; k < 4; k++) {
                    int nr = cr + dr[k];
                    int nc = cc + dc[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                            && grid[nr][nc] == '#' && !seen[nr][nc]) {
                        stack[top][0] = nr;
                        stack[top][1] = nc;
                        top++;
                    }
                }
            }
            if (size > largest) {
                largest = size;
            }
        }
    }
    return largest;
}
