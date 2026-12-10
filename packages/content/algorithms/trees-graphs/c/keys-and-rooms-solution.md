```c
bool can_open_all(void) {
    bool opened[MAX_N] = {false};
    int stack[MAX_N];
    int top = 0;
    opened[0] = true;
    stack[top++] = 0;
    while (top > 0) {
        int u = stack[--top];
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (!opened[v]) {
                opened[v] = true;
                stack[top++] = v;
            }
        }
    }
    for (int v = 0; v < n; v++) {
        if (!opened[v]) {
            return false;
        }
    }
    return true;
}
```
