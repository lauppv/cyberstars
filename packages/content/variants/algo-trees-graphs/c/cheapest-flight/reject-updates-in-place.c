int cheapest_flight(int s, int t, int k) {
    int cost[MAX_N];
    for (int v = 0; v < n; v++) {
        cost[v] = -1;
    }
    cost[s] = 0;
    for (int flight = 0; flight <= k; flight++) {
        for (int u = 0; u < n; u++) {
            if (cost[u] == -1) {
                continue;
            }
            for (int i = 0; i < count[u]; i++) {
                int v = adj[u][i];
                if (cost[v] == -1 || cost[u] + price[u][i] < cost[v]) {
                    cost[v] = cost[u] + price[u][i];
                }
            }
        }
    }
    return cost[t];
}
