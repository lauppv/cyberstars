```c
#include <stdbool.h>
#include <string.h>

bool one_letter_apart(const char *a, const char *b) {
    int diff = 0;
    for (int i = 0; a[i] != '\0'; i++) {
        if (a[i] != b[i]) {
            diff++;
        }
    }
    return diff == 1;
}

int ladder_length(void) {
    // size[i] is the number of words in the shortest ladder to words[i], 0 if not reached yet
    int size[MAX_N] = {0};
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    for (int i = 0; i < n; i++) {
        if (one_letter_apart(begin, words[i])) {
            size[i] = 2;
            queue[tail++] = i;
        }
    }
    while (head < tail) {
        int u = queue[head++];
        if (strcmp(words[u], end) == 0) {
            return size[u];
        }
        for (int i = 0; i < n; i++) {
            if (size[i] == 0 && one_letter_apart(words[u], words[i])) {
                size[i] = size[u] + 1;
                queue[tail++] = i;
            }
        }
    }
    return -1;
}
```
