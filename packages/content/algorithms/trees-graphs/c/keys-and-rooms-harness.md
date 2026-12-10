```c
#include <stdbool.h>
#include <stdio.h>

#define MAX_N 500

int n, m;
// adj[u][0], ..., adj[u][count[u] - 1] are the rooms whose keys are in room u.
int adj[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: can_open_all}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][count[u]] = v;
        count[u]++;
    }
    printf("%s\n", can_open_all() ? "true" : "false");
    return 0;
}
```
