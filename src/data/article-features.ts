import type { AddedArticle } from './article-additions.ts';

export const articleFeatures: AddedArticle[] = [{
  id: 94006,
  format: 'feature',
  slug: 'scope-first-business-app-workflow',
  primaryService: 'apps',
  title: 'How to scope the first workflow for a business app',
  description: 'Follow one service visit from request to completion. Map who can change it, test a locked gate and use a worksheet to decide what your first app needs.',
  keywords: ['business app planning', 'workflow design', 'field service app', 'acceptance testing'],
  authorName: 'Kirk Musick, MS, MBA',
  authorId: 1,
  layer: 'Build',
  related: ['apps', 'business-intelligence'],
  dateGmt: '2026-12-13T01:24:31Z',
  markdown: `The technician taps **Complete**. The visit disappears from the schedule. The customer calls the next morning to ask when somebody is coming.

The gate was locked.

If the software gives the technician one way to get that visit off the screen, I can tell you which button is going to get used. That’s where I’d start scoping the app.

## Pick a piece of work you can follow

On a field service app our team built, technicians needed their assignments and the service history for the equipment in front of them. Supervisors needed to see what still required attention. Both worked from the same visit. That distinction matters more in an early design meeting than the number of screens anybody wants.

For this exercise, use a fictional maintenance call. Bring a blank work order, the schedule your dispatcher uses and the person who took the last call about an unfinished job. Leave customer information off the copies.

Ask that person to finish this sentence. “I know a visit is over when…”

If the dispatcher says “the technician leaves” and the office says “we have a record of the work we can bill for,” you’ve just found a requirement. Somebody has to distinguish an attempted visit from a completed one.

## Write down what changes hands

Start where a customer asks for service. If the request comes through your site, use the [service page checklist](/blog/service-page-content-checklist/) to check what the customer was promised and which details the form already collected. Give the request an ID and carry it through the job.

Here is the entire first release I’d put in front of this crew.

| Person | What they do | What the next person sees |
| --- | --- | --- |
| Dispatcher | Log the site, requested work and time window | One requested visit in the queue |
| Dispatcher | Assign that visit to a technician | The technician sees the address, work and relevant history |
| Technician | Record the work and mark it complete | The office sees who did the work and when |
| Technician denied access | Choose “Return to dispatch” and give a reason | The same visit is back in the queue with the reason attached |

Give dispatch the authority to reassign a visit. Allow a technician to update the visit assigned to them. Let the office read the completion record. Now ask who can change it after the customer has been billed. If the answer is “only the supervisor,” write down how a correction preserves the original entry and who made it.

The [GOV.UK guide to writing user stories](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) is useful here. It pairs the person’s need with conditions you can check. “Manage visits” leaves a developer guessing. “When I send a visit back, dispatch can see why and give it a new time” gives both of you something you can demonstrate.

## Run the locked-gate test

[Download the service visit worksheet (CSV)](/downloads/service-visit-workflow.csv) and open it in Excel or Google Sheets. The example rows describe the visit above. Copy the blank rows into a fresh sheet along with the headings, then use the language on your own work orders. Leave the observed result blank until somebody tries the task.

Use a fictional address and four test accounts. You need a dispatcher, two technicians and someone in the office. Have dispatch assign visit **V-101** to the first technician. Hand that person the phone and tell them the gate is locked. Resist the urge to point at a button. The [GOV.UK guide to moderated usability testing](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) explains how to give someone a realistic task without walking them through the answer.

Ask dispatch to find **V-101** and explain the delay without calling the technician. You should see one open visit with the failed attempt in its history. Have the office look it up, too. Is anything ready to bill? There shouldn’t be.

Have dispatch book another time on **V-101**. This time the gate is open. Record the work, tap **Complete** twice and refresh the office screen. There should be one completed visit ready for billing, with the original attempt still on the record.

Now try the part that tends to get missed in a demo. Assign **V-102** to the first technician and leave it open on the phone. Have dispatch give the job to the second technician. Try saving a change from the first phone. The app should refuse the edit. Check the second technician’s account to make sure the assignment is there and the old edit never got through.

## Decide what can wait

I’d leave route optimization, automated invoices and a management dashboard out of this release. The office can use the completion record in its existing billing process. If it actually needs a signed work order to do that, collecting the signature belongs in the first release. A missing signature stops the job.

The [app](/services/apps/) has to put an unfinished visit back in somebody’s hands. Once that works, you can ask how often visits come back and what causes the delay. That’s the point to use the [business intelligence guide](/blog/business-intelligence-basics/) to agree on what counts as a repeat visit.

For your own [app plan](/blog/category/apps/), take the last job that went sideways and ask the team to show you what happened to it. If you have to open a group text to find out who owns it now, you know where the first release is still short.`,
}, {
  "id": 94005,
  "format": "feature",
  "slug": "turn-subject-expertise-into-an-article-cluster",
  "primaryService": "seo",
  "title": "How to turn subject expertise into an article cluster",
  "description": "Turn an expert’s examples into useful articles. Map each customer question to evidence, check existing pages for overlap and test a finished brief with a colleague.",
  "keywords": [
    "article cluster",
    "subject expertise",
    "editorial planning",
    "topical authority"
  ],
  "authorName": "Wendy Funnell",
  "authorId": 3,
  "layer": "Demand",
  "related": [
    "seo"
  ],
  "dateGmt": "2026-11-06T15:04:06Z",
  modifiedGmt: "2026-11-06T19:25:56Z",
  markdown: `You’ve narrowed the kitchen cabinets down to two oak finishes. The pale one looks lovely by the window. So does the smoked one, rather inconveniently. You take them both home. A week later you’re back at the counter, quite sure which one you want, and the designer hands you a form. Hang on. Which of these little numbers says you’re getting *that* oak?

If you run the showroom, you’ve just found two questions worth writing about. Someone choosing a finish could use a side-by-side comparison. Someone with a pen in their hand needs to know where to check the sample number before they sign. Put those guides together in the blog category for your fitted-furniture service and you’ve started an article cluster. You’ve also saved the poor soul with the pen another tour of the colour options.

Shall we try it with your business? Open your service page and the articles you already have. Then invite the person who actually does the work to bring along something they can show you. A blank form is plenty. There’s no need to borrow a customer’s paperwork for the occasion.

## Put the samples on the table

For the rest of this example, let’s borrow that imaginary showroom. It already has a finishes guide. Sit down with the designer, put the pale oak beside the smoked oak and ask, ‘If I took these home tonight, where would you tell me to look at them?’ Follow up with, ‘What might still surprise me when the cabinets arrive?’ Those answers give your writer something much more useful than two photographs of brown things.

Now pick up the form. Ask the designer to show you where the sample number goes and what happens if it doesn’t match the one you chose. A minute ago you needed both pieces of oak. Now you need the little number on the back of just one. That’s a good reason to give sign-off a guide of its own.

Jot down what the designer showed you and who can check the explanation before it goes public. The samples can illustrate the difference between finishes. The person responsible for the current form can tell you what the signature covers. Keep private paperwork out of your illustrations. Google’s [guide to helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) offers a useful editorial question here: what will someone learn from your first-hand knowledge that they couldn’t get from a quick summary elsewhere?

## Find a home for each question

In our client work, we’ve built separate service pages for distinct types of work. Those pages are a handy place to start. If a customer simply wants to know whether you fit cabinets in a particular kind of room, put the answer where they can enquire. Making them hunt through the blog for it is a bit much.

Here’s what I’d give the writer in our fictional showroom. Try reading down the first column as if you were the customer. By the fourth row you may feel you’ve been here before. Quite right, too.

| Customer question | Evidence to inspect | Where the answer belongs |
| --- | --- | --- |
| Can I order fitted cabinets for this room? | Which rooms the team fits and what they need to give a quote | Answer this where people ask for a quote. |
| How do I compare two finish samples at home? | Two samples you can show and the designer’s notes | Put the two samples side by side in the finishes guide. Ask the designer what a customer should look for at home. |
| What exactly am I approving when I sign off a sample? | A blank copy of the form customers receive | If your blog doesn’t cover this yet, write a short guide. Show where to find the sample number and who to ring if it’s wrong. |
| Which cabinet finish should I pick? | Same samples, same decision as the comparison guide | Use the finishes guide again. It’s the same customer choosing between the same two pieces of oak. |

If you’re still deciding how to organise the category itself, our [content hub guide](/blog/build-a-content-hub-people-can-use/) will help. Once it’s in place, you can add the questions customers actually ask. Two ways of asking which finish to choose can share a perfectly good answer.

![Two oak samples illustrate how to compare finishes. A blank approval form shows what to check before signing.](/media/blog-review/expertise-to-article-map.svg)

## Give the writer something they can put to the test

“Write about sample approval” sounds perfectly reasonable until you’re the one staring at the blank page. I’d hand the writer a blank copy of the form and a note like this.

> Our reader has chosen a cabinet finish and received the approval form. Use the current blank form to show them where to find the sample reference, what they’re being asked to confirm and who to call if the numbers don’t match. Ask the person who sends out the form to check your instructions. Link back to the finishes guide for anyone still weighing up the two samples.

You can test that brief before you publish. Give a colleague the draft, the form and a sample with a different reference. Ask them what they’d do next. If they spot the mismatch but have to ask you whom to call, you know exactly which sentence the draft is missing. You can borrow the template in our [guide to writing a content brief](/blog/content-briefs-search-intent-internal-links/).

Once someone’s picked a finish, where would they want to go next? Pop a link there that says “check what you’re approving”. Give the person who’s still torn between pale and smoked oak a way back to “compare the finishes”. Google’s [link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) explains why wording that names the destination helps people find their way.

## What if you already have two guides to oak?

Lay the two guides side by side and cover their titles. Read the opening, look at the example and try the last instruction. Could you swap the pages around without the reader noticing? Keep the clearer guide and bring the useful bits across. On the other hand, if one reader is off home with the samples and the other is fishing about for a pen, each guide has earned its place.

If you use Search Console, pick a date range in the Search results performance report, filter to a relevant query and open **Pages**. Read the pages that appeared. A service page and a finishes guide can both make sense for a broad cabinet search. If someone looking for sample sign-off lands on a page full of lovely oak photographs and no mention of the form, you’ve found something worth fixing. Seeing two URLs for one query won’t, on its own, tell you that either is losing traffic. Google’s [Performance report documentation](https://support.google.com/webmasters/answer/7576553) explains the filters and which queries may be missing.

## Try one row with your own expert

[Download the article cluster worksheet (CSV)](/downloads/expertise-article-cluster.csv). The first three rows follow our showroom example. Duplicate the blank row and fill it in for one real customer question. Who at your business knows the answer? Write their name beside the question, then paste in the link you’d send a customer today. If the page nearly answers it, jot down what’s missing. If you can’t find a page you’d happily send, you’ve got your next writing job.

Once the page is live, hand your phone to someone who missed the meeting. Start them in the category and ask them to find the answer, use the example and show you what they’d do next. Write down where they hesitate. That’s a much more useful edit for tomorrow morning than dreaming up a third title about oak.

For help reading overlapping search results, see our [SEO service](/services/seo/). You’ll find the related how-tos in our [SEO article category](/blog/category/seo/).`,
}, {
  "id": 94004,
  "slug": "what-ai-discovery-changes-editorial-plan",
  "primaryService": "ai-search-optimization",
  "title": "What AI discovery changes about your editorial plan",
  "description": "AI discovery changes what an editorial calendar must account for. Plan evidence, maintenance and measurement without confusing visibility with business results.",
  "keywords": [
    "AI discovery",
    "editorial planning",
    "content evidence",
    "AI search reporting"
  ],
  "authorName": "Wendy Funnell",
  "authorId": 3,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "ai-search-optimization",
    "seo"
  ],
  "dateGmt": "2026-11-04T15:06:39Z",
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `The kitchen designer has made you a lovely little drawing. There’s a place for the coffee machine, a drawer for the baking trays and, rather miraculously, somewhere for all the lids.

There’s just one thing you’d quite like to know before you agree to anything. How long will you be without a sink?

Imagine you’ve been asked to look after the blog for this kitchen showroom. You’ve a free Tuesday in the diary and a piece on kitchen trends pencilled in. Then you discover that the showroom’s installation page says the team will ‘take care of everything’.

I think we’ve found a better use for Tuesday.

## What can an AI search report tell us?

Someone might read about the showroom in a search answer long before they set foot in it. I’d like to know which of our pages helped form that answer and, if at all possible, whether we’ve left the poor soul any the wiser about the sink.

[Google’s announcement about generative AI reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) gives us a starting point. In Search Console, open the [generative AI performance report for Search](https://support.google.com/webmasters/answer/16984139) and look under Pages for the installation guide. Check the dates and the country you’re interested in. Google documents impressions, clicks and click-through rate for supported features, including AI Overviews and AI Mode.

An impression tells us a link was shown. A click tells us somebody followed it. If those impressions also appear in your overall Search figures, adding the two totals together would give the showroom a rather splendid imaginary audience.

[Microsoft’s AI Performance report](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) can show which pages have been cited. A citation won’t tell you where you ranked in the answer or whether anybody made an appointment. And none of these figures will tell you what the fitter actually does on Tuesday morning. For that, I’m afraid we shall have to ask the fitter.

## Have a look at the page you already have

Our showroom is fictional. Take a real service page of your own and the next article you’re proposing to write. Read them as someone trying to organise their week.

What happens first? Which bits will the company take care of? Is there anything you need to arrange yourself? Put a small mark beside the point where you’d have to pick up the phone.

We’ve built separate pages for services a single business provides. It’s surprisingly easy to explain each job beautifully and leave a gap where one finishes and the next begins. A customer who needs both has every reason to be interested in that gap.

For the showroom, I’d ask the person who books the trades to talk me through the day the old kitchen comes out. Who disconnects the water? Who books the plumber? What might delay reconnection? What can the customer arrange before the work begins?

You can see why I’m reluctant to promise the reader a precise number of days. The answer may depend on the worktop they’ve chosen, the plumbing work involved or an appointment somebody else needs to make.

## Turn that conversation into an assignment

Here’s what I’d put in the diary.

> Check the installation page with the project manager. Help a family work out when they’ll lose the use of the sink, who will reconnect it and which parts of the timetable the showroom can confirm before work starts. Check the wording against the current installation agreement. Revisit it if the booking arrangements change.

That’s quite a different piece of work from ‘Write something about kitchen installation’. There’s a person to speak to, something to read and a point at which we’ll know we’re finished.

Our [guide to writing a content brief](/blog/content-briefs-search-intent-internal-links/) will help you put the details together. One little favour for the writer, though. Pop the project manager’s name and the date they’re free to talk in the brief. ‘Speak to the team’ can take up a remarkably large part of a week.

| What you discover | Where I’d put the answer | Who can check it |
| --- | --- | --- |
| The installation page still describes an old arrangement | Correct the page and any guides that repeat it | The person who books the work |
| The service is clear, but families need help planning meals and washing up | Write a practical guide and link it from the installation page | Someone who helps customers prepare |
| The timetable depends on a supplier’s visit | Explain the dependency and how to confirm the date | The person who coordinates the supplier |

The [blog organisation guide](/blog/build-a-content-hub-people-can-use/) shows how to keep the practical article and the service page within easy reach of each other. A reader who finds the article first ought to be able to get to the booking details without a tour of the entire website.

![An editorial assignment connects the reader’s decision with the person checking the facts, the pages to maintain and the results to review.](/media/blog-review/ai-editorial-commissioning-loop.svg)

## What if you can’t find the report?

Check with the person who looks after Search Console. Google says a property with very few impressions in these features may have no report to show you. There’s also a [setting for participation in Google’s generative search features](https://support.google.com/webmasters/answer/16908024?hl=en). Ask what the business has chosen before drawing conclusions from an empty screen.

Other services have their own arrangements. [OpenAI’s crawler guidance](https://developers.openai.com/api/docs/bots) explains the distinction between OAI-SearchBot, used for search, and GPTBot, used in connection with training. Leave those choices with the person authorised to make them. We’re reviewing the editorial diary.

## What deserves the next free Tuesday?

Open the [editorial decision register](/downloads/ai-editorial-decision-register.csv) in your spreadsheet programme. Keep the showroom example for reference and copy the blank row for your own page. Fill in the reader’s question, the person who can check the answer and the date you’ll look again.

When that date comes round, keep three things separate.

- **Where the page appeared.** Record the report, dates and URL. If you’re checking an AI answer yourself, save the exact question, service, time, answer and links. Read the wording against your approved facts.
- **Who came through to the site.** Check the available clicks, landing pages and referrals. Leave a visit unattributed if you can’t establish where it came from.
- **What people asked the business.** Did a prospective customer mention the guide when arranging an appointment? What did they still need to know? Ask whoever answered the enquiry.

If the guide is being cited with an old timetable, follow the link. You might find an out-of-date paragraph on a page you’d quite forgotten about. If the correct page is getting visits but the same question keeps coming in, try reading the answer aloud to somebody who hasn’t seen it before.

There’s a [walkthrough for checking AI answers](/blog/ai-search-content-strategy/) and more in our [AI search articles](/blog/category/ai-search-optimization/). If you’d like us to [look at your search visibility](/services/ai-search-optimization/), bring the question and the pages you’ve checked.

And do ring the showroom with one last question. ‘If the sink’s coming out on Tuesday, when can I fill the kettle again?’ If the answer is already on the page, you can have your piece on kitchen trends back.`,
},
{
  id: 94001,
  slug: 'wordpress-php-security-moving-to-astro',
  primaryService: 'web-design',
  title: "WordPress security—and why we moved ZINC to Astro",
  description: "Astro does not use PHP. Kirk explains what WordPress owners should check now, why ZINC moved, and what a sensible website migration should include.",
  keywords: ['WordPress security', 'PHP security update', 'WordPress to Astro migration', 'Astro website'],
  authorName: 'Kirk Musick, MS, MBA',
  authorId: 1,
  layer: 'Build',
  format: 'feature',
  related: ['web-design', 'seo'],
  dateGmt: '2026-10-27T11:00:04Z',
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `I’d like two names from anyone responsible for a WordPress site. Who keeps the software underneath it current? Who checks that a customer can still send an inquiry after the update?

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

When you compare [website proposals](/services/web-design/), put the completed sheet beside the price. If the proposal leaves a required function without an owner or a working demonstration, you still have a question to settle before you sign.`,
}, {
  "id": 94002,
  "slug": "build-a-content-hub-people-can-use",
  "primaryService": "seo",
  "title": "How to organise your website’s blog",
  "description": "Organise useful articles around your services, answer customer questions and connect related pages. Includes a workbook, diagrams and launch checklist.",
  "keywords": [
    "content hub",
    "content planning",
    "internal linking",
    "business blog"
  ],
  "authorName": "Wendy Funnell",
  "authorId": 3,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "seo",
    "ai-search-optimization"
  ],
  "dateGmt": "2026-10-30T14:04:34Z",
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `You’ve booked a cleaner for the first time. They’re coming on Thursday. It’s Wednesday evening and you’re standing in the kitchen, cleaning.

There’s a perfectly reasonable question in here somewhere. What, exactly, are you meant to do before they arrive?

The cleaning company may well have written a splendid answer. Unfortunately, it’s tucked away amongst three years’ worth of articles under ‘News’, between a charity walk and a photograph of the new van.

Let’s see if we can make it a little easier to find.

## Give the articles a home

Take a service your business offers, or a collection you sell in your shop. Write its name at the top of a sheet of paper. For our imaginary cleaning firm, it’s **Regular home cleaning**.

Underneath, jot down the questions that come up when someone rings. What’s included? Will it cost more if there’s a dog? How often should I book? Do I have to be in? Ask the people who take those calls and the people who turn up on the doorstep. They’ll often give you slightly different lists.

The **blog category** brings those answers together. Give it a short introduction and help people choose an article according to what they’re trying to do. Your **service page** explains what you offer, where you work and how to ask for a quote. The two pages have every reason to introduce readers to one another.

We call that central category a *pillar*. You’ll come across other meanings. [HubSpot uses the term for a substantial page on a topic](https://knowledge.hubspot.com/content-strategy/pillar-pages-topics-and-subtopics) with related articles around it. Here at ZINC we organise our blog around our eleven services. Each article has one main category, and a longer guide can sit quite happily within it.

![The regular home cleaning category leads to a choosing guide and four practical articles. A separate service page takes quote requests.](/media/content-hub/pillar-map.svg)

[Download the six-page planning workbook](/downloads/content-hub-workbook.pdf) if you’d like to work through your own example as we go. Save a copy, open it in a PDF reader that supports forms, or print it and use a pencil. The [two-page illustrated guide](/downloads/content-hub-architecture.pdf) is handy if a colleague is looking after the website.

## Decide what belongs together

We’d like a household considering a regular clean to understand the service and feel comfortable asking for a quote. End-of-tenancy cleaning, office contracts and holiday-let changeovers can wait. They’re perfectly good subjects for a business that offers them, but they’re unlikely to help our reader get ready for Thursday.

Use the planning sheet to write down your reader, what they need to decide, the service that fits and anything you’re leaving out. Look at your existing articles and the searches that brought people to them. Search Console can show you questions your website appeared for. Your receptionist may have quite a few more.

Now try to give each question an address.

| What the reader wants to know | Where I’d send them | What I’d expect to find |
| --- | --- | --- |
| How do I choose a cleaner? | A guide to choosing regular home cleaning | An overview of visits, costs and what to ask |
| Will anyone clean the oven? | What’s included in a regular clean? | A checked list of tasks, extras and exclusions |
| How often should I book? | Weekly or fortnightly? | Examples of how different households might choose |
| What will it cost? | How a cleaning quote is worked out | The details that affect the price and where to request a quote |
| What do I do before Thursday? | Getting ready for your first clean | Access arrangements, pets, belongings and anything you’re asked to provide |
| Can I book this firm? | The service page | The area covered, the service and a way to enquire |

That’s one guide and four articles in our category. Yours may have two or twenty. The number depends on how many genuinely different answers you have.

## Read what’s already there

Open the articles labelled ‘What’s included in a weekly clean?’ and ‘What does regular cleaning cover?’ If you swapped the headings, would anybody notice?

Before commissioning a third, put the two addresses in the workbook. Record which facts are still correct, which paragraphs are worth saving, where links come from and who can confirm the details.

- **Keep** an accurate article that’s doing its job. You may only need to make it easier to find.
- **Update** a useful answer when a detail has changed or an important exception is missing.
- **Combine** two articles if they really do answer the same question. Choose the address to keep and bring across the useful bits from both.
- **Write** a new piece when you have a question with nowhere suitable to send the reader.

If you combine pages, ask your website team to redirect the old address to the finished article, update the links and try the old address afterwards. [Google’s guidance on choosing a preferred URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) deals with duplicate or very similar pages. You still need to decide what’s worth keeping.

A page with very few visitors might be answering a question for people who’ve already booked. I’d be rather sorry to lose our Wednesday evening article simply because it seldom produced a new enquiry.

## Give the writer the awkward little details

Imagine the brief says ‘Explain how to prepare for a clean’. A writer could make a fair start on that. What they can’t know is whether this particular firm brings a vacuum cleaner, collects a key or minds a friendly Labrador helping with the dusting.

Ask the team for the actual arrangements. Then give the writer the customer’s question, the facts you’ve checked, the person who can answer anything outstanding and the next page the reader might need. There’s a [brief you can follow here](/blog/content-briefs-search-intent-internal-links/).

Put the answer near the beginning. If the cleaner brings the equipment, say so. If a customer needs to supply something, tell them what. Once you’ve written the piece, [Google’s helpful content questions](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) are useful for spotting advice that still leaves a reader hunting for the answer.

## Join the pages where the questions arise

A visitor reading about weekly and fortnightly visits will probably want to compare what gets done. Put a link to **what’s included in a regular clean** beside that explanation. On the price page, offer a link to the quote form just after you’ve explained which details the firm will need.

![The category links to the articles. Each article links back to its category and service, with a route between related questions.](/media/content-hub/link-plan.svg)

The category should reach all its articles. Give each article a route back to the category and to the service. On the service page, offer a little reading for anyone who still has questions. Make sure someone starting at the main menu can find the category in the first place.

On your linking sheet, write down the page you’re starting from, the words you’ll make clickable and the page you expect to reach. Then open the website and follow each link. It’s astonishing how well links behave in a spreadsheet.

Your website team can use [Google’s link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) to check the practical details. You can usually organise the articles without changing all their addresses.

## Have a look round our own blog

You’re reading an article in our [SEO category](/blog/category/seo/). The [SEO service page](/services/seo/) explains what we do for clients. Our [guide to the four parts of SEO](/blog/four-pillars-of-seo-operators-view/) explains the work itself. You can come in through any one of those pages and find the others.

If you’re sitting with a list of possible titles, try [turning an expert’s examples into separate articles](/blog/turn-subject-expertise-into-an-article-cluster/). If you already have most of the answers, [review the older pieces](/blog/content-refresh-review/), [check the service page](/blog/service-page-content-checklist/) and [follow the links](/blog/internal-link-audit/).

Sometimes a useful answer lives in a neighbouring category. Our [AI search articles](/blog/category/ai-search-optimization/) include a guide to [making your content easier to understand](/blog/ai-search-content-strategy/) and another on [what to put in the editorial diary](/blog/what-ai-discovery-changes-editorial-plan/). Both might help you plan your blog. Neither needs a second copy under SEO.

## Try it on somebody who hasn’t seen the plan

Hand them a phone, open the homepage and tell them they’ve booked their first clean for Thursday. Ask them to find out what they need to do before the cleaner arrives. Sit on your hands if you must. The moment you start pointing, you’re testing your directions.

Where did they look first? Which words did they expect to see? Could they answer the question when they found the article? Now ask them to find out whether the company works in their area and how to get a quote.

Use the workbook’s 24 checks to record what happened. Mark **Pass**, **Fix** or **Not applicable** and add a reason or an example. Leave anything you haven’t tried open. In particular, check these five things together.

1. **The plan.** Every page has a purpose, an address and a sensible next step. You’ve checked for overlaps and agreed what belongs elsewhere.
2. **The answers.** Somebody who knows the work has checked the service details, prices, exclusions and examples. Titles, summaries and bylines match what’s on the page.
3. **The routes.** The menu, category, articles and service connect. Your website team has checked old links, preferred addresses, indexing settings, the sitemap and any structured information supplied to search engines.
4. **The practical bits.** Try the links and forms on a phone and with a keyboard. Read the tables, check the image descriptions and open the downloads. With permission, send a test enquiry and have the recipient confirm it arrived.
5. **The follow-up.** Put a name and a date beside each repair. Record the figures you’re starting with and agree when you’ll look at them again.

There are [scalable copies of the category map](/media/content-hub/pillar-map.svg) and [the linking plan](/media/content-hub/link-plan.svg) if you’d like to use them in your working document.

## What would you like to be different afterwards?

For the choosing guide, you might look at which searches bring people in and how many suitable quote requests follow. Compare similar periods and keep a note of promotions, seasonal changes and the size of the sample. [Google’s advice on AI search](https://developers.google.com/search/docs/appearance/ai-features) is worth reading before anyone promises a particular arrangement will earn you a citation.

For our first-visit article, I’d ask the person who answers the phone whether new customers are still ringing on Wednesday to ask what to do. Keep a record of the questions alongside the number of first visits. If everyone’s still asking about the vacuum cleaner, we know exactly which paragraph to revisit.

And if our reader can put the vacuum cleaner away and sit down with a cup of tea, that particular article has done a very good evening’s work.`,
}, {
  "id": 94003,
  "slug": "what-can-you-afford-to-spend-on-an-order",
  "primaryService": "business-intelligence",
  "title": "What can you afford to spend on an order?",
  "description": "Calculate an order’s media spending limit after discounts, returns, delivery and fees. Includes a worked example, Excel calculator and fillable checklist.",
  "keywords": [
    "ecommerce acquisition cost",
    "order contribution margin",
    "customer acquisition cost",
    "break-even ROAS"
  ],
  "authorName": "Jaymie Wilhoit",
  "authorId": 2,
  "layer": "Demand",
  "format": "feature",
  "related": [
    "shopify",
    "shopping-ads",
    "business-intelligence"
  ],
  "dateGmt": "2026-11-02T15:13:34Z",
  modifiedGmt: '2026-12-12T14:10:00Z',
  markdown: `You sold a $100 item. Can you spend $25 on ads to get another order just like it?

I’d love to say yes. In the little store we’re about to run together, $25 is seven dollars too much. And we haven’t done anything particularly wild. We gave the customer a discount, shipped a box and had a few returns.

Let’s find your number while there’s still time to change the offer.

## Pull a group of first orders

Open the [order calculator in Excel](/downloads/order-acquisition-calculator.xlsx). You can try the example first, then replace the inputs with your own figures. The [fillable worksheet and checklist](/downloads/order-acquisition-worksheet.pdf) gives you a place to record where each number came from and who checked it. You can print it, too.

Choose first orders from new customers over a period old enough for the usual returns and refunds to have come through. Keep one row per order with its order ID and a separate customer identifier. Use a consistent currency and time zone. Ask your bookkeeper for the product costs, carrier bills, packing expenses, fees and return costs for those orders.

Keep test orders and duplicates out. Decide together how to treat unpaid orders, cancellations, replacements, exchanges and chargebacks. A canceled order can still leave a processing fee on the bill.

We’ll use **100 paid first orders from 100 different new customers**. I made up these US dollar amounts for the exercise. ZINC and client financials stay private. A fully refunded order remains in the original 100, and the refund comes out of revenue. Dropping it would make our next promotion look much more affordable than it is.

## What happened to the $100?

Take the totals for those 100 orders and divide each by 100. That way the handful of orders that came back have their fair share in the average.

| Money in and out | Average per first order |
| --- | ---: |
| Product price before discounts | $100 |
| Discount | −$10 |
| Product refunds and other sales reversals | −$8 |
| Shipping collected after shipping refunds | $4 |
| **Revenue we keep** | **$86** |

That gives us $8,600 for the group. We’ve excluded sales tax and duties collected for others. [Shopify’s sales report definitions](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) explain what’s in net sales and total sales. If your starting figure already reflects the refund, please don’t give it another $8 on the way out.

Match later refunds to the original order IDs. Otherwise, a busy return week in January can make a lovely December promotion look better than it was.

Now check what you paid to get those orders to customers and handle the ones that came back.

| Bill | Average per first order |
| --- | ---: |
| Product cost after verified recovery on returned stock | $32 |
| Delivery paid by the store | $8 |
| Packaging, picking and fulfillment | $4 |
| Payment and transaction fees the providers kept | $3 |
| Return labels, inspection and handling | $3 |
| **Order costs** | **$50** |

The customer paid us $4 for shipping and the carrier charged us $8. Both amounts belong in the calculation. Offering free shipping would remove the first one. The carrier is unlikely to share our enthusiasm.

[Shopify’s profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports) depend on having a cost recorded when the item sold. Check for missing costs. Only credit returned inventory you can actually sell again, and make sure a write-off or chargeback loss hasn’t already come out of revenue. Include any separate fees once.

## Here’s where the ad budget comes from

Our $86 of revenue less $50 of order costs leaves **$36**. That’s the contribution before we pay to acquire the customer. We still have bills.

For this example we’d like to keep $12 per first order for overhead and profit. That leaves $24 for the cost of winning the new customer. We’ve already committed $6 of that to campaign creative and agency fees.

**$86 − $50 − $6 − $12 = $18 available for ads.**

![From $86 in retained revenue, subtract $50 in order costs, $6 for other acquisition costs and $12 for the business to leave $18 for media.](/media/order-economics/spending-bridge.svg)

If we spend the $25 we were considering, we’ll have $5 left for the business instead of $12. Multiply that $7 gap by 100 orders and you’re $700 short of the amount you meant to keep.

Choose your own allowance with the person responsible for the finances. Allocate shared creative and agency fees once, and write down how you divided them among campaigns. Keep anything you’ve already counted out of the overhead allowance.

If there’s nothing left for ads, take another look at the offer, the basket or delivery costs before raising the budget.

## Check the customer count

A returning shopper who buys three times is still one person. That matters when you work out customer acquisition cost, usually shortened to CAC.

In our example there are 100 first orders and 100 new customers. Here’s how the whole group adds up if we spend right up to the limit.

| What you want to know | Calculation | Answer |
| --- | --- | ---: |
| Ad spend per first order | $1,800 divided by 100 first orders | $18 |
| Other acquisition costs per new customer | $600 divided by 100 customers | $6 |
| Total acquisition cost per new customer | $2,400 divided by 100 customers | $24 |
| Money left for overhead and profit | $8,600 less $5,000, $1,800 and $600 | $1,200 |

Check $1,200 against the $12 you wanted to keep on each of 100 orders. If your own totals don’t match, go back to the export before changing a campaign.

Use the store’s order and customer records for the counts. Two ad platforms can both take credit for one sale. If you can’t reliably split spending between new and returning customers, label your result as a storewide average. It won’t tell you which channel brought in each new customer or how many sales would have happened anyway.

## Why two perfectly good reports can disagree

Return on ad spend, or ROAS, divides the purchase value you’re measuring by what you spent on ads. On our retained revenue basis, $86 divided by $18 is about **4.78 times**, or **478%**.

If your account received the original $100 as purchase value, that same $18 would show about 5.56 times. Same order. Same advertising bill. Which number did the store send?

Use the [purchase event walkthrough](/blog/ga4-ecommerce-event-validation/) to follow a test order and compare the recorded value with the receipt. Check how shipping, tax, discounts and later refunds are treated. [Google’s Target ROAS guidance](https://support.google.com/google-ads/answer/6268637?hl=en) explains how that value affects bidding. I wouldn’t copy our 478% into a campaign without matching the numbers first.

Could you go lower? Give up the entire $12 allowance and the media limit becomes $30. That’s about **2.87 times** on $86. You’ve covered the $50 order cost and $6 in other acquisition expenses. There’s now nothing left from that order toward rent, salaries or profit.

## Try the promotion before you pay for it

Open the downside example in the [calculator](/downloads/order-acquisition-calculator.xlsx). Leave the other inputs alone and try these changes one at a time.

| What you change | New limit for ads |
| --- | ---: |
| Keep the original basket | $18 |
| Give another $5 off | $13 |
| Add $4 in refunds and $1 in return handling | $13 |
| Give another $5 off and pay $2 more for delivery | $11 |

Now try the basket you expect people to buy. Maybe your bundle changes the product mix or pushes the box into a different shipping rate. If you’re launching a [Shopping campaign](/services/shopping-ads/), use the [Shopify launch checks](/blog/shopify-seo-launch-checklist/) to confirm that the price, product and checkout agree with the offer you just worked through.

## A twelve-point check before you raise the budget

Bring the [worksheet](/downloads/order-acquisition-worksheet.pdf) to the meeting. Mark each line as you work through it. If something needs fixing, write down who’ll come back with the answer.

1. **Scope.** Which dates, currency, time zone, orders and customers are in the calculation?
2. **Order quality.** Did you remove tests and duplicates, and account for cancellations, unpaid orders and their costs?
3. **Revenue.** Did you count discounts and refunds once, exclude tax and duties and include only the shipping income you kept?
4. **Returns.** Have you matched refunds to the original purchases and allowed enough time for returns?
5. **Costs.** Can you find the product, packing, delivery, payment, return and chargeback costs on a bill or in a record?
6. **Recovery.** Which returned items can you sell again? Have you counted each recovery and loss just once?
7. **Acquisition.** Where did you allocate shared creative and agency fees?
8. **Denominators.** Did you count first orders and distinct new customers separately, using the store records?
9. **Allowance.** Is the amount left for the business enough to cover the overhead and profit you agreed on?
10. **Reconciliation.** Do the per-order figures multiply back to the totals?
11. **Downside.** Does the offer still work if delivery or returns cost more? When would you stop?
12. **Ownership.** Who checks the numbers each week and again after returns close?

Start below the limit. If a new offer has you estimating a few numbers, mark them on the sheet and choose a date to swap them for the actual bills and refunds.

If you’re happy to lose money on a first order because customers come back, bring the repeat orders, their costs and the time it took to earn the money back. Agree on the cash you’re willing to risk and how long you’ll wait.

Otherwise, give your ad manager the number that works on the first box you ship. In our little store, I’d bring the $18 limit and the proposed $25 spend to the same meeting. We’ve got seven dollars to find before we order more boxes.`,
}
];
