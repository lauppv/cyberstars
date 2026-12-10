void fill_lakes(void) {
    for (int r = 1; r < rows - 1; r++) {
        for (int c = 1; c < cols - 1; c++) {
            if (grid[r][c] == '.') {
                grid[r][c] = '#';
            }
        }
    }
}
