```c
int right_side_view(struct Node *root, int view[]) {
    static struct Node *queue[1024];
    int head = 0;
    int tail = 0;
    int size = 0;
    if (root != NULL) {
        queue[tail++] = root;
    }
    while (head < tail) {
        // The last node in the queue is the rightmost on its level
        view[size++] = queue[tail - 1]->value;
        int level_end = tail;
        while (head < level_end) {
            struct Node *node = queue[head++];
            if (node->left != NULL) {
                queue[tail++] = node->left;
            }
            if (node->right != NULL) {
                queue[tail++] = node->right;
            }
        }
    }
    return size;
}
```
