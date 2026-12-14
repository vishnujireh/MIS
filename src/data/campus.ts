import { Bike, Dumbbell, Medal, Trophy, Volleyball, Music, Palette, Drama, PartyPopper, Mic, Sparkles, Users } from 'lucide-react'
import type { CardItem } from '../components/inner/CardGrid'
import { sampleImage } from './illustrative'
import { facilities as homeFacilities } from './home'

/** Full facilities list. Set `verified: true` only for facilities the school has confirmed. */
export const facilityDetails = [
  ...homeFacilities.map((f) => ({ ...f })),
  { ...homeFacilities[0], title: 'Activity Rooms', description: 'Dedicated spaces for art, music, dance and hobby clubs.', image: sampleImage('art'), verified: false },
  { ...homeFacilities[7], title: 'Hygiene and Sanitation', description: 'Clean washrooms, safe drinking water and regular upkeep across campus.', image: null, verified: false },
]

/**
 * Activities are shown only when confirmed (`verified: true`), or as "To be confirmed" in review mode.
 */
export const sports: Array<CardItem & { verified: boolean }> = [
  { icon: Volleyball, title: 'Outdoor sports', description: 'Team games and athletics that build fitness, teamwork and fair play.', verified: false },
  { icon: Trophy, title: 'Indoor games', description: 'Games such as chess and table tennis that develop focus and strategy.', verified: false },
  { icon: Dumbbell, title: 'Physical education', description: 'Structured PE lessons for strength, flexibility and healthy habits.', verified: false },
  { icon: Bike, title: 'Sports activities', description: 'Sports days, drills and fitness activities across the year.', verified: false },
  { icon: Medal, title: 'Competitions', description: 'Inter-house and inter-school events that build a competitive spirit.', verified: false },
]

export const coCurricular: Array<CardItem & { verified: boolean }> = [
  { icon: Palette, title: 'Arts and crafts', description: 'Drawing, painting and craft that nurture imagination and fine motor skills.', verified: false },
  { icon: Music, title: 'Music', description: 'Vocal and instrumental music that builds rhythm, listening and confidence.', verified: false },
  { icon: Drama, title: 'Dance', description: 'Classical and contemporary dance that celebrates expression and culture.', verified: false },
  { icon: Users, title: 'Cultural activities', description: 'Programmes that celebrate India’s rich heritage and diversity.', verified: false },
  { icon: PartyPopper, title: 'Celebrations', description: 'Festivals and national days celebrated together as a school community.', verified: false },
  { icon: Mic, title: 'Student competitions', description: 'Debates, quizzes, recitation and elocution that build confidence.', verified: false },
  { icon: Sparkles, title: 'Clubs', description: 'Interest clubs where students explore hobbies and lead projects.', verified: false },
]

export const sportsImages = { main: sampleImage('sports'), second: sampleImage('playground') }
export const coCurricularImages = { main: sampleImage('cultural'), art: sampleImage('art'), music: sampleImage('music'), celebration: sampleImage('celebration') }
