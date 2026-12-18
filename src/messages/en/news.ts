import type { Messages } from "..";

export const news: Messages["news"] = {
  description: "Notices, press releases and stories from LEESE.",
  metaDescription: "LEESE News · {title}",
  board: {
    tabsLabel: "News categories",
    all: "All",
    listTitle: "{label} list",
    total: "{n} posts",
    searchTotal: "{n} results",
    searchLabel: "Search news",
    searchPlaceholder: "Enter a search term",
    searchButton: "Search",
    empty: "No posts yet.",
    noResults: "No results for ‘{query}’.",
  },
  pagination: {
    label: "Pages",
    prev: "Previous page",
    next: "Next page",
    page: "Page ",
  },
  article: {
    views: "Views {n}",
    placeholder: "This post is sample data for checking the page layout.\nWrite the body in the admin page and it will appear here.",
    attachments: "Attachments",
    postNav: "Previous and next posts",
    prev: "Previous",
    next: "Next",
    noPrev: "No previous post.",
    noNext: "No next post.",
    backToList: "Back to list",
  },
  related: {
    title: "More stories",
  },
};
