```c
#include <stdio.h>

#define MAX_N 500
#define MAX_LEN 20

int n;
// words[0], ..., words[n - 1] is the list, sorted the alien way.
char words[MAX_N][MAX_LEN + 1];

#line 1 "main.c"
{{code: alien_order}}

int main(void) {
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", words[i]);
    }
    char order[27];
    int size = alien_order(order);
    if (size == 0) {
        printf("-1\n");
        return 0;
    }
    order[size] = '\0';
    printf("%s\n", order);
    return 0;
}
```
