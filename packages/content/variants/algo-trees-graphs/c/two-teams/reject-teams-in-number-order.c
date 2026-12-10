bool can_split(void) {
    int team[MAX_N];
    for (int v = 0; v < n; v++) {
        team[v] = -1;
    }
    for (int u = 0; u < n; u++) {
        if (team[u] == -1) {
            team[u] = 0;
        }
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (team[v] == -1) {
                team[v] = 1 - team[u];
            } else if (team[v] == team[u]) {
                return false;
            }
        }
    }
    return true;
}
