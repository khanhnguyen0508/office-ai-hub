import { UseCaseTranslationOverlay } from '@/types';

export const USE_CASES_EN: Record<string, UseCaseTranslationOverlay> = {
  'uc-1': {
    title: 'Generate Multi-Condition Excel / Google Sheets Lookup Formulas with Auto Error Handling',
    summary: 'Turn complex multi-column lookup requirements into 100% accurate Excel formulas (XLOOKUP / INDEX-MATCH / FILTER) with built-in error trapping.',
    difficulty: 'Beginner',
    estimatedTime: '3 min',
    tags: ['Excel', 'Google Sheets', 'XLOOKUP', 'Formulas', 'Data Cleaning'],
    benefits: [
      'No need to memorize complex INDEX, MATCH, or SUMIFS syntax',
      'Automatically wraps formulas in IFERROR so sheets never show ugly #N/A errors',
      'Includes a clear breakdown of each argument so you understand how it works',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Identify your spreadsheet structure',
        description: 'Note the input columns (e.g., Column A: Employee ID, Column B: Month, Column C: Revenue).',
        details: [
          'Note the exact Sheet name if doing cross-sheet lookups.',
          'Clearly identify which column holds the value you want to return.',
        ],
        proTip: 'No need to paste the whole Excel file—describing 2–3 column headers is enough for AI to understand.',
      },
      {
        stepNumber: 2,
        title: 'Fill out the form below and Copy the Prompt',
        description: 'Select your Excel version (365/2021 vs older 2016) so AI chooses XLOOKUP or INDEX-MATCH accordingly.',
        proTip: 'If you use Excel 2016 or earlier, pick the older version to avoid unsupported XLOOKUP errors.',
      },
      {
        stepNumber: 3,
        title: 'Paste into AI and copy the formula into Excel',
        description: 'Paste the generated formula into your target cell and press Enter.',
        proTip: 'If the formula returns empty, check whether ID formats (Text vs Number) match across both tables.',
      },
    ],
    beforeAfter: {
      context: 'Looking up product prices by SKU & Region',
      before: 'Manually filtering row by row for 45 minutes, with a high risk of copying the wrong row.',
      after: 'A single XLOOKUP formula returns exact prices in 0.1s and fills down 1,000 rows effortlessly.',
    },
    commonMistakes: [
      'Forgetting to lock cell ranges with F4 ($ signs), causing shifted ranges when dragging formulas down.',
      'Numbers stored as text (with a leading apostrophe) breaking exact matches.',
    ],
    variableLabels: {
      software: {
        label: 'Spreadsheet Software',
        optionsLabels: ['Microsoft Excel', 'Google Sheets'],
      },
      version: {
        label: 'Application Version',
        optionsLabels: [
          'Excel 365 / 2021 (Supports XLOOKUP/FILTER)',
          'Excel 2016 / 2019 (Uses INDEX/MATCH/SUMIFS)',
          'Google Sheets (Latest)',
        ],
      },
      result_column: {
        label: 'Target Column to Return',
        placeholder: 'e.g. Column D (Unit Price) or Salary Column',
      },
      conditions: {
        label: 'Lookup Conditions',
        placeholder: 'Describe the conditions that must match...',
      },
      data_range: {
        label: 'Source Data Range',
        placeholder: 'e.g. A2:E200 or Sheet2!A:F',
      },
      error_handling: {
        label: 'Fallback When Not Found',
        optionsLabels: [
          'Return "Not found"',
          'Return 0',
          'Leave blank ""',
        ],
      },
    },
  },
  'uc-2': {
    title: 'Draft Tactful Overdue Payment Reminder Emails: Polite Yet Firm',
    summary: 'Tiered B2B payment reminder email templates (5, 15, and 30 days overdue) that recover cash flow while preserving client relationships.',
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    tags: ['Email', 'Accounts Receivable', 'Negotiation', 'Accounting', 'Sales'],
    benefits: [
      'Avoids harsh, accusatory wording that damages long-term partnerships',
      'Includes invoice numbers, amounts due, deadlines, and bank account details',
      'Offers structured installment options if the partner faces temporary cash flow issues',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Gather invoice details',
        description: 'Prepare the contract/invoice number, original due date, and exact overdue amount.',
        proTip: 'Always re-attach the scanned invoice or acceptance minutes when sending a reminder.',
      },
      {
        stepNumber: 2,
        title: 'Choose the right escalation level',
        description: 'Match the tone to how long the payment is overdue (gentle nudge vs service suspension notice).',
        proTip: 'Under 7 days overdue, start with the assumption that accounting may have simply missed the email.',
      },
      {
        stepNumber: 3,
        title: 'Customize and send',
        description: 'Fill out the form below, copy the generated email, and send from your company inbox.',
        proTip: 'Prefix the subject line with [Reminder] or [Urgent] followed by the invoice number.',
      },
    ],
    beforeAfter: {
      context: 'Following up on a 15-day overdue invoice',
      before: 'Sending an informal, stressed message that makes the client defensive and delays payment further.',
      after: 'A formal, respectful email citing contract terms and a Friday 5 PM deadline—approved by their CFO the same day.',
    },
    commonMistakes: [
      'Using personal blame instead of focusing on standard accounting procedures.',
      'Forgetting to include bank transfer details, forcing unnecessary back-and-forth emails.',
    ],
    variableLabels: {
      client_name: { label: 'Client / Partner Company Name', placeholder: 'e.g. Acme Corp' },
      contact_person: { label: 'Recipient Name & Title', placeholder: 'e.g. Mr. John - Chief Accountant' },
      invoice_ref: { label: 'Invoice / Contract Reference', placeholder: 'Invoice or contract number' },
      amount: { label: 'Amount Due', placeholder: 'Amount in figures and words' },
      overdue_days: {
        label: 'Overdue Status',
        optionsLabels: [
          'Due soon (3-day advance reminder)',
          'Slightly overdue (3–7 days - 1st notice)',
          'Moderately overdue (15 days - 2nd notice)',
          'Severely overdue (30+ days - Final notice)',
        ],
      },
      tone_level: {
        label: 'Desired Tone',
        optionsLabels: [
          'Friendly, gentle nudge',
          'Professional, firm and clear',
          'Serious, citing contract/legal penalties',
        ],
      },
      payment_info: { label: 'Bank Account Details', placeholder: 'Account number, bank name, beneficiary' },
      next_action: { label: 'Deadline & Next Step', placeholder: 'Payment deadline' },
    },
  },
  'uc-3': {
    title: 'Turn Messy Meeting Notes into a Structured Action Plan Table',
    summary: 'Convert raw meeting notes or transcripts into an actionable table: Task, Person in Charge (PIC), Deliverables, and exact Deadlines.',
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    tags: ['Meeting Notes', 'Action Plan', 'Management', 'Automation'],
    benefits: [
      'Eliminates ambiguity so nobody forgets what was agreed in the meeting',
      'Send a clean executive recap email in under 60 seconds',
      'Immediately spots critical tasks missing an assigned owner',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Collect raw notes',
        description: 'Paste your rough, unformatted notes typed during the meeting.',
        proTip: 'The clearer you note speaker names and numbers, the more accurate the Action Plan will be.',
      },
      {
        stepNumber: 2,
        title: 'Customize meeting metadata',
        description: 'Fill in the meeting title, date, and attendees to generate a ready-to-send Markdown table.',
        proTip: 'Markdown tables can be pasted directly into Notion, Google Docs, or Excel.',
      },
      {
        stepNumber: 3,
        title: 'Review and distribute',
        description: 'Double-check deadlines and share with stakeholders right after the meeting.',
        proTip: 'Sending a recap within 2 hours of a meeting builds strong executive credibility.',
      },
    ],
    beforeAfter: {
      context: 'Summarizing a budget allocation meeting',
      before: 'A messy page of scribbles or a 50-line chat thread where nobody remembers their tasks the next day.',
      after: 'A crisp Action Plan table assigning P1/P2/P3 priorities, owners, and exact dates.',
    },
    commonMistakes: [
      'Writing vague tasks like "market research" without specifying the concrete deliverable.',
      'Assigning tasks to "Marketing Team" instead of a specific individual.',
    ],
    variableLabels: {
      meeting_title: { label: 'Meeting Title / Topic', placeholder: 'e.g. Sprint Review or Executive Sync' },
      meeting_date: { label: 'Meeting Date', placeholder: 'e.g. 28/11/2026' },
      attendees: { label: 'Attendees', placeholder: 'List of participants' },
      meeting_raw_notes: { label: 'Raw Meeting Notes', placeholder: 'Paste all your rough notes here...' },
    },
  },
  'uc-4': {
    title: 'Structure a Persuasive 10-Slide Executive Presentation Deck',
    summary: 'Transform a project proposal or report into a McKinsey-style deck structure (Context -> Problem -> Solution -> Plan -> Budget).',
    difficulty: 'Intermediate',
    estimatedTime: '4 min',
    tags: ['PowerPoint', 'Presentation', 'Slide Deck', 'Pitching', 'Reporting'],
    benefits: [
      'Logical flow built on the Minto Pyramid Principle',
      'Suggests action titles, key bullets, and ideal charts/visuals per slide',
      'Saves 80% of the time spent staring at a blank slide deck',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Define the presentation goal',
        description: 'Are you asking for budget approval, headcount, or giving a status update?',
        proTip: 'A clear objective makes your closing Call-to-Action slide far more persuasive.',
      },
      {
        stepNumber: 2,
        title: 'Fill in proposal details',
        description: 'Enter your proposal context, budget, and time slot (e.g. 15 minutes).',
        proTip: 'Assume executives only have 10–15 minutes for the core pitch.',
      },
      {
        stepNumber: 3,
        title: 'Build in PowerPoint / Canva',
        description: 'Drop the slide-by-slide outline into your company template.',
        proTip: 'Follow the 1-message-per-slide rule.',
      },
    ],
    beforeAfter: {
      context: 'Pitching a new pilot project budget',
      before: 'Text-heavy slides with 20 minutes of rambling—leaving executives asking "How much do you need?"',
      after: '10 crisp slides with action titles—executives approve the pilot budget in the same meeting.',
    },
    commonMistakes: [
      'Using generic slide titles like "Current State" instead of conclusion-driven action titles.',
      'Packing more than 6 lines of text onto a single slide.',
    ],
    variableLabels: {
      slide_count: {
        label: 'Target Slide Count',
        optionsLabels: [
          '5 Slides (Short 5-min pitch)',
          '10 Slides (Standard 15-min deck)',
          '15 Slides (Deep-dive 30-min report)',
        ],
      },
      audience: { label: 'Target Audience', placeholder: 'e.g. Direct Manager, Prospective Clients' },
      project_name: { label: 'Project / Report Name', placeholder: 'Project or campaign name' },
      core_goal: { label: 'Core Objective', placeholder: 'Specific outcome you want to achieve' },
      current_situation: { label: 'Current Situation & Pain Points', placeholder: 'Problems to solve' },
      proposal_budget: { label: 'Proposed Solution & Budget', placeholder: 'Solution and estimated cost' },
      duration: { label: 'Presentation Duration', placeholder: 'e.g. 15 minutes' },
    },
  },
  'uc-5': {
    title: 'Write Compelling Job Descriptions (JD) & STAR Interview Questions',
    summary: 'Create non-cliché JDs paired with behavioral STAR interview questions (Situation - Task - Action - Result) to accurately assess candidates.',
    difficulty: 'Beginner',
    estimatedTime: '3 min',
    tags: ['Recruiting', 'HR', 'JD', 'Interview', 'STAR Method'],
    benefits: [
      'Attractive JD highlighting growth and impact instead of generic demands',
      'Includes Green Flags and Red Flags for each interview question',
      'Aligns hiring managers on a clear Candidate Persona',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Gather role requirements from the Hiring Manager',
        description: 'Identify the top 3 concrete outcomes this hire must deliver.',
        proTip: 'Skip generic online templates—focus on the real business problems the role solves.',
      },
      {
        stepNumber: 2,
        title: 'Customize role details and generate STAR questions',
        description: 'Enter salary range, seniority, and company culture in the form below.',
        proTip: 'STAR questions filter out rehearsed textbook answers.',
      },
      {
        stepNumber: 3,
        title: 'Use during live interviews',
        description: 'Score candidate answers consistently using the generated rubric.',
        proTip: 'Always probe into the "A" (Action): what did *they* personally do, not their team?',
      },
    ],
    beforeAfter: {
      context: 'Hiring a Digital Marketing Specialist',
      before: 'Generic copy-pasted JD attracting 100 irrelevant CVs.',
      after: 'Sharp JD reflecting real culture plus STAR questions that spot top performers in 30 minutes.',
    },
    commonMistakes: [
      'Asking closed Yes/No questions that invite rehearsed answers.',
      'Listing unrealistic requirements misaligned with the salary budget.',
    ],
    variableLabels: {
      job_title: { label: 'Job Title', placeholder: 'e.g. General Accountant, Senior Backend Engineer' },
      department: { label: 'Department / Industry', placeholder: 'e.g. Finance & Accounting' },
      level: {
        label: 'Seniority Level',
        optionsLabels: [
          'Intern / Junior',
          'Mid-level (2–3 years experience)',
          'Senior / Team Lead',
        ],
      },
      salary_range: { label: 'Compensation Range', placeholder: 'e.g. $1,000 - $1,500 + KPI bonus' },
      key_tasks: { label: 'Top 3 Responsibilities (First 6 Months)', placeholder: '3 key problems to solve' },
      company_culture: { label: 'Company Culture', placeholder: 'Work environment and values' },
    },
  },
  'uc-6': {
    title: 'Write High-Engagement LinkedIn Thought Leadership Posts',
    summary: 'Turn a real work lesson or failure into an insightful LinkedIn post with a scroll-stopping hook, clean mobile formatting, and engaging discussion prompt.',
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    tags: ['LinkedIn', 'Personal Branding', 'Content', 'Copywriting', 'Social Media'],
    benefits: [
      'Compelling 2-line hook that encourages readers to click "See more"',
      'Authentic, value-driven tone without sounding boastful',
      'Formatted with short lines for effortless mobile reading',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Pick one story or personal insight',
        description: 'A mistake you learned from or a practical career tip.',
        proTip: 'Posts sharing honest mistakes and lessons learned consistently get 3x higher engagement.',
      },
      {
        stepNumber: 2,
        title: 'Customize your message in the form',
        description: 'Enter the core takeaway you want to share with your network.',
        proTip: 'Write as if you are sharing advice with a trusted colleague over coffee.',
      },
      {
        stepNumber: 3,
        title: 'Publish and engage in comments',
        description: 'Post during peak hours (8–9 AM or 11:30 AM–12:30 PM).',
        proTip: 'Reply to all comments within the first hour to boost algorithmic reach.',
      },
    ],
    beforeAfter: {
      context: 'Building a personal brand on LinkedIn',
      before: 'Long, unformatted walls of text getting 2 likes from coworkers.',
      after: 'Hook-driven, scannable post earning 250+ likes, 40 thoughtful comments, and 3 partnership leads.',
    },
    commonMistakes: [
      'Adding too many hashtags (stick to 3–5 relevant tags).',
      'Putting external links in the main post body instead of the first comment.',
    ],
    variableLabels: {
      topic: { label: 'Post Topic', placeholder: 'e.g. Cash flow lessons, Managing workload' },
      story_context: { label: 'Story or Real Context', placeholder: 'Briefly describe what happened' },
      core_lesson: { label: 'Key Takeaway', placeholder: 'Core message' },
      target_audience: { label: 'Target Readers', placeholder: 'Who are you writing for?' },
      tone_style: {
        label: 'Tone & Style',
        optionsLabels: [
          'Humble, sincere, practical',
          'Direct, challenging conventional wisdom',
          'Analytical, data-driven expert',
        ],
      },
    },
  },
  'uc-7': {
    title: 'Automate Bank Statement & Accounting Ledger Reconciliation',
    summary: 'Quickly spot discrepancies, unmatched transaction IDs, and categorize cash inflows/outflows from raw bank statements in 60 seconds.',
    difficulty: 'Intermediate',
    estimatedTime: '3 min',
    tags: ['Bank Statement', 'Accounting', 'Reconciliation', 'Cash Flow', 'Invoices'],
    benefits: [
      'No more manually checking hundreds of rows line by line',
      'Automatically flags duplicate entries, missing invoices, or amount mismatches',
      'Categorizes transactions into Revenue, Operating Expenses, and Tax',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Export bank statement & ledger data',
        description: 'Download CSV or copy the transaction table from Internet Banking.',
        proTip: 'Copy at least 3 columns: Date, Amount (In/Out), and Transfer Description.',
      },
      {
        stepNumber: 2,
        title: 'Set reconciliation rules',
        description: 'Enter your bank and company classification rules in the form below.',
        proTip: 'Use Claude for statements with 200+ transaction rows.',
      },
      {
        stepNumber: 3,
        title: 'Review the discrepancy table',
        description: 'AI outputs matched items alongside a flagged list for accountant verification.',
        proTip: 'Archive the reconciliation summary in your monthly tax closing folder.',
      },
    ],
    beforeAfter: {
      context: 'Reconciling 200 month-end transactions',
      before: 'Printing 10 pages and highlighting line by line for 2 full days.',
      after: 'Pasting into Claude yields a categorized summary and missing-invoice alerts in 45 seconds.',
    },
    commonMistakes: [
      'Omitting the Date column or +/- signs indicating debit vs credit.',
      'Broken thousand separators when copying from PDF statements.',
    ],
    variableLabels: {
      bank_name: {
        label: 'Bank Name',
        optionsLabels: ['Vietcombank', 'Techcombank', 'MB Bank', 'ACB / VPBank / Other'],
      },
      data_format: { label: 'Input Data Format', placeholder: 'e.g. CSV exported from online banking' },
      classification_rules: { label: 'Revenue / Expense Classification Rules', placeholder: 'Keywords to categorize items' },
      discrepancy_action: {
        label: 'Handling Anomalies',
        optionsLabels: [
          'Flag [NEEDS REVIEW] with explanation',
          'Separate into a pending suspense table',
        ],
      },
      raw_transactions: { label: 'Paste Raw Statement Data', placeholder: 'Paste transaction rows here...' },
    },
  },
  'uc-8': {
    title: 'Build a 30-Day New Hire Onboarding Plan',
    summary: 'Design a structured first-month journey from Day 1 to Day 30 so new hires ramp up fast, integrate into culture, and stay engaged.',
    difficulty: 'Beginner',
    estimatedTime: '3 min',
    tags: ['Onboarding', 'HR', 'Integration', 'Training', 'Probation'],
    benefits: [
      'New hires feel welcomed with clear expectations from Day 1',
      'Mentors get a ready-made checklist so no tool access is forgotten',
      'Defines measurable 30-day probation evaluation criteria',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Identify role & mentor',
        description: 'Specify the new hire’s title, department, and assigned Buddy/Mentor.',
        proTip: 'Pairing with a peer-level Buddy makes new hires more comfortable asking questions.',
      },
      {
        stepNumber: 2,
        title: 'Customize 30-day milestones',
        description: 'List internal tools requiring access and key first-month deliverables.',
        proTip: 'Week 1 should be 80% culture & process, 20% hands-on tasks.',
      },
      {
        stepNumber: 3,
        title: 'Send before Day 1',
        description: 'Include this roadmap in the welcome email prior to their start date.',
        proTip: 'Print a copy for their desk alongside the welcome kit.',
      },
    ],
    beforeAfter: {
      context: 'Welcoming a new team member',
      before: 'New hire sits idle on Day 1 waiting for IT accounts while the manager is too busy to assign tasks.',
      after: 'Clear day-by-day 30-day roadmap with an assigned Buddy and smooth ramp-up.',
    },
    commonMistakes: [
      'Assigning high-pressure tasks in Week 1 before context is established.',
      'Skipping regular 1-on-1 check-ins during the first month.',
    ],
    variableLabels: {
      new_hire_role: { label: 'New Hire Role', placeholder: 'e.g. Accountant, UI/UX Designer' },
      team_department: { label: 'Department', placeholder: 'e.g. Marketing Department' },
      seniority_level: {
        label: 'Seniority Level',
        optionsLabels: ['Intern / Junior', 'Mid-level', 'Leader / Manager'],
      },
      mentor_name: { label: 'Assigned Mentor / Buddy', placeholder: 'Mentor name and title' },
      software_tools: { label: 'Internal Tools Requiring Access', placeholder: 'List of software tools' },
      month1_deliverables: { label: '30-Day Deliverables', placeholder: 'First-month goals' },
    },
  },
  'uc-9': {
    title: 'Write High-Converting 60-Second Short Video Scripts (TikTok / Reels / Shorts)',
    summary: 'Viral short-video formula: 3-second Hook, 45-second practical value body, and 10-second Call-to-Action (CTA).',
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    tags: ['TikTok', 'Reels', 'Shorts', 'Video Script', 'Content Marketing'],
    benefits: [
      'Captures attention in the critical first 3 seconds to stop the scroll',
      'Includes a 3-column breakdown: Timestamp, Visuals, and Voiceover/SFX',
      'Produce 10 ready-to-shoot scripts in 30 minutes',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Pick one single message',
        description: 'Each 60-second video should solve exactly one customer pain point.',
        proTip: 'Never cram 5 product features into one 60-second clip.',
      },
      {
        stepNumber: 2,
        title: 'Choose the video style',
        description: 'Select tutorial, storytelling, or myth-busting format.',
        proTip: 'Hooks like "Stop doing X if you want Y" consistently hold attention.',
      },
      {
        stepNumber: 3,
        title: 'Film and edit',
        description: 'Follow the Visual column for close-ups and add bold captions.',
        proTip: 'Always include auto-captions—70% of viewers watch on mute.',
      },
    ],
    beforeAfter: {
      context: 'Producing product promo videos',
      before: 'Monotone 2-minute feature walkthrough losing 90% of viewers in the first 5 seconds.',
      after: 'Punchy hook + 3-column shooting script that takes 15 minutes to film and hits 100K organic views.',
    },
    commonMistakes: [
      'Starting with slow intros like "Hi guys, welcome back to my channel..."',
      'Not planning camera angles, resulting in a static, boring shot.',
    ],
    variableLabels: {
      product_topic: { label: 'Product or Video Topic', placeholder: 'e.g. POS software, Skincare product' },
      target_audience: { label: 'Target Viewers', placeholder: 'Who is watching this video?' },
      customer_pain: { label: 'Pain Point Addressed', placeholder: 'Problem frustrating your audience' },
      video_style: {
        label: 'Presentation Style',
        optionsLabels: [
          'Myth-busting + Practical tutorial',
          'Office comedy / Skit',
          'Calm, authoritative expert',
        ],
      },
      call_to_action: { label: 'Closing Call-to-Action (CTA)', placeholder: 'Ask viewers to comment, save, or click...' },
    },
  },
  'uc-10': {
    title: 'Scripts to Handle "Your Price Is Too High" Objections in B2B & B2C Sales',
    summary: 'Turn price pushback into a closing opportunity by shifting the conversation from upfront cost to ROI and long-term value.',
    difficulty: 'Intermediate',
    estimatedTime: '3 min',
    tags: ['Sales', 'Objection Handling', 'B2B Sales', 'Negotiation', 'Closing'],
    benefits: [
      'Avoids panic discounting that erodes profit margins',
      'Provides 3 tailored angles: ROI, Total Cost of Ownership, and Risk Reversal',
      'Maintains consultative authority instead of sounding desperate',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Empathize and clarify',
        description: 'Don’t defend immediately. Acknowledge: "I understand budget is a key factor."',
        proTip: 'Ask: "Are you comparing us to another vendor, or to an internal budget cap?"',
      },
      {
        stepNumber: 2,
        title: 'Customize your value story',
        description: 'Highlight hidden costs of cheap, unreliable alternatives.',
        proTip: 'Fixing a bad implementation always costs 5x more than buying right the first time.',
      },
      {
        stepNumber: 3,
        title: 'Deliver the response',
        description: 'Use the generated dialogue to guide the buyer toward a pilot or phased payment.',
        proTip: 'Add service value (onboarding, SLA) rather than slashing cash price.',
      },
    ],
    beforeAfter: {
      context: 'Handling a price objection',
      before: 'Immediately offering a 20% discount—making the client doubt your original pricing.',
      after: 'Calmly quantifying the cost of inventory errors—client signs the full-price contract with confidence.',
    },
    commonMistakes: [
      'Trash-talking competitors, which makes you look unprofessional.',
      'Asking "So what price can you pay?" which weakens your positioning.',
    ],
    variableLabels: {
      product_offering: { label: 'Product / Service Offered', placeholder: 'e.g. Website design, Language course' },
      quoted_price: { label: 'Quoted Price vs Market', placeholder: 'Your price and competitor price' },
      customer_objection: { label: 'Exact Client Objection', placeholder: 'What the client just said' },
      unique_value: { label: 'Unique Selling Proposition (USP)', placeholder: 'Your strongest differentiator' },
      hidden_risks: { label: 'Risks of Cheap Alternatives', placeholder: 'Hidden losses the client might face' },
    },
  },
  'uc-11': {
    title: 'Review Commercial & Service Contracts for Hidden Legal Risks',
    summary: 'Spot unfavorable clauses on penalties, one-sided termination, and delayed acceptance before signing any business contract.',
    difficulty: 'Advanced',
    estimatedTime: '4 min',
    tags: ['Contracts', 'Legal', 'Risk Review', 'Admin', 'Commercial Law'],
    benefits: [
      'Protects your company from subtle one-sided clauses inserted by counterparties',
      'Generates ready-to-paste alternative wording (redlines)',
      'Saves preliminary legal review time on routine commercial agreements',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Define your contractual role',
        description: 'Are you Party A (Buyer/Payer) or Party B (Vendor/Service Provider)?',
        proTip: 'Risk perspective flips completely depending on which side of the table you are on.',
      },
      {
        stepNumber: 2,
        title: 'Paste the clauses of concern',
        description: 'Insert the draft contract excerpt and specify your main worries.',
        proTip: 'Pay close attention to penalty caps and subjective acceptance criteria.',
      },
      {
        stepNumber: 3,
        title: 'Send redlines back to the partner',
        description: 'Use AI’s diplomatic rewording to negotiate round 2.',
        proTip: 'Use Word Track Changes so the partner’s legal team can review smoothly.',
      },
    ],
    beforeAfter: {
      context: 'Signing a major service agreement',
      before: 'Signing without reading penalty clauses closely—resulting in unexpected deductions 3 months later.',
      after: 'Claude flags 3 risky clauses and drafts balanced acceptance terms protecting 100% of cash flow.',
    },
    commonMistakes: [
      'Checking only the price and payment schedule while ignoring penalty clauses.',
      'Using overly aggressive redlines that stall legal negotiations.',
    ],
    variableLabels: {
      contract_type: { label: 'Contract Type', placeholder: 'e.g. Goods Purchase Agreement, Office Lease' },
      my_party_role: {
        label: 'Your Company Role',
        optionsLabels: [
          'Party B (Service Provider / Seller)',
          'Party A (Client / Buyer)',
        ],
      },
      primary_concern: { label: 'Biggest Concern', placeholder: 'What worries you most?' },
      governing_law: { label: 'Governing Law', placeholder: 'Applicable jurisdiction' },
      contract_text: { label: 'Contract Clauses to Review', placeholder: 'Paste contract text here...' },
    },
  },
  'uc-12': {
    title: 'Write Professional Leave Request & Task Handover Emails',
    summary: 'Polite, responsible leave request emails (annual, sick, family) with clear backup coverage so your manager approves effortlessly.',
    difficulty: 'Beginner',
    estimatedTime: '2 min',
    tags: ['Leave Request', 'Email', 'Handover', 'Admin', 'Workplace'],
    benefits: [
      'Demonstrates accountability and ensures zero workflow disruption',
      'Covers dates, reason, backup colleague, and emergency contact',
      'Gives your manager complete peace of mind when approving',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Align with your backup colleague',
        description: 'Ask a teammate to cover urgent items while you are away.',
        proTip: 'Offer to return the favor when they take time off.',
      },
      {
        stepNumber: 2,
        title: 'Fill in dates and handover plan',
        description: 'Enter exact start/return dates and emergency contact info.',
        proTip: 'For sensitive personal matters, simply state "personal family matters".',
      },
      {
        stepNumber: 3,
        title: 'Send and CC stakeholders',
        description: 'Send 3–5 days ahead for planned leave, or early morning for sick leave.',
        proTip: 'Remember to turn on your Out-of-Office auto-reply.',
      },
    ],
    beforeAfter: {
      context: 'Requesting 3 days of leave',
      before: 'Sending a blunt chat message "Boss I’m off tomorrow" with no handover plan.',
      after: 'Structured email naming your backup and shared drive links—approved in 5 minutes.',
    },
    commonMistakes: [
      'Giving last-minute notice for planned vacations.',
      'Going completely unreachable without leaving an emergency contact.',
    ],
    variableLabels: {
      manager_name: { label: 'Manager Name', placeholder: 'e.g. Ms. Sarah' },
      manager_title: { label: 'Manager Title', placeholder: 'e.g. Department Head' },
      backup_colleague: { label: 'Backup Colleague', placeholder: 'Colleague covering your tasks' },
      leave_duration: { label: 'Leave Duration', placeholder: 'e.g. 2 days, 1 week' },
      start_date: { label: 'Start Date', placeholder: 'First day off' },
      end_date: { label: 'End / Return Date', placeholder: 'Return-to-work date' },
      leave_reason: {
        label: 'Reason for Leave',
        optionsLabels: [
          'Annual leave',
          'Sick / Medical leave',
          'Personal family matters',
        ],
      },
      handover_plan: { label: 'Task Handover Plan', placeholder: 'Summary of arranged tasks' },
      emergency_contact: { label: 'Emergency Contact', placeholder: 'Phone number or messaging app' },
    },
  },
};
