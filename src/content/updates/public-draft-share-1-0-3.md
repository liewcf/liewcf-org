---
title: Public Draft Share 1.0.3 checks when preview links expire
summary: The WordPress editor shows when a preview link expires in your site’s time zone and warns you if the link may still work after you disable it.
publishedAt: 2026-12-12
draft: false
project: public-draft-share
---

When you create a preview link, Public Draft Share 1.0.3 checks that WordPress saved the expiry before showing you the link. You can see the exact date and time in your site’s time zone.

If you choose **Disable** and WordPress can’t confirm that it removed the link, the editor warns you that the link may still work. Reload the editor and try again.

You can now share posts with custom editorial statuses. Only people with permission to share a post can see its preview link and sharing controls in the editor.

If you switch back to 1.0.2, links you created in 1.0.3 stop working. Restore 1.0.3 to use them again if they’re still valid.

[See the 1.0.3 changes on GitHub](https://github.com/liewcf/public-draft-share/commit/3d79056893763e30fb8ab497b515f4b4d773a228)
