AMOC IN FOCUS FLIPBOOK - TEST PACKAGE
Version: {{VERSION}}

The FlipBook is a small static website: HTML, CSS, JavaScript, images and
fonts. Any plain web server can host it: no CMS, no database, no server-side
code.


WHAT IS IN THE ZIP

  amoc-flipbook/     the FlipBook itself
  README.txt         this file. It does not need to be uploaded.


PLEASE NOTE: THIS IS A DRAFT

The text and figures are not final. Please protect the new domain with a
password during the test, and do not link to it publicly. The page asks search
engines not to list it, but anyone who has the address can open it.

Please do not use this version for the public launch. A final version will
replace it, without the setting that keeps search engines away.

These gaps are known and are not errors:
  - "xxxxx" in place of text that is still to be written
  - a dashed "figure x" box on page 8
  - page 22, which is empty


1. PUT IT ONLINE ON THE NEW DOMAIN

Unzip the package, then choose one of these:

  A. The FlipBook is the home page
     Copy everything INSIDE the folder "amoc-flipbook" (index.html and the
     folders assets, css, fonts and js) into the web root of the domain.
     Open https://NEW-DOMAIN/

  B. The FlipBook is one part of a larger site
     Copy the whole folder "amoc-flipbook" into the web root.
     Open https://NEW-DOMAIN/amoc-flipbook/ (with the slash at the end).
     The folder can be renamed.

Keep the files and subfolders as they are. All links inside are relative, so
nothing needs to be edited for the domain name.

Server settings:
  - index.html is the default page of a folder
  - HTTPS is on, and http:// redirects to https://


2. OPTIONAL: SHOW IT INSIDE A PAGE OF ANOTHER SITE

A normal link to the new domain works best, above all on phones. If another
site should show the FlipBook in a frame:

  <iframe src="https://NEW-DOMAIN/"
          title="AMOC in Focus, interactive FlipBook"
          allow="fullscreen"
          style="display:block; width:100%; height:90vh; min-height:760px; border:0;">
  </iframe>

  - The new domain must allow this. It must not send the header
    X-Frame-Options, and a Content Security Policy with frame-ancestors has to
    name the other site.
  - Two facing pages need a frame about 960 px wide and 760 px high. Smaller
    frames show single pages or a scrolling view.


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
  - Direct link to a page: add #p and the number, e.g. https://NEW-DOMAIN/#p9
  - Updates: replace all files rather than single ones, then reload
    without the cache (Ctrl+F5, or Cmd+Shift+R on a Mac).
  - To remove it, delete the files. Nothing is stored anywhere else.


5. FEEDBACK

When you report a problem, these details help: the version at the top of this
file, the browser and device, the address of the page, and a screenshot.

Open Sans is included under the SIL Open Font License
(amoc-flipbook/fonts/OFL-open-sans.txt).
