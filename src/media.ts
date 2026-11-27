/**
 * Médias de l'association récupérés depuis la médiathèque publique d'asedcare.org
 * et redimensionnés localement dans `public/media/optimized`.
 * Les fichiers d'origine restent disponibles dans `public/media/`.
 */
export const media = {
  heroFamily: "/media/optimized/hero-family.jpg",
  heroHousing: "/media/optimized/hero-housing.jpg",
  heroChildren: "/media/optimized/hero-children.jpg",
  historyMembers: "/media/optimized/history-members.jpg",
  gallery: {
    members: "/media/optimized/history-members.jpg",
    housing: "/media/optimized/hero-housing.jpg",
    boys: "/media/optimized/gallery-boys.jpg",
    families: "/media/optimized/gallery-families.jpg",
    girls: "/media/optimized/gallery-girls.jpg",
    family: "/media/optimized/hero-family.jpg",
    school: "/media/optimized/gallery-school.jpg",
    meal: "/media/optimized/gallery-meal.jpg",
    health: "/media/optimized/gallery-health.jpg",
  },
  video: "/media/1395.mp4",
  favicon: "/media/1404.png",
} as const;
