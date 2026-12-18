AMOC IN FOCUS FLIPBOOK - TEST PACKAGE
Version: {{VERSION}}

The FlipBook is a small static website: HTML, CSS, JavaScript, images and
fonts. It needs no database, no build step and no server-side code.


WHAT IS IN THE ZIP

  amoc-flipbook/     the FlipBook itself. Upload this folder.
  embed-test.html    optional: a sample page that shows the FlipBook in a frame.
  README.txt         this file. It does not need to be uploaded.


PLEASE NOTE: THIS IS A DRAFT

The text and figures are not final. Please put the test on a staging server or
behind a password, and do not link to it publicly. The page asks search engines
not to list it, but anyone who has the address can open it.

These gaps are known and are not errors:
  - "xxxxx" in place of text that is still to be written
  - a dashed "figure x" box on page 8
  - page 22, which is empty


1. PUT IT ONLINE

  1. Unzip the package.
  2. Copy the whole folder "amoc-flipbook" to the web server, for example into
     the web root of the site. Keep the files and subfolders as they are.
  3. Open https://YOUR-SITE/amoc-flipbook/ (with the slash at the end).

You can rename the folder; all links inside it are relative.

In a CMS such as Drupal or WordPress, copy the folder to the server directly
(SFTP or file manager). The media library will usually refuse .html and .js
files.


2. LINK TO IT, OR SHOW IT INSIDE A PAGE

Recommended: link to the FlipBook from a page of your site, so that it fills
the browser window. This gives the largest pages and works best on phones.

Alternatively, show it in a frame:

  <iframe src="/amoc-flipbook/"
          title="AMOC in Focus, interactive FlipBook"
          allow="fullscreen"
          style="display:block; width:100%; height:90vh; min-height:760px; border:0;">
  </iframe>

  - Two facing pages need a frame at least 960 px wide and 760 px high.
    A narrower frame shows one page at a time. A lower frame, or one under
    640 px wide, shows a scrolling view instead of page turns.
  - Without allow="fullscreen" the full-screen button is hidden.
  - Some CMS text editors remove <iframe> code. A text format that allows it
    is then needed.
  - If your site limits framing (X-Frame-Options: SAMEORIGIN or the CSP rule
    frame-ancestors 'self'), host the folder on the same domain as the page
    that shows it.

To try the frame, upload embed-test.html next to the folder and open it.


3. WHAT TO CHECK

  [ ] The cover appears, with the lettering in Open Sans and four logos
  [ ] The arrows, the arrow keys and (on a tablet) a swipe turn the pages
  [ ] The chapter names at the top jump to the right chapter
  [ ] A click on a figure enlarges it
  [ ] The four buttons at the bottom right work (all pages, zoom out,
      zoom in, full screen)
  [ ] The buttons on pages 6, 18 and 21 change the text below them
  [ ] On a phone, the book becomes a page that scrolls
  [ ] It works in the browsers you support


4. TECHNICAL DETAILS

  - Size: {{FILES}} files, {{SIZE}} in total.
  - Outside requests: none. The fonts are included.
  - Cookies, browser storage, tracking, forms: none.
  - File types the server must deliver correctly: .html .css .js .png .txt
    .webp (image/webp) and .woff2 (font/woff2).
  - Content Security Policy: works with
      default-src 'self'; style-src 'self' 'unsafe-inline'
    Inline styles are needed for the layout; inline scripts are not used.
  - Direct link to a page: add #p and the number, e.g. /amoc-flipbook/#p9
  - Updates: replace the whole folder rather than single files, then reload
    without the cache (Ctrl+F5, or Cmd+Shift+R on a Mac).
  - To remove it, delete the folder. Nothing is stored anywhere else.


5. FEEDBACK

When you report a problem, these details help: the version at the top of this
file, the browser and device, the address of the page, and a screenshot.

Open Sans is included under the SIL Open Font License
(amoc-flipbook/fonts/OFL-open-sans.txt).
