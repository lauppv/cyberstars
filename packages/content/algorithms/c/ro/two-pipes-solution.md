```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main(void) {
    int n;
    scanf("%d", &n);

    // spre_copil: parinte -> copil. spre_parinte: copil -> parinte.
    int spre_copil[2], spre_parinte[2];
    pipe(spre_copil);
    pipe(spre_parinte);

    pid_t pid = fork();
    if (pid == 0) {
        // Copilul: citeste din spre_copil, scrie in spre_parinte.
        close(spre_copil[1]);
        close(spre_parinte[0]);

        int cate, suma = 0;
        read(spre_copil[0], &cate, sizeof(cate));
        for (int i = 0; i < cate; i++) {
            int x;
            read(spre_copil[0], &x, sizeof(x));
            suma += x;
        }
        write(spre_parinte[1], &suma, sizeof(suma));

        close(spre_copil[0]);
        close(spre_parinte[1]);
        return 0;
    }

    // Parintele: scrie in spre_copil, citeste din spre_parinte.
    close(spre_copil[0]);
    close(spre_parinte[1]);

    // Trimitem intai N, ca sa stie copilul cate numere vin.
    write(spre_copil[1], &n, sizeof(n));
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        write(spre_copil[1], &x, sizeof(x));
    }
    close(spre_copil[1]);

    int suma;
    read(spre_parinte[0], &suma, sizeof(suma));
    close(spre_parinte[0]);
    wait(NULL);

    printf("%d\n", suma);
    return 0;
}
```
