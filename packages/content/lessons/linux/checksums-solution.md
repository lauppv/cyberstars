```bash
cat SHA256SUMS
sha256sum -c SHA256SUMS
cd ~/.cache-sync/out
sha256sum proof.tar.gz > proof.tar.gz.sha256
sha256sum -c proof.tar.gz.sha256
```
