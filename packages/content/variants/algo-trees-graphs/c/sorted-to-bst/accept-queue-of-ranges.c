struct Node *sorted_to_bst(int values[], int n) {
    // Each node waits in the queue with the range of values it stands for
    static struct Node *queue[512];
    static int lo[512];
    static int hi[512];
    int head = 0;
    int tail = 0;
    struct Node *root = new_node(0);
    queue[tail] = root;
    lo[tail] = 0;
    hi[tail] = n - 1;
    tail++;
    while (head < tail) {
        struct Node *node = queue[head];
        int a = lo[head];
        int b = hi[head];
        head++;
        int mid = (a + b) / 2;
        node->value = values[mid];
        if (a < mid) {
            node->left = new_node(0);
            queue[tail] = node->left;
            lo[tail] = a;
            hi[tail] = mid - 1;
            tail++;
        }
        if (mid < b) {
            node->right = new_node(0);
            queue[tail] = node->right;
            lo[tail] = mid + 1;
            hi[tail] = b;
            tail++;
        }
    }
    return root;
}
