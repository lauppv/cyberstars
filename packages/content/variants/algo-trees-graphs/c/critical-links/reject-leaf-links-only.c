int critical_links(int links[][2]) {
    int size = 0;
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            // only a vertex with one link looks easy to cut off
            if (u < v && (count[u] == 1 || count[v] == 1)) {
                links[size][0] = u;
                links[size][1] = v;
                size++;
            }
        }
    }
    return size;
}
