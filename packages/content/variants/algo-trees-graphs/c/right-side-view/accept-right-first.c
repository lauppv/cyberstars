void visit(struct Node *node, int depth, int view[], int *size) {
    if (node == NULL) {
        return;
    }
    // Going right first, the first node met on a level is the one you see
    if (depth == *size) {
        view[(*size)++] = node->value;
    }
    visit(node->right, depth + 1, view, size);
    visit(node->left, depth + 1, view, size);
}

int right_side_view(struct Node *root, int view[]) {
    int size = 0;
    visit(root, 0, view, &size);
    return size;
}
