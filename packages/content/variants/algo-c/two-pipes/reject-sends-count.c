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
        int x, count = 0;
        while (read(to_child[0], &x, sizeof x) == sizeof x) count++;
        write(to_parent[1], &count, sizeof count);
        return 0;
    }
    close(to_child[0]);
    close(to_parent[1]);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        write(to_child[1], &x, sizeof x);
    }
    close(to_child[1]);
    int answer;
    read(to_parent[0], &answer, sizeof answer);
    wait(NULL);
    printf("%d\n", answer);
    return 0;
}
