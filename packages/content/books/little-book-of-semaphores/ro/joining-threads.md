# 62 Așteptarea thread-urilor (join) {#62-joining-threads}

Când un thread vrea să aștepte ca alt thread să se termine, apelează `pthread_join`. Iată wrapper-ul meu pentru `pthread_join`:

```text numbers
void join_thread (pthread_t thread)
{
  int ret = pthread_join (thread, NULL);
  if (ret == -1) {
    perror ("pthread_join failed");
    exit (-1);
  }
}
```

Parametrul este handle-ul thread-ului pe care vrei să-l aștepți. Funcția mea nu face decât să apeleze `pthread_join` și să verifice rezultatul.
