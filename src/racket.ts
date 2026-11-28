/*
Language: Racket
Description: Racket is a general-purpose programming language in the Lisp and Scheme family.
Category: lisp
Author: Exercism
Website: https://racket-lang.org/

This grammar started as a hard fork of the Scheme grammar in highlight.js
(src/languages/scheme.js, by JP Verkamp and Ivan Sagalaev), which is under
the following licence:

BSD 3-Clause License

Copyright (c) 2006, Ivan Sagalaev.
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* Neither the name of the copyright holder nor the names of its
  contributors may be used to endorse or promote products derived from
  this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/

import { type HLJSApi, type Language, type Mode } from "highlight.js";

// Syntactic forms from racket/base, racket/match, racket/contract and
// racket/class. The `for` loops come in many flavours, so they are built
// from their suffixes: `for/list`, `for*/fold` and so on.
const FOR_SUFFIXES = [
  "", "/list", "/vector", "/hash", "/hasheq", "/hasheqv", "/hashalw",
  "/and", "/or", "/sum", "/product", "/lists", "/first", "/last",
  "/fold", "/foldr", "/set", "/seteq", "/seteqv", "/setalw",
  "/mutable-set", "/stream", "/string",
];

const KEYWORDS = [
  ...FOR_SUFFIXES.flatMap((suffix) => [`for${suffix}`, `for*${suffix}`]),
  "define", "define-values", "define-syntax", "define-syntaxes",
  "define-syntax-rule", "define-for-syntax", "define-struct",
  "define/contract", "define/match", "define/public", "define/private",
  "define/override", "define/augment", "define/pubment",
  "define/public-final", "define/override-final", "define/augment-final",
  "define-match-expander", "define-logger", "define-namespace-anchor",
  "struct", "struct-copy", "struct/contract",
  "lambda", "λ", "case-lambda",
  "let", "let*", "letrec", "let-values", "let*-values", "letrec-values",
  "let-syntax", "letrec-syntax", "let-syntaxes", "letrec-syntaxes",
  "let/ec", "let/cc", "local", "shared",
  "if", "cond", "case", "when", "unless", "else", "=>", "and", "or",
  "begin", "begin0", "do", "set!", "set!-values",
  "quote", "quasiquote", "unquote", "unquote-splicing",
  "syntax", "quasisyntax", "unsyntax", "unsyntax-splicing",
  "syntax-rules", "syntax-case", "syntax-case*", "syntax-parse",
  "with-syntax", "syntax-id-rules", "begin-for-syntax",
  "module", "module*", "module+", "require", "provide",
  "only-in", "except-in", "prefix-in", "rename-in", "combine-in",
  "for-syntax", "for-template", "for-label",
  "all-defined-out", "all-from-out", "rename-out", "except-out",
  "prefix-out", "struct-out", "contract-out", "combine-out", "protect-out",
  "match", "match*", "match-define", "match-let", "match-let*",
  "match-letrec", "match-lambda", "match-lambda*", "match-lambda**",
  "parameterize", "parameterize*", "with-handlers", "with-handlers*",
  "delay", "lazy", "delay/name", "thunk", "thunk*",
  "class", "class*", "mixin", "interface", "interface*", "new", "send",
  "send*", "send/apply", "get-field", "set-field!", "field", "init",
  "init-field", "inherit", "inherit-field", "super", "super-new", "this",
  "public", "private", "override", "augment",
  "assert", "time", "case-λ", "for/async",
];

// Common procedures from racket/base, racket/list, racket/string,
// racket/math, racket/function and racket/contract.
const BUILT_INS = [
  // Pairs and lists
  "cons", "car", "cdr", "caar", "cadr", "cdar", "cddr", "caddr", "cdddr",
  "cadddr", "list", "list*", "build-list", "length", "list-ref",
  "list-tail", "append", "reverse", "map", "andmap", "ormap", "for-each",
  "foldl", "foldr", "filter", "remove", "remq", "remv", "remove*",
  "sort", "member", "memq", "memv", "memf", "assoc", "assq", "assv",
  "assf", "findf", "first", "second", "third", "fourth", "fifth", "last",
  "rest", "last-pair", "empty?", "cons?", "make-list", "list-set",
  "list-update", "index-of", "indexes-of", "take", "drop", "take-right",
  "drop-right", "split-at", "takef", "dropf", "splitf-at", "add-between",
  "append*", "flatten", "check-duplicates", "remove-duplicates",
  "filter-map", "count", "partition", "range", "inclusive-range",
  "append-map", "filter-not", "shuffle", "combinations", "permutations",
  "in-combinations", "in-permutations", "argmin", "argmax", "group-by",
  "cartesian-product", "list-prefix?", "make-string", "apply",
  // Numbers
  "+", "-", "*", "/", "=", "<", ">", "<=", ">=", "abs", "max", "min",
  "add1", "sub1", "quotient", "remainder", "modulo", "quotient/remainder",
  "gcd", "lcm", "expt", "exp", "log", "sqrt", "integer-sqrt", "sqr",
  "floor", "ceiling", "round", "truncate", "exact-round", "exact-floor",
  "exact-ceiling", "exact-truncate", "exact->inexact", "inexact->exact",
  "exact", "inexact", "numerator", "denominator", "number->string",
  "string->number", "zero?", "positive?", "negative?", "even?", "odd?",
  "number?", "integer?", "exact-integer?", "exact-nonnegative-integer?",
  "exact-positive-integer?", "natural?", "rational?", "real?", "complex?",
  "exact?", "inexact?", "nan?", "infinite?", "sin", "cos", "tan", "asin",
  "acos", "atan", "pi", "random", "bitwise-and", "bitwise-ior",
  "bitwise-xor", "bitwise-not", "bitwise-bit-set?", "arithmetic-shift",
  "integer-length", "order-of-magnitude",
  // Booleans and equality
  "not", "equal?", "eqv?", "eq?", "boolean?", "null?", "pair?", "list?",
  "procedure?", "symbol?", "string?", "char?", "vector?", "hash?", "void?",
  "void", "identity", "const", "curry", "curryr", "compose", "compose1",
  "negate", "conjoin", "disjoin", "values", "call-with-values",
  "call/cc", "call-with-current-continuation", "call/ec", "dynamic-wind",
  "implies", "xor", "nand", "nor",
  // Strings, characters and symbols
  "string", "string-length", "string-ref", "substring", "string-append",
  "string-append*", "string-join", "string-split", "string-trim",
  "string-upcase", "string-downcase", "string-titlecase", "string-foldcase",
  "string-replace", "string-prefix?", "string-suffix?", "string-contains?",
  "string->list", "list->string", "string->symbol", "symbol->string",
  "string->keyword", "keyword->string", "string-copy", "string-set!",
  "string-fill!", "build-string", "string=?", "string<?", "string>?",
  "string<=?", "string>=?", "string-ci=?", "string-ci<?", "non-empty-string?",
  "string-normalize-spaces", "string->bytes/utf-8", "bytes->string/utf-8",
  "char->integer", "integer->char", "char-upcase", "char-downcase",
  "char-alphabetic?", "char-numeric?", "char-whitespace?",
  "char-upper-case?", "char-lower-case?", "char-punctuation?", "char=?",
  "char<?", "char>?", "char<=?", "char>=?", "char-ci=?",
  "symbol<?", "gensym", "format", "printf", "fprintf", "eprintf",
  "display", "displayln", "write", "writeln", "print", "println", "newline",
  "~a", "~s", "~v", "~r", "~e", "read-line", "read", "read-char",
  "with-output-to-string", "with-input-from-string", "open-input-string",
  "open-output-string", "get-output-string", "current-output-port",
  "current-input-port", "current-error-port",
  "regexp", "pregexp", "regexp-match", "regexp-match*", "regexp-match?",
  "regexp-match-exact?", "regexp-match-positions", "regexp-replace",
  "regexp-replace*", "regexp-split", "regexp-quote",
  // Vectors, hashes, sets and sequences
  "vector", "make-vector", "build-vector", "vector-ref", "vector-set!",
  "vector-length", "vector->list", "list->vector", "vector-map",
  "vector-map!", "vector-fill!", "vector-copy", "vector-append",
  "vector-member", "vector-memq", "vector-count", "vector-filter",
  "vector-argmin", "vector-argmax", "vector-sort", "vector-sort!",
  "vector->immutable-vector", "vector-take", "vector-drop",
  "hash", "hasheq", "hasheqv", "make-hash", "make-hasheq", "make-hasheqv",
  "make-immutable-hash", "hash-ref", "hash-ref!", "hash-set", "hash-set!",
  "hash-set*", "hash-update", "hash-update!", "hash-remove",
  "hash-remove!", "hash-has-key?", "hash-keys", "hash-values",
  "hash->list", "hash-count", "hash-map", "hash-for-each", "hash-empty?",
  "hash-union", "hash-union!", "hash-copy", "hash-clear!",
  "set", "seteq", "list->set", "set->list", "set-member?", "set-add",
  "set-remove", "set-union", "set-intersect", "set-subtract", "set-count",
  "subset?", "set-empty?", "mutable-set", "set-add!",
  "in-range", "in-inclusive-range", "in-naturals", "in-list", "in-vector",
  "in-string", "in-hash", "in-hash-keys", "in-hash-values",
  "in-hash-pairs", "in-set", "in-value", "in-indexed", "in-cycle",
  "in-parallel", "in-sequences", "in-producer", "in-port", "in-lines",
  "in-bytes", "in-stream", "in-slice", "sequence->list", "sequence->stream",
  "stream", "stream-cons", "stream-first", "stream-rest", "stream-empty?",
  "stream->list", "box", "unbox", "set-box!",
  // Files, threads and dates
  "file->string", "file->lines", "file->list", "display-to-file",
  "write-to-file", "display-lines-to-file", "file-exists?",
  "with-input-from-file", "with-output-to-file", "open-input-file",
  "open-output-file", "close-input-port", "close-output-port",
  "thread", "thread-wait", "sleep", "make-semaphore", "semaphore-post",
  "semaphore-wait", "channel-get", "channel-put", "make-channel",
  "current-seconds", "current-milliseconds", "current-inexact-milliseconds",
  "seconds->date", "find-seconds", "date->seconds",
  // Errors and contracts
  "error", "raise", "raise-argument-error", "raise-user-error",
  "raise-arguments-error", "exn:fail?", "exn:fail:contract?",
  "exn-message", "exn?", "make-parameter", "->", "->*", "->i", "any/c",
  "none/c", "or/c", "and/c", "not/c", "listof", "non-empty-listof",
  "vectorof", "hash/c", "cons/c", "list/c", "one-of/c", "between/c",
  "natural-number/c", "integer-in", "real-in", "string-len/c",
  "parameter/c", "procedure-arity-includes/c", "any", "struct/c",
];

const LITERALS = ["true", "false", "null", "empty", "eof", "+inf.0", "-inf.0", "+nan.0", "-nan.0"];

// Any run of characters that is not whitespace, a bracket, a quote or one
// of Racket's other delimiters. `#` may appear inside a name, but not at its
// start, where it begins a special form such as `#t` or `#:key`.
const IDENT_RE = /[^\s()[\]{}",'`;#|\\][^\s()[\]{}",'`;|\\]*/;

// Numbers, booleans and characters must end at a delimiter, so that `#true`
// isn't read as `#t` followed by `rue`, and `1+` isn't read as a number.
const DELIMITER = /(?=[\s()[\]{}",'`;]|$)/.source;

export default function (hljs: HLJSApi): Language {
  const regex = hljs.regex;

  const KEYWORDS_DICT = {
    $pattern: IDENT_RE,
    keyword: KEYWORDS,
    built_in: BUILT_INS,
    literal: LITERALS,
  };

  const LANG_LINE: Mode = {
    scope: "meta",
    begin: /#(?:lang|reader)\b/,
    end: /$/,
  };

  const BOOLEAN: Mode = {
    scope: "literal",
    begin: regex.concat(/#(?:true|false|t|f|T|F)/, DELIMITER),
  };

  const CHARACTER: Mode = {
    scope: "string",
    begin: regex.concat(
      /#\\/,
      regex.either(
        regex.concat(
          /(?:null|nul|backspace|tab|newline|linefeed|vtab|page|return|space|rubout|delete)/,
          DELIMITER,
        ),
        /u[0-9a-fA-F]{1,4}/,
        /U[0-9a-fA-F]{1,8}/,
        /[0-7]{3}/,
        /[\s\S]/,
      ),
    ),
  };

  const NUMBER: Mode = {
    scope: "number",
    relevance: 0,
    variants: [
      // Decimals, exponents, fractions and complex numbers, with an
      // optional exactness prefix such as `#e`.
      {
        begin: regex.concat(
          /(?:#[eEiI])?(?:#[dD])?/,
          /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:\/\d+)?/,
          /(?:[+-](?:\d+(?:\.\d*)?|\.\d+)?(?:\/\d+)?i)?/,
          DELIMITER,
        ),
      },
      { begin: regex.concat(/[+-](?:inf|nan)\.[0ft]/, DELIMITER) },
      { begin: regex.concat(/(?:#[eEiI])?#[xX][+-]?[0-9a-fA-F]+(?:\/[0-9a-fA-F]+)?/, DELIMITER) },
      { begin: regex.concat(/(?:#[eEiI])?#[oO][+-]?[0-7]+(?:\/[0-7]+)?/, DELIMITER) },
      { begin: regex.concat(/(?:#[eEiI])?#[bB][+-]?[01]+(?:\/[01]+)?/, DELIMITER) },
    ],
  };

  const STRING: Mode = {
    scope: "string",
    variants: [
      // Strings, and byte strings such as #"bytes"
      { begin: /#?"/, end: /"/ },
    ],
    contains: [hljs.BACKSLASH_ESCAPE],
  };

  const REGULAR_EXPRESSION: Mode = {
    scope: "regexp",
    begin: /#[rp]x#?"/,
    end: /"/,
    contains: [hljs.BACKSLASH_ESCAPE],
  };

  // `#:key` names a keyword argument.
  const KEYWORD_ARGUMENT: Mode = {
    scope: "attr",
    begin: regex.concat(/#:/, IDENT_RE),
    relevance: 10,
  };

  const NESTED_COMMENT: Mode = hljs.COMMENT(/#\|/, /\|#/, { contains: ["self"] });

  // `#;` comments out the next datum, which may be a whole list.
  const DATUM_COMMENT_LIST: Mode = {
    variants: [
      { begin: /\(/, end: /\)/ },
      { begin: /\[/, end: /\]/ },
      { begin: /\{/, end: /\}/ },
    ],
    contains: ["self", STRING],
  };

  const DATUM_COMMENT: Mode = {
    scope: "comment",
    variants: [
      { begin: /#;\s*\(/, end: /\)/ },
      { begin: /#;\s*\[/, end: /\]/ },
      { begin: /#;\s*\{/, end: /\}/ },
      { begin: regex.concat(/#;\s*/, IDENT_RE) },
    ],
    contains: [DATUM_COMMENT_LIST, STRING],
  };

  const COMMENTS: Mode[] = [
    hljs.COMMENT(/;/, /$/, { relevance: 0 }),
    NESTED_COMMENT,
    DATUM_COMMENT,
  ];

  const IDENT: Mode = {
    begin: IDENT_RE,
    keywords: { $pattern: IDENT_RE, literal: LITERALS },
    relevance: 0,
  };

  const QUOTED_IDENT: Mode = {
    scope: "symbol",
    begin: regex.concat(/(?:'|#')/, IDENT_RE),
  };

  // Lists inside a quote, and vectors such as `#(1 2 3)`, are data, so their
  // first element isn't a call. A quasiquoted list can switch back to code
  // with `,` or `,@`.
  const DATA: Mode[] = [];
  const dataLists = (prefix: RegExp | string): Mode[] =>
    [[/\(/, /\)/], [/\[/, /\]/], [/\{/, /\}/]].map(([open, close]) => ({
      begin: regex.concat(prefix, open),
      end: close,
      contains: DATA,
    }));

  // `#hash(("a" . 1))` and its `#hasheq` and `#hasheqv` variants
  const HASH: Mode = {
    begin: [/'?/, /#hash(?:eqv|eq|alw)?/, /\(/],
    beginScope: { 2: "literal" },
    end: /\)/,
    contains: DATA,
  };

  const QUOTE_PREFIX = /(?:'|`|#'|#`)/;
  const VECTOR_PREFIX = /#(?:s|&)?/;

  const BODY: Mode = {
    endsWithParent: true,
    relevance: 0,
  };

  const NAME: Mode = {
    scope: "name",
    relevance: 0,
    begin: IDENT_RE,
    keywords: KEYWORDS_DICT,
  };

  // In Racket, square brackets mostly hold bindings and clauses, such as
  // `[x 1]` in a `let` or `[else 0]` in a `cond`, so their first element is
  // only highlighted when it is a keyword.
  const CLAUSE_HEAD: Mode = {
    relevance: 0,
    begin: IDENT_RE,
    keywords: KEYWORDS_DICT,
  };

  // `(lambda (x y) ...)`: the parameters are not a call.
  const LAMBDA: Mode = {
    begin: /(?:lambda|λ)(?=\s*[([])/,
    beginScope: "keyword",
    endsWithParent: true,
    contains: [
      {
        endsParent: true,
        variants: [
          { begin: /\(/, end: /\)/ },
          { begin: /\[/, end: /\]/ },
        ],
        contains: [KEYWORD_ARGUMENT, BODY],
      },
    ],
  };

  // `(define (name args) ...)` and its variants, such as `define/contract`.
  const DEFINE_FUNCTION: Mode = {
    begin: [
      /define(?:\/[a-z-]+|-syntax-rule)?/,
      /\s+/,
      /\(/,
      /\s*/,
      IDENT_RE,
    ],
    beginScope: { 1: "keyword", 5: "title.function" },
    end: /\)/,
    contains: [BODY],
  };

  // `(struct name parent (field ...) ...)`: the fields are not a call.
  const STRUCT: Mode = {
    begin: [/struct|define-struct/, /\s+/, IDENT_RE],
    beginScope: { 1: "keyword", 3: "title.class" },
    endsWithParent: true,
    contains: [
      {
        begin: /\(/,
        end: /\)/,
        endsParent: true,
        contains: [BODY],
      },
      IDENT,
    ],
  };

  const LIST: Mode = {
    variants: [
      { begin: /\(/, end: /\)/ },
      { begin: /\{/, end: /\}/ },
    ],
    // NUMBER comes before NAME so that `(1 3 5)`, a list of `case` values,
    // doesn't show `1` as a call.
    contains: [DEFINE_FUNCTION, STRUCT, LAMBDA, NUMBER, NAME, BODY],
  };

  const CLAUSE: Mode = {
    begin: /\[/,
    end: /\]/,
    contains: [CLAUSE_HEAD, BODY],
  };

  // `,(expr)` inside a quasiquoted list is code again.
  const UNQUOTED_LIST: Mode = {
    variants: [
      { begin: /#?,@?\(/, end: /\)/ },
      { begin: /#?,@?\{/, end: /\}/ },
    ],
    contains: LIST.contains,
  };

  const UNQUOTED_CLAUSE: Mode = {
    begin: /#?,@?\[/,
    end: /\]/,
    contains: CLAUSE.contains,
  };

  const UNQUOTED_IDENT: Mode = {
    begin: regex.concat(/#?,@?/, IDENT_RE),
    relevance: 0,
  };

  const ATOMS: Mode[] = [
    LANG_LINE,
    BOOLEAN,
    CHARACTER,
    REGULAR_EXPRESSION,
    STRING,
    KEYWORD_ARGUMENT,
    NUMBER,
    ...COMMENTS,
  ];

  DATA.push(
    ...ATOMS,
    UNQUOTED_LIST,
    UNQUOTED_CLAUSE,
    UNQUOTED_IDENT,
    HASH,
    ...dataLists(regex.concat(regex.optional(QUOTE_PREFIX), regex.optional(VECTOR_PREFIX))),
    QUOTED_IDENT,
    IDENT,
  );

  BODY.contains = [
    ...ATOMS,
    HASH,
    ...dataLists(regex.either(regex.concat(QUOTE_PREFIX, regex.optional(VECTOR_PREFIX)), VECTOR_PREFIX)),
    QUOTED_IDENT,
    IDENT,
    LIST,
    CLAUSE,
  ];

  return {
    name: "Racket",
    aliases: ["rkt"],
    contains: [hljs.SHEBANG(), ...(BODY.contains as Mode[])],
  };
}
