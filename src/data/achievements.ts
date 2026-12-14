export type AchievementCategory = 'Academic' | 'Sports' | 'Cultural' | 'Competitions' | 'Awards & Recognition'
export const achievementCategories: AchievementCategory[] = ['Academic', 'Sports', 'Cultural', 'Competitions', 'Awards & Recognition']

/** Publish only verified achievements supplied by the school. */
export type Achievement = { title: string; description: string; session: string; image: string | null; category: AchievementCategory }
export const achievements: Achievement[] = []
