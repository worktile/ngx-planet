---
title: Data Sharing and Communication
order: 50
---

In a host/sub-application micro frontend, global user information is usually loaded in the main application. Sub-applications do not need to fetch this global data again and can reuse what the main application has loaded.

## Define a Global Service

For example, the main application has a global `AppGlobalContext` service that stores the current user information `me`. Pseudocode:

```ts
interface User {
    name: string;
    logged_at: Date;
}
@Injectable({
    providedIn: 'root'
})
export class AppGlobalContext {
    me = signal<User>({
        name: 'why520crazy',
        logged_at: new Date()
    });

    setMe() {
        this.me.set({
            name: 'why520crazy',
            logged_at: new Date()
        });
    }
}
```
<alert>Note: A real application would call a REST API during initialization to load the current user. This example uses synchronous data to keep things simple.</alert>

## Set Shared Data in the Main Application

Use `planet.setPortalAppData` in the main application to share data by assigning its `AppGlobalContext` instance to `appGlobalContext`:
```ts
this.planet.setPortalAppData({
    appGlobalContext: inject(AppGlobalContext)
});
```

## Read Shared Data in a Sub-Application

When a sub-application is defined with [defineApplication](../api/define-application), `PlanetPortalApplication` is passed to its bootstrap function. We recommend registering it in the sub-application's root injector with a provider:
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
Any component or service in the sub-application can then inject `PlanetPortalApplication` and read the shared data from the `data` property, giving access to the main application's `appGlobalContext`.

```ts
export class HomeComponent {
    planetPortalApplication = inject(PlanetPortalApplication);

    appGlobalContext = this.planetPortalApplication.data.appGlobalContext;
}
```

## Provide AppGlobalContext Separately
Accessing data through `planetPortalApplication.data.appGlobalContext` is cumbersome. To use `AppGlobalContext` the same way in sub-applications as in the main application, set up a separate `Provider` for it:

```ts
 providers: [
  {
    provide: PlanetPortalApplication,
    useValue: portalApp
  },
  {
    provide: AppGlobalContext,
    useValue: portalApp.data.appGlobalContext
  }
]
```

Any component or service in the sub-application can then inject `AppGlobalContext` directly:

```ts
export class HomeComponent {
    appGlobalContext = inject(AppGlobalContext);
}
```

<alert>Note: If the main application and sub-applications live in separate repositories, extract `AppGlobalContext` into a shared business library so its types can be reused.</alert>

## Application Communication

Real applications often need the main application and sub-applications to communicate. To simplify this, Planet provides a built-in `GlobalEventDispatcher` service for cross-application communication, such as opening a user detail page from App2 while in App1.

### Subscribe to an Event
First, use `register` in the root component or module of App2 to subscribe to an `open-app2-user-detail` event:

```ts
import { GlobalEventDispatcher } from "@worktile/planet";

class AppComponent {
  globalEventDispatcher = inject(GlobalEventDispatcher);

  constructor() {
     this.globalEventDispatcher.register('open-app2-user-detail').subscribe(event => {
        // ThyDialog.open(event.payload.uid)
     });
  }
}
```

### Dispatch an Event

Use `dispatch` in App1 to send the event:
```ts
import { GlobalEventDispatcher } from "@worktile/planet";

class App1Component {
  globalEventDispatcher = inject(GlobalEventDispatcher);

  openUserOfApp2() {
    this.globalEventDispatcher.dispatch('open-app2-user-detail', {
        uid: "123"
     });
  }
}
```

See [GlobalEventDispatcher](../api/global-event-dispatcher) for more API parameters.
