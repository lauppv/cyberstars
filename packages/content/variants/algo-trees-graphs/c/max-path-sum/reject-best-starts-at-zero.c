int gain(struct Node *node, int *best) {
    if (node == NULL) {
        return 0;
    }
    int left = gain(node->left, best);
    int right = gain(node->right, best);
    if (node->value + left + right > *best) {
        *best = node->value + left + right;
    }
    int down = node->value + (left > right ? left : right);
    return down > 0 ? down : 0;
}

int max_path_sum(struct Node *root) {
    int best = 0;
    gain(root, &best);
    return best;
}
