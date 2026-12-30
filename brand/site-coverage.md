# Coverage

Every part of the two sources and where it lives in this system, or why it does not. Website: init.inc with color 6 (dark),
6B (light), effect 2 and hover 6. Product: the platform, branch init-branding.

## Foundations

| Source | Here |
| --- | --- |
| Website color 6 and 6B: grounds, ink, lines, the blue | `brand/tokens.css`, `[data-theme="dark"]` and `:root` |
| Website section grounds, night to day and back | `--ds-gradient-*`, `bg-lead`, `bg-dusk`, `bg-dawn`, `bg-day`, `bg-evening`, `bg-close`, `bg-foot`; `[data-ground="day"]` for the warm day sections of the dark page |
| Website effect 2: the ribbon with its grain | `registry/lib/ribbon.ts`, `ribbon`, `illustrate ribbon`, `video ribbon-loop` |
| Website hover 6: light along the threads | `ribbon` (`interactive`), `stamp`, `thread-art`, `video light-pulse` |
| Website type: DM Sans 400 and 500, the headline steps and tracking | `--ds-text-*`, `--ds-tracking-*`, `type-hero`, `type-heading-1` to `type-heading-4`, `type-body-lg` |
| Product type and sizes: 13px text, 32px controls and rows | `[data-surface="product"]` in `brand/tokens.css` |
| Product corners: the cut top right with its line | `notch-*`, `plate-*`, `rim-*`, `--ds-notch-*` |
| Product states: danger, caution, success | `--ds-color-*-danger`, `-caution`, `-success`, `badge`, `status-badge` |
| Website lettering, product mark | `brand/logo`, `logo` (`horizontal`, `mark`; `motion` scan and typing) |
| Icons: Phosphor, regular | `@phosphor-icons/react` in React, inline SVG in the web components |

## Website

| Source | Item |
| --- | --- |
| Header | `site-header` |
| First screen | `hero`, `ribbon` |
| Use cases, the row of stamps | `stamp-row`, `stamp`, `thread-art` |
| Section heads, stacked and split | `section-head` |
| Teams and Slack, automations, change management | `feature`, `app-window`, `chat-message`, `decision-card` |
| Security panel and its seals | `trust-panel`, `seal` |
| Early access: the form and the pile of stamps | `signup-form`, `stamp-row` (`layout="pile"`) |
| Closing stamp with the curl | `cover-stamp` |
| Footer with the lettering cut from lines | `site-footer` |
| The whole page | `home-page` |

## Product

| Source | Item |
| --- | --- |
| Rail | `app-rail` |
| Page header with the ask field | `page-header` |
| Chat: the field, the messages, the approval card | `composer`, `chat-message`, `decision-card`, `chat-page` |
| Tickets | `tickets-page`, `table`, `status-badge` |
| Runs | `run-bars`, `status-badge` |
| Settings | `settings-group`, `settings-row` |
| Dialogs, menus, fields, tabs, tables, toasts | the components in `registry/docs`, under their shadcn names |

## Not carried, and why

- The other colors, effects and hovers on the website's option bar: one of each was picked. The bar is a tool for choosing.
- Customer logos, names and quotes: never shipped. Examples use Acme.
- Links to the Trust Center's documents and the site's contact addresses: they belong to the site. `trust-panel` and
  `site-footer` take any link.
- Legal, privacy, security and support pages: plain text pages; `typography` sets them.
- The product's data, sign-in and API calls: components take data through props.
- Third-party app icons in the product's integrations: other companies' marks.
