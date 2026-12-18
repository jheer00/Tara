/*
  Tara! — Tagalog course (English → Tagalog)

  Structure:  stages → chapters → lessons → items (+ an optional conversation per lesson)

  Each chapter has a level (1–4) and the learning goals it serves (focus), used to build each learner's plan;
  see LEVELS and FOCUSES in kit.js.

  w(tagalog, english, extras)  a word or short phrase: new-word card, multiple choice, listening, matching, typing
  s(tagalog, english, extras)  a sentence: word-tile building (both directions)
  extras:
    polite: the respectful version (po / opo / kayo) of a casual item
    casual: the casual version of a respectful item
    alt:    other accepted Tagalog spellings      enAlt: other accepted English answers
    note:   tip shown when the item is introduced  say:   text for the voice, if different from what is shown

  chat(partner, title, lines):  a conversation. Lines are:
    say(who, tagalog, english)                     the other person speaks
    you(tagalog, english, [wrongTl, wrongEn, why], ...)   your turn: pick the right reply

  The helpers come from languages/kit.js. Settings (voices, po & opo rules, greetings) are in language.js.
  After changing any Tagalog text, run:  node tools/build_audio.mjs tl   (makes the voice files)
  and check the course with:              node tools/check_course.mjs tl
  Item ids come from the Tagalog text, so editing it resets progress for that item only.
*/
(function () {
  const { w, s, say, you, chat } = window.Tara.kit;

  const C = {};

  C.cast = {
    lola:  { name: 'Lola Nena', role: 'your grandmother',      emoji: '👵🏽', voice: 'f', elder: true },
    lolo:  { name: 'Lolo Ben',  role: 'your grandfather',      emoji: '👴🏽', voice: 'm', elder: true },
    tita:  { name: 'Tita Joy',  role: 'your aunt',             emoji: '👩🏽', voice: 'f', elder: true },
    tito:  { name: 'Tito Boy',  role: 'your uncle',            emoji: '👨🏽', voice: 'm', elder: true },
    migs:  { name: 'Migs',      role: 'your cousin, same age', emoji: '🧑🏽', voice: 'm', elder: false },
    bea:   { name: 'Bea',       role: 'your younger cousin',   emoji: '👧🏽', voice: 'f', elder: false },
    rosa:  { name: 'Aling Rosa', role: 'fruit vendor',         emoji: '👩🏽‍🌾', voice: 'f', elder: true },
    kuya:  { name: 'Kuya Jun',  role: 'jeepney driver',        emoji: '🧔🏽', voice: 'm', elder: true },
    ate:   { name: 'Ate Liza',  role: 'restaurant server',     emoji: '👩🏽‍🍳', voice: 'f', elder: true },
    ana:   { name: "Ma'am Ana", role: 'your boss',             emoji: '👩🏽‍💼', voice: 'f', elder: true },
    paolo: { name: 'Paolo',     role: 'your co-worker',        emoji: '🧑🏽‍💻', voice: 'm', elder: false }
  };

  C.guide = {
    title: 'How to pronounce Tagalog',
    tips: [
      { h: 'Read it like it is written', p: 'Tagalog is spelled the way it sounds. Every letter is pronounced — no silent letters. Tap any 🔊 button to hear a real Filipino voice, and 🐢 to hear it slowly.' },
      { h: 'Vowels', p: 'a = "ah", e = "eh", i = "ee", o = "oh", u = "oo". Like Spanish or Italian.' },
      { h: 'The "ng" sound', p: 'ng sounds like the end of "sing" — even at the start of a word, as in ngayon (now). The little word "ng" on its own is said "nang".' },
      { h: 'mga = "ma-NGA"', p: 'mga makes things plural: mga anak = children. It is always said "ma-nga".' },
      { h: 'ay and aw', p: 'ay sounds like "eye" (bahay = ba-HAI, house). aw sounds like "ow" (ikaw = ee-KOW, you).' },
      { h: 'Copy the voice', p: 'Say every new word out loud after the voice. Your relatives will notice the difference!' }
    ]
  };

  C.stages = [
    // ───────────────────────────── STAGE 1 ─────────────────────────────
    {
      id: 's1', title: 'Unang Hakbang', en: 'First steps',
      about: 'Greet people, show respect with po & opo, and introduce yourself.',
      chapters: [
        {
          id: 'greet', title: 'Kumusta!', en: 'Greetings', emoji: '👋', c: ['#FFE9D6', '#E0855A'],
          level: 1, focus: ['everyday', 'family', 'travel'],
          goal: 'Greet anyone, any time of day, and say goodbye.',
          tips: [
            { h: 'Kumusta = hi + how are you', p: 'Kumusta works as "hello" and as "how are you?". People reply "Mabuti naman" (I\'m good) or "Okay lang" (I\'m okay).' },
            { h: 'Maganda = beautiful', p: '"Magandang umaga" literally means "beautiful morning". The -ng links maganda to the next word.' },
            { h: 'Bye, the Filipino way', p: '"Paalam" is formal and rare in daily life. You\'ll hear "Sige!" (okay), "Ingat!" (take care) or simply "Bye!".' }
          ],
          lessons: [
            {
              id: 'greet1', title: 'Hi & bye',
              items: [
                w('Kumusta', 'Hello / How are you?', { alt: ['Kamusta'], note: 'From Spanish "¿Cómo está?". Works as a friendly "hi". Also spelled "Kamusta".' }),
                w('Salamat', 'Thank you', { polite: 'Salamat po' }),
                w('Oo', 'Yes', { polite: 'Opo', note: 'Said "OH-oh". This is the casual yes — with elders, say "Opo".' }),
                w('Hindi', 'No', { polite: 'Hindi po', note: 'Also means "not". Said "hin-DEE".' }),
                w('Sige', 'Okay / See you', { note: 'Super common: "okay", "go ahead", and also "bye".' }),
                w('Ingat!', 'Take care!', { polite: 'Ingat po kayo!', note: 'The most common way to say goodbye to someone you care about.' }),
                s('Oo, salamat!', 'Yes, thank you!', { polite: 'Opo, salamat po!' }),
                s('Sige, ingat!', 'Okay, take care!', { polite: 'Sige po, ingat po kayo!' })
              ],
              chat: chat('migs', 'Bumping into Migs', [
                say('migs', 'Uy! Kumusta?', 'Hey! How are you?'),
                you('Kumusta! Okay lang.', "Hi! I'm okay.", ['Paalam!', 'Goodbye!', 'Paalam means goodbye — you just met!']),
                say('migs', 'Sige, alis na ako. Ingat!', "Okay, I'm leaving. Take care!"),
                you('Sige, ingat!', 'Okay, take care!', ['Kumusta?', 'How are you?', "He's saying bye, not hello."])
              ])
            },
            {
              id: 'greet2', title: 'Good morning!',
              items: [
                w('Magandang umaga', 'Good morning', { polite: 'Magandang umaga po', note: 'Literally "beautiful morning". Add "po" for elders.' }),
                w('Magandang tanghali', 'Good noon', { polite: 'Magandang tanghali po', note: 'Used around lunchtime, roughly 11am to 1pm.' }),
                w('Magandang hapon', 'Good afternoon', { polite: 'Magandang hapon po' }),
                w('Magandang gabi', 'Good evening', { polite: 'Magandang gabi po', note: 'Also used for "good night".' }),
                w('Kumusta ka?', 'How are you?', { alt: ['Kamusta ka'], polite: 'Kumusta po kayo?' }),
                w('Mabuti naman', "I'm good", { polite: 'Mabuti naman po', note: 'Literally "good, of course". "Okay lang" also works.' }),
                w('Ikaw naman?', 'And you?', { alt: ['Ikaw?'], polite: 'Kayo naman po?', note: 'Ikaw means "you" (said "ee-KOW").' }),
                s('Mabuti naman, ikaw?', "I'm good, and you?", { polite: 'Mabuti naman po, kayo po?' })
              ],
              chat: chat('tita', 'Morning with Tita Joy', [
                say('tita', 'Magandang umaga!', 'Good morning!'),
                you('Magandang umaga po, Tita!', 'Good morning, Auntie!',
                  ['Magandang umaga!', 'Good morning!', 'Right words — but add "po" for Tita.'],
                  ['Magandang gabi po!', 'Good evening!', "It's morning!"]),
                say('tita', 'Kumusta ka?', 'How are you?'),
                you('Mabuti naman po. Kayo po?', "I'm good. And you?", ['Mabuti naman, ikaw?', "I'm good, and you?", 'Too casual for Tita — use po and kayo.']),
                say('tita', 'Mabuti rin. Ang laki mo na!', "I'm good too. You've grown so big!")
              ])
            },
            {
              id: 'greet3', title: 'Little courtesies',
              items: [
                w('Walang anuman', "You're welcome", { polite: 'Walang anuman po', note: 'Literally "it\'s nothing". Casually: "Wala \'yon".' }),
                w('Pasensya na', 'Sorry', { alt: ['Pasensiya na'], polite: 'Pasensya na po', note: 'Literally "patience". Used for "sorry" and "excuse me". Many people also say "Sori".' }),
                w('Sandali lang', 'Just a moment', { polite: 'Sandali lang po' }),
                w('Makikiraan po', 'Excuse me (passing by)', { note: 'Say it when you squeeze past people.' }),
                w('Tuloy!', 'Come in!', { polite: 'Tuloy po kayo!', note: 'What hosts say at the door.' }),
                w('Tara!', "Let's go!", { note: "That's the name of this app! Short for \"tayo na\" (let's go now)." }),
                s('Pasensya na, sandali lang.', 'Sorry, just a moment.', { polite: 'Pasensya na po, sandali lang po.' }),
                s('Salamat po, Tita!', 'Thank you, Auntie!')
              ],
              chat: chat('lolo', "At Lolo's door", [
                say('lolo', 'Uy, apo! Tuloy ka!', 'Hey, grandchild! Come in!'),
                you('Salamat po, Lolo!', 'Thank you, Grandpa!', ['Walang anuman!', "You're welcome!", 'He invited you in — thank him instead.']),
                say('lolo', 'Gusto mo ng kape?', 'Do you want some coffee?'),
                you('Opo, salamat po.', 'Yes, thank you.', ['Oo, salamat.', 'Yeah, thanks.', 'For Lolo, say "opo" and add "po".']),
                say('lolo', 'Sandali lang.', 'Just a moment.')
              ])
            }
          ]
        },

        {
          id: 'respect', title: 'Po at Opo', en: 'Showing respect', emoji: '🙏', c: ['#F5E3F0', '#B06C9F'],
          level: 1, focus: ['family'],
          goal: 'Talk to elders respectfully — like a true apo (grandchild).',
          tips: [
            { h: 'Who gets po?', p: 'Anyone older than you: parents, Lolo and Lola, Titos and Titas, older strangers, shopkeepers, drivers, people in authority. Not needed with friends, cousins your age, or younger people.' },
            { h: 'Opo and oho', p: '"Opo" is the respectful yes. "Oho" (and "ho" instead of "po") is a slightly softer, less formal version. "Hindi po" is the respectful no.' },
            { h: 'Where po goes', p: 'Po usually comes early in the sentence — right after the first word or phrase — not always at the end: "Salamat po", "Hindi ko po alam", "Kumain na po kayo?".' },
            { h: 'ka → kayo, mo → ninyo', p: 'To be respectful, talk to one elder as if they were several people: "Kumusta ka?" becomes "Kumusta po kayo?", "pangalan mo" becomes "pangalan ninyo".' },
            { h: 'Mano po', p: 'Greet elder relatives by taking their right hand and gently pressing the back of it to your forehead, saying "Mano po". They answer "Kaawaan ka ng Diyos" (God bless you).' }
          ],
          lessons: [
            {
              id: 'respect1', title: 'Po & opo',
              items: [
                w('Po', '(word of respect)', { note: 'Add it when you talk to anyone older. It makes almost any sentence respectful.' }),
                w('Opo', 'Yes (respectful)', { casual: 'Oo', note: 'Use with parents, Lolo, Lola, Tito, Tita and anyone older.' }),
                w('Oho', 'Yes (respectful, softer)', { note: 'A slightly less formal "opo". You\'ll hear "ho" instead of "po" too.' }),
                w('Hindi po', 'No (respectful)', { casual: 'Hindi' }),
                w('Salamat po', 'Thank you (respectful)', { casual: 'Salamat' }),
                s('Opo, Lola.', 'Yes, Grandma.'),
                s('Hindi po, salamat po.', 'No, thank you (respectful).', { casual: 'Hindi, salamat.', enAlt: ['No, thank you'] })
              ],
              chat: chat('lola', 'Lola asks', [
                say('lola', 'Apo, gutom ka na ba?', 'Grandchild, are you hungry?'),
                you('Opo, Lola.', 'Yes, Grandma.', ['Oo, Lola.', 'Yeah, Grandma.', 'With Lola, say "opo" instead of "oo".']),
                say('lola', 'Gusto mo ng pansit?', 'Do you want some pancit (noodles)?'),
                you('Opo! Salamat po!', 'Yes! Thank you!', ['Salamat!', 'Thanks!', 'Almost — add "po" for Lola.'])
              ])
            },
            {
              id: 'respect2', title: 'ka → kayo',
              items: [
                w('Kayo', 'You (respectful / plural)', { note: 'Talking to one elder as "you all" shows respect.' }),
                w('Ninyo', 'Your (respectful / plural)', { alt: ['Nyo'], note: 'Replaces "mo": pangalan mo → pangalan ninyo. Often shortened to "n\'yo".' }),
                s('Kumusta po kayo?', 'How are you? (respectful)', { casual: 'Kumusta ka?', enAlt: ['How are you'] }),
                s('Ingat po kayo!', 'Take care! (respectful)', { casual: 'Ingat ka!', enAlt: ['Take care'] }),
                s('Ano po ang pangalan ninyo?', 'What is your name? (respectful)', { casual: 'Ano ang pangalan mo?', enAlt: ['What is your name'] }),
                s('Saan po kayo pupunta?', 'Where are you going? (respectful)', { casual: 'Saan ka pupunta?', enAlt: ['Where are you going'] })
              ],
              chat: chat('tito', 'Meeting Tito Boy', [
                say('tito', 'Uy! Ikaw ba ang apo ni Lola Nena?', "Hey! Are you Lola Nena's grandchild?"),
                you('Opo, Tito. Kumusta po kayo?', 'Yes, Uncle. How are you?', ['Oo. Kumusta ka?', 'Yeah. How are you?', 'Use opo, po and kayo with Tito.']),
                say('tito', 'Mabuti! Saan ka pupunta?', 'Good! Where are you going?'),
                you('Sa bahay po ni Lola.', "To Lola's house.", ['Sa bahay ni Lola.', "To Lola's house.", 'Good — just add "po" for Tito.']),
                say('tito', 'Sige, ingat!', 'Okay, take care!'),
                you('Ingat din po kayo!', 'You take care too!', ['Ingat ka rin!', 'You too!', 'Use "po kayo" with Tito.'])
              ])
            },
            {
              id: 'respect3', title: 'Where po goes',
              items: [
                w('Mano po', 'Respectful greeting to an elder', { note: 'Say it while pressing an elder\'s hand to your forehead. See the chapter tips!' }),
                w('Apo', 'Grandchild'),
                s('Hindi ko po alam.', "I don't know (respectful).", { casual: 'Hindi ko alam.', enAlt: ["I don't know"] }),
                s('Busog na po ako.', "I'm full (respectful).", { casual: 'Busog na ako.', enAlt: ["I'm full"] }),
                s('Ako po si Ana.', "I'm Ana (respectful).", { casual: 'Ako si Ana.', enAlt: ["I'm Ana", 'I am Ana'] }),
                s('Kumain na po kayo?', 'Have you eaten? (respectful)', { casual: 'Kumain ka na?', enAlt: ['Have you eaten'] }),
                s('Mahal ko po kayo.', 'I love you (respectful).', { casual: 'Mahal kita.', enAlt: ['I love you'] })
              ],
              chat: chat('lola', 'Visiting Lola', [
                say('lola', 'Apo ko! Halika!', 'My grandchild! Come here!'),
                you('Mano po, Lola!', 'Mano po, Lola! (pressing her hand to your forehead)', ['Uy, Lola!', 'Hey, Lola!', 'Too casual — greet Lola with "Mano po" and the hand gesture.']),
                say('lola', 'Kaawaan ka ng Diyos. Kumain ka na ba?', 'God bless you. Have you eaten?'),
                you('Hindi pa po, Lola.', 'Not yet, Grandma.',
                  ['Hindi pa.', 'Not yet.', 'Add "po" for Lola.'],
                  ['Busog na ako, ikaw?', "I'm full, and you?", 'Never "ikaw" with Lola — use po and kayo.']),
                say('lola', 'Halika, kain tayo!', "Come, let's eat!"),
                you('Salamat po! Mahal ko po kayo.', 'Thank you! I love you.', ['Salamat! Mahal kita.', 'Thanks! Love you.', 'Sweet! But for Lola say "Mahal ko po kayo".'])
              ])
            }
          ]
        },

        {
          id: 'me', title: 'Ako Ito', en: 'About me', emoji: '🙋', c: ['#DFEBFA', '#5A88CF'],
          level: 1, focus: ['family', 'everyday'],
          goal: 'Introduce yourself and tell people you are half Filipino.',
          tips: [
            { h: 'Si = marker for names', p: 'Put "si" before a person\'s name: "Ako si Ana" = I am Ana. "Nasaan si Lola?" = Where is Grandma?' },
            { h: 'Siya = he AND she', p: 'Tagalog has one word for he and she: siya. That\'s why Filipinos sometimes mix up "he" and "she" in English!' },
            { h: 'Description first', p: 'Tagalog often puts the description first: "Pilipino ako" = (literally) "Filipino I" = I am Filipino.' },
            { h: 'Your secret weapon', p: 'Relatives switch to English when you look lost. Use "Dahan-dahan lang po" (slowly please) and "Pakiulit po" (please repeat) to keep the conversation in Tagalog.' }
          ],
          lessons: [
            {
              id: 'me1', title: 'My name is…',
              items: [
                w('Ako', 'I / me'),
                w('Ikaw', 'You', { note: 'After other words it becomes "ka": "Kumusta ka?"' }),
                w('Siya', 'He / she', { note: 'One word for both he and she!' }),
                w('Pangalan', 'Name'),
                w('Ano?', 'What?'),
                s('Ano ang pangalan mo?', 'What is your name?', { alt: ['Anong pangalan mo'], polite: 'Ano po ang pangalan ninyo?', note: 'Often shortened to "Anong pangalan mo?"' }),
                s('Ako si Ana.', 'I am Ana.', { polite: 'Ako po si Ana.', enAlt: ["I'm Ana"] }),
                s('Siya si Ben.', 'He is Ben.', { enAlt: ["He's Ben"] })
              ],
              chat: chat('bea', 'Meeting cousin Bea', [
                say('bea', 'Hi! Ano ang pangalan mo?', "Hi! What's your name?"),
                you('Ako si Sam. Ikaw?', "I'm Sam. And you?", ['Ano?', 'What?', 'She asked your name — tell her!']),
                say('bea', 'Ako si Bea. Pinsan mo ako!', "I'm Bea. I'm your cousin!"),
                you('Talaga? Kumusta, Bea!', 'Really? Hi, Bea!', ['Paalam, Bea!', 'Goodbye, Bea!', "You just met — don't leave yet!"])
              ])
            },
            {
              id: 'me2', title: 'Where I\'m from',
              items: [
                w('Pilipino', 'Filipino', { alt: ['Filipino'], note: 'Also "Pinoy" (casual), and "Pinay" for a woman.' }),
                w('Taga-saan ka?', 'Where are you from?', { alt: ['Tagasaan ka', 'Taga saan ka'], polite: 'Taga-saan po kayo?' }),
                w('Kalahati', 'Half'),
                w('Ibang bansa', 'Abroad / another country'),
                w('Dito', 'Here'),
                s('Taga-Maynila ako.', "I'm from Manila.", { polite: 'Taga-Maynila po ako.', enAlt: ['I am from Manila'] }),
                s('Kalahating Pilipino ako.', "I'm half Filipino.", { polite: 'Kalahating Pilipino po ako.', enAlt: ['I am half Filipino'], note: 'kalahati + ng = kalahating ("half-").' }),
                s('Nakatira ako sa ibang bansa.', 'I live abroad.', { polite: 'Nakatira po ako sa ibang bansa.' })
              ],
              chat: chat('tita', 'Tita is curious', [
                say('tita', 'Taga-saan ka?', 'Where are you from?'),
                you('Nakatira po ako sa ibang bansa.', 'I live abroad.', ['Nakatira ako sa ibang bansa.', 'I live abroad.', 'Good sentence — now add "po" for Tita.']),
                say('tita', 'Pilipino ka ba?', 'Are you Filipino?'),
                you('Kalahating Pilipino po ako.', "I'm half Filipino.", ['Hindi.', 'No.', "You're half Filipino — say it proudly!"]),
                say('tita', 'Ay, ang galing! Welcome home!', 'Oh, how great! Welcome home!')
              ])
            },
            {
              id: 'me3', title: "I'm learning!",
              items: [
                w('Kaunti lang', 'Just a little', { alt: ['Konti lang'], polite: 'Kaunti lang po', note: 'In everyday speech, usually "Konti lang".' }),
                w('Hindi ko alam', "I don't know", { polite: 'Hindi ko po alam' }),
                w('Hindi ko naiintindihan', "I don't understand", { alt: ['Hindi ko maintindihan'], polite: 'Hindi ko po naiintindihan' }),
                w('Pakiulit', 'Please repeat', { alt: ['Paki-ulit', 'Paki ulit'], polite: 'Pakiulit po', note: '"Paki-" at the start of a verb means "please".' }),
                w('Dahan-dahan lang', 'Slowly, please', { alt: ['Dahan dahan lang'], polite: 'Dahan-dahan lang po' }),
                s('Nag-aaral ako ng Tagalog.', "I'm learning Tagalog.", { alt: ['Nag aaral ako ng Tagalog'], polite: 'Nag-aaral po ako ng Tagalog.', enAlt: ['I am learning Tagalog'] }),
                s('Ano ang ibig sabihin niyan?', 'What does that mean?', { polite: 'Ano po ang ibig sabihin niyan?' }),
                s('Marunong ka bang mag-Tagalog?', 'Do you speak Tagalog?', { polite: 'Marunong po ba kayong mag-Tagalog?' })
              ],
              chat: chat('tito', 'Tito tests you', [
                say('tito', 'Marunong ka bang mag-Tagalog?', 'Do you speak Tagalog?'),
                you('Kaunti lang po, Tito.', 'Just a little, Uncle.', ['Oo, marunong ako!', 'Yes, I do!', 'Be modest — and add po for Tito.']),
                say('tito', 'Aba, magaling! Saan ka natuto? Sino ang nagturo sa iyo?', 'Oh, nice! Where did you learn? Who taught you?'),
                you('Dahan-dahan lang po. Nag-aaral pa lang po ako.', "Slowly, please. I'm still learning.", ['Hindi ko alam.', "I don't know.", 'Ask him to slow down instead — with po.']),
                say('tito', 'Ha ha! Sige. Ang galing mo!', "Ha ha! Okay. You're doing great!"),
                you('Salamat po, Tito!', 'Thank you, Uncle!', ['Walang anuman!', "You're welcome!", 'He complimented you — say thank you.'])
              ])
            }
          ]
        },

        {
          id: 'family', title: 'Pamilya', en: 'Family', emoji: '👨‍👩‍👧‍👦', c: ['#FBE3E0', '#D16E68'],
          level: 1, focus: ['family'],
          goal: 'Talk about your family and call every relative the right name.',
          tips: [
            { h: 'ko = my, mo = your', p: 'They come after the word: "nanay ko" = my mother, "lola mo" = your grandmother.' },
            { h: 'Kuya and Ate for everyone', p: 'Kuya (older brother) and Ate (older sister) are also used politely for anyone a bit older — a cousin, a waiter, a driver.' },
            { h: 'Titos and Titas everywhere', p: 'Your parents\' friends are Tito and Tita too, even if they are not related.' },
            { h: 'Panganay & bunso', p: 'The eldest child is the panganay, the youngest is the bunso — often a nickname for life.' }
          ],
          lessons: [
            {
              id: 'family1', title: 'Parents & siblings',
              items: [
                w('Nanay', 'Mother', { alt: ['Inay', 'Mama'], note: 'Also: Inay, Nay, Mama, Ma.' }),
                w('Tatay', 'Father', { alt: ['Itay', 'Papa'], note: 'Also: Itay, Tay, Papa, Pa.' }),
                w('Kapatid', 'Sibling', { note: 'Brother or sister — Tagalog uses one word.' }),
                w('Kuya', 'Older brother', { note: 'Also a polite way to address any older guy.' }),
                w('Ate', 'Older sister', { note: 'Said "AH-teh". Also used for any slightly older woman.' }),
                w('Bunso', 'Youngest child'),
                s('Ito ang nanay ko.', 'This is my mother.'),
                s('Ate ko siya.', 'She is my older sister.', { enAlt: ["She's my older sister"] }),
                s('Ilan kayong magkakapatid?', 'How many siblings are in your family?', { polite: 'Ilan po kayong magkakapatid?' })
              ]
            },
            {
              id: 'family2', title: 'Lolo, Lola & more',
              items: [
                w('Lola', 'Grandmother'),
                w('Lolo', 'Grandfather'),
                w('Tita', 'Aunt'),
                w('Tito', 'Uncle'),
                w('Pinsan', 'Cousin'),
                w('Pamangkin', 'Niece / nephew'),
                w('Kamag-anak', 'Relative', { alt: ['Kamaganak', 'Kamag anak'] }),
                s('Nasaan si Lola?', 'Where is Grandma?', { enAlt: ['Where is Grandmother'] }),
                s('Pinsan ko siya.', 'He is my cousin.', { enAlt: ["He's my cousin", 'She is my cousin'] })
              ],
              chat: chat('migs', 'Looking at family photos', [
                say('migs', 'Sino siya?', 'Who is she? (pointing at a woman in the photo)'),
                you('Tita ko siya.', "She's my aunt.", ['Tito ko siya.', "He's my uncle.", 'Tito is an uncle — this is a woman, so: Tita.']),
                say('migs', 'E siya? Ang cute!', 'And him? So cute! (pointing at a baby boy)'),
                you('Pamangkin ko siya.', "He's my nephew.", ['Lolo ko siya.', "He's my grandfather.", "It's a baby — not Lolo!"])
              ])
            },
            {
              id: 'family3', title: 'Love & family',
              items: [
                w('Pamilya', 'Family'),
                w('Asawa', 'Spouse (husband / wife)'),
                w('Anak', 'Child (son / daughter)'),
                w('Mahal kita', 'I love you', { polite: 'Mahal ko po kayo' }),
                w('Miss na kita', 'I miss you', { alt: ['Namimiss kita', 'Nami-miss kita'], polite: 'Miss ko na po kayo', note: 'Taglish and totally normal. Pure Tagalog: "Nangungulila ako sa iyo".' }),
                w('Mabait', 'Kind / nice'),
                s('Mahal ko ang pamilya ko.', 'I love my family.'),
                s('Mabait ang lola ko.', 'My grandmother is kind.', { enAlt: ['My grandma is kind'] })
              ],
              chat: chat('lola', 'Saying goodbye to Lola', [
                say('lola', 'Aalis ka na? Miss na kita agad, apo.', "You're leaving already? I miss you already, grandchild."),
                you('Miss ko na rin po kayo, Lola.', 'I miss you too, Grandma.', ['Miss na kita!', 'Miss you!', 'Sweet — but for Lola use po and kayo.']),
                say('lola', 'Kailan ka babalik?', 'When will you come back?'),
                you('Sa susunod na taon po.', 'Next year.', ['Hindi ko alam.', "I don't know.", 'Add "po" for Lola — or give her a date!']),
                say('lola', 'Mahal kita, apo. Ingat ka!', 'I love you, grandchild. Take care!'),
                you('Mahal ko rin po kayo, Lola!', 'I love you too, Grandma!', ['Mahal rin kita!', 'Love you too!', 'For Lola: "Mahal ko rin po kayo".'])
              ])
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 2 ─────────────────────────────
    {
      id: 's2', title: 'Araw-araw', en: 'Everyday life',
      about: 'Food, feelings, the little words that make you sound natural, and daily routines.',
      chapters: [
        {
          id: 'meal', title: 'Kainan', en: 'Eating together', emoji: '🍚', c: ['#FFF1CF', '#B97C22'],
          level: 2, focus: ['family', 'food'],
          goal: 'Join a Filipino family meal — and refuse seconds politely.',
          tips: [
            { h: '"Kumain ka na?"', p: 'Asking if someone has eaten is how Filipinos show they care — it\'s practically "how are you?". Expect to hear it a lot, and to be fed!' },
            { h: 'Kanin and ulam', p: 'Kanin is cooked rice. Ulam is whatever you eat with it — meat, fish, vegetables. A meal without rice barely counts!' },
            { h: '"Kain pa!"', p: 'Hosts will insist you eat more. "Busog na po ako" (I\'m full) with a smile and a pat on the belly is the polite way out.' }
          ],
          lessons: [
            {
              id: 'meal1', title: 'Have you eaten?',
              items: [
                w('Kumain ka na?', 'Have you eaten?', { polite: 'Kumain na po kayo?', note: 'A caring greeting — almost like "how are you?".' }),
                w('Kain tayo!', "Let's eat!", { polite: 'Kain po tayo!', note: 'Also a polite invitation if someone arrives while you are eating.' }),
                w('Gutom', 'Hungry'),
                w('Busog', 'Full (after eating)'),
                w('Masarap', 'Delicious'),
                w('Tubig', 'Water'),
                s('Gutom na ako.', "I'm hungry.", { polite: 'Gutom na po ako.', enAlt: ["I'm hungry now", 'I am hungry'] }),
                s('Busog na ako, salamat.', "I'm full, thank you.", { polite: 'Busog na po ako, salamat po.', enAlt: ['I am full, thank you'] }),
                s('Ang sarap!', 'So delicious!', { enAlt: ["It's so delicious"] })
              ]
            },
            {
              id: 'meal2', title: 'At the table',
              items: [
                w('Kanin', 'Rice (cooked)', { note: 'Uncooked rice is "bigas".' }),
                w('Ulam', 'Dish eaten with rice'),
                w('Kutsara', 'Spoon', { note: 'Filipinos eat with spoon and fork — spoon in the right hand.' }),
                w('Tinidor', 'Fork'),
                w('Pakiabot', 'Please pass', { polite: 'Pakiabot po' }),
                w('Kain pa!', 'Eat more!'),
                s('Pakiabot po ng kanin.', 'Please pass the rice.', { casual: 'Pakiabot ng kanin.' }),
                s('Tama na po, busog na po ako.', "That's enough, I'm full.", { casual: 'Tama na, busog na ako.' }),
                s('Sino ang nagluto?', 'Who cooked?', { polite: 'Sino po ang nagluto?' })
              ],
              chat: chat('tita', 'Tita at the table', [
                say('tita', 'Kain pa! Ang payat mo!', "Eat more! You're so thin!"),
                you('Salamat po, Tita. Busog na po ako.', "Thank you, Auntie. I'm full.", ['Ayoko!', "I don't want to!", 'Way too blunt — especially with Tita!']),
                say('tita', 'Masarap ba?', 'Is it good?'),
                you('Opo, ang sarap po! Sino po ang nagluto?', 'Yes, so delicious! Who cooked?', ['Oo, masarap.', "Yeah, it's good.", 'Use "opo" and "po" with Tita.']),
                say('tita', 'Ako! Sige na, kain ka pa!', 'Me! Come on, eat some more!'),
                you('Sige po, kaunti lang po.', 'Okay, just a little.', ['Hindi.', 'No.', 'Nobody says no to Tita\'s cooking that easily! Accept a little.'])
              ])
            },
            {
              id: 'meal3', title: 'Filipino food',
              items: [
                w('Manok', 'Chicken'),
                w('Baboy', 'Pork'),
                w('Isda', 'Fish'),
                w('Gulay', 'Vegetables'),
                w('Prutas', 'Fruit'),
                w('Kape', 'Coffee'),
                s('Gusto ko ng manok.', 'I want chicken.', { enAlt: ['I would like chicken'] }),
                s('Masarap ang adobo.', 'The adobo is delicious.', { note: 'Adobo: meat stewed in vinegar, soy sauce and garlic — a national favourite.' })
              ]
            }
          ]
        },

        {
          id: 'feel', title: 'Damdamin', en: 'Feelings & reactions', emoji: '😊', c: ['#DFF2E5', '#4A9A68'],
          level: 2, focus: ['everyday', 'family'],
          goal: 'Say how you feel and react like a local.',
          tips: [
            { h: 'Ang + adjective = "so…!"', p: '"Ang ganda!" = So beautiful! "Ang init!" = So hot! "Ang galing!" = So great! Use it for everything.' },
            { h: 'Grabe, naku, hala', p: 'These reactions are everywhere. Grabe = wow/intense, Naku = oh no, Hala = uh-oh! Use them and you\'ll instantly sound more Filipino.' }
          ],
          lessons: [
            {
              id: 'feel1', title: 'How I feel',
              items: [
                w('Masaya', 'Happy'),
                w('Malungkot', 'Sad'),
                w('Pagod', 'Tired'),
                w('Inaantok', 'Sleepy', { alt: ['Antok'] }),
                w('Galit', 'Angry'),
                w('Okay lang', "I'm okay / It's fine", { alt: ['Ok lang', 'Oks lang'] }),
                s('Pagod na ako.', "I'm tired.", { polite: 'Pagod na po ako.', enAlt: ['I am tired'] }),
                s('Masaya ako.', "I'm happy.", { enAlt: ['I am happy'] }),
                s('Bakit ka malungkot?', 'Why are you sad?', { polite: 'Bakit po kayo malungkot?' })
              ]
            },
            {
              id: 'feel2', title: 'Reactions',
              items: [
                w('Talaga?', 'Really?'),
                w('Grabe!', 'Wow! / Intense!'),
                w('Naku!', 'Oh no!'),
                w('Ang galing!', 'Amazing! / Great!'),
                w('Sayang!', 'What a pity!'),
                w('Hala!', 'Uh-oh! / Oh my!'),
                s('Ang galing mo!', "You're great!", { enAlt: ['You are great'] }),
                s('Grabe, ang init!', "Wow, it's so hot!")
              ],
              chat: chat('migs', 'News from Migs', [
                say('migs', 'Pasado ako sa exam!', 'I passed my exam!'),
                you('Talaga? Ang galing mo!', "Really? You're great!", ['Sayang!', 'What a pity!', 'Sayang = what a pity. He has good news!']),
                say('migs', 'Pero naiwan ko ang phone ko sa jeep…', 'But I left my phone on the jeepney…'),
                you('Naku! Sayang!', 'Oh no! What a pity!', ['Ang galing!', 'Amazing!', 'Losing a phone is not amazing!'])
              ])
            }
          ]
        },

        {
          id: 'little', title: 'Maliliit na Salita', en: 'The little words', emoji: '✨', c: ['#E9E4FA', '#7F6DCB'],
          level: 2, focus: ['everyday'],
          goal: 'Sound natural with na, pa, lang, naman, ba and kasi.',
          tips: [
            { h: 'na = already / now', p: '"Busog na ako" = I\'m full already. "Tara na!" = Let\'s go now!' },
            { h: 'pa = still / yet / more', p: '"Gising ka pa?" = Are you still awake? "Hindi pa" = Not yet. "Isa pa" = One more.' },
            { h: 'lang = just / only', p: 'Softens everything: "Sandali lang" (just a moment), "Tubig lang" (just water), "Okay lang" (it\'s just fine).' },
            { h: 'naman = softener', p: 'Hard to translate, used constantly: "Ang ganda naman!" (how beautiful!), "Ikaw naman" (your turn / how about you).' },
            { h: 'ba = question mark you can say', p: 'Turns a sentence into a yes/no question: "Pagod ka" = you\'re tired → "Pagod ka ba?" = are you tired?' }
          ],
          lessons: [
            {
              id: 'little1', title: 'na & pa',
              items: [
                w('Na', 'Already / now'),
                w('Pa', 'Still / yet / more'),
                w('Hindi pa', 'Not yet', { polite: 'Hindi pa po' }),
                w('Tara na!', "Let's go now!"),
                w('Isa pa', 'One more', { polite: 'Isa pa po' }),
                s('Hindi pa ako kumakain.', "I haven't eaten yet.", { polite: 'Hindi pa po ako kumakain.' }),
                s('Gising ka pa?', 'Are you still awake?'),
                s('Tapos na!', "It's done!", { enAlt: ['Finished', 'Done'] })
              ]
            },
            {
              id: 'little2', title: 'lang & naman',
              items: [
                w('Lang', 'Just / only'),
                w('Naman', '(softener) / how about'),
                w('Medyo', 'A bit / kind of'),
                s('Ako lang.', 'Just me.', { enAlt: ['Only me'] }),
                s('Tubig lang po.', 'Just water, please.', { casual: 'Tubig lang.' }),
                s('Ang ganda naman!', 'How beautiful!', { enAlt: ['So beautiful'] }),
                s('Ikaw naman ang kumanta!', 'Your turn to sing!', { note: 'Karaoke (videoke) is a must at every family party.' })
              ]
            },
            {
              id: 'little3', title: 'ba, kasi & di ba',
              items: [
                w('Ba', '(yes/no question word)'),
                w('Kasi', 'Because'),
                w('Rin', 'Also / too', { alt: ['Din'], note: '"Rin" after a vowel, "din" after a consonant: ako rin, ikaw rin, siya rin.' }),
                w('Di ba?', "Right? / Isn't it?", { alt: ['Diba', "'Di ba"] }),
                s('Pagod ka ba?', 'Are you tired?'),
                s('Masarap, di ba?', "It's delicious, right?", { alt: ['Masarap diba'] }),
                s('Pagod ako kasi maaga akong nagising.', "I'm tired because I woke up early."),
                s('Ako rin!', 'Me too!')
              ],
              chat: chat('bea', 'Late night with Bea', [
                say('bea', 'Uy, gising ka pa ba?', 'Hey, are you still awake?'),
                you('Oo, pero pagod na ako.', "Yes, but I'm tired.", ['Opo, gising pa po ako.', "Yes, I'm still awake (respectful).", 'Bea is your younger cousin — no need for po.']),
                say('bea', 'Ako rin! Gutom ka ba?', 'Me too! Are you hungry?'),
                you('Medyo. Kain tayo?', 'A bit. Shall we eat?', ['Tapos na!', "It's done!", "That doesn't answer her question."]),
                say('bea', 'Tara na!', "Let's go!")
              ])
            }
          ]
        },

        {
          id: 'ask', title: 'Mga Tanong', en: 'Questions', emoji: '❓', c: ['#DAF0F2', '#3C95A3'],
          level: 2, focus: ['everyday', 'travel'],
          goal: 'Ask who, what, where, when, why and how.',
          tips: [
            { h: '"Saan ka pupunta?"', p: 'People ask "Where are you going?" as a greeting. You don\'t have to give a real answer — "Diyan lang" (just around) is perfect.' },
            { h: 'Nasaan vs saan', p: '"Nasaan" asks where something IS: "Nasaan si Lola?". "Saan" asks where to/from or where something happens: "Saan ka pupunta?".' }
          ],
          lessons: [
            {
              id: 'ask1', title: 'Question words',
              items: [
                w('Sino?', 'Who?'),
                w('Saan?', 'Where?'),
                w('Kailan?', 'When?'),
                w('Bakit?', 'Why?'),
                w('Paano?', 'How?'),
                w('Ilan?', 'How many?'),
                s('Sino siya?', 'Who is she?', { enAlt: ['Who is he', 'Who is that'] }),
                s('Kailan ka uuwi?', 'When are you coming home?', { polite: 'Kailan po kayo uuwi?' })
              ]
            },
            {
              id: 'ask2', title: 'Everyday questions',
              items: [
                w('Diyan lang', 'Just around / over there', { alt: ['Dyan lang'] }),
                s('Saan ka pupunta?', 'Where are you going?', { polite: 'Saan po kayo pupunta?', note: 'A classic greeting — "Diyan lang" is a fine answer.' }),
                s('Anong ginagawa mo?', 'What are you doing?', { alt: ['Ano ang ginagawa mo'], polite: 'Ano po ang ginagawa ninyo?' }),
                s('Ilang taon ka na?', 'How old are you?', { polite: 'Ilang taon na po kayo?' }),
                s('Saan ka nakatira?', 'Where do you live?', { polite: 'Saan po kayo nakatira?' }),
                s('Paano sabihin ito sa Tagalog?', 'How do you say this in Tagalog?', { polite: 'Paano po sabihin ito sa Tagalog?' })
              ],
              chat: chat('migs', 'Hanging out with Migs', [
                say('migs', 'Saan ka pupunta?', 'Where are you going?'),
                you('Diyan lang. Bakit?', 'Just around. Why?', ['Kailan?', 'When?', 'He asked where, not when.']),
                say('migs', 'Sama ka? Kakain kami ng lechon.', "Want to come? We're going to eat lechon."),
                you('Talaga? Tara na!', "Really? Let's go!", ['Hindi ko po naiintindihan, Lola.', "I don't understand, Grandma.", "That's Migs, not Lola!"])
              ])
            }
          ]
        },

        {
          id: 'time', title: 'Oras at Araw', en: 'Time & daily life', emoji: '🕐', c: ['#FDEDD8', '#C47A30'],
          level: 2, focus: ['everyday'],
          goal: 'Talk about today, tomorrow and your daily routine.',
          tips: [
            { h: 'Filipino time', p: '"Mamaya" (later) can mean in five minutes or in five hours. Bukas (tomorrow) is a little more reliable!' },
            { h: 'Going home', p: '"Uuwi na ako" (I\'m going home now) is how you announce you\'re leaving. With elders: "Uuwi na po ako."' }
          ],
          lessons: [
            {
              id: 'time1', title: 'When?',
              items: [
                w('Ngayon', 'Now / today'),
                w('Mamaya', 'Later'),
                w('Kanina', 'Earlier'),
                w('Bukas', 'Tomorrow'),
                w('Kahapon', 'Yesterday'),
                w('Araw-araw', 'Every day', { alt: ['Araw araw'] }),
                s('Bukas na lang.', "Let's do it tomorrow instead.", { enAlt: ['Tomorrow instead', 'Just tomorrow'] }),
                s('Kita tayo mamaya!', 'See you later!'),
                s('Ngayon na!', 'Right now!')
              ]
            },
            {
              id: 'time2', title: 'My day',
              items: [
                w('Gising', 'Awake'),
                w('Tulog', 'Asleep'),
                w('Trabaho', 'Work / job'),
                w('Bahay', 'House / home'),
                w('Maaga', 'Early'),
                w('Gabi na', "It's late (it's night)"),
                s('Uuwi na ako.', "I'm going home now.", { polite: 'Uuwi na po ako.' }),
                s('Matulog ka na.', 'Go to sleep now.', { polite: 'Matulog na po kayo.' }),
                s('Nasa bahay ako.', "I'm at home.", { polite: 'Nasa bahay po ako.' }),
                s('Nasa trabaho pa ako.', "I'm still at work.")
              ]
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 3 ─────────────────────────────
    {
      id: 's3', title: 'Kuwentuhan', en: 'Real conversations',
      about: 'Family parties, phone calls, texting and the Taglish people really speak.',
      chapters: [
        {
          id: 'party', title: 'Handaan', en: 'Family party', emoji: '🎉', c: ['#FCE4E8', '#CF667D'],
          level: 2, focus: ['family', 'food'],
          goal: 'Enjoy a family gathering — from "Mano po" to goodbye.',
          tips: [
            { h: 'Pasalubong', p: 'Bring a small gift from your trip (pasalubong) — chocolates are a classic. Hand it over with "Para sa inyo po ito".' },
            { h: 'Mano po to every elder', p: 'When you arrive, greet every older relative with "Mano po". Yes, every one.' },
            { h: 'Tita questions are love', p: '"Tumaba ka!", "May girlfriend ka na ba?" — personal comments are normal and caring. Laugh, smile, answer with po.' },
            { h: 'Leaving takes time', p: 'Say "Mauna na po ako" (I\'ll go ahead) to each elder. Expect to be given food to take home.' }
          ],
          lessons: [
            {
              id: 'party1', title: 'Arriving',
              items: [
                w('Pasalubong', 'Gift from your trip', { note: 'Bringing pasalubong for family is a beloved tradition.' }),
                s('Ang laki mo na!', "You've grown so big!"),
                s('Ang tagal nating hindi nagkita!', 'Long time no see!'),
                s('Para sa inyo po ito.', 'This is for you (respectful).', { casual: 'Para sa iyo ito.', enAlt: ['This is for you'] }),
                s('Ang ganda mo!', "You're beautiful!", { enAlt: ['You are beautiful'] }),
                s('Ang guwapo mo!', "You're handsome!", { alt: ['Ang gwapo mo'], enAlt: ['You are handsome'] }),
                s('Kumusta ang biyahe mo?', 'How was your trip?', { polite: 'Kumusta po ang biyahe ninyo?' })
              ],
              chat: chat('lola', 'Arriving at the party', [
                say('lola', 'Apo! Ang tagal nating hindi nagkita!', 'Grandchild! Long time no see!'),
                you('Mano po, Lola! Para sa inyo po ito.', 'Mano po, Lola! This is for you.', ['Para sa iyo ito, Lola.', 'This is for you, Lola.', 'Use "inyo" and "po" for Lola.']),
                say('lola', 'Pasalubong? Salamat, apo! Ang laki mo na!', "A pasalubong? Thank you, grandchild! You've grown so big!"),
                you('Opo, Lola! Ang ganda pa rin po ninyo.', "Yes, Lola! You're still so beautiful.", ['Oo nga.', 'Yeah.', 'Use "opo" — and compliment her back!'])
              ])
            },
            {
              id: 'party2', title: 'Tita questions',
              items: [
                w('Sikreto po!', "It's a secret!", { alt: ['Secret po'] }),
                s('May girlfriend ka na ba?', 'Do you have a girlfriend yet?'),
                s('May boyfriend ka na ba?', 'Do you have a boyfriend yet?'),
                s('Wala pa po.', 'Not yet (respectful).', { casual: 'Wala pa.', enAlt: ['Not yet', 'None yet'] }),
                s('Anong trabaho mo?', "What's your job?", { alt: ['Ano ang trabaho mo'], polite: 'Ano po ang trabaho ninyo?' }),
                s('Tumaba ka!', 'You gained weight!', { note: 'Not rude in Filipino culture — just an observation. Laugh it off!' }),
                s('Ang payat mo!', "You're so thin!")
              ],
              chat: chat('tita', 'The Tita interview', [
                say('tita', 'Uy, tumaba ka yata!', 'Hey, looks like you gained weight!'),
                you('Ha ha, opo, Tita. Masarap po kasi ang pagkain.', 'Ha ha, yes, Auntie. The food is just so good.', ['Ikaw rin!', 'You too!', 'Never say that to Tita! Laugh it off politely.']),
                say('tita', 'May girlfriend ka na ba? O boyfriend?', 'Do you have a girlfriend yet? Or a boyfriend?'),
                you('Sikreto po!', "It's a secret!", ['Bakit?', 'Why?', 'Sounds rude — a playful "Sikreto po!" is perfect.']),
                say('tita', 'Ay, ikaw talaga! Kain ka pa!', 'Oh, you! Eat some more!'),
                you('Sige po, salamat po!', 'Okay, thank you!', ['Busog na ako, ikaw?', "I'm full, you?", 'Never "ikaw" with Tita — use po.'])
              ])
            },
            {
              id: 'party3', title: 'Saying goodbye',
              items: [
                w('Pauwi', 'On the way home'),
                s('Mauna na ako.', "I'll go ahead (I'm leaving).", { polite: 'Mauna na po ako.', note: 'The natural way to excuse yourself and leave.' }),
                s('Salamat sa lahat!', 'Thanks for everything!', { polite: 'Salamat po sa lahat!' }),
                s('Ingat kayo pauwi!', 'Take care going home!'),
                s('Balik ka ulit!', 'Come back again!', { polite: 'Balik po kayo ulit!' }),
                s('Sa susunod ulit!', 'Until next time!')
              ],
              chat: chat('tito', 'Leaving the party', [
                you('Tito, mauna na po ako.', "Tito, I'll go ahead now.", ['Bye, Tito!', 'Bye, Tito!', 'A bit abrupt — "Mauna na po ako" is the polite way.']),
                say('tito', 'Aalis ka na? Sige, ingat ka pauwi!', "You're leaving already? Okay, take care going home!"),
                you('Salamat po sa lahat, Tito!', 'Thank you for everything, Uncle!', ['Salamat sa lahat!', 'Thanks for everything!', 'Almost — add "po" for Tito.']),
                say('tito', 'Balik ka ulit, ha!', 'Come back again, okay!')
              ])
            }
          ]
        },

        {
          id: 'call', title: 'Tawag at Text', en: 'Calls & texts', emoji: '📱', c: ['#DEEFFA', '#4A93C8'],
          level: 2, focus: ['family', 'everyday'],
          goal: 'Video-call Lola and text your cousins.',
          tips: [
            { h: 'Answering elders', p: 'Pick up with "Hello po?" when an elder calls.' },
            { h: 'Text speak', p: 'Filipinos text in Taglish and shorten everything: "musta" (kumusta), "nasan" (nasaan), "otw" (on the way), "d2" (dito, here).' }
          ],
          lessons: [
            {
              id: 'call1', title: 'On a call',
              items: [
                w('Hello po?', 'Hello? (answering an elder)'),
                s('Naririnig mo ba ako?', 'Can you hear me?', { polite: 'Naririnig po ba ninyo ako?' }),
                s('Hindi kita marinig.', "I can't hear you.", { polite: 'Hindi ko po kayo marinig.' }),
                s('Nakikita mo ba ako?', 'Can you see me?', { polite: 'Nakikita po ba ninyo ako?' }),
                s('Tatawagan kita mamaya.', "I'll call you later.", { polite: 'Tatawagan ko po kayo mamaya.' })
              ],
              chat: chat('lola', 'Video call with Lola', [
                say('lola', 'Hello? Apo? Naririnig mo ba ako?', 'Hello? Grandchild? Can you hear me?'),
                you('Opo, Lola! Naririnig ko po kayo.', 'Yes, Lola! I can hear you.', ['Oo, naririnig kita.', 'Yeah, I hear you.', 'Opo and po for Lola!']),
                say('lola', 'Hindi kita makita! Nasaan ka?', "I can't see you! Where are you?"),
                you('Sandali lang po, Lola.', 'Just a moment, Lola.', ['Sige, ingat!', 'Okay, take care!', "Don't hang up on Lola!"]),
                say('lola', 'Ayan! Nakikita na kita! Miss na kita, apo.', 'There! I can see you now! I miss you, grandchild.'),
                you('Miss ko na rin po kayo, Lola!', 'I miss you too, Lola!', ['Miss na rin kita!', 'Miss you too!', 'Use po and kayo for Lola.'])
              ])
            },
            {
              id: 'call2', title: 'Texting',
              items: [
                w('Musta?', "How's it going? (text)", { alt: ['Musta'] }),
                w('Teka lang', 'Wait a sec'),
                s('Nasan ka na?', 'Where are you now?', { alt: ['Nasaan ka na'] }),
                s('OTW na ako.', "I'm on the way.", { alt: ['Otw na ako', 'On the way na ako'], say: 'On the way na ako.', note: 'OTW = "on the way". Taglish texting at its finest.' }),
                s('Sorry, late ako.', "Sorry, I'm late."),
                s('Ingat pauwi!', 'Get home safe!')
              ],
              chat: chat('migs', 'Texting Migs', [
                say('migs', 'Musta? Nasan ka na?', "What's up? Where are you now?"),
                you('Sorry, late ako. OTW na!', "Sorry, I'm late. On the way!", ['Mano po!', 'Mano po!', "That's for greeting elders in person — not for texting Migs."]),
                say('migs', 'Sige, hintayin ka namin.', "Okay, we'll wait for you."),
                you('Salamat! Malapit na ako.', "Thanks! I'm almost there.", ['Walang anuman.', "You're welcome.", "He's doing you a favour — thank him!"])
              ])
            }
          ]
        },

        {
          id: 'local', title: 'Taglish at Slang', en: 'Sound like a local', emoji: '😎', c: ['#EDE4F7', '#8B67BC'],
          level: 2, focus: ['everyday', 'family'],
          goal: 'Understand the everyday expressions and slang Filipinos use.',
          tips: [
            { h: 'Taglish is normal', p: 'Mixing English and Tagalog in one sentence is how most people talk, especially in cities. Fill gaps with English words — that\'s natural, not cheating.' },
            { h: 'Bahala na', p: '"Come what may" — a famous Filipino attitude of trusting things will work out. Often joked as "Bahala na si Batman!"' }
          ],
          lessons: [
            {
              id: 'local1', title: 'Everyday expressions',
              items: [
                w('Bahala na', 'Come what may'),
                w('Ewan ko', 'I dunno', { note: 'Casual. More neutral: "Hindi ko alam".' }),
                w('Hay naku!', 'Oh my gosh! (exasperated)'),
                w('Ano ba yan!', 'Oh come on!', { alt: ["Ano ba 'yan"] }),
                w('Nakakahiya', 'How embarrassing'),
                w('Ayos!', 'Nice! / Cool!'),
                s('Bahala na si Batman!', 'Let Batman handle it!', { note: 'A jokey way to say "come what may".' })
              ]
            },
            {
              id: 'local2', title: 'Slang',
              items: [
                w('Charot!', 'Just kidding!', { alt: ['Char'] }),
                w('Sana all', 'I wish that were me too', { note: 'Taglish slang said when someone has something nice — "I hope all of us get that!"' }),
                w('Keri lang', "I can manage / It's fine", { note: 'From English "carry".' }),
                w('Ganun ba?', 'Is that so?', { alt: ['Ganoon ba'] }),
                w('Talaga ba?', 'Really? (doubtful)'),
                s('Ang kulit mo!', "You're so silly!", { note: 'Makulit = playful, persistent, a bit annoying — usually said with a smile.' })
              ],
              chat: chat('migs', 'Joking with Migs', [
                say('migs', 'Si Ate Liza, may bagong kotse!', 'Ate Liza has a new car!'),
                you('Sana all!', 'I wish that were me!', ['Naku!', 'Oh no!', "It's good news — be (jokingly) jealous!"]),
                say('migs', 'Ako rin, bibili ako ng kotse bukas.', "Me too, I'm buying a car tomorrow."),
                you('Talaga ba?', 'Really?', ['Sige po.', 'Okay (respectful).', "Migs is your age — no po. And do you believe him?"]),
                say('migs', 'Charot!', 'Just kidding!'),
                you('Ang kulit mo!', "You're so silly!", ['Salamat po!', 'Thank you!', "He's teasing you — tease him back!"])
              ])
            }
          ]
        },

        {
          id: 'work', title: 'Sa Trabaho', en: 'At work', emoji: '💼', c: ['#E4E9F2', '#5C7093'],
          level: 2, focus: ['work'],
          goal: 'Chat with co-workers and talk politely with your boss.',
          tips: [
            { h: 'English at work', p: 'In Filipino offices, work words are usually English: meeting, report, deadline, email. Tagalog around them — "May meeting tayo mamaya" — is completely normal.' },
            { h: "Sir and Ma'am", p: 'Bosses, clients and customers are "Sir" or "Ma\'am", usually with po: "Opo, Ma\'am." Co-workers your age just get their name.' }
          ],
          lessons: [
            {
              id: 'work1', title: 'At the office',
              items: [
                w('Katrabaho', 'Co-worker', { note: 'Ka- + trabaho (work): someone you work with.' }),
                w('Opisina', 'Office'),
                w('Amo', 'Boss', { note: 'In offices most people simply say "boss", or Sir and Ma\'am.' }),
                w('Kliyente', 'Client', { alt: ['Client'] }),
                w('Sweldo', 'Salary / pay', { alt: ['Suweldo'], note: 'From Spanish "sueldo".' }),
                s('Saan ka nagtatrabaho?', 'Where do you work?', { polite: 'Saan po kayo nagtatrabaho?' }),
                s('Nagtatrabaho ako sa opisina.', 'I work in an office.'),
                s('Busy ako ngayon.', "I'm busy right now.", { polite: 'Busy po ako ngayon.' })
              ],
              chat: chat('paolo', 'First day at work', [
                say('paolo', 'Uy! Bago ka dito?', 'Hey! Are you new here?'),
                you('Oo, unang araw ko ngayon.', "Yes, it's my first day today.", ['Opo, salamat po.', 'Yes, thank you (respectful).', 'Paolo is a co-worker your age — no po needed.']),
                say('paolo', 'Welcome! Ako si Paolo. Katrabaho mo ako.', "Welcome! I'm Paolo. We work together."),
                you('Salamat! Nasaan ang opisina ni boss?', "Thanks! Where's the boss's office?", ['Ingat ka!', 'Take care!', "You just met — that's a goodbye."]),
                say('paolo', "Doon, sa kanan. Si Ma'am Ana ang amo natin.", "Over there, on the right. Ma'am Ana is our boss.")
              ])
            },
            {
              id: 'work2', title: 'Talking to the boss',
              items: [
                w("Opo, Ma'am", "Yes, Ma'am", { note: 'The respectful yes, plus Ma\'am (or Sir) for your boss.' }),
                s('Tapos na po.', "It's done.", { casual: 'Tapos na.' }),
                s('Ipapadala ko po mamaya.', "I'll send it later.", { casual: 'Ipapadala ko mamaya.', alt: ['Ise-send ko po mamaya'] }),
                s('May meeting tayo mamaya.', 'We have a meeting later.'),
                s('Pasensya na po sa abala.', 'Sorry for the trouble.', { casual: 'Pasensya na sa abala.', alt: ['Pasensiya na po sa abala'] }),
                s('Uuwi na po ako.', "I'm heading home now.", { casual: 'Uuwi na ako.' })
              ],
              chat: chat('ana', 'Checking in with your boss', [
                say('ana', 'Tapos na ba ang report?', 'Is the report done?'),
                you("Opo, Ma'am. Tapos na po.", "Yes, Ma'am. It's done.", ['Oo, tapos na.', "Yeah, it's done.", "She's your boss — use opo and po."]),
                say('ana', 'Salamat! May meeting tayo mamaya, ha.', 'Thanks! We have a meeting later, okay?'),
                you("Sige po, Ma'am.", "Okay, Ma'am.", ['Bahala na!', 'Come what may!', 'Not what your boss wants to hear!']),
                say('ana', 'Galing! Sige, balik na tayo sa trabaho.', "Great! Okay, let's get back to work.")
              ])
            }
          ]
        }
      ]
    },

    // ───────────────────────────── STAGE 4 ─────────────────────────────
    {
      id: 's4', title: 'Biyahe', en: 'Travel in the Philippines',
      about: 'Numbers, markets, restaurants, getting around and asking for help.',
      chapters: [
        {
          id: 'num', title: 'Numero', en: 'Numbers', emoji: '🔢', c: ['#FBE3ED', '#C8648F'],
          level: 1, focus: ['travel'],
          goal: 'Count, and understand prices and ages.',
          tips: [
            { h: 'Two number systems', p: 'Tagalog numbers (isa, dalawa…) are used for counting things. For prices and time, people often use Spanish-style numbers: "bente pesos" (20 pesos), "alas tres" (3 o\'clock).' },
            { h: 'Linking numbers', p: 'Add -ng (or "na") to connect a number to a thing: dalawa + kape = "dalawang kape" (two coffees).' }
          ],
          lessons: [
            {
              id: 'num1', title: '1 to 5',
              items: [
                w('Isa', 'One (1)'),
                w('Dalawa', 'Two (2)'),
                w('Tatlo', 'Three (3)'),
                w('Apat', 'Four (4)'),
                w('Lima', 'Five (5)'),
                s('Dalawang kape po.', 'Two coffees, please.', { casual: 'Dalawang kape.', enAlt: ['Two coffees please'], note: 'dalawa + ng = dalawang.' }),
                s('Tatlong anak.', 'Three children.')
              ]
            },
            {
              id: 'num2', title: '6 to 10',
              items: [
                w('Anim', 'Six (6)'),
                w('Pito', 'Seven (7)'),
                w('Walo', 'Eight (8)'),
                w('Siyam', 'Nine (9)'),
                w('Sampu', 'Ten (10)'),
                s('Sampung piso.', 'Ten pesos.'),
                s('Limang minuto lang.', 'Just five minutes.')
              ]
            },
            {
              id: 'num3', title: 'Prices',
              items: [
                w('Piso', 'Peso'),
                w('Dalawampu', 'Twenty (20)'),
                w('Isang daan', 'One hundred (100)', { alt: ['Isandaan', 'Sandaan'] }),
                w('Isang libo', 'One thousand (1,000)', { alt: ['Sanlibo'] }),
                w('Bente', 'Twenty (for prices)', { note: 'Spanish-style. "Bente pesos" = 20 pesos.' }),
                w('Singkwenta', 'Fifty (for prices)', { alt: ['Singkuwenta'] }),
                s('Bente pesos lang.', 'Just twenty pesos.', { enAlt: ['Only twenty pesos'] })
              ]
            }
          ]
        },

        {
          id: 'shop', title: 'Pamimili', en: 'Shopping & markets', emoji: '🛍️', c: ['#E6F2DA', '#66994A'],
          level: 2, focus: ['travel', 'food'],
          goal: 'Buy things at the market — and haggle a little.',
          tips: [
            { h: 'Mahal = expensive AND love', p: '"Mahal kita" = I love you. "Mahal!" at a market = Expensive! Context is everything.' },
            { h: 'Sari-sari store', p: 'At the little neighbourhood store, call out "Pabili po!" to get the shopkeeper\'s attention.' },
            { h: 'Haggling', p: 'At markets (not malls), asking "May tawad po ba?" with a smile is normal.' }
          ],
          lessons: [
            {
              id: 'shop1', title: 'How much?',
              items: [
                w('Magkano?', 'How much?'),
                w('Mahal', 'Expensive', { note: 'Same word as "love"! Mahal kita = I love you.' }),
                w('Mura', 'Cheap'),
                w('Pera', 'Money'),
                w('Sukli', 'Change (money back)'),
                w('Pabili po', "I'd like to buy, please", { note: 'What you call out at a sari-sari store.' }),
                s('Magkano po ito?', 'How much is this?', { casual: 'Magkano ito?' }),
                s('Ang mahal naman!', "That's so expensive!", { enAlt: ['So expensive'] }),
                s('May tawad po ba?', 'Is there a discount?', { casual: 'May tawad ba?' })
              ]
            },
            {
              id: 'shop2', title: 'At the palengke',
              items: [
                w('Palengke', 'Market'),
                w('Ito', 'This'),
                w('Iyan', 'That (near you)', { alt: ['Yan'] }),
                w('Isang kilo', 'One kilo'),
                w('Sariwa', 'Fresh'),
                w('Supot', 'Bag'),
                s('Pabili po ng isang kilo ng mangga.', 'One kilo of mangoes, please.'),
                s('Sariwa po ba ito?', 'Is this fresh?', { casual: 'Sariwa ba ito?' }),
                s('Sa inyo na po ang sukli.', 'Keep the change.')
              ],
              chat: chat('rosa', 'At the fruit stall', [
                say('rosa', 'Ano ang bibilhin mo?', 'What would you like to buy?'),
                you('Pabili po ng isang kilo ng mangga.', 'One kilo of mangoes, please.', ['Gusto mangga ako!', 'Want mango me!', 'Use "Pabili po ng…" — polite and natural.']),
                say('rosa', 'Sige. Sitenta pesos.', 'Okay. Seventy pesos.'),
                you('Ang mahal naman! May tawad po ba?', "That's expensive! Is there a discount?", ['Ang mura!', 'So cheap!', "Then you won't get a discount!"]),
                say('rosa', 'Sige na nga, singkwenta na lang.', 'Oh, fine — fifty, then.'),
                you('Salamat po!', 'Thank you!', ['Ayoko.', "I don't want it.", 'She just gave you a discount!'])
              ])
            }
          ]
        },

        {
          id: 'eat', title: 'Sa Restawran', en: 'At a restaurant', emoji: '🍽️', c: ['#FCE8DC', '#CF7650'],
          level: 2, focus: ['travel', 'food'],
          goal: 'Order food, ask what\'s good, and pay.',
          tips: [
            { h: 'Staff say po to you', p: 'Servers and shop staff use po with customers. Use it back to be friendly.' },
            { h: 'Rice refills', p: 'Some places offer unlimited rice ("unli rice"). Otherwise order "isa pang kanin" (one more rice).' }
          ],
          lessons: [
            {
              id: 'eat1', title: 'Ordering',
              items: [
                w('Gusto ko', 'I want / I like'),
                w('Ayoko', "I don't want", { note: 'Short for "ayaw ko".' }),
                w('Maanghang', 'Spicy'),
                w('Walang yelo', 'No ice'),
                w('Bill po', 'The bill, please', { note: 'Taglish, and what everyone says.' }),
                w('Isa pang kanin', 'One more rice', { polite: 'Isa pa pong kanin' }),
                s('Isang tubig po, walang yelo.', 'One water, please, no ice.', { enAlt: ['One water please no ice'] }),
                s('Ayoko ng maanghang.', "I don't like spicy food.", { enAlt: ["I don't want spicy food"] }),
                s('Ano po ang masarap dito?', "What's good here?", { casual: 'Ano ang masarap dito?' })
              ],
              chat: chat('ate', 'Ordering lunch', [
                say('ate', 'Ano po ang order ninyo?', 'What would you like to order?'),
                you('Ano po ang masarap dito?', "What's good here?", ['Ayoko.', "I don't want.", "You haven't even seen the menu!"]),
                say('ate', 'Masarap po ang sinigang at adobo.', 'The sinigang and the adobo are delicious.'),
                you('Isang adobo po, at isang tubig, walang yelo.', 'One adobo, please, and one water, no ice.', ['Bill po.', 'The bill, please.', "You haven't eaten yet!"]),
                say('ate', 'Sige po. May kanin po?', 'Sure. With rice?'),
                you('Opo, salamat po!', 'Yes, thank you!', ['Hindi, ayoko ng kanin!', "No, I don't want rice!", 'In the Philippines? Brave. Try again!'])
              ])
            }
          ]
        },

        {
          id: 'go', title: 'Pagbiyahe', en: 'Getting around', emoji: '🛺', c: ['#DCF1EC', '#3D9784'],
          level: 2, focus: ['travel'],
          goal: 'Ask for directions and ride a jeepney or tricycle.',
          tips: [
            { h: 'CR = restroom', p: 'Filipinos say "CR" (comfort room) for the toilet. "Nasaan po ang CR?" will get you there.' },
            { h: 'Riding a jeepney', p: 'Pass your fare forward saying "Bayad po". When you want to get off, say "Para po!" loudly — the driver will stop.' }
          ],
          lessons: [
            {
              id: 'go1', title: 'Directions',
              items: [
                w('Nasaan?', 'Where is?'),
                w('Kaliwa', 'Left'),
                w('Kanan', 'Right'),
                w('Diretso', 'Straight ahead', { alt: ['Deretso', 'Diretso lang'] }),
                w('Malapit', 'Near'),
                w('Malayo', 'Far'),
                s('Nasaan po ang CR?', 'Where is the restroom?', { casual: 'Nasaan ang CR?', say: 'Nasaan po ang C R?', enAlt: ['Where is the toilet', 'Where is the bathroom'] }),
                s('Malapit lang.', "It's just nearby.", { enAlt: ["It's nearby", 'Just nearby'] }),
                s('Kumaliwa po kayo.', 'Turn left (respectful).', { casual: 'Kumaliwa ka.', enAlt: ['Turn left'] })
              ]
            },
            {
              id: 'go2', title: 'Jeepney & tricycle',
              items: [
                w('Para po!', 'Stop, please!', { note: 'Say it loudly in a jeepney or tricycle when you want to get off.' }),
                w('Bayad po', "Here's my fare", { note: 'Said while passing your money forward to the driver.' }),
                w('Dito lang po', 'Just here, please'),
                w('Pamasahe', 'Fare'),
                w('Papunta', 'Going to'),
                w('Kanto', 'Street corner'),
                s('Saan po ito papunta?', 'Where is this going?', { alt: ['Saan po papunta ito'], casual: 'Saan ito papunta?' }),
                s('Magkano po ang pamasahe?', 'How much is the fare?', { casual: 'Magkano ang pamasahe?' }),
                s('Sa may kanto lang po.', 'Just at the corner, please.')
              ],
              chat: chat('kuya', 'Riding a jeepney', [
                say('kuya', 'Saan ka?', 'Where to?'),
                you('Sa simbahan po. Magkano po ang pamasahe?', 'To the church. How much is the fare?', ['Saan ka pupunta?', 'Where are you going?', "He's the one asking you!"]),
                say('kuya', 'Trese pesos.', 'Thirteen pesos.'),
                you('Bayad po.', "Here's my fare.", ['Ang mahal naman!', "That's expensive!", 'Jeepney fares are fixed — just pay!']),
                say('kuya', 'Simbahan na!', "We're at the church!"),
                you('Para po! Salamat po!', 'Stop, please! Thank you!', ['Diretso po.', 'Straight ahead.', 'This is your stop!'])
              ])
            }
          ]
        },

        {
          id: 'help', title: 'Tulong!', en: 'Help & health', emoji: '🆘', c: ['#FADFDF', '#CC5E5E'],
          level: 2, focus: ['travel'],
          goal: 'Ask for help, say you\'re lost, and explain what hurts.',
          tips: [
            { h: 'Ask politely', p: '"Pwede po bang magtanong?" (May I ask something?) is the perfect polite opener with any stranger.' },
            { h: 'Emergency number', p: 'In the Philippines, dial 911 for emergencies.' }
          ],
          lessons: [
            {
              id: 'help1', title: 'Help!',
              items: [
                w('Tulong!', 'Help!'),
                w('Masakit', 'It hurts / painful'),
                w('Ulo', 'Head'),
                w('Tiyan', 'Stomach'),
                w('Gamot', 'Medicine'),
                w('Ospital', 'Hospital'),
                s('Masakit ang ulo ko.', 'I have a headache.', { enAlt: ['My head hurts'] }),
                s('Masakit ang tiyan ko.', 'I have a stomachache.', { enAlt: ['My stomach hurts'] }),
                s('Nawawala ako.', "I'm lost.", { enAlt: ['I am lost'] }),
                s('Pwede po bang magtanong?', 'May I ask something?', { alt: ['Puwede po bang magtanong'], casual: 'Pwede bang magtanong?' })
              ]
            }
          ]
        }
      ]
    }
  ];

  window.Tara.course = C;
})();
