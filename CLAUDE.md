# CLAUDE.md — VUI

> Open source (MIT) Vue 3 component library, published on npm as `@e-xode/vui`, with its documentation site.

## Stack

Vue 3, vue-i18n, Vite, Vitest, SCSS. `package.json` is authoritative for versions; CI runs on Node 26.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm ci` |
| Develop the documentation site (port 3001) | `npm run dev` |
| Lint | `npm run lint` (`npm run lint:fix` rewrites files) |
| Test | `npm run test:unit` |
| Build the library and the documentation | `npm run build` |

Lint, test and build all run on every pull request.

## Layout

- `src/components/<html|layout|ui>/<name>/`: one folder per component, with `<name>.vue`, its props in
  `<name>.constant.mjs`, its tests in `spec/` and its texts in `translate/`.
- `src/components.json`: the component registry. A component missing from it is not registered by the plugin.
- `src/composables/`: shared behaviour. `src/scss/`: shared mixins and variables.
- `src/doc/`: the documentation site, with one page per component.

## Code rules

- Follow the existing components: Options API, shared behaviour through the mixins of `src/composables/`.
- 4-space indentation, single quotes, no semicolons, no trailing commas. ESLint enforces them.
- Declare every prop with its type, and every emitted event in `emits`.
- Put component texts in `translate/en.json` and `translate/fr.json`, never in the template.
- Reuse the variables and mixins of `src/scss/` before adding a value.
- A new or changed component comes with its tests and its documentation page.
- Props, events, slots and CSS class names are the public API: report any breaking change.
- Never commit a credential, a token, or a private host name or address.
