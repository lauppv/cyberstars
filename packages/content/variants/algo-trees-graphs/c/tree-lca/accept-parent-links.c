int common_ancestor(struct Node *root, int p, int q) {
    static struct Node *queue[1024];
    // parent[v + 10000] is the parent's value, or NONE for the root
    static int parent[20001];
    static int above_p[20001];
    const int NONE = 100000;
    int head = 0;
    int tail = 0;
    parent[root->value + 10000] = NONE;
    queue[tail++] = root;
    while (head < tail) {
        struct Node *node = queue[head++];
        struct Node *children[2] = {node->left, node->right};
        for (int i = 0; i < 2; i++) {
            if (children[i] != NULL) {
                parent[children[i]->value + 10000] = node->value;
                queue[tail++] = children[i];
            }
        }
    }
    for (int v = p; v != NONE; v = parent[v + 10000]) {
        above_p[v + 10000] = 1;
    }
    int v = q;
    while (!above_p[v + 10000]) {
        v = parent[v + 10000];
    }
    return v;
}
