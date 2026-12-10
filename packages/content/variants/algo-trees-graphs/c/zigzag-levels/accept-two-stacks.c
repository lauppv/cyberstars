void print_zigzag(struct Node *root) {
    static struct Node *stacks[2][512];
    int size[2] = {0, 0};
    int now = 0;
    int left_to_right = 1;
    if (root != NULL) {
        stacks[now][size[now]++] = root;
    }
    while (size[now] > 0) {
        int next = 1 - now;
        int first = 1;
        // Popping a stack turns the order around on every level
        while (size[now] > 0) {
            struct Node *node = stacks[now][--size[now]];
            printf(first ? "%d" : " %d", node->value);
            first = 0;
            struct Node *a = left_to_right ? node->left : node->right;
            struct Node *b = left_to_right ? node->right : node->left;
            if (a != NULL) {
                stacks[next][size[next]++] = a;
            }
            if (b != NULL) {
                stacks[next][size[next]++] = b;
            }
        }
        printf("\n");
        now = next;
        left_to_right = !left_to_right;
    }
}
