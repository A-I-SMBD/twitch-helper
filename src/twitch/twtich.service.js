//@ts-check
import axios from "axios";
import { sleep } from "../core/sleep.js";
import "dotenv/config";

const graphQLUrl = "https://gql.twitch.tv/gql";
const clientIntegrity = process.env.TWITCH_CLIENT_INTEGRITY;
export const sortDict = {
  VIEWER_COUNT: "VIEWER_COUNT",
  RELEVANCE: "RELEVANCE",
};

export async function fetchBrowsePageAllDirectories(
  cursor,
  limit = 30,
  sort = "VIEWER_COUNT",
  tagIds = []
) {
  const res = await axios
    .post(
      graphQLUrl,
      [
        {
          operationName: "BrowsePage_AllDirectories",
          variables: {
            cursor,
            limit,
            options: {
              recommendationsContext: { platform: "web" },
              requestID: "JIRA-VXP-2397",
              sort,
              tags: tagIds,
            },
          },
          extensions: {
            persistedQuery: {
              version: 1,
              sha256Hash:
                "2f67f71ba89f3c0ed26a141ec00da1defecb2303595f5cda4298169549783d9e",
            },
          },
        },
      ],
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0",
          Accept: "*/*",
          "Accept-Language": "ru-RU",
          "Client-Id": "kimne78kx3ncx6brgo4mv6wki5h1ko",
          "X-Device-Id": "0y4yLO2dVwLqAfhl20hmLw3QT8fN3Rxx",
          "Client-Version": "5f1f8be6-9672-4d75-a50d-187e52f24e37",
          "Client-Session-Id": "4f909ecb3a8b0fb7",
          Authorization: "OAuth xzx1elq17243qputrigi50jjknx4g1",
          "Client-Integrity": clientIntegrity,
          "Content-Type": "text/plain;charset=UTF-8",
          "Sec-GPC": "1",
          "Sec-Fetch-Dest": "empty",
          "Sec-Fetch-Mode": "cors",
          "Sec-Fetch-Site": "same-site",
          Priority: "u=4",
          Pragma: "no-cache",
          "Cache-Control": "no-cache",
        },
      }
    )
    .catch((err) => {
      console.log(err);
      return undefined;
    });

  await sleep(1000);
  return res;
}

export async function fetchSearchResultsPageSearchResults() {
  const res = await axios
    .post(graphQLUrl, [
      {
        operationName: "SearchResultsPage_SearchResults",
        variables: {
          platform: "web",
          query: "Боевики",
          options: {
            targets: [{ index: "GAME" }],
            shouldSkipDiscoveryControl: false,
          },
          requestID: "a9eb0614-f374-4157-a8f4-09ab7d673e6f",
          includeIsDJ: true,
        },
        extensions: {
          persistedQuery: {
            version: 1,
            sha256Hash:
              "f6c2575aee4418e8a616e03364d8bcdbf0b10a5c87b59f523569dacc963e8da5",
          },
        },
      },
    ])
    .catch((err) => {
      console.log(err);
      return undefined;
    });

  await sleep(1000);
  return res;
}
