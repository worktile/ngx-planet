---
title: Development and Build
order: 40
---

In a monolithic Angular application, local development uses the CLI to run the `@angular-devkit/build-angular:dev-server` builder and start a development server. For deployment, the CLI's built-in `ng build` produces output in `dist`, which is then deployed to an `nginx` server. The CLI takes care of both local development and deployment builds.

In a micro frontend architecture there are multiple independent Angular applications, often maintained by different teams in separate repositories, so local development and production deployment are more involved. There are two approaches for local development: "separate ports" and "proxy access".


## Access via Separate Ports

The local development servers of the main application and sub-applications run on different ports. When registering sub-applications, no extra path is needed to tell them apart because the port identifies each one. For example:
- The main application (Portal) runs on port `3000` at `http://127.0.0.1:3000`
- App1 runs on port `3001` at `http://127.0.0.1:3001`
- App2 runs on port `3002` at `http://127.0.0.1:3002`

Register the sub-applications as follows:
```ts
this.planet.registerApps([
    {
        name: 'app1',
        hostParent: '#app-host-container',
        routerPathPrefix: '/app1',
        entry: 'http://127.0.0.1:3001/index.html',
        switchMode: SwitchModes.coexist,
        preload: true,
        extra: {
            name: 'App 1',
            color: '#ffa415'
        }
    },
    {
        name: 'app2',
        hostParent: '#app-host-container',
        routerPathPrefix: '/app2',
        entry: {
            basePath: 'http://127.0.0.1:3002',
            manifest: 'http://127.0.0.1:3002/index.html',
            scripts: ['main.js'],
            styles: ['main.css']
        },
        switchMode: SwitchModes.coexist,
        preload: true,
        extra: {
            name: 'App 2',
            color: '#ffa415'
        }
    }
]);
```
`entry` accepts both a string and an object. Learn more at [PlanetApplication.entry](../api/planet#registerapp-app)
```ts
entry: "http://127.0.0.1:3002/static/app1/index.html"
// Equivalent to
entry: {
  basePath: "http://127.0.0.1:3002/static/app1/",
  manifest: "http://127.0.0.1:3002/static/app1/index.html"
}
```

If you use different ports during local development but deploy everything under the same domain in production, configure different `entry` URLs in the main application depending on the environment:

```ts
this.planet.registerApps([
    {
        name: 'app1',
        hostParent: '#app-host-container',
        routerPathPrefix: '/app1',
        entry: environment.production ? 'static/app1/index.html' : 'http://127.0.0.1:3001/index.html',
        switchMode: SwitchModes.coexist,
        preload: true,
        extra: {
            name: 'App 1',
            color: '#ffa415'
        }
    }
]);
```

Set these URLs according to your deployment environment. A sub-application's static resources consist of `index.html` and other resources (scripts, styles, images, fonts, and so on). Resources other than `index.html` may be deployed to a separate CDN.

## Access via a Proxy

Another approach to local development is to configure a proxy in the main application for each sub-application's access path.

### Configure a Proxy in the Main Application
Set `serve.options.proxyConfig` in `angular.json` to point to a proxy file `proxy.conf.js`
```
{
  ...
  "serve": {
    "builder": "@angular-devkit/build-angular:dev-server",
    "options": {
      "proxyConfig": "./proxy.conf.js"
    }
}
```

Update `proxy.conf.js` to:

```js
const PROXY_CONFIG = {};

PROXY_CONFIG['/static/app1'] = {
    target: 'http://localhost:3001',
    secure: false,
    changeOrigin: false
};

PROXY_CONFIG['/static/app2'] = {
    target: 'http://localhost:3002',
    secure: false,
    changeOrigin: true
};

module.exports = PROXY_CONFIG;
```

Here `static/{appName}` separates the static resource paths of each application to avoid conflicts. With a proxy, all sub-application resources are accessed through the main application's port:
- `http://127.0.0.1:3000/static/app1/*` Static resources of App1
- `http://127.0.0.1:3000/static/app2/*` Static resources of App2
- `http://127.0.0.1:3000/*` Static resources of the main application

### Register Applications
Set the `entry` of each registered application directly to the proxied static resource path. For example:
```ts
this.planet.registerApps([
    {
        name: 'app1',
        hostParent: '#app-host-container',
        routerPathPrefix: '/app1',
        entry: 'static/app1/index.html',
        switchMode: SwitchModes.coexist,
        preload: true,
        extra: {
            name: 'App 1',
            color: '#ffa415'
        }
    }
]);
```
With this approach, we recommend following the same path convention in production, so that sub-application resources are always served from `static/app1/*` in both environments.

### Start the Sub-Application

When starting a sub-application locally, set `serve-path=static/app1/` so that its static resources are served under `static/app1/*`. Otherwise local access fails.

```json
{
  "name": "app1",
  "scripts": {
    "start": "ng serve --port 3001 --serve-path=static/app1/",
    ...
  }
}
```

## ESBuild

Since version 17, Angular builds with Vite and ESBuild by default. If the main application and sub-applications need ESBuild plugins or custom configuration, use the [@angular-builders/custom-esbuild](https://github.com/just-jeb/angular-builders/tree/master/packages/custom-esbuild) builder.

### Install the Package
```
npm i -D @angular-builders/custom-esbuild
```

### Modify `angular.json`

Use plugins to register plugins, and configure an `index.html` transformer.
```json
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-esbuild:application",
    "options": {
      "plugins": ["./esbuild/plugins.ts", "./esbuild/plugin-2.js"],
      "indexHtmlTransformer": "./esbuild/index-html-transformer.js",
      "outputPath": "dist/my-cool-client",
      "index": "src/index.html",
      "browser": "src/main.ts",
      "polyfills": ["zone.js"],
      "tsConfig": "src/tsconfig.app.json"
    }
  }
}
```
## Webpack

If both the main application and sub-applications use the Webpack builder, use the [@angular-builders/custom-webpack](https://github.com/just-jeb/angular-builders/tree/master/packages/custom-webpack) builder to customize Webpack.

### Install the Package
```
npm i -D @angular-builders/custom-webpack
```

### Modify `angular.json`
Use `customWebpackConfig` to specify an additional Webpack configuration file
```json
"architect": {
  ...
  "build": {
    "builder": "@angular-builders/custom-webpack:browser",
    "options": {
      "customWebpackConfig": {
         "path": "./extra-webpack.config.js"
      },
      ...
    }
  },
  "serve": {
    "builder": "@angular-builders/custom-webpack:dev-server",
    "options": {
      "buildTarget": "my-project:build"
    }
  }
```

### Add `extra-webpack.config.js`

If the `entry.manifest` or `manifest` of a registered application points to an `assets-manifest.json` file, you need the `webpack-assets-manifest` plugin to generate it. We recommend using `index.html` instead to avoid installing extra plugins.
```js
const WebpackAssetsManifest = require('webpack-assets-manifest');

module.exports = {
    output: {
        publicPath: '/static/app2/'
    },
    plugins: [new WebpackAssetsManifest()],
};
```

### Notes
If scripts are configured when a sub-application is registered, only those scripts are loaded. For example, if only `["main.js"]` is set, set `runtimeChunk: false` in `extra-webpack.config.js` so that `runtime.js` is not generated:
```js
optimization: {
   runtimeChunk: false
}
```
Otherwise, add `runtime.js` to the `scripts` configuration:
```js
this.planet.registerApps([{
  name: "app1",
  ...
  scripts: ["runtime.js", "main.js"]
}]);
```

The same applies to `vendorChunk` in `angular.json`. When it is `true`, add `vendor.js` to the `scripts` configuration:

```js
this.planet.registerApps([{
  name: "app1",
  ...
  scripts: ["vendor.js", "main.js"]
}]);
```

We recommend using `index.html` as the `manifest` of `entry` without setting `scripts`. This loads all scripts referenced by script tags in `index.html`.
