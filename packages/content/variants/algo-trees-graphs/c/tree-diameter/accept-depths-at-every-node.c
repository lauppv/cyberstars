int depth(struct Node *node) {
    if (node == NULL) {
        return 0;
    }
    int left = depth(node->left);
    int right = depth(node->right);
    return 1 + (left > right ? left : right);
}

int diameter(struct Node *root) {
    static struct Node *stack[1024];
    int top = 0;
    int best = 0;
    stack[top++] = root;
    while (top > 0) {
        struct Node *node = stack[--top];
        int through = depth(node->left) + depth(node->right);
        if (through > best) best = through;
        if (node->left != NULL) stack[top++] = node->left;
        if (node->right != NULL) stack[top++] = node->right;
    }
    return best;
}
