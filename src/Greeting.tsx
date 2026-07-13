/**
 * Greeting.tsx  —  Code 01 converted to TypeScript.
 *
 * Conversion steps:
 *   1. Renamed the file from .jsx to .tsx so it can hold JSX + TypeScript.
 *   2. Declared a `GreetingProps` interface describing the props: `name` is a
 *      string. In plain JS the destructured `{ name }` had no type.
 *   3. Typed the component with `React.FC<GreetingProps>`, which tells
 *      TypeScript what props it receives (so `name` is checked at compile time).
 */

import React from "react";

// The props this component expects.
interface GreetingProps {
  name: string;
}

// React.FC<GreetingProps> types both the component and its props.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
