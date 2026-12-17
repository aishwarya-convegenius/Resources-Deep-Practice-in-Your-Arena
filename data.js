/* AAI-E-MC2-S02-RES01 · Resources · Deep Practice in Your Arena
   10 open resources. English only. One place to edit: this file feeds both the learner list and the internal log.
   checked = date the link was opened (script and, where noted, a desktop browser). Phone check is a human step and must be done before launch. */
window.RES = {
  pc: 'PC 3.1 to 3.5',
  checked: '2026-12-17',
  review: '2027-03-17',
  focus: [
    { k: 'source', n: 'Find the source' },
    { k: 'format', n: 'Know the format' },
    { k: 'version', n: 'Check it is current' },
    { k: 'numbers', n: 'Check the numbers' }
  ],
  items: [
    {
      id: 'R01', focus: ['source', 'format'], arena: 'life',
      title: 'myScheme: find government schemes',
      provider: 'MeitY · Digital India Corporation',
      format: 'Official portal', time: '10 minutes to explore', level: 'Easy',
      access: 'Free. No sign-in to browse.',
      url: 'https://www.myscheme.gov.in/',
      why: 'The official place to read what a government scheme says about who can apply, what it gives and which documents it asks for.',
      add: 'Shows you what an official scheme page looks like, so you can compare an AI summary against it.',
      use: 'Open one scheme and read its details and documents. Compare with an AI summary line by line. Use made-up details if you try "Find Schemes For You".',
      note: 'Page opened in a desktop browser on the check date. Home page shows search, categories, states and ministries. About 5,270 schemes listed on the page.'
    },
    {
      id: 'R02', focus: ['source', 'version'], arena: 'life',
      title: 'National Scholarship Portal',
      provider: 'Government of India · NSP',
      format: 'Official portal', time: '10 minutes to explore', level: 'Easy',
      access: 'Free. Registration is needed only to apply.',
      url: 'https://scholarships.gov.in/',
      why: 'Scholarship rules, dates and documents are set here. A notice on this site beats a forward or a video.',
      add: 'Practice for checking a last date or a list of documents against the notice, not against a summary.',
      use: 'Find one notice. Note its date, its last date and its documents. Check an AI checklist against them. Do not register while practising.',
      note: 'Page title confirmed by script on the check date. Not opened in a browser.'
    },
    {
      id: 'R03', focus: ['version', 'source'], arena: 'life',
      title: 'The Gazette of India (eGazette)',
      provider: 'Directorate of Printing · Government of India',
      format: 'Official portal', time: '15 minutes to explore', level: 'Medium',
      access: 'Free. No sign-in to read.',
      url: 'https://egazette.gov.in/',
      why: 'Published notifications are the legal record. It shows when a rule was changed and on what date.',
      add: 'Teaches that a notice has a date, and that a newer one can replace an older one.',
      use: 'Open the latest list. Pick one entry and note the ministry, the subject and the publish date.',
      note: 'Page title confirmed by script on the check date. Not opened in a browser. Search pages can be slow.'
    },
    {
      id: 'R04', focus: ['source', 'format'], arena: 'study',
      title: 'NCERT textbooks',
      provider: 'NCERT',
      format: 'Official textbooks (online and PDF)', time: 'Browse a chapter in 15 minutes', level: 'Easy',
      access: 'Free to read and download.',
      url: 'https://ncert.nic.in/textbook.php',
      why: 'Current official textbooks, with chapter lists, by class and subject.',
      add: 'A model of a current, named academic source with a clear chapter order you can compare an AI summary against.',
      use: 'Pick a class and subject. Compare an AI chapter list with the book\'s own contents. School level, so use it as a model of how to check.',
      note: 'Page title confirmed by script on the check date. Not opened in a browser. School-level content.'
    },
    {
      id: 'R05', focus: ['source', 'format'], arena: 'work',
      title: 'Bharat Skills: ITI trade study material',
      provider: 'Directorate General of Training (DGT) · Ministry of Skill Development and Entrepreneurship',
      format: 'Official portal (e-books, videos, question bank)', time: '15 minutes to explore', level: 'Easy',
      access: 'Free. No sign-in seen.',
      url: 'https://bharatskills.gov.in/',
      why: 'The official home of ITI trade curriculum, e-books and videos, by trade and session.',
      add: 'Shows where a trade\'s approved syllabus and practical books live, so you check AI output against them.',
      use: 'Open your trade. Look under "QP and Curriculum" and "Study material". Note the session and language of each book.',
      note: 'Home page and the Fitter trade page opened in a desktop browser on the check date. Page lists e-books by session and language. Some images blocked by the site\'s own settings.'
    },
    {
      id: 'R06', focus: ['source', 'version'], arena: 'study',
      title: 'Evaluating Resources',
      provider: 'UC Berkeley Library',
      format: 'Short web guide', time: 'About 15 minutes', level: 'Easy',
      access: 'Free. No sign-in.',
      url: 'https://guides.lib.berkeley.edu/evaluating-resources',
      why: 'A simple checklist for judging who wrote a source, when it was written and whether it was updated.',
      add: 'Gives clear words for "is this source current and has authority", which the core asset uses.',
      use: 'Read the quick guide. Apply its questions to one source you used for an AI task this week.',
      note: 'Page title confirmed by script on the check date. Not opened in a browser. A US university guide. Page content is reported as CC BY-NC 4.0 by a search result. Not confirmed on the page.'
    },
    {
      id: 'R07', focus: ['numbers'], arena: 'all',
      title: 'Numbers, units and arithmetic',
      provider: 'The Open University · OpenLearn',
      format: 'Free course', time: '5 hours in all. Start with the units section.', level: 'Easy',
      access: 'Free. An account is needed to track progress.',
      url: 'https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/numbers-units-and-arithmetic/content-section-0',
      why: 'Revises decimals, fractions, place value and choosing the right unit.',
      add: 'Builds the base for checking a total or a unit change yourself.',
      use: 'Do the sections on place value and on units first. Then redo one sum from your lab by hand.',
      note: 'Course page opened in a desktop browser on the check date. Page says Level 1, 5 hours, free statement of participation. Licence reported as CC BY-NC-SA 4.0 by a search result. Not confirmed on the page.'
    },
    {
      id: 'R08', focus: ['numbers'], arena: 'all',
      title: 'Rounding and estimation',
      provider: 'The Open University · OpenLearn',
      format: 'Free course', time: '5 hours in all. Start with "Checking your answers".', level: 'Easy',
      access: 'Free. An account is needed to track progress.',
      url: 'https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/rounding-and-estimation/content-section-0',
      why: 'Shows how to get a rough answer first, then see if a calculator or AI answer is the right size.',
      add: 'A fast way to catch a total that is 10 times too big or small, before a full check.',
      use: 'Read the section on checking answers. Then estimate your next AI total before you look at it.',
      note: 'Course page opened in a desktop browser on the check date. Page says Level 1, 5 hours. Section name "Checking your answers" taken from a search result.'
    },
    {
      id: 'R09', focus: ['numbers'], arena: 'all',
      title: 'Converting units of measure',
      provider: 'Khan Academy',
      format: 'Short videos and practice', time: 'About 1 hour in short parts', level: 'Easy',
      access: 'Free. An account is optional.',
      url: 'https://www.khanacademy.org/math/cc-fifth-grade-math/imp-measurement-and-data-3',
      why: 'Clear practice in changing metres to millimetres and kilograms to grams, with feedback on each answer.',
      add: 'Practice for the wrong-unit slip that AI drafts and estimates often make.',
      use: 'Do the metric practice. Then check one length or weight in your own estimate.',
      note: 'Unit page opened in a desktop browser on the check date. Page title: Converting units of measure, 5th grade math. School level (US). Time is an estimate. Banner on the page says practice features change in 2027.'
    },
    {
      id: 'R10', focus: ['source'], arena: 'all',
      title: 'National Portal of India',
      provider: 'Government of India · India.gov.in',
      format: 'Official portal', time: '10 minutes to explore', level: 'Easy',
      access: 'Free. No sign-in to browse.',
      url: 'https://www.india.gov.in/',
      why: 'The official starting point to reach a ministry, department or scheme website directly.',
      add: 'A way to reach the official site for a notice instead of trusting a forward or an AI summary.',
      use: 'Search for a department or a scheme. Follow the link to its own site, and check the date on the page.',
      note: 'Page title confirmed by script on the check date. Not opened in a browser.'
    }
  ]
};
