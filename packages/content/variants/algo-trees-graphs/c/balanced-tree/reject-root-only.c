int depth(struct Node *node) {
    if (node == NULL) {
        return 0;
    }
    int left = depth(node->left);
    int right = depth(node->right);
    return 1 + (left > right ? left : right);
}

bool is_balanced(struct Node *root) {
    return root == NULL || abs(depth(root->left) - depth(root->right)) <= 1;
}
