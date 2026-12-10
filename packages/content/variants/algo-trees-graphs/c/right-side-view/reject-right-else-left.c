int right_side_view(struct Node *root, int view[]) {
    int size = 0;
    struct Node *node = root;
    while (node != NULL) {
        view[size++] = node->value;
        node = node->right != NULL ? node->right : node->left;
    }
    return size;
}
