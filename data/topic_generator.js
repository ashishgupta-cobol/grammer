// Dynamic Grammar Topic Library & AI/Template Generator
// Provides instant 28-30 question quizzes for future topics like Prepositions, Articles, Pronouns, etc.,
// plus optional Gemini API generation for any custom topic.

window.TOPIC_BLUEPRINTS = {
  prepositions: {
    id: "prepositions",
    title: "Prepositions",
    icon: "📍",
    color: "#f59e0b",
    level: "Grade 3–4",
    aliases: ["preposition", "prepositions", "prep", "in on under", "place words", "position words"],
    description: "Position, time, and direction words like in, on, under, behind, between!",
    quickRule: "Prepositions tell us WHERE or WHEN something happens: 'on' the table, 'in' the box, 'under' the bed, 'at' 5 o'clock.",
    questions: [
      { id: "pr-1", format: "blank", prompt: "The sleepy cat is hiding ______ (under / over / between) the wooden bed.", options: ["under", "over", "between"], answer: 0, reason: "'Under' means below something. Cats love hiding below beds!" },
      { id: "pr-2", format: "blank", prompt: "Please keep your storybook ______ (on / into / behind) the study table.", options: ["on", "into", "behind"], answer: 0, reason: "'On' means resting on top of a surface like a table." },
      { id: "pr-3", format: "blank", prompt: "All the colourful pencils are ______ (in / on / over) the pencil box.", options: ["in", "on", "over"], answer: 0, reason: "'In' means inside an enclosed space like a pencil box." },
      { id: "pr-4", format: "blank", prompt: "Riya sat ______ (between / among / under) her mother and father at the cinema.", options: ["between", "among", "under"], answer: 0, reason: "We use 'between' when someone is in the middle of TWO people or things!" },
      { id: "pr-5", format: "blank", prompt: "The naughty monkey jumped ______ (over / under / in) the garden fence.", options: ["over", "under", "in"], answer: 0, reason: "'Over' means moving across and above something, like jumping above a fence." },
      { id: "pr-6", format: "blank", prompt: "A tall neem tree stands ______ (behind / inside / into) our school building.", options: ["behind", "inside", "into"], answer: 0, reason: "'Behind' means at the back of something." },
      { id: "pr-7", format: "clue", prompt: "Choose the right time word: Our school starts ______ (at / on / in) 8 o'clock sharp.", options: ["at", "on", "in"], answer: 0, reason: "We always use 'at' for exact clock times like 'at 8 o'clock'!" },
      { id: "pr-8", format: "clue", prompt: "Choose the right time word: We have a drawing class ______ (on / at / in) Friday.", options: ["on", "at", "in"], answer: 0, reason: "We always use 'on' for days of the week like 'on Friday' or 'on Sunday'!" },
      { id: "pr-9", format: "clue", prompt: "Choose the right time word: My birthday comes ______ (in / on / at) December.", options: ["in", "on", "at"], answer: 0, reason: "We use 'in' for months, seasons, and years like 'in December' or 'in winter'!" },
      { id: "pr-10", format: "blank", prompt: "The frog hopped ______ (into / on / at) the cool pond with a splash!", options: ["into", "on", "at"], answer: 0, reason: "'Into' shows movement from outside to inside something!" },
      { id: "pr-11", format: "blank", prompt: "A cute puppy is sitting ______ (beside / between / over) its bowl.", options: ["beside", "between", "over"], answer: 0, reason: "'Beside' means right next to something." },
      { id: "pr-12", format: "blank", prompt: "The bright stars twinkle ______ (above / under / inside) our heads at night.", options: ["above", "under", "inside"], answer: 0, reason: "'Above' means higher up than something else." },
      { id: "pr-13", format: "clue", prompt: "Choose the right preposition: The bus stop is ______ (near / into / under) the bakery.", options: ["near", "into", "under"], answer: 0, reason: "'Near' means close to a place." },
      { id: "pr-14", format: "blank", prompt: "There is a pretty painting hanging ______ (on / in / under) the wall.", options: ["on", "in", "under"], answer: 0, reason: "Things attached to a flat wall are 'on' the wall." },
      { id: "pr-15", format: "blank", prompt: "The children ran ______ (towards / between / under) the ice-cream van.", options: ["towards", "between", "under"], answer: 0, reason: "'Towards' shows the direction someone is moving—getting closer to the van!" },
      { id: "pr-16", format: "blank", prompt: "This gift is ______ (for / from / at) my best friend Aarav.", options: ["for", "at", "under"], answer: 0, reason: "We use 'for' to show who will receive a gift." },
      { id: "pr-17", format: "blank", prompt: "Meera walked ______ (with / between / into) her little brother to the park.", options: ["with", "between", "into"], answer: 0, reason: "'With' means together with someone." },
      { id: "pr-18", format: "clue", prompt: "Choose the right preposition: The train passed ______ (through / on / at) a dark tunnel.", options: ["through", "on", "at"], answer: 0, reason: "'Through' means going in one side and coming out the other side!" },
      { id: "pr-19", format: "blank", prompt: "Look! There is a little squirrel hiding ______ (behind / onto / at) the bush.", options: ["behind", "onto", "at"], answer: 0, reason: "'Behind' means at the back of the bush, out of sight." },
      { id: "pr-20", format: "blank", prompt: "The red ball rolled ______ (down / above / between) the grassy hill.", options: ["down", "above", "between"], answer: 0, reason: "Balls roll from the top to the bottom, so 'down' is right!" },
      { id: "pr-21", format: "blank", prompt: "Grandma poured warm tea ______ (into / under / behind) the porcelain cup.", options: ["into", "under", "behind"], answer: 0, reason: "Pouring liquid goes from outside to inside the cup → 'into'." },
      { id: "pr-22", format: "clue", prompt: "Choose the right preposition: The bird flew ______ (out of / into / under) its cage.", options: ["out of", "under", "between"], answer: 0, reason: "'Out of' means moving from inside to outside!" },
      { id: "pr-23", format: "blank", prompt: "We go for a morning walk ______ (in / on / at) the morning.", options: ["in", "on", "at"], answer: 0, reason: "We say 'in the morning', 'in the afternoon', and 'in the evening'." },
      { id: "pr-24", format: "blank", prompt: "The owl wakes up ______ (at / on / in) night to hunt.", options: ["at", "on", "in"], answer: 0, reason: "'At night' is a special pair—we always say 'at night'!" },
      { id: "pr-25", format: "blank", prompt: "The teacher distributed sweets ______ (among / between / on) all thirty students.", options: ["among", "between", "on"], answer: 0, reason: "We use 'among' when sharing with MORE than two people!" },
      { id: "pr-26", format: "sentence", prompt: "Pick the sentence with the correct preposition:", options: ["The shoes are under the chair.", "The shoes are between the chair.", "The shoes are into the chair."], answer: 0, reason: "'Under the chair' makes sense because shoes sit on the floor below a chair!" },
      { id: "pr-27", format: "sentence", prompt: "Pick the sentence with the correct preposition:", options: ["My exam is at Monday.", "My exam is on Monday.", "My exam is in Monday."], answer: 1, reason: "Days of the week always use 'on' → 'on Monday'!" },
      { id: "pr-28", format: "sentence", prompt: "Pick the sentence with the correct preposition:", options: ["The cat climbed up the tree.", "The cat climbed between the tree.", "The cat climbed at the tree."], answer: 0, reason: "'Up' shows moving higher toward the top of the tree!" },
      { id: "pr-29", format: "blank", prompt: "Please stand ______ (in front of / under / into) the mirror to comb your hair.", options: ["in front of", "under", "into"], answer: 0, reason: "'In front of' means facing something from the front side." },
      { id: "pr-30", format: "sentence", prompt: "Pick the sentence with the correct preposition:", options: ["I received a letter from my cousin.", "I received a letter under my cousin.", "I received a letter between my cousin."], answer: 0, reason: "'From' shows the person who sent the letter!" }
    ]
  },

  articles: {
    id: "articles",
    title: "Articles (a, an, the)",
    icon: "🏷️",
    color: "#ec4899",
    level: "Grade 3–4",
    aliases: ["article", "articles", "a an the", "a, an, the"],
    description: "Know when to use 'a', 'an', or 'the' before naming words!",
    quickRule: "Use 'an' before vowel SOUNDS (a, e, i, o, u). Use 'a' before consonant sounds. Use 'the' for one-of-a-kind or specific things!",
    questions: [
      { id: "art-1", format: "blank", prompt: "Rohan ate ______ (a / an / the) orange after lunch.", options: ["a", "an", "the"], answer: 1, reason: "'Orange' starts with the vowel sound 'o', so we use 'an'!" },
      { id: "art-2", format: "blank", prompt: "I saw ______ (a / an / the) elephant spraying water with its trunk.", options: ["a", "an", "the"], answer: 1, reason: "'Elephant' starts with the vowel sound 'e', so we use 'an'!" },
      { id: "art-3", format: "blank", prompt: "______ (A / An / The) sun gives us warmth and light every day.", options: ["A", "An", "The"], answer: 2, reason: "There is only one sun in our sky, so we use 'The'!" },
      { id: "art-4", format: "blank", prompt: "Please give me ______ (a / an / the) umbrella because it is raining.", options: ["a", "an", "the"], answer: 1, reason: "'Umbrella' starts with the vowel sound 'u' (uh), so we use 'an'!" },
      { id: "art-5", format: "blank", prompt: "My father bought ______ (a / an / the) bicycle for my birthday.", options: ["a", "an", "the"], answer: 0, reason: "'Bicycle' starts with a 'b' sound (consonant), so we use 'a'." },
      { id: "art-6", format: "blank", prompt: "We waited for ______ (a / an / the) hour at the bus stop.", options: ["a", "an", "the"], answer: 1, reason: "In 'hour', the 'h' is silent! It sounds like 'our' (vowel sound), so we use 'an'!" },
      { id: "art-7", format: "blank", prompt: "Every student wears ______ (a / an / the) uniform to school.", options: ["a", "an", "the"], answer: 0, reason: "'Uniform' starts with a 'yoo' sound (consonant sound like 'you'), so we use 'a'!" },
      { id: "art-8", format: "blank", prompt: "Look up! ______ (A / An / The) moon is shining like a silver coin.", options: ["A", "An", "The"], answer: 2, reason: "There is only one moon for Earth, so we use 'The'!" },
      { id: "art-9", format: "blank", prompt: "Neha drew ______ (a / an / the) igloo in her art notebook.", options: ["a", "an", "the"], answer: 1, reason: "'Igloo' starts with the vowel sound 'i', so we use 'an'." },
      { id: "art-10", format: "blank", prompt: "There is ______ (a / an / the) owl hooting on that branch.", options: ["a", "an", "the"], answer: 1, reason: "'Owl' starts with a vowel sound 'o', so we use 'an'." },
      { id: "art-11", format: "clue", prompt: "Choose the right article: ______ (A / An / The) Taj Mahal is in Agra.", options: ["A", "An", "The"], answer: 2, reason: "Famous monuments that are one-of-a-kind always take 'The'!" },
      { id: "art-12", format: "blank", prompt: "I found ______ (a / an / the) shiny pebble near the river.", options: ["a", "an", "the"], answer: 0, reason: "'Shiny' starts with a 'sh' consonant sound, so we use 'a'." },
      { id: "art-13", format: "blank", prompt: "She is ______ (a / an / the) honest girl who always tells the truth.", options: ["a", "an", "the"], answer: 1, reason: "The 'h' in 'honest' is silent, so it starts with an 'o' vowel sound → 'an honest girl'!" },
      { id: "art-14", format: "blank", prompt: "______ (A / An / The) Ganga is a famous river in India.", options: ["A", "An", "The"], answer: 2, reason: "Names of rivers always take 'The'!" },
      { id: "art-15", format: "blank", prompt: "Would you like ______ (a / an / the) apple or a banana?", options: ["a", "an", "the"], answer: 1, reason: "'Apple' starts with the vowel sound 'a', so we use 'an'." },
      { id: "art-16", format: "blank", prompt: "I saw a cat. ______ (A / An / The) cat was chasing a mouse.", options: ["A", "An", "The"], answer: 2, reason: "When we talk about the SAME cat a second time, we use 'The'!" },
      { id: "art-17", format: "blank", prompt: "Aarav has ______ (a / an / the) pet tortoise named Speedy.", options: ["a", "an", "the"], answer: 0, reason: "'Pet' starts with a 'p' consonant sound, so we use 'a'." },
      { id: "art-18", format: "clue", prompt: "Choose the right article: My uncle is ______ (a / an / the) astronaut.", options: ["a", "an", "the"], answer: 1, reason: "'Astronaut' starts with an 'a' vowel sound, so we use 'an'." },
      { id: "art-19", format: "blank", prompt: "Please close ______ (a / an / the) door of our classroom.", options: ["a", "an", "the"], answer: 2, reason: "Both speaker and listener know which specific door it is, so we use 'the'!" },
      { id: "art-20", format: "blank", prompt: "We saw ______ (a / an / the) unicorn picture in the fairy tale book.", options: ["a", "an", "the"], answer: 0, reason: "'Unicorn' starts with a 'yoo' sound (like 'you'), so it takes 'a', not 'an'!" },
      { id: "art-21", format: "blank", prompt: "Grandpa reads ______ (a / an / the) newspaper every morning.", options: ["a", "an", "the"], answer: 0, reason: "'Newspaper' starts with an 'n' consonant sound, so we use 'a'." },
      { id: "art-22", format: "blank", prompt: "There is ______ (a / an / the) ant crawling on the picnic mat.", options: ["a", "an", "the"], answer: 1, reason: "'Ant' starts with the vowel sound 'a', so we use 'an'." },
      { id: "art-23", format: "clue", prompt: "Choose the right article: ______ (A / An / The) Earth goes around the sun.", options: ["A", "An", "The"], answer: 2, reason: "There is only one Earth, so we use 'The'!" },
      { id: "art-24", format: "blank", prompt: "Meera packed ______ (a / an / the) egg sandwich for recess.", options: ["a", "an", "the"], answer: 1, reason: "'Egg' starts with an 'e' vowel sound, so we use 'an'." },
      { id: "art-25", format: "blank", prompt: "He bought ______ (a / an / the) new cricket bat yesterday.", options: ["a", "an", "the"], answer: 0, reason: "'New' starts with an 'n' consonant sound, so we use 'a'." },
      { id: "art-26", format: "sentence", prompt: "Pick the sentence with the correct article:", options: ["I ate a ice cream cone.", "I ate an ice cream cone.", "I ate an mango."], answer: 1, reason: "'Ice cream' starts with a vowel sound 'i', so 'an ice cream cone' is right!" },
      { id: "art-27", format: "sentence", prompt: "Pick the sentence with the correct article:", options: ["She has an cute puppy.", "She has a cute puppy.", "She has the cute puppy."], answer: 1, reason: "'Cute' starts with a 'k' consonant sound, so 'a cute puppy' is right!" },
      { id: "art-28", format: "sentence", prompt: "Pick the sentence with the correct article:", options: ["An sky is blue today.", "A sky is blue today.", "The sky is blue today."], answer: 2, reason: "There is only one sky above us, so we say 'The sky'!" }
    ]
  },

  pronouns: {
    id: "pronouns",
    title: "Pronouns",
    icon: "🧑‍🤝‍🧑",
    color: "#6366f1",
    level: "Grade 3–4",
    aliases: ["pronoun", "pronouns", "he she it they"],
    description: "Words like he, she, it, we, they, him, her that replace naming words!",
    quickRule: "Pronouns take the place of nouns so we don't repeat names: 'Riya' → 'she', 'Rohan' → 'he', 'Riya and Rohan' → 'they', 'a ball' → 'it'.",
    questions: [
      { id: "pro-1", format: "blank", prompt: "Sonia loves music. ______ (She / He / They) plays the piano well.", options: ["She", "He", "They"], answer: 0, reason: "Sonia is one girl, so we replace her name with 'She'." },
      { id: "pro-2", format: "blank", prompt: "Aarav and Kabir are best friends. ______ (He / They / It) walk to school together.", options: ["He", "They", "It"], answer: 1, reason: "Aarav and Kabir are two people, so we use 'They'." },
      { id: "pro-3", format: "blank", prompt: "Look at that red kite! ______ (It / She / They) is flying so high.", options: ["It", "She", "They"], answer: 0, reason: "A kite is a non-living thing, so we use 'It'." },
      { id: "pro-4", format: "blank", prompt: "My sister and I made a sandcastle. ______ (We / They / She) had lots of fun!", options: ["We", "They", "She"], answer: 0, reason: "'My sister and I' includes 'I', so we use 'We'." },
      { id: "pro-5", format: "blank", prompt: "Vikram is my cousin. I gave ______ (him / her / them) my extra pen.", options: ["him", "her", "them"], answer: 0, reason: "Vikram is one boy, and after an action word ('gave') we use 'him'." },
      { id: "pro-6", format: "blank", prompt: "Where are my crayons? I cannot find ______ (it / them / him).", options: ["it", "them", "him"], answer: 1, reason: "'Crayons' is plural (more than one), so we use 'them'." },
      { id: "pro-7", format: "blank", prompt: "Mother called Diya. She asked ______ (her / him / them) to wash her hands.", options: ["her", "him", "them"], answer: 0, reason: "Diya is one girl, so we use 'her'." },
      { id: "pro-8", format: "blank", prompt: "That puppy is adorable! ______ (Its / His / Their) fur is soft and white.", options: ["Its", "His", "Their"], answer: 0, reason: "To show something belongs to an animal or thing ('the puppy'), we use 'Its'." },
      { id: "pro-9", format: "blank", prompt: "The children forgot ______ (their / his / her) water bottles in the bus.", options: ["their", "his", "her"], answer: 0, reason: "'The children' is plural, so we use 'their'." },
      { id: "pro-10", format: "clue", prompt: "Replace the underlined words: 'Rohan' is reading a comic book.", options: ["He", "She", "We"], answer: 0, reason: "Rohan is one boy, so 'He' replaces 'Rohan'." },
      { id: "pro-11", format: "clue", prompt: "Replace the underlined words: 'The mangoes' are sweet and ripe.", options: ["It", "They", "She"], answer: 1, reason: "'The mangoes' means more than one, so we replace it with 'They'!" },
      { id: "pro-12", format: "blank", prompt: "Please pass the salt to ______ (me / I / we).", options: ["me", "I", "we"], answer: 0, reason: "After 'to' or an action word, we say 'me' (not 'I')." },
      { id: "pro-13", format: "blank", prompt: "Grandpa told ______ (us / we / they) a story about brave kings.", options: ["us", "we", "they"], answer: 0, reason: "After 'told', we use 'us' (not 'we')." },
      { id: "pro-14", format: "blank", prompt: "This blue lunchbox belongs to me. It is ______ (mine / my / me).", options: ["mine", "my", "me"], answer: 0, reason: "At the end of a sentence without a noun after it, we say 'mine'!" },
      { id: "pro-15", format: "blank", prompt: "Is that yellow umbrella ______ (yours / your / you)?", options: ["yours", "your", "you"], answer: 0, reason: "Without a noun after it, we use 'yours'!" },
      { id: "pro-16", format: "blank", prompt: "Rajesh hurt ______ (himself / herself / themselves) while skating.", options: ["himself", "herself", "themselves"], answer: 0, reason: "Rajesh is one boy, so we use 'himself'." },
      { id: "pro-17", format: "blank", prompt: "The little girl tied her shoes all by ______ (herself / himself / myself).", options: ["herself", "himself", "myself"], answer: 0, reason: "'The little girl' is one female, so we use 'herself'." },
      { id: "pro-18", format: "blank", prompt: "I baked these muffins all by ______ (myself / yourself / himself).", options: ["myself", "yourself", "himself"], answer: 0, reason: "With 'I', we use 'myself'." },
      { id: "pro-19", format: "blank", prompt: "______ (Who / What / Which) is knocking at the front door?", options: ["Who", "What", "Which"], answer: 0, reason: "We use 'Who' when asking about a person!" },
      { id: "pro-20", format: "blank", prompt: "______ (Whose / Who / Whom) pencil box is lying on the floor?", options: ["Whose", "Who", "Whom"], answer: 0, reason: "'Whose' asks who something belongs to!" },
      { id: "pro-21", format: "blank", prompt: "Uncle Sam is a pilot. ______ (He / She / It) flies big aeroplanes.", options: ["He", "She", "It"], answer: 0, reason: "Uncle Sam is one man, so we use 'He'." },
      { id: "pro-22", format: "blank", prompt: "The birds built ______ (their / its / his) nest in the mango tree.", options: ["their", "its", "his"], answer: 0, reason: "'Birds' is plural, so we use 'their'." },
      { id: "pro-23", format: "blank", prompt: "We invited ______ (them / they / their) to our Diwali party.", options: ["them", "they", "their"], answer: 0, reason: "After an action word like 'invited', we use 'them'." },
      { id: "pro-24", format: "sentence", prompt: "Pick the sentence that uses the pronoun correctly:", options: ["Meera is my sister. He likes drawing.", "Meera is my sister. She likes drawing.", "Meera is my sister. They likes drawing."], answer: 1, reason: "Meera is one girl, so 'She' is the right pronoun!" },
      { id: "pro-25", format: "sentence", prompt: "Pick the sentence that uses the pronoun correctly:", options: ["The dog wagged its tail.", "The dog wagged his's tail.", "The dog wagged their tail."], answer: 0, reason: "One dog takes 'its' (without an apostrophe)!" },
      { id: "pro-26", format: "sentence", prompt: "Pick the sentence that uses the pronoun correctly:", options: ["Me and Rohan went to the zoo.", "Rohan and I went to the zoo.", "Rohan and me went to the zoo."], answer: 1, reason: "When talking about doing something together at the start of a sentence, say 'Rohan and I'!" },
      { id: "pro-27", format: "blank", prompt: "These flowers are fresh. ______ (They / It / We) smell lovely.", options: ["They", "It", "We"], answer: 0, reason: "'Flowers' is plural, so we replace it with 'They'." },
      { id: "pro-28", format: "clue", prompt: "Choose the right pronoun: The teacher praised ______ (we / us / our) for good teamwork.", options: ["we", "us", "our"], answer: 1, reason: "After 'praised', we use 'us'." }
    ]
  },

  adjectives: {
    id: "adjectives",
    title: "Adjectives",
    icon: "🎨",
    color: "#14b8a6",
    level: "Grade 3–4",
    aliases: ["adjective", "adjectives", "describing words"],
    description: "Describing words that tell us more about people, places, animals, and things!",
    quickRule: "Adjectives describe nouns (a 'tall' tree, 'sweet' mangoes). Add '-er' to compare 2 things, and '-est' to compare 3 or more!",
    questions: [
      { id: "adj-1", format: "blank", prompt: "The giraffe has a very ______ (long / short / tiny) neck.", options: ["long", "short", "tiny"], answer: 0, reason: "Giraffes are famous for having a 'long' neck!" },
      { id: "adj-2", format: "blank", prompt: "Rohan is ______ (taller / tall / tallest) than his little sister.", options: ["tall", "taller", "tallest"], answer: 1, reason: "We are comparing TWO people (Rohan and his sister), so we add '-er' → 'taller'!" },
      { id: "adj-3", format: "blank", prompt: "Mount Everest is the ______ (high / higher / highest) mountain in the world.", options: ["high", "higher", "highest"], answer: 2, reason: "Comparing ALL mountains in the world (more than 2) uses '-est' → 'highest'!" },
      { id: "adj-4", format: "clue", prompt: "Find the describing word (adjective) in: 'The clever fox fooled the crow.'", options: ["fox", "clever", "fooled"], answer: 1, reason: "'Clever' tells us what kind of fox it is, so 'clever' is the adjective!" },
      { id: "adj-5", format: "clue", prompt: "Find the describing word (adjective) in: 'Meera wore a bright yellow dress.'", options: ["wore", "dress", "yellow"], answer: 2, reason: "'Yellow' describes the colour of the dress!" },
      { id: "adj-6", format: "blank", prompt: "Lemons taste ______ (sour / sweet / salty), while honey tastes sweet.", options: ["sour", "sweet", "salty"], answer: 0, reason: "'Sour' is the describing word for the taste of a lemon!" },
      { id: "adj-7", format: "blank", prompt: "A turtle is slow, but a cheetah is very ______ (fast / heavy / lazy).", options: ["fast", "heavy", "lazy"], answer: 0, reason: "Cheetahs run at top speed, so 'fast' describes them best." },
      { id: "adj-8", format: "blank", prompt: "Please carry the ______ (fragile / loud / spicy) glass bowl carefully.", options: ["fragile", "loud", "spicy"], answer: 0, reason: "'Fragile' means easily broken—just like glass!" },
      { id: "adj-9", format: "blank", prompt: "This pillow is much ______ (softer / soft / softest) than the wooden bench.", options: ["soft", "softer", "softest"], answer: 1, reason: "Comparing two things (pillow vs bench) uses '-er' → 'softer'." },
      { id: "adj-10", format: "blank", prompt: "December is usually the ______ (cold / colder / coldest) month in Delhi.", options: ["cold", "colder", "coldest"], answer: 2, reason: "Comparing all 12 months uses '-est' → 'coldest'!" },
      { id: "adj-11", format: "clue", prompt: "What is the opposite adjective of 'brave'?", options: ["kind", "timid", "strong"], answer: 1, reason: "'Timid' (or shy/afraid) is the opposite of 'brave'." },
      { id: "adj-12", format: "clue", prompt: "What is the opposite adjective of 'noisy'?", options: ["quiet", "loud", "busy"], answer: 0, reason: "'Quiet' is the opposite of 'noisy'." },
      { id: "adj-13", format: "blank", prompt: "There are ______ (seven / round / furry) colours in a rainbow.", options: ["seven", "round", "furry"], answer: 0, reason: "Number words like 'seven' that tell 'how many' are adjectives too!" },
      { id: "adj-14", format: "blank", prompt: "The ______ (hungry / empty / square) puppy ate all its biscuits quickly.", options: ["hungry", "empty", "square"], answer: 0, reason: "'Hungry' describes how the puppy felt!" },
      { id: "adj-15", format: "blank", prompt: "My school bag is ______ (heavier / heavy / heaviest) than yours today.", options: ["heavy", "heavier", "heaviest"], answer: 1, reason: "Comparing two bags uses '-er' ('y' changes to 'i'): 'heavier'!" },
      { id: "adj-16", format: "blank", prompt: "She has a ______ (melodious / sharp / wooden) voice when she sings.", options: ["melodious", "sharp", "wooden"], answer: 0, reason: "'Melodious' means sweet and musical to listen to!" },
      { id: "adj-17", format: "clue", prompt: "Find the adjective in: 'Five little ducks swam in the pond.'", options: ["ducks", "swam", "little"], answer: 2, reason: "'Little' describes the size of the ducks ('five' is also an adjective!)." },
      { id: "adj-18", format: "blank", prompt: "An elephant is ______ (bigger / big / biggest) than a deer.", options: ["big", "bigger", "biggest"], answer: 1, reason: "Comparing two animals (elephant and deer) → 'bigger'!" },
      { id: "adj-19", format: "blank", prompt: "The blue whale is the ______ (large / larger / largest) animal on Earth.", options: ["large", "larger", "largest"], answer: 2, reason: "Comparing all animals on Earth uses '-est' → 'largest'." },
      { id: "adj-20", format: "blank", prompt: "Wear a ______ (thick / thin / wet) sweater because it is snowing outside.", options: ["thick", "thin", "wet"], answer: 0, reason: "A 'thick' sweater keeps us warm in the snow!" },
      { id: "adj-21", format: "sentence", prompt: "Pick the sentence with the correct adjective form:", options: ["This mango is sweeter than that one.", "This mango is sweetest than that one.", "This mango is sweet than that one."], answer: 0, reason: "When you see 'than' comparing two things, use '-er' → 'sweeter'!" },
      { id: "adj-22", format: "sentence", prompt: "Pick the sentence with the correct adjective form:", options: ["She is the faster runner in the whole school.", "She is the fastest runner in the whole school.", "She is the fast runner in the whole school."], answer: 1, reason: "Comparing everyone in the whole school uses '-est' → 'fastest'!" },
      { id: "adj-23", format: "blank", prompt: "The clown's shoes were ______ (enormous / tiny / sleepy) and bright red!", options: ["enormous", "sleepy", "quiet"], answer: 0, reason: "'Enormous' means huge—clown shoes are famous for being huge!" },
      { id: "adj-24", format: "blank", prompt: "Please use a ______ (clean / muddy / torn) towel to dry your face.", options: ["clean", "muddy", "torn"], answer: 0, reason: "'Clean' describes a fresh, neat towel!" },
      { id: "adj-25", format: "clue", prompt: "Which word is NOT an adjective?", options: ["shiny", "purple", "jump"], answer: 2, reason: "'Jump' is an action word (verb), while 'shiny' and 'purple' describe things!" }
    ]
  },

  conjunctions: {
    id: "conjunctions",
    title: "Conjunctions",
    icon: "🔗",
    color: "#f97316",
    level: "Grade 3–4",
    aliases: ["conjunction", "conjunctions", "joining words", "and but or because"],
    description: "Joining words like and, but, or, because, so that connect ideas!",
    quickRule: "'and' joins similar ideas, 'but' shows a contrast/opposite, 'or' gives a choice, 'because' gives a reason, 'so' shows a result.",
    questions: [
      { id: "con-1", format: "blank", prompt: "I like apples ______ (and / but / or) bananas.", options: ["and", "but", "or"], answer: 0, reason: "We use 'and' to join two things we both like!" },
      { id: "con-2", format: "blank", prompt: "Rohan ran fast, ______ (but / and / because) he missed the bus.", options: ["but", "and", "because"], answer: 0, reason: "Running fast usually helps you catch the bus, so missing it is a surprise! We use 'but' for surprises/opposites." },
      { id: "con-3", format: "blank", prompt: "Would you like milk ______ (or / but / because) juice with breakfast?", options: ["or", "but", "because"], answer: 0, reason: "We use 'or' when offering a choice between two things!" },
      { id: "con-4", format: "blank", prompt: "Meera stayed indoors ______ (because / or / but) it was raining heavily.", options: ["because", "or", "but"], answer: 0, reason: "'Because' tells us the REASON why she stayed indoors!" },
      { id: "con-5", format: "blank", prompt: "It was very hot, ______ (so / because / or) we turned on the fan.", options: ["so", "because", "or"], answer: 0, reason: "'So' shows the RESULT of it being hot!" },
      { id: "con-6", format: "blank", prompt: "The tortoise was slow, ______ (but / and / or) it won the race.", options: ["but", "and", "or"], answer: 0, reason: "Slow vs winning is an opposite surprise, so we use 'but'!" },
      { id: "con-7", format: "blank", prompt: "Pack your pencil box ______ (and / but / because) your lunchbox in your bag.", options: ["and", "but", "because"], answer: 0, reason: "You need BOTH items, so we join them with 'and'." },
      { id: "con-8", format: "blank", prompt: "Is that animal a frog ______ (or / and / because) a toad?", options: ["or", "and", "because"], answer: 0, reason: "When asking which one of two choices it is, we use 'or'." },
      { id: "con-9", format: "blank", prompt: "I wore a sweater ______ (because / so / or) the wind was chilly.", options: ["because", "so", "or"], answer: 0, reason: "The chilly wind is the REASON I wore a sweater → 'because'!" },
      { id: "con-10", format: "blank", prompt: "The puppy was sleepy, ______ (so / because / but) it curled up on the rug.", options: ["so", "because", "but"], answer: 0, reason: "Curling up on the rug is the RESULT of feeling sleepy → 'so'!" },
      { id: "con-11", format: "clue", prompt: "Choose the joining word: We can play chess ______ (or / because / so) carrom today.", options: ["or", "because", "so"], answer: 0, reason: "Chess or carrom is a choice between two games → 'or'!" },
      { id: "con-12", format: "blank", prompt: "The mango looked ripe, ______ (but / and / so) it tasted sour.", options: ["but", "and", "so"], answer: 0, reason: "Looking ripe yet tasting sour is a contrast, so we use 'but'." },
      { id: "con-13", format: "blank", prompt: "Aarav opened his book ______ (and / or / but) started reading.", options: ["and", "or", "but"], answer: 0, reason: "Two actions happening one after another use 'and'!" },
      { id: "con-14", format: "blank", prompt: "She was smiling ______ (because / but / or) she won first prize!", options: ["because", "but", "or"], answer: 0, reason: "Winning first prize is the reason she was smiling → 'because'." },
      { id: "con-15", format: "blank", prompt: "Hurry up, ______ (or / and / because) we will be late for the movie!", options: ["or", "and", "because"], answer: 0, reason: "'Or' warns us about what will happen if we don't hurry!" },
      { id: "con-16", format: "blank", prompt: "I wanted to buy the robot, ______ (but / and / so) I did not have enough coins.", options: ["but", "and", "so"], answer: 0, reason: "Wanting to buy vs not having coins is an obstacle/contrast → 'but'." },
      { id: "con-17", format: "blank", prompt: "Mother washed the grapes ______ (and / but / or) put them in a bowl.", options: ["and", "but", "or"], answer: 0, reason: "Both actions go together smoothly → 'and'." },
      { id: "con-18", format: "blank", prompt: "The baby cried ______ (because / so / or) she was hungry.", options: ["because", "so", "or"], answer: 0, reason: "Being hungry is the reason the baby cried → 'because'." },
      { id: "con-19", format: "blank", prompt: "The road was muddy, ______ (so / because / or) we walked carefully.", options: ["so", "because", "or"], answer: 0, reason: "Walking carefully is the result of the muddy road → 'so'." },
      { id: "con-20", format: "blank", prompt: "He is small ______ (but / or / because) very strong!", options: ["but", "or", "because"], answer: 0, reason: "Small yet strong is a surprise contrast → 'but'." },
      { id: "con-21", format: "sentence", prompt: "Pick the sentence that uses a conjunction correctly:", options: ["I like ice cream because it is sweet.", "I like ice cream or it is sweet.", "I like ice cream but it is sweet."], answer: 0, reason: "Sweetness is the reason you like ice cream, so 'because' makes sense!" },
      { id: "con-22", format: "sentence", prompt: "Pick the sentence that uses a conjunction correctly:", options: ["Do you want the red pen or the blue pen?", "Do you want the red pen because the blue pen?", "Do you want the red pen but the blue pen?"], answer: 0, reason: "Asking someone to choose between two pens uses 'or'!" },
      { id: "con-23", format: "sentence", prompt: "Pick the sentence that uses a conjunction correctly:", options: ["It was dark, so we switched on the lamp.", "It was dark, because we switched on the lamp.", "It was dark, or we switched on the lamp."], answer: 0, reason: "Switching on the lamp is the result of it being dark → 'so'!" },
      { id: "con-24", format: "blank", prompt: "Cats ______ (and / but / or) dogs are popular pets.", options: ["and", "but", "or"], answer: 0, reason: "Both cats and dogs are popular pets → 'and'." },
      { id: "con-25", format: "clue", prompt: "Which word is a conjunction?", options: ["because", "happy", "under"], answer: 0, reason: "'Because' is a joining word (conjunction). 'Happy' is an adjective and 'under' is a preposition!" }
    ]
  },

  nouns_plural: {
    id: "nouns_plural",
    title: "Singular & Plural Nouns",
    icon: "🍎",
    color: "#ef4444",
    level: "Grade 3–4",
    aliases: ["plural", "singular", "singular and plural", "nouns", "singular plural"],
    description: "One vs. many! Learn -s, -es, -ies, -ves, and tricky irregular plurals.",
    quickRule: "Most nouns add -s. Words ending in s, sh, ch, x add -es. Words ending in consonant + y change y → ies. Some words change completely (child → children)!",
    questions: [
      { id: "pl-1", format: "clue", prompt: "What is the plural of 'box'?", options: ["boxs", "boxes", "boxies"], answer: 1, reason: "Words ending in 'x' add '-es' → 'boxes'!" },
      { id: "pl-2", format: "clue", prompt: "What is the plural of 'child'?", options: ["childs", "childrens", "children"], answer: 2, reason: "'Child' is a special irregular word—its plural is 'children' (no -s at the end!)." },
      { id: "pl-3", format: "clue", prompt: "What is the plural of 'cherry'?", options: ["cherrys", "cherries", "cherryes"], answer: 1, reason: "'Cherry' ends in consonant + y, so we drop 'y' and add '-ies' → 'cherries'!" },
      { id: "pl-4", format: "clue", prompt: "What is the plural of 'leaf'?", options: ["leafs", "leaves", "leafes"], answer: 1, reason: "Many words ending in 'f' change 'f' to '-ves' → 'leaves'!" },
      { id: "pl-5", format: "clue", prompt: "What is the plural of 'tooth'?", options: ["tooths", "teeth", "teethes"], answer: 1, reason: "'Tooth' changes its vowels in the plural: 'teeth'!" },
      { id: "pl-6", format: "blank", prompt: "There are three ______ (mouse / mice / mouses) hiding in the barn.", options: ["mouse", "mice", "mouses"], answer: 1, reason: "One mouse, two or more 'mice'!" },
      { id: "pl-7", format: "blank", prompt: "All the ______ (bus / buss / buses) are parked near the gate.", options: ["bus", "buss", "buses"], answer: 2, reason: "'Bus' ends in 's', so we add '-es' → 'buses'." },
      { id: "pl-8", format: "blank", prompt: "Wash your ______ (foot / foots / feet) before climbing onto the bed.", options: ["foot", "foots", "feet"], answer: 2, reason: "One foot, two 'feet'!" },
      { id: "pl-9", format: "clue", prompt: "What is the plural of 'butterfly'?", options: ["butterflys", "butterflies", "butterflyes"], answer: 1, reason: "Drop 'y' and add '-ies' → 'butterflies'!" },
      { id: "pl-10", format: "clue", prompt: "What is the plural of 'knife'?", options: ["knifes", "knives", "knifves"], answer: 1, reason: "Change 'fe' to '-ves' → 'knives'!" },
      { id: "pl-11", format: "blank", prompt: "We saw a flock of white ______ (goose / gooses / geese) at the lake.", options: ["goose", "gooses", "geese"], answer: 2, reason: "One goose, many 'geese'!" },
      { id: "pl-12", format: "blank", prompt: "The farmer has ten woolly ______ (sheep / sheeps / sheepes) on his hill.", options: ["sheep", "sheeps", "sheepes"], answer: 0, reason: "'Sheep' is special—it stays 'sheep' for both one and many!" },
      { id: "pl-13", format: "clue", prompt: "What is the plural of 'brush'?", options: ["brushs", "brushes", "brushies"], answer: 1, reason: "Words ending in 'sh' add '-es' → 'brushes'!" },
      { id: "pl-14", format: "clue", prompt: "What is the plural of 'toy'?", options: ["toys", "toies", "toyes"], answer: 0, reason: "'Toy' has a vowel ('o') before 'y', so we just add '-s' → 'toys'!" },
      { id: "pl-15", format: "blank", prompt: "My aunt bought two ______ (watch / watchs / watches) from the shop.", options: ["watch", "watchs", "watches"], answer: 2, reason: "'Watch' ends in 'ch', so we add '-es' → 'watches'." },
      { id: "pl-16", format: "blank", prompt: "Two ______ (woman / womans / women) are talking near the park bench.", options: ["woman", "womans", "women"], answer: 2, reason: "One woman, two 'women'!" },
      { id: "pl-17", format: "blank", prompt: "Three ______ (man / mans / men) helped push the stuck car.", options: ["man", "mans", "men"], answer: 2, reason: "One man, three 'men'!" },
      { id: "pl-18", format: "clue", prompt: "What is the plural of 'wolf'?", options: ["wolfs", "wolves", "wolfes"], answer: 1, reason: "Change 'f' to '-ves' → 'wolves'!" },
      { id: "pl-19", format: "blank", prompt: "We spotted four spotted ______ (deer / deers / deeres) in the forest.", options: ["deer", "deers", "deeres"], answer: 0, reason: "'Deer' stays the same whether there is one or many!" },
      { id: "pl-20", format: "clue", prompt: "What is the plural of 'tomato'?", options: ["tomatos", "tomatoes", "tomatoies"], answer: 1, reason: "'Tomato' ends in 'o' and takes '-es' → 'tomatoes'!" },
      { id: "pl-21", format: "blank", prompt: "The fairy granted me three ______ (wish / wishs / wishes).", options: ["wish", "wishs", "wishes"], answer: 2, reason: "'Wish' ends in 'sh', so we add '-es' → 'wishes'." },
      { id: "pl-22", format: "clue", prompt: "What is the plural of 'monkey'?", options: ["monkeys", "monkies", "monkeyes"], answer: 0, reason: "'Monkey' has a vowel ('e') before 'y', so just add '-s' → 'monkeys'!" },
      { id: "pl-23", format: "sentence", prompt: "Pick the sentence with the correct plural noun:", options: ["All the childs are playing.", "All the children are playing.", "All the childrens are playing."], answer: 1, reason: "The plural of 'child' is always 'children'!" },
      { id: "pl-24", format: "sentence", prompt: "Pick the sentence with the correct plural noun:", options: ["Autumn leaves are falling down.", "Autumn leafs are falling down.", "Autumn leafes are falling down."], answer: 0, reason: "The plural of 'leaf' is 'leaves'!" },
      { id: "pl-25", format: "sentence", prompt: "Pick the sentence with the correct plural noun:", options: ["Brush your tooths twice a day.", "Brush your teeth twice a day.", "Brush your teethes twice a day."], answer: 1, reason: "The plural of 'tooth' is 'teeth'!" }
    ]
  },

  verbs: {
    id: "verbs",
    title: "Verbs (Action & Helping)",
    icon: "⚡",
    color: "#3b82f6",
    level: "Grade 3–4",
    aliases: ["verb", "verbs", "action words", "action word", "helping verbs", "is am are", "was were", "has have"],
    description: "Doing/action words (run, jump, read) and helping words (is, am, are, was, were, has, have)!",
    quickRule: "Action verbs tell what someone does (jump, write, smile). Helping verbs (is, am, are, was, were, has, have) team up with them or show how someone is!",
    questions: [
      { id: "vb-1", format: "clue", prompt: "Find the action word (verb) in: 'The little rabbit hopped across the grass.'", options: ["rabbit", "hopped", "grass"], answer: 1, reason: "'Hopped' tells us what the rabbit did—it is the action word!" },
      { id: "vb-2", format: "clue", prompt: "Find the action word (verb) in: 'Meera paints colourful flowers.'", options: ["Meera", "paints", "colourful"], answer: 1, reason: "'Paints' is what Meera does, so 'paints' is the verb!" },
      { id: "vb-3", format: "blank", prompt: "I ______ (am / is / are) excited about the school picnic!", options: ["am", "is", "are"], answer: 0, reason: "'I' always pairs with 'am'!" },
      { id: "vb-4", format: "blank", prompt: "Those mangoes ______ (is / am / are) very sweet and juicy.", options: ["is", "am", "are"], answer: 2, reason: "'Those mangoes' means more than one (plural), so we use 'are'!" },
      { id: "vb-5", format: "blank", prompt: "The sleepy kitten ______ (is / are / am) curled up on the sofa.", options: ["is", "are", "am"], answer: 0, reason: "'The sleepy kitten' is one animal (singular), so we use 'is'!" },
      { id: "vb-6", format: "blank", prompt: "Yesterday, we ______ (was / were / are) at the science museum.", options: ["was", "were", "are"], answer: 1, reason: "'Yesterday' is in the past, and 'we' takes 'were'!" },
      { id: "vb-7", format: "blank", prompt: "Aarav ______ (was / were / is) absent from school last Monday.", options: ["was", "were", "is"], answer: 0, reason: "'Last Monday' is in the past, and Aarav is one boy, so we use 'was'!" },
      { id: "vb-8", format: "blank", prompt: "My sister ______ (has / have / are) a collection of shiny stickers.", options: ["has", "have", "are"], answer: 0, reason: "'My sister' is one person (singular), so we use 'has'!" },
      { id: "vb-9", format: "blank", prompt: "All the birds ______ (has / have / is) wings to fly.", options: ["has", "have", "is"], answer: 1, reason: "'All the birds' is plural (more than one), so we use 'have'!" },
      { id: "vb-10", format: "clue", prompt: "Which word is a verb (action word)?", options: ["blue", "whisper", "pillow"], answer: 1, reason: "'Whisper' is something you can do! 'Blue' is a colour and 'pillow' is a thing." },
      { id: "vb-11", format: "clue", prompt: "Which word is NOT a verb?", options: ["dance", "sparkle", "bicycle"], answer: 2, reason: "'Bicycle' is a naming word (noun), while 'dance' and 'sparkle' are actions!" },
      { id: "vb-12", format: "blank", prompt: "The chef ______ (chops / sleeps / flies) fresh carrots for the soup.", options: ["chops", "sleeps", "flies"], answer: 0, reason: "A chef 'chops' carrots to make soup!" },
      { id: "vb-13", format: "blank", prompt: "The stars ______ (twinkle / bark / swim) brightly at night.", options: ["twinkle", "bark", "swim"], answer: 0, reason: "Stars 'twinkle' in the sky!" },
      { id: "vb-14", format: "blank", prompt: "You ______ (is / am / are) my best friend!", options: ["is", "am", "are"], answer: 2, reason: "'You' always takes 'are' (never 'is' or 'am')!" },
      { id: "vb-15", format: "blank", prompt: "Rohan and Kabir ______ (was / were / is) playing chess last evening.", options: ["was", "were", "is"], answer: 1, reason: "Rohan and Kabir are two people in the past, so we use 'were'!" },
      { id: "vb-16", format: "clue", prompt: "Find the helping verb in: 'She is reading a fairy tale.'", options: ["She", "is", "reading"], answer: 1, reason: "'Is' helps the main action word 'reading'!" },
      { id: "vb-17", format: "clue", prompt: "Find the main action verb in: 'The boys were kicking the football.'", options: ["boys", "were", "kicking"], answer: 2, reason: "'Kicking' is the main action the boys were doing! ('Were' is the helping verb.)" },
      { id: "vb-18", format: "blank", prompt: "We ______ (do / does / is) our homework every evening.", options: ["do", "does", "is"], answer: 0, reason: "'We' takes 'do' (only one person like he/she/it takes 'does')!" },
      { id: "vb-19", format: "blank", prompt: "Sonia ______ (do / does / are) yoga with her mother every morning.", options: ["do", "does", "are"], answer: 1, reason: "Sonia is one girl, so we use 'does'!" },
      { id: "vb-20", format: "blank", prompt: "The frog ______ (leaps / writes / bakes) onto the lily pad.", options: ["leaps", "writes", "bakes"], answer: 0, reason: "Frogs jump or 'leap' onto lily pads!" },
      { id: "vb-21", format: "blank", prompt: "I ______ (has / have / is) two pet goldfish in a bowl.", options: ["has", "have", "is"], answer: 1, reason: "'I' always uses 'have' (never 'has')!" },
      { id: "vb-22", format: "blank", prompt: "The baby ______ (giggles / drives / cooks) when we play peek-a-boo.", options: ["giggles", "drives", "cooks"], answer: 0, reason: "Babies laugh or 'giggle' during peek-a-boo!" },
      { id: "vb-23", format: "clue", prompt: "Find the verb in: 'Grandpa watered the rose plants.'", options: ["Grandpa", "watered", "rose"], answer: 1, reason: "'Watered' is the action Grandpa did!" },
      { id: "vb-24", format: "blank", prompt: "There ______ (is / are / am) five colourful kites in the sky.", options: ["is", "are", "am"], answer: 1, reason: "'Five colourful kites' is plural, so we say 'There are'!" },
      { id: "vb-25", format: "blank", prompt: "There ______ (is / are / were) a red apple on the teacher's desk.", options: ["is", "are", "were"], answer: 0, reason: "'A red apple' is one thing, so we say 'There is'!" },
      { id: "vb-26", format: "sentence", prompt: "Pick the sentence with the correct verb:", options: ["The dogs is barking loudly.", "The dogs are barking loudly.", "The dogs am barking loudly."], answer: 1, reason: "'Dogs' means more than one, so we use 'are barking'!" },
      { id: "vb-27", format: "sentence", prompt: "Pick the sentence with the correct verb:", options: ["I were happy yesterday.", "I are happy yesterday.", "I was happy yesterday."], answer: 2, reason: "In the past tense, 'I' pairs with 'was'!" },
      { id: "vb-28", format: "sentence", prompt: "Pick the sentence with the correct verb:", options: ["She have a new raincoat.", "She has a new raincoat.", "She are a new raincoat."], answer: 1, reason: "'She' is one person, so we use 'has'!" },
      { id: "vb-29", format: "clue", prompt: "Which sentence has TWO verbs (a helping verb + an action verb)?", options: ["The cat sleeps.", "The cat is sleeping.", "The white cat."], answer: 1, reason: "'Is' (helping verb) + 'sleeping' (action verb) = two verbs working together!" },
      { id: "vb-30", format: "blank", prompt: "The wind ______ (blows / reads / wears) the dry leaves across the yard.", options: ["blows", "reads", "wears"], answer: 0, reason: "The wind 'blows' leaves!" }
    ]
  },

  adverbs: {
    id: "adverbs",
    title: "Adverbs",
    icon: "🐢",
    color: "#84cc16",
    level: "Grade 3–4",
    aliases: ["adverb", "adverbs", "ly words", "how when where words"],
    description: "Words that tell HOW, WHEN, or WHERE an action happens (often ending in -ly)!",
    quickRule: "Adverbs describe verbs! Many end in '-ly' to tell HOW (walked slowly, sang sweetly). Others tell WHEN (now, yesterday) or WHERE (here, outside).",
    questions: [
      { id: "adv-1", format: "blank", prompt: "The tortoise walked ______ (slowly / loud / happy) towards the finish line.", options: ["slowly", "loud", "happy"], answer: 0, reason: "'Slowly' ends in -ly and tells HOW the tortoise walked!" },
      { id: "adv-2", format: "blank", prompt: "Please speak ______ (softly / soft / softer) inside the library.", options: ["softly", "soft", "softer"], answer: 0, reason: "Adverbs tell HOW to do an action: speak 'softly'!" },
      { id: "adv-3", format: "clue", prompt: "Find the adverb in: 'The lion roared fiercely.'", options: ["lion", "roared", "fiercely"], answer: 2, reason: "'Fiercely' tells HOW the lion roared!" },
      { id: "adv-4", format: "clue", prompt: "Find the adverb in: 'Meera wrote her homework neatly.'", options: ["Meera", "homework", "neatly"], answer: 2, reason: "'Neatly' tells HOW Meera wrote!" },
      { id: "adv-5", format: "blank", prompt: "The sun shone ______ (brightly / bright / brightness) in the clear sky.", options: ["brightly", "bright", "brightness"], answer: 0, reason: "'Brightly' describes HOW the sun shone!" },
      { id: "adv-6", format: "blank", prompt: "We will go to the zoo ______ (tomorrow / neatly / loudly).", options: ["tomorrow", "neatly", "loudly"], answer: 0, reason: "'Tomorrow' is an adverb of time—it tells WHEN we will go!" },
      { id: "adv-7", format: "blank", prompt: "The children are playing ______ (outside / sweetly / quickly) in the garden.", options: ["outside", "sweetly", "quickly"], answer: 0, reason: "'Outside' is an adverb of place—it tells WHERE they are playing!" },
      { id: "adv-8", format: "clue", prompt: "Turn the adjective 'happy' into an adverb:", options: ["happyly", "happily", "happier"], answer: 1, reason: "When a word ends in 'y', change 'y' to 'i' and add '-ly' → 'happily'!" },
      { id: "adv-9", format: "clue", prompt: "Turn the adjective 'easy' into an adverb:", options: ["easyly", "easily", "easier"], answer: 1, reason: "Change 'y' to 'i' and add '-ly' → 'easily'!" },
      { id: "adv-10", format: "blank", prompt: "The hungry puppy ate its dinner ______ (greedily / greedy / greed).", options: ["greedily", "greedy", "greed"], answer: 0, reason: "'Greedily' tells HOW the puppy ate!" },
      { id: "adv-11", format: "blank", prompt: "Look! Grandpa is waiting ______ (here / politely / bravely) by the gate.", options: ["here", "politely", "bravely"], answer: 0, reason: "'Here' tells WHERE Grandpa is waiting!" },
      { id: "adv-12", format: "blank", prompt: "The nightingale sang ______ (sweetly / sweet / sweeter) on the branch.", options: ["sweetly", "sweet", "sweeter"], answer: 0, reason: "'Sweetly' tells HOW the bird sang!" },
      { id: "adv-13", format: "clue", prompt: "Find the adverb of time (WHEN) in: 'I brushed my teeth yesterday.'", options: ["brushed", "teeth", "yesterday"], answer: 2, reason: "'Yesterday' tells WHEN you brushed your teeth!" },
      { id: "adv-14", format: "blank", prompt: "The brave firefighter climbed the ladder ______ (quickly / quick / quickness).", options: ["quickly", "quick", "quickness"], answer: 0, reason: "'Quickly' tells HOW the firefighter climbed!" },
      { id: "adv-15", format: "blank", prompt: "Rohan always speaks ______ (politely / polite / politeness) to his elders.", options: ["politely", "polite", "politeness"], answer: 0, reason: "'Politely' tells HOW Rohan speaks!" },
      { id: "adv-16", format: "clue", prompt: "Which word is an adverb?", options: ["carefully", "careful", "care"], answer: 0, reason: "'Carefully' tells HOW you do something, so it is an adverb!" },
      { id: "adv-17", format: "blank", prompt: "The thief tiptoed ______ (silently / silent / silence) across the room.", options: ["silently", "silent", "silence"], answer: 0, reason: "'Silently' tells HOW the thief tiptoed!" },
      { id: "adv-18", format: "blank", prompt: "She ______ (always / brightly / softly) washes her hands before eating.", options: ["always", "brightly", "softly"], answer: 0, reason: "'Always' is an adverb that tells how often she washes her hands!" },
      { id: "adv-19", format: "blank", prompt: "The soldiers fought ______ (bravely / brave / bravery) to protect the fort.", options: ["bravely", "brave", "bravery"], answer: 0, reason: "'Bravely' tells HOW the soldiers fought!" },
      { id: "adv-20", format: "clue", prompt: "Turn the adjective 'gentle' into an adverb:", options: ["gentlely", "gently", "gentlier"], answer: 1, reason: "For 'gentle', drop the 'e' and add 'y' → 'gently'!" },
      { id: "adv-21", format: "blank", prompt: "The rain poured ______ (heavily / heavy / heavier) all afternoon.", options: ["heavily", "heavy", "heavier"], answer: 0, reason: "'Heavily' tells HOW the rain poured!" },
      { id: "adv-22", format: "blank", prompt: "Come ______ (now / loudly / neatly), dinner is ready!", options: ["now", "loudly", "neatly"], answer: 0, reason: "'Now' tells WHEN to come!" },
      { id: "adv-23", format: "sentence", prompt: "Pick the sentence with the correct adverb:", options: ["He ran fastly to catch the bus.", "He ran fast to catch the bus.", "He ran fasterly to catch the bus."], answer: 1, reason: "'Fast' is a special adverb—we never say 'fastly', just 'fast'!" },
      { id: "adv-24", format: "sentence", prompt: "Pick the sentence with the correct adverb:", options: ["She plays the flute well.", "She plays the flute goodly.", "She plays the flute good."], answer: 0, reason: "The adverb for 'good' is 'well' (never 'goodly')!" },
      { id: "adv-25", format: "sentence", prompt: "Pick the sentence with the correct adverb:", options: ["The baby smiled happy.", "The baby smiled happily.", "The baby smiled happyly."], answer: 1, reason: "'Happily' tells HOW the baby smiled!" },
      { id: "adv-26", format: "blank", prompt: "Please hold the glass bowl ______ (carefully / careful / careless).", options: ["carefully", "careful", "careless"], answer: 0, reason: "'Carefully' tells HOW to hold the bowl!" },
      { id: "adv-27", format: "clue", prompt: "Find the adverb in: 'Look everywhere for your missing shoe!'", options: ["Look", "everywhere", "shoe"], answer: 1, reason: "'Everywhere' tells WHERE to look!" },
      { id: "adv-28", format: "blank", prompt: "The cat jumped ______ (gracefully / graceful / grace) onto the wall.", options: ["gracefully", "graceful", "grace"], answer: 0, reason: "'Gracefully' tells HOW the cat jumped!" }
    ]
  }
};

// Find a built-in blueprint by user input (exact match first, then safe substring/word match)
window.findTopicBlueprint = function (query) {
  const clean = (query || "").trim().toLowerCase();
  if (!clean) return null;

  const blueprints = Object.values(window.TOPIC_BLUEPRINTS);

  // 1. Exact match on title, id, or any alias
  for (const bp of blueprints) {
    if (bp.title.toLowerCase() === clean || bp.id === clean) return bp;
    if (bp.aliases.some((a) => a === clean)) return bp;
  }

  // 2. Word-boundary or longer-phrase match (avoids "verb" matching "adverb")
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const wordRe = new RegExp("\\b" + escaped + "\\b");
  for (const bp of blueprints) {
    if (wordRe.test(bp.title.toLowerCase())) return bp;
    if (bp.aliases.some((a) => wordRe.test(a) || (clean.length >= 4 && clean.includes(a)))) {
      return bp;
    }
  }
  return null;
};

// Optional: Generate any arbitrary grammar topic using Gemini API in the browser
window.generateTopicWithGemini = async function (topicName, apiKey) {
  const prompt = `Create a Grade 3-4 English Grammar quiz (Macmillan India worksheet style, suitable for ages 7-10) on the topic: "${topicName}".
Return ONLY valid JSON (no markdown code fences) matching this exact schema:
{
  "title": "${topicName}",
  "icon": "📘",
  "color": "#6366f1",
  "level": "Grade 3–4",
  "description": "Short 1-sentence kid-friendly description",
  "quickRule": "1-2 sentence super simple grammar rule for kids",
  "questions": [
    {
      "id": "q-1",
      "format": "blank",
      "prompt": "Sentence with ______ (option1 / option2 / option3) ...",
      "options": ["option1", "option2", "option3"],
      "answer": 0,
      "reason": "Super simple 1-sentence reason a 8-year-old understands."
    }
  ]
}
Requirements:
- Generate exactly 28 unique questions.
- Mix formats: "blank" (fill in the blank), "clue" (choose right word/form), and "sentence" (pick the correct sentence).
- "answer" MUST be the 0-based index of the correct option in "options".
- Keep explanations joyful, short, and super easy for kids.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 }
      })
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API error (${res.status}): ${errText.slice(0, 180)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No response received from Gemini API.");

  const parsed = JSON.parse(text);
  if (!parsed.questions || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error("Generated JSON did not contain questions.");
  }

  parsed.id = "custom-" + topicName.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now();
  return parsed;
};
