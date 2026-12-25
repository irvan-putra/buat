# buat

What you can build with a language or a platform: one page each, plain HTML.

Live: https://vanipy.com/buat/

- [Python](https://vanipy.com/buat/python/): the PyJogja lightning talk, "Python Bisa Buat Apa?"
- [JVM](https://vanipy.com/buat/jvm/): Java, Kotlin, Scala, Clojure, Groovy
- [Linux](https://vanipy.com/buat/linux/): the machine under all of it

The roadmap is [ROADMAP.md](ROADMAP.md): one line per item, each pointing at its issue.

## How the URLs work

This repository's Pages site is served at `vanipy.com/buat/` because
`irvan-putra/irvan-putra.github.io` holds the custom domain `vanipy.com`, and
GitHub Pages serves every project repository of the account under it at
`vanipy.com/<repo>/`. Nothing is copied into the site repository: the pages
here are the only copy, and no `buat/` folder exists there any more. Issue #2.

## Editing

One self-contained file per page: its own CSS, its own theme toggle, no build
step and no shared asset to break. Edit the file, push to `main`, and Pages
publishes it. `index.html` is the hub; the three pages sit in their own folders.

## License

AGPL-3.0, see [LICENSE](LICENSE). Copyright (C) 2026 Irvan Putra.

Every page carries the AI-disclosure footer the original page had, and
[AI-DECLARATION.md](AI-DECLARATION.md) says what that means.

Built with AI assistance. Not everything has been reviewed by Irvan.
