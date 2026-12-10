struct Node *insert(struct Node *root, int value) {
    if (root == NULL) {
        return new_node(value);
    }
    if (value < root->value) {
        root->left = insert(root->left, value);
    } else {
        root->right = insert(root->right, value);
    }
    return root;
}

struct Node *sorted_to_bst(int values[], int n) {
    struct Node *root = NULL;
    for (int i = 0; i < n; i++) {
        root = insert(root, values[i]);
    }
    return root;
}
