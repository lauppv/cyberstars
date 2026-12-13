cd ~/.cache-sync
tar czf out/halvenor-proof.tar.gz notes proof
cd out
sha256sum halvenor-proof.tar.gz > halvenor-proof.sha256
sha256sum --check halvenor-proof.sha256
