import config from "eslint-config-next/core-web-vitals";
const rules = [
 ...config,
 {ignores:["out/**",".next/**","next-env.d.ts","output/**",".npm-cache/**",".playwright-cli/**"]},
 // Native links navigate directly to exported HTML on any static host.
 {files:["app/**/*.tsx"],rules:{"@next/next/no-html-link-for-pages":"off"}},
];
export default rules;