#include <stdio.h>

int length(const char *s) {
    int n = 0;
    while (s[n]) n++;
    return n;
}

int my_strcmp(const char *a, const char *b) {
    int la = length(a), lb = length(b);
    if (la != lb) return la - lb;
    while (*a && *a == *b) {
        a++;
        b++;
    }
    return *a - *b;
}

int main(void) {
    char a[101], b[101];
    scanf("%100s %100s", a, b);
    int r = my_strcmp(a, b);
    printf("%d\n", r < 0 ? -1 : r > 0);
    return 0;
}
