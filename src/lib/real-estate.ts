/**
 * Copy for the real estate solution page (/solutions/real-estate) and its block on /solutions.
 * It lives in code, not in the admin, so a deploy is all it takes to publish a change.
 *
 * The sample figures describe one made-up portfolio as of March 13: 24 units, 21 let, 3 empty.
 * They are shown in several places, so change them together. Every place they appear is labeled as an example.
 */
import type { IconName } from './icons'

export const REAL_ESTATE_PATH = '/solutions/real-estate'

export const DAY_ITEMS: { icon: IconName; title: string; detail: string }[] = [
  { icon: 'message', title: 'New buyer answered', detail: 'Asked about 18 Birch Lane at 9:42 PM, reply sent in under a minute' },
  { icon: 'calendar', title: 'Showing booked', detail: '18 Birch Lane, Saturday at 11:00 AM' },
  { icon: 'receipt', title: 'March rent', detail: '$28,450 received of $31,500 due' },
  { icon: 'bell', title: 'Lease notice due Mar 31', detail: 'Maple Court 9, lease ends Apr 30' },
]

/** The two sides of the business, listed on /solutions. */
export const AUDIENCES: { title: string; anchor: string; items: string[] }[] = [
  {
    title: 'For agents',
    anchor: 'agents',
    items: [
      'Every buyer and seller inquiry answered in under a minute',
      'Showings booked from your real availability',
      'Long-term leads kept warm until they are ready',
      'Listing descriptions and seller updates drafted for you',
    ],
  },
  {
    title: 'For landlords and property managers',
    anchor: 'rentals',
    items: [
      'See who has paid, who is late and by how much',
      'Catch lease renewals and notice deadlines early',
      'Check deposits, vacancies and income by property',
      'Approve tenant reminders that are already written',
    ],
  },
]

export const AGENT_CAPABILITIES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'message',
    title: 'Instant lead reply',
    body: 'Inquiries from listing portals, your website and ads get a personal text and email right away, including nights and weekends.',
  },
  {
    icon: 'calendar',
    title: 'Showings',
    body: 'Buyers pick a time that is really open on your calendar. Kazi confirms it, sends reminders and handles changes.',
  },
  {
    icon: 'bell',
    title: 'Long-term follow-up',
    body: 'Buyers and sellers who are months away keep hearing from you, and you get an alert when one is ready to talk.',
  },
  {
    icon: 'file',
    title: 'Listings and seller updates',
    body: 'Listing descriptions, social posts and weekly seller updates arrive as drafts for you to edit and approve.',
  },
]

export const SOURCES = ['Google Sheets', 'Excel', 'Google Drive', 'QuickBooks', 'Xero', 'Gmail', 'Outlook', 'Calendars']

export const RECORDS: { icon: IconName; label: string; value: string }[] = [
  { icon: 'receipt', label: 'Rent', value: '$28,450 of $31,500 in' },
  { icon: 'file', label: 'Leases', value: '2 ending within 90 days' },
  { icon: 'message', label: 'Tenants', value: '21 current' },
  { icon: 'check', label: 'Deposits', value: '20 of 21 match the lease' },
  { icon: 'home', label: 'Vacancies', value: '3 of 24 units' },
  { icon: 'chart', label: 'Running costs', value: '$11,900 this month' },
]

export const CAPABILITIES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'receipt',
    title: 'Rent collection',
    body: 'See what was due, what came in and what is still open for every unit, with the number of days each balance has been waiting.',
  },
  {
    icon: 'calendar',
    title: 'Leases and renewals',
    body: 'Kazi watches end dates, rent reviews and notice deadlines, and tells you while there is still time to act.',
  },
  {
    icon: 'file',
    title: 'Tenants and deposits',
    body: 'Each deposit you hold is checked against the figure in the lease, so a mismatch surfaces now and not at move-out.',
  },
  {
    icon: 'home',
    title: 'Vacancies',
    body: 'Know which units are empty, how long they have been empty and what each one costs you in rent every month.',
  },
  {
    icon: 'chart',
    title: 'Income by property',
    body: 'Rent in, running costs out and what is left, side by side, so you can tell which buildings are earning their keep.',
  },
  {
    icon: 'message',
    title: 'Messages ready to send',
    body: 'Rent reminders and renewal notes are written for you, politely and with the right figures. They wait for your OK.',
  },
]

export type Answer = {
  topic: string
  question: string
  summary: string
  columns: string[]
  rows: string[][]
}

export const ANSWERS: Answer[] = [
  {
    topic: 'Rent',
    question: 'Who still owes rent?',
    summary: 'Three units owe $3,750 in total. Two missed March, and Cedar Row 2 has a balance left over from February.',
    columns: ['Unit', 'Days late', 'Owed'],
    rows: [
      ['Cedar Row 2', '40', '$700'],
      ['Harbor Street 11', '12', '$1,600'],
      ['Maple Court 4', '12', '$1,450'],
    ],
  },
  {
    topic: 'Leases',
    question: 'Which leases need a decision soon?',
    summary: 'Two leases end and one rent review lands in the next 90 days. Maple Court 9 comes first: notice is due by March 31.',
    columns: ['Unit', 'What happens', 'Notice by'],
    rows: [
      ['Maple Court 9', 'Ends Apr 30', 'Mar 31'],
      ['Harbor Street 3', 'Ends May 31', 'May 1'],
      ['Cedar Row 6', 'Rent review Jun 1', 'May 2'],
    ],
  },
  {
    topic: 'Deposits',
    question: 'Do our deposits match the leases?',
    summary: '20 of 21 match. Harbor Street 8 is $200 short of the amount written in its lease.',
    columns: ['Unit', 'In the lease', 'Held'],
    rows: [['Harbor Street 8', '$1,500', '$1,300']],
  },
  {
    topic: 'Vacancies',
    question: 'What are the empty units costing us?',
    summary: 'Three units are empty, which is $4,500 a month in rent. Cedar Row 5 has been empty the longest.',
    columns: ['Unit', 'Days empty', 'Monthly rent'],
    rows: [
      ['Cedar Row 5', '38', '$1,400'],
      ['Maple Court 2', '21', '$1,450'],
      ['Harbor Street 6', '9', '$1,650'],
    ],
  },
  {
    topic: 'Income',
    question: 'How did each property do this month?',
    summary: 'The portfolio cleared $16,550 after running costs. Harbor Street earned the most.',
    columns: ['Property', 'Rent in', 'Costs', 'Left'],
    rows: [
      ['Harbor Street', '$12,200', '$4,300', '$7,900'],
      ['Maple Court', '$9,650', '$4,100', '$5,550'],
      ['Cedar Row', '$6,600', '$3,500', '$3,100'],
    ],
  },
]

export const REVIEW_ITEMS = [
  'Rent due against rent received',
  'Overdue balances by property and tenant',
  'Leases ending and rent reviews coming up',
  'Deposits that do not match the lease',
  'Empty units and the rent they are costing you',
  'Income against running costs, property by property',
  'Draft messages waiting for your approval',
]

export const TIMELINE = [
  { unit: 'Maple Court 9', notice: 'Mar 31', event: 'Ends Apr 30' },
  { unit: 'Harbor Street 3', notice: 'May 1', event: 'Ends May 31' },
  { unit: 'Cedar Row 6', notice: 'May 2', event: 'Rent review Jun 1' },
]

export const PRINCIPLES = [
  { title: 'Your records are the source', body: 'Listing details, amounts and dates come from your own calendar, leases and books. If something is missing, Kazi says so.' },
  { title: 'The urgent things come first', body: 'Leads who are ready to talk and the oldest overdue rent go to the top, so you know which conversation to have today.' },
  { title: 'You have the last word', body: 'Lead replies follow wording you signed off in advance. Tenant messages and listing copy wait for your approval each time.' },
]

export const STEPS = [
  { title: 'Connect', body: 'We link the calendar, email, spreadsheets and accounting you already use.' },
  { title: 'Organize', body: 'Kazi sorts leads by listing, and rent, leases and costs by unit.' },
  { title: 'Ask', body: 'Ask a question in plain English and get a straight answer.' },
  { title: 'Automate', body: 'Lead replies, follow-up, rent checks and the monthly review run on their own.' },
  { title: 'Approve', body: 'You read the drafts, change what you like and send.' },
]

export const REAL_ESTATE_FAQS = [
  {
    question: 'Who is this for?',
    answer:
      'Agents and sales teams, landlords, and property managers. If you do more than one of these, Kazi can cover them together. Most people start with the one job that takes the most time and add from there.',
  },
  {
    question: 'Do we have to replace our spreadsheets or software?',
    answer:
      'No. Kazi reads from what you already keep, such as Google Sheets, Excel, QuickBooks or Xero. If you run property-management software, tell us which one and we will confirm what it can connect to before we start.',
  },
  {
    question: 'What does Kazi send without asking me?',
    answer:
      'New leads get an instant reply, and showings get confirmations and reminders, using wording you approve during setup. Messages to tenants are always drafts until you approve them, and formal legal notices stay with you and your attorney.',
  },
  {
    question: 'What happens when a buyer asks something Kazi should not answer?',
    answer: 'It goes to you. Questions about price, offers, contracts or anything that needs a licensed agent are passed on with a summary of the conversation.',
  },
  {
    question: 'Can we get the monthly review automatically?',
    answer: 'Yes. You choose the day and who receives it. You can also ask for the same figures at any point during the month.',
  },
  {
    question: 'Is our client and tenant data safe?',
    answer: 'We build on accounts your business owns, connect only what each workflow needs, and never sell or share your data.',
  },
]
