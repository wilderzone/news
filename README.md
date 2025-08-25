# News

News and announcements from the Wilderzone.

[Website](https://wilderzone.live/#news) • [Feed](https://cdn.wilderzone.live/news/feed.json)


### Contributing
Add new posts to the [`/posts`](/posts) directory.

Each post should be a single markdown file, formatted as follows:
- **File name:** `YYYY-MM-DD - Title.md`
- **Content:**
  ```md
  ---
  id: <uuid>
  title: Title
  date: DD Month YYYY
  image: <image-file-name.webp>
  link: <optional-link>
  ---

  <content>
  ```
  _(You can generate a new `<uuid>` with `deno run get-id`)._\
  _(`<content>` is just regular markdown)._

When your post is complete, run `deno run build` to create the `feed.json` file.
