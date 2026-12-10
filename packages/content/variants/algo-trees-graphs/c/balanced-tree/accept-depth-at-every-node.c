int depth(struct Node *node) {
    if (node == NULL) {
        return 0;
    }
    int left = depth(node->left);
    int right = depth(node->right);
    return 1 + (left > right ? left : right);
}

bool is_balanced(struct Node *root) {
    static struct Node *stack[1024];
    int top = 0;
    if (root != NULL) {
        stack[top++] = root;
    }
    while (top > 0) {
        struct Node *node = stack[--top];
        if (abs(depth(node->left) - depth(node->right)) > 1) {
            return false;
        }
        if (node->left != NULL) stack[top++] = node->left;
        if (node->right != NULL) stack[top++] = node->right;
    }
    return true;
}
