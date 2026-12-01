/* This week's word lists, loaded from the school sheets. The in-app "This week's words" screen
 * overrides these (saved on the iPad); "Use the words I loaded" goes back to this file.
 * Format is the same as the whiteboard screen:
 *   spelling: one word per line (or commas)
 *   vocab:    word (part of speech): meaning | sample sentence
 * The meanings are copied from the school's vocabulary sheet. The sample sentences were written to
 * be read aloud and are not from the school, so edit them freely.
 */
(typeof window !== 'undefined' ? window : globalThis).LBM_CONTENT = {
  week: 'Long o and ow sounds with comparatives and superlatives; 1920s Harlem vocabulary',
  spelling: [
    'shower', 'blown', 'couch', 'faster', 'thinnest',
    'earlier', 'noun', 'mouse', 'older', 'lightest',
    'clown', 'slower', 'glow', 'know', 'crowd',
    // Challenge words
    'happier', 'fountain', 'growling',
  ].join('\n'),
  vocab: [
    'adventure (noun): a thrilling or unusual experience or activity | Our trip through the dark cave turned into a real adventure.',
    'cast (noun): the actors in a play or movie | The whole cast came out to take a bow after the play.',
    'dialect (noun): language that is spoken in a particular area | People in that mountain town speak their own dialect.',
    'discrimination (noun): unfair difference in treatment | The new law was written to stop discrimination against workers.',
    'fame (noun): a widespread reputation, especially for great achievement | The young singer found fame after his first big song.',
    'international (adjective): relating to two or more countries | The airport has international flights to places all over the world.',
    'launch (verb): to start something with enthusiasm | The school will launch its new reading club with a big party.',
    'lavish (adjective): given in great amounts, or more than necessary | The king threw a lavish feast with far more food than anyone could eat.',
    "pride (noun): a sense of one's personal worth or dignity | She looked at her finished painting with pride.",
    'prosperous (adjective): having success, wealth, or good fortune | The busy port helped the town become prosperous.',
    'symbolized (verb): served as a symbol for, or represented by something else | The white dove in the painting symbolized peace.',
    'timeless (adjective): unaffected by the passage of time | Grandma says that old song is timeless because people still love it.',
  ].join('\n'),
};
