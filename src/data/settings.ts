/**
 * Global site settings.
 *
 * showPlaceholders: while the school is still supplying official content, keep this `true`
 * so reviewers can see where content is pending (dashed "To be confirmed" markers, sample
 * entries). Set it to `false` before going live: unverified items are then hidden instead
 * of being shown as facts.
 */
export const settings = {
  siteUrl: 'https://www.example.com', // TODO: replace with the school's real domain before launch
  showPlaceholders: true,
  /** Use AI-generated illustrative photos (see data/illustrative.ts) until real school photos are supplied. Set false before launch if any remain. */
  useIllustrativeImages: true,
}
