//@ts-check
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const task = require("../task.json");
import { delegateTask } from "./main.controller.js";
import { writeFileSync } from "fs";
import { closeCH, connectToCH } from "./core/database/clickhouse.service.js";

await connectToCH();

const result = await delegateTask(task);
if (!result) {
  console.log("result is undefined");
}
writeFileSync(
  "result.json",
  JSON.stringify({
    result,
    createdAt: new Date().toLocaleTimeString("ru-RU", {
      timeZone: "Europe/Moscow", // Московский часовой пояс
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      fractionalSecondDigits: 3, // Для отображения миллисекунд
      hour12: false, // 24-часовой формат
    }),
  }),
  { encoding: "utf-8" }
);

await closeCH();
