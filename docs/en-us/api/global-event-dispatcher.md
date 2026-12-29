---
title: GlobalEventDispatcher
order: 30
toc: menu
---

```ts
import { GlobalEventDispatcher } from "@worktile/planet";

class SomeClass {
  globalEventDispatcher = inject(GlobalEventDispatcher);
}
```

## register(eventName)
Registers and subscribes to an event. The callback runs when other applications dispatch that event.
- Parameter `eventName: string` - Required. Name of the event to register
- Returns `Observable<T>`
- Example

```ts
 this.globalEventDispatcher.register('open-a-detail').subscribe(event => {
    // do somethings
 });
```

## dispatch(name, payload)
Dispatches an event to all applications that have registered and subscribed to the same event name.
- Parameters
  - `name: string` - Required. Unique event name
  - `payload: T` - Optional. Data attached to the event
- Example

```ts
this.globalEventDispatcher.dispatch('open-a-detail', {
  from: "app2"
});
```
