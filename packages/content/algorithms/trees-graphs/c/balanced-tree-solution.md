```c
// The depth of the subtree, or -1 when some node in it isn't balanced
int checked_depth(struct Node *node) {
    if (node == NULL) {
        return 0;
    }
    int left = checked_depth(node->left);
    int right = checked_depth(node->right);
    if (left == -1 || right == -1 || abs(left - right) > 1) {
        return -1;
    }
    if (left > right) {
        return 1 + left;
    }
    return 1 + right;
}

bool is_balanced(struct Node *root) {
    return checked_depth(root) != -1;
}
```
