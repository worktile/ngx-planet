---
title: PlanetComponentLoader
order: 30
toc: menu
---

```ts
import { PlanetComponentLoader } from "@worktile/planet";

class SomeClass {
  planetComponentLoader = inject(PlanetComponentLoader);
}
```

## register(components)
Registers components so that they can be rendered in other sub-applications.
- Parameters
  - components - PlanetComponent | PlanetComponent[] | Type<T> | Type<T>[] - Required. Components to register
- Type `PlanetComponent`
  - `name: string` - Required. Component name
  - `component: Type<T>` - Required. Component class
- Example

```ts
this.planetComponentLoader.register(ProjectsComponent);
// =
this.planetComponentLoader.register({
  name: "project-list",
  component: ProjectsComponent
});

this.planetComponentLoader.register([ProjectsComponent, ProjectDetailComponent]);
```

## load(name, componentName, config)
Renders a component registered in another application.
- Parameters
  - `name: string` - Required. Name of the application that owns the component, for example "app1"
  - `componentName: string` - Required. Name of the component to load
  - `config: PlantComponentConfig<TData>` - Required. Component configuration
- Type `PlantComponentConfig`
  - `container: HTMLElement | ElementRef<any> | Comment` - Required. Container in which to render the component
  - `hostClass?: string` - Optional. CSS class applied to the rendered component's host
  - `initialState: TData` - Optional. Initial state of the rendered component
  - `projectableNodes: (Node[] | TemplateRef<any>)[]` - Optional. Nodes to project into the rendered component. Accepts a two-dimensional array of DOM nodes or an array of TemplateRefs. The first element corresponds to the first ng-content in the rendered component
- Example

```ts
this.planetComponentLoader.load("app1", "project-list", {
  container: this.elementRef,
  initialState: {
    uid: "xxx"
  }
});
```
