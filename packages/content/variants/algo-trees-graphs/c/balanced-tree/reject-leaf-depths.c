int deepest_leaf(struct Node *node) {
    int best = 0;
    if (node->left != NULL) {
        best = deepest_leaf(node->left);
    }
    if (node->right != NULL) {
        int right = deepest_leaf(node->right);
        if (right > best) best = right;
    }
    return 1 + best;
}

int nearest_leaf(struct Node *node) {
    if (node->left == NULL && node->right == NULL) {
        return 1;
    }
    int best = 1000;
    if (node->left != NULL) {
        best = nearest_leaf(node->left);
    }
    if (node->right != NULL) {
        int right = nearest_leaf(node->right);
        if (right < best) best = right;
    }
    return 1 + best;
}

bool is_balanced(struct Node *root) {
    return root == NULL || deepest_leaf(root) - nearest_leaf(root) <= 1;
}
