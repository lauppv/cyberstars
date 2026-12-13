tar -czf halvenor-proof.tar.gz -C ~/.cache-sync proof notes
sha256sum halvenor-proof.tar.gz > halvenor-proof.sha256
sha256sum -c halvenor-proof.sha256
tar -czf halvenor-proof.tar.gz -C ~/.cache-sync proof notes tools
