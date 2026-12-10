```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    int value;
    struct Node *left;
    struct Node *right;
};

struct Node *new_node(int value) {
    struct Node *node = malloc(sizeof(struct Node));
    node->value = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

void free_tree(struct Node *node) {
    if (node == NULL) {
        return;
    }
    free_tree(node->left);
    free_tree(node->right);
    free(node);
}

// Prints a tree as one line, level by level, like the input.
void print_tree(struct Node *root) {
    static struct Node *queue[1024];
    static char text[16384];
    if (root == NULL) {
        printf("null\n");
        return;
    }
    int head = 0;
    int tail = 0;
    int used = sprintf(text, "%d", root->value);
    // Where the last value ends: the nulls after it are left out.
    int kept = used;
    queue[tail++] = root;
    while (head < tail) {
        struct Node *node = queue[head++];
        struct Node *children[2] = {node->left, node->right};
        for (int i = 0; i < 2; i++) {
            if (children[i] == NULL) {
                used += sprintf(text + used, " null");
            } else {
                used += sprintf(text + used, " %d", children[i]->value);
                kept = used;
                queue[tail++] = children[i];
            }
        }
    }
    text[kept] = '\0';
    printf("%s\n", text);
}

#line 1 "main.c"
{{code: from_traversals}}

int main(void) {
    int n;
    int preorder[500];
    int inorder[500];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &preorder[i]);
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &inorder[i]);
    }
    struct Node *root = from_traversals(preorder, inorder, n);
    print_tree(root);
    free_tree(root);
    return 0;
}
```
