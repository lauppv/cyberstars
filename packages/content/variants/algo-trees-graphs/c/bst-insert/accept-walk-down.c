struct Node *insert(struct Node *root, int value) {
    struct Node *fresh = new_node(value);
    if (root == NULL) {
        return fresh;
    }
    struct Node *node = root;
    while (1) {
        if (value < node->value) {
            if (node->left == NULL) {
                node->left = fresh;
                return root;
            }
            node = node->left;
        } else {
            if (node->right == NULL) {
                node->right = fresh;
                return root;
            }
            node = node->right;
        }
    }
}
