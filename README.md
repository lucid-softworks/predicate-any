# `@lucid-softworks/predicate-any`

Combine predicates that share an argument signature using short-circuiting
logical OR. An empty list produces a predicate that returns `false`.

```ts
import { anyPass } from "@lucid-softworks/predicate-any";

const isOutsideRange = anyPass<[number]>([
  (value) => value < 0,
  (value) => value > 100,
]);
```
