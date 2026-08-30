export default {
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  minify: false,
  target: "node22",
  external: ["playwright", "playwright-core", "chromium-bidi"],
};
