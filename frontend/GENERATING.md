# Component generation

Run commands from `frontend` in a second terminal while the dev server runs.

```powershell
# Preview a catalog component without creating files.
npm run generate -- ProductFilters --type=catalog --dry-run

# Create features/catalog/components/ProductFilters/ProductFilters.tsx.
npm run generate -- ProductFilters --type=catalog

# Create a generic UI component in components/Button/Button.tsx.
npm run generate -- Button
```

The `--` forwards arguments from npm to the generator. Use `--type=catalog`
with the equals sign to select the catalog configuration. Feature-specific
components belong in their feature; the default `components/` destination is
for generic UI. Add other generator types only when those features exist.

Catalog components, types, fixtures, and calculations live in `features/catalog/`.
Use relative imports within that feature and `@/features/catalog/...` from route
files. Next.js route files remain in `app/`. Do not generate route pages with
the component generator.

Configuration lives in `generate-react-cli.json`. Components use the generator's
built-in TypeScript template. Save generated files in VSCode to apply our
four-space formatting. Add `"use client"`
when the component needs client capabilities such as state or event handlers.

Stylesheets, test stubs, Storybook stories, and lazy wrappers are disabled.
Write meaningful tests as behavior is introduced; the generator does not
replace tests or automatically add navigation links or component imports.

Create Next.js route pages manually. From `frontend`, for a new `/products` route:

```powershell
mkdir app/products
New-Item app/products/page.tsx -ItemType File
```

Write a default-exported React component in that file. If the folder or page
already exists, open the existing file instead.

After cloning on another computer, `npm ci` installs the pinned generator too.
