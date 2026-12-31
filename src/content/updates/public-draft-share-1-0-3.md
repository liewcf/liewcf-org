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

## Updating the plugin

I released [Public Draft Share 1.0.3 on GitHub](https://github.com/liewcf/public-draft-share/releases/tag/v1.0.3) on December 29, 2026. **Don’t uninstall the plugin first.** That removes your saved links.

[Download the plugin ZIP](https://github.com/liewcf/public-draft-share/releases/download/v1.0.3/public-draft-share-1.0.3.zip) and upload it in WordPress to replace the installed version. Your existing links keep their expiry dates.

If you switch back to 1.0.2, links you created in 1.0.3 stop working. Restore 1.0.3 to use them again if they’re still valid.
