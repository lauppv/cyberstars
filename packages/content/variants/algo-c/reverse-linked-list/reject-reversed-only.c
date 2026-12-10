#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

int main(void) {
    int n;
    scanf("%d", &n);
    Node *head = NULL;
    for (int i = 0; i < n; i++) {
        Node *node = malloc(sizeof(Node));
        scanf("%d", &node->data);
        node->next = head;
        head = node;
    }
    for (Node *p = head; p; p = p->next) printf(p->next ? "%d " : "%d\n", p->data);
    return 0;
}
