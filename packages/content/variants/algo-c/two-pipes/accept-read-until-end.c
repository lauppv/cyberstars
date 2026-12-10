#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int down[2], up[2];
    pipe(down);
    pipe(up);
    if (fork() == 0) {
        close(down[1]);
        close(up[0]);
        int x, total = 0;
        while (read(down[0], &x, sizeof x) == sizeof x) total += x;
        write(up[1], &total, sizeof total);
        _exit(0);
    }
    close(down[0]);
    close(up[1]);
    int n, x;
    scanf("%d", &n);
    while (n-- > 0 && scanf("%d", &x) == 1) write(down[1], &x, sizeof x);
    close(down[1]);
    int total;
    read(up[0], &total, sizeof total);
    wait(NULL);
    printf("%d\n", total);
    return 0;
}
