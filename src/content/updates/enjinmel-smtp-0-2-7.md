---
title: EnjinMel SMTP 0.2.7 fixes unintended recipients and email logging
summary: EnjinMel SMTP now ignores email addresses in display names. Turning off logging stops new entries and keeps existing logs.
publishedAt: 2026-12-12
draft: false
project: enjinmel-smtp
---

If a recipient’s display name contained an email address, EnjinMel SMTP could send a copy to that address by mistake. Version 0.2.7 ignores addresses in display names across the To, Cc, and Bcc fields.

When you turn off **Enable Logging**, the plugin stops adding entries and keeps your existing logs. If you filter the email logs and export them as a CSV file, the download includes every matching row across all pages.

If the plugin fails to send an email, `wp_mail()` now returns `false`. Developers can use the `wp_mail_failed` action to find out why.

EnjinMel SMTP leaves out images passed to `wp_mail()` through `$embeds`, such as a logo in an email signature. If the recipient needs the image, send it as a regular attachment.

I released [EnjinMel SMTP 0.2.7 on GitHub](https://github.com/liewcf/enjinmel-smtp/releases/tag/v0.2.7) on December 24, 2026. You can update the plugin from your WordPress dashboard or install the ZIP. It requires WordPress 5.7 or later and PHP 7.4 or later.

[Download EnjinMel SMTP 0.2.7 (ZIP)](https://github.com/liewcf/enjinmel-smtp/releases/download/v0.2.7/enjinmel-smtp.0.2.7.zip)
