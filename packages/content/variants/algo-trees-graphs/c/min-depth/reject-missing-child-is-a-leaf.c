int min_depth(struct Node *root) {
    if (root == NULL) {
        return 0;
    }
    int left = min_depth(root->left);
    int right = min_depth(root->right);
    return 1 + (left < right ? left : right);
}
