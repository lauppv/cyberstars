bool opened[MAX_N];

void visit(int u) {
    opened[u] = true;
    for (int i = 0; i < count[u]; i++) {
        if (!opened[adj[u][i]]) {
            visit(adj[u][i]);
        }
    }
}

bool can_open_all(void) {
    visit(0);
    for (int v = 0; v < n; v++) {
        if (!opened[v]) {
            return false;
        }
    }
    return true;
}
