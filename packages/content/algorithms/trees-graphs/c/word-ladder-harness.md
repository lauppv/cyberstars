```c
#include <stdio.h>

#define MAX_N 500
#define MAX_LEN 10

int n;
char begin[MAX_LEN + 1], end[MAX_LEN + 1];
// words[0], ..., words[n - 1] are the words a step can land on.
char words[MAX_N][MAX_LEN + 1];

#line 1 "main.c"
{{code: ladder_length}}

int main(void) {
    scanf("%s %s", begin, end);
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", words[i]);
    }
    printf("%d\n", ladder_length());
    return 0;
}
```
