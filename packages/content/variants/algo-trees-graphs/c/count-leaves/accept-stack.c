int count_leaves(struct Node *root) {
    static struct Node *stack[1024];
    int top = 0;
    int leaves = 0;
    if (root != NULL) {
        stack[top++] = root;
    }
    while (top > 0) {
        struct Node *node = stack[--top];
        if (node->left == NULL && node->right == NULL) {
            leaves++;
        }
        if (node->left != NULL) stack[top++] = node->left;
        if (node->right != NULL) stack[top++] = node->right;
    }
    return leaves;
}
