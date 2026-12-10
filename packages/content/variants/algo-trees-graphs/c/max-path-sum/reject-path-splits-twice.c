int gain(struct Node *node, int *best) {
    if (node == NULL) {
        return 0;
    }
    int through = node->value + gain(node->left, best) + gain(node->right, best);
    if (through > *best) {
        *best = through;
    }
    return through > 0 ? through : 0;
}

int max_path_sum(struct Node *root) {
    int best = root->value;
    gain(root, &best);
    return best;
}
