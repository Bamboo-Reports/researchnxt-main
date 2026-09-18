import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      // Tooling scripts vendored into the repo — not our source.
      ".agents/**",
      ".claude/**",
      // InDesign HTML exports served as static files — generated, not ours.
      "public/resources/reports-whitepapers/*/report/**",
    ],
  },
];

export default eslintConfig;
