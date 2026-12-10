```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// adj[u][0], ..., adj[u][count[u] - 1] are the cities you can fly to from u.
int adj[MAX_N][MAX_N];
int count[MAX_N];

#line 1 "main.c"
{{code: fewest_flights}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][count[u]] = v;
        count[u]++;
    }
    int s, t;
    scanf("%d %d", &s, &t);
    printf("%d\n", fewest_flights(s, t));
    return 0;
}
```
