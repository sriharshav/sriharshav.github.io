---
title: "Sample article: how to write on this blog"
description: "Articles get a title, a summary on the timeline and a page of their own."
date: 2026-12-31
draft: true
---

This is a sample article. It's marked as a draft, so you can see it while previewing but it won't be published. Delete it when you have something of your own.

## Starting a post

Run one of these in the project folder:

```bash
npm run note -- "Something short"
npm run article -- "The title of something longer"
```

Each command creates a Markdown file under `src/content`. New articles start as drafts. Remove the `draft: true` line when one is ready.

## Formatting

Posts use standard Markdown, including **bold**, [links](https://www.markdownguide.org/basic-syntax/) and tables.

> Quotations look like this.

| Type | Title | On the timeline |
| --- | --- | --- |
| Note | No | Full text |
| Article | Yes | Title and summary |

To add an image, put the file next to the post and write `![What the image shows](./photo.jpg)`.
