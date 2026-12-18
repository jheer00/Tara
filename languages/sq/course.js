/*
  Tara! — Albanian course (English → standard Albanian)

  Levels 1–3: the basics from zero (level 1), everyday life (level 2) and real conversations (level 3). Same structure as the Tagalog course — see the notes at the top of languages/tl/course.js for
  w(), s(), chat(), say() and you().

  polite: the ju version of a ti item · casual: the ti version of a ju item
  Cast: `elder` styles the avatar; `formal` says whether you speak to them with ju (it defaults to `elder`).

  After changing any Albanian text, run:  node tools/build_audio.mjs sq
  and check the course with:              node tools/check_course.mjs sq
*/
(function () {
  const { w, s, say, you, chat } = window.Tara.kit;

  const C = {};

  C.cast = {
    gjyshja: { name: 'Gjyshja Drita', role: 'your grandmother',            emoji: '👵', voice: 'f', elder: true, formal: false },
    gjyshi:  { name: 'Gjyshi Agim',   role: 'your grandfather',            emoji: '👴', voice: 'm', elder: true, formal: false },
    tezja:   { name: 'Teze Mira',     role: "your aunt (mum's sister)",     emoji: '👩', voice: 'f', elder: true, formal: false },
    arben:   { name: 'Arben',         role: 'your cousin',                 emoji: '🧑', voice: 'm', elder: false },
    elira:   { name: 'Elira',         role: 'a friend',                    emoji: '👩‍🦱', voice: 'f', elder: false },
    genti:   { name: 'Genti',         role: 'a new friend',                emoji: '🧑‍🦱', voice: 'm', elder: false },
    ilir:    { name: 'Ilir',          role: 'a market seller',             emoji: '👨‍🌾', voice: 'm', elder: true },
    dren:    { name: 'Dren',          role: 'your colleague',              emoji: '🧑‍💻', voice: 'm', elder: false },
    shefi:   { name: 'Zoti Gashi',    role: 'your boss',                   emoji: '👨‍💼', voice: 'm', elder: true },
    besa:    { name: 'Besa',          role: 'a waitress',                  emoji: '👩‍🍳', voice: 'f', elder: true },
    dritan:  { name: 'Dritan',        role: 'a hotel receptionist',        emoji: '🧔', voice: 'm', elder: true }
  };

  C.guide = {
    title: 'How to pronounce Albanian',
    tips: [
      { h: 'Read it as written', p: 'Albanian is spelled the way it sounds. Tap any 🔊 button to hear a real Albanian voice, and 🐢 to hear it slowly.' },
      { h: 'ë', p: 'ë is a soft "uh", like the "a" in "about". At the end of a word it is often barely heard: nënë ≈ "NUH-n".' },
      { h: 'ç and q', p: 'ç = "ch" as in "church". q = a softer "ch", close to the start of "cheese". In everyday speech many people say them the same.' },
      { h: 'xh, gj, sh, zh', p: 'xh = the "j" in "jam", gj = a softer "j", sh = "sh", zh = the "s" in "measure".' },
      { h: 'dh, th, ll, rr', p: 'dh = the "th" in "this", th = the "th" in "think". ll is a heavy, dark l; rr is a rolled r.' },
      { h: 'Standard and dialects', p: 'Tara! teaches standard Albanian. At home you may hear Gheg (north and Kosovo) or Tosk (south): "kam me shku" instead of "do të shkoj", and so on. Everyone understands the standard.' }
    ]
  };

  C.stages = [
    // ───────────────────────────── STAGE 1 ─────────────────────────────
    {
      id: 'a1', title: 'Bazat', en: 'The basics',
      about: 'Greetings, introducing yourself, family and numbers — Albanian from zero.',
      chapters: [
        {
          id: 'greet', title: 'Përshëndetje!', en: 'Greetings', emoji: '👋', c: ['#FFE9D6', '#E0855A'],
          level: 1, focus: ['everyday', 'family', 'travel'],
          goal: 'Greet people at any time of day, introduce yourself and be polite.',
          tips: [
            { h: 'Ti and ju', p: 'Say "ti" to family, friends and children. Say "ju" to strangers, older people you don\'t know well, in shops and at work — verbs then often end in -ni: Si je? → Si jeni? Some traditional families also use ju with grandparents or in-laws: follow what your family does.' },
            { h: "Ç'kemi?", p: 'The casual "What\'s up?", heard everywhere and especially in Kosovo. Answer "Mirë!" or "S\'ka keq" (not bad).' },
            { h: 'Mirë = good', p: 'Mirëmëngjes, mirëdita and mirëmbrëma are "good morning / day / evening" written as one word.' }
          ],
          lessons: [
            {
              id: 'greet1', title: 'Hello & goodbye',
              items: [
                w('Përshëndetje', 'Hello'),
                w('Mirëmëngjes', 'Good morning'),
                w('Mirëdita', 'Good afternoon / Hello', { enAlt: ['Good day'], note: 'The everyday polite hello for most of the day.' }),
                w('Mirëmbrëma', 'Good evening'),
                w('Natën e mirë', 'Good night'),
                w('Faleminderit', 'Thank you'),
                w('Mirupafshim', 'Goodbye', { note: 'Literally "may we see each other well".' }),
                w('Po', 'Yes', { note: 'Traditionally many Albanians shake their head for "yes" and nod for "no" — listen to the word, not the head!' }),
                w('Jo', 'No'),
                s('Faleminderit, mirupafshim!', 'Thank you, goodbye!')
              ],
              chat: chat('elira', 'Bumping into Elira', [
                say('elira', "Ç'kemi! Si je?", 'Hey! How are you?'),
                you('Mirë, faleminderit. Po ti?', 'Good, thanks. And you?', ['Mirupafshim!', 'Goodbye!', 'You just met — answer her!']),
                say('elira', 'Shumë mirë! Shihemi nesër!', 'Very good! See you tomorrow!'),
                you('Shihemi!', 'See you!', ['Mirëmëngjes!', 'Good morning!', "She's saying bye."])
              ])
            },
            {
              id: 'greet2', title: 'Nice to meet you',
              items: [
                w('Si je?', 'How are you?', { polite: 'Si jeni?' }),
                w('Po ti?', 'And you?', { polite: 'Po ju?' }),
                s('Si quhesh?', "What's your name?", { polite: 'Si quheni?' }),
                s('Unë quhem Ana.', 'My name is Ana.', { enAlt: ["I'm Ana", 'I am Ana'] }),
                w('Gëzohem!', 'Nice to meet you!'),
                w('Ju lutem', 'Please', { casual: 'Të lutem' }),
                w('Më falni', 'Sorry / Excuse me', { casual: 'Më fal' }),
                w("S'ka problem", 'No problem')
              ],
              chat: chat('dritan', 'At the hotel', [
                say('dritan', 'Mirëdita! Si quheni?', 'Good afternoon! What is your name?'),
                you('Mirëdita! Unë quhem Ana.', 'Good afternoon! My name is Ana.', ["Ç'kemi! Si je?", 'Hey! How are you?', "He's a receptionist you've just met — keep it polite."]),
                say('dritan', 'Gëzohem! Urdhëroni çelësin.', 'Nice to meet you! Here is your key.'),
                you('Faleminderit shumë!', 'Thank you very much!', ["S'ka problem.", 'No problem.', "He's helping you — thank him."])
              ])
            }
          ]
        },

        {
          id: 'me', title: 'Rreth meje', en: 'About me', emoji: '🙋', c: ['#DFEBFA', '#5A88CF'],
          level: 1, focus: ['family', 'everyday', 'travel'],
          goal: 'Introduce yourself and say that you are learning Albanian.',
          tips: [
            { h: 'Unë quhem', p: '"Unë quhem Ana" literally means "I am called Ana". "Unë jam Ana" (I am Ana) works too.' },
            { h: 'Ngadalë!', p: '"Ngadalë, ju lutem" — slowly, please. People are delighted when someone learns Albanian, and happy to slow down.' }
          ],
          lessons: [
            {
              id: 'me1', title: 'Where are you from?',
              items: [
                s('Nga je?', 'Where are you from?', { polite: 'Nga jeni?' }),
                s('Ku jeton?', 'Where do you live?', { polite: 'Ku jetoni?' }),
                s('Jetoj jashtë shtetit.', 'I live abroad.', { enAlt: ['I live in another country'] }),
                w('Shok', 'Friend (male)', { enAlt: ['Friend'], note: 'A female friend is "shoqe". My friend = "shoku im" / "shoqja ime".' }),
                s('Ky është shoku im.', 'This is my friend.')
              ],
              chat: chat('genti', 'Meeting Genti', [
                say('genti', 'Përshëndetje! Unë jam Genti. Si quhesh?', "Hi! I'm Genti. What's your name?"),
                you('Unë quhem Ana. Gëzohem!', 'My name is Ana. Nice to meet you!', ['Mirupafshim!', 'Goodbye!', 'He asked your name!']),
                say('genti', 'Gëzohem! Nga je?', 'Nice to meet you! Where are you from?'),
                you('Jetoj jashtë shtetit. Po ti?', 'I live abroad. And you?', ['Mirë, faleminderit.', 'Good, thanks.', "He asked where you're from."]),
                say('genti', 'Unë jam nga Tirana.', "I'm from Tirana.")
              ])
            },
            {
              id: 'me2', title: 'Learning Albanian',
              items: [
                w('Pak', 'A little'),
                s('Po mësoj shqip.', "I'm learning Albanian."),
                s('Flas pak shqip.', 'I speak a little Albanian.'),
                s('Nuk e kuptoj.', "I don't understand.", { enAlt: ["I don't understand it"] }),
                s('Ngadalë, ju lutem.', 'Slowly, please.', { casual: 'Ngadalë, të lutem.' }),
                s('Edhe një herë, ju lutem.', 'Once more, please.', { casual: 'Edhe një herë, të lutem.', enAlt: ['Again please', 'One more time please'] }),
                s('A flisni anglisht?', 'Do you speak English?', { casual: 'A flet anglisht?' })
              ],
              chat: chat('gjyshi', 'Chatting with Gjyshi', [
                say('gjyshi', 'A flet shqip?', 'Do you speak Albanian?'),
                you('Pak. Po mësoj shqip.', "A little. I'm learning Albanian.", ['Natën e mirë.', 'Good night.', 'He asked if you speak Albanian.']),
                say('gjyshi', 'Të lumtë! Shumë mirë!', 'Well done! Very good!'),
                you('Faleminderit, gjysh!', 'Thank you, Grandpa!', ['Faleminderit, zotëri!', 'Thank you, sir!', 'He\'s your grandpa — "gjysh" and ti.'])
              ])
            }
          ]
        },

        {
          id: 'family', title: 'Familja ime', en: 'My family', emoji: '👨‍👩‍👧‍👦', c: ['#FBE3E0', '#D16E68'],
          level: 1, focus: ['family'],
          goal: 'Name your close family and talk about brothers and sisters.',
          tips: [
            { h: 'Ky and kjo', p: '"Ky" = this (a man or boy), "kjo" = this (a woman or girl). "Im" and "ime" (my) follow the same rule: ky është vëllai im, kjo është motra ime.' },
            { h: '"The" goes at the end', p: 'vëlla = brother, vëllai = the brother. gjyshe = grandmother, gjyshja = the grandmother. When you call her: "Gjyshe!"' },
            { h: 'At home', p: 'Most families say "mami" and "babi" rather than nëna and babai.' }
          ],
          lessons: [
            {
              id: 'family1', title: 'My family',
              items: [
                w('Nëna', 'Mother', { enAlt: ['Mum', 'Mom', 'The mother'], note: 'At home most people say "mami".' }),
                w('Babai', 'Father', { enAlt: ['Dad', 'The father'], note: 'At home: "babi".' }),
                w('Vëllai', 'Brother', { enAlt: ['The brother'] }),
                w('Motra', 'Sister', { enAlt: ['The sister'] }),
                w('Gjyshja', 'Grandmother', { enAlt: ['Grandma', 'The grandmother'] }),
                w('Gjyshi', 'Grandfather', { enAlt: ['Grandpa', 'The grandfather'] }),
                w('Djali', 'Son / Boy', { enAlt: ['The son', 'The boy', 'Son', 'Boy'] }),
                w('Vajza', 'Daughter / Girl', { enAlt: ['The daughter', 'The girl', 'Daughter', 'Girl'] }),
                s('Kjo është nëna ime.', 'This is my mother.', { enAlt: ['This is my mum', 'This is my mom'] }),
                s('Ky është vëllai im.', 'This is my brother.')
              ],
              chat: chat('gjyshja', 'Photos with Gjyshja', [
                say('gjyshja', 'Kush është ky në foto?', 'Who is this in the photo?'),
                you('Ky është vëllai im.', 'This is my brother.', ['Kjo është vëllai im.', 'This is my brother.', 'Vëllai is a man, so it\'s "ky… im". "Kjo… ime" is for women.']),
                say('gjyshja', 'Sa i bukur! Po kjo kush është?', 'How handsome! And who is this?'),
                you('Kjo është motra ime.', 'This is my sister.', ['Mirupafshim!', 'Goodbye!', 'She asked who is in the photo.']),
                say('gjyshja', 'Sa e bukur!', 'How pretty!')
              ])
            },
            {
              id: 'family2', title: 'Brothers & sisters',
              items: [
                w('Familja', 'The family', { enAlt: ['Family'] }),
                s('Sa vëllezër e motra ke?', 'How many brothers and sisters do you have?', { polite: 'Sa vëllezër e motra keni?' }),
                s('Kam një vëlla dhe një motër.', 'I have a brother and a sister.'),
                s('Nuk kam vëllezër.', "I don't have any brothers.", { enAlt: ['I have no brothers'] }),
                w('Të dua', 'I love you'),
                s('Të dua shumë, gjyshe!', 'I love you so much, Grandma!', { enAlt: ['I love you very much Grandma'] })
              ],
              chat: chat('genti', 'Talking about family', [
                say('genti', 'Sa vëllezër e motra ke?', 'How many brothers and sisters do you have?'),
                you('Kam një vëlla dhe një motër.', 'I have a brother and a sister.', ['Të dua.', 'I love you.', 'A bit much for a new friend!']),
                say('genti', 'Unë nuk kam vëllezër, kam vetëm një motër.', "I don't have any brothers, I only have one sister.")
              ])
            }
          ]
        },

        {
          id: 'num', title: 'Numrat', en: 'Numbers', emoji: '🔢', c: ['#FBE3ED', '#C8648F'],
          level: 1, focus: ['travel', 'everyday'],
          goal: 'Count to ten, ask prices and ages.',
          tips: [
            { h: 'Lek and euro', p: 'Albania pays in lek ("njëqind lekë" = 100 lek). Kosovo and Montenegro use the euro.' },
            { h: 'Sa?', p: '"Sa" means "how much / how many": Sa kushton? (How much is it?) Sa vjeç je? (How old are you?)' }
          ],
          lessons: [
            {
              id: 'num1', title: 'One to five',
              items: [
                w('Një', 'One'),
                w('Dy', 'Two'),
                w('Tre', 'Three', { alt: ['Tri'], note: 'With feminine words it is "tri": tri motra (three sisters).' }),
                w('Katër', 'Four'),
                w('Pesë', 'Five'),
                s('Dy kafe, ju lutem.', 'Two coffees, please.'),
                s('Sa vjeç je?', 'How old are you?', { polite: 'Sa vjeç jeni?' })
              ]
            },
            {
              id: 'num2', title: 'Six to ten',
              items: [
                w('Gjashtë', 'Six'),
                w('Shtatë', 'Seven'),
                w('Tetë', 'Eight'),
                w('Nëntë', 'Nine'),
                w('Dhjetë', 'Ten'),
                w('Njëqind', 'A hundred', { enAlt: ['Hundred', 'One hundred'] }),
                s('Njëqind lekë.', 'A hundred lek.')
              ],
              chat: chat('ilir', 'At the market', [
                say('ilir', 'Mirëdita! Urdhëroni?', 'Hello! What can I get you?'),
                you('Mirëdita! Sa kushton?', 'Hello! How much is it?', ['Natën e mirë!', 'Good night!', "You're shopping in the daytime."]),
                say('ilir', 'Njëqind lekë.', 'A hundred lek.'),
                you('Dy, ju lutem.', 'Two, please.', ['Nuk e kuptoj.', "I don't understand.", 'He told you the price — now say how many.']),
                say('ilir', 'Urdhëroni. Faleminderit!', 'Here you go. Thank you!')
              ])
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 2 ─────────────────────────────
    {
      id: 'a2', title: 'Jeta e përditshme', en: 'Everyday life',
      about: 'Family, food and hospitality, feelings and travel.',
      chapters: [
        {
          id: 'relatives', title: 'Të afërmit', en: 'Relatives & visits', emoji: '🏡', c: ['#FDEDD8', '#C47A30'],
          level: 2, focus: ['family'],
          goal: 'Talk about aunts, uncles and cousins, and visit Gjyshja.',
          tips: [
            { h: 'Every aunt has her own word', p: 'teze = mum\'s sister, hallë = dad\'s sister, dajë = mum\'s brother, xhaxha = dad\'s brother. You often call them by the title alone: "Teze!", "Daja!"' },
            { h: 'Visiting', p: 'The host says "Mirë se erdhe!" (welcome) and the guest answers "Mirë se të gjeta!" (glad to find you well). Then come coffee, sweets and many questions about everyone\'s health.' }
          ],
          lessons: [
            {
              id: 'relatives1', title: 'Aunts, uncles, cousins',
              items: [
                w('Tezja', "Aunt (mum's sister)", { enAlt: ['Aunt'] }),
                w('Halla', "Aunt (dad's sister)", { enAlt: ['Aunt'] }),
                w('Daja', "Uncle (mum's brother)", { enAlt: ['Uncle'] }),
                w('Xhaxhai', "Uncle (dad's brother)", { enAlt: ['Uncle'] }),
                w('Kushëriri', 'Cousin (male)', { enAlt: ['Cousin'], note: 'A female cousin is "kushërira".' }),
                s('Si janë në shtëpi?', 'How is everyone at home?'),
                s('Të gjithë mirë, faleminderit!', "Everyone's fine, thanks!"),
                s('Të fala nga gjyshja!', 'Grandma says hi!', { enAlt: ['Greetings from Grandma'] })
              ],
              chat: chat('arben', 'Catching up with Arben', [
                say('arben', 'Si janë në shtëpi?', 'How is everyone at home?'),
                you('Të gjithë mirë, faleminderit!', "Everyone's fine, thanks!", ['Unë quhem Ana.', 'My name is Ana.', "He knows you — he's asking about your family."]),
                say('arben', 'Po gjyshja si është?', "And how's Grandma?"),
                you('Mirë është. Të fala nga gjyshja!', "She's well. Grandma says hi!", ['Mirupafshim!', 'Goodbye!', 'Tell him how Grandma is.'])
              ])
            },
            {
              id: 'relatives2', title: 'Visiting family',
              items: [
                w('Mirë se erdhe!', 'Welcome!', { polite: 'Mirë se erdhët!', note: 'What the host says. "Erdhët" is for several people, or to be polite.' }),
                w('Mirë se të gjeta!', 'Glad to find you well!', { polite: 'Mirë se ju gjeta!', note: 'The guest\'s answer to "mirë se erdhe".' }),
                w('Urdhëro!', 'Please, go ahead / Here you go', { polite: 'Urdhëroni!' }),
                w('Ulu!', 'Sit down!', { polite: 'Uluni!' }),
                s('Më ka marrë malli për ty.', "I've missed you.", { note: 'Literally "longing has taken me for you".' }),
                s('Si jeni me shëndet?', 'How is your health?', { note: 'A caring question that elders love to hear.' })
              ],
              chat: chat('gjyshja', "At Gjyshja's door", [
                say('gjyshja', 'Oh, mirë se erdhe, shpirt!', 'Oh, welcome, my dear!'),
                you('Mirë se të gjeta, gjyshe!', 'Glad to find you well, Grandma!', ['Mirupafshim, gjyshe!', 'Goodbye, Grandma!', 'You just arrived!']),
                say('gjyshja', 'Urdhëro, ulu! Si je?', 'Come in, sit down! How are you?'),
                you('Mirë jam. Më ka marrë malli për ty!', "I'm good. I've missed you!", ['Më falni, zonjë.', 'Excuse me, madam.', "Far too formal — she's your gjyshe!"]),
                say('gjyshja', 'Edhe mua, shpirt!', 'Me too, my dear!')
              ])
            }
          ]
        },

        {
          id: 'food', title: 'Ushqim e mikpritje', en: 'Food & hospitality', emoji: '🍲', c: ['#FFF1CF', '#B97C22'],
          level: 2, focus: ['food', 'family', 'travel'],
          goal: 'Enjoy a family meal, and order in a café.',
          tips: [
            { h: 'The guest is sacred', p: 'Albanian hospitality (mikpritja) is famous. Expect coffee, raki and food the moment you arrive. Refusing everything can seem rude — take at least a little.' },
            { h: 'Ju bëftë mirë!', p: 'Said before or during a meal, like "bon appétit". To one person you know well: "T\'u bëftë mirë!"' }
          ],
          lessons: [
            {
              id: 'food1', title: 'At the table',
              items: [
                w('Ju bëftë mirë!', 'Enjoy your meal!', { casual: "T'u bëftë mirë!" }),
                s('Shumë e shijshme!', 'Very tasty!', { enAlt: ['Delicious'] }),
                w('Edhe pak?', 'A bit more?'),
                s('Jo, faleminderit, jam ngopur.', "No thanks, I'm full."),
                w('Gëzuar!', 'Cheers!'),
                w('Bukë', 'Bread'),
                w('Ujë', 'Water')
              ],
              chat: chat('tezja', "Lunch at Teze Mira's", [
                say('tezja', 'Urdhëro, ha! Ju bëftë mirë!', 'Go on, eat! Enjoy your meal!'),
                you('Faleminderit! Shumë e shijshme!', 'Thank you! Very tasty!', ['Më falni!', 'Excuse me!', 'Compliment her cooking!']),
                say('tezja', 'Edhe pak?', 'A bit more?'),
                you('Jo, faleminderit, jam ngopur.', "No thanks, I'm full.", ['Gëzuar!', 'Cheers!', 'She offered you more food.']),
                say('tezja', "Ah, ha edhe pak, s'ke ngrënë asgjë!", "Oh, eat a bit more, you haven't eaten anything!")
              ])
            },
            {
              id: 'food2', title: 'In a café',
              items: [
                s('Një kafe, ju lutem.', 'A coffee, please.', { enAlt: ['One coffee please'] }),
                s('Një ujë pa gaz.', 'A still water.', { enAlt: ['A water without gas', 'Still water'] }),
                w('Menyja', 'The menu', { enAlt: ['Menu'] }),
                s('Çfarë na rekomandoni?', 'What do you recommend?'),
                s('Sa kushton?', 'How much is it?', { enAlt: ['How much does it cost'] }),
                s('Llogarinë, ju lutem.', 'The bill, please.', { enAlt: ['The check please'] })
              ],
              chat: chat('besa', 'Ordering', [
                say('besa', 'Mirëdita! Çfarë dëshironi?', 'Hello! What would you like?'),
                you('Një kafe, ju lutem.', 'A coffee, please.', ['Gëzuar!', 'Cheers!', 'Order first!']),
                say('besa', 'Diçka tjetër?', 'Anything else?'),
                you('Një ujë pa gaz.', 'A still water.', ['Llogarinë, ju lutem.', 'The bill, please.', "You haven't had anything yet!"])
              ])
            }
          ]
        },

        {
          id: 'feel', title: 'Ndjenjat', en: 'Feelings & reactions', emoji: '😊', c: ['#DFF2E5', '#4A9A68'],
          level: 2, focus: ['everyday', 'family'],
          goal: 'React naturally to good and bad news.',
          tips: [
            { h: 'Më vjen…', p: '"Më vjen mirë" (I\'m glad) and "më vjen keq" (I\'m sorry) literally mean "it comes to me well / badly".' },
            { h: 'Pa merak', p: '"Pa merak!" (no worries) uses "merak", a word from Turkish. Everyday Albanian has many of them.' }
          ],
          lessons: [
            {
              id: 'feel1', title: 'Good news, bad news',
              items: [
                w('Më vjen mirë', "I'm glad"),
                w('Më vjen keq', "I'm sorry", { enAlt: ["I'm sorry to hear that"] }),
                w('Urime!', 'Congratulations!'),
                w('Sa mirë!', 'How nice!'),
                w('Vërtet?', 'Really?'),
                w('Pa merak!', 'No worries!'),
                s('Mos u mërzit!', "Don't be upset!", { polite: 'Mos u mërzitni!', enAlt: ["Don't worry"] }),
                s('Kam shumë punë.', 'I have a lot of work.')
              ],
              chat: chat('elira', "Elira's news", [
                say('elira', 'Kam një lajm: u fejova!', 'I have news: I got engaged!'),
                you('Urime! Sa mirë!', 'Congratulations! How nice!', ['Më vjen keq.', "I'm sorry.", "It's good news!"]),
                say('elira', 'Faleminderit! Po ti, si je?', 'Thanks! And you, how are you?'),
                you('Mirë, por kam shumë punë.', 'Good, but I have a lot of work.', ['Pa merak!', 'No worries!', 'She asked how you are.']),
                say('elira', 'Mos u mërzit, do të kalojë!', "Don't worry, it'll pass!")
              ])
            }
          ]
        },

        {
          id: 'travel', title: 'Udhëtim', en: 'Travel', emoji: '✈️', c: ['#DCF1EC', '#3D9784'],
          level: 2, focus: ['travel'],
          goal: 'Find your way, buy tickets and book a room.',
          tips: [
            { h: 'Directions', p: 'majtas = left, djathtas = right, drejt = straight on. People often give directions by landmarks instead: "te sheshi" (at the square), "pas xhamisë" (behind the mosque).' },
            { h: 'Furgon', p: 'Between towns in Albania, minibuses called "furgon" are often quicker than buses. Ask where they leave from: "Ku nisen furgonat?"' }
          ],
          lessons: [
            {
              id: 'travel1', title: 'Getting around',
              items: [
                w('Majtas', 'Left', { enAlt: ['On the left'] }),
                w('Djathtas', 'Right', { enAlt: ['On the right'] }),
                w('Drejt', 'Straight on', { enAlt: ['Straight'] }),
                w('Afër', 'Near', { enAlt: ['Close'] }),
                w('Larg', 'Far'),
                s('Ku është stacioni i autobusit?', 'Where is the bus station?'),
                s('A është larg?', 'Is it far?'),
                s('Sa kushton bileta?', 'How much is the ticket?')
              ],
              chat: chat('dritan', 'Asking the way', [
                say('dritan', "Si mund t'ju ndihmoj?", 'How can I help you?'),
                you('Ku është stacioni i autobusit?', 'Where is the bus station?', ['Gëzuar!', 'Cheers!', 'Ask your question!']),
                say('dritan', 'Drejt, pastaj majtas.', 'Straight on, then left.'),
                you('A është larg?', 'Is it far?', ['Mirë se erdhe!', 'Welcome!', "That's what a host says."]),
                say('dritan', 'Jo, është afër. Pesë minuta në këmbë.', "No, it's close. Five minutes on foot.")
              ])
            },
            {
              id: 'travel2', title: 'Booking',
              items: [
                s('A keni një dhomë të lirë?', 'Do you have a free room?', { enAlt: ['Do you have a room available'] }),
                s('Për dy netë.', 'For two nights.'),
                w('Mëngjesi', 'Breakfast', { enAlt: ['The breakfast'] }),
                s('A përfshihet mëngjesi?', 'Is breakfast included?'),
                s('Dua të rezervoj një tavolinë.', "I'd like to book a table.", { enAlt: ['I want to book a table', 'I want to reserve a table'] }),
                s('Në cilën orë?', 'At what time?')
              ],
              chat: chat('dritan', 'Checking in', [
                say('dritan', 'Mirëmbrëma! Urdhëroni?', 'Good evening! How can I help?'),
                you('A keni një dhomë të lirë?', 'Do you have a free room?', ['Llogarinë, ju lutem.', 'The bill, please.', "You haven't even stayed yet!"]),
                say('dritan', 'Po. Për sa netë?', 'Yes. For how many nights?'),
                you('Për dy netë.', 'For two nights.', ['Në cilën orë?', 'At what time?', 'He asked how many nights.']),
                say('dritan', 'Shumë mirë. Mëngjesi përfshihet.', 'Very good. Breakfast is included.')
              ])
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 3 ─────────────────────────────
    {
      id: 'a3', title: 'Biseda', en: 'Real conversations',
      about: 'Talk about what happened and what you will do, share opinions and handle work.',
      chapters: [
        {
          id: 'talk', title: 'Çfarë bëre?', en: 'What did you do?', emoji: '🗓️', c: ['#E9E4FA', '#7F6DCB'],
          level: 3, focus: ['everyday', 'family'],
          goal: 'Tell people what you did and ask about their weekend.',
          tips: [
            { h: 'The past tense', p: 'For finished actions Albanian uses the simple past: shkoj (I go) → shkova (I went), bëj → bëra, shoh → pashë. The "ti" form ends in -e: shkove, bëre. For "I was" people usually say "isha".' },
            { h: 'Te = at someone\'s place', p: '"Te gjyshja" = at Grandma\'s. "Shkova te shoku" = I went to my friend\'s.' }
          ],
          lessons: [
            {
              id: 'talk1', title: 'Your weekend',
              items: [
                s('Si e kalove fundjavën?', 'How was your weekend?', { polite: 'Si e kaluat fundjavën?' }),
                s('E kalova shumë mirë.', 'I had a great time.', { enAlt: ['I had a very good time'] }),
                s('Çfarë bëre në fundjavë?', 'What did you do at the weekend?', { polite: 'Çfarë bëtë në fundjavë?', enAlt: ['What did you do on the weekend'] }),
                s('Isha te gjyshja.', "I was at Grandma's."),
                s('Dolëm për darkë.', 'We went out for dinner.'),
                s('Pashë një film.', 'I watched a film.', { enAlt: ['I saw a movie', 'I watched a movie', 'I saw a film'] }),
                s('Fjeta shumë.', 'I slept a lot.')
              ],
              chat: chat('arben', 'Monday morning', [
                say('arben', "Ç'kemi! Si e kalove fundjavën?", 'Hey! How was your weekend?'),
                you('E kalova shumë mirë. Isha te gjyshja.', "I had a great time. I was at Grandma's.", ['Gëzohem!', 'Nice to meet you!', 'You already know Arben!']),
                say('arben', 'Sa mirë! Çfarë bëtë?', 'How nice! What did you do?'),
                you('Dolëm për darkë.', 'We went out for dinner.', ['Dua të rezervoj një tavolinë.', "I'd like to book a table.", 'He asked what you did — use the past.']),
                say('arben', 'Bukur! Unë fjeta gjithë fundjavën.', 'Nice! I slept the whole weekend.')
              ])
            },
            {
              id: 'talk2', title: 'Telling a story',
              items: [
                w('Dje', 'Yesterday'),
                w('Pastaj', 'Then / After that', { enAlt: ['Then', 'After that'] }),
                w('Më në fund', 'Finally', { enAlt: ['At last'] }),
                s('Dje shkova në punë.', 'Yesterday I went to work.', { enAlt: ['I went to work yesterday'] }),
                s('Ku ishe?', 'Where were you?', { polite: 'Ku ishit?' }),
                s('U takova me shokët.', 'I met up with friends.', { enAlt: ['I met my friends', 'I met with friends'] }),
                s('Pastaj shkuam në shtëpi.', 'Then we went home.'),
                s('Më pëlqeu shumë.', 'I liked it a lot.', { enAlt: ['I really liked it'] })
              ],
              chat: chat('gjyshja', 'Telling Gjyshja', [
                say('gjyshja', 'Ku ishe dje, shpirt?', 'Where were you yesterday, dear?'),
                you('U takova me shokët.', 'I met up with friends.', ['Më falni, ku ishit?', 'Excuse me, where were you?', "She's asking about you — and she's your gjyshe, so no ju."]),
                say('gjyshja', 'Po pastaj?', 'And then?'),
                you('Pastaj shkuam në shtëpi.', 'Then we went home.', ['Dje shkova në punë.', 'Yesterday I went to work.', "That doesn't follow — you were out with friends."]),
                say('gjyshja', 'Mirë bëre. Më pëlqen kur argëtohesh.', 'Good for you. I like it when you have fun.')
              ])
            }
          ]
        },

        {
          id: 'plans', title: 'Planet', en: 'Making plans', emoji: '📅', c: ['#DAF0F2', '#3C95A3'],
          level: 3, focus: ['everyday', 'family', 'travel'],
          goal: 'Talk about what you will do and arrange to meet.',
          tips: [
            { h: 'Do të = will', p: 'Put "do të" before the verb for the future: do të shkoj (I will go), do të vij (I will come). In speech it often shrinks to "do t\'": do t\'ju telefonoj.' },
            { h: 'Gheg future', p: 'In Kosovo and northern Albania you\'ll also hear "kam me shku" for "I will go". Both are understood everywhere.' }
          ],
          lessons: [
            {
              id: 'plans1', title: 'This weekend',
              items: [
                w('Nesër', 'Tomorrow'),
                w('Pasnesër', 'The day after tomorrow'),
                s('Çfarë do të bësh nesër?', 'What will you do tomorrow?', { polite: 'Çfarë do të bëni nesër?', enAlt: ['What are you doing tomorrow'] }),
                s('Do të shkoj te gjyshja.', "I'll go to Grandma's.", { enAlt: ["I will go to Grandma's", "I'm going to Grandma's"] }),
                s('Do të vij më vonë.', "I'll come later.", { enAlt: ['I will come later'] }),
                s('A do të vish me ne?', 'Will you come with us?', { polite: 'A do të vini me ne?' }),
                s('Nuk e di ende.', "I don't know yet."),
                s('Le të takohemi në orën tetë.', "Let's meet at eight.")
              ],
              chat: chat('elira', 'Making plans', [
                say('elira', 'Çfarë do të bësh të shtunën?', 'What are you doing on Saturday?'),
                you('Nuk e di ende. Pse?', "I don't know yet. Why?", ['Dolëm për darkë.', 'We went out for dinner.', "She's asking about Saturday — the future, not the past."]),
                say('elira', 'Do të dalim për darkë. A do të vish me ne?', "We're going out for dinner. Will you come with us?"),
                you('Po, patjetër! Në cilën orë?', 'Yes, of course! At what time?', ['A do të vini me ne?', 'Will you come with us?', 'She just asked you that!']),
                say('elira', 'Le të takohemi në orën tetë.', "Let's meet at eight.")
              ])
            }
          ]
        },

        {
          id: 'opinion', title: 'Mendimi im', en: 'My opinion', emoji: '💭', c: ['#F5E3F0', '#B06C9F'],
          level: 3, focus: ['everyday', 'work'],
          goal: 'Agree, disagree and say what you think.',
          tips: [
            { h: 'Agreeing', p: '"Jam dakord" (I agree) comes from French "d\'accord". "Ke të drejtë" — you\'re right — literally means "you have the right".' },
            { h: 'Softening', p: 'Albanians discuss politics and football with passion. "Varet" (it depends) and "ndoshta" (maybe) help you stay out of trouble.' }
          ],
          lessons: [
            {
              id: 'opinion1', title: 'What do you think?',
              items: [
                w('Varet', 'It depends'),
                w('Ndoshta', 'Maybe', { enAlt: ['Perhaps'] }),
                s('Jam dakord.', 'I agree.'),
                s('Nuk jam dakord.', "I don't agree.", { enAlt: ['I disagree'] }),
                s('Mendoj se ke të drejtë.', "I think you're right.", { polite: 'Mendoj se keni të drejtë.' }),
                s('Për mendimin tim, është shtrenjtë.', "In my opinion, it's expensive."),
                s('Më pëlqen shumë.', 'I like it a lot.', { enAlt: ['I really like it'] }),
                s('Nuk më pëlqen fare.', "I don't like it at all.")
              ],
              chat: chat('elira', 'The new café', [
                say('elira', 'Kjo kafene e re është shumë e mirë!', 'This new café is really good!'),
                you('Jam dakord, më pëlqen shumë.', 'I agree, I like it a lot.', ['Më vjen keq.', "I'm sorry.", "She's praising the café — agree or disagree!"]),
                say('elira', 'Por kafeja është pak shtrenjtë, apo jo?', "But the coffee is a bit expensive, isn't it?"),
                you('Ke të drejtë.', "You're right.", ['Keni të drejtë, zonjë.', "You're right, madam.", 'Far too formal for a friend.'])
              ])
            }
          ]
        },

        {
          id: 'work', title: 'Në punë', en: 'At work', emoji: '💼', c: ['#E4E9F2', '#5C7093'],
          level: 3, focus: ['work'],
          goal: 'Talk about your job and speak politely with your boss.',
          tips: [
            { h: 'Ju at work', p: 'Use ju with your boss, clients and anyone you don\'t know well. Colleagues your age usually switch to ti once you know each other.' },
            { h: 'Zoti and zonja', p: '"Zoti Gashi" = Mr Gashi, "zonja Berisha" = Mrs Berisha — the polite way to address people at work.' }
          ],
          lessons: [
            {
              id: 'work1', title: 'Your job',
              items: [
                s('Ku punon?', 'Where do you work?', { polite: 'Ku punoni?' }),
                s('Punoj në një zyrë.', 'I work in an office.'),
                w('Kolegu', 'The colleague', { enAlt: ['Colleague'], note: 'A female colleague is "kolegia".' }),
                w('Shefi', 'The boss', { enAlt: ['Boss'] }),
                w('Takim', 'Meeting', { enAlt: ['A meeting'] }),
                s('Kam një takim në orën dy.', 'I have a meeting at two.'),
                s('Sot punoj nga shtëpia.', "Today I'm working from home.", { enAlt: ['Today I work from home'] }),
                s('Jam me pushime.', "I'm on holiday.", { enAlt: ["I'm on vacation"] })
              ],
              chat: chat('dren', 'Coffee break', [
                say('dren', 'Si je? Ke shumë punë sot?', 'How are you? Lots of work today?'),
                you('Po, kam një takim në orën dy.', 'Yes, I have a meeting at two.', ['Jam me pushime.', "I'm on holiday.", "You're at work — you're not on holiday!"]),
                say('dren', 'Me shefin?', 'With the boss?'),
                you('Po. Pastaj punoj nga shtëpia.', "Yes. Then I'm working from home.", ['Mirë se erdhe!', 'Welcome!', "That's what a host says."])
              ])
            },
            {
              id: 'work2', title: 'With your boss',
              items: [
                s('Mirëmëngjes, zoti Gashi.', 'Good morning, Mr Gashi.'),
                s('A keni pak kohë?', 'Do you have a moment?', { casual: 'A ke pak kohë?', enAlt: ['Do you have a little time'] }),
                w('Afati', 'The deadline', { enAlt: ['Deadline'] }),
                s('Do ta dërgoj sot.', "I'll send it today.", { enAlt: ['I will send it today'] }),
                s("Do t'ju telefonoj nesër.", "I'll call you tomorrow.", { casual: 'Do të të telefonoj nesër.', enAlt: ['I will call you tomorrow'] }),
                s('Më falni për vonesën.', 'Sorry for the delay.', { casual: 'Më fal për vonesën.' })
              ],
              chat: chat('shefi', 'A word with the boss', [
                say('shefi', 'Mirëmëngjes! A e mbarove raportin?', 'Good morning! Did you finish the report?'),
                you('Ende jo. Do ta dërgoj sot.', "Not yet. I'll send it today.", ['Gëzuar!', 'Cheers!', 'Not the time for a toast!']),
                say('shefi', 'Mirë. Afati është nesër.', 'Good. The deadline is tomorrow.'),
                you('Në rregull, zoti Gashi. Më falni për vonesën.', 'All right, Mr Gashi. Sorry for the delay.', ['Pa merak, Gashi!', 'No worries, Gashi!', 'Too casual for your boss — use "zoti" and polite words.'])
              ])
            }
          ]
        }
      ]
    }
  ];

  window.Tara.course = C;
})();
