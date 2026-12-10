```c
// True when tree a is the mirror image of tree b
bool mirrors(struct Node *a, struct Node *b) {
    if (a == NULL && b == NULL) {
        return true;
    }
    if (a == NULL || b == NULL) {
        return false;
    }
    return a->value == b->value && mirrors(a->left, b->right) && mirrors(a->right, b->left);
}

bool is_symmetric(struct Node *root) {
    return root == NULL || mirrors(root->left, root->right);
}
```
