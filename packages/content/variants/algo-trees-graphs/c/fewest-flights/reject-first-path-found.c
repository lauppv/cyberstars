int fewest_flights(int s, int t) {
    int flights[MAX_N];
    int stack[MAX_N];
    int top = 0;
    for (int v = 0; v < n; v++) {
        flights[v] = -1;
    }
    flights[s] = 0;
    stack[top++] = s;
    while (top > 0) {
        int u = stack[--top];
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (flights[v] == -1) {
                flights[v] = flights[u] + 1;
                stack[top++] = v;
            }
        }
    }
    return flights[t];
}
