# Code Review

## Project Overview
This small web application renders a list of article cards from a hard‑coded array in `js/articles.js`.

## Issues Identified
1. **Wrong DOM method** – In `js/articles.js`, line 139–140 the code uses `document.getElementById("article-list")`. The correct method is `document.querySelector('#article-list')` or the standard `getElementById` does not exist.

2. Minor CSS typo – `.article-image` uses `display: block;` instead of `block`. Should be `block`.

## Suggested Fixes
- Replace the DOM lookup with a standard selector:
  ```js
  const articleList = document.querySelector('#article-list');
  // or use getElementById if you prefer
  // const articleList = document.getElementById('article-list');
  ```
- In `css/style.css` change `.article-image` rule to:
  ```css
  .article-image {
      display: block;
  }
  ```

## Summary
With the above changes, the application should render correctly and follow best practices.
