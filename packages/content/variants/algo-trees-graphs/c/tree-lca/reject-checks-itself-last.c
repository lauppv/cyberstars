struct Node *find(struct Node *node, int p, int q) {
    if (node == NULL) {
        return NULL;
    }
    struct Node *left = find(node->left, p, q);
    struct Node *right = find(node->right, p, q);
    if (left != NULL && right != NULL) {
        return node;
    }
    if (left != NULL) {
        return left;
    }
    if (right != NULL) {
        return right;
    }
    if (node->value == p || node->value == q) {
        return node;
    }
    return NULL;
}

int common_ancestor(struct Node *root, int p, int q) {
    return find(root, p, q)->value;
}
