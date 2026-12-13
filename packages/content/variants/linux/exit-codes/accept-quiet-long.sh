grep -qF 'HX-9035' transfers.log && echo 'FOUND' || echo 'CLEAN'
grep -q 'HX-9035' payroll.log && echo 'FOUND' || echo 'CLEAN'
