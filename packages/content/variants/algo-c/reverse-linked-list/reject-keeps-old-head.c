#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

void print_list(Node *p) {
    for (; p; p = p->next) printf(p->next ? "%d " : "%d\n", p->data);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Node *head = NULL, *tail = NULL;
    for (int i = 0; i < n; i++) {
        Node *node = malloc(sizeof(Node));
        scanf("%d", &node->data);
        node->next = NULL;
        if (head) tail->next = node;
        else head = node;
        tail = node;
    }
    print_list(head);
    Node *prev = NULL, *cur = head;
    while (cur) {
        Node *next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    print_list(head);
    return 0;
}
