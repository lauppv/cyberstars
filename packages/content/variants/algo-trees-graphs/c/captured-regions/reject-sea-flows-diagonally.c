#include <stdbool.h>

bool sea[MAX_SIDE][MAX_SIDE];

void flow(int r, int c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) {
        return;
    }
    if (grid[r][c] != '.' || sea[r][c]) {
        return;
    }
    sea[r][c] = true;
    for (int dr = -1; dr <= 1; dr++) {
        for (int dc = -1; dc <= 1; dc++) {
            flow(r + dr, c + dc);
        }
    }
}

void fill_lakes(void) {
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r == 0 || r == rows - 1 || c == 0 || c == cols - 1) {
                flow(r, c);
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
