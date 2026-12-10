```c
int find(int group[], int v) {
    while (group[v] != v) {
        v = group[v];
    }
    return v;
}

int extra_cable(void) {
    // group[v] leads to the tower that stands for v's group
    int group[MAX_N];
    for (int v = 0; v < n; v++) {
        group[v] = v;
    }
    for (int i = 0; i < m; i++) {
        int a = find(group, cables[i][0]);
        int b = find(group, cables[i][1]);
        // both ends already linked, so this cable closes the circle
        if (a == b) {
            return i;
        }
        group[a] = b;
    }
    return -1;
}
```
