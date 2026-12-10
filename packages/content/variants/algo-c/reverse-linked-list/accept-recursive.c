#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *reverse(struct Node *head) {
    if (head == NULL || head->next == NULL) return head;
    struct Node *rest = reverse(head->next);
    head->next->next = head;
    head->next = NULL;
    return rest;
}

void show(struct Node *p) {
    while (p) {
        printf(p->next ? "%d " : "%d\n", p->data);
        p = p->next;
    }
}

int main(void) {
    int n;
    scanf("%d", &n);
    struct Node *head = NULL, **link = &head;
    for (int i = 0; i < n; i++) {
        struct Node *node = malloc(sizeof *node);
        scanf("%d", &node->data);
        node->next = NULL;
        *link = node;
        link = &node->next;
    }
    show(head);
    head = reverse(head);
    show(head);
    return 0;
}
