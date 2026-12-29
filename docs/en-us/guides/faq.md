---
title: FAQ
order: 100
---

## Are other frameworks supported?

Not at the moment.

## error TS6053 '...polyfills.ngtypecheck.ts' not found.

```
Error: error TS6053: File '/Users/haifeng/IT/01_Study/ngnice/ngnice.com/src/polyfills.ngtypecheck.ts' not found.
  The file is in the program because:
    Root file specified for compilation
```

This happens because `files` in `tsconfig.json` includes `"src/polyfills.ts"`. Newer versions of docgeni no longer generate polyfills.ts for the site. If you customized `tsconfig.json` in the past, it may still list this file, so remove it:

```json
{
  "files": [
    "src/main.ts",
-   "src/polyfills.ts"
  ],
}
```
