bool same(struct Node *a, struct Node *b) {
    if (a == NULL && b == NULL) {
        return true;
    }
    if (a == NULL || b == NULL) {
        return false;
    }
    return a->value == b->value && same(a->left, b->left) && same(a->right, b->right);
}

bool is_symmetric(struct Node *root) {
    return root == NULL || same(root->left, root->right);
}
