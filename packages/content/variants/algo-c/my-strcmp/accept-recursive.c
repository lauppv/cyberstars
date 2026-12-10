#include <stdio.h>

int my_strcmp(const char *a, const char *b) {
    if (*a != *b || *a == '\0') return *a - *b;
    return my_strcmp(a + 1, b + 1);
}

int main(void) {
    char a[101], b[101];
    scanf("%100s %100s", a, b);
    int r = my_strcmp(a, b);
    if (r < 0) puts("-1");
    else if (r == 0) puts("0");
    else puts("1");
    return 0;
}
