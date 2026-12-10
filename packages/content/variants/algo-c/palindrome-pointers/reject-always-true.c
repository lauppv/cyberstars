#include <stdio.h>

int main(void) {
    static char word[100001];
    char *p = word;
    scanf("%100000s", p);
    if (*p) printf("true\n");
    return 0;
}
