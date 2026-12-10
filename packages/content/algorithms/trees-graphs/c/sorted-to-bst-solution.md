```c
// Builds the tree of values[lo..hi]
struct Node *build(int values[], int lo, int hi) {
    if (lo > hi) {
        return NULL;
    }
    int mid = (lo + hi) / 2;
    struct Node *node = new_node(values[mid]);
    node->left = build(values, lo, mid - 1);
    node->right = build(values, mid + 1, hi);
    return node;
}

struct Node *sorted_to_bst(int values[], int n) {
    return build(values, 0, n - 1);
}
```
