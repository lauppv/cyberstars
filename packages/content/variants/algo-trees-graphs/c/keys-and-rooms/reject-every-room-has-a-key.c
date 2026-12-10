bool can_open_all(void) {
    bool has_key[MAX_N] = {false};
    has_key[0] = true;
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            has_key[adj[u][i]] = true;
        }
    }
    for (int v = 0; v < n; v++) {
        if (!has_key[v]) {
            return false;
        }
    }
    return true;
}
