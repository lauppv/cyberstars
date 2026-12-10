int find_judge(void) {
    int score[MAX_N] = {0};
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            score[u]--;
            score[adj[u][i]]++;
        }
    }
    for (int v = 0; v < n; v++) {
        if (score[v] == n - 1) {
            return v;
        }
    }
    return -1;
}
