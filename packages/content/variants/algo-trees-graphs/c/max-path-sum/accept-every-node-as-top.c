int down(struct Node *node) {
    if (node == NULL) {
        return 0;
    }
    int left = down(node->left);
    int right = down(node->right);
    int sum = node->value + (left > right ? left : right);
    return sum > 0 ? sum : 0;
}

int max_path_sum(struct Node *root) {
    static struct Node *stack[1024];
    int top = 0;
    int best = root->value;
    stack[top++] = root;
    while (top > 0) {
        struct Node *node = stack[--top];
        int through = node->value + down(node->left) + down(node->right);
        if (through > best) best = through;
        if (node->left != NULL) stack[top++] = node->left;
        if (node->right != NULL) stack[top++] = node->right;
    }
    return best;
}
