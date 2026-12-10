#include <stdio.h>
#include <stdlib.h>

typedef struct Item {
    int value;
    struct Item *after;
} Item;

int main(void) {
    int n;
    scanf("%d", &n);
    Item *first = NULL, *last = NULL;
    for (int i = 0; i < n; i++) {
        Item *it = malloc(sizeof(Item));
        scanf("%d", &it->value);
        it->after = NULL;
        if (last) last->after = it;
        else first = it;
        last = it;
    }
    for (int round = 0; round < 2; round++) {
        for (Item *p = first; p; p = p->after) printf("%d%s", p->value, p->after ? " " : "\n");
        Item *before = NULL;
        while (first) {
            Item *rest = first->after;
            first->after = before;
            before = first;
            first = rest;
        }
        first = before;
    }
    return 0;
}
