```bash
grep -ri "backup key" .
find . -name '*.kbak'
grep -E 'HXK-[0-9]{4}-[A-Z]{4}-[0-9]{4}' reports/q2/.cache/payments.kbak
```
