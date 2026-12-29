---
title: v17 Migration Guide
order: 1000
hidden: true
---

## Before You Begin
- First make sure you are using `Node.js >= 18.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Start the Upgrade
- Run `ng update @worktile/planet` to upgrade automatically
- This version adds the `entry` option to replace the previous `manifest`, `scripts`, `styles`, and `resourcePathPrefix`

```
{
-  manifest: "static/app1/assets-manifest.json",
-  scripts: ["main.js"],
-  styles: ["styles.css"],
-  resourcePathPrefix: "static/app1"
+  entry: {
+    manifest: "static/app1/assets-manifest.json",
+    scripts: ["main.js"],
+    styles: ["styles.css"],
+    bashPath: "static/app1"
+  }
}
```
- In v17, manifest can be an `index.html` file as well as a `json` file, so you no longer need the `webpack-assets-manifest` plugin to generate a separate manifest JSON file. A simplified string configuration is also supported
```
{
  entry: "static/app1/index.html"
}
```
Planet then loads `index.html`, parses all of its scripts and styles, and loads them.
