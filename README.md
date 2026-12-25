# Fancy Footage Club

Free, cinema-quality stock footage loops, released monthly through 2015 by
Andrew Nater and Kevin HG. The club has closed; the library stays up so the
footage can still be downloaded and used.

A Jekyll 4 site with no other build step. With Ruby 3.3 or newer:

    bundle install
    bundle exec jekyll serve

No Ruby on a Mac that has Homebrew? Homebrew keeps one for itself, and it works
here: put `/opt/homebrew/Library/Homebrew/vendor/portable-ruby/current/bin` at
the front of `PATH` and point `GEM_HOME` at a folder of your own.

## Where things are

| | |
|---|---|
| `_posts/<month>/` | One file a loop: 60 loops and 12 sponsor spots. The date and `loop` make its file name everywhere, like `2015-12-05-create`. `clip` borrows another entry's video. |
| `_data/contributors.yml` | The artists, by number. No email addresses, on purpose. |
| `_layouts/post.html`, `js/viewer.js` | A loop's own page: the clip, the shelves round it, the keyboard. |
| `index.html`, `js/loops.js` | The home page and "Show More Loops". |
| `library/index.html` | Every loop, by month. |
| `contribute/`, `js/contribute.js` | The artists' page. Its form is there to see and switched off: the club has closed. |
| `css/_sass/` | The 2015 styles, joined and squeezed by Jekyll into `/css/main.css`. `css/style.css` is only for the 404 and thank-you pages. |
| `assets/img/small/` | The grid's pictures. The build stops if a loop has none (`_plugins/pictures.rb`). |
| `style/` | The 2015 style guide, at `/style/`. |

**The keyboard, on a loop's page:** left and right for the previous and next
loop, down to download, up for the library, space to pause. Down only downloads
where the clip fills the window.

## Hosting (2026)

Since October 2026 Kevin HG hosts the site, with Andrew's okay:

- **Site:** a Vercel project serving https://ffc.kevinhg.com and
  https://ffc.trimm.co, built with Vercel's Jekyll preset (Ruby 3.3).
- **Footage:** a Cloudflare R2 bucket at https://media.ffc.kevinhg.com/,
  set in `_config.yml` as `dlurl` (zips, `loops/`) and `asseturl` (previews,
  and posters, `website/`).

Why it moved: the site ran on Andrew's Netlify account, with footage in his
S3 bucket `fancyfootageclips`. A second bucket, `fancyfootage.club`, held the
original favicons and the 404 and thank-you pages' styles, scripts and video;
it has been deleted, so those pages were already broken. The
fancyfootage.club domain expired on 2026-10-18 and was not renewed. The
footage was copied from S3 to R2 key-for-key (272 objects), so only the two
base URLs changed. Everything the deleted bucket served now comes from this
repo or the R2 bucket, and the site's contact address is ffc@trimm.co (an alias on Kevin's mailbox).

Notes on `vercel.json`:

- The install command pins Bundler's gem folder to `vendor/bundle`, so the
  build step finds the gems whatever `GEM_HOME` Vercel sets.
- `/library/2015/03/usflag/` is served too, because Netlify lowercased that
  one URL and the real page is `/library/2015/03/USflag/`.
- Only kevinhg.com and its subdomains may show the site inside a page of theirs
  (`frame-ancestors`).

## December 2026: everything it meant to do

The design is 2015's. What changed is underneath:

- The small pictures. 66 of 72 were missing from the new bucket, so "Show More
  Loops" brought out blanks. They came back from the original one.
- The clip fills the window on a tablet and a phone held sideways too, with the
  arrows on top of it. In 2015 an iPhone couldn't play a clip inside a page.
- `/library/`, the 404 page's own clip, and two sponsor spots with the wrong
  video or none.
- Gone: Grunt, Modernizr, the icon font from another server, and the artists'
  email addresses. Artists' names lead to their own sites, or to the Internet
  Archive's 2015 copy where a site has gone.
