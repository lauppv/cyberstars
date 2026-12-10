```c
// How many nodes the longest path down from node has; keeps the most edges seen in best
int longest_down(struct Node *node, int *best) {
    if (node == NULL) {
        return 0;
    }
    int left = longest_down(node->left, best);
    int right = longest_down(node->right, best);
    if (left + right > *best) {
        *best = left + right;
    }
    if (left > right) {
        return 1 + left;
    }
    return 1 + right;
}

int diameter(struct Node *root) {
    int best = 0;
    longest_down(root, &best);
    return best;
}
```
