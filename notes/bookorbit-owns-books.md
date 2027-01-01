---
name: bookorbit-owns-books
description: BookOrbit is the main reader and writer of the ebook library; Jellyfin is just another reader
devices: laptop
kind: fact
---

Ben decided (2026-12-05) that BookOrbit manages all books in /srv/media/books: uploads, renames, metadata. Jellyfin is only an optional reader. The library mount is writable for this. The Kobo syncs via BookOrbit on the home network, port 3000.

**Why:** he wants one place for book management, including uploading in BookOrbit.
**How to apply:** don't make the books folder read-only again or protect it on Jellyfin's behalf. Send book changes through BookOrbit.
