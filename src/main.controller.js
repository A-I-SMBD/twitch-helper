//@ts-check
import {
  getAllGamesByTagIds,
  getTopGamesByTagIds,
} from "./domain/games-tags.usecases.js";
import { getTopTags } from "./domain/tags.usecases.js";

const taskOperations = {
  GetTopTags: getTopTags,
  GetTopGamesByTagIds: getTopGamesByTagIds,
  GetAllGamesByTagIds: getAllGamesByTagIds,
};

export function delegateTask(task) {
  return taskOperations[task.operationName].call(undefined, task);
}
