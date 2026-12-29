---
title: Cross-Application Rendering
order: 60
---

Cross-application rendering lets a component from sub-application A be rendered and displayed inside an element of another application. Planet provides the `PlanetComponentLoader` service and the `planetComponentOutlet` directive for this.

## Register Components

In the root component or root module of the App1 sub-application, register the components that other applications can render:
```ts
import { PlanetComponentLoader } from "@worktile/planet";

class AppComponent {
  planetComponentLoader = inject(PlanetComponentLoader);

   constructor() {
    this.planetComponentLoader.register(ProjectsComponent);
   }
}
```

## Render Components

In another application, such as App2, use `planetComponentLoader.load` to render App1's `ProjectsComponent`:

```ts
const this.planetComponentLoader.load("app1", "app1-project-list", {
  container: this.elementRef,
  initialState: {
    term: "xxx"
  }
});
@Component({
  ...
})
export class OneComponent {
    private componentRef: PlanetComponentRef;
    
    private planetComponentLoader = inject(PlanetComponentLoader);

    loadProjects() {
        this.planetComponentLoader.load('app1', 'app1-project-list', {
            container: this.elementRef,
            initialState: {
              term: 'x'
            }
        }).subscribe((componentRef) => { 
            this.componentRef = componentRef;
        });
    }

    ngOnDestroy() {
       this.componentRef?.dispose();
    }
}
```
The second parameter is the component selector, and container is the element where the component is rendered. See [PlanetComponentLoader](../api/planet-component-loader) for more API details.

<alert>Note: After rendering a component across applications, always call dispose to destroy it when the current component is destroyed. Otherwise resources will leak.</alert>

## Render Components with a Directive

`planetComponentOutlet` is Planet's structural directive for cross-application rendering. It removes the need to render and destroy components manually through `PlanetComponentLoader`.

```html
<ng-container *planetComponentOutlet="'app1-project-list'; app: 'app1'; initialState: { term: 'x' }">
</ng-container>

// or 
<ng-container planetComponentOutlet="app1-project-list"
              planetComponentOutletApp="app1"
              [planetComponentOutletInitialState]="{ term: 'x' }"
              (planetComponentLoaded)="planetComponentLoaded($event)">
</ng-container>
```

<alert>Whether you use the PlanetComponentLoader service or the planetComponentOutlet directive, a sub-application can render a component from the main application by passing the fixed string portal as app.</alert>
