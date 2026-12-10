```c
int min_depth(struct Node *root) {
    if (root == NULL) {
        return 0;
    }
    if (root->left == NULL) {
        return 1 + min_depth(root->right);
    }
    if (root->right == NULL) {
        return 1 + min_depth(root->left);
    }
    int left = min_depth(root->left);
    int right = min_depth(root->right);
    if (left < right) {
        return 1 + left;
    }
    return 1 + right;
}
```
