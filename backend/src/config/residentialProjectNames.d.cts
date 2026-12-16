interface ResidentialProjectName {
  slug: string;
  title: string;
}

interface ProjectRecord {
  title: string;
  description: string;
  imageUrl: string | null;
}

declare const residentialProjectNames: {
  formerResidentialImageFolders: { formerImageFolder: string; slug: string }[];
  getFormerResidentialProjectName(value: string): ResidentialProjectName | undefined;
  getPublicProjectRecord<T extends ProjectRecord>(project: T): T & { slug?: string };
};

export = residentialProjectNames;
