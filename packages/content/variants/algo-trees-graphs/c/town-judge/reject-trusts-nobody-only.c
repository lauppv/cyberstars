int find_judge(void) {
    for (int v = 0; v < n; v++) {
        if (count[v] == 0) {
            return v;
        }
    }
    return -1;
}
