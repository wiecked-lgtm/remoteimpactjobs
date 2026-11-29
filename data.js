/*
  Remote Impact Jobs: all content in one file.
  Weekly update: add the new issue at the TOP of ISSUES and its jobs to JOBS.
  category: "marketing" | "communications" | "also"
  deadline: "YYYY-MM-DD" (job disappears from /jobs after this day) or null for rolling / no deadline
  ukPermit: true adds "UK work permit required"
  Embargo: an issue and its jobs appear on the site on the Friday after "date" (date + 3 days).
  To show it on another day, add webFrom: "YYYY-MM-DD" to the issue.
*/
window.RIJ = {
  ISSUES: [
    {
      n: 2,
      date: "2026-12-01",
      title: "25 remote impact jobs in marketing and communications",
      intro: `
        <p><strong>This week: 21 new remote jobs, including 12 in marketing and 9 in communications (with the job of the week), plus three more tips worth checking out.</strong></p>
        <p>You can find the jobs from last week that are still open in the <a href="/jobs">job list</a>.</p>`,
      alsoTitle: "Also worth a look",
      practice: {
        title: "💡 Practice note: Test the campaign before you spend money on adverts",
        html: `
          <p>Many teams book adverts before they know whether their message and landing page are effective. There's a cheaper way to find out. First, send the campaign as a short email sequence to a small, active group on your mailing list and direct all clicks to a single landing page. After a week, check how many people open the page and how many take the next step. Set UTM parameters so that you can see the source for every sign-up. Only once the message and the page are working effectively is it worth spending your budget on paid reach. That way, you're buying reach for something that's already delivering results.</p>`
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
    { issue: 2, category: "marketing", title: "Fundraising & Development Director", org: "Ember", field: "Climate and energy think tank",
      meta: "Remote, overlap with London · Deadline 15 Dec", deadline: "2026-12-15",
      desc: "You will be responsible for institutional fundraising at the energy think tank Ember. The role is remote and requires a work permit in your country of residence. The salary is based on the UK pay scale.",
      url: "https://ember-energy.org/latest-updates/fundraising-development-director" },
    { issue: 2, category: "marketing", title: "Marketing & Content Associate", org: "Ambitious Impact", field: "Charity",
      meta: "Remote, overlap with London preferred · No deadline", deadline: null,
      desc: "You'll be responsible for marketing and content at Ambitious Impact, a charity working in the fields of health and animal welfare. The role is full-time, flexible and suitable for remote working. Applications are made via an expression of interest form; early applications are encouraged.",
      url: "https://animaladvocacycareers.org/job/marketing-content-associate/" },
    { issue: 2, category: "marketing", title: "Marketing Coordinator / Projektleitung Marketing (m/w/d)", org: "Animal Equality Germany", field: "Animal welfare",
      meta: "Remote in Germany · German required · No deadline", deadline: null,
      desc: "You will be leading marketing projects at Animal Equality Germany. The role is permanent, full-time and based in Germany, working from home. Excellent German and very good English are required.",
      url: "https://animaladvocacycareers.org/job/marketing-coordinator-marketing-project-lead/" },
    { issue: 2, category: "marketing", title: "Industry Partnerships Manager", org: "Shrimp Welfare Project", field: "Animal welfare",
      meta: "Remote worldwide, Europe/UK preferred · No deadline", deadline: null,
      desc: "You will be establishing corporate partnerships for the Shrimp Welfare Project. The role is full-time, permanent and can be carried out remotely from anywhere in the world, preferably from Europe or the United Kingdom. Willingness to travel is expected. Communication forms only part of the role.",
      url: "https://www.shrimpwelfareproject.org/join-us" },
    { issue: 2, category: "communications", title: "Media Intelligence Analyst", org: "Meliore Foundation", field: "Climate",
      meta: "Remote, within 3 hours of CET · Deadline 4 Dec", deadline: "2026-12-04",
      desc: "You will monitor and analyse media for the Meliore Foundation, which works on climate solutions. The role is full-time and entirely remote. Two to five years' experience is required.",
      url: "https://careers.meliorefoundation.org/en/postings/c972063f-e837-49af-9666-43225037dfae" },
    { issue: 2, category: "communications", title: "Communications Director and Staff Director", org: "CARMA", field: "AI risks",
      meta: "Remote worldwide, outside the US · No deadline", deadline: null,
      desc: "You will be responsible for communications at CARMA, an organisation focusing on the risks of AI. The role is remote and open to candidates worldwide (excluding the US) on a contractor basis, with no visa sponsorship available. Around a third of the role involves communications.",
      url: "https://jobs.lever.co/futureof-life/72a3023b-538b-49e5-aba0-29a16d809f00" },
    { issue: 2, jobOfWeek: true, category: "communications", title: "Communications Specialist", org: "FAO", field: "Development, food and agriculture",
      meta: "Remote worldwide · 11-month contract · Deadline 11 Dec", deadline: "2026-12-11",
      desc: "You will raise the profile of FAO's work on transforming agrifood systems through copy, infographics, social media visuals, videos and presentations. You will translate complex technical content into accessible formats and advise the team on communication strategies. The role asks for strong design and multimedia skills (Adobe, Canva), at least five years' (consultant) or two years' (PSA) experience in communications, and a very good command of English.",
      url: "https://jobs.fao.org/careersection/fao_external/jobdetail.ftl?job=2602397" },

    { issue: 2, category: "marketing", title: "Senior Manager, Marketing Strategy & Operations", org: "GiveDirectly", field: "Development cooperation",
      meta: "Remote in many European countries and the UK · No deadline", deadline: null,
      desc: "You will be responsible for the marketing strategy and the processes behind the campaigns run by GiveDirectly, an organisation that transfers cash directly to people living in extreme poverty. You will be required to travel two to five times a year. There is no visa sponsorship available for the UK and the USA.",
      url: "https://job-boards.greenhouse.io/givedirectly/jobs/4746653005" },
    { issue: 2, category: "marketing", title: "Senior Content & Communications Manager", org: "Carbonfuture", field: "Climate",
      meta: "Remote in Europe · No deadline", deadline: null,
      desc: "You are responsible for content and communications at a climate-tech company that makes carbon removal verifiable. Some team meetings take place on-site.",
      url: "https://job-boards.greenhouse.io/carbonfuture/jobs/4816435101" },
    { issue: 2, category: "marketing", title: "Open Source Marketing Specialist (Contractor)", org: "Linux Foundation", field: "Open source",
      meta: "Remote worldwide · Contractor · No deadline", deadline: null,
      desc: "You will plan and publish marketing content for Linux Foundation open-source projects. The role is on a contractor basis.",
      url: "https://careers.linuxfoundation.org/jobs/728226-open-source-marketing-specialist-contractor" },
    { issue: 2, category: "marketing", title: "Senior Social Media Manager, Agentic AI Foundation (Contractor)", org: "Linux Foundation", field: "Open source",
      meta: "Remote worldwide · Contractor · No deadline", deadline: null,
      desc: "You will manage the social media channels of the Agentic AI Foundation, which operates under the umbrella of the Linux Foundation. The job advert does not specify whether remote working from Europe is possible.",
      url: "https://careers.linuxfoundation.org/jobs/716739-senior-social-media-manager-contractor-role" },
    { issue: 2, category: "marketing", title: "Growth Manager, Paid Media", org: "GiveDirectly", field: "Development cooperation",
      meta: "Remote, overlap with East African time · No deadline", deadline: null,
      desc: "You will manage the paid campaigns that GiveDirectly uses to attract new donors. The advert does not specify which countries in Europe are eligible, so it is worth enquiring in advance.",
      url: "https://job-boards.greenhouse.io/givedirectly/jobs/4739969005" },
    { issue: 2, category: "marketing", title: "Campaigning Fundraising", org: "HateAid", field: "Digital rights",
      meta: "Remote in Germany or the EU, EEA or Switzerland · German required · No deadline", deadline: null,
      desc: "You will develop HateAid's small-donation strategy and implement online and offline campaigns designed to attract new donors and retain existing ones. The role asks for at least five years' experience in fundraising and campaigning, experience with petitions and storytelling, and a C1 level of German.",
      url: "https://hateaid.jobs.personio.de/job/2905663" },
    { issue: 2, category: "marketing", title: "Mitarbeiter*in Marketing & Communication", org: "Animal Rights Watch (ARIWA)", field: "Animal rights",
      meta: "Remote or Berlin · German required · No deadline", deadline: null,
      desc: "You will be responsible for digital marketing and performance marketing across social media, the website and the newsletter, as well as SEO and GEO. You will write copy for the website and campaigns, and manage the newsletter in terms of both content and technical aspects. The role asks for more than five years' experience in marketing and communications, and a very good command of German.",
      url: "https://www.ariwa.org/stellenangebote/#marketing-communication" },
    { issue: 2, category: "marketing", title: "Head of Marketing", org: "The Cyber Helpline", field: "Digital security",
      meta: "Remote, UK · UK work permit required · Deadline 25 Dec", deadline: "2026-12-25", ukPermit: true,
      desc: "You are in charge of marketing for a charity that supports people who have experienced online fraud or abuse. The advert is on CharityJob.",
      url: "https://www.charityjob.co.uk/jobs/the-cyber-helpline/head-of-marketing/1092128" },

    { issue: 2, category: "communications", title: "Communications & Growth Lead", org: "Meedan", field: "Tech for Good",
      meta: "Remote in Europe, UTC to UTC+3 · No deadline", deadline: null,
      desc: "You bring together communication and growth at Meedan, a not-for-profit organisation that uses technology to combat disinformation.",
      url: "https://meedan.bamboohr.com/careers/75" },
    { issue: 2, category: "communications", title: "Director of International Media Strategy", org: "Diaspora Alliance", field: "Democracy, human rights",
      meta: "Remote, based in Berlin or Paris · No deadline", deadline: null,
      desc: "You will be responsible for the international media strategy of an organisation that campaigns against antisemitism and its political exploitation. The role requires experience in public relations and narrative strategy, as well as contacts within the international media. Please apply by email. The advert is on Idealist.",
      url: "https://www.idealist.org/en/nonprofit-job/7bea5a50934b40d1b306dc54f6be97d2-director-of-international-media-strategy-diaspora-alliance-new-york" },
    { issue: 2, category: "communications", title: "Redakteur*in Social Media & Influencer Relations", org: "teilensWert", field: "Democracy",
      meta: "Remote in Germany · German required · Deadline 20 Dec", deadline: "2026-12-20",
      desc: "You will expand the network of prominent influencers from culture, entertainment and music who share content on democracy, environmental protection and social justice with their communities. You will research topics, create copy and graphics for social media campaigns, and fact-check. The role asks for at least two years' editorial experience, knowledge of Canva, very good German and good English.",
      url: "https://teilenswert.de/ausschreibung-redaktion-influencer-relations/" },
    { issue: 2, category: "communications", title: "Digital Communications Officer", org: "Surviving Economic Abuse", field: "Human rights",
      meta: "Remote, UK · UK work permit required · Deadline 10 Dec", deadline: "2026-12-10", ukPermit: true,
      desc: "You will be responsible for the digital communications of an organisation that campaigns against economic abuse in relationships. Due to an exception in UK equality legislation, this post is restricted to women.",
      url: "https://survivingeconomicabuse.org/jobs-at-sea/digital-communications-officer/" },
    { issue: 2, category: "communications", title: "Communications Manager", org: "Current AI", field: "AI for the public good",
      meta: "Paris or remote · No deadline", deadline: null,
      desc: "You will be responsible for developing the communications strategy for an organisation that promotes AI in the public interest. The job advert does not mention any country restrictions on remote working.",
      url: "https://aicurrent.bamboohr.com/careers/40" },
    { issue: 2, category: "communications", title: "Communications Officer", org: "GuildHE", field: "Higher education policy",
      meta: "Remote, UK · UK work permit required · Deadline 27 Dec", deadline: "2026-12-27", ukPermit: true,
      desc: "You'll be managing communications for an association that represents universities in England. The advert is on CharityJob.",
      url: "https://www.charityjob.co.uk/jobs/guildhe/communications-officer/1092296" },

    { issue: 2, category: "also", title: "Communications Lead", org: "Greenlyte Carbon Technologies", field: "Climate",
      meta: "Essen, hybrid · German required · No deadline", deadline: null,
      url: "https://greenlyte-carbon-technologies-gmbh.jobs.personio.de/job/2849507" },
    { issue: 2, category: "also", title: "Project Communications Manager", org: "Ocean Energy Europe", field: "Climate, energy",
      meta: "Brussels, hybrid · Deadline 7 Dec", deadline: "2026-12-07",
      url: "https://www.eurobrussels.com/job_display/299424/Project_Communications_Manager_Ocean_Energy_Europe_Brussels_Belgium" },
    { issue: 2, category: "also", title: "CRM Fundraising Manager*in", org: "BUND", field: "Environment",
      meta: "Berlin, hybrid · German required · No deadline", deadline: null,
      url: "https://www.greenjobs.de/stellenanzeige/crm-fundraising-manager--100156085" },

    { issue: 1, jobOfWeek: true, category: "marketing", title: "Head of Marketing", org: "Wikimedia Foundation", field: "Tech for Good",
      meta: "Remote in 8 European countries · No deadline", deadline: null,
      desc: "Wikimedia is looking for a Head of Marketing to grow the audience of Wikipedia and its sister projects. You can work from Germany, France, Italy, the Netherlands, Poland, Spain, Switzerland or the UK. Pay is set by country; the US range (143,478 to 217,585 USD) is only a guide.",
      url: "https://job-boards.greenhouse.io/wikimedia/jobs/8127761" },

    { issue: 1, category: "marketing", title: "Field Marketing Manager, Firefox Enterprise", org: "Mozilla", field: "Tech for Good",
      meta: "Remote in Germany or France · No deadline", deadline: null,
      desc: "Help Firefox win business customers across Germany and the EU. A B2B role with a public-interest product.",
      url: "https://www.mozilla.org/en-US/careers/position/gh/8360433/" },
    { issue: 1, category: "marketing", title: "Senior Marketing Manager", org: "Enode", field: "Climate",
      meta: "Remote-first in Europe · No deadline", deadline: null,
      desc: "A climate tech company working on the energy transition. Remote-first across Europe, with an optional office in Oslo.",
      url: "https://jobs.ashbyhq.com/enode/f3674a79-1c5e-4078-8f50-26de047fa794" },
    { issue: 1, category: "marketing", title: "Director of External Relations, Marketing & Communications", org: "Oak National Academy", field: "Education",
      meta: "Remote, UK · UK work permit required · 110,660 GBP + 11% pension · Deadline 13 Dec", deadline: "2026-12-13", ukPermit: true,
      desc: "Lead on marketing, communications and external relations at the public body that provides free lesson resources to teachers across England. UK residence required.",
      url: "https://app.beapplied.com/apply/x5uyq17ipv" },
    { issue: 1, category: "marketing", title: "(Junior) Growth Associate", org: "Ostrom", field: "Climate",
      meta: "Berlin or remote · Salary not listed · No deadline", deadline: null,
      desc: "Entry-level growth role at a Berlin start-up that makes it easy to switch to clean, fair electricity. Listed as Berlin or remote.",
      url: "https://www.ostrom.de/careers?ashby_jid=c2073b43-69b3-41d2-b914-d8fbf17dc8eb" },
    { issue: 1, category: "marketing", title: "GTM Product Marketing Lead", org: "tem", field: "Climate",
      meta: "Remote, UK · UK work permit required · Salary not listed · No deadline", deadline: null, ukPermit: true,
      desc: "Lead go-to-market and product marketing at a company that connects businesses directly with renewable energy generators.",
      url: "https://jobs.ashbyhq.com/tem/98ab1a3d-9ee3-4de0-9010-6cef5cb84760" },
    { issue: 1, category: "marketing", title: "Campaign Manager", org: "tem", field: "Climate",
      meta: "Remote, UK · UK work permit required · Salary not listed · No deadline", deadline: null, ukPermit: true,
      desc: "Run multi-channel brand campaigns from brief to final asset, including budgets, agencies, freelancers and events. A good fit for people with two to four years of experience in marketing, at an agency or in creative production.",
      url: "https://jobs.ashbyhq.com/tem/df267b27-dd61-4e06-8ff9-f9f5aa6d7057" },

    { issue: 1, category: "communications", title: "Communications Lead, Wikimedia Enterprise (Contract)", org: "Wikimedia Foundation", field: "Tech for Good",
      meta: "Remote in 8 European countries · No deadline", deadline: null,
      desc: "Lead communications for the commercial arm of Wikimedia, which provides Wikipedia data to large tech companies. Six-month contract, can be extended.",
      url: "https://job-boards.greenhouse.io/wikimedia/jobs/8248898" },
    { issue: 1, category: "communications", title: "Senior Communications Manager", org: "Every Casualty Counts", field: "Human rights",
      meta: "Fully remote, 0.6 FTE · 24,285 GBP (40,476 GBP full-time) · Deadline 20 Dec", deadline: "2026-12-20",
      desc: "Lead communications and marketing at a small human rights charity that records every casualty of armed conflict. The role starts with a 12-month contract. Apply by email with your CV and a cover letter; the details are in the job description. The organisation is based in the UK. Anyone living outside the UK should check whether employment is possible before applying. The team offers an informal, confidential conversation for this purpose.",
      url: "https://everycasualty.org/wp-content/uploads/2026/11/Senior-Communications-Manager-JD-2026.pdf" },
    { issue: 1, category: "communications", title: "Writer", org: "Our World in Data", field: "Science communication",
      meta: "Oxford or remote · 80,000 to 120,000 GBP · Rolling", deadline: null,
      desc: "Write about the world's biggest problems for a research publication read by millions. Office in Oxford, remote work possible, with some overlap with UK hours.",
      url: "https://ourworldindata.org/hiring-writer-2026" },
    { issue: 1, category: "communications", title: "Principal, Executive Communications", org: "Wikimedia Foundation", field: "Tech for Good",
      meta: "Remote in 8 European countries · US range 144,765 to 220,063 USD · No deadline", deadline: null,
      desc: "Shape communications for Wikimedia's leadership. Remote from the same eight European countries, working to US Eastern hours.",
      url: "https://job-boards.greenhouse.io/wikimedia/jobs/8138079" },
    { issue: 1, category: "communications", title: "Communications and Content Officer", org: "European Broadcasting Union (EBU)", field: "Public service media",
      meta: "Fully remote in the EEA · Salary not listed · Deadline 3 Jan 2027", deadline: "2027-01-03",
      desc: "Tell the stories of EBU Sport and Eurovision Sport for the alliance of Europe's public service media. Press releases, media relations, social-first content and video. Fully remote within the EEA.",
      url: "https://ebujobs.teamtailor.com/jobs/8726000-communications-and-content-officer" },
    { issue: 1, category: "communications", title: "Policy Communications Lead, Europe", org: "Mozilla", field: "Tech for Good",
      meta: "Remote in Belgium · No deadline", deadline: null,
      desc: "Lead Mozilla's public messaging on privacy, AI, open source and competition in Europe, including media relations and spokesperson preparation.",
      url: "https://www.mozilla.org/en-US/careers/position/gh/8248212/" },
    { issue: 1, category: "communications", title: "Global Director of Strategic & Political Communications", org: "Our Common Home", field: "Climate",
      meta: "Fully remote worldwide, some European hours · Salary not listed · No deadline", deadline: null,
      desc: "Build a global communications function that helps trusted local voices make caring for nature mainstream. You will work with partner organisations in around 19 countries.",
      url: "https://ourcommonhome.teamtailor.com/jobs/8102703-global-director-of-strategic-political-communications" },

    { issue: 1, category: "also", title: "Campaigner:in/Referent:in für Gasausstieg in Kommunen", org: "Umweltinstitut München", field: "Climate",
      meta: "Munich, partly remote · 30 to 39 hours a week · Deadline 7 Dec", deadline: "2026-12-07",
      url: "https://umweltinstitut.org/wp-content/uploads/2026/11/20261119_Ausschreibung-Referentin-kommunaler-Gasausstieg.pdf" }
  ]
};
