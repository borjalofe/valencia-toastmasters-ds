# Components table

Open table of the components reviewed in Storybook. Each component issue adds its own row; M1-13 adds `button` and later milestones fill the rest. Columns: the story slug, the `packages/ui` primitive, its variants, the tokens it consumes and the test suites that cover it.

| slug     | primitivo                      | variantes                                                                                                          | tokens                                                                                                                                                             | suites             |
| -------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| `button` | `@radix-ui/react-slot` con CVA | `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`; tallas `default`, `sm`, `lg`, `icon`; `asChild` | `--primary`, `--primary-foreground`, `--primary-hover`, `--destructive`, `--secondary`, `--accent`, `--background`, `--foreground`, `--border`, `--link`, `--ring` | vitest, playwright |
