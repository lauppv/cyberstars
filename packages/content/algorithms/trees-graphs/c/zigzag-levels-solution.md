```c
void print_zigzag(struct Node *root) {
    static struct Node *queue[1024];
    if (root == NULL) {
        return;
    }
    int head = 0;
    int tail = 0;
    int left_to_right = 1;
    queue[tail++] = root;
    while (head < tail) {
        int level_start = head;
        int level_end = tail;
        // Print the level from the queue, in the right direction
        for (int i = 0; i < level_end - level_start; i++) {
            int at = left_to_right ? level_start + i : level_end - 1 - i;
            printf("%d%s", queue[at]->value, i < level_end - level_start - 1 ? " " : "\n");
        }
        while (head < level_end) {
            struct Node *node = queue[head++];
            if (node->left != NULL) {
                queue[tail++] = node->left;
            }
            if (node->right != NULL) {
                queue[tail++] = node->right;
            }
        }
        left_to_right = !left_to_right;
    }
}
```
