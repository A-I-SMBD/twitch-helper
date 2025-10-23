import { createClient } from "@clickhouse/client";
import "dotenv/config";

const client =
  process.env.CH_ACTIVATE === "true"
    ? createClient({
        /* configuration */
        url: "http://localhost:18123",
        database: "twitch_helper",
      })
    : undefined;

export async function connectToCH() {
  console.log(`ClickHouse Ping:`, await client?.ping());
}
export async function closeCH() {
  await client?.close();
  console.log(`ClickHouse Close Ping:`, await client?.ping());
}

export async function createTag(tag) {
  return client?.command({
    query: `
      INSERT INTO tags (id, name)
      SELECT '${tag.id}', '${tag.tagName}'
      WHERE NOT EXISTS (SELECT 1 FROM tags WHERE id = '${tag.id}');
    `,
  });
}

export async function insertTagViewersCountMetric(
  tagId,
  viewersCount,
  parsedAtTime
) {
  return client?.command({
    query: `
      INSERT INTO tags_viewers_count (tagId, viewers_count, viewers_count_max_state, parsed_at)
      SELECT '${tagId}', toUInt32(${viewersCount}), maxState(toUInt32(${viewersCount})), toDateTime(${parsedAtTime}, 'UTC')
    `,
  });
}
