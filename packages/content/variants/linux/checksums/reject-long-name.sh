sha256sum -c SHA256SUMS
sha256sum ~/.cache-sync/out/proof.tar.gz > ~/.cache-sync/out/proof.tar.gz.sha256
cd ~/.cache-sync/out
sha256sum -c proof.tar.gz.sha256
