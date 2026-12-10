int extra_cable(void) {
    int degree[MAX_N] = {0};
    for (int i = 0; i < m; i++) {
        degree[cables[i][0]]++;
        degree[cables[i][1]]++;
    }
    // a cable whose towers both have another cable looks like a circle cable
    for (int i = m - 1; i >= 0; i--) {
        if (degree[cables[i][0]] >= 2 && degree[cables[i][1]] >= 2) {
            return i;
        }
    }
    return -1;
}
