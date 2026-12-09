```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int w, h, maxv;
int *px;

int *at(int *img, int width, int x, int y) { return &img[y * width + x]; }

void show(void) {
    const char *shades = ".,:-=+*#%@";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < w; x++) printf("%c", shades[*at(px, w, x, y) * 9 / maxv]);
        printf("\n");
    }
}

int clamp(int v) { return v < 0 ? 0 : v > maxv ? maxv : v; }

int main(void) {
    char magic[3];
    if (scanf("%2s %d %d %d", magic, &w, &h, &maxv) != 4 || strcmp(magic, "P2") != 0) {
        printf("Nu e o imagine P2\n");
        return 0;
    }
    px = malloc(sizeof(int) * w * h);
    for (int i = 0; i < w * h; i++)
        if (scanf("%d", &px[i]) != 1) {
            printf("Imaginea se termina prea devreme\n");
            free(px);
            return 0;
        }
    printf("Imagine %dx%d, maxim %d\n", w, h, maxv);
    char cmd[32];
    while (scanf("%31s", cmd) == 1) {
        if (strcmp(cmd, "iesire") == 0) {
            printf("La revedere\n");
            break;
        } else if (strcmp(cmd, "arata") == 0) {
            show();
        } else if (strcmp(cmd, "inverseaza") == 0) {
            for (int i = 0; i < w * h; i++) px[i] = maxv - px[i];
            printf("Inversata\n");
        } else if (strcmp(cmd, "lumineaza") == 0) {
            int d;
            if (scanf("%d", &d) != 1) {
                printf("Folosire: lumineaza <cantitate>\n");
                scanf("%*[^\n]");
                continue;
            }
            int clipped = 0;
            for (int i = 0; i < w * h; i++) {
                int v = px[i] + d;
                if (v != clamp(v)) clipped++;
                px[i] = clamp(v);
            }
            printf("Luminata cu %d, pixeli taiati: %d\n", d, clipped);
        } else if (strcmp(cmd, "oglindeste") == 0) {
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w / 2; x++) {
                    int t = *at(px, w, x, y);
                    *at(px, w, x, y) = *at(px, w, w - 1 - x, y);
                    *at(px, w, w - 1 - x, y) = t;
                }
            printf("Oglindita\n");
        } else if (strcmp(cmd, "roteste") == 0) {
            int *out = malloc(sizeof(int) * w * h);
            /* clockwise: the new image is h wide and w tall; old (x, y) goes to (h - 1 - y, x) */
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++) *at(out, h, h - 1 - y, x) = *at(px, w, x, y);
            free(px);
            px = out;
            int t = w;
            w = h;
            h = t;
            printf("Rotita, acum %dx%d\n", w, h);
        } else if (strcmp(cmd, "decupeaza") == 0) {
            int x0, y0, cw, ch;
            if (scanf("%d %d %d %d", &x0, &y0, &cw, &ch) != 4) {
                printf("Folosire: decupeaza <x> <y> <latime> <inaltime>\n");
                scanf("%*[^\n]");
                continue;
            }
            if (x0 < 0 || y0 < 0 || cw < 1 || ch < 1 || x0 + cw > w || y0 + ch > h) {
                printf("Nu incape in %dx%d\n", w, h);
                continue;
            }
            int *out = malloc(sizeof(int) * cw * ch);
            for (int y = 0; y < ch; y++)
                for (int x = 0; x < cw; x++) *at(out, cw, x, y) = *at(px, w, x0 + x, y0 + y);
            free(px);
            px = out;
            w = cw;
            h = ch;
            printf("Decupata la %dx%d\n", w, h);
        } else if (strcmp(cmd, "estompeaza") == 0) {
            int *out = malloc(sizeof(int) * w * h);
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++) {
                    int sum = 0, count = 0;
                    for (int dy = -1; dy <= 1; dy++)
                        for (int dx = -1; dx <= 1; dx++) {
                            int nx = x + dx, ny = y + dy;
                            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                                sum += *at(px, w, nx, ny);
                                count++;
                            }
                        }
                    *at(out, w, x, y) = sum / count;
                }
            free(px);
            px = out;
            printf("Estompata\n");
        } else if (strcmp(cmd, "statistici") == 0) {
            int lo = maxv, hi = 0, buckets[4] = {0, 0, 0, 0};
            long sum = 0;
            for (int i = 0; i < w * h; i++) {
                if (px[i] < lo) lo = px[i];
                if (px[i] > hi) hi = px[i];
                sum += px[i];
                buckets[px[i] * 4 / (maxv + 1)]++;
            }
            printf("Cel mai inchis %d, cel mai luminos %d, media %ld\n", lo, hi, sum / (w * h));
            const char *names[4] = {"inchis", "mediu inchis", "mediu deschis", "deschis"};
            for (int b = 0; b < 4; b++) printf("%s: %d\n", names[b], buckets[b]);
        } else if (strcmp(cmd, "salveaza") == 0) {
            char file[64];
            scanf("%63s", file);
            FILE *f = fopen(file, "w");
            if (!f) {
                printf("Nu pot scrie %s\n", file);
                continue;
            }
            fprintf(f, "P2\n%d %d\n%d\n", w, h, maxv);
            for (int y = 0; y < h; y++)
                for (int x = 0; x < w; x++) fprintf(f, "%d%c", *at(px, w, x, y), x == w - 1 ? '\n' : ' ');
            fclose(f);
            printf("Salvata in %s\n", file);
        } else if (strcmp(cmd, "cat") == 0) {
            char file[64], line[512];
            scanf("%63s", file);
            FILE *f = fopen(file, "r");
            if (!f) {
                printf("Nu pot citi %s\n", file);
                continue;
            }
            while (fgets(line, sizeof line, f)) printf("%s", line);
            fclose(f);
        } else {
            printf("Comanda necunoscuta: %s\n", cmd);
            scanf("%*[^\n]");
        }
    }
    free(px);
    return 0;
}
```
