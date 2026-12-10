int team[MAX_N];

bool visit(int u, int t) {
    team[u] = t;
    for (int i = 0; i < count[u]; i++) {
        int v = adj[u][i];
        if (team[v] == -1) {
            if (!visit(v, 1 - t)) {
                return false;
            }
        } else if (team[v] == t) {
            return false;
        }
    }
    return true;
}

bool can_split(void) {
    for (int v = 0; v < n; v++) {
        team[v] = -1;
    }
    for (int start = 0; start < n; start++) {
        if (team[start] == -1 && !visit(start, 0)) {
            return false;
        }
    }
    return true;
}
