bool is_symmetric(struct Node *root) {
    static struct Node *pairs[2048][2];
    int head = 0;
    int tail = 0;
    if (root == NULL) {
        return true;
    }
    pairs[tail][0] = root->left;
    pairs[tail++][1] = root->right;
    while (head < tail) {
        struct Node *a = pairs[head][0];
        struct Node *b = pairs[head++][1];
        if (a == NULL && b == NULL) {
            continue;
        }
        if (a == NULL || b == NULL || a->value != b->value) {
            return false;
        }
        pairs[tail][0] = a->left;
        pairs[tail++][1] = b->right;
        pairs[tail][0] = a->right;
        pairs[tail++][1] = b->left;
    }
    return true;
}
