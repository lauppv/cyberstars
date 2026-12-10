int cheapest_flight(int s, int t, int k) {
    int cost[MAX_N];
    int new_cost[MAX_N];
    int changed[MAX_N];
    int size = 0;
    for (int v = 0; v < n; v++) {
        cost[v] = -1;
    }
    cost[s] = 0;
    changed[size++] = s;
    for (int flight = 0; flight <= k; flight++) {
        for (int v = 0; v < n; v++) {
            new_cost[v] = cost[v];
        }
        for (int j = 0; j < size; j++) {
            int u = changed[j];
            for (int i = 0; i < count[u]; i++) {
                int v = adj[u][i];
                if (new_cost[v] == -1 || cost[u] + price[u][i] < new_cost[v]) {
                    new_cost[v] = cost[u] + price[u][i];
                }
            }
        }
        size = 0;
        for (int v = 0; v < n; v++) {
            if (new_cost[v] != cost[v]) {
                changed[size++] = v;
            }
            cost[v] = new_cost[v];
        }
    }
    return cost[t];
}
