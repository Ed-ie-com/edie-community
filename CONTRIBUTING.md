# Contributing to Ed.ie

Thanks for helping improve Ed.ie. Bug reports, fixes and improvements are all
welcome.

## Before you start

- For anything bigger than a small fix, open an issue first so we can agree
  on the approach before you spend time on it.
- Report security problems privately to
  [support@ed-ie.com](mailto:support@ed-ie.com), not in a public issue.

## Contributor Licence Agreement

You need to sign the Ed.ie Contributor Licence Agreement (CLA) before we can
accept a contribution. When you open your first pull request, a bot asks you
to sign it. It takes a minute and covers all your future contributions.

The CLA lets the Ed.ie maintainers use your contribution both in Ed.ie
Community under the AGPL and in the hosted Ed.ie service under other terms. You keep the copyright in your work.

## How your change gets in

Ed.ie Community is published from the maintainers' main repository. When we
accept your pull request, we apply it there, and it appears here with the
next update, with you credited as a co-author. We then close your pull request
rather than merging it.

## Making a change

Follow the setup in the [README](README.md#local-development). Before you open
a pull request, check that everything passes:

```bash
npm run lint && npm run build && npm test
```

Tests sit next to their source as `*.test.ts(x)`. Please add or update tests
for any behaviour you change, and update the matching help article in
`content/help/` if users will notice the change. `AGENTS.md` describes the
project's conventions in more detail.
