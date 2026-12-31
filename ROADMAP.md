# Roadmap

One line per item. The issues carry the detail; this file is the state of the site.

## What is built

- **A hub at `/buat`** linking three pages, with the talk page it came from named as the origin. Issue #1.
- **`/buat/python`**: the PyJogja lightning talk, "Python Bisa Buat Apa?", carried over word for word, same cards and same links. Issue #3.
- **`/buat/jvm`**: Developer, Researcher, AI Builder, Visual Novel & Creative across Java, Kotlin, Scala, Clojure and Groovy. Issue #4.
- **`/buat/linux`**: Developer, Server and infra, Researcher, Creative. Issue #5.
- **Served from this repository at `vanipy.com/buat/`**, with the old `buat/` folder removed from `irvan-putra.github.io` so there is one copy. Issue #2.

- **MIT license**, copyright line with his name and the year, and the README points at it. Issue #6.
- **Pages respond to the viewport**: the forced 1400 px width is gone and the cards stack below 900 px, so a phone gets the page at its own width. Issue #7.

- **Each page links to itself** under its heading, with the text matching, while the hub points at itself and the top nav reaches all four. Issue #8.

- **vnproject.id only on the Python page**: the JVM page no longer lists it, and nothing replaced it. Issue #9.

- **JVM page has four cards**, the fourth framed as Creative: the visual-novel wording came out and the rows stayed, because none of them is visual-novel-only. Issues #10 and #11.

- **JVM Indonesia sits at the top** of the JVM page, under the address line, in the page's own muted style, and appears once. Issue #12.

- **Each page names its own community**: JVM Indonesia, Python Indonesia and Jakarta Linux Users Group, one muted line under the address line with the group's own Telegram link. Issues #12 and #13.

- **Python page from feedback**: an ORM row (SQLModel, SQLAlchemy) and an AutoML row (AutoGluon, FLAML, AutoKeras, TPOT), with TensorFlow added to Deep learning. Issues #14 and #15.

- **Python page, Developer card**: a Database migration row (Alembic) and a CLI row (Typer and Click, since Typer is built on Click). Issue #16.

- **Python page, Researcher card**: Polars added to the Analyze row. Issue #17.

- **Python page, AI Builder card**: DeepSeek-OCR 2 added to the Computer vision row, under its published name. Issue #18.

- **Python page, Researcher card**: PyExcel added to Clean & explore data, for reading xls, xlsx, ods and csv through one API. Issue #19.

- **Python page, Developer card**: Anvil added to Frontend web after Reflex, hosted and full-stack, without the external-platform asterisk since that star means something else. Issue #20.

- **JVM page from feedback**: JMeter in Testing, Kafka named in Data pipelines, and four new rows - Security & identity (Keycloak, Spring Security, Shiro, Bouncy Castle, ZAP), CI (Jenkins, GoCD), Logging, Metrics & monitoring, Tracing. Issue #21.

- **JVM page, Messaging row**: Kafka moved out of Data pipelines into a new Messaging row with RabbitMQ, ActiveMQ Artemis and Pulsar, after Endy Muhardin's note that Kafka competes with RabbitMQ. Kafka Streams stays in Data pipelines and Kafka stays in Big data. Issue #22.

## What is open

- Nothing yet. The next change starts as an issue here.

- [#23 buat: one stylesheet for the four pages](https://github.com/irvan-putra/buat/issues/23)

**The pages**

- [Buat: one stylesheet for the four pages](https://github.com/irvan-putra/buat/issues/23)

**Coverage**

- [Coverage: measure each page's theme toggle in a real browser, and close the gap](https://github.com/irvan-putra/buat/issues/24)

## What is not built

- No search across the three pages, no build step, and no shared stylesheet: each page carries its own CSS so it works alone.
- No other languages yet. A page is added when there is something real to list, not to fill the grid.
- The theme toggle is measured in a browser: `tools/coverage.mjs` loads all four pages, presses the button and checks the theme, the label and the stored choice (28 of 48 ranges today, 7 of 12 per page). The localStorage failure path, a stored value that is neither light nor dark, and the prefers-color-scheme fallback are still unmeasured. Tracked as issue #24.

Built with AI assistance. Not everything has been reviewed by Irvan.
