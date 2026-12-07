/*
  Remote Impact Jobs: all content in one file.
  Weekly update: add the new issue at the TOP of ISSUES and its jobs to JOBS.
  category: "marketing" | "communications" | "also"
  deadline: "YYYY-MM-DD" (job disappears from /jobs after this day) or null for rolling / no deadline
  ukPermit: true adds "UK work permit required"
  radius: how widely the job is open, used to sort /jobs and for the filter "Hide jobs that are restricted to a specific country".
    1 = remote worldwide or across Europe without a country limit, 2 = several countries or a region (EU, EEA, two countries),
    3 = one country, 4 = UK work permit required. Without a radius the site guesses from "meta" and ukPermit. Set it for every new job.
  Release: an issue and its jobs appear on the site on "date" (Tuesday) at 00:01 Berlin time, the newsletter follows at 9:00.
  To show it on another day, add webFrom: "YYYY-MM-DD" to the issue (from 00:01 Berlin time).
  Single job outside an issue: no "issue", add extra: true, webFrom: "YYYY-MM-DD" (first day online) and a deadline.
  It shows on /jobs (top of its category) and as an extra card on the home page, never on an issue page,
  and disappears after its deadline. Delete the entry later; GA4 gets issue_date "none".
*/
window.RIJ = {
  ISSUES: [
    {
      n: 3,
      date: "2026-12-08",
      title: "19 remote impact jobs in marketing and communications",
      intro: `
        <p><strong>This week: 19 remote jobs, including 5 in marketing and 14 in communications, plus three more tips to check out.</strong></p>`,
      alsoTitle: "Also worth a look",
      stillOpen: [
        "https://aicurrent.bamboohr.com/careers/40",
        "https://www.ambitiousimpact.com/careers",
        "https://job-boards.greenhouse.io/givedirectly/jobs/4746653005",
        "https://careers.linuxfoundation.org/jobs/728226-open-source-marketing-specialist-contractor",
        "https://stichtingaap.onlinevacatures.nl/en/job/394064"
      ],
      practice: {
        title: "Practice note: Send the work sample before anyone asks for it",
        html: `
          <p>Many job adverts now ask for work samples. You can make yourself stand out by including a one-page document: three strengths you’ve noticed about the organisation, and an idea you’d like to trial in the first 90 days. This shows how you think. Two hours is all it takes.</p>`
      },
      closing: `
        <p><strong>Your feedback really counts.</strong> <a href="mailto:mail@stephanie-wieck.com">Write to me</a> and tell me which roles or topics you would like to see more of.</p>
        <p>Know someone who should see this? Share this page. Thank you for reading.</p>`
    },
    {
      n: 2,
      date: "2026-12-01",
      title: "21 remote impact jobs in marketing and communications",
      intro: `
        <p><strong>This week: 21 remote jobs, including 10 in marketing and 11 in communications, plus two more tips to check out.</strong></p>`,
      alsoTitle: "Also worth a look",
      stillOpen: [
        "https://jobs.ashbyhq.com/enode/f3674a79-1c5e-4078-8f50-26de047fa794",
        "https://job-boards.greenhouse.io/wikimedia/jobs/8248898",
        "https://ebujobs.teamtailor.com/jobs/8726000-communications-and-content-officer",
        "https://ourcommonhome.teamtailor.com/jobs/8102703-global-director-of-strategic-political-communications",
        "https://job-boards.greenhouse.io/mozilla/jobs/8248212"
      ],
      practice: {
        title: "Practice note: Check your AI labels before 2 December",
        html: `
          <p>Since 2 August 2026, the EU AI Act has required transparency for AI-generated content. Realistic AI-generated or manipulated images and videos that qualify as deepfakes must be clearly labelled. The same applies to AI-generated or manipulated text published to inform the public on matters of public interest, unless it has undergone meaningful human review or editorial control, and a person or organisation holds editorial responsibility. A simple spell-check does not count as such a review.</p>
          <p>The 2 December deadline ends a transitional period for providers of generative AI systems already on the market before 2 August 2026. From then on, their outputs must also carry machine-readable markings. This technical obligation is separate from the visible labelling duties of organisations that use AI.</p>
          <p>Non-compliance can lead to fines of up to €15 million or 3% of worldwide annual turnover. Organisations should clarify who reviews and labels AI-generated content, and where labels should appear.</p>`
      },
      closing: `
        <p><strong>Your feedback really counts.</strong> <a href="mailto:mail@stephanie-wieck.com">Write to me</a> and tell me which roles or topics you would like to see more of.</p>
        <p>Know someone who should see this? Share this page. Thank you for reading.</p>`
    },
    {
      n: 1,
      date: "2026-11-24",
      webFrom: "2026-11-24",
      title: "16 remote impact jobs in marketing and communications",
      intro: `
        <p><strong>Welcome to Remote Impact Jobs in Marketing &amp; Communications!</strong></p>
        <p>Every week, I collect remote roles in marketing and communications at organisations working on climate, democracy, culture, education and tech for good. All of them are open to people living in Europe, and I check each listing before it goes out.</p>
        <p>I'm Stephanie, a marketing and communications professional with more than 15 years of experience at NGOs, cultural institutions and start-ups. I started this newsletter because most remote job boards are built for the US, and good impact roles in Europe are hard to find.</p>
        <p><strong>This week: sixteen remote jobs, eight in marketing (including the job of the week) and eight in communications, plus two hybrid picks.</strong></p>`,
      alsoTitle: "Also worth a look",
      practice: {
        title: "💡 Practice note: Do the WhatsApp maths before you pitch it",
        html: `
          <p>WhatsApp is in many marketing plans for 2027, but the costs are often underestimated. Since July 2025, Meta has charged for every marketing message delivered through the WhatsApp Business Platform, and the rate depends on the recipient's country. For a number in Germany, it is currently about 11 cents per message. In much of Western Europe, it is around 5 cents. One campaign message to 10,000 German contacts therefore costs over 1,100 euros every time you send it. Since October 2026, replies in the chat also count, once you go over 1,000 a month.</p>
          <p>If you want to test WhatsApp without that budget, start with a WhatsApp Channel. It is free and doesn't expose your followers' phone numbers. Use the paid API for messages that really need to land in someone's chat, and calculate the cost per send before you promise any results.</p>`
      },
      closing: `
        <p><strong>Your feedback really counts.</strong> <a href="mailto:mail@stephanie-wieck.com">Write to me</a> and tell me which roles or topics you would like to see more of.</p>
        <p>Know someone who should see this? Share this page. Thank you for reading.</p>`
    }
  ],

  JOBS: [
    { issue: 3, jobOfWeek: true, category: "communications", radius: 2, title: "Vice President, Communications", org: "Global Fund for Women", field: "Women’s rights",
      meta: "Remote, within six hours of US Eastern time · $171,000 to $250,000 a year · Deadline 13 Dec", deadline: "2026-12-13",
      desc: "Global Fund for Women is looking for a Vice President to lead communications, from brand and storytelling to donor communications. The role asks for ten years’ experience in senior communications in gender justice.",
      url: "https://globalfundforwomen.bamboohr.com/careers/187" },

    { issue: 3, category: "marketing", radius: 2, title: "Social Media Content Producer (1-Year Fixed-Term)", org: "Health Care Without Harm", field: "Health and environment",
      meta: "Remote, with five hours’ overlap with US Eastern time · Deadline 15 Dec", deadline: "2026-12-15",
      desc: "Create content for Health Care Without Harm’s global channels, from short videos to carousels. This is a one-year fixed-term role, suitable for candidates with three years’ experience and a strong portfolio.",
      url: "https://recruiting.paylocity.com/Recruiting/Jobs/Details/4708738" },
    { issue: 3, category: "marketing", radius: 1, title: "Social Media & Communications Coordinator", org: "HERA Ocean Racing", field: "Ocean racing",
      meta: "Remote, part-time · Deadline 18 Dec", deadline: "2026-12-18",
      desc: "Edit reels for two professional sailors, write copy and respond to press enquiries at HERA Ocean Racing. Applications include a short reel of your own.",
      url: "https://docs.google.com/forms/d/e/1FAIpQLScv8ZeR7nJ69TDqe2UdLmtK_VY82dTs-uE_ediUiCHs_hy3Hw/viewform" },
    { issue: 3, category: "marketing", radius: 2, title: "Senior CRM Manager - Conversion & Lifecycle", org: "M-KOPA", field: "Financial inclusion",
      meta: "Remote, time zones UTC-1 to UTC+3 · No deadline", deadline: null,
      desc: "Manage two growth pods for conversion and the customer lifecycle at M-KOPA, with the prospect of leading one of them. Applicants should have at least five years’ CRM experience.",
      url: "https://jobs.ashbyhq.com/M-KOPA/9eea4c95-29e7-4479-8489-7011b91aba8c" },
    { issue: 3, category: "marketing", radius: 1, title: "Product Marketing Director, AI Infrastructure & Enterprise", org: "Axelera AI", field: "Energy-efficient AI chips",
      meta: "Remote across Europe, incl. UK · No deadline", deadline: null,
      desc: "Own the positioning and market presence of Axelera AI’s data centre products, from large tenders to joint launches with server makers. Ten years’ experience in product marketing for data centres and about 30 per cent travel are part of the deal.",
      url: "https://jobs.ashbyhq.com/axelera/764ba33a-a735-466d-8a18-9b5d59a4e5c8" },
    { issue: 3, category: "marketing", radius: 3, title: "Marketing and Communications Officer", org: "NIKI Digital Engineering", field: "Digital engineering for energy and health",
      meta: "Remote in Greece · No deadline", deadline: null,
      desc: "Support the marketing and customer relations of an engineering services provider, from communication strategies for product launches to industry events. Graduates in communication or marketing are the target group.",
      url: "https://apply.workable.com/niki-mepe/j/AF10A42D42/" },
    { issue: 3, category: "communications", radius: 1, title: "Head of Communications", org: "Crossref", field: "Open research infrastructure",
      meta: "Remote worldwide, with two hours’ overlap with UK time · $120,000 a year, or local equivalent · Deadline 29 Dec", deadline: "2026-12-29",
      desc: "Crossref, the not-for-profit behind open research infrastructure, wants someone to lead communications across all programmes and manage two Communications Managers. Leadership experience and very good written English are expected.",
      url: "https://www.crossref.org/jobs/2026-11-30-head-of-communications/" },
    { issue: 3, category: "communications", radius: 1, title: "Climate Change Adaptation Engagement Analyst", org: "UNDP", field: "Climate adaptation",
      meta: "Home-based, open to all applicants · Deadline 10 Dec", deadline: "2026-12-10",
      desc: "Turn climate adaptation findings into knowledge briefs and impact stories, and keep the programme’s websites up to date. The entry bar is a master’s degree and two years’ experience, or a bachelor’s degree and four.",
      url: "https://estm.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/38357" },
    { issue: 3, category: "communications", radius: 1, title: "Associate Manager, LAC", org: "Equality Now", field: "Women’s rights",
      meta: "Remote, from anywhere · $31,439 to $40,926 for the 12-month contract · Deadline 11 Dec", deadline: "2026-12-11",
      desc: "Build Equality Now’s communications work for Latin America and the Caribbean as a consultant. Candidates need fluent Spanish and English and five years’ experience in communications.",
      url: "https://equalitynow.bamboohr.com/careers/75" },
    { issue: 3, category: "communications", radius: 1, title: "Communications and Storytelling Consultant", org: "IOCE", field: "Evaluation",
      meta: "Remote, part-time consultancy · Deadline 18 Dec", deadline: "2026-12-18",
      desc: "The umbrella organisation IOCE is offering a twelve-month part-time contract for communications and storytelling. Two years’ experience and very good English are key.",
      url: "https://ioce.net/communications-and-storytelling-consultant-2026/" },
    { issue: 3, category: "communications", radius: 1, title: "Communications Associate", org: "Climate Collective Foundation", field: "Climate tech",
      meta: "Remote · No deadline", deadline: null,
      desc: "Draft and publish content for Climate Collective’s programmes and flagship reports, from press releases to social media posts. The benchmark is four to seven years’ experience in communications or editorial work.",
      url: "https://climatecollective.zohorecruit.in/jobs/careers/34634000011192013" },
    { issue: 3, category: "communications", radius: 2, title: "Communications Manager, Large-Scale Fisheries", org: "The Nature Conservancy", field: "Nature conservation",
      meta: "Remote, in countries where TNC has an office · No deadline", deadline: null,
      desc: "Deliver communications for The Nature Conservancy’s Large-Scale Fisheries team, from media relations to specialist content. The role needs seven years’ experience in communications and media strategy.",
      url: "https://careers.tnc.org/us/en/job/JR104446/Communications-Manager-Large-Scale-Fisheries" },
    { issue: 3, category: "communications", radius: 2, title: "Communications & Growth Lead - Europe", org: "Meedan", field: "Tech for good",
      meta: "Remote, UTC to UTC+1 time zone preferred · No deadline", deadline: null,
      desc: "Meedan, which develops open-source tools to combat disinformation, needs a Communications & Growth Lead for Europe. The role reports to the Director of Strategic Partnerships and involves occasional travel.",
      url: "https://meedan.bamboohr.com/careers/77" },
    { issue: 3, category: "communications", radius: 2, title: "Editorial & Media Officer, AI Policy", org: "CeSIA", field: "AI policy",
      meta: "Remote in Europe or Paris · €55,000 to €75,000 a year · Deadline 15 Dec", deadline: "2026-12-15",
      desc: "Follow AI news, draft quick public reactions and write blog posts, op-eds and press releases for the Centre pour la Sécurité de l’IA. Two years’ experience in communications, journalism or public affairs is expected.",
      url: "https://cesia.org/en/careers/communications-advocacy-officer" },
    { issue: 3, category: "communications", radius: 2, title: "Campaign Lead (Maternity cover)", org: "Eurogroup for Animals", field: "Animal welfare",
      meta: "Brussels preferred, remote as a consultant with an EU work permit · Deadline 11 Jan", deadline: "2027-01-11",
      desc: "Take over as maternity cover from March to September 2027, leading Europe-wide animal welfare campaigns and managing a team of four. The role calls for eight to ten years’ experience in campaigning, communications or advocacy.",
      url: "https://eurogroupforanimals.org/who-we-are/jobs/campaign-lead-maternity-cover" },
    { issue: 3, category: "communications", radius: 2, title: "Communications Associate (freelance)", org: "In Place of War", field: "Arts and social change",
      meta: "Remote in the UK or a Western European time zone, freelance, one day a week · £600 a month · Deadline 5 Jan", deadline: "2027-01-05",
      desc: "In Place of War is looking for a freelancer to support the organisation’s communications and its climate project, EarthSonic, through social media posts, copywriting, website content and press relations. At least three years’ experience in communications and video editing in CapCut is key.",
      url: "https://www.inplaceofwar.net/jobs" },
    { issue: 3, category: "communications", radius: 1, title: "Communications Lead", org: "Trygg Mat Tracking", field: "Marine conservation",
      meta: "Remote in Europe, including the UK, or Africa, full-time or part-time · Deadline 11 Dec", deadline: "2026-12-11",
      desc: "The Norwegian organisation Trygg Mat Tracking, which combats illegal fishing, is looking for a Communications Lead to track down stories and turn them into articles, social media posts and campaigns. Five years’ experience in communications and a strong portfolio are a must.",
      url: "https://www.tm-tracking.org/post/we-re-hiring-communications-lead" },
    { issue: 3, category: "communications", radius: 4, title: "Senior Strategic Communications Manager (Internal)", org: "Trussell", field: "Poverty and social justice",
      meta: "Home-based in the UK · £57,405 a year · UK work permit required · Deadline 3 Jan", deadline: "2027-01-03",
      desc: "Drive forward internal communications at Trussell, the network of food banks, and keep staff on track with the new strategy. The role is permanent and involves occasional travel.",
      url: "https://www.trussell.org.uk/jobs/senior-strategic-communications-manager-internal" },
    { issue: 3, category: "communications", radius: 4, title: "Head of Communications", org: "John Muir Trust", field: "Nature conservation",
      meta: "Remote, with travel to the Trust’s sites as required · £42,000 to £48,000 a year · UK work permit required · No deadline", deadline: null,
      desc: "The John Muir Trust needs parental leave cover to lead its media relations and digital communications and to build the brand of the nature conservation charity. Candidates bring leadership experience and proven results with press campaigns.",
      url: "https://hr.moorepay.co.uk/hr/recruitment/role/ae49c4ef06ad6c040730fa8fc49c08cf/56089" },

    { issue: 3, category: "also", radius: 3, title: "Brand Media Manager", org: "WWF Germany", field: "Environment",
      meta: "Berlin, hybrid · Deadline 15 Dec", deadline: "2026-12-15",
      url: "https://www.wwf.de/ueber-uns/stellenangebote/stellenangebot/stelle/brand-media-manager-m-w-d-66euom2o" },
    { issue: 3, category: "also", radius: 3, title: "Head of Marketing and Communications", org: "Special Olympics Germany", field: "Sport and inclusion",
      meta: "Berlin, hybrid · Deadline 23 Dec", deadline: "2026-12-23",
      url: "https://special-olympics-deutschland.jobs.personio.de/job/2877595" },
    { issue: 3, category: "also", radius: 4, title: "Communications and Engagement Officer (Rapid Response)", org: "Energy & Climate Intelligence Unit", field: "Climate and energy",
      meta: "London, hybrid · £40,000 to £50,000 a year · UK work permit required · Deadline 10 Jan", deadline: "2027-01-10",
      url: "https://eciu.net/about/vacancies/comms-engagement-response" },

    { issue: 2, jobOfWeek: true, category: "communications", radius: 1, title: "Communications Specialist", org: "FAO", field: "Development, food and agriculture",
      meta: "Remote worldwide · 11-month contract · Deadline 11 Dec", deadline: "2026-12-11",
      desc: "You will raise the profile of FAO’s work on sustainable agrifood systems through copy and visuals for social media and presentations. The role asks for strong design and multimedia skills.",
      url: "https://jobs.fao.org/careersection/fao_external/jobdetail.ftl?job=2602397" },

    { issue: 2, category: "marketing", radius: 2, title: "Senior Manager, Marketing Strategy & Operations", org: "GiveDirectly", field: "Development cooperation",
      meta: "Remote in many European countries and the UK · £77,600 a year (UK) · No deadline", deadline: null,
      desc: "You will be responsible for the marketing strategy at GiveDirectly, an organisation that transfers money directly to people living in extreme poverty. The role involves travel two to five times a year.",
      url: "https://job-boards.greenhouse.io/givedirectly/jobs/4746653005" },
    { issue: 2, category: "marketing", radius: 1, title: "Open Source Marketing Specialist (Contractor)", org: "Linux Foundation", field: "Open source",
      meta: "Remote worldwide · $8,000 to $10,000 a month · Contractor · No deadline", deadline: null,
      desc: "You will plan and publish marketing content for Linux Foundation open-source projects. The role is on a contractor basis.",
      url: "https://careers.linuxfoundation.org/jobs/728226-open-source-marketing-specialist-contractor" },
    { issue: 2, category: "marketing", radius: 2, title: "Campaigning Fundraising", org: "HateAid", field: "Digital rights",
      meta: "Remote in Germany or the EU, EEA or Switzerland · No deadline", deadline: null,
      desc: "You will develop HateAid’s small-donation strategy and implement campaigns to attract new donors. The role asks for at least five years’ experience in fundraising and campaigning, and a C1 level of German.",
      url: "https://hateaid.jobs.personio.de/job/2905663" },
    { issue: 2, category: "marketing", radius: 3, title: "Mitarbeiter*in Marketing & Communication", org: "Animal Rights Watch (ARIWA)", field: "Animal rights",
      meta: "Remote or Berlin · No deadline", deadline: null,
      desc: "You will be responsible for ARIWA’s digital marketing and newsletter. The role asks for more than five years’ experience in marketing and communications, and a very good command of German.",
      url: "https://www.ariwa.org/stellenangebote/#marketing-communication" },
    { issue: 2, category: "marketing", radius: 2, title: "Fundraising & Development Director", org: "Ember", field: "Climate and energy think tank",
      meta: "Remote, overlap with London · £66,291 to £92,230 a year (UK) · Deadline 15 Dec", deadline: "2026-12-15",
      desc: "You will be responsible for institutional fundraising at the energy think tank Ember. The role is remote and requires a work permit in your country of residence.",
      url: "https://ember-energy.org/latest-updates/fundraising-development-director" },
    { issue: 2, category: "marketing", radius: 2, title: "Marketing & Content Associate", org: "Ambitious Impact", field: "Charity",
      meta: "Remote, overlap with London preferred · £45,000 to £90,000 a year · No deadline", deadline: null,
      desc: "You will be responsible for marketing and content at Ambitious Impact, a charity working in the fields of health and animal welfare. Early applications are encouraged.",
      url: "https://www.ambitiousimpact.com/careers" },
    { issue: 2, category: "marketing", radius: 3, title: "Marketing Coordinator / Projektleitung Marketing (m/w/d)", org: "Animal Equality Germany", field: "Animal welfare",
      meta: "Remote in Germany · No deadline", deadline: null,
      desc: "You will be leading marketing projects at Animal Equality Germany. The role is permanent, full-time and based in Germany, working from home. Excellent German and very good English are required.",
      url: "https://animal-equality-germany-ev.jobs.personio.com/job/2516091" },
    { issue: 2, category: "marketing", radius: 4, title: "Head of Marketing", org: "The Cyber Helpline", field: "Digital security",
      meta: "Remote, UK · £50,000 to £55,000 a year · UK work permit required · Deadline 25 Dec", deadline: "2026-12-25", ukPermit: true,
      desc: "You are in charge of marketing for a charity that supports people who have experienced online fraud or abuse.",
      url: "https://thecyberhelpline.com/head-of-marketing" },

    { issue: 2, category: "communications", radius: 2, title: "Director of International Media Strategy", org: "Diaspora Alliance", field: "Democracy, human rights",
      meta: "Remote, based in Berlin or Paris · €64,000 to €83,000 a year · Deadline 10 Dec", deadline: "2026-12-10",
      desc: "You will be responsible for the international media strategy of an organisation that works against antisemitism and its political exploitation. The role asks for PR experience and international media contacts.",
      url: "https://careercenter.gainpower.org/job/director-of-international-media-strategy/86950885/" },
    { issue: 2, category: "communications", radius: 3, title: "Redakteur*in Social Media & Influencer Relations", org: "teilensWert", field: "Democracy",
      meta: "Remote in Germany · €4,210 a month · Deadline 20 Dec", deadline: "2026-12-20",
      desc: "You will expand a network of influencers from culture and entertainment who share content on democracy and social justice. The role asks for two years’ editorial experience and a very good command of German.",
      url: "https://teilenswert.de/ausschreibung-redaktion-influencer-relations/" },
    { issue: 2, category: "communications", radius: 3, title: "Communications & Press Officer", org: "AAP Animal Advocacy and Protection", field: "Animal welfare",
      meta: "Remote in Germany · €3,700 to €4,718 a month · Deadline 14 Dec", deadline: "2026-12-14",
      desc: "You will be responsible for press relations in Germany for AAP, an organisation that rescues exotic mammals such as primates and big cats. The role asks for five years’ experience and native-level German.",
      url: "https://stichtingaap.onlinevacatures.nl/en/job/394064" },
    { issue: 2, category: "communications", radius: 1, title: "Communications Director and Staff Director", org: "CARMA", field: "AI risks",
      meta: "Remote worldwide, outside the US · $90,000 to $150,000 a year · No deadline", deadline: null,
      desc: "You will be in charge of communications and the team at CARMA, an organisation focusing on the risks of AI. The role is on a contractor basis, with no visa sponsorship.",
      url: "https://jobs.lever.co/futureof-life/72a3023b-538b-49e5-aba0-29a16d809f00" },
    { issue: 2, category: "communications", radius: 4, title: "Digital Communications Officer", org: "Surviving Economic Abuse", field: "Human rights",
      meta: "Remote, UK · £35,000 a year · UK work permit required · Deadline 10 Dec", deadline: "2026-12-10", ukPermit: true,
      desc: "You will be responsible for the digital communications of an organisation that campaigns against economic abuse in relationships. Due to an exception in UK equality legislation, this post is restricted to women.",
      url: "https://survivingeconomicabuse.org/jobs-at-sea/digital-communications-officer/" },
    { issue: 2, category: "communications", radius: 1, title: "Communications Manager", org: "Current AI", field: "AI for the public good",
      meta: "Paris or remote · No deadline", deadline: null,
      desc: "You will be responsible for developing the communications strategy for an organisation that promotes AI in the public interest. The job advert does not mention any country restrictions on remote working.",
      url: "https://aicurrent.bamboohr.com/careers/40" },

    { issue: 2, category: "also", radius: 3, title: "Project Communications Manager", org: "Ocean Energy Europe", field: "Climate, energy",
      meta: "Brussels, hybrid · €44,000 to €55,000 a year · Deadline 7 Dec", deadline: "2026-12-07",
      url: "https://www.eurobrussels.com/job_display/299424/Project_Communications_Manager_Ocean_Energy_Europe_Brussels_Belgium" },
    { issue: 2, category: "also", radius: 3, title: "CRM Fundraising Manager*in", org: "BUND", field: "Environment",
      meta: "Berlin, hybrid · €64,900 a year · No deadline", deadline: null,
      url: "https://www.greenjobs.de/stellenanzeige/crm-fundraising-manager--100156085" },

    { extra: true, webFrom: "2026-12-03", category: "communications", radius: 2, title: "Senior Narrative Strategist", org: "FrameWorks Institute", field: "Narrative change",
      meta: "Remote, core hours 9 am to 5 pm US Eastern time · $90,000 to $125,000 a year · Deadline 7 Dec", deadline: "2026-12-07",
      desc: "FrameWorks Institute is looking for someone who turns framing research into guides, workshops and advice for campaigns. Seven to ten years' experience in narrative strategy, communications or campaign work is asked for.",
      url: "https://www.frameworksinstitute.org/articles/senior-narrative-strategist/" },


    { issue: 1, category: "marketing", radius: 2, title: "Field Marketing Manager, Firefox Enterprise", org: "Mozilla", field: "Tech for Good",
      meta: "Remote in Germany or France · No deadline", deadline: null,
      desc: "Help Firefox win business customers across Germany and the EU. A B2B role with a public-interest product.",
      url: "https://www.mozilla.org/en-US/careers/position/gh/8360433/" },
    { issue: 1, category: "marketing", radius: 1, title: "Senior Marketing Manager", org: "Enode", field: "Climate",
      meta: "Remote-first in Europe · No deadline", deadline: null,
      desc: "A climate tech company working on the energy transition. Remote-first across Europe, with an optional office in Oslo.",
      url: "https://jobs.ashbyhq.com/enode/f3674a79-1c5e-4078-8f50-26de047fa794" },
    { issue: 1, category: "marketing", radius: 4, title: "Director of External Relations, Marketing & Communications", org: "Oak National Academy", field: "Education",
      meta: "Remote, UK · UK work permit required · Deadline 13 Dec", deadline: "2026-12-13", ukPermit: true,
      desc: "Lead on marketing, communications and external relations at the public body that provides free lesson resources to teachers across England. UK residence required.",
      url: "https://app.beapplied.com/apply/x5uyq17ipv" },
    { issue: 1, category: "marketing", radius: 3, title: "(Junior) Growth Associate", org: "Ostrom", field: "Climate",
      meta: "Berlin or remote · No deadline", deadline: null,
      desc: "Entry-level growth role at a Berlin start-up that makes it easy to switch to clean, fair electricity. Listed as Berlin or remote.",
      url: "https://www.ostrom.de/careers?ashby_jid=c2073b43-69b3-41d2-b914-d8fbf17dc8eb" },
    { issue: 1, category: "marketing", radius: 4, title: "GTM Product Marketing Lead", org: "tem", field: "Climate",
      meta: "Remote, UK · UK work permit required · No deadline", deadline: null, ukPermit: true,
      desc: "Lead go-to-market and product marketing at a company that connects businesses directly with renewable energy generators.",
      url: "https://jobs.ashbyhq.com/tem/98ab1a3d-9ee3-4de0-9010-6cef5cb84760" },
    { issue: 1, category: "marketing", radius: 4, title: "Campaign Manager", org: "tem", field: "Climate",
      meta: "Remote, UK · UK work permit required · No deadline", deadline: null, ukPermit: true,
      desc: "Run multi-channel brand campaigns from brief to final asset, including budgets, agencies, freelancers and events. A good fit for people with two to four years of experience in marketing, at an agency or in creative production.",
      url: "https://jobs.ashbyhq.com/tem/df267b27-dd61-4e06-8ff9-f9f5aa6d7057" },

    { issue: 1, category: "communications", radius: 2, title: "Communications Lead, Wikimedia Enterprise (Contract)", org: "Wikimedia Foundation", field: "Tech for Good",
      meta: "Remote in 8 European countries · No deadline", deadline: null,
      desc: "Lead communications for the commercial arm of Wikimedia, which provides Wikipedia data to large tech companies. Six-month contract, can be extended.",
      url: "https://job-boards.greenhouse.io/wikimedia/jobs/8248898" },
    { issue: 1, category: "communications", radius: 1, title: "Senior Communications Manager", org: "Every Casualty Counts", field: "Human rights",
      meta: "Fully remote, 0.6 FTE · Deadline 20 Dec", deadline: "2026-12-20",
      desc: "Lead communications and marketing at a small human rights charity that records every casualty of armed conflict. The role starts with a 12-month contract. Apply by email with your CV and a cover letter; the details are in the job description. The organisation is based in the UK. Anyone living outside the UK should check whether employment is possible before applying. The team offers an informal, confidential conversation for this purpose.",
      url: "https://everycasualty.org/wp-content/uploads/2026/11/Senior-Communications-Manager-JD-2026.pdf" },
    { issue: 1, category: "communications", radius: 2, title: "Writer", org: "Our World in Data", field: "Science communication",
      meta: "Oxford or remote · No deadline", deadline: null,
      desc: "Write about the world's biggest problems for a research publication read by millions. Office in Oxford, remote work possible, with some overlap with UK hours.",
      url: "https://ourworldindata.org/hiring-writer-2026" },
    { issue: 1, category: "communications", radius: 2, title: "Principal, Executive Communications", org: "Wikimedia Foundation", field: "Tech for Good",
      meta: "Remote in 8 European countries · No deadline", deadline: null,
      desc: "Shape communications for Wikimedia's leadership. Remote from the same eight European countries, working to US Eastern hours.",
      url: "https://job-boards.greenhouse.io/wikimedia/jobs/8138079" },
    { issue: 1, category: "communications", radius: 2, title: "Communications and Content Officer", org: "EBU", field: "Media",
      meta: "Remote in the EEA · Deadline 3 Jan", deadline: "2027-01-03",
      desc: "You will be responsible for day-to-day communications for EBU Sport and Eurovision Sport, from press material to media relations. The role asks for three to six years’ experience and contacts among sports journalists.",
      url: "https://ebujobs.teamtailor.com/jobs/8726000-communications-and-content-officer" },
    { issue: 1, category: "communications", radius: 3, title: "Policy Communications Lead, Europe", org: "Mozilla", field: "Digital rights",
      meta: "Remote in Belgium · No deadline", deadline: null,
      desc: "You will raise the profile of Mozilla’s tech policy positions in Europe, primarily through media relations. The role asks for five to ten years’ experience in policy communications. French or German is an advantage.",
      url: "https://job-boards.greenhouse.io/mozilla/jobs/8248212" },
    { issue: 1, category: "communications", radius: 2, title: "Global Director of Strategic & Political Communications", org: "Our Common Home", field: "Climate",
      meta: "Remote, occasional European hours · No deadline", deadline: null,
      desc: "You will build a central communications function for an organisation that builds support for environmental protection in around 19 countries. The role asks for knowledge of conservative and centre-right politics.",
      url: "https://ourcommonhome.teamtailor.com/jobs/8102703-global-director-of-strategic-political-communications" },  ]
};
