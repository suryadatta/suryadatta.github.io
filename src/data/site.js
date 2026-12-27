// All the words and numbers that repeat across pages live here.
export const links = {
  email: 'suryadatta1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suryadatta/',
  paper: 'https://www.scientificbulletin.upb.ro/static/pdfs/full6dc_120390.pdf',
};

export const numbers = [
  ['6,000+', 'salons and spas'],
  ['70+', 'countries'],
  ['2.9M+', 'bookings a month'],
  ['20M+', 'requests a day'],
];

export const cases = [
  { slug: 'rebooking', field: 'sky', big: '6 weeks', bigNote: 'from empty repository to production',
    title: 'A rebooking product, built alone',
    line: 'Staff can book a client’s next visit in one step, before the client leaves.',
    stack: 'React, TypeScript, Node.js, .NET, SQL Server', when: 'October to December 2026', role: 'Its only engineer, design to production' },
  { slug: 'slow-search', field: 'dark', big: '119 ms,', bigNote: 'down from 73 seconds',
    title: 'One word that slowed a search',
    line: 'A single OR made the database read 250M+ customer records to answer for one small salon.',
    stack: 'SQL Server, T-SQL', when: '2026', role: 'Found the cause and wrote the fix' },
  { slug: 'reliable-checkout', field: 'grey', big: '20,000+', bigNote: 'online checkouts a day',
    title: 'Making online checkout reliable',
    line: 'Every payment lands on the right order, the tax adds up, and a failed checkout leaves a record.',
    stack: 'C#, .NET, SQL Server, LaunchDarkly', when: '2025 to 2026', role: 'Led the work' },
  { slug: 'bug-investigator', field: 'mint', big: 'Every weekday', bigNote: 'morning, a first look at new bugs',
    title: 'An AI agent that investigates bugs',
    line: 'It reads the ticket, logs and code, then posts the likely cause and who is affected.',
    stack: 'Claude Code, agent skills, C#, New Relic', when: '2026', role: 'Designed and built it' },
  { slug: 'releases', field: 'sand', big: '27 repositories', bigNote: 'under one set of rules',
    title: 'Releases that don’t depend on one person',
    line: 'I turned a process that lived in people’s heads into tools any engineer can run.',
    stack: 'Claude Code skills, GitHub, Azure DevOps, LaunchDarkly', when: '2022, rebuilt in 2026', role: 'Designer and owner' },
  { slug: 'testing', field: 'sky', big: 'Every change', bigNote: 'has to pass unit tests before it merges',
    title: 'Catching bugs before they merge',
    line: 'Our tests ran too late to stop a bad change, so I moved them to where the code changes.',
    stack: 'C#, NUnit, Playwright, TestRail', when: '2026', role: 'Drove it from idea to team habit' },
  { slug: 'payment-service', field: 'dark', big: '3,200+', bigNote: 'automated tests passing, not live yet',
    title: 'Moving card payments to .NET 10',
    line: 'I’m rebuilding the service behind Booker’s card payments, without changing how other systems call it.',
    stack: '.NET 10, ASP.NET Core, Docker, Linux, Azure', when: 'December 2026, in progress', role: 'Leading and building it' },
];

export const more = [
  ['Answers without waiting for a developer', 'I got Claude added to the channels where our support teams ask questions, connected to our code and logs. They often get an answer in minutes.'],
  ['One request, followed everywhere', 'I added an ID that travels with a request from the browser through the APIs to the payment services, so a failure can be traced from end to end.'],
  ['Teaching testers to use AI', 'I showed two QA engineers how to test with AI, one to one. Both now fix bugs as well. I also ran two team sessions and started a channel for sharing what works.'],
  ['An easier first week', 'I built a guided setup that teaches a new engineer, or their AI agent, the rules and layout of a large codebase on day one.'],
  ['A backup card for memberships', 'When the saved card has expired or is missing, the payment moves to another valid card, so members keep their benefits.'],
  ['A browser update that covered our pages', 'A Chrome release made our banner hide part of every page. I had the fix live within a day.'],
];

export const habits = [
  ['I measure before I fix', 'First I find the real cause and how many customers it touches. That decides how fast to move and shows when it’s truly over.'],
  ['I stay after the launch', 'My work ships with alerts and a daily check on production. I want to hear about a problem before a customer has to tell us.'],
  ['I write decisions down', 'A shared log of what we chose and why saves the same debate from happening twice.'],
  ['I change my mind when the evidence does', 'I used to write long guides for AI agents. Shorter ones worked better, so I cut them back and moved the rules that matter into tests.'],
];

export const jobs = [
  { when: '2024 to now', title: 'Software Engineer III', where: 'Playlist (Mindbody, Booker)', points: [
    'Led and built a new rebooking product as its only engineer, ahead of plan.',
    'Moving the card payment service from .NET Framework to .NET 10 and Linux containers, now in testing.',
    'Led recurring membership discounts from the database through automatic charging to the API and admin screens.',
    'Set one standard across 27 repositories and made unit tests a required check on the main codebase.',
    'Reviewed 350+ pull requests in 2026. Member of the India engineering interview panel.' ] },
  { when: '2023 to 2024', title: 'Software Engineer II', where: 'Playlist (Mindbody, Booker)', points: [
    'Delivered tipping in Ember.js with the Stripe SDK.',
    'Built cancellation tax for Canada alone, with receipts and reports.',
    'Extended an employee schedule API that cut response times by 78%.' ] },
  { when: '2021 to 2023', title: 'Software Engineer', where: 'Playlist (Mindbody, Booker)', points: [
    'Built membership APIs for a large salon brand.',
    'Designed the release process when the team took over releases.' ] },
  { when: '2018 to 2021', title: 'Graduate Engineer Trainee, then Software Engineer', where: 'LTI (Larsen & Toubro Infotech)', points: [
    'Built the underwriting and messaging modules of a B2B insurance site from scratch.',
    'Automated client sign-in with SAML and OAuth 2.0. Won the LTI Pride award.' ] },
];

export const skills = [
  ['Frontend', 'React, TypeScript, JavaScript, Ember.js, shadcn/ui'],
  ['Backend', 'C#, .NET, ASP.NET Web API, REST APIs, microservices, Node.js, WCF'],
  ['Data and messaging', 'SQL Server, query tuning, Redis, Azure Service Bus'],
  ['AI engineering', 'AI agents and skills, Claude Code, code review evals, AI-driven testing'],
  ['Cloud and delivery', 'Azure, Azure DevOps, Docker, CI/CD, LaunchDarkly'],
  ['Testing and monitoring', 'NUnit, Vitest, Playwright, New Relic, Application Insights, OpenTelemetry'],
];
