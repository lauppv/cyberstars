```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int n;
    scanf("%d", &n);

    // to_child: parent -> child. to_parent: child -> parent.
    int to_child[2], to_parent[2];
    pipe(to_child);
    pipe(to_parent);

    pid_t pid = fork();
    if (pid == 0) {
        // Child: reads from to_child, writes to to_parent.
        close(to_child[1]);
        close(to_parent[0]);

        int count, sum = 0;
        read(to_child[0], &count, sizeof(count));
        for (int i = 0; i < count; i++) {
            int x;
            read(to_child[0], &x, sizeof(x));
            sum += x;
        }
        write(to_parent[1], &sum, sizeof(sum));

        close(to_child[0]);
        close(to_parent[1]);
        return 0;
    }

    // Parent: writes to to_child, reads from to_parent.
    close(to_child[0]);
    close(to_parent[1]);

    // Send N first, so the child knows how many numbers come.
    write(to_child[1], &n, sizeof(n));
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        write(to_child[1], &x, sizeof(x));
    }
    close(to_child[1]);

    int sum;
    read(to_parent[0], &sum, sizeof(sum));
    close(to_parent[0]);
    wait(NULL);

    printf("%d\n", sum);
    return 0;
}
```
