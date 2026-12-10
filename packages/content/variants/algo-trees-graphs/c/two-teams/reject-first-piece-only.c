bool can_split(void) {
    int team[MAX_N];
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    for (int v = 0; v < n; v++) {
        team[v] = -1;
    }
    team[0] = 0;
    queue[tail++] = 0;
    while (head < tail) {
        int u = queue[head++];
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (team[v] == -1) {
                team[v] = 1 - team[u];
                queue[tail++] = v;
            } else if (team[v] == team[u]) {
                return false;
            }
        }
    }
    return true;
}
