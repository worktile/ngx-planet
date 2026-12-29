---
title: Getting Started
order: 30
---

Planet is a micro frontend framework based on a host/sub-application architecture. The main application, also called the host application, is referred to as the `Portal`. Sub-applications (Sub Apps) are also called micro applications (Micro Apps).
- Main application: responsible for all management tasks, including registering, loading, bootstrapping, and unmounting micro applications
- Sub-application: bootstrapped after being loaded by the main application

## Main Application

The main application must be an Angular application (you can quickly create one with https://angular.dev/tools/cli)

### Install the Package

```bash
$ npm i @worktile/planet --save
// or
$ yarn add @worktile/planet
```

### Import the Module in the Main Application

Planet provides the built-in `EmptyComponent` and `PlanetComponentOutlet` components. Import `NgxPlanetModule` if you need to use them.

```ts
import { NgxPlanetModule } from '@worktile/planet';

@NgModule({
  imports: [
    ...
    NgxPlanetModule
  ]
})
class AppModule {}
```

Standalone applications do not need to import `NgxPlanetModule`. You can import `EmptyComponent` and `PlanetComponentOutlet` individually.


### Register Sub-Applications in the Main Application

In the root component or module of the main application, use the `Planet` service to register sub-applications with the micro frontend framework. Registration requires the application name, the parent element where it will render, its route prefix, its entry, and other details. At runtime, Planet matches the current `URL` to a sub-application, loads its static resources, and bootstraps it.

Register sub-applications as follows:

```ts
@Component({
  ...
})
class AppComponent {
  private planet = inject(Planet);
  
  ngOnInit() {
    this.planet.registerApps([
        {
            name: 'app1',
            hostParent: '#app-host-container',
            routerPathPrefix: '/app1',
            entry: "static/app1/index.html"
            extra: {
                name: 'App 1',
                color: '#ffa415'
            }
        }
    ]);

    // start monitor route changes
    // get apps to active by current path
    // load static resources which contains javascript and css
    // bootstrap angular sub app module and show it
    this.planet.start();
  }
}

```

`planet.start()` starts watching route changes, finds the sub-applications that should be active for the current route, loads their style and script resources, and bootstraps them inside the configured `hostParent` container.

### Add Sub-Application Routes to the Main Application
The main application and each sub-application are independent Angular applications. When navigating to a sub-application route, the main application reports an error if it has no matching route. Add route configurations for sub-applications in the main application and point them to `EmptyComponent`.

```ts
const routes: Routes = [
    ...
    {
        path: 'app1',
        component: EmptyComponent,
        children: [
            {
                path: '**',
                component: EmptyComponent
            }
        ]
    },
    {
        path: 'app2',
        component: EmptyComponent,
        children: [
            {
                path: '**',
                component: EmptyComponent
            }
        ]
    }
];
```

## Sub-Application

Start with an Angular sub-application (you can quickly create one with https://angular.dev/tools/cli)

### Install the Package

```bash
$ npm i @worktile/planet --save
// or
$ yarn add @worktile/planet
```

### Define the Sub-Application

In a micro frontend architecture, the main application bootstraps sub-applications. Modify the `main.ts` entry file to define the metadata and bootstrap function with `defineApplication`.
Define a sub-application for an NgModule-based application:
```ts
defineApplication('app1', {
    template: `<app1-root class="app1-root"></app1-root>`,
    bootstrap: (portalApp: PlanetPortalApplication) => {
        return platformBrowserDynamic([
            {
                provide: PlanetPortalApplication,
                useValue: portalApp
            }
        ])
            .bootstrapModule(AppModule)
            .then(appModule => {
                return appModule;
            })
            .catch(error => {
                console.error(error);
                return null;
            });
    }
});
```
Define a sub-application for a standalone application: (>= 17.0.0)
```ts
defineApplication('standalone-app', {
    template: `<standalone-app-root></standalone-app-root>`,
    bootstrap: (portalApp: PlanetPortalApplication) => {
        return bootstrapApplication(AppRootComponent, {
            providers: [
                {
                    provide: PlanetPortalApplication,
                    useValue: portalApp
                }
            ]
        }).catch(error => {
            console.error(error);
            return null;
        });
    }
});
```

<alert>Note: The template must match the selector of the sub-application's root component. providers are the root providers of the sub-application. Adding PlanetPortalApplication lets the sub-application inject it and call the main application's functions.</alert>

### Remove Polyfills
Because the main application has already loaded `Zone.js` from `polyfills.ts`, a sub-application can usually remove `"polyfills": ["zone.js"]` from `angular.json` entirely.

### Update the Route Configuration

The root route of each sub-application must match the `routerPathPrefix` registered in the main application.
Define a virtual root route whose `path` is `app1`:
```ts
{
  path: 'app1',
  children: [
    {
      path: '',
      component: HomeComponent
    }
 ]
}
```
Or provide `APP_BASE_HREF` globally as `/app1`:

```ts
{
  provide: APP_BASE_HREF,
  useValue: '/app1'
},
```

<alert>With this approach, you may not be able to navigate from within the sub-application to other applications through routing.</alert>
