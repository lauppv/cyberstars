tar -czf halvenor-proof.tar.gz -C ~/.cache-sync proof
sha256sum halvenor-proof.tar.gz > halvenor-proof.sha256
sha256sum -c halvenor-proof.sha256
