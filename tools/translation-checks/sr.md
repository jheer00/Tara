# Serbian: translation check

Second opinion from Meta's NLLB-200 model (facebook/nllb-200-distilled-600M), made by `tools/check_translations.py sr`.

123 phrases · **18 to check** (the model disagrees both ways) · 17 maybe · 88 agree

- **Back**: the model's English for our phrase. **Model says**: how the model would say our English.
- Scores 0–1: how close the back translation is to our English, and the model's phrase to ours.
- The model also makes mistakes — slang, politeness, idioms and short words are often flagged although they are right.
- A native speaker should still read the course.

## Review (December 2026)

Every 🔴 and 🟡 phrase was read and judged by hand.

- **Changed:** grandpa is now *Deda* (standard in Serbia, and what the model uses); *Deka* is still accepted as an answer.
- **Kept, model wrong:** greetings and courtesy words the model misreads: *Doviđenja* ("goodbye" → "the evidence"), *Izvoli/Izvolite* ("here you go"), *Prijatno* ("enjoy your meal"), *Živeli* ("cheers" → "they lived"), *Svaka čast*, *Ćao*.
- The model only reads Serbian in Cyrillic, so phrases were checked from the voice's Cyrillic copy.

## All phrases

| | Where | Phrase | Our English | Back | Model says | Scores |
| --- | --- | --- | --- | --- | --- | --- |
| 🔴 | greet1 | Doviđenja | Goodbye | The Evidence | Sbogom. | 0.0 / 0.13 |
| 🔴 | family2 | Izvoli | Here you go | What is it? | Ovde je. | 0.0 / 0.15 |
| 🔴 | family2 | Prijatno! | Enjoy your meal! | It's pleasant! | Uživajte u obroku! | 0.0 / 0.16 |
| 🔴 | greet1 chat 2 (wrong answer) | Doviđenja! | Goodbye! | Good luck to you! | Da se sbogom! | 0.0 / 0.19 |
| 🔴 | praise | Nema veze! | Never mind! | It doesn't matter! | Bez obzira! | 0.0 / 0.21 |
| 🔴 | family2 (formal) | Izvolite | Here you go | Bringing Out | Ovde je. | 0.0 / 0.27 |
| 🔴 | cafe1 | Živeli! | Cheers! | They lived! | Pozdrav! | 0.0 / 0.31 |
| 🔴 | praise | Bravo! | Well done! | That's good! | Dobro rečeno! | 0.0 / 0.35 |
| 🔴 | praise | Svaka čast! | Hats off! | All the glory! | Svali šapku! | 0.0 / 0.38 |
| 🔴 | greet1 | Ćao | Hi / Bye | What's going on? | Zdravo. | 0.0 / 0.44 |
| 🔴 | praise | Tačno! | Correct! | That's right! | Pravilno! | 0.0 / 0.46 |
| 🔴 | me2 chat 3 | Bravo! Svaka čast! | Bravo! Well done! | Oh, my goodness. | Bravo, dobro rečeno! | 0.0 / 0.47 |
| 🔴 | num2 chat 5 | Izvolite. Prijatno! | Here you go. Have a nice day! | Get out of here. | Dobar dan! | 0.22 / 0.31 |
| 🔴 | greet1 chat 2 | Ćao! Evo, dobro. | Hi! All good. | Here you go, all right. | Sve je u redu. | 0.25 / 0.31 |
| 🔴 | me1 chat 4 (wrong answer) | Dobro sam. | I'm fine. | I'm all right. | -Ja sam u redu. | 0.4 / 0.36 |
| 🔴 | greet2 | Dobro sam | I'm fine | I'm all right | U redu sam. | 0.4 / 0.53 |
| 🔴 | greet2 (formal) | A Vi? | And you? | What about you? | - A ti? - Da. | 0.4 / 0.55 |
| 🔴 | greet1 | Hvala, ćao! | Thanks, bye! | Thank you, man! | Hvala, do svijeta! | 0.4 / 0.56 |
| 🟡 | family2 | Baš je ukusno! | It's really tasty! | It's delicious! | To je zaista ukusno! | 0.0 / 0.62 |
| 🟡 | me2 | Izvini | Sorry / Excuse me | Apologies to you | Izvini mi se. | 0.0 / 0.67 |
| 🟡 | family2 | Sedi! | Sit down! | Have a seat! | Sedni se! | 0.0 / 0.67 |
| 🟡 | praise | Super! | Great! | That's great! | Odlično! | 0.67 / 0.0 |
| 🟡 | me2 (formal) | Izvinite | Sorry / Excuse me | Apologize to Others | Izvini mi se. | 0.0 / 0.7 |
| 🟡 | family2 (formal) | Sedite! | Sit down! | Have a seat! | Sedni se! | 0.0 / 0.71 |
| 🟡 | family1 | Baka | Grandma | The Goat | Baba. | 0.0 / 0.75 |
| 🟡 | praise | Polako! | Easy does it! | Take it easy! | Ujedno! | 0.67 / 0.17 |
| 🟡 | greet1 chat 3 | Ajde, vidimo se! | Okay, see you! | Let's see each other! | U redu, videćemo se! | 0.25 / 0.62 |
| 🟡 | greet1 | Zdravo | Hello | How are you? | Zdravo. | 0.0 / 1.0 |
| 🟡 | num2 | Šest | Six | The Sixth | Šest | 0.0 / 1.0 |
| 🟡 | num2 | Sedam | Seven | Sitting | Sedam | 0.0 / 1.0 |
| 🟡 | num2 | Deset | Ten | The tenth | Deset | 0.0 / 1.0 |
| 🟡 | praise | Odlično! | Excellent! | That's great! | Odlično! | 0.0 / 1.0 |
| 🟡 | me1 chat 2 | Zovem se Ana. Drago mi je! | My name is Ana. Nice to meet you! | My name is Anna. | Ime mi je Ana. | 0.44 / 0.6 |
| 🟡 | me2 | Polako, molim. | Slowly, please. | Take it easy, please. | Povoljno, molim vas. | 0.4 / 0.67 |
| 🟡 | greet2 | A ti? | And you? | What about you? | - A ti? - Da. | 0.4 / 0.8 |
| 🟢 | greet2 chat 3 | Dobro, hvala. A Vi? | Fine, thanks. And you? | All right, thank you. | U redu, hvala. | 0.5 / 0.5 |
| 🟢 | greet1 chat 4 | Vidimo se, ćao! | See you, bye! | I'll see you, man! | Dovideće se, dovide! | 0.5 / 0.52 |
| 🟢 | family2 chat 1 | Izvoli, sedi! Ručak je gotov. | Here you go, sit down! Lunch is ready. | Come on, sit down, lunch is ready. | Evo, sedni, obrok je spreman. | 0.62 / 0.54 |
| 🟢 | me1 | Drago mi je | Nice to meet you | I'm pleased to meet you. | Drago mi je što smo se upoznali. | 0.57 / 0.6 |
| 🟢 | greet1 chat 1 | Ćao! Šta ima? | Hi! What's up? | Hey, what's up? | Zdravo, šta je? | 0.67 / 0.58 |
| 🟢 | me1 chat 3 | I meni! Odakle si? | Same here! Where are you from? | Where are you from? | Slično je i ovde! | 0.75 / 0.5 |
| 🟢 | family1 chat 3 | Lepa je! A ko je ovo? | She's pretty! And who is this? | And who is this? | Ona je lepa! | 0.75 / 0.5 |
| 🟢 | family2 chat 7 | Ma, uzmi još malo! | Oh, have a bit more! | Ma, have some more! | O, ima još malo! | 0.57 / 0.73 |
| 🟢 | num2 chat 1 | Dobar dan! Izvolite? | Good day! What can I get you? | Have a good day, will you? | Dobar dan! | 0.5 / 0.8 |
| 🟢 | me1 | Zovem se Ana. | My name is Ana. | My name is Anna. | Ime mi je Ana. | 0.67 / 0.64 |
| 🟢 | greet2 chat 2 | Dobar dan! Kako ste? | Good day! How are you? | How are you? | Dobar dan! | 0.67 / 0.67 |
| 🟢 | num2 chat 2 | Dobar dan! Koliko košta? | Good day! How much is it? | How much is it? | Dobar dan! | 0.67 / 0.67 |
| 🟢 | cafe1 | Račun, molim. | The bill, please. | Accounts, please. | Račun, molim vas. | 0.5 / 0.85 |
| 🟢 | greet2 | Dobro veče | Good evening | Good afternoon. | Dobra večer. | 0.5 / 0.86 |
| 🟢 | family2 | Hvala, ne mogu više. | Thanks, I can't eat any more. | Thank you, I can't take it anymore. | Hvala, više ne mogu da jedem. | 0.57 / 0.8 |
| 🟢 | greet2 chat 4 (wrong answer) | Laku noć! | Good night! | Have a good night. | Dobra noć! | 0.8 / 0.59 |
| 🟢 | me2 chat 2 (wrong answer) | Laku noć. | Good night. | Have a good night. | Dobra noć. | 0.8 / 0.59 |
| 🟢 | me2 | Malo | A little | Little by little | Malo je. | 0.67 / 0.73 |
| 🟢 | family1 chat 2 (wrong answer) | Dobro jutro. | Good morning. | Good morning to you. | Dobro utro. - Dobro utro. | 0.8 / 0.62 |
| 🟢 | praise | Skoro! | Almost! | Almost there! | Skoro je! | 0.67 / 0.77 |
| 🟢 | family2 chat 2 (wrong answer) | Hvala, gospođo! | Thank you, madam! | Thank you, ma'am! | Hvala vam, gospoѓo! | 0.67 / 0.8 |
| 🟢 | num1 | Koliko košta? | How much is it? | How Much Does It Cost? | Koliko je to? | 0.8 / 0.67 |
| 🟢 | greet2 | Dobro sam, hvala. A ti? | I'm fine, thanks. And you? | I'm fine, thank you. | U redu sam, hvala. | 0.89 / 0.61 |
| 🟢 | greet2 (formal) | Dobro sam, hvala. A Vi? | I'm fine, thanks. And you? | I'm fine, thank you. | U redu sam, hvala. | 0.89 / 0.61 |
| 🟢 | family2 | Još malo? | A bit more? | A little more? | Još malo? | 0.5 / 1.0 |
| 🟢 | me1 chat 4 | Iz inostranstva. A ti? | From abroad. And you? | From abroad. | Iz inostranstva. | 0.67 / 0.86 |
| 🟢 | cafe1 chat 3 | Još nešto? | Anything else? | Is there anything else? | Još šta? | 0.8 / 0.75 |
| 🟢 | num1 | Jedan | One | One | Jedan od njih. | 1.0 / 0.56 |
| 🟢 | greet2 chat 4 | Dobro sam, hvala. | I'm fine, thanks. | I'm fine, thank you. | U redu sam, hvala. | 0.86 / 0.71 |
| 🟢 | greet2 (formal) | Kako ste? | How are you? | How are you? | - Kako si ti? - Dobro. | 1.0 / 0.58 |
| 🟢 | greet2 | Laku noć | Good night | Good night | Dobra noć. | 1.0 / 0.59 |
| 🟢 | family2 | Volim te, bako! | I love you, Grandma! | I love you, Grandpa! | Volim te, baba! | 0.75 / 0.85 |
| 🟢 | num1 | Dva | Two | Two | Dvojica. | 1.0 / 0.6 |
| 🟢 | cafe1 | Jednu kafu, molim. | One coffee, please. | A cup of coffee, please. | Jedno kafu, molim vas. | 0.8 / 0.83 |
| 🟢 | family1 chat 1 | Ko je ovo na slici? | Who is this in the photo? | Who is this in the picture? | Ko je to na slici? | 0.75 / 0.91 |
| 🟢 | greet1 | Ne | No | No, it is not. | Ne, ne. | 0.67 / 1.0 |
| 🟢 | greet2 | Kako si? | How are you? | How are you? | - Kako si ti? - Dobro. | 1.0 / 0.67 |
| 🟢 | me1 chat 1 | Zdravo! Ja sam Jelena. Kako se zoveš? | Hi! I'm Jelena. What's your name? | Hello, I'm Elena, what's your name? | Zdravo, ja sam Jelena, kako se zoveš? | 0.67 / 1.0 |
| 🟢 | me2 | Ne razumem. | I don't understand. | I don't understand what you're saying. | - Ne razumem. | 0.67 / 1.0 |
| 🟢 | family1 | Tata | Dad | Father | Otača. | 1.0 / 0.67 |
| 🟢 | num1 | Tri | Three | Three | Tri godine. | 1.0 / 0.67 |
| 🟢 | me2 chat 4 | Hvala, deda! | Thanks, Grandpa! | Thank you, grandpa! | Hvala, dedo! | 0.8 / 0.9 |
| 🟢 | greet1 | Hvala | Thank you | Thank You | Hvala vam. | 1.0 / 0.71 |
| 🟢 | num1 | Dva, molim. | Two, please. | Two, please. | Dve, molim vas. | 1.0 / 0.73 |
| 🟢 | greet1 chat 4 (wrong answer) | Dobro jutro! | Good morning! | Good morning to you! | Dobro utro! | 0.8 / 0.95 |
| 🟢 | greet2 | Dobro jutro | Good morning | Good morning to you. | Dobro utro. | 0.8 / 0.95 |
| 🟢 | num2 | Osam | Eight | The Eight | Osum | 1.0 / 0.75 |
| 🟢 | cafe1 | Kafa | Coffee | Coffee | Kafe | 1.0 / 0.75 |
| 🟢 | greet1 | Molim | Please / You're welcome | Please | Molim te. | 1.0 / 0.77 |
| 🟢 | me2 | Učim srpski. | I'm learning Serbian. | I am learning Serbian. | Učeo sam srpski. | 1.0 / 0.77 |
| 🟢 | greet2 | Dobar dan | Good day / Hello | Have a good day | Dobar dan. | 0.8 / 1.0 |
| 🟢 | greet2 chat 1 | Dobar dan! | Good day! | Have a good day! | Dobar dan! | 0.8 / 1.0 |
| 🟢 | greet2 chat 2 (wrong answer) | Ćao! Kako si? | Hi! How are you? | Hi, how are you? | Zdravo, kako si? | 1.0 / 0.8 |
| 🟢 | family2 chat 2 | Hvala, bako! | Thank you, Grandma! | Thank you, Grandma! | Hvala, baba! | 1.0 / 0.8 |
| 🟢 | cafe1 chat 4 | Ne, hvala. | No, thanks. | No, thank you. | Ne, hvala. | 0.8 / 1.0 |
| 🟢 | greeting | Dobar dan | Good day | Have a good day | Dobar dan. | 0.8 / 1.0 |
| 🟢 | me1 (formal) | Odakle ste? | Where are you from? | Where are you from? | Odakle si ti? | 1.0 / 0.82 |
| 🟢 | me1 | Odakle si? | Where are you from? | Where are you from? | Odakle si ti? | 1.0 / 0.86 |
| 🟢 | me2 chat 2 | Malo. Učim srpski. | A little. I'm learning Serbian. | I'm learning Serbian. | Malo, učim srpski. | 0.86 / 1.0 |
| 🟢 | me2 chat 4 (wrong answer) | Hvala, gospodine! | Thank you, sir! | Thank you, sir! | Hvala vam, gospodine! | 1.0 / 0.88 |
| 🟢 | me1 (formal) | Kako se zovete? | What's your name? | What's your name? | Kako se zoveš? | 1.0 / 0.89 |
| 🟢 | me2 (formal) | Govorite li engleski? | Do you speak English? | Do you speak English? | Govoriš li engleski? | 1.0 / 0.92 |
| 🟢 | family1 chat 4 (wrong answer) | Ovo je moja brat. | This is my brother. | This is my brother. | Ovo je moj brat. | 1.0 / 0.97 |
| 🟢 | greet1 | Da | Yes | Yes, it is. | Da, da. | 1.0 / 1.0 |
| 🟢 | me1 | Kako se zoveš? | What's your name? | What's your name? | Kako se zoveš? | 1.0 / 1.0 |
| 🟢 | me1 | Prijatelj | Friend | A Friend | Prijatelj | 1.0 / 1.0 |
| 🟢 | me1 | Ovo je moj prijatelj. | This is my friend. | This is my friend. | Ovo je moj prijatelj. | 1.0 / 1.0 |
| 🟢 | me1 chat 5 | Iz Beograda! | From Belgrade! | From Belgrade! | Iz Beograda! | 1.0 / 1.0 |
| 🟢 | me2 | Govorim malo srpski. | I speak a little Serbian. | I speak a little Serbian. | Govorim malo srpski. | 1.0 / 1.0 |
| 🟢 | me2 | Govoriš li engleski? | Do you speak English? | Do you speak English? | Govoriš li engleski? | 1.0 / 1.0 |
| 🟢 | me2 chat 1 | Govoriš li srpski? | Do you speak Serbian? | Do you speak Serbian? | Govoriš li srpski? | 1.0 / 1.0 |
| 🟢 | family1 | Mama | Mum | Mother | Mama! | 1.0 / 1.0 |
| 🟢 | family1 | Deda | Grandpa | The Grandfather | Deda | 1.0 / 1.0 |
| 🟢 | family1 | Brat | Brother | Brother | Brat | 1.0 / 1.0 |
| 🟢 | family1 | Sestra | Sister | The Sister | Sestra. | 1.0 / 1.0 |
| 🟢 | family1 | Tetka | Aunt | Aunt | Tetka. | 1.0 / 1.0 |
| 🟢 | family1 | Ujak | Uncle (mum's brother) | Uncle | Ujak. | 1.0 / 1.0 |
| 🟢 | family1 | Ovo je moja mama. | This is my mum. | This is my mom. | Ovo je moja mama. | 1.0 / 1.0 |
| 🟢 | family1 | Ovo je moj brat. | This is my brother. | This is my brother. | Ovo je moj brat. | 1.0 / 1.0 |
| 🟢 | family1 chat 2 | Ovo je moja sestra. | This is my sister. | This is my sister. | Ovo je moja sestra. | 1.0 / 1.0 |
| 🟢 | num1 | Četiri | Four | Four | Četiri | 1.0 / 1.0 |
| 🟢 | num1 | Pet | Five | Five | Pet. | 1.0 / 1.0 |
| 🟢 | num2 | Devet | Nine | The Nine | Devet | 1.0 / 1.0 |
| 🟢 | num2 | Sto | A hundred | One Hundred | Sto. | 1.0 / 1.0 |
| 🟢 | num2 | Sto dinara. | A hundred dinars. | A hundred dinars. | Sto dinara. | 1.0 / 1.0 |
| 🟢 | cafe1 | Voda | Water | Water | Voda | 1.0 / 1.0 |
| 🟢 | cafe1 | Čaj | Tea | Tea | Čaj | 1.0 / 1.0 |
| 🟢 | cafe1 | Pivo | Beer | Beer | Pivo | 1.0 / 1.0 |
