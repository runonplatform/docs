# Mintlify Starter Kit

Use the starter kit to get your docs deployed and ready to customize.

Click the green **Use this template** button at the top of this repo to copy the Mintlify starter kit. The starter kit contains examples with

- Guide pages
- Navigation
- Customizations
- API reference pages
- Use of popular components

**[Follow the full quickstart guide](https://starter.mintlify.com/quickstart)**

## AI-assisted writing

Set up your AI coding tool to work with Mintlify:

```bash
npx skills add https://mintlify.com/docs
```

This command installs Mintlify's documentation skill for your configured AI tools like Claude Code, Cursor, Windsurf, and others. The skill includes component reference, writing standards, and workflow guidance.

See the guides for [Claude Code](https://www.mintlify.com/docs/guides/claude-code), [Codex](https://www.mintlify.com/docs/guides/codex), [Cursor](https://www.mintlify.com/docs/guides/cursor), and [Devin Desktop](https://www.mintlify.com/docs/guides/devin-desktop) for tool-specific setup.

## Development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint) to preview your documentation changes locally. To install, use the following command:

```
npm i -g mint
```

Run the following command at the root of your documentation, where your `docs.json` is located:

```
mint dev
```

View your local preview at `http://localhost:3000`.

## Publishing changes

Install our GitHub app from your [dashboard](https://dashboard.mintlify.com/settings/organization/github-app) to propagate changes from your repo to your deployment. Changes are deployed to production automatically after pushing to the default branch.

## Need help?

### Troubleshooting

- If your dev environment isn't running: Run `mint update` to ensure you have the most recent version of the CLI.
- If a page loads as a 404: Make sure you are running in a folder with a valid `docs.json`.

### Resources
- [Mintlify documentation](https://mintlify.com/docs)

## Refresh the Platform API reference

The [API reference](https://runonplatform.com/docs/api-reference/overview) uses the Mintlify site’s `/docs` base path. Keep page paths relative to the site root in `docs.json`.

Mintlify generates endpoint pages from `api-reference/openapi.json`. After an API change, run these commands from this repository with the updated dashboard running locally.

```sh
node scripts/sync-openapi.mjs http://localhost:5173
mint validate
mint broken-links
```

To work offline, replace the URL with the path to a local OpenAPI JSON export. The script builds the API reference groups in `docs.json` from each operation’s `x-navigation` labels and preserves the authored guides. Omit the URL to fetch the deployed schema from `https://app.runonplatform.com`. The script uses the public schema and keeps the production API address in examples. Review the generated diff and include it in the docs release. Edit the route definitions in the dashboard to change endpoint content.
