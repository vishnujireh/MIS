/**
 * Leadership messages. Do not invent names, qualifications or messages: leave `null` until the school
 * supplies approved text and a photograph. Paragraphs render in order; `signature` is an optional image path.
 */
export type Leader = {
  role: string
  name: string | null
  qualification: string | null
  photo: string | null
  message: string[] | null
  signature: string | null
}

export const chairman: Leader = { role: 'Chairman', name: null, qualification: null, photo: null, message: null, signature: null }
export const principalLeader: Leader = { role: 'Principal', name: null, qualification: null, photo: null, message: null, signature: null }
