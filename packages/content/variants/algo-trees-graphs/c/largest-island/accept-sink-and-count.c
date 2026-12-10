int sink(int r, int c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '#') {
        return 0;
    }
    grid[r][c] = '.';
    int size = 1;
    size += sink(r - 1, c);
    size += sink(r + 1, c);
    size += sink(r, c - 1);
    size += sink(r, c + 1);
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
