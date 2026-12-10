#include <stdio.h>
#include <string.h>

int main(void) {
    static char word[100001];
    scanf("%100000s", word);
    char *left = word;
    char *right = word + strlen(word) - 1;
    printf("%s\n", *left == *right ? "true" : "false");
    return 0;
}
