struct Node *insert(struct Node *root, int value) {
    static struct Node *queue[1024];
    if (root == NULL) {
        return new_node(value);
    }
    int head = 0;
    int tail = 0;
    queue[tail++] = root;
    while (head < tail) {
        struct Node *node = queue[head++];
        if (node->left == NULL) {
            node->left = new_node(value);
            return root;
        }
        if (node->right == NULL) {
            node->right = new_node(value);
            return root;
        }
        queue[tail++] = node->left;
        queue[tail++] = node->right;
    }
    return root;
}
