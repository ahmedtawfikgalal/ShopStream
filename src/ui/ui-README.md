# `src/ui`: the UI layer

This folder is the only part of the app that knows which UI library we use.
Today that library is **React Bootstrap**. If we move to another one later, such as Tailwind, we change this folder, not the whole app.

## The idea

```
pages and components  ──►  src/ui  ──►  react-bootstrap
```

- Pages and components use **our** components: `Button`, `Modal`, `Table`...
- Only the files in `src/ui` use React Bootstrap.
- Pages never know which library is behind them.

**Like a TV remote:** you press the same buttons whatever TV is behind the wall. If you change the TV, you keep the remote.

## Rules

1. **Only `src/ui` imports `react-bootstrap`.**
   Check it with:
   ```bash
   grep -rn "react-bootstrap" src
   ```
   Every result must be inside `src/ui`.

2. **Pages import from `src/ui`, never from the library.**
   ```jsx
   import { Button } from '../ui'           // yes
   import Button from 'react-bootstrap/Button' // no, not in pages
   ```

3. **Props use our words, not library words.**
   `variant="danger"`, `loading`, `icon`. Never a Bootstrap class name as a prop.

4. **Keep Bootstrap class names out of pages.**
   Classes such as `d-flex`, `mb-3` or `p-4` also belong to Bootstrap. Put spacing and layout in layout components or CSS Modules, so pages stay library-free.

5. **Colours, corners and fonts come from our tokens.**
   They live in `src/styles/theme.css` as `--color-...`, `--radius-...` and `--font-...`, so any library can use them.

6. **Wrap only what is used on many pages.**
   A component belongs here when it is used in many places **and** we want our own rules for it (colours, defaults, loading). Build it when a phase needs it, not before.

## What is here

| Component | Our props | Used for |
| --- | --- | --- |
| `Button` | `variant`: `primary` (default), `success`, `danger`, `mint`; `type`: `button` (default); any other prop passes through | Every button in the app |

Add a row each time a new component joins this folder.

## How to add a component

1. Create `src/ui/Name.jsx`. Import the library component inside it.
2. Give it simple props in our own words.
3. Pass any other props through with `...rest`.
4. Export it from `src/ui/index.js`:
   ```js
   export { default as Name } from './Name'
   ```
5. Add a row to the table above.

## If we change library later

| Changes | Stays the same |
| --- | --- |
| The inside of each file in `src/ui` | All pages and components |
| `src/styles/theme.css`, the part that gives our tokens to the library | Our tokens (`--color-...`) |
| `package.json` | Our props (`variant="danger"` still means red) |

**Why it is worth it:** a change to every button, such as a loading spinner, a new colour or a new library, is made in one file instead of thirty.