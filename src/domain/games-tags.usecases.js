//@ts-check
import {
  fetchBrowsePageAllDirectories,
  sortDict,
} from "../twitch/twtich.service.js";

export async function getTopGamesByTagIds(task) {
  if (!Array.isArray(task?.tagIds)) {
    console.log(`tagIds is missing`);
    return undefined;
  }

  const res = await fetchBrowsePageAllDirectories(
    undefined,
    100,
    sortDict.VIEWER_COUNT,
    task.tagIds
  );

  let topGames = [];
  if (Array.isArray(res?.data)) {
    const { data, errors } = res.data[0];

    if (errors) {
      const message = errors.map((err) => err.message).join(". ");
      throw Error(message);
    }

    topGames = data.directoriesWithTags.edges.map((edge) => edge.node.name);
  }

  return topGames;
}

export async function getAllGamesByTagIds(task) {
  if (!Array.isArray(task?.tagIds)) {
    console.log(`tagIds is missing`);
    return undefined;
  }

  let gamesByTags = [];

  let edgesTotalCount = 0;
  let cursor;
  let hasNextPage = true;

  const forCondition = (pageNumber, hasNextPage) => {
    if (task?.maxPageNumber) {
      return pageNumber <= task.maxPageNumber && hasNextPage;
    }
    return hasNextPage;
  };
  for (
    let pageNumber = 1;
    forCondition(pageNumber, hasNextPage);
    pageNumber++
  ) {
    console.log(`Page ${pageNumber}`);

    const res = await fetchBrowsePageAllDirectories(
      cursor,
      1000,
      sortDict.RELEVANCE,
      task.tagIds
    );

    if (Array.isArray(res?.data)) {
      const { data, errors } = res.data[0];

      if (errors) {
        const message = errors.map((err) => err.message).join(". ");
        throw Error(message);
      }

      const { pageInfo, edges } = data.directoriesWithTags;
      hasNextPage = pageInfo.hasNextPage;

      if (hasNextPage) {
        cursor = edges.at(-1).cursor;
      } else {
        console.log("Last page");
      }

      edgesTotalCount += edges.length;
      gamesByTags = gamesByTags.concat(
        data.directoriesWithTags.edges.map((edge) => edge.node.name)
      );
    }
  }

  console.log("Total categories parsed: ", edgesTotalCount);
  return gamesByTags;
}
