---
title: "WordPress security—and why we moved ZINC to Astro"
slug: wordpress-php-security-moving-to-astro
author: "Kirk Musick, MS, MBA"
layer: Build
status: published
target_date: 2026-10-27
timezone: America/Chicago
source_checked: 2026-12-12
primary_service: web-design
manuscript_synced: 2026-11-05
description: "What WordPress owners should check after PHP's October security updates, when staying makes sense, and how to plan a move to Astro."
related_services:
  - web-design
  - seo
featured_image: src/assets/articles/article-wordpress-astro.png
---

# WordPress security—and why we moved ZINC to Astro

I’d like two names from anyone responsible for a WordPress site. Who keeps the software underneath it current? Who checks that a customer can still send an inquiry after the update?

If you get the same name twice, that’s fine. If you get a list of plugins, ask again.

We moved ZINC’s public website from WordPress to Astro. I’ll explain why, but a security problem on the site you run today needs attention long before a replacement goes live.

## Get a specific answer from your host

WordPress runs on PHP, software your hosting company may manage separately. On October 21, 2026, the PHP team announced fixes for two critical vulnerabilities that could allow unauthorized code to run on affected servers. There was follow-up guidance on October 23 and a separate update to Windows builds on October 26. The [PHP project’s notices](https://www.php.net/archive/2026.php) give your host the details.

For a business owner, this is the question worth sending.

> Which PHP installation serves our live site? Please confirm that it receives security updates, that the October advisories and subsequent fixes have been checked against our configuration, and that any required updates have been applied. Who checked it, when, and what did you test afterward?

Ask about the software actually running the site. Hosting providers sometimes supply fixes through their own supported packages. A version number copied from an old article won’t tell you what’s installed or covered today. The [PHP support calendar](https://www.php.net/supported-versions.php) explains how long the project maintains each branch.

Have the person responsible check WordPress, its themes and its plugins separately. Ask them to verify logins and the functions that bring in business, including forms, bookings or checkout. If there’s reason to suspect a compromise, have your host and incident response team investigate promptly. A replacement site can’t tell you what happened to the old one.

![Check the current installation first, identify what will remain after a move and test the replacement with the people who use it.](/media/blog-review/platform-responsibility.svg)

## Why we chose Astro for ZINC

Most people visiting this website should see the same case study, service page or article. We can prepare those pages when we publish them. There’s very little reason for our visitors to wait for a publishing system to put an article together each time they ask for it.

Astro lets us generate those public pages ahead of time. We also wanted direct control of the design and the way our project examples work on a phone. We chose to replace the WordPress installation, along with its themes and plugins.

**Astro itself doesn’t use PHP.** Our current site also has its own editing system, so we don’t need a separate WordPress installation behind it. The inquiry form, private administration, hosting and software dependencies still need maintenance. We own that work.

There’s an important question hidden in a proposal to “move to Astro.” [You can keep WordPress for editing](https://docs.astro.build/en/guides/migrate-to-astro/from-wordpress/) and use Astro to publish the public pages. In that arrangement, the WordPress installation still uses PHP. Ask the agency to list what it intends to keep and who will support each part.

## When I’d keep WordPress

If I ran a membership business with an established renewal process, I’d want to see a working renewal before agreeing to replace the system that handles it. The same goes for a store with years of order history and custom shipping rules.

| What works for you today | What I’d ask to see |
| --- | --- |
| Your team likes WordPress and key features depend on it | A maintenance plan and the cost of fixing the current problems |
| Editors need WordPress but you want to change how public pages are delivered | A demonstration of publishing from WordPress to Astro and a support plan for both |
| The site mainly publishes articles, services and project examples | A working replacement editor, form delivery and a plan for preserving useful links |

Compare the total cost of hosting, support, editing and recovery. Include staff time. If changing a phone number starts a three-day email exchange, that belongs in the cost of running the site.

## Make the proposed replacement earn the job

[Download the website platform decision sheet](/downloads/website-platform-decision.csv) and open it in a spreadsheet. The example starts with an inquiry form. Duplicate the blank row for every function a customer or staff member relies on. Record what runs it today, what would replace it, which services it still depends on and who will test it.

For the inquiry form, I’d ask for this demonstration on a private test site with an approved test recipient.

1. Open an old service-page address on a phone. Check that it reaches the correct service.
2. Send a clearly identified test inquiry. Check the confirmation the customer sees.
3. Have the recipient open the message or saved inquiry and read back what came through. Check that a reply would go to the intended address.
4. Ask who gets an alert if delivery fails and how the business would recover the inquiry.

A thank-you page proves you can display a thank-you page. It tells you very little about the inbox.

Give an editor the same chance to change a service, add an image, preview an article and correct a mistake. Write down what happened in the observed result column. Put a name and a date beside anything the team still needs to show you.

## Keep the links customers already use

Before a move, inventory the pages, articles, media and inbound links worth preserving. Keep working addresses where you can. For each URL that has to change, map it to the closest useful replacement and test the redirect. Someone following a link to a particular service should land on that service.

[Google’s site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) covers URL mapping and monitoring. Our [SEO guide](/blog/four-pillars-of-seo-operators-view/) explains how the technical work fits with what a customer finds when the page opens.

When you compare [website proposals](/services/web-design/), put the completed sheet beside the price. If the proposal leaves a required function without an owner or a working demonstration, you still have a question to settle before you sign.
