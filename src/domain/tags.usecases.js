//@ts-check
import {
  createTag,
  insertTagViewersCountMetric,
} from "../core/database/clickhouse.service.js";
import {
  fetchBrowsePageAllDirectories,
  sortDict,
} from "../twitch/twtich.service.js";

export async function getTopTags(task) {
  const tagsWithViewersCount = {};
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
      sortDict.RELEVANCE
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
      edges.forEach((edge) => {
        const { tags, viewersCount, name } = edge.node;

        if (viewersCount == 0) {
          console.log(`${name} - no viewers`);
        }

        if (tags?.length) {
          tags.forEach((tag) => {
            const { tagName } = tag;
            tagsWithViewersCount[tagName]
              ? (tagsWithViewersCount[tagName].viewersCount += viewersCount)
              : (tagsWithViewersCount[tagName] = Object.assign(tag, {
                  viewersCount,
                }));
          });
        }
      });
    }
  }

  const topTags = {};
  const parsedAtTime = Date.now();
  Object.entries(tagsWithViewersCount)
    .sort((a, b) => b[1].viewersCount - a[1].viewersCount)
    .forEach((tag) => {
      createTag(tag[1]);
      insertTagViewersCountMetric(tag[1].id, tag[1].viewersCount, parsedAtTime);
      topTags[tag[0]] = tag[1];
    });

  console.log("Total categories parsed: ", edgesTotalCount);
  return topTags;
}
