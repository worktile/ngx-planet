---
title: defineApplication
order: 20
toc: false
---

## defineApplication(name, options)
- Parameters
  - `name: string` - Required. Name of the sub-application
  - `options: BootstrapOptions` - Required. Bootstrap function and configuration of the sub-application
- Type BootstrapOptions
  - `template: string` - Required. Root component template of the sub-application, for example `<app1-root></app1-root>`
  - `bootstrap: (portalApp?: PlanetPortalApplication) => Promise<NgModuleRef | ApplicationRef>` - Required. Bootstrap function of the sub-application, supporting both NgModule-based and standalone applications. The main application is passed in as a parameter, and you can register it as a provider in the sub-application to access it through dependency injection
- Example
  - NgModule-based application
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
  - Standalone application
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
