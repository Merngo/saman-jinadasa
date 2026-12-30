/* All text on the site lives here. */

export const siteUrl = 'https://merngo.github.io/saman-jinadasa/';

export const contact = {
  name: 'Jayanath Saman Jinadasa',
  email: 'samanjinadasa@gmail.com',
  phone: '+94 77 928 5416',
  whatsapp: 'https://wa.me/94779285416',
  location: 'Rattanapitiya, Sri Lanka',
  linkedin: 'https://www.linkedin.com/in/jayanath-saman-jinadasa-6787ba24/',
};

export const hero = {
  title: 'Find the fault before it finds you.',
  intro:
    'Jayanath Saman Jinadasa is a mechanical engineer and independent consultant. He looks at how your plant, workshop or business really runs, shows you the weak points, and helps you fix them in the right order.',
  caption: 'One worn tooth. A small repair today, a full stop later.',
};

export const services = [
  {
    problem: 'Our equipment keeps letting us down',
    name: 'Technical & engineering consultancy',
    body: 'A practical review of your machines, maintenance and working habits, by someone who has been responsible for all three. You find out what is likely to fail, why, and what to do about it first.',
    outcomes: ['Risks ranked by what they could cost you', 'Repairs and routines in a sensible order', 'Notes your own team can follow'],
    audience: 'Plants, workshops, transport and marine operators',
  },
  {
    problem: 'We need to modernize, but not blindly',
    name: 'Strategic advisory & digital transformation',
    body: 'New systems fail when nobody has agreed what they are for. Jayanath starts with how the work gets done today, then sets out what to change, what to leave alone and who owns each step.',
    outcomes: ['A roadmap on a page, in plain language', 'An owner and a checkpoint for every step', 'An independent opinion before you buy'],
    audience: 'Owners and leadership teams',
  },
  {
    problem: 'Our website undersells us',
    name: 'Consultancy & portfolio websites',
    body: 'People check you online before they call. You get a site that says what you do, shows why you can be trusted and makes it easy to get in touch.',
    outcomes: ['Clear copy, written for your clients', 'A design that fits how you work', 'A site that reads well on any phone'],
    audience: 'Founders, consultants and professional firms',
  },
  {
    problem: 'Our event needs a speaker with something to say',
    name: 'Keynotes & talks',
    body: 'Talks on engineering discipline, leadership and working under pressure, from a speaker who has managed workshops and performed for the public.',
    outcomes: ['A talk shaped around your audience', 'Real working examples, not slogans'],
    audience: 'Companies, universities and professional bodies',
  },
];

export const steps = [
  { title: 'Look', body: 'He starts on site or on a call, with the people who do the work and the machines or systems they use.' },
  { title: 'Rank', body: 'Every weak point goes on one list, ordered by what it could cost you.' },
  { title: 'Fix', body: 'You agree what to tackle first. He stays involved while it gets done.' },
  { title: 'Hand over', body: 'Your team gets the notes and routines to keep it running without him.' },
];

export const experience = [
  { role: 'Engineering Superintendent', place: 'Pelwatte Sugar Industries', value: 'Knows process plant, where one stopped machine can hold up everything after it.' },
  { role: 'Manager, Engineering & Transport', place: 'Ceylon Shipping Lines', value: 'Knows what it takes to keep equipment, vehicles and people on one schedule.' },
  { role: 'Senior Engineer', place: 'ASRY, Bahrain', value: 'Knows ship repair, where the deadline and the standard are both fixed.' },
  { role: 'General Manager, Workshop Engineer, Sales & Service Engineer', place: 'Roles across Sumartex, Nawaloka Trading and Bahrain Workshop Company', value: 'Knows the same job from the office, the workshop floor and the customer’s side.' },
];
export const education = 'B.E. Mechanical Engineering, University of Peradeniya';

/* SAMPLE DATA. These are invented examples, not real clients.
   Replace each one with a real project and set sample to false to remove its label. */
export type Project = {
  title: string;
  service: string;
  situation: string;
  work: string;
  delivered: string;
  drawing: 'risk' | 'schedule' | 'website' | 'jobcard';
  sample: boolean;
};
export const projects: Project[] = [
  {
    title: 'Fewer surprises on a processing line',
    service: 'Engineering consultancy',
    situation: 'A food processing plant was repairing the same conveyor drives again and again.',
    work: 'Walk the line, read the repair history and separate the causes from the symptoms.',
    delivered: 'A ranked risk list and an inspection routine for the plant team.',
    drawing: 'risk',
    sample: true,
  },
  {
    title: 'One service plan for a mixed fleet',
    service: 'Engineering consultancy',
    situation: 'A transport operator serviced trucks and lifting equipment only when they broke down.',
    work: 'Group vehicles by duty, set service intervals and match them to workshop capacity.',
    delivered: 'A yearly service calendar and a simple parts list.',
    drawing: 'schedule',
    sample: true,
  },
  {
    title: 'From paper job cards to one shared system',
    service: 'Digital transformation',
    situation: 'A repair workshop could not say which jobs were late, or why.',
    work: 'Map how a job moves through the shop, then choose the smallest system that covers it.',
    delivered: 'A phased roadmap, a digital job card and staff training notes.',
    drawing: 'jobcard',
    sample: true,
  },
  {
    title: 'A website that matches the reputation',
    service: 'Consultancy website',
    situation: 'A respected advisory practice had an outdated site that explained very little.',
    work: 'Interview the partners, rewrite the services in client language and rebuild the site.',
    delivered: 'A fast, clear site with one obvious way to get in touch.',
    drawing: 'website',
    sample: true,
  },
];

export const music = {
  title: 'And yes, he sings',
  body: 'In the 1990s Jayanath was also a celebrated Sri Lankan vocalist. His album Sanda Pahan Rayeka has sixteen songs, five of them duets, with music by composers including Navarathna Gamage, Rohana Weerasinghe and Gunadasa Kapuge.',
  link: 'https://www.youtube.com/watch?v=0ePtst1pWUc',
  tracks: [
    { title: 'Sanda Pahan Rayeka', sinhala: 'සඳ පහන් රැයෙක' },
    { title: 'Gaana Thel Sandun', sinhala: 'ගාන තෙල් සඳුන්' },
    { title: 'Thumula Namunukula', sinhala: 'තුමුල නමුණුකුල' },
    { title: 'Indeewari, with Pradeepa Dharmadasa', sinhala: 'ඉන්දීවරී' },
  ],
};
