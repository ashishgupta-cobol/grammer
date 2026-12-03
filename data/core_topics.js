// Core Grammar Topics based on Grade 3-4 Macmillan-style Worksheets
// Each topic has 30 original, multi-format questions with kid-friendly explanations.

window.CORE_GRAMMAR_TOPICS = [
  {
    id: "simple-present",
    title: "Simple Present Tense",
    icon: "☀️",
    color: "#0ea5e9",
    level: "Grade 3–4",
    description: "Habits, daily routines, and facts that are always true!",
    quickRule: "One person/thing (he, she, it, Sonia) → add -s / -es / -ies. More than one, or I / You → use the base word!",
    questions: [
      {
        id: "sp-1",
        format: "blank",
        prompt: "Ananya ______ (enjoy / enjoys) painting rainbows after school.",
        options: ["enjoy", "enjoys", "enjoyed"],
        answer: 1,
        reason: "Ananya is one girl (singular), so we add -s to the action word: 'enjoys'."
      },
      {
        id: "sp-2",
        format: "blank",
        prompt: "Kabir and Meera ______ (ride / rides) their bicycles in the park.",
        options: ["ride", "rides", "riding"],
        answer: 0,
        reason: "Kabir and Meera are two people (plural), so we use the plain action word 'ride' without -s."
      },
      {
        id: "sp-3",
        format: "blank",
        prompt: "The school bus ______ (arrive / arrives) at 7:30 every morning.",
        options: ["arrive", "arrives", "arriving"],
        answer: 1,
        reason: "'The school bus' is one thing, so we add -s: 'arrives'."
      },
      {
        id: "sp-4",
        format: "blank",
        prompt: "I ______ (brush / brushes) my teeth twice a day.",
        options: ["brush", "brushes", "brushed"],
        answer: 0,
        reason: "With 'I', we always use the plain action word without -s: 'I brush'."
      },
      {
        id: "sp-5",
        format: "blank",
        prompt: "Our puppy ______ (wag / wags) its tail when we come home.",
        options: ["wag", "wags", "wagging"],
        answer: 1,
        reason: "'Our puppy' is one animal, so we add -s to make 'wags'."
      },
      {
        id: "sp-6",
        format: "blank",
        prompt: "The stars ______ (shine / shines) brightly in the night sky.",
        options: ["shine", "shines", "shined"],
        answer: 0,
        reason: "'Stars' means more than one! For plural things, we use 'shine' without -s."
      },
      {
        id: "sp-7",
        format: "clue",
        prompt: "Choose the right verb: My grandmother ______ (tell) us funny bedtime stories.",
        options: ["tell", "tells", "telling"],
        answer: 1,
        reason: "'My grandmother' is one person, so we add -s: 'tells'."
      },
      {
        id: "sp-8",
        format: "clue",
        prompt: "Choose the right verb: We ______ (has / have) a big mango tree in our backyard.",
        options: ["has", "have", "having"],
        answer: 1,
        reason: "With 'We', 'You', 'I', or plural nouns, we always use 'have' (never 'has')."
      },
      {
        id: "sp-9",
        format: "clue",
        prompt: "Choose the right verb: February ______ (has / have) 28 days in a normal year.",
        options: ["has", "have", "had"],
        answer: 0,
        reason: "February is one month (singular), so we use 'has'."
      },
      {
        id: "sp-10",
        format: "blank",
        prompt: "The little bird ______ (fly / flies) back to its nest before sunset.",
        options: ["fly", "flies", "flys"],
        answer: 1,
        reason: "One bird needs -s! For 'fly', we drop 'y' and add '-ies' to make 'flies'."
      },
      {
        id: "sp-11",
        format: "blank",
        prompt: "You ______ (keep / keeps) your study table very neat.",
        options: ["keep", "keeps", "kept"],
        answer: 0,
        reason: "'You' is special—just like 'I', it takes the plain action word 'keep' without -s."
      },
      {
        id: "sp-12",
        format: "clue",
        prompt: "Choose the right verb: Rohan ______ (watch) his favourite cartoon on Saturday.",
        options: ["watch", "watchs", "watches"],
        answer: 2,
        reason: "Rohan is one boy, and 'watch' ends in 'ch', so we add '-es' to make 'watches'."
      },
      {
        id: "sp-13",
        format: "clue",
        prompt: "Choose the right verb: The little girl ______ (try) to tie her shoelaces herself.",
        options: ["try", "trys", "tries"],
        answer: 2,
        reason: "'The little girl' is one person. For 'try', we change 'y' to '-ies': 'tries'."
      },
      {
        id: "sp-14",
        format: "blank",
        prompt: "Our football team ______ (practise / practises) on the playground every Friday.",
        options: ["practise", "practises", "practised"],
        answer: 1,
        reason: "'Our football team' acts as one single group, so we add -s: 'practises'."
      },
      {
        id: "sp-15",
        format: "blank",
        prompt: "A herd of elephants ______ (walk / walks) slowly towards the river.",
        options: ["walk", "walks", "walking"],
        answer: 1,
        reason: "'A herd' is one group (singular), so the action word gets -s: 'walks'."
      },
      {
        id: "sp-16",
        format: "blank",
        prompt: "My brother and I ______ (share / shares) a box of crayons.",
        options: ["share", "shares", "shared"],
        answer: 0,
        reason: "'My brother and I' means two people (we), so we use 'share' without -s."
      },
      {
        id: "sp-17",
        format: "clue",
        prompt: "Choose the right verb: Water ______ (freeze) into ice when it gets very cold.",
        options: ["freeze", "freezes", "freezing"],
        answer: 1,
        reason: "'Water' is treated as one thing (singular) and this is a science fact, so we use 'freezes'."
      },
      {
        id: "sp-18",
        format: "clue",
        prompt: "Choose the right verb: The baker ______ (mix) flour and sugar to make cookies.",
        options: ["mix", "mixs", "mixes"],
        answer: 2,
        reason: "'The baker' is one person, and 'mix' ends in 'x', so we add '-es' to make 'mixes'."
      },
      {
        id: "sp-19",
        format: "blank",
        prompt: "Bees ______ (buzz / buzzes) around the bright yellow sunflowers.",
        options: ["buzz", "buzzes", "buzzed"],
        answer: 0,
        reason: "'Bees' is plural (more than one bee), so we use the plain word 'buzz'."
      },
      {
        id: "sp-20",
        format: "blank",
        prompt: "That mosquito ______ (buzz / buzzes) near my ear every night!",
        options: ["buzz", "buzzes", "buzzing"],
        answer: 1,
        reason: "'That mosquito' is just one insect, and 'buzz' ends in 'zz', so we add '-es': 'buzzes'."
      },
      {
        id: "sp-21",
        format: "clue",
        prompt: "Choose the right verb: Tara never ______ (forget) to water her tulip plant.",
        options: ["forget", "forgets", "forgetting"],
        answer: 1,
        reason: "Tara is one girl, so we add -s: 'forgets'."
      },
      {
        id: "sp-22",
        format: "blank",
        prompt: "The postman ______ (deliver / delivers) letters to our street.",
        options: ["deliver", "delivers", "delivered"],
        answer: 1,
        reason: "'The postman' is one person, so we add -s: 'delivers'."
      },
      {
        id: "sp-23",
        format: "blank",
        prompt: "Children ______ (love / loves) to splash in puddles during the rain.",
        options: ["love", "loves", "loved"],
        answer: 0,
        reason: "'Children' means more than one child! Plural subjects take 'love' without -s."
      },
      {
        id: "sp-24",
        format: "clue",
        prompt: "Choose the right verb: Uncle Vikram ______ (fix) broken toys for us.",
        options: ["fix", "fixs", "fixes"],
        answer: 2,
        reason: "Uncle Vikram is one person, and 'fix' ends in 'x', so we add '-es': 'fixes'."
      },
      {
        id: "sp-25",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Present Tense:",
        options: [
          "The moon shine in the sky.",
          "The moon shines in the sky.",
          "The moon shining in the sky."
        ],
        answer: 1,
        reason: "'The moon' is one thing, so it needs '-s' at the end of 'shine' → 'shines'."
      },
      {
        id: "sp-26",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Present Tense:",
        options: [
          "My parents wakes up early every day.",
          "My parents waking up early every day.",
          "My parents wake up early every day."
        ],
        answer: 2,
        reason: "'My parents' means two people (plural), so we use 'wake' without -s."
      },
      {
        id: "sp-27",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Present Tense:",
        options: [
          "She carrys a heavy school bag.",
          "She carries a heavy school bag.",
          "She carry a heavy school bag."
        ],
        answer: 1,
        reason: "'She' is one person. For 'carry', we change 'y' to '-ies' to make 'carries'!"
      },
      {
        id: "sp-28",
        format: "blank",
        prompt: "The library ______ (open / opens) at nine o'clock on weekdays.",
        options: ["open", "opens", "opened"],
        answer: 1,
        reason: "'The library' is one place, so we add -s: 'opens'."
      },
      {
        id: "sp-29",
        format: "clue",
        prompt: "Choose the right verb: My father ______ (wash) his car every Sunday.",
        options: ["wash", "washs", "washes"],
        answer: 2,
        reason: "'My father' is one person, and 'wash' ends in 'sh', so we add '-es': 'washes'."
      },
      {
        id: "sp-30",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Present Tense:",
        options: [
          "A flock of birds flies south in winter.",
          "A flock of birds fly south in winter.",
          "A flock of birds flying south in winter."
        ],
        answer: 0,
        reason: "'A flock' is one group (singular), so we use 'flies'!"
      }
    ]
  },

  {
    id: "simple-past",
    title: "Simple Past Tense",
    icon: "🕰️",
    color: "#8b5cf6",
    level: "Grade 3–4",
    description: "Actions that already happened and finished in the past!",
    quickRule: "Regular verbs add -ed / -d (jumped, baked). Irregular verbs change into a new word (go → went, eat → ate, buy → bought).",
    questions: [
      {
        id: "spast-1",
        format: "blank",
        prompt: "Diya ______ (buyed / bought / buys) a colourful kite from the fair yesterday.",
        options: ["buyed", "bought", "buys"],
        answer: 1,
        reason: "'Buy' is a special irregular verb. Its past word is 'bought' (not 'buyed')."
      },
      {
        id: "spast-2",
        format: "blank",
        prompt: "We ______ (watched / watch / watching) a funny puppet show last evening.",
        options: ["watch", "watched", "watching"],
        answer: 1,
        reason: "'Last evening' means it already happened! We add '-ed' to 'watch' → 'watched'."
      },
      {
        id: "spast-3",
        format: "clue",
        prompt: "What is the simple past tense of 'skip'?",
        options: ["skiped", "skipped", "skips"],
        answer: 1,
        reason: "'Skip' is a short word ending in consonant-vowel-consonant, so we double the 'p' and add -ed: 'skipped'."
      },
      {
        id: "spast-4",
        format: "blank",
        prompt: "The hungry kitten ______ (drank / drinked / drinks) all the warm milk.",
        options: ["drinked", "drank", "drinks"],
        answer: 1,
        reason: "'Drink' changes its vowel in the past: 'drank' (not 'drinked')."
      },
      {
        id: "spast-5",
        format: "blank",
        prompt: "Our class ______ (visited / had visit / visits) the science museum on Tuesday.",
        options: ["visited", "had visit", "visits"],
        answer: 0,
        reason: "To show simple past tense for 'visit', we simply add '-ed' → 'visited'."
      },
      {
        id: "spast-6",
        format: "clue",
        prompt: "What is the simple past tense of 'catch'?",
        options: ["catched", "caught", "catching"],
        answer: 1,
        reason: "'Catch' is an irregular verb. Its past form is 'caught' (never 'catched')."
      },
      {
        id: "spast-7",
        format: "blank",
        prompt: "Grandpa ______ (slept / sleeped / sleeps) peacefully in the armchair.",
        options: ["sleeped", "slept", "sleeps"],
        answer: 1,
        reason: "The past tense of 'sleep' is 'slept' (not 'sleeped')."
      },
      {
        id: "spast-8",
        format: "blank",
        prompt: "The carpenter ______ (builded / built / builds) a sturdy wooden shelf.",
        options: ["builded", "built", "builds"],
        answer: 1,
        reason: "'Build' changes its ending from 'd' to 't' in the past: 'built'."
      },
      {
        id: "spast-9",
        format: "clue",
        prompt: "What is the simple past tense of 'bake'?",
        options: ["bakeed", "baked", "boke"],
        answer: 1,
        reason: "'Bake' already ends in 'e', so we just add '-d' to make 'baked'."
      },
      {
        id: "spast-10",
        format: "blank",
        prompt: "Aarav ______ (leaved / left / leaves) his umbrella at school.",
        options: ["leaved", "left", "leaves"],
        answer: 1,
        reason: "The past word for 'leave' is 'left' (not 'leaved')."
      },
      {
        id: "spast-11",
        format: "blank",
        prompt: "The rain ______ (stoped / stopped / stops) just before our picnic started.",
        options: ["stoped", "stopped", "stops"],
        answer: 1,
        reason: "In 'stop', we double the 'p' before adding '-ed' → 'stopped'."
      },
      {
        id: "spast-12",
        format: "clue",
        prompt: "Choose the past tense verb: My aunt ______ (give) me a shiny compass.",
        options: ["gived", "gave", "given"],
        answer: 1,
        reason: "The simple past tense of 'give' is 'gave'."
      },
      {
        id: "spast-13",
        format: "blank",
        prompt: "They ______ (eated / ate / eat) fresh strawberries after lunch.",
        options: ["eated", "ate", "eat"],
        answer: 1,
        reason: "'Eat' is irregular! Its simple past form is 'ate' (not 'eated')."
      },
      {
        id: "spast-14",
        format: "blank",
        prompt: "Samira ______ (took / taked / taken) her dog to the vet yesterday.",
        options: ["took", "taked", "taken"],
        answer: 0,
        reason: "The simple past tense of 'take' is 'took'. ('Taken' needs 'has/have/had'.)"
      },
      {
        id: "spast-15",
        format: "clue",
        prompt: "Choose the past tense verb: We ______ (go) to Ooty during the winter break.",
        options: ["goed", "went", "gone"],
        answer: 1,
        reason: "'Go' completely changes in the past tense to 'went'!"
      },
      {
        id: "spast-16",
        format: "blank",
        prompt: "The magic frog ______ (jumped / jump / jumping) into the cool pond.",
        options: ["jump", "jumped", "jumping"],
        answer: 1,
        reason: "'Jump' is a regular verb, so we add '-ed' to make 'jumped'."
      },
      {
        id: "spast-17",
        format: "blank",
        prompt: "Last night, the wind ______ (blew / blowed / blows) very hard.",
        options: ["blowed", "blew", "blows"],
        answer: 1,
        reason: "The simple past tense of 'blow' is 'blew' (not 'blowed')."
      },
      {
        id: "spast-18",
        format: "clue",
        prompt: "What is the simple past tense of 'write'?",
        options: ["writed", "wrote", "written"],
        answer: 1,
        reason: "The simple past tense of 'write' is 'wrote'."
      },
      {
        id: "spast-19",
        format: "blank",
        prompt: "The children ______ (listened / listen / listens) carefully to the coach.",
        options: ["listen", "listened", "listens"],
        answer: 1,
        reason: "'Listen' is a regular verb—just add '-ed' to get 'listened'."
      },
      {
        id: "spast-20",
        format: "blank",
        prompt: "My little brother ______ (getted / got / gets) a gold star for neat handwriting.",
        options: ["getted", "got", "gets"],
        answer: 1,
        reason: "The past tense of 'get' is 'got' (not 'getted')."
      },
      {
        id: "spast-21",
        format: "clue",
        prompt: "Choose the past tense verb: Nisha ______ (cry) when she lost her balloon.",
        options: ["cryed", "cried", "crys"],
        answer: 1,
        reason: "For 'cry', we change 'y' to 'i' and add '-ed' → 'cried'."
      },
      {
        id: "spast-22",
        format: "blank",
        prompt: "The old castle ______ (had / has / have) tall stone towers long ago.",
        options: ["has", "have", "had"],
        answer: 2,
        reason: "'Long ago' tells us it is in the past! The past tense of 'has/have' is 'had'."
      },
      {
        id: "spast-23",
        format: "blank",
        prompt: "The choir ______ (sang / singed / sings) a cheerful song at the assembly.",
        options: ["singed", "sang", "sings"],
        answer: 1,
        reason: "The simple past tense of 'sing' is 'sang'."
      },
      {
        id: "spast-24",
        format: "clue",
        prompt: "Choose the past tense verb: I ______ (see) a bright peacock in the garden.",
        options: ["seed", "saw", "seen"],
        answer: 1,
        reason: "The simple past tense of 'see' is 'saw'."
      },
      {
        id: "spast-25",
        format: "sentence",
        prompt: "Rewrite in Simple Past Tense: 'I chase the butterfly in the yard.'",
        options: [
          "I chased the butterfly in the yard.",
          "I chaseed the butterfly in the yard.",
          "I will chase the butterfly in the yard."
        ],
        answer: 0,
        reason: "'Chase' ends in 'e', so we add '-d' to make 'chased'!"
      },
      {
        id: "spast-26",
        format: "sentence",
        prompt: "Rewrite in Simple Past Tense: 'She talks to her cousin on Sunday.'",
        options: [
          "She talk to her cousin on Sunday.",
          "She talked to her cousin on Sunday.",
          "She talking to her cousin on Sunday."
        ],
        answer: 1,
        reason: "In simple past tense, 'talk' becomes 'talked'."
      },
      {
        id: "spast-27",
        format: "sentence",
        prompt: "Rewrite in Simple Past Tense: 'They allow pets inside the tent.'",
        options: [
          "They allowed pets inside the tent.",
          "They allows pets inside the tent.",
          "They allowd pets inside the tent."
        ],
        answer: 0,
        reason: "'Allow' is a regular verb, so we add '-ed' → 'allowed'."
      },
      {
        id: "spast-28",
        format: "blank",
        prompt: "Zoya ______ (swam / swimmed / swims) across the pool in record time.",
        options: ["swimmed", "swam", "swims"],
        answer: 1,
        reason: "The past tense of 'swim' is 'swam' (not 'swimmed')."
      },
      {
        id: "spast-29",
        format: "blank",
        prompt: "The baby owl ______ (was / is / were) fast asleep in the hollow tree.",
        options: ["is", "was", "were"],
        answer: 1,
        reason: "'The baby owl' is one animal in the past, so we use 'was'."
      },
      {
        id: "spast-30",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Past Tense:",
        options: [
          "We maked paper boats yesterday.",
          "We made paper boats yesterday.",
          "We making paper boats yesterday."
        ],
        answer: 1,
        reason: "The past tense of 'make' is 'made' (not 'maked')."
      }
    ]
  },

  {
    id: "simple-future",
    title: "Simple Future Tense",
    icon: "🚀",
    color: "#10b981",
    level: "Grade 3–4",
    description: "Actions that have not happened yet—they will happen later!",
    quickRule: "Use 'will' (or 'shall' with I/We) + the plain base verb! Never use -ed or past words after 'will' (say 'will play', not 'will played').",
    questions: [
      {
        id: "sf-1",
        format: "blank",
        prompt: "Tanvi ______ (will plant / will planted / planted) marigold seeds tomorrow.",
        options: ["will plant", "will planted", "planted"],
        answer: 0,
        reason: "After 'will', we always use the plain base verb: 'will plant' (never 'will planted')."
      },
      {
        id: "sf-2",
        format: "blank",
        prompt: "Our neighbours ______ (will move / moved / are moving) to Pune next month.",
        options: ["moved", "will move", "move"],
        answer: 1,
        reason: "'Next month' is in the future! Simple future tense uses 'will + verb' → 'will move'."
      },
      {
        id: "sf-3",
        format: "blank",
        prompt: "The magician will ______ (show / showed / showing) us a new card trick.",
        options: ["show", "showed", "showing"],
        answer: 0,
        reason: "After 'will', always use the plain action word 'show'."
      },
      {
        id: "sf-4",
        format: "blank",
        prompt: "We ______ (shall / are / did) clean our classroom after the art period.",
        options: ["shall", "are", "did"],
        answer: 0,
        reason: "With 'I' or 'We', we can use 'shall' + plain verb ('shall clean') for simple future tense!"
      },
      {
        id: "sf-5",
        format: "blank",
        prompt: "Dev will ______ (drive / drove / driven) his bicycle carefully on the lane.",
        options: ["drove", "drive", "driven"],
        answer: 1,
        reason: "Never use a past word after 'will'! Use the base word 'drive'."
      },
      {
        id: "sf-6",
        format: "blank",
        prompt: "I will visit the planetarium ______ (yesterday / tomorrow / last week).",
        options: ["yesterday", "tomorrow", "last week"],
        answer: 1,
        reason: "'Will visit' is future tense, so we need a future time word: 'tomorrow'."
      },
      {
        id: "sf-7",
        format: "clue",
        prompt: "Fill in Simple Future Tense: The chef ______ (bake) a pineapple cake tonight.",
        options: ["baked", "will bake", "will baked"],
        answer: 1,
        reason: "'Tonight' hasn't happened yet, so we use 'will + bake' → 'will bake'."
      },
      {
        id: "sf-8",
        format: "clue",
        prompt: "Fill in Simple Future Tense: If you water the seeds, they ______ (grow) fast.",
        options: ["will grow", "grew", "will grew"],
        answer: 0,
        reason: "For something that will happen later, use 'will + grow' → 'will grow'."
      },
      {
        id: "sf-9",
        format: "blank",
        prompt: "My cousins ______ (will watch / will watched / watched) the cricket match tonight.",
        options: ["will watched", "will watch", "watched"],
        answer: 1,
        reason: "Simple future uses 'will' + the plain word 'watch' → 'will watch'."
      },
      {
        id: "sf-10",
        format: "blank",
        prompt: "Father ______ (will not work / will not worked / did not work) on Sunday.",
        options: ["will not work", "will not worked", "did not work"],
        answer: 0,
        reason: "In negative future tense, we say 'will not' + plain verb: 'will not work'."
      },
      {
        id: "sf-11",
        format: "clue",
        prompt: "Fill in Simple Future Tense: I ______ (read) this storybook over the weekend.",
        options: ["shall read", "readed", "am reading"],
        answer: 0,
        reason: "With 'I', 'shall read' (or 'will read') shows simple future tense!"
      },
      {
        id: "sf-12",
        format: "blank",
        prompt: "The cat ______ (will chase / would chase / chased) the ball of yarn if you roll it.",
        options: ["would chase", "will chase", "chased"],
        answer: 1,
        reason: "Simple future tense uses 'will' (not 'would') + base verb: 'will chase'."
      },
      {
        id: "sf-13",
        format: "blank",
        prompt: "Sana and Pooja ______ (will decorate / are decorating / decorated) the stage tomorrow.",
        options: ["are decorating", "will decorate", "decorated"],
        answer: 1,
        reason: "'Tomorrow' is in the future, and simple future uses 'will decorate'."
      },
      {
        id: "sf-14",
        format: "blank",
        prompt: "The train will arrive at the station ______ (last night / in ten minutes / two days ago).",
        options: ["last night", "in ten minutes", "two days ago"],
        answer: 1,
        reason: "'Will arrive' is in the future, so 'in ten minutes' fits because it hasn't happened yet!"
      },
      {
        id: "sf-15",
        format: "clue",
        prompt: "Fill in Simple Future Tense: Our teacher ______ (check) our notebooks next Monday.",
        options: ["will check", "checked", "will checks"],
        answer: 0,
        reason: "Never add -s or -ed after 'will'! The right answer is 'will check'."
      },
      {
        id: "sf-16",
        format: "blank",
        prompt: "The students ______ (will perform / would perform / performed) a skit on Annual Day.",
        options: ["would perform", "will perform", "performed"],
        answer: 1,
        reason: "Simple future tense uses 'will' + plain verb: 'will perform'."
      },
      {
        id: "sf-17",
        format: "blank",
        prompt: "It is cloudy—I think it ______ (will rain / rained / will rained) soon.",
        options: ["rained", "will rain", "will rained"],
        answer: 1,
        reason: "'Soon' means in the near future, so we use 'will rain'."
      },
      {
        id: "sf-18",
        format: "clue",
        prompt: "Fill in Simple Future Tense: We ______ (visit) Grandma's farm next summer.",
        options: ["shall visit", "visited", "shall visited"],
        answer: 0,
        reason: "'We shall visit' uses 'shall' + the plain verb 'visit' for the future."
      },
      {
        id: "sf-19",
        format: "blank",
        prompt: "Karan ______ (will bring / will brought / brings) his chessboard to school tomorrow.",
        options: ["will bring", "will brought", "brings"],
        answer: 0,
        reason: "'Tomorrow' = future! Always use the plain word 'bring' after 'will': 'will bring'."
      },
      {
        id: "sf-20",
        format: "blank",
        prompt: "I promise I ______ (will finish / would finish / finished) my puzzle before dinner.",
        options: ["would finish", "will finish", "finished"],
        answer: 1,
        reason: "Promises about what you are going to do use 'will': 'will finish'."
      },
      {
        id: "sf-21",
        format: "sentence",
        prompt: "Arrange the words into a correct future sentence: (tomorrow / will / we / plant / trees)",
        options: [
          "We will plant trees tomorrow.",
          "Tomorrow plant will we trees.",
          "We plant will trees tomorrow."
        ],
        answer: 0,
        reason: "Start with who (We) + will + action (plant) + what (trees) + when (tomorrow)!"
      },
      {
        id: "sf-22",
        format: "sentence",
        prompt: "Arrange the words into a correct future sentence: (Saturday / badminton / will / play / they / on)",
        options: [
          "On Saturday play will they badminton.",
          "They will play badminton on Saturday.",
          "They play will on Saturday badminton."
        ],
        answer: 1,
        reason: "Put who (They) + will + action (play) + what (badminton) + when (on Saturday)."
      },
      {
        id: "sf-23",
        format: "sentence",
        prompt: "Arrange the words into a correct future sentence: (shall / we / visit / next week / the museum)",
        options: [
          "We shall visit the museum next week.",
          "Shall we next week visit the museum.",
          "We visit shall the museum next week."
        ],
        answer: 0,
        reason: "Subject (We) + shall + action (visit) + place (the museum) + time (next week)."
      },
      {
        id: "sf-24",
        format: "sentence",
        prompt: "Arrange the words into a correct future sentence: (will / she / paint / a picture / tonight)",
        options: [
          "She paint will a picture tonight.",
          "She will paint a picture tonight.",
          "Tonight she paint will a picture."
        ],
        answer: 1,
        reason: "'She will paint a picture tonight' has 'will' right before the action word 'paint'!"
      },
      {
        id: "sf-25",
        format: "sentence",
        prompt: "Arrange the words into a correct future sentence: (deliver / you / will / parcel / the / tomorrow)",
        options: [
          "You will deliver the parcel tomorrow.",
          "You deliver will the parcel tomorrow.",
          "Will parcel deliver you the tomorrow."
        ],
        answer: 0,
        reason: "Subject (You) + will + action (deliver) + object (the parcel) + time (tomorrow)."
      },
      {
        id: "sf-26",
        format: "blank",
        prompt: "The baby ______ (will sleep / will slept / sleeps) quietly after drinking milk.",
        options: ["will sleep", "will slept", "sleeps"],
        answer: 0,
        reason: "After 'will', use the plain verb 'sleep' (never 'will slept')."
      },
      {
        id: "sf-27",
        format: "blank",
        prompt: "The postman will deliver the letter ______ (yesterday / next Monday / last Friday).",
        options: ["yesterday", "next Monday", "last Friday"],
        answer: 1,
        reason: "'Next Monday' is in the future, which matches 'will deliver'!"
      },
      {
        id: "sf-28",
        format: "clue",
        prompt: "Fill in Simple Future Tense: My sister ______ (learn) origami in art club.",
        options: ["will learn", "will learned", "learned"],
        answer: 0,
        reason: "Simple future uses 'will' + plain verb 'learn' → 'will learn'."
      },
      {
        id: "sf-29",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Future Tense:",
        options: [
          "He will goes to the library tomorrow.",
          "He will go to the library tomorrow.",
          "He will went to the library tomorrow."
        ],
        answer: 1,
        reason: "After 'will', always use the plain verb 'go' (never 'goes' or 'went')."
      },
      {
        id: "sf-30",
        format: "sentence",
        prompt: "Pick the sentence that is written in the correct Simple Future Tense:",
        options: [
          "We will celebrates my birthday next week.",
          "We will celebrated my birthday next week.",
          "We will celebrate my birthday next week."
        ],
        answer: 2,
        reason: "'Will' is followed by the plain word 'celebrate' without -s or -d!"
      }
    ]
  },

  {
    id: "present-participle",
    title: "Present Participle",
    icon: "🏃",
    color: "#06b6d4",
    level: "Grade 3–4",
    description: "The '-ing' form of action words used with is/am/are/was/were or to describe a noun!",
    quickRule: "Add '-ing' to the action word! Drop silent 'e' (make → making) or double the last letter on short words (run → running). Example: 'She is singing' or 'a barking dog'.",
    questions: [
      {
        id: "prp-1",
        format: "blank",
        prompt: "Look! The little puppy is ______ (chase / chasing / chased) a yellow butterfly.",
        options: ["chase", "chasing", "chased"],
        answer: 1,
        reason: "After 'is', we use the -ing word (present participle) to show it is happening right now: 'chasing'!"
      },
      {
        id: "prp-2",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'run'?",
        options: ["runing", "running", "ran"],
        answer: 1,
        reason: "'Run' is a short word (r-u-n), so we double the 'n' before adding -ing → 'running'!"
      },
      {
        id: "prp-3",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'write'?",
        options: ["writeing", "writing", "written"],
        answer: 1,
        reason: "'Write' ends with a silent 'e'. Drop the 'e' and add -ing → 'writing'!"
      },
      {
        id: "prp-4",
        format: "blank",
        prompt: "The children are ______ (clap / clapping / claped) loudly for the magic show.",
        options: ["clap", "clapping", "claped"],
        answer: 1,
        reason: "In 'clap', we double the 'p' and add -ing → 'clapping'!"
      },
      {
        id: "prp-5",
        format: "blank",
        prompt: "A ______ (bark / barking / barked) dog woke up the whole street.",
        options: ["bark", "barking", "barked"],
        answer: 1,
        reason: "Here 'barking' is a present participle describing the dog (a dog that is barking)!"
      },
      {
        id: "prp-6",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'swim'?",
        options: ["swiming", "swimming", "swam"],
        answer: 1,
        reason: "Short word 'swim' doubles the 'm' before -ing → 'swimming'!"
      },
      {
        id: "prp-7",
        format: "blank",
        prompt: "I am ______ (bake / baking / baked) chocolate chip cookies with my mom.",
        options: ["bake", "baking", "baked"],
        answer: 1,
        reason: "Drop the silent 'e' in 'bake' and add -ing → 'baking'!"
      },
      {
        id: "prp-8",
        format: "blank",
        prompt: "We heard the ______ (laugh / laughing / laughed) children from the playground.",
        options: ["laugh", "laughing", "laughed"],
        answer: 1,
        reason: "'Laughing' describes the children who are laughing—that's a present participle!"
      },
      {
        id: "prp-9",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'dance'?",
        options: ["danceing", "dancing", "danced"],
        answer: 1,
        reason: "Drop the silent 'e' at the end of 'dance' and add -ing → 'dancing'!"
      },
      {
        id: "prp-10",
        format: "blank",
        prompt: "Aarav was ______ (skip / skipping / skipped) down the garden path.",
        options: ["skip", "skipping", "skipped"],
        answer: 1,
        reason: "After 'was', use the -ing form! Double the 'p' in 'skip' → 'skipping'."
      },
      {
        id: "prp-11",
        format: "blank",
        prompt: "Watch out for the ______ (fall / falling / fell) leaves in autumn!",
        options: ["fall", "falling", "fell"],
        answer: 1,
        reason: "'Falling' describes leaves that are coming down right now!"
      },
      {
        id: "prp-12",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'hop'?",
        options: ["hoping", "hopping", "hopped"],
        answer: 1,
        reason: "For 'hop', double the 'p' → 'hopping'! ('Hoping' with one 'p' comes from 'hope'.)"
      },
      {
        id: "prp-13",
        format: "blank",
        prompt: "My grandmother is ______ (knit / knitting / knitted) a warm blue scarf.",
        options: ["knit", "knitting", "knitted"],
        answer: 1,
        reason: "Double the 't' in 'knit' and add -ing → 'knitting'!"
      },
      {
        id: "prp-14",
        format: "clue",
        prompt: "Find the present participle in: 'The shining stars lit up the night sky.'",
        options: ["stars", "shining", "lit"],
        answer: 1,
        reason: "'Shining' ends in -ing and describes the stars!"
      },
      {
        id: "prp-15",
        format: "clue",
        prompt: "Find the present participle in: 'They are planting mango saplings today.'",
        options: ["They", "planting", "today"],
        answer: 1,
        reason: "'Planting' is the -ing action word used with 'are'!"
      },
      {
        id: "prp-16",
        format: "blank",
        prompt: "Please do not wake the ______ (sleep / sleeping / slept) baby.",
        options: ["sleep", "sleeping", "slept"],
        answer: 1,
        reason: "'Sleeping' describes the baby who is asleep right now!"
      },
      {
        id: "prp-17",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'smile'?",
        options: ["smileing", "smiling", "smiled"],
        answer: 1,
        reason: "Drop the silent 'e' in 'smile' and add -ing → 'smiling'!"
      },
      {
        id: "prp-18",
        format: "blank",
        prompt: "The birds were ______ (chirp / chirping / chirped) outside my window.",
        options: ["chirp", "chirping", "chirped"],
        answer: 1,
        reason: "After 'were', use the -ing form → 'chirping'."
      },
      {
        id: "prp-19",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'cry'?",
        options: ["crying", "criing", "cried"],
        answer: 0,
        reason: "Keep the 'y' when adding -ing! 'Cry' becomes 'crying'."
      },
      {
        id: "prp-20",
        format: "blank",
        prompt: "Riya spotted a ______ (glow / glowing / glowed) firefly in the bushes.",
        options: ["glow", "glowing", "glowed"],
        answer: 1,
        reason: "'Glowing' is a present participle describing the firefly!"
      },
      {
        id: "prp-21",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'sit'?",
        options: ["siting", "sitting", "sat"],
        answer: 1,
        reason: "Double the 't' in 'sit' before adding -ing → 'sitting'!"
      },
      {
        id: "prp-22",
        format: "blank",
        prompt: "We are ______ (wait / waiting / waited) for the ice-cream truck.",
        options: ["wait", "waiting", "waited"],
        answer: 1,
        reason: "With 'are', we use the -ing form 'waiting'."
      },
      {
        id: "prp-23",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'make'?",
        options: ["makeing", "making", "made"],
        answer: 1,
        reason: "Drop the silent 'e' in 'make' and add -ing → 'making'!"
      },
      {
        id: "prp-24",
        format: "blank",
        prompt: "The ______ (cry / crying / cried) toddler cheered up when he saw a balloon.",
        options: ["cry", "crying", "cried"],
        answer: 1,
        reason: "'Crying' describes the toddler!"
      },
      {
        id: "prp-25",
        format: "blank",
        prompt: "Look at the ______ (fly / flying / flew) kite high above the rooftops!",
        options: ["fly", "flying", "flew"],
        answer: 1,
        reason: "'Flying' tells us what the kite is doing—it is a present participle!"
      },
      {
        id: "prp-26",
        format: "clue",
        prompt: "What is the present participle (-ing form) of 'tie'?",
        options: ["tieing", "tying", "tied"],
        answer: 1,
        reason: "For 'tie', change 'ie' to 'y' before adding -ing → 'tying'!"
      },
      {
        id: "prp-27",
        format: "sentence",
        prompt: "Pick the sentence with the correct present participle:",
        options: [
          "The boys are swiming in the pool.",
          "The boys are swimming in the pool.",
          "The boys are swam in the pool."
        ],
        answer: 1,
        reason: "'Swimming' has a double 'm' and uses -ing after 'are'!"
      },
      {
        id: "prp-28",
        format: "sentence",
        prompt: "Pick the sentence with the correct present participle:",
        options: [
          "She is writeing a thank-you card.",
          "She is wrote a thank-you card.",
          "She is writing a thank-you card."
        ],
        answer: 2,
        reason: "Drop the silent 'e' in 'write' to get 'writing'!"
      },
      {
        id: "prp-29",
        format: "sentence",
        prompt: "Pick the sentence that uses a present participle as a describing word:",
        options: [
          "A rolling ball bumped into the chair.",
          "A rolled ball bumped into the chair.",
          "A roll ball bumped into the chair."
        ],
        answer: 0,
        reason: "'Rolling' (-ing) describes the ball while it is moving!"
      },
      {
        id: "prp-30",
        format: "blank",
        prompt: "The chef is ______ (stir / stirring / stirred) the hot tomato soup.",
        options: ["stir", "stirring", "stirred"],
        answer: 1,
        reason: "Double the 'r' in 'stir' and add -ing → 'stirring'!"
      }
    ]
  },

  {
    id: "past-participle",
    title: "Past Participle",
    icon: "✅",
    color: "#a855f7",
    level: "Grade 3–4",
    description: "The 3rd form of a verb used after has / have / had or to describe something!",
    quickRule: "Use the Past Participle after 'has, have, had' (She has eaten) or as a describing word (a broken toy). Regular verbs end in '-ed'; irregular verbs often end in '-en', '-n', or change (eat → eaten, see → seen, go → gone).",
    questions: [
      {
        id: "pp-1",
        format: "blank",
        prompt: "Rohan has ______ (ate / eaten / eat) all the grapes in his bowl.",
        options: ["ate", "eaten", "eat"],
        answer: 1,
        reason: "After 'has', we use the 3rd form (past participle)! For 'eat', it is 'eaten' (not 'ate')."
      },
      {
        id: "pp-2",
        format: "blank",
        prompt: "Have you ever ______ (saw / seen / see) a shooting star?",
        options: ["saw", "seen", "see"],
        answer: 1,
        reason: "After 'Have', we use the past participle of 'see', which is 'seen'!"
      },
      {
        id: "pp-3",
        format: "clue",
        prompt: "What is the past participle of 'break'?",
        options: ["broke", "broken", "breaked"],
        answer: 1,
        reason: "Break → broke (past) → 'broken' (past participle)!"
      },
      {
        id: "pp-4",
        format: "blank",
        prompt: "Meera has ______ (wrote / written / write) a neat poem in her diary.",
        options: ["wrote", "written", "write"],
        answer: 1,
        reason: "After 'has', use the past participle of 'write' → 'written'!"
      },
      {
        id: "pp-5",
        format: "blank",
        prompt: "Oops! I accidentally stepped on a ______ (broke / broken / breaking) crayon.",
        options: ["broke", "broken", "breaking"],
        answer: 1,
        reason: "Here 'broken' is a past participle describing the crayon (it is already cracked)!"
      },
      {
        id: "pp-6",
        format: "clue",
        prompt: "What is the past participle of 'go'?",
        options: ["went", "gone", "goed"],
        answer: 1,
        reason: "Go → went (past) → 'gone' (past participle)!"
      },
      {
        id: "pp-7",
        format: "blank",
        prompt: "They have ______ (finished / finish / finishing) their science project on time.",
        options: ["finished", "finish", "finishing"],
        answer: 0,
        reason: "Regular verbs add '-ed' for the past participle too: 'have finished'!"
      },
      {
        id: "pp-8",
        format: "clue",
        prompt: "What is the past participle of 'take'?",
        options: ["took", "taken", "taked"],
        answer: 1,
        reason: "Take → took (past) → 'taken' (past participle)!"
      },
      {
        id: "pp-9",
        format: "blank",
        prompt: "The postman has ______ (gave / given / give) the parcel to Grandma.",
        options: ["gave", "given", "give"],
        answer: 1,
        reason: "After 'has', we use the past participle of 'give', which is 'given'!"
      },
      {
        id: "pp-10",
        format: "blank",
        prompt: "Mom served ______ (boil / boiled / boiling) eggs with toast for breakfast.",
        options: ["boil", "boiled", "boiling"],
        answer: 1,
        reason: "'Boiled' is a past participle describing eggs that have already been cooked in water!"
      },
      {
        id: "pp-11",
        format: "clue",
        prompt: "What is the past participle of 'draw'?",
        options: ["drew", "drawn", "drawed"],
        answer: 1,
        reason: "Draw → drew (past) → 'drawn' (past participle)!"
      },
      {
        id: "pp-12",
        format: "blank",
        prompt: "The little bird has ______ (flew / flown / fly) back to its nest.",
        options: ["flew", "flown", "fly"],
        answer: 1,
        reason: "After 'has', use 'flown' (Fly → flew → flown)!"
      },
      {
        id: "pp-13",
        format: "blank",
        prompt: "Someone has ______ (stole / stolen / steal) the cookies from the jar!",
        options: ["stole", "stolen", "steal"],
        answer: 1,
        reason: "Steal → stole → 'stolen'! Use 'stolen' after 'has'."
      },
      {
        id: "pp-14",
        format: "clue",
        prompt: "What is the past participle of 'do'?",
        options: ["did", "done", "doed"],
        answer: 1,
        reason: "Do → did (past) → 'done' (past participle)!"
      },
      {
        id: "pp-15",
        format: "blank",
        prompt: "We have ______ (sang / sung / sing) the national anthem at assembly.",
        options: ["sang", "sung", "sing"],
        answer: 1,
        reason: "Sing → sang → 'sung'! After 'have', we use 'sung'."
      },
      {
        id: "pp-16",
        format: "blank",
        prompt: "Please tape the ______ (tore / torn / tear) page of your storybook.",
        options: ["tore", "torn", "tear"],
        answer: 1,
        reason: "'Torn' is the past participle of 'tear', describing the ripped page!"
      },
      {
        id: "pp-17",
        format: "clue",
        prompt: "What is the past participle of 'drink'?",
        options: ["drank", "drunk", "drinked"],
        answer: 1,
        reason: "Drink → drank (past) → 'drunk' (past participle)!"
      },
      {
        id: "pp-18",
        format: "blank",
        prompt: "Aarav has ______ (forgot / forgotten / forget) to bring his water bottle.",
        options: ["forgot", "forgotten", "forget"],
        answer: 1,
        reason: "After 'has', we use 'forgotten' (Forget → forgot → forgotten)!"
      },
      {
        id: "pp-19",
        format: "blank",
        prompt: "The teacher has ______ (chosen / chose / choose) Kabir as class monitor.",
        options: ["chosen", "chose", "choose"],
        answer: 0,
        reason: "Choose → chose → 'chosen'! After 'has', use 'chosen'."
      },
      {
        id: "pp-20",
        format: "clue",
        prompt: "What is the past participle of 'swim'?",
        options: ["swam", "swum", "swimmed"],
        answer: 1,
        reason: "Swim → swam (past) → 'swum' (past participle)!"
      },
      {
        id: "pp-21",
        format: "blank",
        prompt: "I have ______ (lost / losed / lose) my favourite blue eraser.",
        options: ["lost", "losed", "lose"],
        answer: 0,
        reason: "Lose → lost (past) → 'lost' (past participle)!"
      },
      {
        id: "pp-22",
        format: "blank",
        prompt: "Diya had ______ (kept / keeped / keep) her seashells in a glass jar.",
        options: ["kept", "keeped", "keep"],
        answer: 0,
        reason: "After 'had', use the past participle of 'keep', which is 'kept'!"
      },
      {
        id: "pp-23",
        format: "clue",
        prompt: "Find the past participle in: 'She has baked a delicious mango cake.'",
        options: ["She", "has", "baked"],
        answer: 2,
        reason: "'Baked' comes after 'has'—it is the past participle!"
      },
      {
        id: "pp-24",
        format: "clue",
        prompt: "Find the past participle in: 'The painted clay pots looked colourful.'",
        options: ["painted", "pots", "colourful"],
        answer: 0,
        reason: "'Painted' describes the clay pots that were already painted!"
      },
      {
        id: "pp-25",
        format: "blank",
        prompt: "The police have ______ (catched / caught / catch) the naughty monkey!",
        options: ["catched", "caught", "catch"],
        answer: 1,
        reason: "Catch → caught → 'caught' (never 'catched')!"
      },
      {
        id: "pp-26",
        format: "blank",
        prompt: "Have they ______ (spoke / spoken / speak) to the coach yet?",
        options: ["spoke", "spoken", "speak"],
        answer: 1,
        reason: "Speak → spoke → 'spoken'! After 'Have', use 'spoken'."
      },
      {
        id: "pp-27",
        format: "sentence",
        prompt: "Pick the sentence that uses the past participle correctly:",
        options: [
          "He has went to the library.",
          "He has gone to the library.",
          "He has goed to the library."
        ],
        answer: 1,
        reason: "Always use 'gone' (not 'went') after 'has / have / had'!"
      },
      {
        id: "pp-28",
        format: "sentence",
        prompt: "Pick the sentence that uses the past participle correctly:",
        options: [
          "I have saw that movie twice.",
          "I have see that movie twice.",
          "I have seen that movie twice."
        ],
        answer: 2,
        reason: "After 'have', use 'seen' (never 'saw')!"
      },
      {
        id: "pp-29",
        format: "sentence",
        prompt: "Pick the sentence that uses the past participle correctly:",
        options: [
          "She found a hidden treasure box.",
          "She found a hid treasure box.",
          "She found a hided treasure box."
        ],
        answer: 0,
        reason: "'Hidden' is the past participle of 'hide' and describes the treasure box!"
      },
      {
        id: "pp-30",
        format: "blank",
        prompt: "My uncle has ______ (brought / bringed / bring) sweets from Jaipur.",
        options: ["brought", "bringed", "bring"],
        answer: 0,
        reason: "Bring → brought → 'brought' (never 'bringed')!"
      }
    ]
  },

  {
    id: "aux-main-verbs",
    title: "Auxiliary & Main Verbs",
    icon: "🤝",
    color: "#d946ef",
    level: "Grade 3–4",
    description: "Spot the helping (auxiliary) verb and the main action verb working together in a sentence!",
    quickRule: "An Auxiliary (Helping) Verb (is, am, are, was, were, has, have, had, will, shall, can, do, does, did) helps the Main Verb (the real action word like playing, eaten, go). Example: 'She is reading' → 'is' = helping verb, 'reading' = main verb!",
    questions: [
      {
        id: "amv-1",
        format: "clue",
        prompt: "Find the AUXILIARY (helping) verb in: 'The puppy is chasing a yellow butterfly.'",
        options: ["puppy", "is", "chasing"],
        answer: 1,
        reason: "'is' is the helping verb that teams up with the main action word 'chasing'!"
      },
      {
        id: "amv-2",
        format: "clue",
        prompt: "Find the MAIN verb in: 'The puppy is chasing a yellow butterfly.'",
        options: ["puppy", "is", "chasing"],
        answer: 2,
        reason: "'chasing' is the main verb because it tells us the real action the puppy is doing!"
      },
      {
        id: "amv-3",
        format: "clue",
        prompt: "Find the AUXILIARY (helping) verb in: 'We have finished our science homework.'",
        options: ["We", "have", "finished"],
        answer: 1,
        reason: "'have' is the helping verb that comes before the main verb 'finished'!"
      },
      {
        id: "amv-4",
        format: "clue",
        prompt: "Find the MAIN verb in: 'Meera was painting a bright rainbow.'",
        options: ["was", "painting", "rainbow"],
        answer: 1,
        reason: "'painting' is the main action Meera was doing! ('was' is the helping verb.)"
      },
      {
        id: "amv-5",
        format: "clue",
        prompt: "Find the AUXILIARY (helping) verb in: 'They will visit the zoo next Sunday.'",
        options: ["will", "visit", "next"],
        answer: 0,
        reason: "'will' is the helping verb that tells us the action 'visit' happens in the future!"
      },
      {
        id: "amv-6",
        format: "clue",
        prompt: "Find the MAIN verb in: 'Rohan can swim across the pool.'",
        options: ["Rohan", "can", "swim"],
        answer: 2,
        reason: "'swim' is the main action word! ('can' is the helping verb.)"
      },
      {
        id: "amv-7",
        format: "clue",
        prompt: "Find the AUXILIARY (helping) verb in: 'The birds are chirping in the mango tree.'",
        options: ["birds", "are", "chirping"],
        answer: 1,
        reason: "'are' is the helping verb that pairs with the main verb 'chirping'!"
      },
      {
        id: "amv-8",
        format: "clue",
        prompt: "Find the MAIN verb in: 'Grandpa has watered all the rose plants.'",
        options: ["has", "watered", "plants"],
        answer: 1,
        reason: "'watered' is the main action Grandpa did! ('has' is the helping verb.)"
      },
      {
        id: "amv-9",
        format: "clue",
        prompt: "Find the AUXILIARY (helping) verb in: 'Did you pack your water bottle?'",
        options: ["Did", "you", "pack"],
        answer: 0,
        reason: "'Did' is the helping verb at the start of the question, helping the main verb 'pack'!"
      },
      {
        id: "amv-10",
        format: "clue",
        prompt: "Find the MAIN verb in: 'She does not like bitter gourd.'",
        options: ["does", "not", "like"],
        answer: 2,
        reason: "'like' is the main verb! ('does' is the helping verb.)"
      },
      {
        id: "amv-11",
        format: "clue",
        prompt: "Find BOTH the auxiliary verb and main verb in: 'I am baking cookies with Mom.'",
        options: ["I + cookies", "am + baking", "baking + Mom"],
        answer: 1,
        reason: "'am' (helping verb) + 'baking' (main verb) work together!"
      },
      {
        id: "amv-12",
        format: "clue",
        prompt: "Find BOTH the auxiliary verb and main verb in: 'The boys were kicking the football.'",
        options: ["were + kicking", "boys + were", "kicking + football"],
        answer: 0,
        reason: "'were' (helping verb) + 'kicking' (main verb) tell us what the boys were doing!"
      },
      {
        id: "amv-13",
        format: "clue",
        prompt: "Find BOTH the auxiliary verb and main verb in: 'We shall clean our classroom.'",
        options: ["We + shall", "shall + clean", "clean + classroom"],
        answer: 1,
        reason: "'shall' is the helping verb and 'clean' is the main action word!"
      },
      {
        id: "amv-14",
        format: "clue",
        prompt: "Find BOTH the auxiliary verb and main verb in: 'The baby has drunk all the milk.'",
        options: ["baby + has", "has + drunk", "drunk + milk"],
        answer: 1,
        reason: "'has' (helping verb) + 'drunk' (main verb)!"
      },
      {
        id: "amv-15",
        format: "blank",
        prompt: "Choose the right auxiliary verb: The stars ______ (are / is / am) twinkling brightly.",
        options: ["are", "is", "am"],
        answer: 0,
        reason: "'The stars' is plural (more than one), so we use the helping verb 'are'!"
      },
      {
        id: "amv-16",
        format: "blank",
        prompt: "Choose the right auxiliary verb: I ______ (have / has / is) lost my favourite eraser.",
        options: ["have", "has", "is"],
        answer: 0,
        reason: "With 'I', we always use the helping verb 'have' before 'lost'!"
      },
      {
        id: "amv-17",
        format: "blank",
        prompt: "Choose the right auxiliary verb: Sonia ______ (does / do / are) not watch TV late at night.",
        options: ["does", "do", "are"],
        answer: 0,
        reason: "Sonia is one girl (singular), so we use 'does'!"
      },
      {
        id: "amv-18",
        format: "blank",
        prompt: "Choose the right auxiliary verb: Yesterday, we ______ (were / was / are) cheering for our team.",
        options: ["were", "was", "are"],
        answer: 0,
        reason: "'Yesterday' is in the past, and 'we' takes 'were'!"
      },
      {
        id: "amv-19",
        format: "blank",
        prompt: "Choose the right main verb: The baker is ______ (bake / baking / baked) fresh bread.",
        options: ["bake", "baking", "baked"],
        answer: 1,
        reason: "After the helping verb 'is', we use the -ing main verb 'baking'!"
      },
      {
        id: "amv-20",
        format: "blank",
        prompt: "Choose the right main verb: Have you ______ (see / saw / seen) my red cap?",
        options: ["see", "saw", "seen"],
        answer: 2,
        reason: "After the helping verb 'Have', we use 'seen' (never 'saw')!"
      },
      {
        id: "amv-21",
        format: "blank",
        prompt: "Choose the right main verb: Aarav will ______ (play / played / playing) cricket tomorrow.",
        options: ["play", "played", "playing"],
        answer: 0,
        reason: "After the helping verb 'will', always use the plain main verb 'play'!"
      },
      {
        id: "amv-22",
        format: "blank",
        prompt: "Choose the right auxiliary verb: ______ (Do / Does / Is) monkeys like bananas?",
        options: ["Do", "Does", "Is"],
        answer: 0,
        reason: "'Monkeys' is plural (more than one), so we use 'Do'!"
      },
      {
        id: "amv-23",
        format: "blank",
        prompt: "Choose the right auxiliary verb: My sister ______ (has / have / are) drawn a lovely peacock.",
        options: ["has", "have", "are"],
        answer: 0,
        reason: "'My sister' is one person, so we use 'has'!"
      },
      {
        id: "amv-24",
        format: "clue",
        prompt: "Which sentence has ONLY a main verb (NO auxiliary/helping verb)?",
        options: ["The cat is sleeping.", "The cat slept on the mat.", "The cat will sleep."],
        answer: 1,
        reason: "'slept' stands all by itself as the main verb—there is no helping verb before it!"
      },
      {
        id: "amv-25",
        format: "clue",
        prompt: "Which sentence has BOTH an auxiliary verb AND a main verb?",
        options: ["Birds fly in the sky.", "Birds are flying in the sky.", "Birds flew away."],
        answer: 1,
        reason: "'are' (helping verb) + 'flying' (main verb) are both in 'Birds are flying in the sky'!"
      },
      {
        id: "amv-26",
        format: "clue",
        prompt: "In 'He had forgotten his umbrella', which word is the AUXILIARY (helping) verb?",
        options: ["He", "had", "forgotten"],
        answer: 1,
        reason: "'had' is the helping verb that comes before the main verb 'forgotten'!"
      },
      {
        id: "amv-27",
        format: "clue",
        prompt: "In 'We must obey traffic rules', which word is the MAIN verb?",
        options: ["We", "must", "obey"],
        answer: 2,
        reason: "'obey' is the main action! ('must' is a helping verb.)"
      },
      {
        id: "amv-28",
        format: "sentence",
        prompt: "Pick the sentence that uses the auxiliary verb and main verb correctly:",
        options: [
          "The children is laughing happily.",
          "The children are laughing happily.",
          "The children am laughing happily."
        ],
        answer: 1,
        reason: "'The children' is plural, so 'are' is the right helping verb for 'laughing'!"
      },
      {
        id: "amv-29",
        format: "sentence",
        prompt: "Pick the sentence that uses the auxiliary verb and main verb correctly:",
        options: [
          "She has wrote a neat letter.",
          "She has write a neat letter.",
          "She has written a neat letter."
        ],
        answer: 2,
        reason: "After the helping verb 'has', use the past participle 'written'!"
      },
      {
        id: "amv-30",
        format: "sentence",
        prompt: "Pick the sentence that uses the auxiliary verb and main verb correctly:",
        options: [
          "Did he finished his lunch?",
          "Did he finish his lunch?",
          "Does he finished his lunch?"
        ],
        answer: 1,
        reason: "After the helping verb 'Did', always use the plain main verb 'finish' (not 'finished')!"
      }
    ]
  }
];
