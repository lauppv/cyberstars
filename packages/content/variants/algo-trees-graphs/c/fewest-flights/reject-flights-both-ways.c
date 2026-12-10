int linked[MAX_N][2 * MAX_N];
int linked_count[MAX_N];

int fewest_flights(int s, int t) {
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            linked[u][linked_count[u]++] = v;
            linked[v][linked_count[v]++] = u;
        }
    }
    int flights[MAX_N];
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    for (int v = 0; v < n; v++) {
        flights[v] = -1;
    }
    flights[s] = 0;
    queue[tail++] = s;
    while (head < tail) {
        int u = queue[head++];
        for (int i = 0; i < linked_count[u]; i++) {
            int v = linked[u][i];
            if (flights[v] == -1) {
                flights[v] = flights[u] + 1;
                queue[tail++] = v;
            }
        }
    }
    return flights[t];
}
