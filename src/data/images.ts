// Local photos (owner's own files, served from /public)
export const localImages = {
  kbtu: '/kbtu.jpg',
  smartCampus: '/smart-campus.png',
  expenseTracker: '/expense-tracker.png',
};

// Unsplash photos (images.unsplash.com), Unsplash License.
// No author attribution is claimed — see the credits note in the footer.
export interface UnsplashImage {
  url: string;
  sectionKey: 'hobbies' | 'future';
}

// Hobbies gallery (order matches hobbies.items in i18n)
export const hobbyImages: { url: string }[] = [
  { url: 'https://images.unsplash.com/photo-1679039361934-d31657c44695?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1597528662465-55ece5734101?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1534432182912-63863115e106?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=70' },
];

// Bucket-list destinations (order matches future.items in i18n)
export const bucketImages: { url: string }[] = [
  { url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1654025457990-2ac9b07a80d2?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?q=80&w=2134&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' },
  { url: 'https://images.unsplash.com/photo-1518877593221-1f28583780b4?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1711582025170-151c4f8142fd?auto=format&fit=crop&w=900&q=70' },
  { url: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=70' },
];

// Hero background collage (mountains/skiing, books, London)
export const heroCollage = [
  hobbyImages[0].url, // skiing / mountains
  hobbyImages[2].url, // books
  bucketImages[0].url, // London
];

// Every Unsplash image, for the footer credit list
export const unsplashCredits: UnsplashImage[] = [
  ...hobbyImages.map((i) => ({ ...i, sectionKey: 'hobbies' as const })),
  ...bucketImages.map((i) => ({ ...i, sectionKey: 'future' as const })),
];
