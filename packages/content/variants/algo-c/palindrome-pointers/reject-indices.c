#include <stdio.h>
#include <string.h>

int main(void) {
    static char word[100001];
    scanf("%100000s", word);
    int n = strlen(word);
    for (int i = 0; i < n / 2; i++) {
        if (word[i] != word[n - 1 - i]) {
            printf("false\n");
            return 0;
        }
    }
    printf("true\n");
    return 0;
}
