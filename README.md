# highlightjs-racket &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/exercism/highlightjs-racket/blob/main/LICENSE) [![npm version](https://img.shields.io/npm/v/@exercism/highlightjs-racket.svg?style=flat)](https://www.npmjs.com/package/@exercism/highlightjs-racket)

This repository contains a highlight.js plugin for the [Racket language](https://racket-lang.org/).

It highlights `#lang` lines, Racket's syntactic forms (such as `define/contract`, `struct`, `match`, `λ` and every `for/` loop), `#:keyword` arguments, `#hash`, `#rx` and `#px` literals, characters such as `#\space`, square-bracket clauses, and `#| |#` and `#;` comments.

## Installation

To install the package, run:

```shell
npm install @exercism/highlightjs-racket
```

Then register the language under the name `racket`:

```javascript
import hljs from "highlight.js";
import hljsDefineRacket from "@exercism/highlightjs-racket";

hljs.registerLanguage("racket", hljsDefineRacket);
```

The grammar uses no regex lookbehind, so it loads in every browser that highlight.js supports.

## Tests

To run the tests, run:

```shell
bun test
```

Each file in `test/markup` is some Racket code, and the `.expected` file next to it is the HTML that highlight.js should produce from it.
The `solution-*` files are example solutions from the [Exercism Racket track](https://github.com/exercism/racket).

To check the grammar against every example solution in a checkout of the Racket track, run:

```shell
bun bin/render-solutions path/to/racket path/to/output-dir
```

It reports any solution where highlighting changed the text or hit an illegal match.
It lists the words given each highlight.js scope, so a word with the wrong colour stands out, and writes each solution's HTML to the output directory.

## Publish on NPM

To publish the package, run:

```shell
bun publish
```

## Local development

First, install the dependencies:

```shell
bun install
```

Then run:

```shell
bun dev
```

This will start a [Vite dev server](https://vite.dev/) that shows some highlighted Racket code.

## Credits

This grammar was originally forked from the [Scheme grammar in highlight.js](https://github.com/highlightjs/highlight.js/blob/main/src/languages/scheme.js), written by JP Verkamp with contributions from Ivan Sagalaev.
highlight.js is under the BSD 3-Clause licence, and its copyright notice is kept in [LICENSE](LICENSE) and at the top of `src/racket.ts`.
