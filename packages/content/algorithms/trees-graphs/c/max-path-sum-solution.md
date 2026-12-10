```c
// The largest sum of a path that starts at node and goes down, 0 if all are negative; keeps the best path in best
int gain(struct Node *node, int *best) {
    if (node == NULL) {
        return 0;
    }
    int left = gain(node->left, best);
    int right = gain(node->right, best);
    if (node->value + left + right > *best) {
        *best = node->value + left + right;
    }
    int down = node->value + (left > right ? left : right);
    if (down > 0) {
        return down;
    }
    return 0;
}

int max_path_sum(struct Node *root) {
    int best = root->value;
    gain(root, &best);
    return best;
}
```
