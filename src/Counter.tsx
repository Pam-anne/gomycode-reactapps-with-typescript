/**
 * Counter.tsx  —  Code 02 converted to TypeScript.
 *
 * Conversion steps:
 *   1. Renamed the file from .jsx to .tsx.
 *   2. Declared a `CounterState` interface: `count` is a number. (No props are
 *      used, so the props type is an empty object `{}`.)
 *   3. Extended `Component<Props, State>` with those generics —
 *      `Component<{}, CounterState>` — so `this.state` and `this.setState`
 *      are fully type-checked.
 *   4. Annotated `state` with `CounterState` and gave `increment` a `: void`
 *      return type.
 *   5. Imported only `{ Component }` (not the default `React`), since the JSX
 *      runtime no longer needs a `React` import.
 */

import { Component } from "react";

// The shape of this component's internal state.
interface CounterState {
  count: number;
}

// <{}, CounterState> = no props, state is a CounterState.
class Counter extends Component<{}, CounterState> {
  // The state object, typed via the generic above.
  state: CounterState = {
    count: 0,
  };

  // Bumps the count by one. Returns nothing, hence `: void`.
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
