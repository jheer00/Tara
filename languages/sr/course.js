/*
  Tara! — Serbian course (English → Serbian, Latin alphabet)

  The very basics for now: level 1 only. Same structure as the Tagalog course — see the notes at the top of
  languages/tl/course.js for w(), s(), chat(), say() and you().

  polite: the Vi version of a ti item · casual: the ti version of a Vi item
  Cast: `elder` styles the avatar; `formal` says whether you speak to them with Vi (it defaults to `elder`).
  In Serbian, family says ti to everyone, grandparents included.

  After changing any Serbian text, run:  node tools/build_audio.mjs sr
  and check the course with:              node tools/check_course.mjs sr
*/
(function () {
  const { w, s, say, you, chat } = window.Tara.kit;

  const C = {};

  C.cast = {
    baka:    { name: 'Baka Mira',     role: 'your grandmother',            emoji: '👵', voice: 'f', elder: true, formal: false },
    deda:    { name: 'Deda Rade',     role: 'your grandfather',            emoji: '👴', voice: 'm', elder: true, formal: false },
    marko:   { name: 'Marko',         role: 'your cousin',                 emoji: '🧑', voice: 'm', elder: false },
    jelena:  { name: 'Jelena',        role: 'a new friend',                emoji: '👩', voice: 'f', elder: false },
    vesna:   { name: 'Gospođa Vesna', role: "your grandparents' neighbour", emoji: '👩‍🦳', voice: 'f', elder: true },
    konobar: { name: 'Zoran',         role: 'a waiter',                    emoji: '🧔', voice: 'm', elder: true },
    dragana: { name: 'Dragana',       role: 'a market seller',             emoji: '👩‍🌾', voice: 'f', elder: true }
  };

  C.guide = {
    title: 'How to pronounce Serbian',
    tips: [
      { h: 'One letter, one sound', p: 'Serbian is spelled exactly as it sounds: every letter is pronounced, always the same way. Tap any 🔊 button to hear a real Serbian voice, and 🐢 to hear it slowly.' },
      { h: 'Vowels', p: 'a = "ah", e = "eh", i = "ee", o = "oh", u = "oo". Short and clear, like in Italian.' },
      { h: 'c, č and ć', p: 'c = "ts" as in "cats". č = a hard "ch" as in "church". ć = a softer "ch", close to "cheese". Many Serbs barely tell them apart — don\'t worry too much.' },
      { h: 'š, ž and j', p: 'š = "sh", ž = the "s" in "measure", j = "y" as in "yes".' },
      { h: 'dž, đ, lj and nj', p: 'dž = the "j" in "jam", đ = a softer "j", lj = the "lli" in "million", nj = the "ny" in "canyon".' },
      { h: 'Latin and Cyrillic', p: 'Serbian is written in two alphabets. Tara! uses the Latin one. You\'ll also see Cyrillic (ћирилица) on signs — it matches Latin letter for letter, so it\'s easy to learn later.' }
    ]
  };

  C.stages = [
    // ───────────────────────────── STAGE 1 ─────────────────────────────
    {
      id: 's1', title: 'Prvi koraci', en: 'First steps',
      about: 'Greet people, introduce yourself and talk about your family.',
      chapters: [
        {
          id: 'greet', title: 'Zdravo!', en: 'Greetings', emoji: '👋', c: ['#FFE9D6', '#E0855A'],
          level: 1, focus: ['everyday', 'family', 'travel'],
          goal: 'Say hello and goodbye, at any time of day.',
          tips: [
            { h: 'Zdravo or ćao?', p: '"Zdravo" is a friendly hello for anyone. "Ćao" (from Italian "ciao") is casual — for friends and family — and works for both hello and bye.' },
            { h: 'Ti and Vi', p: 'Like French "tu" and "vous". Say "ti" to family, friends and children — even to your grandparents. Say "Vi" to strangers, older people you don\'t know well, in shops and at work.' },
            { h: 'Molim', p: '"Molim" means "please", "you\'re welcome" and also "pardon?" when you didn\'t hear something.' }
          ],
          lessons: [
            {
              id: 'greet1', title: 'Hi & bye',
              items: [
                w('Zdravo', 'Hello'),
                w('Ćao', 'Hi / Bye', { note: 'Casual, for friends and family. From Italian "ciao".' }),
                w('Hvala', 'Thank you'),
                w('Molim', "Please / You're welcome"),
                w('Da', 'Yes'),
                w('Ne', 'No'),
                w('Doviđenja', 'Goodbye', { note: 'The polite goodbye, literally "until we see each other". Said "do-VEE-jeh-nya".' }),
                s('Hvala, ćao!', 'Thanks, bye!')
              ],
              chat: chat('marko', 'Bumping into Marko', [
                say('marko', 'Ćao! Šta ima?', "Hi! What's up?"),
                you('Ćao! Evo, dobro.', 'Hi! All good.', ['Doviđenja!', 'Goodbye!', 'You just met — say hi!']),
                say('marko', 'Ajde, vidimo se!', 'Okay, see you!'),
                you('Vidimo se, ćao!', 'See you, bye!', ['Dobro jutro!', 'Good morning!', "He's saying bye, not hello."])
              ])
            },
            {
              id: 'greet2', title: 'Good morning!',
              items: [
                w('Dobro jutro', 'Good morning'),
                w('Dobar dan', 'Good day / Hello', { note: 'The everyday polite hello, from late morning until evening.' }),
                w('Dobro veče', 'Good evening'),
                w('Laku noć', 'Good night'),
                w('Kako si?', 'How are you?', { polite: 'Kako ste?' }),
                w('Dobro sam', "I'm fine"),
                w('A ti?', 'And you?', { polite: 'A Vi?' }),
                s('Dobro sam, hvala. A ti?', "I'm fine, thanks. And you?", { polite: 'Dobro sam, hvala. A Vi?' })
              ],
              chat: chat('vesna', 'Meeting the neighbour', [
                say('vesna', 'Dobar dan!', 'Good day!'),
                you('Dobar dan! Kako ste?', 'Good day! How are you?', ['Ćao! Kako si?', 'Hi! How are you?', 'Gospođa Vesna is an older neighbour — use Vi: "Kako ste?"']),
                say('vesna', 'Dobro, hvala. A Vi?', 'Fine, thanks. And you?'),
                you('Dobro sam, hvala.', "I'm fine, thanks.", ['Laku noć!', 'Good night!', "That's for bedtime."])
              ])
            }
          ]
        },

        {
          id: 'me', title: 'O meni', en: 'About me', emoji: '🙋', c: ['#DFEBFA', '#5A88CF'],
          level: 1, focus: ['family', 'everyday', 'travel'],
          goal: 'Introduce yourself and say that you are learning Serbian.',
          tips: [
            { h: 'Zovem se', p: '"Zovem se Ana" literally means "I call myself Ana" — the usual way to say your name.' },
            { h: 'Polako!', p: '"Polako" (slowly) is your best friend: "Polako, molim" — slowly, please. People are delighted when a foreigner tries Serbian.' }
          ],
          lessons: [
            {
              id: 'me1', title: 'My name is…',
              items: [
                s('Kako se zoveš?', "What's your name?", { polite: 'Kako se zovete?' }),
                s('Zovem se Ana.', 'My name is Ana.', { enAlt: ["I'm Ana", 'I am Ana'] }),
                w('Drago mi je', 'Nice to meet you', { note: 'Literally "it is dear to me".' }),
                s('Odakle si?', 'Where are you from?', { polite: 'Odakle ste?' }),
                w('Prijatelj', 'Friend', { note: 'A female friend is "prijateljica".' }),
                s('Ovo je moj prijatelj.', 'This is my friend.')
              ],
              chat: chat('jelena', 'Meeting Jelena', [
                say('jelena', 'Zdravo! Ja sam Jelena. Kako se zoveš?', "Hi! I'm Jelena. What's your name?"),
                you('Zovem se Ana. Drago mi je!', 'My name is Ana. Nice to meet you!', ['Doviđenja!', 'Goodbye!', 'She asked your name!']),
                say('jelena', 'I meni! Odakle si?', 'Same here! Where are you from?'),
                you('Iz inostranstva. A ti?', 'From abroad. And you?', ['Dobro sam.', "I'm fine.", "She asked where you're from."]),
                say('jelena', 'Iz Beograda!', 'From Belgrade!')
              ])
            },
            {
              id: 'me2', title: 'Learning Serbian',
              items: [
                s('Učim srpski.', "I'm learning Serbian."),
                w('Malo', 'A little'),
                s('Govorim malo srpski.', 'I speak a little Serbian.'),
                s('Ne razumem.', "I don't understand."),
                s('Polako, molim.', 'Slowly, please.'),
                w('Izvini', 'Sorry / Excuse me', { polite: 'Izvinite' }),
                s('Govoriš li engleski?', 'Do you speak English?', { polite: 'Govorite li engleski?' })
              ],
              chat: chat('deda', 'Chatting with Deda', [
                say('deda', 'Govoriš li srpski?', 'Do you speak Serbian?'),
                you('Malo. Učim srpski.', "A little. I'm learning Serbian.", ['Laku noć.', 'Good night.', 'He asked if you speak Serbian.']),
                say('deda', 'Bravo! Svaka čast!', 'Bravo! Well done!'),
                you('Hvala, deda!', 'Thanks, Grandpa!', ['Hvala, gospodine!', 'Thank you, sir!', "He's your grandpa — keep it warm and casual."])
              ])
            }
          ]
        },

        {
          id: 'family', title: 'Porodica', en: 'Family', emoji: '👨‍👩‍👧‍👦', c: ['#FBE3E0', '#D16E68'],
          level: 1, focus: ['family'],
          goal: 'Talk about your family and have lunch at Baka\'s.',
          tips: [
            { h: 'So many uncles', p: 'Serbian has a word for each kind of uncle: ujak (mum\'s brother), stric (dad\'s brother) and teča (an aunt\'s husband). Aunts are tetka (or strina and ujna, the wives of uncles). Children often just say "čika" and "tetka" to any older family friend.' },
            { h: 'Talking to someone', p: 'Some words change a little when you speak to someone: baka → "bako!". It sounds warm and natural.' },
            { h: 'At Baka\'s', p: 'You will be fed. To stop, say "Hvala, ne mogu više" (thanks, I can\'t eat any more) — and expect "Ma, uzmi još malo!" (oh, have a bit more!).' }
          ],
          lessons: [
            {
              id: 'family1', title: 'My family',
              items: [
                w('Mama', 'Mum', { enAlt: ['Mom', 'Mother'] }),
                w('Tata', 'Dad', { enAlt: ['Father'] }),
                w('Baka', 'Grandma', { enAlt: ['Grandmother'] }),
                w('Deda', 'Grandpa', { alt: ['Deka'], enAlt: ['Grandfather'], note: 'In some regions also "deka".' }),
                w('Brat', 'Brother'),
                w('Sestra', 'Sister'),
                w('Tetka', 'Aunt'),
                w('Ujak', "Uncle (mum's brother)", { enAlt: ['Uncle'] }),
                s('Ovo je moja mama.', 'This is my mum.', { enAlt: ['This is my mom', 'This is my mother'] }),
                s('Ovo je moj brat.', 'This is my brother.')
              ],
              chat: chat('baka', 'Photos with Baka', [
                say('baka', 'Ko je ovo na slici?', 'Who is this in the photo?'),
                you('Ovo je moja sestra.', 'This is my sister.', ['Dobro jutro.', 'Good morning.', 'She asked who is in the photo.']),
                say('baka', 'Lepa je! A ko je ovo?', "She's pretty! And who is this?"),
                you('Ovo je moj brat.', 'This is my brother.', ['Ovo je moja brat.', 'This is my brother.', 'Brat is masculine, so it\'s "moj brat". "Moja" goes with sestra, mama, baka…'])
              ])
            },
            {
              id: 'family2', title: "At Baka's",
              items: [
                w('Izvoli', 'Here you go', { polite: 'Izvolite', note: 'Said when you hand something over or invite someone in.' }),
                w('Sedi!', 'Sit down!', { polite: 'Sedite!' }),
                w('Prijatno!', 'Enjoy your meal!', { note: 'Also a friendly goodbye when you leave a shop.' }),
                s('Baš je ukusno!', "It's really tasty!"),
                w('Još malo?', 'A bit more?'),
                s('Hvala, ne mogu više.', "Thanks, I can't eat any more.", { note: 'Literally "thanks, I can\'t more". You can also say "sit sam" (a man) or "sita sam" (a woman) — I\'m full.' }),
                s('Volim te, bako!', 'I love you, Grandma!')
              ],
              chat: chat('baka', "Lunch at Baka's", [
                say('baka', 'Izvoli, sedi! Ručak je gotov.', 'Here you go, sit down! Lunch is ready.'),
                you('Hvala, bako!', 'Thank you, Grandma!', ['Hvala, gospođo!', 'Thank you, madam!', 'She\'s your grandma — "bako" and ti.']),
                say('baka', 'Prijatno!', 'Enjoy your meal!'),
                you('Baš je ukusno!', "It's really tasty!", ['Ne razumem.', "I don't understand.", 'Compliment her cooking!']),
                say('baka', 'Još malo?', 'A bit more?'),
                you('Hvala, ne mogu više.', "Thanks, I can't eat any more.", ['Laku noć!', 'Good night!', 'She offered more food.']),
                say('baka', 'Ma, uzmi još malo!', 'Oh, have a bit more!')
              ])
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 2 ─────────────────────────────
    {
      id: 's2', title: 'Napolju', en: 'Out and about',
      about: 'Numbers, prices and ordering at a café.',
      chapters: [
        {
          id: 'num', title: 'Brojevi', en: 'Numbers', emoji: '🔢', c: ['#FBE3ED', '#C8648F'],
          level: 1, focus: ['travel', 'everyday'],
          goal: 'Count to ten and ask what something costs.',
          tips: [
            { h: 'Dinars', p: 'Serbia pays in dinars: one "dinar", many "dinara". Prices sound like "sto dinara" (100 dinars).' },
            { h: 'Izvolite in shops', p: 'Shop staff greet you with "Izvolite?" — "What can I get you?". Answer with what you want plus "molim".' }
          ],
          lessons: [
            {
              id: 'num1', title: 'One to five',
              items: [
                w('Jedan', 'One'),
                w('Dva', 'Two'),
                w('Tri', 'Three'),
                w('Četiri', 'Four'),
                w('Pet', 'Five'),
                s('Koliko košta?', 'How much is it?'),
                s('Dva, molim.', 'Two, please.')
              ]
            },
            {
              id: 'num2', title: 'Six to ten',
              items: [
                w('Šest', 'Six'),
                w('Sedam', 'Seven'),
                w('Osam', 'Eight'),
                w('Devet', 'Nine'),
                w('Deset', 'Ten'),
                w('Sto', 'A hundred', { enAlt: ['Hundred', 'One hundred'] }),
                s('Sto dinara.', 'A hundred dinars.')
              ],
              chat: chat('dragana', 'At the market', [
                say('dragana', 'Dobar dan! Izvolite?', 'Good day! What can I get you?'),
                you('Dobar dan! Koliko košta?', 'Good day! How much is it?', ['Laku noć!', 'Good night!', "You're shopping in the daytime."]),
                say('dragana', 'Sto dinara.', 'A hundred dinars.'),
                you('Dva, molim.', 'Two, please.', ['Ne razumem.', "I don't understand.", 'She told you the price — now say how many you want.']),
                say('dragana', 'Izvolite. Prijatno!', 'Here you go. Have a nice day!')
              ])
            }
          ]
        },

        {
          id: 'cafe', title: 'U kafiću', en: 'At the café', emoji: '☕', c: ['#FFF1CF', '#B97C22'],
          level: 1, focus: ['food', 'travel', 'everyday'],
          goal: 'Order drinks and toast like a local.',
          tips: [
            { h: 'Coffee culture', p: 'Going for coffee can last hours — it\'s about the company. "Domaća kafa" is strong home-made coffee, similar to Turkish coffee.' },
            { h: 'Živeli!', p: 'When you toast, say "Živeli!" (cheers, literally "may we live") and look everyone in the eye.' },
            { h: 'Kafa → kafu', p: 'When you order something, many words change their ending: kafa → "jednu kafu", voda → "vodu". You\'ll pick it up by ear.' }
          ],
          lessons: [
            {
              id: 'cafe1', title: 'Ordering',
              items: [
                w('Kafa', 'Coffee'),
                w('Voda', 'Water'),
                w('Čaj', 'Tea'),
                w('Pivo', 'Beer'),
                s('Jednu kafu, molim.', 'One coffee, please.', { enAlt: ['A coffee please'] }),
                s('Račun, molim.', 'The bill, please.', { enAlt: ['The check please'] }),
                w('Živeli!', 'Cheers!')
              ],
              chat: chat('konobar', 'Ordering coffee', [
                say('konobar', 'Dobar dan! Izvolite?', 'Good day! What can I get you?'),
                you('Jednu kafu, molim.', 'One coffee, please.', ['Živeli!', 'Cheers!', "You haven't got a drink yet!"]),
                say('konobar', 'Još nešto?', 'Anything else?'),
                you('Ne, hvala.', 'No, thanks.', ['Laku noć.', 'Good night.', 'He asked if you want anything else.'])
              ])
            }
          ]
        }
      ]
    }
  ];

  window.Tara.course = C;
})();
