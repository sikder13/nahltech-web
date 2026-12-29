# Law-firm demo data (batch 1)

`firms.json` is the single source of truth for `/demo/law/[slug]/[token]`.
It is the campaign team's batch-1 list (22 firms), with `email` and
`contact_name` removed so those fields cannot be rendered. `logo_path` is the
local copy of `logo_url`.

Look up a firm by `slug` and `access_token`. The live URL is exactly
`demo_url`:

`https://nahltech.com/demo/law/<slug>/<access_token>`

A missing or wrong token, or a bare `/demo/law/<slug>`, is a 404. There is no
index of these pages.

The page renders `sample_notice`, `client_view`, `firm_view`, `brand_color`,
`logo_light_on_transparent` (light logos sit on a dark brand-colored plate),
and the local logo with a text fallback. It never renders `email` or
`contact_name`.
