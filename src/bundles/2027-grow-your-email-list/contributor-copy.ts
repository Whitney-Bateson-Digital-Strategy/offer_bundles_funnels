import { settings as s } from "./settings";

// <em> is the highlighted italic phrase in a heading and <b> is bold.
export const contributor = {
  eyebrow: "Call for contributors · February 22–28, 2027",
  headline: "The Grow Your Email List Bundle",
  subhead: "A week dedicated to helping service providers grow their audience and their business.",
  intro: "We're bringing together business experts, educators and creators to offer a free collection of courses, templates, trainings and resources that help dietitians, therapists, coaches and other service providers build, nurture and grow their email lists.",
  invite: "Have a digital product that could help? We'd love for you to be part of it.",
  facesText: "Join more than 75 experts who've shared their resources",
  heroNote: "Free to participate · Just one form",

  // The row of important dates under the hero. Keep these in step with the timeline further down.
  dates: [
    { when: "January 29", what: "Submissions close at 11:59 PM ET" },
    { when: "February 15–19", what: "Mention the bundle in a P.S. to your list" },
    { when: "February 22–28", what: "Bundle week: send one email and share one post" },
    { when: "March 28", what: "Last day your resource needs to be available" },
  ],

  // A note from Whitney. The Instagram story comes from her emails "my Instagram fixation cost me thousands"
  // and "my follower count meant nothing" (fall 2026). The three groups come from the 2027 invite emails.
  whoTitle: "Why this bundle is all about email",
  whoNote: [
    "For years, I poured my time (and money!) into Instagram. I picked up some followers and likes, but none of it made a difference to my bottom line. Meanwhile, I barely touched my email list, and that cost me thousands in missed sales.",
    "Once I finally got serious about email, my list became my greatest marketing and sales asset. So that's what I wanted this bundle to be about!",
    "I talk to health professionals and service providers about this all the time. <b>Some don't have a list yet</b> and aren't sure how to get those first subscribers. <b>Some haven't emailed their list in six months</b> and don't know what to send. <b>And some email every week</b>, but their subscribers aren't turning into clients.",
    "If you have something that would help any of them, I'd love for you to share it. And yes, I know it's a little meta. You'll be growing your own email list by helping other people grow theirs. <span class='emoji'>😊</span>",
  ],

  pastTitle: "We've been hosting bundles since 2023",
  pastText: "One of my favorite parts of hosting these is hearing from our contributors afterward. Past bundles have brought them hundreds of new subscribers, and some of those subscribers have gone on to become clients!",
  pastImageNote: "A look at some of the resources from our last bundle, Reach More People",

  benefitsTitle: `Why contribute to the ${s.name}?`,
  // Past resources named here are from the Spring 2025 and Reach More People bundles.
  // Each title answers "why contribute?" with something the contributor gets. The text says how it happens.
  benefits: [
    { title: "You'll grow your list with people who want what you teach", text: "When people sign up for the bundle, they see all of the resources and pick the ones they want. They claim yours on your own checkout or opt-in page, so they join your email list right then." },
    { title: "You'll meet people you wouldn't have reached on your own", text: "Every contributor sends an email and shares a post during bundle week, and we'll be running Facebook and Instagram ads. I learned the hard way that you can't out-content your way to a bigger audience, so I love that we can all introduce each other!" },
    { title: "Your new subscribers could become clients", text: "It's happened for our past contributors! People get to use your resource and see how you teach, so when they're ready for more help, they already know you." },
    { title: "You can do it with something you already sell", text: "Past contributors have shared Pinterest pin templates, a LinkedIn post planner and a guide to writing must-open subject lines. We'll write your emails and social media post and make your graphics, and you'll have them by February 15." },
  ],

  benefitsNew: "<b>New this year:</b> you could also be featured in our free marketing guide or be a guest on The Growth Show. <a href='#new'>See what's new</a>",

  // 75+ experts comes from the past bundles' Airtable submissions.
  quoteIntro: "One of our past contributors told me:",
  bigQuote: "I had about 200 new people join my list, and one of them bought my membership!",

  stagesTitle: "What can <em>you contribute?</em>",
  stagesIntro: [
    "We're building the bundle around the five stages of growing an email list, from getting found to getting referrals. Your resource just needs to help with one of them.",
    "<b>It doesn't have to be about email!</b> Podcasting, Pinterest, copywriting and sales all help business owners attract, grow and sell to an audience.",
  ],
  stages: [
    { name: "Attract", text: "Get discovered", examples: "Podcast pitch templates, Pinterest pin templates or a workshop on finding collab partners" },
    { name: "Capture", text: "Build your list", examples: "Opt-in page templates, a guide to turning website visitors into subscribers or a checklist for where to put your opt-in" },
    { name: "Nurture", text: "Build relationships", examples: "Newsletter planners, subject line guides or a storytelling workshop" },
    { name: "Convert", text: "Generate sales", examples: "Launch email templates, sales page templates or a webinar outline" },
    { name: "Refer", text: "Grow through referrals", examples: "Referral scripts, testimonial request templates or a guide to starting an affiliate program" },
  ],
  eligibleTitle: "Choose one digital product you already sell for $10 to $100.",
  // Product types match the categories on the Airtable form.
  eligibleText: "It could be a template, a course, a workshop, an ebook or guide, or a set of graphics or photos. <b>Pick something people can start using right away</b> and that shows them what it's like to learn from you. For a lot of them, it'll be the first thing of yours they ever use!",
  notSure: `<b>Not sure what to submit?</b> Just send me an email at <a href="mailto:${s.email}?subject=Bundle%20contribution%20question">${s.email}</a> and we'll help you decide!`,
  notAccepted: "Unfortunately, we aren't able to accept quizzes, raffles, 1:1 sessions, free membership trials or resources you already give away for free. People join the bundle to get products they'd normally have to pay for.",

  howTitle: "Your commitment to the bundle",
  howIntro: "<b>Share a digital product you already sell for $10 to $100, and keep it available through March 28.</b> We'll give you all the swipe copy and graphics you need, and we run Meta ads to the bundle so even more people find your resource and sign up for it.",
  needsIntro: "Here's all we ask you to do to help share it:",
  needs: [
    { title: "Add a P.S. to one email", text: "you're already sending the week before the bundle, February 15–19" },
    { title: "Send one email", text: "to your list about the bundle during bundle week, February 22–28" },
    { title: "Share one social media post", text: "about the bundle during bundle week, February 22–28" },
  ],
  whenTitle: "Important dates",
  timeline: [
    { when: "Friday, January 29", title: "Submissions close", text: `<a class="form-link" href="${s.forms.contributor}" target="_blank" rel="noopener">Fill out the form</a> by 11:59 PM ET. <b>There's just one form, and no second step after it,</b> so have everything on the <a href="#apply">checklist</a> ready. We'll email you within 2 to 3 business days to let you know if you're in.` },
    { when: "February 15–19", title: "Give your list a heads-up", text: "You'll have your swipe copy and graphics from us by now. Mention the bundle in a P.S. to an email you're already sending this week." },
    { when: "February 22–28", title: "It's bundle week! 🎉", text: "Send your email and share your post. We'll be promoting the bundle and running Meta ads, too. Everyone who claims your resource joins your email list." },
    { when: "Sunday, March 28", title: "Last day to claim resources", text: "Keep your link or coupon code live until then. This is also a great time to introduce yourself to your new subscribers." },
  ],
  extrasBadge: "New this year",
  extrasTitle: "Let's keep the collaboration going!",
  extrasIntro: "Bundle week goes by fast, and I'd love for people to keep finding you once it's over. So we're trying two new things this year!",
  // Kept short on purpose. The details go to people who say they're interested on the form.
  guide: {
    title: "Send new people to your offer from our free marketing guide",
    text: "Share one of your best tips, and we'll feature it in the free guide we're putting out after the bundle. It'll have your name and a link to your own freebie, product or service, so people can keep finding you and joining your list long after bundle week.",
  },
  podcast: {
    title: "Let new listeners get to know you on The Growth Show",
    text: "Join me for a 20-minute conversation about what you do best. Our listeners will get to hear how you help people, and you can tell them about your offer at the end. You'll also have an episode to share with your own audience.",
  },
  // Matches the form: everyone who shares a tip goes in the guide, and podcast guests hear from us.
  extrasNote: "Both are optional, and you can say yes to one or both on the form. If you share a tip, you'll be in the guide. We may not have room for everyone on the podcast, so we'll reach out if we'd like to schedule a recording with you.",

  sponsorTitle: "Partner with the bundle",
  sponsorContributor: {
    label: "For bundle contributors",
    title: "Contributor sponsorship",
    spots: "4 spots available",
    text: "Get additional visibility for your business during and after the bundle.",
    perks: ["Your logo on the bundle registration page", "A dedicated Instagram shoutout", "A feature in our promotional emails", "Your free resource featured on our registration page after the bundle ends"],
    button: "Become a contributor sponsor",
  },
  sponsorPartner: {
    label: "For businesses & organizations",
    title: "Brand partnerships",
    lead: "Connect with an audience of dietitians, therapists, coaches and other service-based business owners who are actively looking for ways to grow their businesses.",
    text: [
      "We work with brands that offer tools, resources and services to help our audience grow their businesses.",
      "No bundle contribution required. Let's explore a partnership that makes sense for both of us.",
    ],
    button: "Let's talk about partnering",
    subject: "Brand partner for the Grow Your Email List Bundle",
  },
  sponsorNote: "Sponsorship is optional and separate from submitting a resource. It doesn't guarantee a spot in the bundle.",

  hostTitle: "Hi, I'm Whitney!",
  // From Whitney's own Kit emails: the Dec 21, 2026 newsletter and her list-building training email.
  host: [
    "I'm a dietitian turned marketer, and I talk to a lot of practitioners who've worked really hard to grow their email list, and then... they kinda don't email it. 😬",
    "Since 2018, my team and I have helped <b>more than 130 dietitians, therapists and coaches</b> with their websites and marketing. I also host The Growth Show, a podcast about growing your business.",
    "I love hearing about what happens when people put these things into action, and I can't wait to see what you bring to this bundle!",
  ],
  faqTitle: "You might be wondering…",
  faqs: [
    { q: "Do I need a big email list?", a: "Not at all! We ask for your list size so we can estimate how many people the bundle will reach. A helpful resource and a willingness to share the bundle matter more." },
    { q: "Does it cost anything to participate?", a: `Nope, it's free to contribute. Sponsorship is ${s.sponsor.price} and completely optional.` },
    { q: "Can I contribute the same resource as last time?", a: "Yes, as long as it helps people grow or use their email list. Please fill out the new form, though, because the coupon code and dates have changed." },
    { q: "What if I can't promote the bundle that week?", a: "Then this one may not be the best fit, and we'd love to have you in the next one. The bundle grows because every contributor shares it." },
    { q: "I have two products. Which one should I choose?", a: `Email us at ${s.email} and tell us about both. We're happy to help you pick!` },
    { q: "Can I change something after I submit?", a: `Of course. Email us at ${s.email} and we'll update it for you.` },
  ],

  closingTitle: "I'd love to see your name in this year's bundle!",
  closingText: [
    "I'm looking forward to bringing together another group of talented business owners who believe in sharing what they know and helping others grow.",
    "<b>If that sounds like you, let's do this together!</b>",
  ],
  closingButton: "Apply to contribute",
  closingDeadline: `Applications close ${s.deadline}.`,
  remindLink: "Send me a reminder instead",
  remindTitle: "Busy right now?<br />We get it!",
  remindText: `We'd love to have your resource as soon as you're able to send it, but we also know how much you have going on. Add your name to the list, and we'll be sure to remind you before submissions close on ${s.deadlineShort}.`,
  // Same words as the success message in the Kit form
  remindDone: "<b>You're on the list!</b> We'll send you a reminder before submissions close on Friday, January 29. Now go enjoy one less thing to remember. 😊",
  remindButton: "Remind me",
  // Everything here comes from the Airtable form. Update both together.
  checklistTitle: "Get these ready first",
  checklistIntro: "There's just one form. It tells us you're interested and gives us everything we need to review your resource, so having these ready will make it quick to fill out.",
  checklist: [
    `<b>One digital product</b> you already sell for ${s.priceRange}, with its name and a short description (3 sentences at most)`,
    "<b>A 100% off coupon code or an opt-in page</b> that's already working. The code to use is on the form, and people shouldn't need a credit card.",
    `<b>A square image</b> of your product, 1000 x 1000 pixels (<a href="${s.mockupTemplate}">use our Canva template</a>)`,
    "<b>Your headshot, title and short bio,</b> the way you'd like them to show up on the bundle page",
    "<b>Your website link and email list size.</b> A rough estimate is fine!",
  ],
  // Under the embedded form on computers. Phones skip the embed, so their button opens the form instead.
  formTrouble: "Form not loading, or want more room?",
  formLink: "Open it in a new tab",
  afterTitle: "What happens next",
  afterText: "We'll test your link and review your resource, then email you within 2 to 3 business days to let you know if it's been accepted. Your coupon code or opt-in page needs to stay live from the day you submit through March 28.",
};
