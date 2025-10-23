//@ts-check
import {
  fetchBrowsePageAllDirectories,
  fetchSearchResultsPageSearchResults,
} from "./twtich.service.js";

export const twitchOperationNames = {
  BrowsePageAllDirectories: "BrowsePageAllDirectories",
  SearchResultsPageSearchResults: "SearchResultsPageSearchResults",
};

const operations = {
  BrowsePageAllDirectories: fetchBrowsePageAllDirectories,
  SearchResultsPageSearchResults: fetchSearchResultsPageSearchResults,
};

export function delegateTwitchOperation(operationName, ...args) {
  return operations[operationName].apply(args);
}
