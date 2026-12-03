---
'@cratylus/forge': patch
'cratylus': patch
---

Every write install makes to omp's own settings file replaces it whole, as raising the dispatch depth already did: the model roles and the status line are written to a file beside it, owner-only, given the file's mode, and renamed over it, so a write that fails leaves the settings as they were. A user install over a settings file it cannot read no longer stops at the model roles: each step leaves the file alone and names it in a warning, and install completes the rest.
