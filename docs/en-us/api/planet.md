---
title: Planet
path: planet
order: 10
toc: "menu"
---

```ts
import { Planet } from "@worktile/planet";

@Component({ })
class AppComponent {
  planet = inject(Planet);
}
```

## setOptions(options)
- Parameters
  - options - `Partial<PlanetOptions>` - Required
- Type `PlanetOptions`
  - `errorHandler: (error: Error) => void;` - Required. Error handler
  - `switchMode?: SwitchModes;` - Optional. Switching mode
- Example
```ts
this.planet.setOptions({
  switchMode: SwitchModes.coexist,
  errorHandler: error => {
    console.error(`Failed to load resource, error:`, error);
  }
});
```

## registerApp(app)
Registers the basic configuration of a sub-application. When the browser URL changes, Planet checks whether it matches a registered `routerPathPrefix` and automatically activates the matching application.

- Parameters
  - app - `PlanetApplication<TExtra>` - Required. Registration information of the sub-application
- Type `PlanetApplication<TExtra>`
  - `name: string` - Required. Name of the sub-application
  - `hostParent: string | HTMLElement` - Required. Parent container element in which the sub-application's root component is rendered. Accepts a selector or an HTMLElement
  - `routerPathPrefix: string | RegExp` - Required. Route path prefix of the sub-application, used to match the application
  - `hostClass?: string | string[]` - Optional. Classes added to the host element, that is, to the sub-application's bootstrap component
  - `preload?: boolean` - Optional. Whether to enable preloading. When enabled, the sub-application is preloaded after the application for the current page has rendered
  - `switchMode?: SwitchModes` - Optional. Switching mode of the sub-application. By default it is destroyed when switching away; in coexist mode it is only hidden
  - `stylePrefix?: string` - Optional. Style prefix
  - `entry: string | PlanetApplicationEntry` - Optional. Entry configuration of the sub-application (>=17.0.0)
    - As a string, this is the URL of the sub-application's entry HTML, for example `http://127.0.0.1:3001/index.html`
    - As an object, `manifest` is the URL of the sub-application's entry HTML or manifest.json. This replaces the four deprecated options below
    - `entry.manifest: string` - Optional. Path to the manifest.json or index.html file
    - `entry.scripts?: string[]` - Optional. Script resource files
    - `entry.styles?: string[]` - Optional. Style resource files
    - `entry.basePath?: string[]` - Optional. Path prefix for script and style files, so you do not repeat the same prefix for every file. It does not apply to manifest, because in production the manifest is usually stored on your server while scripts and styles are served from a CDN
  - [`Deprecated`]`resourcePathPrefix?: string` - Optional. Path prefix for script and style files, so you do not repeat the same prefix for every script
  - [`Deprecated`]`styles?: string[]` - Optional. Style resource files
  - [`Deprecated`]`scripts?: string[]` - Optional. Script resource files
  - [`Deprecated`]`manifest?: string;` - Optional. Path to the manifest.json file. When set, this file is loaded first and used to find the files matching the configured scripts and styles. Production builds hash these file names, so they must be resolved dynamically
  - `loadSerial?: boolean` - Optional. Whether to load script resources serially
  - `sandbox?: boolean` - Optional. Whether to enable sandbox isolation
  - `themeStylesPath?: string` - Optional. Path to the theme styles
  - `extra: TExtra` - Optional. Additional business data, such as the sub-application's icon, color, or display name
- Example
```ts
this.planet.registerApp({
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
});
```

## registerApps(apps)
Registers multiple sub-applications. Unlike `registerApp`, it takes an array.
- Parameters
  - apps - `PlanetApplication<TExtra>[]` - Required. Registration information of the sub-applications
- Type
  - `PlanetApplication[]` - Required. See `PlanetApplication<TExtra>`
- Example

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

## unregisterApp(name)
Unregisters a sub-application.
- Parameter `name - string` - Required. Name of the sub-application
- Example
```ts
this.planet.unregisterApp("app1");
```

## start()
Starts the micro frontend framework. It watches route changes and looks for a registered sub-application whose route prefix matches the current URL. On a match, it loads the sub-application's entry file, loads its scripts and styles, and bootstraps the application

- Example
``` ts
this.planet.start();
```

## setPortalAppData(data)
Sets the data carried by the main application so it can be passed to sub-applications. Typically used for sharing data between the main application and sub-applications.
- Parameter `data: T` - Required. Main application data
- Example
```ts
this.planet.setPortalAppData({
 appRootContext: this.appRootContext
});
```

## getApps()
Returns the list of all registered sub-applications.
- Returns
  - `PlanetApplication<TExtra>[]` Registered sub-applications

## loading
Whether a sub-application is currently loading
- Type: Signal<boolean>

## appStatusChange
Event emitted when a sub-application's status changes
- Type: `Observable<AppStatusChangeEvent>`
- Type: `AppStatusChangeEvent`
  - `app: PlanetApplication` The sub-application
  - `status: ApplicationStatus` The status of the sub-application

```ts
this.planet.appStatusChange.subscribe({
  next: (event) => {
    // do somethings
  }
});
```
