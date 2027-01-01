/**
 * Copy for the real estate solution page (/solutions/real-estate) and its block on /solutions.
 * It lives in code, not in the admin, so a deploy is all it takes to publish a change.
 *
 * The sample figures describe one made-up portfolio as of March 13: 24 units, 21 let, 3 empty.
 * They are shown in several places, so change them together. Every place they appear is labeled as an example.
 */
import type { IconName } from './icons'

export const REAL_ESTATE_PATH = '/solutions/real-estate'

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
  { title: 'Your records are the source', body: 'Amounts and dates come from your own rent roll, leases and books. If something is missing, Kazi says so.' },
  { title: 'The oldest problems come first', body: 'Overdue rent is grouped by age, from under 30 days to over 90, so you know which conversation to have today.' },
  { title: 'You have the last word', body: 'No message goes to a tenant until you or someone on your team approves it.' },
]

export const STEPS = [
  { title: 'Connect', body: 'We link the spreadsheets, accounting and email you already use.' },
  { title: 'Organize', body: 'Kazi matches rent, leases, deposits and costs to the right unit.' },
  { title: 'Ask', body: 'Ask a question in plain English and get a straight answer.' },
  { title: 'Automate', body: 'Reminders, renewal checks and the monthly review run on schedule.' },
  { title: 'Approve', body: 'You read each tenant message, change what you like and send.' },
]

export const REAL_ESTATE_FAQS = [
  {
    question: 'Who is this for?',
    answer:
      'Landlords, property managers and small real estate companies that keep track of rent and leases across more than a handful of units. If you are an agent or a sales team, our lead follow-up and showing scheduling will fit you better.',
  },
  {
    question: 'Do we have to replace our spreadsheets or software?',
    answer:
      'No. Kazi reads from what you already keep, such as Google Sheets, Excel, QuickBooks or Xero. If you run property-management software, tell us which one and we will confirm what it can connect to before we start.',
  },
  {
    question: 'Will Kazi message our tenants on its own?',
    answer: 'No. Kazi writes the draft and you approve it. Formal legal notices stay with you and your attorney.',
  },
  {
    question: 'Can we get the monthly review automatically?',
    answer: 'Yes. You choose the day and who receives it. You can also ask for the same figures at any point during the month.',
  },
  {
    question: 'Is our tenant data safe?',
    answer: 'We build on accounts your business owns, connect only what each workflow needs, and never sell or share your data.',
  },
]
