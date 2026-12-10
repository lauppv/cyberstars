#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int to_child[2], to_parent[2];
    pipe(to_child);
    pipe(to_parent);
    if (fork() == 0) {
        close(to_child[1]);
        close(to_parent[0]);
        int count, x, sum = 0;
        read(to_child[0], &count, sizeof count);
        read(to_child[0], &x, sizeof x);
        for (int i = 1; i < count; i++) {
            read(to_child[0], &x, sizeof x);
            sum += x;
        }
        write(to_parent[1], &sum, sizeof sum);
        return 0;
    }
    close(to_child[0]);
    close(to_parent[1]);
    write(to_child[1], &n, sizeof n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        write(to_child[1], &x, sizeof x);
    }
    close(to_child[1]);
    int sum;
    read(to_parent[0], &sum, sizeof sum);
    wait(NULL);
    printf("%d\n", sum);
    return 0;
}
