# repro-6

Repro for https://github.com/nuxt-modules/og-image/issues/567

```zsh
git clone https://github.com/EDM115-alt/repro-6.git && cd repro-6
pnpm install
pnpm dev
```
Open the devtools, expand the `<head>` and notice that the `og:image` doesn't change when clicking on the links.  
A <kbd>Ctrl</kbd> + <kbd>R</kbd> does however update it.  
Disabling `zeroRuntime` doesn't change anything.
