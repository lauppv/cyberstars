#include <stdio.h>

int my_strcmp(const char a[], const char b[]) {
    int i = 0;
    while (a[i] && a[i] == b[i]) i++;
    return a[i] - b[i];
}

int main(void) {
    char x[101], y[101];
    scanf("%100s", x);
    scanf("%100s", y);
    int r = my_strcmp(x, y);
    printf("%d\n", (r > 0) - (r < 0));
    return 0;
}
