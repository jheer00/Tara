# Tagalog: translation check

Second opinion from Meta's NLLB-200 model (facebook/nllb-200-distilled-600M), made by `tools/check_translations.py tl`.

593 phrases · **146 to check** (the model disagrees both ways) · 124 maybe · 323 agree

- **Back**: the model's English for our phrase. **Model says**: how the model would say our English.
- Scores 0–1: how close the back translation is to our English, and the model's phrase to ours.
- The model also makes mistakes — slang, politeness, idioms and short words are often flagged although they are right.
- A native speaker should still read the course.

## Review (December 2026)

Every 🔴 phrase and every 🟡 phrase was read and judged by hand. NLLB is weakest in Tagalog: it uses Spanish *arroz* for rice, translates *masarap* (delicious) as "annoying" and *Mano po* as "How many?". So most flags here are the model's mistakes, not the course's.

- **Changed:** one English meaning: *Hindi, ayoko ng kanin!* means "No, I don't want rice!" (it said "I hate rice").
- **Kept, model wrong:** po & opo phrases, Taglish and slang (*Charot*, *Sana all*, *Keri lang*, *OTW*), food and family words (*ulam*, *pasalubong*, *bunso*, *pamangkin*), jeepney phrases (*Para po*, *Bayad po*) and idioms (*Bahala na*).
- Intentionally wrong answers in conversations (like *Gusto mangga ako!*) are flagged too — they are meant to be wrong.

## All phrases

| | Where | Phrase | Our English | Back | Model says | Scores |
| --- | --- | --- | --- | --- | --- | --- |
| 🔴 | little3 | Ba | (yes/no question word) | Is that it? | (yes/no question word) | 0.0 / 0.0 |
| 🔴 | shop1 | Sukli | Change (money back) | Successful | Pagbabago | 0.0 / 0.0 |
| 🔴 | shop2 | Supot | Bag | Supot | Bag | 0.0 / 0.0 |
| 🔴 | ask2 chat 2 | Diyan lang. Bakit? | Just around. Why? | That's it. | Sa paligid. | 0.0 / 0.08 |
| 🔴 | meal2 | Ulam | Dish eaten with rice | Water | Mga pinggan na kinakain kasama ang arroz | 0.0 / 0.09 |
| 🔴 | feel2 | Grabe! | Wow! / Intense! | Seriously! | Wow! Sa loob ng isang taon na ang nakalipas | 0.0 / 0.09 |
| 🔴 | respect1 | Po | (word of respect) | What is it? | (salita ng paggalang) | 0.0 / 0.1 |
| 🔴 | call1 | Hello po? | Hello? (answering an elder) | How are you? | Kumusta kayo? | 0.0 / 0.1 |
| 🔴 | little1 | Na | Already / now | That's right. | Sa kasalukuyan. | 0.0 / 0.12 |
| 🔴 | local2 chat 4 (wrong answer) | Sige po. | Okay (respectful). | That's all right. | Okay naman. | 0.0 / 0.12 |
| 🔴 | greet3 | Tuloy! | Come in! | Oh, my God! | Pumunta ka! | 0.0 / 0.13 |
| 🔴 | praise | Ayos! | Awesome! | That's all right! | Nakakatuwa! | 0.0 / 0.14 |
| 🔴 | greet1 | Sige | Okay / See you | All right | Okay lang. | 0.0 / 0.15 |
| 🔴 | num3 | Bente | Twenty (for prices) | Bente | Dalawang | 0.0 / 0.15 |
| 🔴 | help1 | Gamot | Medicine | Root | Medisina | 0.0 / 0.15 |
| 🔴 | go2 | Para po! | Stop, please! | It's like that! | Huminto, mangyaring! | 0.0 / 0.16 |
| 🔴 | feel2 | Naku! | Oh no! | Here you are! | Oh hindi! | 0.0 / 0.17 |
| 🔴 | shop2 | Sariwa | Fresh | Salt | Bagong | 0.0 / 0.17 |
| 🔴 | go2 | Kanto | Street corner | To you | Ang sulok ng kalye | 0.0 / 0.17 |
| 🔴 | feel1 | Galit | Angry | Anger | Nasuko | 0.0 / 0.18 |
| 🔴 | local1 | Ayos! | Nice! / Cool! | That's all right! | Maganda! | 0.0 / 0.18 |
| 🔴 | family1 | Bunso | Youngest child | Bronze | Kabataan na bata | 0.0 / 0.19 |
| 🔴 | little2 | Naman | (softener) / how about | What is it? | (softener) / ano ang tungkol sa | 0.0 / 0.19 |
| 🔴 | go1 | Diretso | Straight ahead | Directly | Tuwid sa harap | 0.0 / 0.19 |
| 🔴 | go2 | Bayad po | Here's my fare | It's worth it. | Narito ang aking biyahe | 0.0 / 0.19 |
| 🔴 | go2 chat 4 | Bayad po. | Here's my fare. | It's worth it. | Narito ang aking biyahe. | 0.0 / 0.19 |
| 🔴 | family2 | Kamag-anak | Relative | Family | Relatibong | 0.0 / 0.2 |
| 🔴 | meal2 | Kanin | Rice (cooked) | Eat | Arroz | 0.0 / 0.2 |
| 🔴 | feel2 | Ang galing! | Amazing! / Great! | That's it! | Nakakatuwa! | 0.0 / 0.2 |
| 🔴 | feel2 chat 4 (wrong answer) | Ang galing! | Amazing! | That's it! | Nakakatuwa! | 0.0 / 0.2 |
| 🔴 | praise | Muntik na! | Almost! | It's small! | Halos! Halos! | 0.0 / 0.2 |
| 🔴 | respect3 | Mano po | Respectful greeting to an elder | How many? | Mapaggalang na pangako sa isang matatanda | 0.0 / 0.21 |
| 🔴 | meal2 (formal) | Pakiabot po | Please pass | Reach out | Mangyaring lumapit | 0.0 / 0.21 |
| 🔴 | party1 | Ang guwapo mo! | You're handsome! | Your beauty! | Ikaw ay maganda! | 0.0 / 0.21 |
| 🔴 | greet3 | Tara! | Let's go! | It's too late! | Umalis na tayo! | 0.0 / 0.22 |
| 🔴 | family2 chat 4 | Pamangkin ko siya. | He's my nephew. | I'm going to claim him. | Siya ang aking kapatid na lalaki. | 0.0 / 0.22 |
| 🔴 | feel2 | Hala! | Uh-oh! / Oh my! | Get out of here! | Uh-oh! | 0.0 / 0.22 |
| 🔴 | meal2 | Pakiabot | Please pass | Accomplishments | Mangyaring lumapit | 0.0 / 0.23 |
| 🔴 | local2 | Keri lang | I can manage / It's fine | It's just cherries | Makakamit ko ito. | 0.0 / 0.24 |
| 🔴 | go2 chat 6 (wrong answer) | Diretso po. | Straight ahead. | That's right. | Tuwid sa harap. | 0.0 / 0.25 |
| 🔴 | greet3 (formal) | Walang anuman po | You're welcome | There's nothing | Ikaw ay welcome | 0.0 / 0.26 |
| 🔴 | local1 | Ano ba yan! | Oh come on! | What's that! | Oh magpatuloy! | 0.0 / 0.26 |
| 🔴 | party2 | Ang payat mo! | You're so thin! | Your arm! | Ikaw ay masyadong manipis! | 0.0 / 0.27 |
| 🔴 | greet3 | Makikiraan po | Excuse me (passing by) | Can you read it? | Patawarin mo ako. | 0.0 / 0.28 |
| 🔴 | greet3 | Walang anuman | You're welcome | Nothing at all | Ikaw ay welcome | 0.0 / 0.29 |
| 🔴 | family2 | Pinsan ko siya. | He is my cousin. | I picked him up. | Siya ang aking kapatid. | 0.0 / 0.29 |
| 🔴 | party1 | Pasalubong | Gift from your trip | Burial | Regalo mula sa iyong paglalakbay | 0.0 / 0.29 |
| 🔴 | call2 chat 4 (wrong answer) | Walang anuman. | You're welcome. | There's nothing. | Ikaw ay welcome. | 0.0 / 0.29 |
| 🔴 | work1 | Amo | Boss | The Master | Boss | 0.0 / 0.29 |
| 🔴 | family2 | Pamangkin | Niece / nephew | Claim | Nice | 0.0 / 0.31 |
| 🔴 | meal1 | Busog | Full (after eating) | Busy | Kumpleto | 0.0 / 0.31 |
| 🔴 | time1 | Kanina | Earlier | Once upon a time | Bago pa | 0.0 / 0.31 |
| 🔴 | meal1 | Ang sarap! | So delicious! | That's great! | Nakakainis! | 0.0 / 0.32 |
| 🔴 | local2 | Charot! | Just kidding! | Charot! | Nagbibiro ako! | 0.0 / 0.32 |
| 🔴 | local2 | Ang kulit mo! | You're so silly! | Your skin! | Ikaw ay isang kamangmangan! | 0.0 / 0.32 |
| 🔴 | num3 | Singkwenta | Fifty (for prices) | Seventy | Limampung | 0.0 / 0.32 |
| 🔴 | family2 | Pinsan | Cousin | One by one | Cousin | 0.0 / 0.33 |
| 🔴 | little1 | Tara na! | Let's go now! | It's too late! | Umalis na tayo ngayon! | 0.0 / 0.33 |
| 🔴 | party2 | Tumaba ka! | You gained weight! | Get high! | Nagdagdag ka ng timbang! | 0.0 / 0.33 |
| 🔴 | greet3 (formal) | Tuloy po kayo! | Come in! | You're all right! | Pumunta ka! | 0.0 / 0.35 |
| 🔴 | meal2 | Pakiabot po ng kanin. | Please pass the rice. | Food will come. | Mangyaring ibigay ang rice. | 0.0 / 0.35 |
| 🔴 | feel2 chat 4 | Naku! Sayang! | Oh no! What a pity! | That's it, honey! | Oh hindi! Anong kapahiya! | 0.0 / 0.35 |
| 🔴 | local1 | Bahala na | Come what may | Take care of yourself | Kung ano man ang mangyari | 0.0 / 0.35 |
| 🔴 | work2 chat 4 (wrong answer) | Bahala na! | Come what may! | Take care of it! | Kung ano man ang mangyari! | 0.0 / 0.35 |
| 🔴 | meal2 | Tinidor | Fork | Treacherous | Fork | 0.0 / 0.36 |
| 🔴 | local2 | Talaga ba? | Really? (doubtful) | Is that true? | Sa totoo lang? | 0.0 / 0.36 |
| 🔴 | local2 chat 4 | Talaga ba? | Really? | Is that true? | Sa totoo lang? | 0.0 / 0.36 |
| 🔴 | meal2 (casual) | Pakiabot ng kanin. | Please pass the rice. | Food is coming. | Mangyaring ibigay ang rice. | 0.0 / 0.37 |
| 🔴 | shop2 | Sa inyo na po ang sukli. | Keep the change. | It's up to you. | Panatilihin ang pera. | 0.0 / 0.37 |
| 🔴 | me3 | Pakiulit | Please repeat | Repeatedly | Mangyaring paulit-ulitin | 0.0 / 0.38 |
| 🔴 | shop2 chat 5 | Sige na nga, singkwenta na lang. | Oh, fine — fifty, then. | Well, it's only 50. | Oh, fine  limampung, pagkatapos. | 0.0 / 0.38 |
| 🔴 | go1 | Kumaliwa po kayo. | Turn left (respectful). | You're going to be comforted. | Lumingon ka sa kaliwa. | 0.0 / 0.38 |
| 🔴 | greet1 (formal) | Sige po, ingat po kayo! | Okay, take care! | Well, remember that! | Okay, mag-ingat! | 0.0 / 0.4 |
| 🔴 | feel1 | Okay lang | I'm okay / It's fine | It's all right. | Ako ay okay | 0.0 / 0.4 |
| 🔴 | little1 | Pa | Still / yet / more | Pa | Sa gayon pa rin | 0.0 / 0.4 |
| 🔴 | little3 chat 5 | Tara na! | Let's go! | It's too late! | Umalis na tayo! | 0.0 / 0.4 |
| 🔴 | feel2 | Talaga? | Really? | Is that true? | Sa totoo lang? | 0.0 / 0.42 |
| 🔴 | feel2 | Sayang! | What a pity! | Oh, my gosh! | Nakakalungkot! | 0.0 / 0.42 |
| 🔴 | time1 | Bukas na lang. | Let's do it tomorrow instead. | It's only morning. | Gawin natin ito bukas sa halip. | 0.0 / 0.42 |
| 🔴 | feel2 | Grabe, ang init! | Wow, it's so hot! | Seriously, the heat! | Wow, napakainit! | 0.0 / 0.43 |
| 🔴 | ask2 chat 4 | Talaga? Tara na! | Really? Let's go! | It's too late! | Magpunta tayo! | 0.0 / 0.44 |
| 🔴 | go1 (casual) | Kumaliwa ka. | Turn left. | You take comfort. | Lumingon ka sa kaliwa. | 0.0 / 0.44 |
| 🔴 | go2 | Pamasahe | Fare | Travel | Pagbabayad | 0.0 / 0.44 |
| 🔴 | praise | Husay! | Well done! | That's it! | Mahusay na ginawa! | 0.0 / 0.45 |
| 🔴 | shop1 | Mahal | Expensive | Dearly beloved | Magastos | 0.0 / 0.46 |
| 🔴 | eat1 chat 5 | Sige po. May kanin po? | Sure. With rice? | All right, do you have anything to eat? | Tiyak, may arroz? | 0.0 / 0.46 |
| 🔴 | praise | Galing! | Nice! | From here! | Maganda! | 0.0 / 0.46 |
| 🔴 | praise | Astig! | Cool! | Astig! | Magaling! | 0.0 / 0.46 |
| 🔴 | feel1 | Inaantok | Sleepy | Folded | Natutulog | 0.0 / 0.47 |
| 🔴 | greet3 chat 2 (wrong answer) | Walang anuman! | You're welcome! | There's nothing! | Maligayang pagdating! | 0.0 / 0.48 |
| 🔴 | ask2 | Diyan lang | Just around / over there | That's it. | Sa paligid lang | 0.0 / 0.48 |
| 🔴 | call2 | Ingat pauwi! | Get home safe! | Remember to go home! | Pumunta ka sa bahay na ligtas! | 0.33 / 0.15 |
| 🔴 | shop2 | Palengke | Market | Flowers | Pangkalakasan | 0.0 / 0.48 |
| 🔴 | praise | Magaling! | Great job! | That's good! | Magandang trabaho! | 0.0 / 0.48 |
| 🔴 | greet1 chat 2 | Kumusta! Okay lang. | Hi! I'm okay. | It's all right. | Ako ay okay. | 0.0 / 0.5 |
| 🔴 | time1 | Ngayon na! | Right now! | That's it! | Hanggang ngayon! | 0.0 / 0.5 |
| 🔴 | party3 | Pauwi | On the way home | Going home | Sa daan ng bahay | 0.4 / 0.1 |
| 🔴 | eat1 | Maanghang | Spicy | It is long-lasting | Masarap | 0.0 / 0.5 |
| 🔴 | praise | Sayang! | Too bad! | Oh, my gosh! | Kasiya! | 0.0 / 0.5 |
| 🔴 | greet1 chat 2 (wrong answer) | Paalam! | Goodbye! | I'll see you later. | Magpaalam na lang! | 0.0 / 0.52 |
| 🔴 | party1 | Ang laki mo na! | You've grown so big! | It's your size! | Napakalaki ka! | 0.0 / 0.52 |
| 🔴 | greet1 | Ingat! | Take care! | Remember that! | Mag-ingat kayo! | 0.0 / 0.53 |
| 🔴 | greet1 chat 3 | Sige, alis na ako. Ingat! | Okay, I'm leaving. Take care! | All right, I'm out of here. | Okay, ako'y umalis. | 0.2 / 0.36 |
| 🔴 | local1 | Nakakahiya | How embarrassing | Shameful | Anong kahihiyan | 0.0 / 0.56 |
| 🔴 | respect2 | Ninyo | Your (respectful / plural) | You | Ang iyong | 0.0 / 0.57 |
| 🔴 | meal1 | Masarap | Delicious | It's lovely | Maganda | 0.0 / 0.57 |
| 🔴 | shop2 | Sariwa po ba ito? | Is this fresh? | Is it salty? | Fresh ba ito? | 0.0 / 0.57 |
| 🔴 | greet1 | Sige, ingat! | Okay, take care! | Well, remember! | Okay, mag-ingat! | 0.0 / 0.58 |
| 🔴 | meal2 chat 4 (wrong answer) | Oo, masarap. | Yeah, it's good. | Yes, it is delicious. | Oo, maganda ito. | 0.0 / 0.58 |
| 🔴 | call2 | Musta? | How's it going? (text) | It's hard? | Kumusta kayo? | 0.0 / 0.59 |
| 🔴 | me3 chat 4 | Dahan-dahan lang po. Nag-aaral pa lang po ako. | Slowly, please. I'm still learning. | Take it easy. I was just studying. | Hinay-hinay, mangyaring, ako'y matututunan pa rin. | 0.2 / 0.4 |
| 🔴 | shop1 | Pabili po | I'd like to buy, please | Buy it | Gusto kong bumili, mangyaring | 0.33 / 0.27 |
| 🔴 | feel2 chat 2 | Talaga? Ang galing mo! | Really? You're great! | That's where you came from! | Maganda ka talaga! | 0.29 / 0.32 |
| 🔴 | local2 | Sana all | I wish that were me too | I hope all | Sana maging ako rin yun. | 0.22 / 0.39 |
| 🔴 | feel2 | Ang galing mo! | You're great! | That's where you came from! | Maganda ka! | 0.29 / 0.35 |
| 🔴 | me1 chat 4 | Talaga? Kumusta, Bea! | Really? Hi, Bea! | How are you, Bea? | Sa totoo lang? | 0.4 / 0.26 |
| 🔴 | go2 | Sa may kanto lang po. | Just at the corner, please. | Just around the corner. | Hanggang sa sulok, mangyaring. | 0.4 / 0.29 |
| 🔴 | party2 chat 1 | Uy, tumaba ka yata! | Hey, looks like you gained weight! | Oh, you're going down! | Hey, mukhang tumataas ka! | 0.22 / 0.5 |
| 🔴 | respect3 (casual) | Busog na ako. | I'm full. | I'm busy now. | Ako ay puno. | 0.4 / 0.33 |
| 🔴 | me3 | Dahan-dahan lang | Slowly, please | Slowly and steadily | Madali, mangyaring | 0.4 / 0.36 |
| 🔴 | work2 chat 4 | Sige po, Ma'am. | Okay, Ma'am. | All right, ma'am. What are you doing? | Okay, Madam. | 0.25 / 0.52 |
| 🔴 | respect3 | Busog na po ako. | I'm full (respectful). | I'm busy now. | Ako ay puno. | 0.4 / 0.38 |
| 🔴 | me1 chat 3 | Ako si Bea. Pinsan mo ako! | I'm Bea. I'm your cousin! | My name is Bea. | Ako si Bea. Ako ang iyong kapatid na babae! | 0.29 / 0.49 |
| 🔴 | family2 chat 3 | E siya? Ang cute! | And him? So cute! (pointing at a baby boy) | He's the cute one! | At siya? | 0.33 / 0.45 |
| 🔴 | greet2 (formal) | Mabuti naman po, kayo po? | I'm good, and you? | Are you all right? | Ako ay mabuti, at ikaw? | 0.29 / 0.5 |
| 🔴 | local1 | Ewan ko | I dunno | I don't have it. | Hindi ko alam | 0.4 / 0.4 |
| 🔴 | time2 | Matulog ka na. | Go to sleep now. | You're asleep now. | Pumunta ka sa pagtulog ngayon. | 0.33 / 0.48 |
| 🔴 | call2 | OTW na ako. | I'm on the way. | I'm old enough. | Ako'y nasa daan. | 0.33 / 0.48 |
| 🔴 | local2 chat 2 | Sana all! | I wish that were me! | I hope so! | Sana'y ako iyon! | 0.29 / 0.52 |
| 🔴 | shop2 chat 3 | Sige. Sitenta pesos. | Okay. Seventy pesos. | All right, seventy pounds. | Okay, pitong pitong pesos. | 0.29 / 0.52 |
| 🔴 | greet2 (formal) | Mabuti naman po | I'm good | That's a good thing. | Ako ay mabuti | 0.4 / 0.43 |
| 🔴 | greet2 chat 4 | Mabuti naman po. Kayo po? | I'm good. And you? | That's good. | Ako ay mabuti. at ikaw? | 0.33 / 0.5 |
| 🔴 | time2 (formal) | Matulog na po kayo. | Go to sleep now. | You're asleep now. | Pumunta ka sa pagtulog ngayon. | 0.33 / 0.51 |
| 🔴 | shop2 chat 4 | Ang mahal naman! May tawad po ba? | That's expensive! Is there a discount? | Is there any forgiveness? | Ito ay mahal! May diskwento ba? | 0.29 / 0.57 |
| 🔴 | local1 | Bahala na si Batman! | Let Batman handle it! | Batman is taking care of it! | Ipaalam sa Batman na gawin ito! | 0.33 / 0.53 |
| 🔴 | party3 | Ingat kayo pauwi! | Take care going home! | Remember to go home! | Mag-ingat na umuwi ka! | 0.29 / 0.59 |
| 🔴 | greet2 | Mabuti naman | I'm good | That's a good thing. | Ako ay mabuti | 0.4 / 0.48 |
| 🔴 | greet3 (formal) | Pasensya na po, sandali lang po. | Sorry, just a moment. | I'm sorry, just for a second. | Sorry, isang sandali lang. | 0.33 / 0.56 |
| 🔴 | me1 chat 4 (wrong answer) | Paalam, Bea! | Goodbye, Bea! | See you, Bea! | Bye, Bea! | 0.4 / 0.5 |
| 🔴 | family3 chat 1 | Aalis ka na? Miss na kita agad, apo. | You're leaving already? I miss you already, grandchild. | I'll miss you right away, grandson. | Nagpapalabas ka na ba? | 0.46 / 0.44 |
| 🔴 | little2 | Ikaw naman ang kumanta! | Your turn to sing! | You sing! | Ang iyong turno na kumanta! | 0.4 / 0.5 |
| 🔴 | help1 | Pwede po bang magtanong? | May I ask something? | Can I ask you a question? | Maaari ba akong magtanong ng isang bagay? | 0.44 / 0.48 |
| 🔴 | help1 (casual) | Pwede bang magtanong? | May I ask something? | Can I ask you a question? | Maaari ba akong magtanong ng isang bagay? | 0.44 / 0.5 |
| 🔴 | party2 chat 5 | Ay, ikaw talaga! Kain ka pa! | Oh, you! Eat some more! | Oh, you really are! | Oh, ikaw, kumain ng higit pa! | 0.4 / 0.55 |
| 🔴 | party3 chat 1 | Tito, mauna na po ako. | Tito, I'll go ahead now. | Tito, I'm going first. | Tito, pupunta ako ngayon. | 0.4 / 0.56 |
| 🔴 | work1 chat 3 | Welcome! Ako si Paolo. Katrabaho mo ako. | Welcome! I'm Paolo. We work together. | I'm Paolo, I'm your colleague. | Ako si Paolo, magkasama kaming nagtatrabaho. | 0.4 / 0.56 |
| 🟡 | family2 | Tito | Uncle | Titus | Si Tio. | 0.0 / 0.6 |
| 🟡 | work2 | Tapos na po. | It's done. | It's over now. | Ito ay tapos na. | 0.0 / 0.62 |
| 🟡 | shop2 | Pabili po ng isang kilo ng mangga. | One kilo of mangoes, please. | Buy a pound of mango. | Isang kilo ng mango, mangyaring. | 0.0 / 0.63 |
| 🟡 | greet3 chat 1 | Uy, apo! Tuloy ka! | Hey, grandchild! Come in! | Oh, my grandfather! | Hey, apo, pumasok ka! | 0.0 / 0.67 |
| 🟡 | respect3 | Apo | Grandchild | My grandfather | Ang apo | 0.0 / 0.67 |
| 🟡 | me3 chat 2 | Kaunti lang po, Tito. | Just a little, Uncle. | It's only a few, Tito. | Kaunti lang, Uncle. | 0.0 / 0.67 |
| 🟡 | meal3 | Baboy | Pork | Babies | Daging baboy | 0.0 / 0.67 |
| 🟡 | little2 | Medyo | A bit / kind of | A little bit | Isa kaunti | 0.67 / 0.0 |
| 🟡 | party1 chat 4 (wrong answer) | Oo nga. | Yeah. | That's right. | Oo, ako. | 0.0 / 0.67 |
| 🟡 | shop2 (casual) | Sariwa ba ito? | Is this fresh? | Is it salty? | Fresh ba ito? | 0.0 / 0.67 |
| 🟡 | eat1 (formal) | Isa pa pong kanin | One more rice | Another meal | Isa pang rice | 0.0 / 0.67 |
| 🟡 | meal2 | Kutsara | Spoon | A crown | Isang kutsara | 0.0 / 0.7 |
| 🟡 | little1 | Tapos na! | It's done! | It's over! | Ito ay tapos na! | 0.0 / 0.7 |
| 🟡 | work2 (casual) | Tapos na. | It's done. | It's over now. | Ito ay tapos na. | 0.0 / 0.7 |
| 🟡 | meal1 | Gutom | Hungry | Hunger | Nagugutom | 0.0 / 0.71 |
| 🟡 | meal3 | Manok | Chicken | Flowers | Ang manok | 0.0 / 0.71 |
| 🟡 | feel1 | Masaya | Happy | Joyful | Maligaya | 0.0 / 0.71 |
| 🟡 | time2 | Tulog | Asleep | Go to sleep | Natutulog | 0.0 / 0.71 |
| 🟡 | local1 | Hay naku! | Oh my gosh! (exasperated) | Oh, my God! | Oh my gosh! Sa loob ng isang taon na ang nakalipas | 0.5 / 0.21 |
| 🟡 | help1 | Tiyan | Stomach | Then | Ang tiyan | 0.0 / 0.71 |
| 🟡 | respect2 (casual) | Ingat ka! | Take care! | Remember yourself! | Mag-ingat kayo! | 0.0 / 0.73 |
| 🟡 | feel1 | Malungkot | Sad | Sadly | Nakakalungkot | 0.0 / 0.73 |
| 🟡 | little2 | Ang ganda naman! | How beautiful! | What a beautiful thing! | Napakahusay! | 0.5 / 0.23 |
| 🟡 | go1 | Malapit lang. | It's just nearby. | It's just around the corner. | Ito ay malapit lamang. | 0.0 / 0.73 |
| 🟡 | greet1 (formal) | Ingat po kayo! | Take care! | Remember that! | Mag-ingat kayo! | 0.0 / 0.74 |
| 🟡 | respect2 | Ingat po kayo! | Take care! (respectful) | Remember that! | Mag-ingat kayo! | 0.0 / 0.74 |
| 🟡 | eat1 | Isa pang kanin | One more rice | Another meal | Isa pang rice | 0.0 / 0.74 |
| 🟡 | praise | Okay lang! | It's okay! | It's all right! | Okay naman! | 0.0 / 0.74 |
| 🟡 | num3 | Piso | Peso | Flowers | Peso | 0.0 / 0.75 |
| 🟡 | me3 (formal) | Kaunti lang po | Just a little | Just a few. | Isa kaunti lang | 0.0 / 0.76 |
| 🟡 | greet1 (formal) | Hindi po | No | It's not. | Hindi | 0.0 / 0.77 |
| 🟡 | respect1 | Hindi po | No (respectful) | It's not. | Hindi | 0.0 / 0.77 |
| 🟡 | party3 chat 2 | Aalis ka na? Sige, ingat ka pauwi! | You're leaving already? Okay, take care going home! | Well, remember to go home! | Okay, mag-ingat na umuwi ka! | 0.17 / 0.6 |
| 🟡 | family1 | Kapatid | Sibling | Brotherhood | Mga kapatid | 0.0 / 0.78 |
| 🟡 | go2 chat 6 | Para po! Salamat po! | Stop, please! Thank you! | Thank you! | Tumigil, mangyaring! | 0.67 / 0.11 |
| 🟡 | me3 chat 5 | Ha ha! Sige. Ang galing mo! | Ha ha! Okay. You're doing great! | All right, that's where you came from! | Okay, maganda ang ginagawa mo! | 0.17 / 0.62 |
| 🟡 | call1 chat 4 | Sandali lang po, Lola. | Just a moment, Lola. | Just a second, Grandma. | Isang sandali lang, Lola. | 0.0 / 0.79 |
| 🟡 | work2 | Uuwi na po ako. | I'm heading home now. | I'm going home. | Ako ay papuntang bahay ngayon. | 0.57 / 0.23 |
| 🟡 | greet3 chat 5 | Sandali lang. | Just a moment. | Just for a second. | Isang sandali lang. | 0.0 / 0.8 |
| 🟡 | respect1 | Oho | Yes (respectful, softer) | Oh, my God. | Oo | 0.0 / 0.8 |
| 🟡 | respect3 chat 2 (wrong answer) | Uy, Lola! | Hey, Lola! | Oh, my God! | Hey, Lola! | 0.0 / 0.8 |
| 🟡 | go2 chat 3 | Trese pesos. | Thirteen pesos. | Three weights. | Thirteen pesos. | 0.0 / 0.8 |
| 🟡 | family1 | Kuya | Older brother | Brother | Lalong kapatid na lalaki | 0.67 / 0.14 |
| 🟡 | work2 (casual) | Uuwi na ako. | I'm heading home now. | I'm going home. | Ako ay papuntang bahay ngayon. | 0.57 / 0.25 |
| 🟡 | respect3 chat 1 | Apo ko! Halika! | My grandchild! Come here! | My grandfather, come on! | Ang aking apo! | 0.5 / 0.33 |
| 🟡 | eat1 | Bill po | The bill, please | It was Bill. | Ang billing, mangyaring | 0.5 / 0.34 |
| 🟡 | me3 | Kaunti lang | Just a little | Just a few. | Isa kaunti lang | 0.0 / 0.85 |
| 🟡 | call2 | Teka lang | Wait a sec | Just wait | Hanggang sa isang sandali | 0.67 / 0.18 |
| 🟡 | time2 | Gising | Awake | Waking up | Magising | 0.0 / 0.86 |
| 🟡 | little3 | Masarap, di ba? | It's delicious, right? | It's lovely, isn't it? | Masarap ito, di ba? | 0.0 / 0.87 |
| 🟡 | greet2 (formal) | Kayo naman po? | And you? | Are you? | At ikaw? | 0.67 / 0.2 |
| 🟡 | me2 | Ibang bansa | Abroad / another country | Other countries | Sa ibang bansa | 0.0 / 0.88 |
| 🟡 | family1 | Ate | Older sister | Sister | Malaking kapatid na babae | 0.67 / 0.21 |
| 🟡 | me3 (formal) | Marunong po ba kayong mag-Tagalog? | Do you speak Tagalog? | Do you know how to swim? | Nag-uusap ka ba ng Tagalog? | 0.29 / 0.61 |
| 🟡 | call2 chat 1 | Musta? Nasan ka na? | What's up? Where are you now? | Are you hungry yet? | Saan ka ngayon? | 0.25 / 0.65 |
| 🟡 | time1 | Kita tayo mamaya! | See you later! | We'll make it later! | Makikita tayo! | 0.29 / 0.62 |
| 🟡 | greet2 (formal) | Magandang tanghali po | Good noon | Have a nice afternoon. | Magandang tanghali | 0.0 / 0.92 |
| 🟡 | little3 chat 4 | Medyo. Kain tayo? | A bit. Shall we eat? | Let's eat. | Magkanin ba tayo? | 0.29 / 0.65 |
| 🟡 | num3 | Isang daan | One hundred (100) | A road | Isang daang | 0.0 / 0.95 |
| 🟡 | me3 | Marunong ka bang mag-Tagalog? | Do you speak Tagalog? | Do you know how to swim? | Nag-uusap ka ba ng Tagalog? | 0.29 / 0.67 |
| 🟡 | family2 chat 2 (wrong answer) | Tito ko siya. | He's my uncle. | He's my brother. | Siya ang aking amang. | 0.67 / 0.29 |
| 🟡 | shop2 chat 2 (wrong answer) | Gusto mangga ako! | Want mango me! | I want mangoes! | Gusto mo ako mango! | 0.33 / 0.65 |
| 🟡 | greet2 | Magandang tanghali | Good noon | Have a nice afternoon | Magandang tanghali | 0.0 / 1.0 |
| 🟡 | respect1 chat 2 (wrong answer) | Oo, Lola. | Yeah, Grandma. | Yes, my grandmother. | Oo, Lola. | 0.0 / 1.0 |
| 🟡 | respect3 chat 2 | Mano po, Lola! | Mano po, Lola! (pressing her hand to your forehead) | How many, Grandma! | Mano po, Lola! | 0.0 / 1.0 |
| 🟡 | me3 (formal) | Dahan-dahan lang po | Slowly, please | Slowly | Madali, mangyaring | 0.67 / 0.33 |
| 🟡 | family3 | Mabait | Kind / nice | Kindness | Mabait | 0.0 / 1.0 |
| 🟡 | time1 | Bukas | Tomorrow | In the morning | Bukas | 0.0 / 1.0 |
| 🟡 | call2 chat 2 (wrong answer) | Mano po! | Mano po! | How many! | Mano po! | 0.0 / 1.0 |
| 🟡 | work2 chat 2 (wrong answer) | Oo, tapos na. | Yeah, it's done. | Yes, that's it. | Oo, tapos na. | 0.0 / 1.0 |
| 🟡 | num3 | Bente pesos lang. | Just twenty pesos. | It's only a penny. | Dalapampung pesos lamang. | 0.4 / 0.6 |
| 🟡 | go1 | Malapit | Near | Close by | Malapit | 0.0 / 1.0 |
| 🟡 | praise | Tama! | Correct! | That's right! | Tama! | 0.0 / 1.0 |
| 🟡 | greet2 | Mabuti naman, ikaw? | I'm good, and you? | Well, are you? | Ako ay mabuti, at ikaw? | 0.33 / 0.68 |
| 🟡 | meal2 chat 6 | Sige po, kaunti lang po. | Okay, just a little. | All right, just a little bit. | Okay, kaunti lang. | 0.33 / 0.68 |
| 🟡 | greet3 | Pasensya na, sandali lang. | Sorry, just a moment. | I'm sorry, just a second. | Sorry, isang sandali lang. | 0.4 / 0.62 |
| 🟡 | go2 | Magkano po ang pamasahe? | How much is the fare? | How long is the journey? | Magkano ang bayad? | 0.33 / 0.7 |
| 🟡 | ask2 chat 3 | Sama ka? Kakain kami ng lechon. | Want to come? We're going to eat lechon. | We're going to eat lechon. | Gusto mo bang pumunta? | 0.8 / 0.24 |
| 🟡 | work2 | Pasensya na po sa abala. | Sorry for the trouble. | Sorry to bother you. | Pasensya na sa paghihirap. | 0.33 / 0.71 |
| 🟡 | call2 | Nasan ka na? | Where are you now? | Are you hungry yet? | Saan ka ngayon? | 0.33 / 0.72 |
| 🟡 | family1 | Ate ko siya. | She is my older sister. | She's my sister. | Siya ang aking magulang na kapatid na babae. | 0.86 / 0.2 |
| 🟡 | time2 (formal) | Uuwi na po ako. | I'm going home now. | I'm going home. | Ako'y pupunta sa bahay ngayon. | 0.86 / 0.2 |
| 🟡 | shop1 | Ang mahal naman! | That's so expensive! | The expensive one! | Nakakahalaga ito! | 0.67 / 0.39 |
| 🟡 | greet2 chat 5 | Mabuti rin. Ang laki mo na! | I'm good too. You've grown so big! | It's good, too. | Magaling din ako, malaki ka na! | 0.44 / 0.63 |
| 🟡 | party1 chat 1 | Apo! Ang tagal nating hindi nagkita! | Grandchild! Long time no see! | Grandpa, we haven't seen each other in a long time! | Ang apo, matagal nang hindi ko nakita! | 0.27 / 0.8 |
| 🟡 | time2 | Uuwi na ako. | I'm going home now. | I'm going home. | Ako'y pupunta sa bahay ngayon. | 0.86 / 0.22 |
| 🟡 | work2 (casual) | Pasensya na sa abala. | Sorry for the trouble. | Sorry to bother you. | Pasensya na sa paghihirap. | 0.33 / 0.76 |
| 🟡 | go2 (casual) | Magkano ang pamasahe? | How much is the fare? | How long is the journey? | Magkano ang bayad? | 0.33 / 0.76 |
| 🟡 | respect3 | Ako po si Ana. | I'm Ana (respectful). | My name is Ana. | Ako ay Ana. | 0.4 / 0.7 |
| 🟡 | party1 | Ang tagal nating hindi nagkita! | Long time no see! | We haven't seen each other in a long time! | Matagal na hindi ko nakita! | 0.31 / 0.79 |
| 🟡 | party1 chat 3 | Pasalubong? Salamat, apo! Ang laki mo na! | A pasalubong? Thank you, grandchild! You've grown so big! | Thank you, grandfather, your size is up! | Isang pasalubong? Salamat, apo! Lumaki ka na! | 0.31 / 0.79 |
| 🟡 | meal2 (casual) | Tama na, busog na ako. | That's enough, I'm full. | That's right, I'm full. | Ito ay sapat, ako ay puno. | 0.75 / 0.36 |
| 🟡 | help1 | Tulong! | Help! | Give me some help! | Tulungan! | 0.4 / 0.71 |
| 🟡 | greet1 | Kumusta | Hello / How are you? | How are you? | "Hello" sa loob ng isang taon na ang nakalipas | 1.0 / 0.12 |
| 🟡 | respect1 chat 3 | Gusto mo ng pansit? | Do you want some pancit (noodles)? | Would you like a napkin? | Gusto mo ba ng pancit? | 0.25 / 0.87 |
| 🟡 | greet2 (formal) | Magandang hapon po | Good afternoon | Have a nice afternoon. | Maligayang hapon. | 0.4 / 0.76 |
| 🟡 | shop2 chat 6 (wrong answer) | Ayoko. | I don't want it. | I don't want to. | Hindi ko ito gusto. | 1.0 / 0.17 |
| 🟡 | ask1 | Ilan? | How many? | How many? | Gaano karaming tao? | 1.0 / 0.18 |
| 🟡 | party3 chat 3 | Salamat po sa lahat, Tito! | Thank you for everything, Uncle! | Thank you all, Titus! | Salamat sa lahat, Uncle! | 0.44 / 0.74 |
| 🟡 | me1 chat 2 | Ako si Sam. Ikaw? | I'm Sam. And you? | My name is Sam. | Ako si Sam at ikaw? | 0.29 / 0.91 |
| 🟡 | respect3 (casual) | Ako si Ana. | I'm Ana. | My name is Ana. | Ako ay Ana. | 0.4 / 0.8 |
| 🟡 | eat1 chat 2 (wrong answer) | Ayoko. | I don't want. | I don't want to. | Hindi ko gusto. | 1.0 / 0.21 |
| 🟡 | meal2 chat 2 (wrong answer) | Ayoko! | I don't want to! | I don't want to! | Hindi ko nais! | 1.0 / 0.22 |
| 🟡 | little2 | Lang | Just / only | It's just | Basta... | 1.0 / 0.22 |
| 🟡 | eat1 | Ayoko | I don't want | I don't want to | Hindi ko nais | 1.0 / 0.22 |
| 🟡 | greet2 | Magandang hapon | Good afternoon | Have a nice afternoon | Maligayang hapon. | 0.4 / 0.84 |
| 🟡 | party3 (formal) | Salamat po sa lahat! | Thanks for everything! | Thank you all! | Salamat sa lahat! | 0.33 / 0.91 |
| 🟡 | me1 (formal) | Ako po si Ana. | I am Ana. | My name is Ana. | Ako si Ana. | 0.4 / 0.87 |
| 🟡 | greet3 (formal) | Pasensya na po | Sorry | I'm sorry about that. | Pasensya na. | 0.4 / 0.88 |
| 🟡 | family2 chat 2 | Tita ko siya. | She's my aunt. | She's my aunt. | Siya ang aking titi. | 1.0 / 0.29 |
| 🟡 | party2 | Sikreto po! | It's a secret! | It's a secret! | Ito ay isang lihim! | 1.0 / 0.29 |
| 🟡 | greet2 (formal) | Magandang gabi po | Good evening | Have a good night. | Magandang gabi | 0.4 / 0.9 |
| 🟡 | greet2 chat 2 (wrong answer) | Magandang gabi po! | Good evening! | Have a good night! | Magandang gabi! | 0.4 / 0.9 |
| 🟡 | respect1 | Opo, Lola. | Yes, Grandma. | Yes, my grandmother. | Oo, Lola. | 0.4 / 0.93 |
| 🟡 | time1 | Mamaya | Later | Later | Nang maglaon | 1.0 / 0.33 |
| 🟡 | party3 | Salamat sa lahat! | Thanks for everything! | Thank you all! | Salamat sa lahat! | 0.33 / 1.0 |
| 🟡 | little3 | Rin | Also / too | Also | Gayundin | 1.0 / 0.36 |
| 🟡 | shop1 | Mura | Cheap | Cheap | Mabilis | 1.0 / 0.36 |
| 🟡 | greet1 | Hindi | No | No, not at all | Hindi | 0.4 / 1.0 |
| 🟡 | greet2 | Magandang gabi | Good evening | Have a good night | Magandang gabi | 0.4 / 1.0 |
| 🟡 | greet3 | Pasensya na | Sorry | I'm sorry about that. | Pasensya na. | 0.4 / 1.0 |
| 🟡 | greet3 chat 4 (wrong answer) | Oo, salamat. | Yeah, thanks. | Yes, thank you. | Oo, salamat. | 0.4 / 1.0 |
| 🟡 | me1 | Ako si Ana. | I am Ana. | My name is Ana. | Ako si Ana. | 0.4 / 1.0 |
| 🟡 | me2 chat 4 (wrong answer) | Hindi. | No. | No, not at all. | Hindi, hindi. | 0.4 / 1.0 |
| 🟢 | eat1 chat 4 (wrong answer) | Bill po. | The bill, please. | It was Bill. | Ang bill, mangyaring. | 0.5 / 0.4 |
| 🟢 | family1 (formal) | Ilan po kayong magkakapatid? | How many siblings are in your family? | How many siblings do you have? | Ilang kapatid ang nasa iyong pamilya? | 0.55 / 0.41 |
| 🟢 | family1 | Ilan kayong magkakapatid? | How many siblings are in your family? | How many siblings do you have? | Ilang kapatid ang nasa iyong pamilya? | 0.55 / 0.43 |
| 🟢 | little2 (casual) | Tubig lang. | Just water, please. | It's only water. | Dalawang tubig lamang, mangyaring. | 0.5 / 0.48 |
| 🟢 | time2 | Gabi na | It's late (it's night) | It's late at night | Malampas na. | 0.5 / 0.5 |
| 🟢 | respect3 chat 4 (wrong answer) | Busog na ako, ikaw? | I'm full, and you? | I'm busy, are you? | Ako ay puno, at ikaw? | 0.57 / 0.44 |
| 🟢 | go2 chat 4 (wrong answer) | Ang mahal naman! | That's expensive! | The expensive one! | Ito ay mahal! | 0.5 / 0.52 |
| 🟢 | respect2 chat 6 | Ingat din po kayo! | You take care too! | Remember you too! | Mag-ingat ka rin! | 0.57 / 0.48 |
| 🟢 | eat1 | Ayoko ng maanghang. | I don't like spicy food. | I don't want anything to eat. | Hindi ako mahilig sa masarap na pagkain. | 0.6 / 0.46 |
| 🟢 | eat1 chat 1 | Ano po ang order ninyo? | What would you like to order? | What's your order? | Ano ang gusto mong mag-order? | 0.5 / 0.56 |
| 🟢 | me3 (formal) | Pakiulit po | Please repeat | Repeat it | Mangyaring paulit-ulitin | 0.67 / 0.4 |
| 🟢 | local2 | Ganun ba? | Is that so? | Is that right? | Totoo ba iyon? | 0.67 / 0.4 |
| 🟢 | shop1 | May tawad po ba? | Is there a discount? | Is there forgiveness? | May diskwento ba? | 0.5 / 0.58 |
| 🟢 | me3 chat 6 | Salamat po, Tito! | Thank you, Uncle! | Thank you, Tito! | Maraming salamat, Uncle! | 0.67 / 0.43 |
| 🟢 | go1 | Nasaan po ang CR? | Where is the restroom? | Where's the CR? | Saan ang banyo? | 0.5 / 0.6 |
| 🟢 | party3 | Mauna na ako. | I'll go ahead (I'm leaving). | I'm ahead of you. | Magpatuloy ako. | 0.57 / 0.54 |
| 🟢 | party3 (formal) | Mauna na po ako. | I'll go ahead (I'm leaving). | I'm ahead of the curve. | Magpatuloy ako. | 0.57 / 0.55 |
| 🟢 | feel2 chat 1 | Pasado ako sa exam! | I passed my exam! | I'm on the exam! | Nagpasa ako ng eksamen ko! | 0.57 / 0.56 |
| 🟢 | party2 chat 2 | Ha ha, opo, Tita. Masarap po kasi ang pagkain. | Ha ha, yes, Auntie. The food is just so good. | Ha ha, yes, Aunt, the food was delicious. | Ha ha, oo, Tante, ang pagkain ay masarap. | 0.55 / 0.58 |
| 🟢 | meal2 chat 2 | Salamat po, Tita. Busog na po ako. | Thank you, Auntie. I'm full. | Thank you, Aunt. I'm busy. | Salamat, Tante, ako ay puno. | 0.6 / 0.54 |
| 🟢 | respect2 chat 2 | Opo, Tito. Kumusta po kayo? | Yes, Uncle. How are you? | Yeah, Tito, how are you? | Oo, Uncle. Kumusta ka? | 0.5 / 0.65 |
| 🟢 | meal2 | Tama na po, busog na po ako. | That's enough, I'm full. | That's right, I'm full. | Ito ay sapat, ako ay puno. | 0.75 / 0.4 |
| 🟢 | meal2 chat 3 | Masarap ba? | Is it good? | Does it taste good? | Magaling ba ito? | 0.67 / 0.48 |
| 🟢 | meal2 chat 1 | Kain pa! Ang payat mo! | Eat more! You're so thin! | Eat some more! | Kumain ka ng higit pa! | 0.57 / 0.59 |
| 🟢 | little2 | Tubig lang po. | Just water, please. | It's just water. | Dalawang tubig lamang, mangyaring. | 0.67 / 0.49 |
| 🟢 | greet2 | Ikaw naman? | And you? | Are you? | At ikaw? | 0.67 / 0.5 |
| 🟢 | party2 chat 6 | Sige po, salamat po! | Okay, thank you! | All right, thank you! | Okay, salamat! | 0.57 / 0.6 |
| 🟢 | shop1 (casual) | May tawad ba? | Is there a discount? | Is there forgiveness? | May diskwento ba? | 0.5 / 0.67 |
| 🟢 | go1 (casual) | Nasaan ang CR? | Where is the restroom? | Where's the CR? | Saan ang banyo? | 0.5 / 0.67 |
| 🟢 | go2 | Dito lang po | Just here, please | It's just here. | Heto lang, mangyaring | 0.67 / 0.5 |
| 🟢 | go2 chat 1 | Saan ka? | Where to? | Where are you? | Saan siya pupunta? | 0.67 / 0.5 |
| 🟢 | ask1 (formal) | Kailan po kayo uuwi? | When are you coming home? | When will you be home? | Kailan ka pupunta sa bahay? | 0.75 / 0.44 |
| 🟢 | go2 chat 5 | Simbahan na! | We're at the church! | It's the church! | Nasa simbahan tayo! | 0.5 / 0.69 |
| 🟢 | party2 chat 6 (wrong answer) | Busog na ako, ikaw? | I'm full, you? | I'm busy, are you? | Ako ay puno, ikaw? | 0.67 / 0.55 |
| 🟢 | me2 chat 5 | Ay, ang galing! Welcome home! | Oh, how great! Welcome home! | Welcome home! | Maganda, welcome sa bahay! | 0.67 / 0.56 |
| 🟢 | party3 chat 4 | Balik ka ulit, ha! | Come back again, okay! | Go back again, ha! | Bumalik ulit, okay! | 0.5 / 0.73 |
| 🟢 | call1 chat 5 | Ayan! Nakikita na kita! Miss na kita, apo. | There! I can see you now! I miss you, grandchild. | There! See you! I miss you, grandson. | Nakakalimutan kita, apo. | 0.71 / 0.53 |
| 🟢 | work2 chat 3 | Salamat! May meeting tayo mamaya, ha. | Thanks! We have a meeting later, okay? | We'll have a meeting later, huh? | Magkakikita tayo mamaya, okay? | 0.67 / 0.58 |
| 🟢 | respect1 chat 1 | Apo, gutom ka na ba? | Grandchild, are you hungry? | Grandfather, are you hungry? | Apo, ikaw ba ay gutom? | 0.67 / 0.6 |
| 🟢 | work2 chat 1 | Tapos na ba ang report? | Is the report done? | Is the report over? | Natapos na ba ang ulat? | 0.5 / 0.77 |
| 🟢 | greet2 chat 2 | Magandang umaga po, Tita! | Good morning, Auntie! | Have a good morning, Aunt! | Maligayang umaga, Tante! | 0.57 / 0.71 |
| 🟢 | eat1 | Ano po ang masarap dito? | What's good here? | What's so good about this? | Ano ang mabuti dito? | 0.57 / 0.71 |
| 🟢 | help1 | Nawawala ako. | I'm lost. | I was lost. | Ako ay nawala. | 0.8 / 0.48 |
| 🟢 | little1 (formal) | Isa pa po | One more | Another one. | Isa pa | 0.5 / 0.8 |
| 🟢 | work1 (formal) | Busy po ako ngayon. | I'm busy right now. | I'm busy today. | Ako ay busy ngayon. | 0.57 / 0.75 |
| 🟢 | me2 (formal) | Kalahating Pilipino po ako. | I'm half Filipino. | I am a middle-class Filipino. | Halong Pilipino ako. | 0.57 / 0.76 |
| 🟢 | meal1 (formal) | Busog na po ako, salamat po. | I'm full, thank you. | I'm busy, thank you. | Ako ay puno, salamat. | 0.75 / 0.58 |
| 🟢 | call2 chat 3 | Sige, hintayin ka namin. | Okay, we'll wait for you. | Well, we'll wait for you. | Okay, maghintay kami sa iyo. | 0.83 / 0.5 |
| 🟢 | eat1 chat 3 | Masarap po ang sinigang at adobo. | The sinigang and the adobo are delicious. | The seeds and vinegar are delicious. | Ang sinigang at ang adobo ay masarap. | 0.5 / 0.83 |
| 🟢 | respect1 chat 4 (wrong answer) | Salamat! | Thanks! | Thank you! | Maraming salamat! | 0.67 / 0.67 |
| 🟢 | call2 chat 2 | Sorry, late ako. OTW na! | Sorry, I'm late. On the way! | Sorry, I'm late. It's too late! | Sorry, huli na ako. | 0.67 / 0.67 |
| 🟢 | feel2 chat 3 | Pero naiwan ko ang phone ko sa jeep… | But I left my phone on the jeepney… | But I left my phone in the jeep... | Ngunit iniwan ko ang aking telepono sa jeepney... | 0.71 / 0.64 |
| 🟢 | ask1 | Kailan ka uuwi? | When are you coming home? | When will you be home? | Kailan ka pupunta sa bahay? | 0.75 / 0.6 |
| 🟢 | eat1 chat 6 (wrong answer) | Hindi, ayoko ng kanin! | No, I don't want rice! | No, I don't want to eat! | Hindi, hindi ko nais rice! | 0.8 / 0.55 |
| 🟢 | go2 chat 2 | Sa simbahan po. Magkano po ang pamasahe? | To the church. How much is the fare? | How much is the trip? | Sa simbahan. Magkano ang bayad? | 0.57 / 0.78 |
| 🟢 | meal2 | Kain pa! | Eat more! | Eat some more! | Kumain ng higit pa! | 0.8 / 0.56 |
| 🟢 | meal1 (formal) | Gutom na po ako. | I'm hungry. | I was hungry. | Ako ay gutom. | 0.8 / 0.57 |
| 🟢 | meal1 | Busog na ako, salamat. | I'm full, thank you. | I'm busy, thank you. | Ako ay puno, salamat. | 0.75 / 0.62 |
| 🟢 | greet3 | Salamat po, Tita! | Thank you, Auntie! | Thank you, Aunt! | Salamat, Tante! | 0.67 / 0.71 |
| 🟢 | me2 | Kalahating Pilipino ako. | I'm half Filipino. | I am a middle-class Filipino. | Halong Pilipino ako. | 0.57 / 0.81 |
| 🟢 | num2 | Sampung piso. | Ten pesos. | Ten foxes. | Sampung pesos. | 0.5 / 0.88 |
| 🟢 | shop2 chat 4 (wrong answer) | Ang mura! | So cheap! | The cheap one! | Kaya mura! | 0.67 / 0.71 |
| 🟢 | greet3 (formal) | Sandali lang po | Just a moment | Just for a moment. | Isang sandali lang | 0.67 / 0.73 |
| 🟢 | little3 chat 3 | Ako rin! Gutom ka ba? | Me too! Are you hungry? | Are you hungry? | Ako rin! Ikaw ba ay gutom? | 0.67 / 0.73 |
| 🟢 | party1 chat 2 | Mano po, Lola! Para sa inyo po ito. | Mano po, Lola! This is for you. | Grandma, this is for you. | Mano po, Lola, ito'y para sa iyo. | 0.6 / 0.8 |
| 🟢 | party2 | Wala pa po. | Not yet (respectful). | Not yet. | Hindi pa. | 1.0 / 0.4 |
| 🟢 | meal2 (formal) | Sino po ang nagluto? | Who cooked? | Who is cooking? | Sino ang nagluto? | 0.5 / 0.91 |
| 🟢 | respect3 | Kumain na po kayo? | Have you eaten? (respectful) | Have you eaten yet? | Nakain ka na ba? | 0.86 / 0.56 |
| 🟢 | me1 | Siya si Ben. | He is Ben. | This is Ben. | Siya'y si Ben. | 0.5 / 0.92 |
| 🟢 | me3 chat 2 (wrong answer) | Oo, marunong ako! | Yes, I do! | Yes, I know! | Oo, gusto ko! | 0.8 / 0.62 |
| 🟢 | meal1 (formal) | Kumain na po kayo? | Have you eaten? | Have you eaten yet? | Nakain ka na ba? | 0.86 / 0.56 |
| 🟢 | little3 chat 1 | Uy, gising ka pa ba? | Hey, are you still awake? | Hey, are you still up? | Nakatulog ka pa ba? | 0.75 / 0.67 |
| 🟢 | family3 chat 2 (wrong answer) | Miss na kita! | Miss you! | I miss you! | Miss ka! | 0.8 / 0.63 |
| 🟢 | greet1 chat 1 | Uy! Kumusta? | Hey! How are you? | How are you? | Kumusta kayo? | 0.8 / 0.64 |
| 🟢 | family2 | Tita | Aunt | Aunt | Tante | 1.0 / 0.44 |
| 🟢 | little3 | Kasi | Because | Because | Dahil | 1.0 / 0.44 |
| 🟢 | ask2 chat 4 (wrong answer) | Hindi ko po naiintindihan, Lola. | I don't understand, Grandma. | I don't know what you mean, Grandma. | Hindi ko maintindihan, Lola. | 0.55 / 0.89 |
| 🟢 | party1 | Ang ganda mo! | You're beautiful! | How beautiful you are! | Maganda ka! | 0.8 / 0.64 |
| 🟢 | eat1 (casual) | Ano ang masarap dito? | What's good here? | What's good about it? | Ano ang mabuti dito? | 0.67 / 0.77 |
| 🟢 | go1 | Kanan | Right | Right | Tama | 1.0 / 0.44 |
| 🟢 | me2 (formal) | Taga-saan po kayo? | Where are you from? | Where are you from? | Saan ka galing? | 1.0 / 0.45 |
| 🟢 | me2 (formal) | Taga-Maynila po ako. | I'm from Manila. | I'm from Manila. | Ako'y mula sa Manila. | 1.0 / 0.46 |
| 🟢 | little3 | Pagod ako kasi maaga akong nagising. | I'm tired because I woke up early. | I was tired of waking up early. | Pagod ako dahil maaga akong bumangon. | 0.67 / 0.79 |
| 🟢 | work2 | May meeting tayo mamaya. | We have a meeting later. | We'll have a meeting later. | Mayroon kaming isang pagpupulong mamaya. | 0.89 / 0.58 |
| 🟢 | greet3 | Sandali lang | Just a moment | Just for a moment | Isang sandali lang | 0.67 / 0.8 |
| 🟢 | meal1 | Gutom na ako. | I'm hungry. | I was hungry. | Ako ay gutom. | 0.8 / 0.67 |
| 🟢 | party3 | Sa susunod ulit! | Until next time! | Next time! | Hanggang sa susunod! | 0.8 / 0.67 |
| 🟢 | respect2 chat 4 | Sa bahay po ni Lola. | To Lola's house. | It's at Grandma's house. | Sa bahay ni Lola. | 0.57 / 0.91 |
| 🟢 | call1 chat 2 (wrong answer) | Oo, naririnig kita. | Yeah, I hear you. | Yes, I can hear you. | Oo, naririnig ko kayo. | 0.67 / 0.81 |
| 🟢 | call1 (formal) | Tatawagan ko po kayo mamaya. | I'll call you later. | I'll call you later. | Tatawagin kita ng huli. | 1.0 / 0.49 |
| 🟢 | respect2 | Kayo | You (respectful / plural) | You | Ikaw | 1.0 / 0.5 |
| 🟢 | respect2 chat 3 | Mabuti! Saan ka pupunta? | Good! Where are you going? | All right, where are you going? | Magaling! Saan ka pupunta? | 0.67 / 0.83 |
| 🟢 | respect2 chat 4 (wrong answer) | Sa bahay ni Lola. | To Lola's house. | At my grandmother's house. | Sa bahay ni Lola. | 0.5 / 1.0 |
| 🟢 | respect2 chat 6 (wrong answer) | Ingat ka rin! | You too! | Remember you too! | Ikaw rin! | 0.8 / 0.7 |
| 🟢 | me1 | Ano? | What? | What is it? | Ano ang nangyari? | 1.0 / 0.5 |
| 🟢 | me2 | Taga-Maynila ako. | I'm from Manila. | I'm from Manila. | Ako'y mula sa Manila. | 1.0 / 0.5 |
| 🟢 | family1 | Nanay | Mother | Mother | Ina | 1.0 / 0.5 |
| 🟢 | family1 | Tatay | Father | Father | Ama | 1.0 / 0.5 |
| 🟢 | family2 chat 1 | Sino siya? | Who is she? (pointing at a woman in the photo) | Who is he? | Sino siya? | 0.5 / 1.0 |
| 🟢 | family3 | Anak | Child (son / daughter) | Child | Bata | 1.0 / 0.5 |
| 🟢 | meal2 | Sino ang nagluto? | Who cooked? | Who is cooking? | Sino ang nagluto? | 0.5 / 1.0 |
| 🟢 | ask1 | Paano? | How? | How is that possible? | Paano? | 0.5 / 1.0 |
| 🟢 | party2 (casual) | Wala pa. | Not yet. | Not yet. | Hindi pa. | 1.0 / 0.5 |
| 🟢 | work2 | Ipapadala ko po mamaya. | I'll send it later. | I'll send it to you later. | Ipapadala ko ito pagkatapos. | 0.89 / 0.61 |
| 🟢 | work2 chat 5 | Galing! Sige, balik na tayo sa trabaho. | Great! Okay, let's get back to work. | All right, let's get back to work. | Magaling! Okay, bumalik tayo sa trabaho. | 0.71 / 0.79 |
| 🟢 | num1 | Dalawang kape po. | Two coffees, please. | Two coffees. | Dalawang kape, mangyaring. | 0.8 / 0.7 |
| 🟢 | shop2 | Isang kilo | One kilo | One pound | Isang kilo | 0.5 / 1.0 |
| 🟢 | me3 (formal) | Nag-aaral po ako ng Tagalog. | I'm learning Tagalog. | I was studying Tagalog. | Nag-aaral ako ng Tagalog. | 0.57 / 0.94 |
| 🟢 | meal2 chat 4 | Opo, ang sarap po! Sino po ang nagluto? | Yes, so delicious! Who cooked? | Yes, it's delicious! Who is cooking? | Oo, sarap talaga! Sino ang nagluto? | 0.75 / 0.76 |
| 🟢 | ask2 (formal) | Ilang taon na po kayo? | How old are you? | How old are you? | Gaano karaming taon ka? | 1.0 / 0.51 |
| 🟢 | party1 chat 4 | Opo, Lola! Ang ganda pa rin po ninyo. | Yes, Lola! You're still so beautiful. | Yes, Grandma, you are still beautiful. | Oo, Lola, maganda ka pa rin. | 0.8 / 0.71 |
| 🟢 | work2 chat 2 | Opo, Ma'am. Tapos na po. | Yes, Ma'am. It's done. | Yes, ma'am, it is over. | Oo, Madam, tapos na. | 0.67 / 0.84 |
| 🟢 | respect3 chat 5 | Halika, kain tayo! | Come, let's eat! | Come on, let's eat! | Mangyaring kumain tayo! | 0.89 / 0.63 |
| 🟢 | family3 | Mabait ang lola ko. | My grandmother is kind. | My grandmother was kind. | Ang aking lola ay mabait. | 0.86 / 0.67 |
| 🟢 | meal2 chat 5 | Ako! Sige na, kain ka pa! | Me! Come on, eat some more! | Come on, eat some more! | Ako, come on, kumain ng higit pa! | 0.91 / 0.62 |
| 🟢 | shop2 chat 1 | Ano ang bibilhin mo? | What would you like to buy? | What would you buy? | Ano ang gusto mong bilhin? | 0.89 / 0.64 |
| 🟢 | greet1 (formal) | Salamat po | Thank you | Thank you. | Maraming salamat. | 1.0 / 0.54 |
| 🟢 | respect1 | Salamat po | Thank you (respectful) | Thank you. | Maraming salamat. | 1.0 / 0.54 |
| 🟢 | respect3 chat 3 | Kaawaan ka ng Diyos. Kumain ka na ba? | God bless you. Have you eaten? | God have mercy on you. Have you eaten? | Pinagpala ka ng Diyos. Nakain ka na ba? | 0.73 / 0.81 |
| 🟢 | local2 chat 6 (wrong answer) | Salamat po! | Thank you! | Thank you! | Maraming salamat! | 1.0 / 0.54 |
| 🟢 | eat1 chat 4 | Isang adobo po, at isang tubig, walang yelo. | One adobo, please, and one water, no ice. | It's an ashtray, and a water, no ice. | Isang adobo, mangyaring, at isang tubig, walang yelo. | 0.67 / 0.87 |
| 🟢 | work1 | Katrabaho | Co-worker | Co-worker | Mga kasamahan sa trabaho | 1.0 / 0.55 |
| 🟢 | eat1 | Isang tubig po, walang yelo. | One water, please, no ice. | It's water, no ice. | Isang tubig, mangyaring, walang yelo. | 0.75 / 0.8 |
| 🟢 | greet2 (formal) | Magandang umaga po | Good morning | Have a good morning. | Maligayang umaga. | 0.8 / 0.76 |
| 🟢 | family3 chat 5 | Mahal kita, apo. Ingat ka! | I love you, grandchild. Take care! | I love you, grandchild. | Mahal kita, apo. | 0.8 / 0.76 |
| 🟢 | me3 | Nag-aaral ako ng Tagalog. | I'm learning Tagalog. | I was studying Tagalog. | Nag-aaral ako ng Tagalog. | 0.57 / 1.0 |
| 🟢 | family2 chat 4 (wrong answer) | Lolo ko siya. | He's my grandfather. | He's my grandfather. | Siya ang aking lolo. | 1.0 / 0.57 |
| 🟢 | party1 (formal) | Kumusta po ang biyahe ninyo? | How was your trip? | How was your trip? | Kumusta ang iyong paglalakbay? | 1.0 / 0.57 |
| 🟢 | go1 | Nasaan? | Where is? | Where? | Saan ito? | 1.0 / 0.57 |
| 🟢 | help1 | Masakit | It hurts / painful | Painful | Nasasaktan ito. | 1.0 / 0.57 |
| 🟢 | me3 chat 3 | Aba, magaling! Saan ka natuto? Sino ang nagturo sa iyo? | Oh, nice! Where did you learn? Who taught you? | Well, good! Where did you learn? Who taught you? | Oh, maganda! Saan mo natutunan? Sino ang nagtuturo sa iyo? | 0.77 / 0.8 |
| 🟢 | little3 | Di ba? | Right? / Isn't it? | Isn't that right? | Hindi ba? | 0.8 / 0.77 |
| 🟢 | ask2 | Ilang taon ka na? | How old are you? | How old are you? | Gaano karaming taon ka? | 1.0 / 0.58 |
| 🟢 | work1 chat 5 | Doon, sa kanan. Si Ma'am Ana ang amo natin. | Over there, on the right. Ma'am Ana is our boss. | There, on the right, Ma'am Ana is our employer. | Doon, sa kanan. Si Mrs. Ana ang aming boss. | 0.8 / 0.78 |
| 🟢 | num3 | Isang libo | One thousand (1,000) | A thousand | Isang libong | 0.67 / 0.91 |
| 🟢 | call1 chat 6 | Miss ko na rin po kayo, Lola! | I miss you too, Lola! | I miss you too, Grandma! | Miss ko rin ikaw, Lola! | 0.8 / 0.79 |
| 🟢 | respect3 (casual) | Kumain ka na? | Have you eaten? | Have you eaten yet? | Nakain ka na ba? | 0.86 / 0.74 |
| 🟢 | me2 | Dito | Here | Here it is | Narito | 1.0 / 0.6 |
| 🟢 | little3 chat 2 | Oo, pero pagod na ako. | Yes, but I'm tired. | Yes, but I'm tired. | Oo, ngunit ako ay pagod. | 1.0 / 0.6 |
| 🟢 | little3 chat 2 (wrong answer) | Opo, gising pa po ako. | Yes, I'm still awake (respectful). | Yes, I'm still up. | Oo, gising pa rin ako. | 0.75 / 0.85 |
| 🟢 | party1 | Para sa inyo po ito. | This is for you (respectful). | This is for you. | Ito ay para sa iyo. | 1.0 / 0.6 |
| 🟢 | party1 | Kumusta ang biyahe mo? | How was your trip? | How was your trip? | Kumusta ang iyong paglalakbay? | 1.0 / 0.6 |
| 🟢 | party3 | Balik ka ulit! | Come back again! | Go back again! | Bumalik ka ulit! | 0.67 / 0.93 |
| 🟢 | call1 chat 6 (wrong answer) | Miss na rin kita! | Miss you too! | I miss you too! | Miss ka rin! | 0.86 / 0.74 |
| 🟢 | num1 (casual) | Dalawang kape. | Two coffees, please. | Two coffees. | Dalawang kape, mangyaring. | 0.8 / 0.8 |
| 🟢 | greet3 chat 4 | Opo, salamat po. | Yes, thank you. | Yes, thank you. | Oo, maraming salamat. | 1.0 / 0.61 |
| 🟢 | family1 | Ito ang nanay ko. | This is my mother. | This is my mother. | Ito ang aking ina. | 1.0 / 0.61 |
| 🟢 | work1 chat 1 | Uy! Bago ka dito? | Hey! Are you new here? | Are you new here? | Bagong ka ba dito? | 0.86 / 0.75 |
| 🟢 | work1 chat 2 (wrong answer) | Opo, salamat po. | Yes, thank you (respectful). | Yes, thank you. | Oo, maraming salamat. | 1.0 / 0.61 |
| 🟢 | respect2 chat 1 | Uy! Ikaw ba ang apo ni Lola Nena? | Hey! Are you Lola Nena's grandchild? | Hey, are you Grandma Nena's granddaughter? | Ikaw ba ang apo ni Lola Nena? | 0.67 / 0.95 |
| 🟢 | respect3 | Mahal ko po kayo. | I love you (respectful). | I love you. | Mahal kita. | 1.0 / 0.62 |
| 🟢 | me1 chat 1 | Hi! Ano ang pangalan mo? | Hi! What's your name? | What's your name? | Kumusta ang pangalan mo? | 0.86 / 0.76 |
| 🟢 | me2 (formal) | Nakatira po ako sa ibang bansa. | I live abroad. | I lived abroad. | Nakatira ako sa ibang bansa. | 0.67 / 0.95 |
| 🟢 | family3 (formal) | Mahal ko po kayo | I love you | I love you | Mahal kita | 1.0 / 0.62 |
| 🟢 | feel1 | Masaya ako. | I'm happy. | I was happy. | Maligaya ako. | 0.8 / 0.82 |
| 🟢 | call1 (formal) | Naririnig po ba ninyo ako? | Can you hear me? | Can you hear me? | Nakikinig ka ba sa akin? | 1.0 / 0.62 |
| 🟢 | local2 chat 1 | Si Ate Liza, may bagong kotse! | Ate Liza has a new car! | Sister Liza, she has a new car! | Ate Liza ay may bagong kotse! | 0.73 / 0.89 |
| 🟢 | little1 | Gising ka pa? | Are you still awake? | Are you awake? | Nagising ka pa ba? | 0.8 / 0.83 |
| 🟢 | help1 | Masakit ang ulo ko. | I have a headache. | My head hurts. | Ako ay may sakit sa ulo. | 1.0 / 0.63 |
| 🟢 | greet2 | Magandang umaga | Good morning | Have a good morning | Maligayang umaga. | 0.8 / 0.84 |
| 🟢 | ask2 (formal) | Saan po kayo nakatira? | Where do you live? | Where do you live? | Saan ka naninirahan? | 1.0 / 0.65 |
| 🟢 | call1 | Tatawagan kita mamaya. | I'll call you later. | I'll call you later. | Tatawagin kita ng huli. | 1.0 / 0.65 |
| 🟢 | call2 | Sorry, late ako. | Sorry, I'm late. | Sorry, I was late. | Sorry, huli ako. | 0.86 / 0.79 |
| 🟢 | party1 chat 2 (wrong answer) | Para sa iyo ito, Lola. | This is for you, Lola. | This is for you, Grandma. | Ito ay para sa iyo, Lola. | 0.75 / 0.91 |
| 🟢 | go2 | Saan po ito papunta? | Where is this going? | Where is it going? | Saan ito pupunta? | 0.8 / 0.86 |
| 🟢 | greet1 | Salamat | Thank you | Thank you | Maraming salamat. | 1.0 / 0.67 |
| 🟢 | greet3 chat 3 | Gusto mo ng kape? | Do you want some coffee? | Would you like some coffee? | Gusto mo ng kape? | 0.67 / 1.0 |
| 🟢 | me2 | Taga-saan ka? | Where are you from? | Where are you from? | Saan ka galing? | 1.0 / 0.67 |
| 🟢 | me2 | Nakatira ako sa ibang bansa. | I live abroad. | I lived abroad. | Nakatira ako sa ibang bansa. | 0.67 / 1.0 |
| 🟢 | family2 | Lolo | Grandfather | Grandfather | Ang lolo | 1.0 / 0.67 |
| 🟢 | meal3 | Isda | Fish | Fish | Mga isda | 1.0 / 0.67 |
| 🟢 | ask1 | Bakit? | Why? | Why not? | Bakit? | 0.67 / 1.0 |
| 🟢 | party2 (formal) | Ano po ang trabaho ninyo? | What's your job? | What is your job? | Ano ang iyong trabaho? | 1.0 / 0.67 |
| 🟢 | party2 chat 3 | May girlfriend ka na ba? O boyfriend? | Do you have a girlfriend yet? Or a boyfriend? | Do you have a girlfriend? | May girlfriend ka na ba o boyfriend? | 0.67 / 1.0 |
| 🟢 | call1 | Naririnig mo ba ako? | Can you hear me? | Can you hear me? | Nakikinig ka ba sa akin? | 1.0 / 0.67 |
| 🟢 | num1 | Isa | One (1) | One of them | Isa | 0.67 / 1.0 |
| 🟢 | num1 | Apat | Four (4) | Four | Ang apat | 1.0 / 0.67 |
| 🟢 | go1 | Malayo | Far | Far away | Malayo | 0.67 / 1.0 |
| 🟢 | help1 | Ulo | Head | Head | Ang ulo | 1.0 / 0.67 |
| 🟢 | help1 | Masakit ang tiyan ko. | I have a stomachache. | My stomach hurts. | Ako ay may sakit sa tiyan. | 1.0 / 0.67 |
| 🟢 | respect2 | Ano po ang pangalan ninyo? | What is your name? (respectful) | What's your name? | Ano ang iyong pangalan? | 1.0 / 0.68 |
| 🟢 | me1 (formal) | Ano po ang pangalan ninyo? | What is your name? | What's your name? | Ano ang iyong pangalan? | 1.0 / 0.68 |
| 🟢 | work1 chat 4 | Salamat! Nasaan ang opisina ni boss? | Thanks! Where's the boss's office? | Where's the boss's office? | Saan ang opisina ng boss? | 0.89 / 0.79 |
| 🟢 | shop1 | Magkano po ito? | How much is this? | How much is it? | Magkano ito? | 0.8 / 0.88 |
| 🟢 | feel1 (formal) | Pagod na po ako. | I'm tired. | I was tired. | Pagod na ako. | 0.8 / 0.89 |
| 🟢 | call2 chat 4 | Salamat! Malapit na ako. | Thanks! I'm almost there. | Thank you, I'm almost there. | Salamat, malapit na akong dumating. | 0.89 / 0.8 |
| 🟢 | time1 | Kahapon | Yesterday | Yesterday | Noong kahapon. | 1.0 / 0.7 |
| 🟢 | party2 | Anong trabaho mo? | What's your job? | What's your job? | Ano ang iyong trabaho? | 1.0 / 0.7 |
| 🟢 | work1 chat 2 | Oo, unang araw ko ngayon. | Yes, it's my first day today. | Yes, today is my first day. | Oo, ito ang aking unang araw ngayon. | 1.0 / 0.7 |
| 🟢 | work2 (casual) | Ipapadala ko mamaya. | I'll send it later. | I'll send it later. | Ipapadala ko ito pagkatapos. | 1.0 / 0.7 |
| 🟢 | respect3 chat 6 | Salamat po! Mahal ko po kayo. | Thank you! I love you. | Thank you, I love you. | Salamat, mahal kita. | 1.0 / 0.71 |
| 🟢 | family3 (formal) | Miss ko na po kayo | I miss you | I miss you. | Miss ko ka | 1.0 / 0.71 |
| 🟢 | meal3 | Gulay | Vegetables | Vegetables | Mga gulay | 1.0 / 0.71 |
| 🟢 | call1 chat 2 | Opo, Lola! Naririnig ko po kayo. | Yes, Lola! I can hear you. | Yes, Grandma, I can hear you. | Oo, Lola, naririnig ko ka. | 0.83 / 0.88 |
| 🟢 | local2 chat 3 | Ako rin, bibili ako ng kotse bukas. | Me too, I'm buying a car tomorrow. | Me too, I'll buy a car tomorrow. | Ako rin, bumili ako ng kotse bukas. | 0.77 / 0.94 |
| 🟢 | work1 | Sweldo | Salary / pay | Salary | Mga suweldo | 1.0 / 0.71 |
| 🟢 | num3 | Dalawampu | Twenty (20) | Twenty | Dalawang | 1.0 / 0.71 |
| 🟢 | family3 | Miss na kita | I miss you | I miss you | Miss ko ka | 1.0 / 0.73 |
| 🟢 | ask1 | Sino? | Who? | Who is it? | Sino ba? | 1.0 / 0.73 |
| 🟢 | ask2 | Paano sabihin ito sa Tagalog? | How do you say this in Tagalog? | How do you say this in Tagalog? | Paano mo ito sinasabi sa Tagalog? | 1.0 / 0.73 |
| 🟢 | ask2 (formal) | Paano po sabihin ito sa Tagalog? | How do you say this in Tagalog? | How do you say this in Tagalog? | Paano mo ito sinasabi sa Tagalog? | 1.0 / 0.73 |
| 🟢 | call1 (formal) | Hindi ko po kayo marinig. | I can't hear you. | I can't hear you. | Hindi kita maririnig. | 1.0 / 0.73 |
| 🟢 | greet1 chat 4 (wrong answer) | Kumusta? | How are you? | How are you? | Kumusta kayo? | 1.0 / 0.74 |
| 🟢 | ask2 | Saan ka nakatira? | Where do you live? | Where do you live? | Saan ka naninirahan? | 1.0 / 0.74 |
| 🟢 | go2 (casual) | Saan ito papunta? | Where is this going? | Where is it going? | Saan ito pupunta? | 0.8 / 0.94 |
| 🟢 | meal3 | Prutas | Fruit | Fruits | Mga prutas | 1.0 / 0.75 |
| 🟢 | meal3 | Kape | Coffee | Coffee | Kafe | 1.0 / 0.75 |
| 🟢 | shop2 | Iyan | That (near you) | That's it | Iyon | 1.0 / 0.75 |
| 🟢 | respect2 | Saan po kayo pupunta? | Where are you going? (respectful) | Where are you going? | Nasaan ka papunta? | 1.0 / 0.76 |
| 🟢 | ask2 (formal) | Saan po kayo pupunta? | Where are you going? | Where are you going? | Nasaan ka papunta? | 1.0 / 0.76 |
| 🟢 | call1 (formal) | Nakikita po ba ninyo ako? | Can you see me? | Can you see me? | Makikita mo ba ako? | 1.0 / 0.76 |
| 🟢 | respect2 (casual) | Ano ang pangalan mo? | What is your name? | What's your name? | Ano ang iyong pangalan? | 1.0 / 0.78 |
| 🟢 | meal1 (formal) | Kain po tayo! | Let's eat! | Let's eat! | Kumain tayo! | 1.0 / 0.78 |
| 🟢 | go2 | Papunta | Going to | Going | Pagpunta sa | 1.0 / 0.78 |
| 🟢 | family3 chat 2 | Miss ko na rin po kayo, Lola. | I miss you too, Grandma. | I miss you too, Grandma. | Miss ko rin ikaw, Lola. | 1.0 / 0.79 |
| 🟢 | party3 (formal) | Balik po kayo ulit! | Come back again! | Come back again! | Bumalik ka ulit! | 1.0 / 0.79 |
| 🟢 | greet1 (formal) | Opo | Yes | Yes, it is. | Oo | 1.0 / 0.8 |
| 🟢 | greet2 chat 1 | Magandang umaga! | Good morning! | Good morning to you! | Magandang umaga! | 0.8 / 1.0 |
| 🟢 | respect1 | Opo | Yes (respectful) | Yes, it is. | Oo | 1.0 / 0.8 |
| 🟢 | feel1 | Pagod na ako. | I'm tired. | I was tired. | Pagod na ako. | 0.8 / 1.0 |
| 🟢 | time2 | Bahay | House / home | The home | Balay | 1.0 / 0.8 |
| 🟢 | time2 | Nasa trabaho pa ako. | I'm still at work. | I'm still at work. | Ako'y nasa trabaho pa rin. | 1.0 / 0.8 |
| 🟢 | call1 chat 3 | Hindi kita makita! Nasaan ka? | I can't see you! Where are you? | I can't see you! | Hindi kita nakikita! Saan ka? | 0.91 / 0.89 |
| 🟢 | num1 | Lima | Five (5) | Five | Limang | 1.0 / 0.8 |
| 🟢 | num2 | Pito | Seven (7) | Seven | Pitong | 1.0 / 0.8 |
| 🟢 | num2 | Walo | Eight (8) | Eight | Walong | 1.0 / 0.8 |
| 🟢 | num2 | Limang minuto lang. | Just five minutes. | It's only five minutes. | Limang minuto lang. | 0.8 / 1.0 |
| 🟢 | shop1 (casual) | Magkano ito? | How much is this? | How much is it? | Magkano ito? | 0.8 / 1.0 |
| 🟢 | respect1 | Hindi po, salamat po. | No, thank you (respectful). | No, thank you. | Hindi, salamat. | 1.0 / 0.81 |
| 🟢 | ask2 (formal) | Ano po ang ginagawa ninyo? | What are you doing? | What are you doing? | Ano ang ginagawa mo? | 1.0 / 0.82 |
| 🟢 | work2 | Opo, Ma'am | Yes, Ma'am | Yes, ma'am | Oo, Madam | 1.0 / 0.82 |
| 🟢 | greet1 (formal) | Opo, salamat po! | Yes, thank you! | Yes, thank you! | Oo, salamat! | 1.0 / 0.83 |
| 🟢 | respect1 chat 4 | Opo! Salamat po! | Yes! Thank you! | Yes, thank you! | Oo, salamat! | 1.0 / 0.83 |
| 🟢 | time2 | Maaga | Early | Early | Maagang | 1.0 / 0.83 |
| 🟢 | call1 chat 1 | Hello? Apo? Naririnig mo ba ako? | Hello? Grandchild? Can you hear me? | Hello, Grandpa, can you hear me? | Hello, apo, naririnig mo ba ako? | 0.83 / 1.0 |
| 🟢 | num2 | Sampu | Ten (10) | Ten | Sampung | 1.0 / 0.83 |
| 🟢 | little1 (formal) | Hindi pa po | Not yet | Not yet | Hindi pa | 1.0 / 0.84 |
| 🟢 | me3 (formal) | Ano po ang ibig sabihin niyan? | What does that mean? | What does that mean? | Ano ang ibig sabihin nito? | 1.0 / 0.85 |
| 🟢 | family3 chat 6 | Mahal ko rin po kayo, Lola! | I love you too, Grandma! | I love you too, Grandma! | Mahal ko rin ikaw, Lola! | 1.0 / 0.85 |
| 🟢 | respect3 chat 6 (wrong answer) | Salamat! Mahal kita. | Thanks! Love you. | Thank you, I love you. | Salamat, mahal kita. | 0.86 / 1.0 |
| 🟢 | family3 chat 6 (wrong answer) | Mahal rin kita! | Love you too! | I love you too! | Mahal kita rin! | 0.86 / 1.0 |
| 🟢 | meal3 | Masarap ang adobo. | The adobo is delicious. | The adobo is delicious. | Ang adobo ay masarap. | 1.0 / 0.86 |
| 🟢 | party2 | May girlfriend ka na ba? | Do you have a girlfriend yet? | Do you have a girlfriend? | May girlfriend ka na ba? | 0.86 / 1.0 |
| 🟢 | party2 | May boyfriend ka na ba? | Do you have a boyfriend yet? | Do you have a boyfriend? | May boyfriend ka na ba? | 0.86 / 1.0 |
| 🟢 | work1 | Busy ako ngayon. | I'm busy right now. | I'm busy right now. | Ako ay busy ngayon. | 1.0 / 0.86 |
| 🟢 | num1 | Dalawa | Two (2) | Two | Dalawang | 1.0 / 0.86 |
| 🟢 | respect2 chat 2 (wrong answer) | Oo. Kumusta ka? | Yeah. How are you? | Yeah, how are you? | Kumusta ka? | 1.0 / 0.87 |
| 🟢 | me3 (formal) | Hindi ko po naiintindihan | I don't understand | I do not understand | Hindi ko maintindihan | 1.0 / 0.87 |
| 🟢 | respect2 (casual) | Saan ka pupunta? | Where are you going? | Where are you going? | Nasaan ka papunta? | 1.0 / 0.88 |
| 🟢 | me2 | Pilipino | Filipino | Filipinos | Filipino | 1.0 / 0.88 |
| 🟢 | feel1 (formal) | Bakit po kayo malungkot? | Why are you sad? | Why are you so sad? | Bakit ka malungkot? | 1.0 / 0.88 |
| 🟢 | little1 (formal) | Hindi pa po ako kumakain. | I haven't eaten yet. | I haven't eaten yet. | Hindi pa ako kumain. | 1.0 / 0.88 |
| 🟢 | num1 | Tatlong anak. | Three children. | Three children. | Tatlo na anak. | 1.0 / 0.88 |
| 🟢 | greet2 (formal) | Kumusta po kayo? | How are you? | How are you? | Kumusta kayo? | 1.0 / 0.89 |
| 🟢 | greet3 chat 2 | Salamat po, Lolo! | Thank you, Grandpa! | Thank you, Grandpa! | Salamat, lolo! | 1.0 / 0.89 |
| 🟢 | respect2 | Kumusta po kayo? | How are you? (respectful) | How are you? | Kumusta kayo? | 1.0 / 0.89 |
| 🟢 | family3 | Mahal ko ang pamilya ko. | I love my family. | I love my family. | Mahal ko ang aking pamilya. | 1.0 / 0.89 |
| 🟢 | family3 chat 3 | Kailan ka babalik? | When will you come back? | When will you be back? | Kailan ka babalik? | 0.89 / 1.0 |
| 🟢 | party1 (casual) | Para sa iyo ito. | This is for you. | This is for you. | Ito ay para sa iyo. | 1.0 / 0.89 |
| 🟢 | work1 (formal) | Saan po kayo nagtatrabaho? | Where do you work? | Where do you work? | Saan ka nagtatrabaho? | 1.0 / 0.89 |
| 🟢 | respect3 | Hindi ko po alam. | I don't know (respectful). | I don't know. | Hindi ko alam. | 1.0 / 0.9 |
| 🟢 | respect3 chat 4 | Hindi pa po, Lola. | Not yet, Grandma. | Not yet, Grandma. | Hindi pa, Lola. | 1.0 / 0.9 |
| 🟢 | me3 (formal) | Hindi ko po alam | I don't know | I don't know. | Hindi ko alam | 1.0 / 0.9 |
| 🟢 | me3 | Ano ang ibig sabihin niyan? | What does that mean? | What does that mean? | Ano ang ibig sabihin nito? | 1.0 / 0.9 |
| 🟢 | meal1 | Kain tayo! | Let's eat! | Let's eat! | Kumain tayo! | 1.0 / 0.9 |
| 🟢 | time2 (formal) | Nasa bahay po ako. | I'm at home. | I'm at home. | Nasa bahay ako. | 1.0 / 0.9 |
| 🟢 | work1 | Nagtatrabaho ako sa opisina. | I work in an office. | I work in an office. | Nagtatrabaho ako sa isang opisina. | 1.0 / 0.9 |
| 🟢 | greet2 | Kumusta ka? | How are you? | How are you? | Kumusta kayo? | 1.0 / 0.91 |
| 🟢 | family3 chat 4 | Sa susunod na taon po. | Next year. | It's next year. | Sa susunod na taon. | 1.0 / 0.92 |
| 🟢 | me2 chat 3 | Pilipino ka ba? | Are you Filipino? | Are you Filipino? | Filipino ka ba? | 1.0 / 0.93 |
| 🟢 | me3 | Hindi ko naiintindihan | I don't understand | I do not understand | Hindi ko maintindihan | 1.0 / 0.93 |
| 🟢 | help1 | Ospital | Hospital | Hospital | Hospital | 1.0 / 0.93 |
| 🟢 | ask2 | Anong ginagawa mo? | What are you doing? | What are you doing? | Ano ang ginagawa mo? | 1.0 / 0.94 |
| 🟢 | call1 | Nakikita mo ba ako? | Can you see me? | Can you see me? | Makikita mo ba ako? | 1.0 / 0.94 |
| 🟢 | little1 | Hindi pa ako kumakain. | I haven't eaten yet. | I haven't eaten yet. | Hindi pa ako kumain. | 1.0 / 0.95 |
| 🟢 | call1 | Hindi kita marinig. | I can't hear you. | I can't hear you. | Hindi kita maririnig. | 1.0 / 0.95 |
| 🟢 | greet1 | Oo | Yes | Yes, it is | Oo | 1.0 / 1.0 |
| 🟢 | greet1 | Oo, salamat! | Yes, thank you! | Yes, thank you! | Oo, salamat! | 1.0 / 1.0 |
| 🟢 | respect1 (casual) | Hindi, salamat. | No, thank you. | No, thank you. | Hindi, salamat. | 1.0 / 1.0 |
| 🟢 | respect3 (casual) | Hindi ko alam. | I don't know. | I don't know. I don't know. | Hindi ko alam. | 1.0 / 1.0 |
| 🟢 | respect3 (casual) | Mahal kita. | I love you. | I love you. | Mahal kita. | 1.0 / 1.0 |
| 🟢 | respect3 chat 4 (wrong answer) | Hindi pa. | Not yet. | Not yet. | Hindi pa. | 1.0 / 1.0 |
| 🟢 | me1 | Ako | I / me | It's me | Ako | 1.0 / 1.0 |
| 🟢 | me1 | Ikaw | You | You | Ikaw | 1.0 / 1.0 |
| 🟢 | me1 | Siya | He / she | He is | Siya | 1.0 / 1.0 |
| 🟢 | me1 | Pangalan | Name | Name | Pangalan | 1.0 / 1.0 |
| 🟢 | me2 | Kalahati | Half | Half of it | kalahati | 1.0 / 1.0 |
| 🟢 | me3 | Hindi ko alam | I don't know | I don't know. | Hindi ko alam | 1.0 / 1.0 |
| 🟢 | family2 | Lola | Grandmother | Grandmother | Lola | 1.0 / 1.0 |
| 🟢 | family2 | Nasaan si Lola? | Where is Grandma? | Where is Grandma? | Nasaan si Lola? | 1.0 / 1.0 |
| 🟢 | family3 | Pamilya | Family | Family | Pamilya | 1.0 / 1.0 |
| 🟢 | family3 | Asawa | Spouse (husband / wife) | A wife | Asawa | 1.0 / 1.0 |
| 🟢 | family3 | Mahal kita | I love you | I love you | Mahal kita | 1.0 / 1.0 |
| 🟢 | meal1 | Tubig | Water | Water | Tubig | 1.0 / 1.0 |
| 🟢 | meal3 | Gusto ko ng manok. | I want chicken. | I want chicken. | Gusto ko ng manok. | 1.0 / 1.0 |
| 🟢 | feel1 | Pagod | Tired | Tired | Pagod | 1.0 / 1.0 |
| 🟢 | feel1 | Bakit ka malungkot? | Why are you sad? | Why are you sad? | Bakit ka malungkot? | 1.0 / 1.0 |
| 🟢 | little1 | Hindi pa | Not yet | Not yet | Hindi pa | 1.0 / 1.0 |
| 🟢 | little1 | Isa pa | One more | One more | Isa pa | 1.0 / 1.0 |
| 🟢 | little2 | Ako lang. | Just me. | It's just me. | Ako lang. | 1.0 / 1.0 |
| 🟢 | little3 | Pagod ka ba? | Are you tired? | Are you tired? | Pagod ka ba? | 1.0 / 1.0 |
| 🟢 | little3 | Ako rin! | Me too! | Me too! | Ako rin! | 1.0 / 1.0 |
| 🟢 | ask1 | Saan? | Where? | Where? | Saan? | 1.0 / 1.0 |
| 🟢 | ask1 | Kailan? | When? | When? | Kailan? | 1.0 / 1.0 |
| 🟢 | ask1 | Sino siya? | Who is she? | Who is he? | Sino siya? | 1.0 / 1.0 |
| 🟢 | time1 | Ngayon | Now / today | Now | Ngayon | 1.0 / 1.0 |
| 🟢 | time1 | Araw-araw | Every day | Every day | Araw-araw | 1.0 / 1.0 |
| 🟢 | time2 | Trabaho | Work / job | Work | Trabaho | 1.0 / 1.0 |
| 🟢 | time2 | Nasa bahay ako. | I'm at home. | I'm at home. | Nasa bahay ako. | 1.0 / 1.0 |
| 🟢 | party2 chat 2 (wrong answer) | Ikaw rin! | You too! | You too! | Ikaw rin! | 1.0 / 1.0 |
| 🟢 | party3 chat 1 (wrong answer) | Bye, Tito! | Bye, Tito! | Bye, Tito! | Bye, Tito! | 1.0 / 1.0 |
| 🟢 | work1 | Opisina | Office | Office | Opisina | 1.0 / 1.0 |
| 🟢 | work1 | Kliyente | Client | The client | Kliyente | 1.0 / 1.0 |
| 🟢 | work1 | Saan ka nagtatrabaho? | Where do you work? | Where do you work? | Saan ka nagtatrabaho? | 1.0 / 1.0 |
| 🟢 | num1 | Tatlo | Three (3) | Three | Tatlo | 1.0 / 1.0 |
| 🟢 | num2 | Anim | Six (6) | Six | Anim | 1.0 / 1.0 |
| 🟢 | num2 | Siyam | Nine (9) | Nine | Siyam | 1.0 / 1.0 |
| 🟢 | shop1 | Magkano? | How much? | How much? | Magkano? | 1.0 / 1.0 |
| 🟢 | shop1 | Pera | Money | Money | Pera | 1.0 / 1.0 |
| 🟢 | shop2 | Ito | This | This is | Ito | 1.0 / 1.0 |
| 🟢 | eat1 | Gusto ko | I want / I like | I want to | Gusto ko | 1.0 / 1.0 |
| 🟢 | eat1 | Walang yelo | No ice | No ice | Walang yelo | 1.0 / 1.0 |
| 🟢 | go1 | Kaliwa | Left | Left | Kaliwa | 1.0 / 1.0 |
