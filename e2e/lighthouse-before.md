# Lighthouse "before"

The live site before the TanStack Start migration, for step 6 to compare against. Not part of
`npm run test:e2e`.

- **URL:** https://www.alexmachin.co.uk/ (Remix 1 on a Netlify Function, `master` at `e13a714`)
- **When:** 2026-12-16, 14:27–14:29 UTC
- **Tool:** Lighthouse 13.8.0, Chrome on Windows, headless
- **Command, run 5 times:**

```
npx lighthouse@13.8.0 https://www.alexmachin.co.uk/ --only-categories=performance --form-factor=mobile --chrome-flags="--headless=new"
```

Mobile form factor with Lighthouse's default simulated throttling.

| Run        | Performance | LCP (ms) | FCP (ms) | TBT (ms) | CLS   |
| ---------- | ----------- | -------- | -------- | -------- | ----- |
| 1          | 91          | 1085     | 1085     | 51       | 0     |
| 2          | 95          | 928      | 928      | 244      | 0     |
| 3          | 75          | 1324     | 1324     | 1292     | 0     |
| 4          | 91          | 1018     | 1018     | 102      | 0     |
| 5          | 99          | 1016     | 1016     | 148      | 0     |
| **Median** | **91**      | **1018** | **1018** | **148**  | **0** |

Run 3 is the outlier, driven by total blocking time. LCP equals FCP in every run, so the largest
paint is the first one. Step 6's target is performance ≥ 95 and LCP < 1.5s on the same median.
