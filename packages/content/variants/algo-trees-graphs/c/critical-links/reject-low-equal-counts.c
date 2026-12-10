int found[MAX_N];
int low[MAX_N];
int step;

int visit(int u, int parent, int links[][2], int size) {
    found[u] = step;
    low[u] = step;
    step++;
    for (int i = 0; i < count[u]; i++) {
        int v = adj[u][i];
        if (v == parent) {
            continue;
        }
        if (found[v] == -1) {
            size = visit(v, u, links, size);
            if (low[v] < low[u]) {
                low[u] = low[v];
            }
            if (low[v] >= found[u]) {
                links[size][0] = u;
                links[size][1] = v;
                size++;
            }
        } else if (found[v] < low[u]) {
            low[u] = found[v];
        }
    }
    return size;
}

int critical_links(int links[][2]) {
    for (int v = 0; v < n; v++) {
        found[v] = -1;
    }
    step = 0;
    return visit(0, -1, links, 0);
}
