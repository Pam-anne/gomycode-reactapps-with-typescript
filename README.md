# GoMyCode Checkpoint — Building React Apps with TypeScript

This checkpoint converts two given React components from JavaScript to
**TypeScript**, with the code fully commented to describe each step.

## 🔄 What was converted

### Code 01 — `src/Greeting.tsx` (function component)
**Before (JS):**
```jsx
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
```
**Steps taken:**
1. Renamed `.jsx` → `.tsx`.
2. Added a `GreetingProps` interface (`name: string`).
3. Typed the component as `React.FC<GreetingProps>`, so `name` is type-checked.

### Code 02 — `src/Counter.tsx` (class component)
**Before (JS):**
```jsx
class Counter extends Component {
  state = { count: 0 };
  increment = () => { this.setState({ count: this.state.count + 1 }); };
  ...
}
```
**Steps taken:**
1. Renamed `.jsx` → `.tsx`.
2. Added a `CounterState` interface (`count: number`).
3. Extended `Component<{}, CounterState>` (no props, typed state), so
   `this.state` and `this.setState` are checked.
4. Annotated `state: CounterState` and typed `increment` as `(): void`.
5. Imported only `{ Component }` — the modern JSX runtime needs no `React` import.

## 🚀 Run it
```bash
npm install
npm run dev         # start the dev server
npm run typecheck   # verify TypeScript types (tsc --noEmit)
npm run build       # type-check + production build
```

## 📁 Structure
```
src/
├── Greeting.tsx    # Code 01 converted
├── Counter.tsx     # Code 02 converted
├── App.tsx         # renders both components
└── main.tsx        # entry point
```
