#include <stdbool.h>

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
    int size[MAX_N] = {0};
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    // steps straight onto end, even when end isn't in the list
    if (one_letter_apart(begin, end)) {
        return 2;
    }
    for (int i = 0; i < n; i++) {
        if (one_letter_apart(begin, words[i])) {
            size[i] = 2;
            queue[tail++] = i;
        }
    }
    while (head < tail) {
        int u = queue[head++];
        if (one_letter_apart(words[u], end)) {
            return size[u] + 1;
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
