const residentialProjectNames = [
  { slug: 'private-residence-delhi', title: 'Private Residence, Delhi', originalTitle: 'Anuj Garg Residence, Delhi Ncr', clientName: 'Anuj Garg Residence', formerImageFolder: 'anuj-garg-residence' },
  { slug: 'apartment-mumbai-2', title: 'Apartment, Mumbai', originalTitle: 'Indiabulls Blu Residence, Mumbai', clientName: 'Indiabulls Blu', formerImageFolder: 'indiabulls-mumbai-residence' },
  { slug: 'farmhouse-delhi', title: 'Farmhouse, Delhi', originalTitle: 'Bkt Farms, Delhi Ncr', clientName: 'BKT Farms', aliases: ['BKT Farm'], formerImageFolder: 'bkt-farms' },
  { slug: 'apartment-mumbai', title: 'Apartment, Mumbai', originalTitle: 'Dixit-Nene Residence, Mumbai', clientName: 'Madhuri Dixit', aliases: ['Dixit-Nene Residence'], formerImageFolder: 'dixit-nene' },
  { slug: 'private-residence-mumbai', title: 'Private Residence, Mumbai', originalTitle: 'Vishal Udani Residence, Bengaluru', clientName: 'Vishal Udani', aliases: ['Vishal Udani Residence', 'Vishal Udani Residence, Mumbai'], formerImageFolder: 'vishal-udani' },
  { slug: 'farmhouse-delhi-2', title: 'Farmhouse, Delhi', originalTitle: 'Anubhav Jain Farmhouse, New Delhi', clientName: 'Anubhav Jain farm house', aliases: ['Anubhav Jain Farmhouse'], formerImageFolder: 'anubhav-jain-farmhouse' },
  { slug: 'private-residence-delhi-2', title: 'Private Residence, Delhi', originalTitle: 'Sanjeet Bhasin Residence, New Delhi', clientName: 'Sanjeet Bhasin', aliases: ['Sanjeet Bhasin Residence'], formerImageFolder: 'sanjeet-bhasin' },
  { slug: 'private-residence-delhi-3', title: 'Private Residence, Delhi', originalTitle: 'Bhartiya Residence, Bengaluru', clientName: 'Bhartiya Residence', aliases: ['Bhartiya Residence, Delhi'], formerImageFolder: 'bhartiya-residence' },
  { slug: 'private-residence-delhi-4', title: 'Private Residence, Delhi', originalTitle: 'Nakul Bhatia Residence, New Delhi', clientName: 'Nakul Bhatia', aliases: ['Nakul Bhatia Residence'], formerImageFolder: 'nakul-bhatia' },
  { slug: 'villa-delhi-ncr', title: 'Villa, Delhi NCR', originalTitle: 'Sournika Villa, Delhi Ncr', clientName: 'Sournika villa', formerImageFolder: 'sournika-villa' },
  { slug: 'farmhouse-delhi-ncr', title: 'Farmhouse, Delhi NCR', originalTitle: 'Aranyak Farmhouse, Delhi Ncr', clientName: 'Aranyak farmhouse', formerImageFolder: 'aranyak-farmhouse' },
];

const formerResidentialImageFolders = residentialProjectNames.map(({ formerImageFolder, slug }) => ({
  formerImageFolder,
  slug,
}));

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

const formerNames = new Map(residentialProjectNames.flatMap((project) => (
  [project.originalTitle, project.clientName, ...(project.aliases ?? [])]
    .map((value) => [normalize(value), project])
)));

function getFormerResidentialProjectName(value) {
  return formerNames.get(normalize(value));
}

function getPublicProjectRecord(project) {
  const publicName = getFormerResidentialProjectName(project.title);
  if (!publicName) return project;

  const names = [publicName.originalTitle, publicName.clientName, ...(publicName.aliases ?? [])]
    .sort((first, second) => second.length - first.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

  return {
    ...project,
    slug: publicName.slug,
    title: publicName.title,
    description: project.description.replace(new RegExp(`\\b(?:${names.join('|')})\\b`, 'gi'), publicName.title.split(',')[0].toLowerCase()),
    imageUrl: project.imageUrl?.startsWith('/uploads/') ? project.imageUrl : null,
  };
}

module.exports = { formerResidentialImageFolders, getFormerResidentialProjectName, getPublicProjectRecord };
