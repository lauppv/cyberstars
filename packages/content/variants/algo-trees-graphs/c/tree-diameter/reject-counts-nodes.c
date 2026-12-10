int longest_down(struct Node *node, int *best) {
    if (node == NULL) {
        return 0;
    }
    int left = longest_down(node->left, best);
    int right = longest_down(node->right, best);
    if (left + right + 1 > *best) {
        *best = left + right + 1;
    }
    return 1 + (left > right ? left : right);
}

int diameter(struct Node *root) {
    int best = 0;
    longest_down(root, &best);
    return best;
}
