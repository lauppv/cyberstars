bool is_symmetric(struct Node *root) {
    struct Node *level[512];
    struct Node *next[512];
    int size = 0;
    if (root != NULL) {
        level[size++] = root;
    }
    while (size > 0) {
        int count = 0;
        for (int i = 0, j = size - 1; i < j; i++, j--) {
            if (level[i]->value != level[j]->value) {
                return false;
            }
        }
        for (int k = 0; k < size; k++) {
            if (level[k]->left != NULL) next[count++] = level[k]->left;
            if (level[k]->right != NULL) next[count++] = level[k]->right;
        }
        memcpy(level, next, count * sizeof(struct Node *));
        size = count;
    }
    return true;
}
