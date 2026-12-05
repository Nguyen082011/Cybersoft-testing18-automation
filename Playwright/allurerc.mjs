import { defineConfig } from "allure";

export default defineConfig({
  name: "Testing 18Automation Report",
  output: "./allure-report",
  historyPath: "./allure-history.jsonl",

  plugins: {
    awesome: {
      options: {
        reportName: "Testing18 Automation Report",
        reportLanguage: "en",
        theme: "dark",
        groupBy: ["epic", "feature", "story"],
        // groupBy: ["Suite1","Suite2", "Suite3"]
        // allure 2 và allure 3 khác nhau: cho phép chủ động cấu hình phân nhóm test qua groupBy theo suite hay epic.
      },
    },
  },
});