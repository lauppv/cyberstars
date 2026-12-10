```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// adj[u][0], ..., adj[u][count[u] - 1] are the people u trusts.
int adj[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: find_judge}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][count[u]] = v;
        count[u]++;
    }
    printf("%d\n", find_judge());
    return 0;
}
```
