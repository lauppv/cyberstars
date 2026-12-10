void print_zigzag(struct Node *root) {
    static struct Node *queue[1024];
    if (root == NULL) {
        return;
    }
    int head = 0;
    int tail = 0;
    int left_to_right = 1;
    queue[tail++] = root;
    while (head < tail) {
        int level_end = tail;
        while (head < level_end) {
            struct Node *node = queue[head++];
            printf("%d%s", node->value, head < level_end ? " " : "\n");
            struct Node *a = left_to_right ? node->right : node->left;
            struct Node *b = left_to_right ? node->left : node->right;
            if (a != NULL) {
                queue[tail++] = a;
            }
            if (b != NULL) {
                queue[tail++] = b;
            }
        }
        left_to_right = !left_to_right;
    }
}
