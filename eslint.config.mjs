import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // 브라우저 자동화 도구의 실측·시안 스크립트 (git 도 무시한다 — .gitignore)
    ".playwright-mcp/**",
    // 참고 자료 폴더 (git 도 무시한다 — .gitignore)
    "reference/**",
  ]),
]);

export default eslintConfig;
