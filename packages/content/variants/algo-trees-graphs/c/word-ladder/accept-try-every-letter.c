#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

char sorted[MAX_N][MAX_LEN + 1];

int compare(const void *a, const void *b) {
    return strcmp((const char *)a, (const char *)b);
}

int ladder_length(void) {
    bool used[MAX_N] = {false};
    int size[MAX_N];
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    memcpy(sorted, words, sizeof(sorted));
    qsort(sorted, n, sizeof(sorted[0]), compare);
    char (*start)[MAX_LEN + 1] = bsearch(begin, sorted, n, sizeof(sorted[0]), compare);
    if (start != NULL) {
        used[start - sorted] = true;
    }
    char word[MAX_LEN + 1];
    strcpy(word, begin);
    int current = 1;
    while (strcmp(word, end) != 0) {
        for (int i = 0; word[i] != '\0'; i++) {
            char saved = word[i];
            for (char letter = 'a'; letter <= 'z'; letter++) {
                word[i] = letter;
                char (*found)[MAX_LEN + 1] = bsearch(word, sorted, n, sizeof(sorted[0]), compare);
                if (found != NULL && !used[found - sorted]) {
                    int k = found - sorted;
                    used[k] = true;
                    size[k] = current + 1;
                    queue[tail++] = k;
                }
            }
            word[i] = saved;
        }
        if (head == tail) {
            return -1;
        }
        int u = queue[head++];
        strcpy(word, sorted[u]);
        current = size[u];
    }
    return current;
}
