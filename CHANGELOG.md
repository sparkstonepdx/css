# @sparkstone/css

## 4.3.1

### Patch Changes

- [#30](https://github.com/sparkstonepdx/css/pull/30) [`26a6512`](https://github.com/sparkstonepdx/css/commit/26a6512328ef42b15b3d7a57377dcaec4ed1c375) Thanks [@odama626](https://github.com/odama626)! - Classless build: a link used as a button, tab, row, badge, menu item or the current page in `.pagination` has that component's text colour. `<a class="btn">` had text the same colour as the button.

## 4.3.0

### Minor Changes

- [#28](https://github.com/sparkstonepdx/css/pull/28) [`36afb3a`](https://github.com/sparkstonepdx/css/commit/36afb3ada9f3e52efdbdd018d491b7a6f17e3592) Thanks [@odama626](https://github.com/odama626)! - Links and coloured words are easier to read in dark mode: `--link`, `--accent-text`, `--good`, `--warn` and `--bad` are lighter, and links in text are bold in both schemes. Set your own coloured words in bold too.
  
  These five are for words. If you use them to fill a shape, switch to the new `--good-edge`, `--warn-edge` and `--bad-edge` (or `--edge`) for dots, bars and borders, and to `.success`, `.warning` or `.error` on a filled button. White text on the old ones is harder to read than before in dark mode.

## 4.2.0

### Minor Changes

- [#25](https://github.com/sparkstonepdx/css/pull/25) [`bd63b4e`](https://github.com/sparkstonepdx/css/commit/bd63b4e0e81cbc4778d0aea2ac4e9234f254f3da) Thanks [@odama626](https://github.com/odama626)! - `.sheet` has a new look: rounder corners (16px, no longer from `--radius-box`), a darker backdrop, a shadow that rises from it, a shorter header, and a close sign that lines up with the content.

- [#26](https://github.com/sparkstonepdx/css/pull/26) [`772f00a`](https://github.com/sparkstonepdx/css/commit/772f00adba691091e3c4b41e5ca063974c147cc9) Thanks [@odama626](https://github.com/odama626)! - A `.label` with a checkbox, radio or toggle in it is 44px tall, so the whole row is easy to tap. The rows sit directly under each other, 4px further apart than before.

### Patch Changes

- [#23](https://github.com/sparkstonepdx/css/pull/23) [`b739d0d`](https://github.com/sparkstonepdx/css/commit/b739d0d455c5a3b7dd9e25c1fd23cd3e8723a7e1) Thanks [@odama626](https://github.com/odama626)! - Quiet text (`--muted`) is lighter in dark mode, so small text is easier to read.

## 4.1.0

### Minor Changes

- [#20](https://github.com/sparkstonepdx/css/pull/20) [`645f24f`](https://github.com/sparkstonepdx/css/commit/645f24f6512c4b80d379c10d7c05e99768377b16) Thanks [@odama626](https://github.com/odama626)! - `.app-shell` and `.app-scroll`: the app's layout with the dock as its second row, so the page scrolls inside `.app-scroll`, the document never does, and nothing has to be measured to keep a page above the dock (build-docs DECISIONS 2026-11-29). `.dock` inside the shell is static; on its own it stays fixed, so apps not on the shell don't change. Proposal, see DESIGN-REVIEW.md.

- [#17](https://github.com/sparkstonepdx/css/pull/17) [`495078f`](https://github.com/sparkstonepdx/css/commit/495078f0ccd0c6f5b021e5ec33f1e4a29df92ebc) Thanks [@odama626](https://github.com/odama626)! - Statuses are the library's general classes: `.success`, `.warning` and `.error` on a badge, alert or notice re-theme it (an error badge or alert still tints its surface). `.badge-success`, `.alert-error`, `.notice-warning` and the rest still work but are deprecated, and go in 5.0.

- [#16](https://github.com/sparkstonepdx/css/pull/16) [`8e5e1ed`](https://github.com/sparkstonepdx/css/commit/8e5e1ed773dcf430a4de64aa6631e2795be6c13b) Thanks [@odama626](https://github.com/odama626)! - A full-width header lines up with the page: `.navbar-flush` still runs edge to edge, but its contents now sit over the page content's left and right edges at every width, clear of a notch. The page column is now two tokens, `--page-max` and `--page-pad`, which `.container` reads (same values as before); an app with its own column sets them once. Proposal, see DESIGN-REVIEW.md.

- [#15](https://github.com/sparkstonepdx/css/pull/15) [`3bf6562`](https://github.com/sparkstonepdx/css/commit/3bf6562cd0c9ce2fda86f150734d90440258cdf7) Thanks [@odama626](https://github.com/odama626)! - Notices that are links: `.notice-link` stretches the link on a notice's text over the whole notice (buttons in it stay on top), and `.notice-go` is the › at its end. For @sparkstone/kit's `Notice` `href`. Proposal, see DESIGN-REVIEW.md.

- [#17](https://github.com/sparkstonepdx/css/pull/17) [`1c0886b`](https://github.com/sparkstonepdx/css/commit/1c0886bd58cb2e0ecc373aa6f633273ab7a2bc58) Thanks [@odama626](https://github.com/odama626)! - Notices have a new look: still full width (up to 420px), now edged in the accent on a 14% tint of it, words at normal weight, the picture at text size. Each notice is a re-theme boundary, so an app colours them by setting `--primary` on `.notice`, or overrides from its own stylesheet.

- [#18](https://github.com/sparkstonepdx/css/pull/18) [`3ec5d1b`](https://github.com/sparkstonepdx/css/commit/3ec5d1bfd6a30a7d2e9a774d61a33d7b7bbd1c2b) Thanks [@odama626](https://github.com/odama626)! - `.test-banner`: caution tape across the top of the page for "what you're looking at isn't real" (sample data, test payments), from Lotvot. For @sparkstone/kit's `TestBanner`. Proposal, see DESIGN-REVIEW.md.

## 4.0.0

### Major Changes

- [#10](https://github.com/sparkstonepdx/css/pull/10) [`6ffbf93`](https://github.com/sparkstonepdx/css/commit/6ffbf938a23489bd18a0092f931e62a2e1073b20) Thanks [@odama626](https://github.com/odama626)! - 4.0: components rebuilt from the apps that already look good, reference knobs so each app can start from its own physical reference, the apps' token names, and a phone layer.
  
  - **Token names** follow the apps built on this library:
  
    | 3.x | 4.0 |
    | --- | --- |
    | `--bg` (page and fields) | `--bg` is the page; fields, cards and sheets use `--surface` |
    | `--surface`, `--surface-strong` | `--fill`, `--fill-strong` |
    | `--divider` | `--line` |
    | `--line` (3:1 boundary) | `--edge` |
    | `--fg`, `--fg-muted`, `--fg-faint` | `--ink`, `--muted`, `--faint` |
    | `--primary-fill`, `--on-primary-fill`, `--primary-text` | `--accent`, `--accent-ink`, `--accent-text` |
    | | new: `--good`, `--warn`, `--bad` |
  
  - **Defaults:** the neutral is a near-grey on the brand's hue and links use the brand colour (set `--neutral: var(--primary)` and `--secondary` for 3.x's look); cards are raised off a page a step darker; borders are 1px; body text is 16px.
  - **Reference knobs:** `--font`, `--display`, `--display-weight`, `--card-shadow`, `--card-pad`, `--card-gap`, with the radii and `--border-width`.
  - **Navbar:** follows the box radius with a hairline all round; add `.navbar-flush` to a bar that runs edge to edge across the top of the page.
  - **Components:** new looks for `.btn`, `.card`, `.badge`, `.table` and headings; new `.list` / `.row`, `.page-head`, `.eyebrow`, `.stack`, `.section`, `.sheet`, `.notice`, `.btn-sm`, `.btn-lg`, `.icon-btn`.
  - **Status:** `--success`, `--warning` and `.success`, `.warning` beside `.error`, with `.badge-*`, `.alert-*` and `.notice-*` variants.
  - **Tokens:** `--text-*`, `--space-*`, `--z-*`, `--tap`, `--ease-*`.
  - **Phone layer:** `.dock`, `.dock-space`, `.bottom-bars`, `.tap`, safe areas, no double-tap zoom, no iOS field zoom.

## 3.0.0

### Major Changes

- [#9](https://github.com/sparkstonepdx/css/pull/9) [`663e25b`](https://github.com/sparkstonepdx/css/commit/663e25bdf9892adc532e339f26885c33d9054246) Thanks [@odama626](https://github.com/odama626)! - 3.0: a new colour engine. Set `--primary` (or 2.x's `--color`), `--secondary`, `--neutral` and `--error` on any `.retheme` element and its subtree re-themes; the nine-step `--*-lc-*` scale is gone in favour of named colours (`--fg`, `--fg-muted`, `--surface`, `--line`, `--primary-fill` and so on). Disabled and invalid states are two generic rules. Adds entrance and state-change animations on `--duration-change` and `--duration-enter`, and the docs gain composition examples.

### Minor Changes

- [#9](https://github.com/sparkstonepdx/css/pull/9) [`663e25b`](https://github.com/sparkstonepdx/css/commit/663e25bdf9892adc532e339f26885c33d9054246) Thanks [@odama626](https://github.com/odama626)! - Split the corner radius into `--radius-box`, `--radius-field` and `--radius-selector`, each falling back to `--border-radius`, and add a theme generator to the docs.
