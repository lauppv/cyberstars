#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

static int numbers[1001];

int main(void) {
    int n;
    scanf("%d", &n);
    numbers[0] = n;
    for (int i = 1; i <= n; i++) scanf("%d", &numbers[i]);
    int to_child[2], to_parent[2];
    pipe(to_child);
    pipe(to_parent);
    pid_t pid = fork();
    if (pid == 0) {
        int count;
        read(to_child[0], &count, sizeof(int));
        int got = 0;
        while (got < count * (int)sizeof(int)) got += read(to_child[0], (char *)numbers + got, count * sizeof(int) - got);
        long long sum = 0;
        for (int i = 0; i < count; i++) sum += numbers[i];
        write(to_parent[1], &sum, sizeof sum);
        return 0;
    }
    write(to_child[1], numbers, (n + 1) * sizeof(int));
    long long sum;
    read(to_parent[0], &sum, sizeof sum);
    waitpid(pid, NULL, 0);
    printf("%lld\n", sum);
    return 0;
}
