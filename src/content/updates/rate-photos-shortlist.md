---
title: Rate Photos can shortlist your holiday shots
summary: Pick 12 photos for a family photo book without changing any star ratings in Apple Photos.
publishedAt: 2026-12-28
draft: false
project: rate-photos
---

Say you have hundreds of photos from a trip to Penang. You want a photo from each day, including the first time your kids rode the ferry.

After you [install Rate Photos](https://github.com/liewcf/rate-photos#install), try this in Codex. Replace “Penang” with the name of your album in Apple Photos.

`$rate-photos "Penang" shortlist 12 photos for a family photo book. Include at least one photo from each day.`

Add “Include the ferry ride” if you don’t want Codex to miss it. A shortlist leaves your album untouched.

If you ask Codex to rate the photos, it now [checks each star rating in Photos](https://github.com/liewcf/rate-photos/commit/4fd2e374a61e2e080d054f7a8d4be8cf9ad210ad) before moving on to the next photo.
