---
'@cratylus/forge': patch
'cratylus': patch
---

Uninstall writes omp's own settings as install does: an earlier layout's lines in `config.yml` and its status line in the settings file are taken out by replacing the file whole, so a write that fails leaves the settings as they were and is named in the report as left, with the reason. A settings file uninstall cannot read is left and named, and the uninstall carries on.
