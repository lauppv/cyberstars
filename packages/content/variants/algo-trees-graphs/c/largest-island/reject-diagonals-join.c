int sink(int r, int c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '#') {
        return 0;
    }
    grid[r][c] = '.';
    int size = 1;
    for (int dr = -1; dr <= 1; dr++) {
        for (int dc = -1; dc <= 1; dc++) {
            size += sink(r + dr, c + dc);
        }
    }
    return size;
}

int largest_island(void) {
    int largest = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '#') {
                int size = sink(r, c);
                if (size > largest) {
                    largest = size;
                }
            }
        }
    }
    return largest;
}
