int count_leaves(struct Node *root) {
    struct Node *level[512];
    struct Node *next[512];
    int size = 0;
    int count = 0;
    if (root != NULL) {
        level[size++] = root;
    }
    while (size > 0) {
        int found = 0;
        count = size;
        for (int k = 0; k < size; k++) {
            if (level[k]->left != NULL) next[found++] = level[k]->left;
            if (level[k]->right != NULL) next[found++] = level[k]->right;
        }
        memcpy(level, next, found * sizeof(struct Node *));
        size = found;
    }
    return count;
}
