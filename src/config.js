const apkFilename = 'FareTurn-1.0.1.apk';

export const APP_CONFIG = {
  name: 'FareTurn',
  domain: 'fareturn.online',
  siteUrl: 'https://fareturn.online',
  farePerRide: 20,
  version: '1.0.1',
  build: 2,
  size: '53.6 MiB',
  platform: 'Android preview',
  apkFilename,
  apkUrl: `${import.meta.env.BASE_URL}${apkFilename}`,
  playStoreUrl: '',
};

export const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'App preview', href: '#app-preview' },
  { label: 'Help', href: '#help' },
  { label: 'Download', href: APP_CONFIG.apkUrl, download: APP_CONFIG.apkFilename },
];

export const FEATURES = [
  {
    id: 'groups',
    icon: 'users',
    title: 'For ride groups',
    desc: 'Built for daily commuters sharing a bus route — invite riders in seconds with one code.',
    metric: '1 code to join',
  },
  {
    id: 'fare',
    icon: 'indianRupee',
    title: '₹20 per ride',
    desc: 'Flat, predictable fare on every checked-in date. Zero daily cash confusion or IOUs.',
    metric: 'Flat daily rate',
  },
  {
    id: 'weekly',
    icon: 'zap',
    title: 'Weekly settlement',
    desc: 'Select the dates you actually rode and reimburse the volunteer payer in one UPI checkout.',
    metric: '1 weekly payment',
  },
  {
    id: 'trackable',
    icon: 'shieldCheck',
    title: 'Clear & trackable',
    desc: 'See who paid today, which dates are pending, and every verified settlement in one history.',
    metric: 'Verified status',
  },
];

export const STEPS = [
  {
    num: 1,
    id: 'join',
    title: 'Join your group',
    shortDesc: 'Sign in and create a group or enter an invite code from your group owner.',
    detail: 'Share a short invite code with classmates, colleagues, or neighbors on the same route.',
    tag: 'Setup · 30 sec',
    accent: '#38BDF8',
  },
  {
    num: 2,
    id: 'checkin',
    title: 'Check in on ride days',
    shortDesc: 'Open Today and tap “Mark I’m riding”. Repeat on the days you actually ride.',
    detail: 'Undo a check-in before settlement. You only pay for the exact days you boarded.',
    tag: 'Daily · 1 tap',
    accent: '#F5B700',
  },
  {
    num: 3,
    id: 'cover',
    title: 'One rider covers the fare',
    shortDesc: 'A volunteer chooses “I’m paying today” and saves their receiving UPI ID once.',
    detail: 'No one scrambles for change on the bus. The app automatically tracks who owes what.',
    tag: 'Volunteer payer',
    accent: '#818CF8',
  },
  {
    num: 4,
    id: 'pay',
    title: 'Pick your dates and pay',
    shortDesc: 'Open Weekly payments, pick unpaid dates (₹20 each), and pay once.',
    detail: 'Bundle a whole week of rides into a single clean UPI transaction.',
    tag: 'Weekly · UPI',
    accent: '#FB923C',
  },
  {
    num: 5,
    id: 'verify',
    title: 'Return and check the result',
    shortDesc: 'Dates show “Paid” once verified. Refresh the same week if pending.',
    detail: 'Both you and the payer get a crystal-clear receipt trail.',
    tag: 'Instant clarity',
    accent: '#22C55E',
  },
];

export const FAQS = [
  {
    q: 'How do I join a group?',
    a: 'Sign in to FareTurn and enter the invite code shared by your group owner. You’ll instantly join the group board, see who is paying today, and start checking in.',
  },
  {
    q: 'How does weekly payment work?',
    a: 'At the end of each week, open Weekly payments, select the unpaid dates you checked in for, and pay the total (₹20 per date) in one transaction to the designated payer.',
  },
  {
    q: 'I paid. Why is it still pending?',
    a: 'Payments stay pending until verified by the group owner or payer confirmation. Refresh the same week before trying to pay again.',
  },
  {
    q: 'What if I checked in by mistake?',
    a: 'Open the Today tab and tap “Undo check-in” before the week is settled. Your unpaid balance updates immediately.',
  },
  {
    q: 'Can different people volunteer to pay?',
    a: 'Yes. Any member can tap “I’m paying today” on any ride date and save their receiving UPI ID once so everyone knows where to reimburse them.',
  },
];

export const HELP_TOPICS = [
  {
    title: 'Getting started',
    items: [
      'Create a new group or join an existing one using an invite code.',
      'Only members inside your group can view your daily ride status.',
    ],
  },
  {
    title: 'Daily check-ins & volunteers',
    items: [
      'Tap “Mark I’m riding” on each day you travel (₹20 flat rate per ride date).',
      'One volunteer taps “I’m paying today” and adds their UPI ID once.',
      'Use “Undo check-in” anytime prior to payment.',
    ],
  },
  {
    title: 'Weekly UPI settlement',
    items: [
      'Open Weekly payments and select unpaid ride dates.',
      'Complete one consolidated payment to the listed UPI ID.',
      'Once verified, every selected date switches from Pending to Paid.',
    ],
  },
  {
    title: 'Installing the Android APK',
    items: [
      'Download the FareTurn preview APK directly from fareturn.online.',
      'When Android prompts, allow your browser to “Install unknown apps” once.',
      'Updates install right over your previous version without losing history.',
    ],
  },
];
