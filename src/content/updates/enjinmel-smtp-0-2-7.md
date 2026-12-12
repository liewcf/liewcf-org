---
title: EnjinMel SMTP 0.2.7 fixes unintended recipients and email logging
summary: The release candidate ignores email addresses in display names. Turning off logging stops new entries and keeps existing logs.
publishedAt: 2026-12-12
draft: false
project: enjinmel-smtp
---

If a recipient’s display name contained an email address, EnjinMel SMTP could send a copy to that address by mistake. Version 0.2.7 ignores addresses in display names across the To, Cc, and Bcc fields.

When you turn off **Enable Logging**, the plugin stops adding entries and keeps your existing logs. If you filter the email logs and export them as a CSV file, the download includes every matching row across all pages. The plugin processes the export in smaller batches to use less memory.

This release candidate requires WordPress 5.7 or later and PHP 7.4 or later. The mail and logging changes passed tests on WordPress 7.2 using simulated email delivery.

[See the 0.2.7 changes on GitHub](https://github.com/liewcf/enjinmel-smtp/commit/2a19c4b36782e6b680f2ecf7eb7d1acb4b735f94)
