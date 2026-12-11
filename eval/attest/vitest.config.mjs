// vitest.config.mjs — cấu hình chạy riêng bộ eval attest (không đụng node --test của repo).
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["eval/attest/**/*.spec.mjs"],
    environment: "node",
    // globalSetup attest: đảm bảo engine có sẵn trước test (đã cache tại ~/.attest)
    globalSetup: ["@attest-ai/vitest/setup"],
    testTimeout: 120_000,
    hookTimeout: 120_000,
    reporters: ["default"],
    // Không chạy song song worker nặng — cài harness tốn I/O, fixture nhỏ.
    fileParallelism: false,
  },
});
