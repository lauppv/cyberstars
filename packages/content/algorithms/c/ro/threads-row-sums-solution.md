```c
#include <stdio.h>
#include <pthread.h>

int r, c;
int m[10][1000];
int sume[10];

void *suma_rand(void *arg) {
    int nr_rand = *(int *)arg;
    int total = 0;
    for (int j = 0; j < c; j++) {
        total += m[nr_rand][j];
    }
    // Doar acest thread scrie in sume[nr_rand], deci nu e nevoie de mutex.
    sume[nr_rand] = total;
    return NULL;
}

int main(void) {
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    // Cate un thread pentru fiecare rand. Fiecare primeste ids[i] al lui, pe care bucla nu il mai schimba.
    pthread_t threaduri[10];
    int ids[10];
    for (int i = 0; i < r; i++) {
        ids[i] = i;
        pthread_create(&threaduri[i], NULL, suma_rand, &ids[i]);
    }
    for (int i = 0; i < r; i++) {
        pthread_join(threaduri[i], NULL);
    }

    for (int i = 0; i < r; i++) {
        printf("%d\n", sume[i]);
    }
    return 0;
}
```
