# 59 Cod mai curat pentru thread-urile POSIX {#59-cleaning-up-posix-threads}

În această secțiune prezint niște cod utilitar pe care îl folosesc ca să fac lucrul cu mai multe thread-uri în C ceva mai plăcut. Exemplele din Secțiunea [Sincronizare în C](synchronization-in-c.md) se bazează pe acest cod.

Probabil cel mai popular standard de thread-uri folosit cu C este POSIX Threads, sau pe scurt Pthreads. Standardul POSIX definește un model de thread-uri și o interfață pentru crearea și controlul thread-urilor. Majoritatea versiunilor de UNIX oferă o implementare a Pthreads.
