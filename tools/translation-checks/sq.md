# Albanian: translation check

Second opinion from Meta's NLLB-200 model (facebook/nllb-200-distilled-600M), made by `tools/check_translations.py sq`.

279 phrases · **40 to check** (the model disagrees both ways) · 44 maybe · 195 agree

- **Back**: the model's English for our phrase. **Model says**: how the model would say our English.
- Scores 0–1: how close the back translation is to our English, and the model's phrase to ours.
- The model also makes mistakes — slang, politeness, idioms and short words are often flagged although they are right.
- A native speaker should still read the course.

## Review (December 2026)

Every 🔴 and 🟡 phrase was read and judged by hand.

- **Changed:** the "oops" word *Gati!* — it means "ready" as well as "almost" — became the unambiguous *Pothuajse!*.
- **Kept, model wrong:** almost all flags are idioms and polite formulas the model translates word by word: *Urdhëroni* ("here you go", from "to command"), *Ju bëftë mirë* ("enjoy your meal"), *Më ka marrë malli* ("I've missed you" — the model says "I'm sick of you"), *Gëzuar*, *Pa merak*, family titles (*halla*, *daja*) and single words like *majtas* (left → "milk").
- Still worth a native speaker's ear: how natural the conversations sound, and Gheg vs. standard wording for Kosovo families.

## All phrases

| | Where | Phrase | Our English | Back | Model says | Scores |
| --- | --- | --- | --- | --- | --- | --- |
| 🔴 | praise | Bravo! | Well done! | That's good! | Shumë mirë! | 0.0 / 0.13 |
| 🔴 | feel1 | Pa merak! | No worries! | Don't worry about it! | Mos u shqetësoni! | 0.0 / 0.17 |
| 🔴 | relatives1 | Halla | Aunt (dad's sister) | What's going on? | Teta | 0.0 / 0.22 |
| 🔴 | food1 | Gëzuar! | Cheers! | I'm pleased to meet you. | Përshëndetje! | 0.0 / 0.22 |
| 🔴 | food1 (casual) | T'u bëftë mirë! | Enjoy your meal! | Good luck to you! | Shijoni ushqimin tuaj! | 0.0 / 0.23 |
| 🔴 | food1 | Ju bëftë mirë! | Enjoy your meal! | Good luck to you! | Shijoni ushqimin tuaj! | 0.0 / 0.24 |
| 🔴 | relatives2 | Urdhëro! | Please, go ahead / Here you go | Give the order! | Ju lutem, vazhdoni. | 0.0 / 0.25 |
| 🔴 | relatives1 | Daja | Uncle (mum's brother) | My Daughter | Xhaxhai. | 0.0 / 0.36 |
| 🔴 | praise | E saktë! | Correct! | That's right! | Po ashtu! | 0.0 / 0.4 |
| 🔴 | greet1 chat 2 (wrong answer) | Mirupafshim! | Goodbye! | I'll see you later. | Mirëdite! | 0.0 / 0.42 |
| 🔴 | feel1 | Më vjen mirë | I'm glad | It's good to see you. | Jam i lumtur. | 0.0 / 0.42 |
| 🔴 | num2 chat 1 | Mirëdita! Urdhëroni? | Hello! What can I get you? | Good morning, will you take your orders? | Çfarë mund t'ju jap? | 0.15 / 0.27 |
| 🔴 | relatives2 (formal) | Uluni! | Sit down! | Have a seat! | U ul! | 0.0 / 0.44 |
| 🔴 | travel1 | Drejt | Straight on | That's right. | Të drejtpërdrejtë. | 0.0 / 0.45 |
| 🔴 | greet2 chat 3 | Gëzohem! Urdhëroni çelësin. | Nice to meet you! Here is your key. | Order the key. | Më vjen mirë të takohemi. | 0.25 / 0.24 |
| 🔴 | praise | S'ka gjë! | It's nothing! | It's all right! | Nuk është asgjë! | 0.0 / 0.52 |
| 🔴 | feel1 | Sa mirë! | How nice! | Oh, that's good. | Sa bukur! | 0.0 / 0.53 |
| 🔴 | work2 | Afati | The deadline | Approaching | Afati i fundit | 0.0 / 0.53 |
| 🔴 | food1 chat 1 | Urdhëro, ha! Ju bëftë mirë! | Go on, eat! Enjoy your meal! | Order, eat, have a good day! | Hajde, hani, shijoni ushqimin tuaj! | 0.18 / 0.36 |
| 🔴 | travel1 | Majtas | Left | Milk | Të majtë | 0.0 / 0.57 |
| 🔴 | greet2 (formal) | Po ju? | And you? | What about you? | Dhe ti? | 0.4 / 0.18 |
| 🔴 | opinion1 | Jam dakord. | I agree. | I'm with you. | Unë pajtohem. | 0.4 / 0.18 |
| 🔴 | relatives2 chat 1 | Oh, mirë se erdhe, shpirt! | Oh, welcome, my dear! | Oh, good to see you, sweetheart! | Mirë se vini, e dashur! | 0.0 / 0.59 |
| 🔴 | travel2 chat 1 | Mirëmbrëma! Urdhëroni? | Good evening! How can I help? | Good afternoon, can you order? | Në çfarë mund të ndihmoj? | 0.36 / 0.27 |
| 🔴 | relatives2 (formal) | Urdhëroni! | Please, go ahead / Here you go | Get the fuck out of here! | Ju lutem, vazhdoni. | 0.29 / 0.38 |
| 🔴 | relatives1 chat 4 | Mirë është. Të fala nga gjyshja! | She's well. Grandma says hi! | It's all right, thanks to Grandma. | Ajo është mirë, gjyshja thotë përshëndetje! | 0.22 / 0.5 |
| 🔴 | relatives2 chat 2 (wrong answer) | Mirupafshim, gjyshe! | Goodbye, Grandma! | I'll see you later, Grandma. | Largimi, gjyshja! | 0.25 / 0.48 |
| 🔴 | plans1 chat 4 | Po, patjetër! Në cilën orë? | Yes, of course! At what time? | Yeah, sure, what time? | Po, sigurisht! | 0.44 / 0.29 |
| 🔴 | work2 chat 4 (wrong answer) | Pa merak, Gashi! | No worries, Gashi! | Don't worry about it, Gashi! | Mos u shqetësoni, Gashi! | 0.29 / 0.44 |
| 🔴 | family1 chat 3 | Sa i bukur! Po kjo kush është? | How handsome! And who is this? | Who's that? | Kush është ky? | 0.29 / 0.49 |
| 🔴 | greet2 (casual) | Më fal | Sorry / Excuse me | I'm sorry about that. | Më vjen keq. | 0.4 / 0.4 |
| 🔴 | relatives2 | Mirë se të gjeta! | Glad to find you well! | It's good to see you! | Më vjen mirë që je mirë! | 0.29 / 0.51 |
| 🔴 | relatives2 (formal) | Mirë se ju gjeta! | Glad to find you well! | It's good to meet you! | Më vjen mirë që je mirë! | 0.29 / 0.51 |
| 🔴 | greet1 | Mirupafshim | Goodbye | I'm going to say goodbye. | Mirëdite. | 0.4 / 0.42 |
| 🔴 | greet2 | Më falni | Sorry / Excuse me | I'm sorry about that. | Më vjen keq. | 0.4 / 0.42 |
| 🔴 | relatives2 chat 4 | Mirë jam. Më ka marrë malli për ty! | I'm good. I've missed you! | I'm fine, I'm sick of you! | Jam mirë, më mungove ti! | 0.44 / 0.46 |
| 🔴 | talk1 chat 1 | Ç'kemi! Si e kalove fundjavën? | Hey! How was your weekend? | How'd you spend the weekend? | Si ishte fundjava jote? | 0.4 / 0.52 |
| 🔴 | greet2 | Po ti? | And you? | What about you? | Dhe ti? | 0.4 / 0.55 |
| 🔴 | greet2 chat 2 | Mirëdita! Unë quhem Ana. | Good afternoon! My name is Ana. | Hello, my name is Anna. | Unë jam Ana. | 0.44 / 0.57 |
| 🔴 | relatives2 chat 2 | Mirë se të gjeta, gjyshe! | Glad to find you well, Grandma! | It's good to see you, Grandma! | Më vjen mirë që je mirë, gjyshja! | 0.44 / 0.59 |
| 🟡 | feel1 | Vërtet? | Really? | Is that right? | - Me të vërtetë? | 0.0 / 0.63 |
| 🟡 | greet1 chat 1 | Ç'kemi! Si je? | Hey! How are you? | What do we got? | Si je? | 0.0 / 0.67 |
| 🟡 | me1 | Shok | Friend (male) | It's my friend. | Miqtë | 0.67 / 0.0 |
| 🟡 | travel1 | Larg | Far | Get out of here. | Shumë larg. | 0.0 / 0.67 |
| 🟡 | greet2 chat 4 (wrong answer) | S'ka problem. | No problem. | It's all right. | Nuk ka asnjë problem. | 0.0 / 0.69 |
| 🟡 | work1 | Kolegu | The colleague | Co-worker | Kolegji | 0.0 / 0.77 |
| 🟡 | relatives1 | Të fala nga gjyshja! | Grandma says hi! | Thank you from Grandma! | Buzëqeshja po përshëndet! | 0.57 / 0.23 |
| 🟡 | plans1 | Pasnesër | The day after tomorrow | Afternoon | Pas nesërme. | 0.0 / 0.84 |
| 🟡 | greet2 | S'ka problem | No problem | It's all right. | Nuk ka problem. | 0.0 / 0.85 |
| 🟡 | praise | Shkëlqyeshëm! | Excellent! | That's awful! | E shkëlqyeshme! | 0.0 / 0.85 |
| 🟡 | praise | Pothuajse! | Almost! | Almost there! | Prap! Prap! | 0.67 / 0.22 |
| 🟡 | greet2 | Gëzohem! | Nice to meet you! | I'm pleased to meet you. | Më vjen mirë të takohem! | 0.57 / 0.33 |
| 🟡 | work1 | Takim | Meeting | I'll meet you. | Takimi | 0.0 / 0.91 |
| 🟡 | talk2 | Pastaj | Then / After that | And then... | Atëherë... | 0.67 / 0.31 |
| 🟡 | greet1 | Përshëndetje | Hello | What's going on? | Përshëndetje. | 0.0 / 1.0 |
| 🟡 | greet1 | Po | Yes | Oh, yeah. | Po, po. | 0.0 / 1.0 |
| 🟡 | num2 | Nëntë | Nine | The Ninth | Nëntë | 0.0 / 1.0 |
| 🟡 | num2 | Dhjetë | Ten | Twelve | Dhjetë | 0.0 / 1.0 |
| 🟡 | relatives2 chat 4 (wrong answer) | Më falni, zonjë. | Excuse me, madam. | I'm sorry about that, ma'am. | Më falni, zonjë. | 0.0 / 1.0 |
| 🟡 | food1 chat 2 (wrong answer) | Më falni! | Excuse me! | I'm sorry about that. | Më falni! | 0.0 / 1.0 |
| 🟡 | travel2 | Mëngjesi | Breakfast | In the morning | Mëngjesi | 0.0 / 1.0 |
| 🟡 | work1 | Shefi | The boss | Chief. | Shefi. | 0.0 / 1.0 |
| 🟡 | me1 chat 3 | Gëzohem! Nga je? | Nice to meet you! Where are you from? | Where are you from? | Më vjen mirë të takohemi. | 0.75 / 0.26 |
| 🟡 | me2 chat 3 | Të lumtë! Shumë mirë! | Well done! Very good! | Happy, that's good! | Shumë mirë! | 0.33 / 0.69 |
| 🟡 | feel1 chat 2 | Urime! Sa mirë! | Congratulations! How nice! | Congratulations, that's great. | Urime! Sa bukur! | 0.33 / 0.74 |
| 🟡 | work2 chat 3 | Mirë. Afati është nesër. | Good. The deadline is tomorrow. | All right, the date's tomorrow. | Mirë, afati i fundit është nesër. | 0.25 / 0.83 |
| 🟡 | work2 (casual) | A ke pak kohë? | Do you have a moment? | Do you have any time? | Keni një minutë? | 0.75 / 0.36 |
| 🟡 | talk1 chat 5 | Bukur! Unë fjeta gjithë fundjavën. | Nice! I slept the whole weekend. | I've been dreaming all weekend. | Kam fjetur gjithë fundjavën. | 0.36 / 0.78 |
| 🟡 | me2 (casual) | Ngadalë, të lutem. | Slowly, please. | Slow down, please. | Lini ngadalë, ju lutem. | 0.4 / 0.76 |
| 🟡 | relatives1 | Të gjithë mirë, faleminderit! | Everyone's fine, thanks! | All right, thank you! | Të gjithë janë mirë, faleminderit! | 0.25 / 0.92 |
| 🟡 | relatives1 chat 3 | Po gjyshja si është? | And how's Grandma? | What about Grandma? | Si është gjyshja? | 0.33 / 0.86 |
| 🟡 | relatives1 | Kushëriri | Cousin (male) | Cousin | Vëllezër | 1.0 / 0.24 |
| 🟡 | work2 (casual) | Më fal për vonesën. | Sorry for the delay. | I'm sorry I was late. | Më falni për vonesën. | 0.29 / 0.95 |
| 🟡 | me2 | Ngadalë, ju lutem. | Slowly, please. | Slow down, please. | Lini ngadalë, ju lutem. | 0.4 / 0.86 |
| 🟡 | me1 chat 4 (wrong answer) | Mirë, faleminderit. | Good, thanks. | All right, thank you. | Mirë, faleminderit. | 0.33 / 1.0 |
| 🟡 | plans1 | Nesër | Tomorrow | I'll see you tomorrow. | Nesër. | 0.33 / 1.0 |
| 🟡 | work2 | Më falni për vonesën. | Sorry for the delay. | Sorry I'm late. | Më falni për vonesën. | 0.33 / 1.0 |
| 🟡 | greet1 | Mirëdita | Good afternoon / Hello | Good afternoon. | Pasdite e mirë. | 1.0 / 0.36 |
| 🟡 | greeting | Mirëdita | Good afternoon | Good afternoon. | Pasdite e mirë. | 1.0 / 0.36 |
| 🟡 | talk1 | E kalova shumë mirë. | I had a great time. | I had a really good time. | Kam kaluar një kohë të shkëlqyeshme. | 1.0 / 0.37 |
| 🟡 | travel1 | Djathtas | Right | On the right. | E drejtë. | 1.0 / 0.38 |
| 🟡 | greet1 | Jo | No | No, not at all. | Jo, jo. | 0.4 / 1.0 |
| 🟡 | num2 | Njëqind lekë. | A hundred lek. | One hundred drugs. | Njëqind lekë. | 0.4 / 1.0 |
| 🟡 | me2 | Nuk e kuptoj. | I don't understand. | I don't know what you're saying. | Nuk e kuptoj. | 0.44 / 1.0 |
| 🟢 | food1 | Edhe pak? | A bit more? | A little more? | Pak më shumë? | 0.5 / 0.4 |
| 🟢 | praise | Të lumtë! | Nice one! | The happy ones! | E bukur! | 0.5 / 0.4 |
| 🟢 | greet1 | Mirëmbrëma | Good evening | Good afternoon. | Një mbrëmje e mirë. | 0.5 / 0.43 |
| 🟢 | talk1 chat 2 | E kalova shumë mirë. Isha te gjyshja. | I had a great time. I was at Grandma's. | I had a really good time. | Isha në shtëpinë e gjyshes. | 0.5 / 0.43 |
| 🟢 | food2 chat 1 | Mirëdita! Çfarë dëshironi? | Hello! What would you like? | What do you want? | Çfarë do të donit? | 0.5 / 0.54 |
| 🟢 | relatives2 | Më ka marrë malli për ty. | I've missed you. | I'm sick of you. | Më ke munguar. | 0.57 / 0.49 |
| 🟢 | talk1 chat 3 | Sa mirë! Çfarë bëtë? | How nice! What did you do? | What have you done? | Çfarë ke bërë? | 0.5 / 0.58 |
| 🟢 | relatives2 chat 3 | Urdhëro, ulu! Si je? | Come in, sit down! How are you? | Order, sit down! How are you? | Shko brenda, uluni! | 0.73 / 0.41 |
| 🟢 | plans1 chat 3 | Do të dalim për darkë. A do të vish me ne? | We're going out for dinner. Will you come with us? | We're going out to dinner. | Do të dilni me ne? | 0.57 / 0.57 |
| 🟢 | family1 | Gjyshja | Grandmother | My grandmother. | Buzëqeshja | 0.67 / 0.47 |
| 🟢 | relatives2 | Mirë se erdhe! | Welcome! | You're welcome to come! | Mirë se vini! | 0.5 / 0.67 |
| 🟢 | relatives2 (formal) | Mirë se erdhët! | Welcome! | You're welcome to come! | Mirë se vini! | 0.5 / 0.67 |
| 🟢 | relatives2 chat 5 | Edhe mua, shpirt! | Me too, my dear! | Me too, sweetheart! | Edhe unë, e dashur! | 0.57 / 0.62 |
| 🟢 | greet2 | Si je? | How are you? | - How are you? - Good. | Si po shkon? | 0.8 / 0.4 |
| 🟢 | food2 | Llogarinë, ju lutem. | The bill, please. | Renters, please. | Faturën, ju lutem. | 0.5 / 0.71 |
| 🟢 | talk2 | U takova me shokët. | I met up with friends. | I met some friends. | Kam takuar miqtë. | 0.75 / 0.47 |
| 🟢 | work2 | A keni pak kohë? | Do you have a moment? | Do you have any time? | Keni një minutë? | 0.75 / 0.47 |
| 🟢 | greet2 (formal) | Si jeni? | How are you? | How you doing? | Si po shkon? | 0.8 / 0.44 |
| 🟢 | travel1 chat 3 | Drejt, pastaj majtas. | Straight on, then left. | Right, then left. | Në të drejtën, pastaj në të majtë. | 0.57 / 0.67 |
| 🟢 | me1 chat 2 | Unë quhem Ana. Gëzohem! | My name is Ana. Nice to meet you! | My name is Ana. | Më quhet Ana. | 0.67 / 0.61 |
| 🟢 | greet1 chat 3 | Shumë mirë! Shihemi nesër! | Very good! See you tomorrow! | I'll see you tomorrow! | Të shohim nesër! | 0.67 / 0.62 |
| 🟢 | feel1 chat 1 | Kam një lajm: u fejova! | I have news: I got engaged! | I've got news for you: I screwed up! | Kam lajme: jam fejuar! | 0.62 / 0.68 |
| 🟢 | num2 chat 5 | Urdhëroni. Faleminderit! | Here you go. Thank you! | Thank you. | Ju lutem, ju faleminderit! | 0.67 / 0.65 |
| 🟢 | greet1 | Mirëmëngjes | Good morning | Good morning to you. | Mirëdite. | 0.8 / 0.53 |
| 🟢 | greet1 chat 4 (wrong answer) | Mirëmëngjes! | Good morning! | Good morning to you! | Mirëdite! | 0.8 / 0.53 |
| 🟢 | work2 chat 4 | Në rregull, zoti Gashi. Më falni për vonesën. | All right, Mr Gashi. Sorry for the delay. | All right, Mr. Gashi, I'm sorry I was late. | Më falni për vonesën. | 0.67 / 0.67 |
| 🟢 | greet1 chat 2 | Mirë, faleminderit. Po ti? | Good, thanks. And you? | All right, thank you. | Mirë, faleminderit. | 0.5 / 0.85 |
| 🟢 | talk2 (formal) | Ku ishit? | Where were you? | Where have you been? | Ku ishe ti? | 0.57 / 0.78 |
| 🟢 | work1 chat 1 | Si je? Ke shumë punë sot? | How are you? Lots of work today? | Are you busy today? | Ke shumë punë sot? | 0.5 / 0.85 |
| 🟢 | work1 chat 4 | Po. Pastaj punoj nga shtëpia. | Yes. Then I'm working from home. | Yeah, then I work from home. | Po, atëherë jam duke punuar nga shtëpia. | 0.67 / 0.68 |
| 🟢 | greet1 | Faleminderit, mirupafshim! | Thank you, goodbye! | Thank you. Bye. | Faleminderit, lamtumirë! | 0.67 / 0.7 |
| 🟢 | food1 chat 5 | Ah, ha edhe pak, s'ke ngrënë asgjë! | Oh, eat a bit more, you haven't eaten anything! | Ah, eat some more, you didn't eat anything! | Oh, hani pak më shumë, nuk keni ngrënë asgjë! | 0.67 / 0.7 |
| 🟢 | talk2 chat 5 | Mirë bëre. Më pëlqen kur argëtohesh. | Good for you. I like it when you have fun. | I like it when you're having fun. | Më pëlqen kur ke argëtim. | 0.71 / 0.66 |
| 🟢 | greet1 chat 4 | Shihemi! | See you! | I'll see you around! | Do shihemi! | 0.57 / 0.82 |
| 🟢 | talk2 | Ku ishe? | Where were you? | Where have you been? | Ku ishe ti? | 0.57 / 0.82 |
| 🟢 | me1 chat 4 | Jetoj jashtë shtetit. Po ti? | I live abroad. And you? | I live abroad. | Unë jetoj jashtë vendit. | 0.75 / 0.65 |
| 🟢 | talk1 | Fjeta shumë. | I slept a lot. | He slept a lot. | Kam fjetur shumë. | 0.67 / 0.74 |
| 🟢 | family1 chat 1 | Kush është ky në foto? | Who is this in the photo? | Who's that in the picture? | Kush është në foto? | 0.5 / 0.92 |
| 🟢 | feel1 (formal) | Mos u mërzitni! | Don't be upset! | Don't bother! | Mos u mërzit! | 0.5 / 0.92 |
| 🟢 | me2 chat 2 | Pak. Po mësoj shqip. | A little. I'm learning Albanian. | I'm learning the alphabet. | Po mësoj shqip. | 0.57 / 0.88 |
| 🟢 | talk1 | Dolëm për darkë. | We went out for dinner. | We went out to dinner. | Shkuam jashtë për darkë. | 0.89 / 0.58 |
| 🟢 | work1 chat 2 | Po, kam një takim në orën dy. | Yes, I have a meeting at two. | Yeah, I have an appointment at 2:00. | Po, kam një takim në dy. | 0.55 / 0.92 |
| 🟢 | family1 chat 5 | Sa e bukur! | How pretty! | How lovely! | Sa e bukur! | 0.5 / 1.0 |
| 🟢 | feel1 | Mos u mërzit! | Don't be upset! | Don't bother! | Mos u mërzit! | 0.5 / 1.0 |
| 🟢 | travel2 | A përfshihet mëngjesi? | Is breakfast included? | Does it include breakfast? | A përfshihet mëngjesi? | 0.5 / 1.0 |
| 🟢 | plans1 | Do të vij më vonë. | I'll come later. | I'll be right back. | Do të vij më vonë. | 0.5 / 1.0 |
| 🟢 | opinion1 | Ndoshta | Maybe | Maybe you should. | Ndoshta. | 0.5 / 1.0 |
| 🟢 | opinion1 chat 4 | Ke të drejtë. | You're right. | You're right about that. | Ju keni të drejtë. | 0.67 / 0.83 |
| 🟢 | me1 chat 1 | Përshëndetje! Unë jam Genti. Si quhesh? | Hi! I'm Genti. What's your name? | Hello, I'm Gentile, what's your name? | Përshëndetje, unë jam Genti. | 0.67 / 0.84 |
| 🟢 | travel2 chat 5 | Shumë mirë. Mëngjesi përfshihet. | Very good. Breakfast is included. | Very well, breakfast is included. | Shumë mirë, mëngjesi është i përfshirë. | 0.67 / 0.84 |
| 🟢 | travel2 | Në cilën orë? | At what time? | What time is it? | Në çfarë orës? | 0.8 / 0.72 |
| 🟢 | work2 chat 1 | Mirëmëngjes! A e mbarove raportin? | Good morning! Did you finish the report? | Good morning, did you finish the report? | E keni përfunduar raportin? | 1.0 / 0.52 |
| 🟢 | greet2 chat 1 | Mirëdita! Si quheni? | Good afternoon! What is your name? | What's your name? | Më pasdite, si quheni? | 0.75 / 0.79 |
| 🟢 | talk2 chat 3 | Po pastaj? | And then? | And then what? | Dhe pastaj? | 0.8 / 0.74 |
| 🟢 | relatives1 | Si janë në shtëpi? | How is everyone at home? | How are they at home? | Si janë të gjithë në shtëpi? | 0.75 / 0.8 |
| 🟢 | food2 chat 3 | Diçka tjetër? | Anything else? | Is there anything else? | Çfarë tjetër? | 0.8 / 0.75 |
| 🟢 | opinion1 | Varet | It depends | It depends. | Varet nga kjo. | 1.0 / 0.56 |
| 🟢 | relatives2 | Ulu! | Sit down! | Sit down! | U ul! | 1.0 / 0.57 |
| 🟢 | work2 | Mirëmëngjes, zoti Gashi. | Good morning, Mr Gashi. | Good morning to you, Mr. Gashi. | Mirëdite, Z. Gashi. | 0.89 / 0.68 |
| 🟢 | feel1 chat 5 | Mos u mërzit, do të kalojë! | Don't worry, it'll pass! | Don't worry, it will pass! | Mos u shqetësoni, do të kalojë! | 0.75 / 0.83 |
| 🟢 | work1 | Kam një takim në orën dy. | I have a meeting at two. | I have an appointment at 2:00. | Kam një takim në dy. | 0.67 / 0.91 |
| 🟢 | opinion1 chat 1 | Kjo kafene e re është shumë e mirë! | This new café is really good! | This new cafe is very good! | Kjo kafe e re është vërtet e mirë! | 0.75 / 0.84 |
| 🟢 | talk2 chat 1 | Ku ishe dje, shpirt? | Where were you yesterday, dear? | Where were you yesterday, sweetheart? | Ku ishe dje, e dashur? | 0.8 / 0.79 |
| 🟢 | num2 chat 2 | Mirëdita! Sa kushton? | Hello! How much is it? | How much is it? | Sa kushton? | 0.8 / 0.8 |
| 🟢 | talk1 | Si e kalove fundjavën? | How was your weekend? | How was your weekend? | Si ishte fundjava jote? | 1.0 / 0.6 |
| 🟢 | talk1 (formal) | Si e kaluat fundjavën? | How was your weekend? | How was your weekend? | Si ishte fundjava jote? | 1.0 / 0.6 |
| 🟢 | talk1 | Isha te gjyshja. | I was at Grandma's. | I was my grandmother's. | Isha te gjyshja. | 0.6 / 1.0 |
| 🟢 | me2 chat 2 (wrong answer) | Natën e mirë. | Good night. | Have a good night. | Një natë e mirë. | 0.8 / 0.81 |
| 🟢 | travel1 | Afër | Near | It's close. | Afërsisht | 1.0 / 0.62 |
| 🟢 | opinion1 chat 4 (wrong answer) | Keni të drejtë, zonjë. | You're right, madam. | You are right, ma'am. | Ke të drejtë, zonjë. | 0.67 / 0.95 |
| 🟢 | me2 | Flas pak shqip. | I speak a little Albanian. | I speak a little fluent. | Unë flas pak shqip. | 0.75 / 0.88 |
| 🟢 | work2 chat 2 | Ende jo. Do ta dërgoj sot. | Not yet. I'll send it today. | I'll send it today. | Jo akoma, do ta dërgoj sot. | 0.8 / 0.83 |
| 🟢 | food2 | Një ujë pa gaz. | A still water. | A water without gas. | Një ujë i qetë. | 1.0 / 0.64 |
| 🟢 | me2 | Pak | A little | A little bit. | Pak. | 0.67 / 1.0 |
| 🟢 | me2 | Po mësoj shqip. | I'm learning Albanian. | I'm learning the alphabet. | Po mësoj shqip. | 0.67 / 1.0 |
| 🟢 | family1 | Nëna | Mother | My mother. | Nëna | 0.67 / 1.0 |
| 🟢 | family1 | Babai | Father | My father. | Babai | 0.67 / 1.0 |
| 🟢 | family1 | Vëllai | Brother | My brother. | Vëllai | 0.67 / 1.0 |
| 🟢 | family1 | Gjyshi | Grandfather | My grandfather | Gjyshi | 0.67 / 1.0 |
| 🟢 | num1 | Një | One | One of them. | Një | 0.67 / 1.0 |
| 🟢 | num1 | Dy | Two | Two of them. | Dy | 0.67 / 1.0 |
| 🟢 | num1 | Tre | Three | Three of them. | Tre | 0.67 / 1.0 |
| 🟢 | num1 | Pesë | Five | Five of them. | Pesë | 0.67 / 1.0 |
| 🟢 | num2 | Gjashtë | Six | Six of them. | Gjashtë | 0.67 / 1.0 |
| 🟢 | num2 | Shtatë | Seven | Seven of them. | Shtatë | 0.67 / 1.0 |
| 🟢 | relatives1 | Tezja | Aunt (mum's sister) | Aunt | Teta | 1.0 / 0.67 |
| 🟢 | relatives1 | Xhaxhai | Uncle (dad's brother) | My uncle. | Xhaxhai. | 0.67 / 1.0 |
| 🟢 | food1 | Ujë | Water | Water | Uji | 1.0 / 0.67 |
| 🟢 | food1 chat 2 | Faleminderit! Shumë e shijshme! | Thank you! Very tasty! | Thank you, it's delicious. | Faleminderit, shumë e shijshme! | 0.67 / 1.0 |
| 🟢 | feel1 | Urime! | Congratulations! | Congratulations to you! | Urime! | 0.67 / 1.0 |
| 🟢 | feel1 chat 2 (wrong answer) | Më vjen keq. | I'm sorry. | I'm sorry about that. | Më vjen keq. | 0.67 / 1.0 |
| 🟢 | opinion1 chat 2 | Jam dakord, më pëlqen shumë. | I agree, I like it a lot. | I agree, I like it a lot. | Unë pajtohem, më pëlqen shumë. | 1.0 / 0.67 |
| 🟢 | praise | Shumë mirë! | Very good! | That's very good! | Shumë mirë! | 0.67 / 1.0 |
| 🟢 | relatives2 | Si jeni me shëndet? | How is your health? | How's your health? | Si është shëndeti yt? | 1.0 / 0.68 |
| 🟢 | talk2 chat 2 (wrong answer) | Më falni, ku ishit? | Excuse me, where were you? | Excuse me, where were you? | Më falni, ku keni qenë? | 1.0 / 0.68 |
| 🟢 | food1 | Jo, faleminderit, jam ngopur. | No thanks, I'm full. | No, thank you, I'm full. | Jo faleminderit, jam i mbushur. | 0.89 / 0.8 |
| 🟢 | praise | Provo prapë! | Try again! | Try it again! | Provoni përsëri! | 1.0 / 0.69 |
| 🟢 | greet2 | Si quhesh? | What's your name? | What's your name? | Si quhet ti? | 1.0 / 0.7 |
| 🟢 | talk1 (formal) | Çfarë bëtë në fundjavë? | What did you do at the weekend? | What did you do this weekend? | Çfarë bëre në fundjavë? | 0.75 / 0.95 |
| 🟢 | travel2 | A keni një dhomë të lirë? | Do you have a free room? | Do you have a spare room? | Keni një dhomë të lirë? | 0.75 / 0.96 |
| 🟢 | me2 (casual) | A flet anglisht? | Do you speak English? | Do you speak English? | Ju flisni anglisht? | 1.0 / 0.73 |
| 🟢 | food2 | Menyja | The menu | The menu | Menua | 1.0 / 0.73 |
| 🟢 | work1 | Sot punoj nga shtëpia. | Today I'm working from home. | I'm working from home today. | Sot jam duke punuar nga shtëpia. | 1.0 / 0.73 |
| 🟢 | me1 | Jetoj jashtë shtetit. | I live abroad. | I live abroad. | Unë jetoj jashtë vendit. | 1.0 / 0.74 |
| 🟢 | greet2 | Unë quhem Ana. | My name is Ana. | My name is Ana. | Unë jam Ana. | 1.0 / 0.75 |
| 🟢 | greet2 (casual) | Të lutem | Please | Please! Please! | Ju lutem. | 1.0 / 0.75 |
| 🟢 | feel1 | Më vjen keq | I'm sorry | I'm sorry about that. | Më vjen keq. | 0.75 / 1.0 |
| 🟢 | travel2 chat 3 | Po. Për sa netë? | Yes. For how many nights? | How many nights? | Po, për sa netë? | 0.75 / 1.0 |
| 🟢 | talk1 | Çfarë bëre në fundjavë? | What did you do at the weekend? | What did you do this weekend? | Çfarë bëre në fundjavë? | 0.75 / 1.0 |
| 🟢 | plans1 | Nuk e di ende. | I don't know yet. | I don't know yet. | Nuk e di akoma. | 1.0 / 0.75 |
| 🟢 | opinion1 | Nuk jam dakord. | I don't agree. | I don't agree with that. | Nuk jam dakord. | 0.75 / 1.0 |
| 🟢 | me1 | Ky është shoku im. | This is my friend. | This is my friend. | Kjo është miku im. | 1.0 / 0.76 |
| 🟢 | feel1 chat 3 | Faleminderit! Po ti, si je? | Thanks! And you, how are you? | Thank you, how are you? | Faleminderit, dhe ti, si je? | 0.86 / 0.9 |
| 🟢 | feel1 chat 4 | Mirë, por kam shumë punë. | Good, but I have a lot of work. | Okay, but I've got a lot of work to do. | Mirë, por kam shumë punë. | 0.77 / 1.0 |
| 🟢 | opinion1 chat 3 | Por kafeja është pak shtrenjtë, apo jo? | But the coffee is a bit expensive, isn't it? | But coffee is a little expensive, isn't it? | Por kafeja është pak e shtrenjtë, apo jo? | 0.8 / 0.97 |
| 🟢 | plans1 chat 2 | Nuk e di ende. Pse? | I don't know yet. Why? | I don't know yet. | Nuk e di ende. | 0.89 / 0.89 |
| 🟢 | greet1 | Natën e mirë | Good night | Have a good night. | Natën e mirë. | 0.8 / 1.0 |
| 🟢 | greet1 | Faleminderit | Thank you | Thank you very much. | Faleminderit. | 0.8 / 1.0 |
| 🟢 | greet2 (formal) | Si quheni? | What's your name? | What's your name? | Si quhet ti? | 1.0 / 0.8 |
| 🟢 | family1 | Motra | Sister | Sister | Motër. | 1.0 / 0.8 |
| 🟢 | num2 chat 2 (wrong answer) | Natën e mirë! | Good night! | Have a good night! | Natën e mirë! | 0.8 / 1.0 |
| 🟢 | opinion1 | Nuk më pëlqen fare. | I don't like it at all. | I don't like it at all. | Nuk më pëlqen aspak. | 1.0 / 0.81 |
| 🟢 | plans1 (formal) | A do të vini me ne? | Will you come with us? | Will you come with us? | Do të vish me ne? | 1.0 / 0.82 |
| 🟢 | plans1 | Le të takohemi në orën tetë. | Let's meet at eight. | Let's meet at eight. | Të takohemi në tetë. | 1.0 / 0.83 |
| 🟢 | travel2 | Dua të rezervoj një tavolinë. | I'd like to book a table. | I want to reserve a table. | Do të doja të rezervoja një tavolinë. | 1.0 / 0.84 |
| 🟢 | opinion1 | Për mendimin tim, është shtrenjtë. | In my opinion, it's expensive. | In my opinion, it's expensive. | Sipas mendimit tim, është e shtrenjtë. | 1.0 / 0.85 |
| 🟢 | me1 (formal) | Nga jeni? | Where are you from? | Where are you from? | Nga je? | 1.0 / 0.86 |
| 🟢 | me2 chat 1 | A flet shqip? | Do you speak Albanian? | Do you speak Albanian? | A flet shqipisht? | 1.0 / 0.86 |
| 🟢 | me1 chat 5 | Unë jam nga Tirana. | I'm from Tirana. | I'm from Tirana. | Jam nga Tirana. | 1.0 / 0.88 |
| 🟢 | food2 | Çfarë na rekomandoni? | What do you recommend? | What do you recommend? | Çfarë rekomandon? | 1.0 / 0.89 |
| 🟢 | feel1 | Kam shumë punë. | I have a lot of work. | I've got a lot of work to do. | Kam shumë punë. | 0.89 / 1.0 |
| 🟢 | talk2 | Pastaj shkuam në shtëpi. | Then we went home. | Then we went home. | Pastaj shkojmë në shtëpi. | 1.0 / 0.89 |
| 🟢 | plans1 chat 1 | Çfarë do të bësh të shtunën? | What are you doing on Saturday? | What are you doing Saturday? | Çfarë do të bësh të shtunën? | 0.89 / 1.0 |
| 🟢 | work1 | Punoj në një zyrë. | I work in an office. | I work in an office. | Unë punoj në një zyrë. | 1.0 / 0.89 |
| 🟢 | work2 | Do t'ju telefonoj nesër. | I'll call you tomorrow. | I'll call you tomorrow. | Do të të telefonoj nesër. | 1.0 / 0.89 |
| 🟢 | me2 (casual) | Edhe një herë, të lutem. | Once more, please. | One more time, please. | Edhe një herë, ju lutem. | 1.0 / 0.91 |
| 🟢 | me2 | A flisni anglisht? | Do you speak English? | Do you speak English? | Ju flisni anglisht? | 1.0 / 0.91 |
| 🟢 | num1 (formal) | Sa vjeç jeni? | How old are you? | How old are you? | Sa vjeç je? | 1.0 / 0.91 |
| 🟢 | travel1 | A është larg? | Is it far? | Is it far? | Është larg? | 1.0 / 0.91 |
| 🟢 | plans1 (formal) | Çfarë do të bëni nesër? | What will you do tomorrow? | What are you doing tomorrow? | Çfarë do të bësh nesër? | 1.0 / 0.91 |
| 🟢 | family1 chat 2 (wrong answer) | Kjo është vëllai im. | This is my brother. | This is my brother. | Ky është vëllai im. | 1.0 / 0.92 |
| 🟢 | family2 | Sa vëllezër e motra ke? | How many brothers and sisters do you have? | How many brothers and sisters do you have? | Sa vëllezër dhe motra keni? | 1.0 / 0.92 |
| 🟢 | travel1 | Ku është stacioni i autobusit? | Where is the bus station? | Where's the bus station? | Ku është stacioni i autobuseve? | 1.0 / 0.92 |
| 🟢 | plans1 | Do të shkoj te gjyshja. | I'll go to Grandma's. | I'm going to Grandma's. | Unë do të shkoj te gjyshja. | 1.0 / 0.92 |
| 🟢 | talk1 | Pashë një film. | I watched a film. | I saw a movie. | E pashë një film. | 1.0 / 0.93 |
| 🟢 | work1 | Jam me pushime. | I'm on holiday. | I'm on vacation. | Jam në pushime. | 1.0 / 0.93 |
| 🟢 | me1 (formal) | Ku jetoni? | Where do you live? | Where do you live? | Ku jeton? | 1.0 / 0.94 |
| 🟢 | plans1 | A do të vish me ne? | Will you come with us? | Will you come with us? | Do të vish me ne? | 1.0 / 0.94 |
| 🟢 | work1 (formal) | Ku punoni? | Where do you work? | Where do you work? | Ku punon? | 1.0 / 0.94 |
| 🟢 | family2 chat 3 | Unë nuk kam vëllezër, kam vetëm një motër. | I don't have any brothers, I only have one sister. | I don't have any brothers, I only have one sister. | Nuk kam vëllezër, kam vetëm një motër. | 1.0 / 0.95 |
| 🟢 | family2 (formal) | Sa vëllezër e motra keni? | How many brothers and sisters do you have? | How many brothers and sisters do you have? | Sa vëllezër dhe motra keni? | 1.0 / 0.96 |
| 🟢 | opinion1 (formal) | Mendoj se keni të drejtë. | I think you're right. | I think you're right. | Mendoj se ke të drejtë. | 1.0 / 0.96 |
| 🟢 | family2 | Të dua shumë, gjyshe! | I love you so much, Grandma! | I love you so much, Grandma! | Të dua shumë, gjysh! | 1.0 / 0.97 |
| 🟢 | travel1 | Sa kushton bileta? | How much is the ticket? | How much is a ticket? | Sa kushton biletat? | 1.0 / 0.97 |
| 🟢 | travel1 chat 5 | Jo, është afër. Pesë minuta në këmbë. | No, it's close. Five minutes on foot. | No, it's close, five minutes on foot. | Jo, është afër, pesë minuta me këmbë. | 1.0 / 0.97 |
| 🟢 | greet2 | Ju lutem | Please | Please. | Ju lutem. | 1.0 / 1.0 |
| 🟢 | greet2 chat 4 | Faleminderit shumë! | Thank you very much! | Thank you very much! | Faleminderit shumë! | 1.0 / 1.0 |
| 🟢 | me1 | Nga je? | Where are you from? | Where are you from? | Nga je? | 1.0 / 1.0 |
| 🟢 | me1 | Ku jeton? | Where do you live? | Where do you live? | Ku jeton? | 1.0 / 1.0 |
| 🟢 | me2 | Edhe një herë, ju lutem. | Once more, please. | One more time, please. | Edhe një herë, ju lutem. | 1.0 / 1.0 |
| 🟢 | me2 chat 4 | Faleminderit, gjysh! | Thank you, Grandpa! | Thank you, grandpa! | Faleminderit, gjysh! | 1.0 / 1.0 |
| 🟢 | me2 chat 4 (wrong answer) | Faleminderit, zotëri! | Thank you, sir! | Thank you, sir! | Faleminderit, zotëri! | 1.0 / 1.0 |
| 🟢 | family1 | Djali | Son / Boy | The boy | Djali | 1.0 / 1.0 |
| 🟢 | family1 | Vajza | Daughter / Girl | The girl | Vajza | 1.0 / 1.0 |
| 🟢 | family1 | Kjo është nëna ime. | This is my mother. | This is my mom. | Kjo është nëna ime. | 1.0 / 1.0 |
| 🟢 | family1 | Ky është vëllai im. | This is my brother. | This is my brother. | Ky është vëllai im. | 1.0 / 1.0 |
| 🟢 | family1 chat 4 | Kjo është motra ime. | This is my sister. | This is my sister. | Kjo është motra ime. | 1.0 / 1.0 |
| 🟢 | family2 | Familja | The family | The Family | Familja | 1.0 / 1.0 |
| 🟢 | family2 | Kam një vëlla dhe një motër. | I have a brother and a sister. | I have a brother and a sister. | Kam një vëlla dhe një motër. | 1.0 / 1.0 |
| 🟢 | family2 | Nuk kam vëllezër. | I don't have any brothers. | I don't have any brothers. | Nuk kam vëllezër. | 1.0 / 1.0 |
| 🟢 | family2 | Të dua | I love you | I love you. | Të dua. | 1.0 / 1.0 |
| 🟢 | family2 chat 2 (wrong answer) | Të dua. | I love you. | I love you. I love you. | Të dua. | 1.0 / 1.0 |
| 🟢 | num1 | Katër | Four | Four | Katër | 1.0 / 1.0 |
| 🟢 | num1 | Dy kafe, ju lutem. | Two coffees, please. | Two coffees, please. | Dy kafe, ju lutem. | 1.0 / 1.0 |
| 🟢 | num1 | Sa vjeç je? | How old are you? | How old are you? | Sa vjeç je? | 1.0 / 1.0 |
| 🟢 | num2 | Tetë | Eight | Eight | Tetë | 1.0 / 1.0 |
| 🟢 | num2 | Njëqind | A hundred | One hundred | Njëqind | 1.0 / 1.0 |
| 🟢 | num2 chat 4 | Dy, ju lutem. | Two, please. | Two, please. | Dy, ju lutem. | 1.0 / 1.0 |
| 🟢 | food1 | Shumë e shijshme! | Very tasty! | Very tasty! | Shumë e shijshme! | 1.0 / 1.0 |
| 🟢 | food1 | Bukë | Bread | Bread | Bukë | 1.0 / 1.0 |
| 🟢 | food2 | Një kafe, ju lutem. | A coffee, please. | A coffee, please. | Një kafe, ju lutem. | 1.0 / 1.0 |
| 🟢 | food2 | Sa kushton? | How much is it? | How much does it cost? | Sa kushton? | 1.0 / 1.0 |
| 🟢 | travel1 chat 1 | Si mund t'ju ndihmoj? | How can I help you? | How can I help you? | Si mund t'ju ndihmoj? | 1.0 / 1.0 |
| 🟢 | travel2 | Për dy netë. | For two nights. | For two nights. | Për dy netë. | 1.0 / 1.0 |
| 🟢 | talk2 | Dje | Yesterday | Yesterday | Dje. | 1.0 / 1.0 |
| 🟢 | talk2 | Më në fund | Finally | Finally | Më në fund | 1.0 / 1.0 |
| 🟢 | talk2 | Dje shkova në punë. | Yesterday I went to work. | I went to work yesterday. | Dje shkova në punë. | 1.0 / 1.0 |
| 🟢 | talk2 | Më pëlqeu shumë. | I liked it a lot. | I really liked it. | Më pëlqeu shumë. | 1.0 / 1.0 |
| 🟢 | plans1 | Çfarë do të bësh nesër? | What will you do tomorrow? | What are you doing tomorrow? | Çfarë do të bësh nesër? | 1.0 / 1.0 |
| 🟢 | opinion1 | Mendoj se ke të drejtë. | I think you're right. | I think you're right. | Mendoj se ke të drejtë. | 1.0 / 1.0 |
| 🟢 | opinion1 | Më pëlqen shumë. | I like it a lot. | I like it a lot. | Më pëlqen shumë. | 1.0 / 1.0 |
| 🟢 | work1 | Ku punon? | Where do you work? | Where do you work? | Ku punon? | 1.0 / 1.0 |
| 🟢 | work1 chat 3 | Me shefin? | With the boss? | With the boss? | Me shefin? | 1.0 / 1.0 |
| 🟢 | work2 | Do ta dërgoj sot. | I'll send it today. | I'll send it today. | Do ta dërgoj sot. | 1.0 / 1.0 |
| 🟢 | work2 (casual) | Do të të telefonoj nesër. | I'll call you tomorrow. | I'll call you tomorrow. | Do të të telefonoj nesër. | 1.0 / 1.0 |
