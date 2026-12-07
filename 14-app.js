document.head.insertAdjacentHTML('beforeend', '<style>' + "\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\nhtml,body{margin:0;padding:0}\nbody{\n  min-height:100dvh;\n  background-color:#041F52;\n  background-image:\n    radial-gradient(900px 520px at 50% -8%, #1E56C4 0%, rgba(30,86,196,0) 62%),\n    radial-gradient(700px 420px at 100% 104%, rgba(231,193,95,.22) 0%, rgba(231,193,95,0) 58%),\n    linear-gradient(180deg,#06307D 0%,#041F52 100%);\n  background-attachment:fixed;\n  font-family:\"Segoe UI\",-apple-system,BlinkMacSystemFont,\"Noto Sans Arabic\",\"Noto Naskh Arabic\",Tahoma,Arial,sans-serif;\n  color:#fff;padding:20px 14px 44px;display:flex;justify-content:center;\n}\n.wrap{width:100%;max-width:520px}\n.kicker{font-size:12px;letter-spacing:.08em;color:#E7C15F;font-weight:700;opacity:.95}\nh1{margin:7px 0 0;font-size:24px;font-weight:800;letter-spacing:-.2px;line-height:1.25}\n.sub{margin:5px 0 14px;font-size:13px;color:rgba(255,255,255,.62)}\n.tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 4px}\n.tabs button{border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.08);color:rgba(255,255,255,.78);font-family:inherit;font-weight:800;font-size:14px;padding:11px 6px;border-radius:13px;cursor:pointer;transition:.2s}\n.tabs button.on{background:linear-gradient(180deg,#F5DE9B,#E7C15F);color:#06307D;border-color:transparent;box-shadow:0 5px 16px rgba(231,193,95,.28)}\n.status{display:flex;justify-content:space-between;align-items:center;margin:16px 3px 9px;font-size:13.5px;color:rgba(255,255,255,.85);font-weight:700}\n.chip-score{background:rgba(231,193,95,.15);color:#F3D98A;border:1px solid rgba(231,193,95,.35);padding:5px 12px;border-radius:999px;font-size:13px;font-weight:700}\n.bar{height:6px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden}\n.bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#E7C15F,#F9EDC6);transition:width .38s cubic-bezier(.3,.9,.3,1)}\n.card{margin-top:16px;background:linear-gradient(180deg,#fff 0%,#FBFAF6 100%);border-radius:22px;padding:22px 20px 20px;box-shadow:0 20px 44px rgba(2,14,40,.38);animation:cin .3s ease both}\n@keyframes cin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n.tagrow{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap}\n.tag{display:inline-block;font-size:12px;font-weight:800;color:#8A6A18;background:#FBF0D2;border:1px solid #F0DFAE;padding:5px 11px;border-radius:9px}\n.tag.done{color:#167A42;background:#ECF8F0;border-color:#BFE6CD}\n.q{direction:ltr;text-align:left;color:#0A2A63;font-size:clamp(17px,4.6vw,19.5px);line-height:1.52;font-weight:650;letter-spacing:-.1px}\n.opts{margin-top:18px}\n.opt{display:flex;align-items:flex-start;gap:12px;width:100%;direction:ltr;text-align:left;background:#fff;border:1.6px solid #E6E4DC;border-radius:14px;padding:13px 14px;margin-top:10px;font-family:inherit;font-size:15.5px;line-height:1.45;color:#14213D;cursor:pointer;transition:.18s;font-weight:500}\n.opt .l{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#EDF0F7;color:#06307D;font-weight:800;font-size:13px;display:grid;place-items:center;transition:.18s}\n.opt.correct{border-color:#1F9D55;background:#ECF8F0}\n.opt.correct .l{background:#1F9D55;color:#fff}\n.opt.wrong{border-color:#D64545;background:#FDEEEE}\n.opt.wrong .l{background:#D64545;color:#fff}\n.opt[disabled]{cursor:default}\n.fb{margin-top:14px;font-size:15px;font-weight:800;border-radius:13px;padding:13px 15px;display:none;animation:cin .25s ease both}\n.fb.ok{display:block;background:#ECF8F0;color:#167A42;border:1px solid #BFE6CD}\n.fb.no{display:block;background:#FDEEEE;color:#B62E2E;border:1px solid #F3C9C9}\n.fb .ex{display:block;margin-top:7px;font-weight:500;font-size:14.5px;color:#3A4358;direction:ltr;text-align:left;line-height:1.6}\n.actions{display:flex;gap:10px;margin-top:18px}\n.btn{flex:1;border:0;border-radius:14px;padding:15px 12px;font-family:inherit;font-weight:800;font-size:16px;cursor:pointer;transition:.2s}\n.btn.gold{background:linear-gradient(180deg,#F5DE9B,#E7C15F);color:#06307D;box-shadow:0 9px 22px rgba(231,193,95,.3)}\n.btn.navy{background:#06307D;color:#fff}\n.btn.ghost{background:transparent;border:1.6px solid rgba(6,48,125,.24);color:#06307D}\n.btn[disabled]{opacity:.4;cursor:default;box-shadow:none}\n.btn:active{transform:scale(.985)}\n.result{text-align:center;padding:34px 22px 26px}\n.big{font-size:46px;font-weight:800;color:#06307D;letter-spacing:-1px;line-height:1.1}\n.pct{margin-top:8px;font-size:15px;color:#5A6478;font-weight:600}\n.msg{margin-top:14px;font-size:14.5px;color:#8A6A18;font-weight:700}\n.result .actions{margin-top:24px;flex-direction:column}\n.mini{display:block;width:100%;margin-top:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:rgba(255,255,255,.85);font-family:inherit;font-weight:700;font-size:13.5px;padding:12px;border-radius:13px;cursor:pointer}\n.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-top:14px}\n.grid button{aspect-ratio:1/1;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:rgba(255,255,255,.8);font-family:inherit;font-weight:700;font-size:13px;cursor:pointer;padding:0}\n.grid button.done{background:linear-gradient(180deg,#F5DE9B,#E7C15F);color:#06307D;border-color:transparent}\n.grid button.cur{outline:2px solid #fff;outline-offset:1px}\n.rule{margin-top:14px;background:linear-gradient(180deg,#fff 0%,#FBFAF6 100%);border-radius:18px;padding:16px 15px 14px;box-shadow:0 16px 34px rgba(2,14,40,.32)}\n.rule h2{margin:0;font-size:16px;color:#06307D;font-weight:800;line-height:1.4}\n.rule .en{margin:3px 0 0;font-size:12.5px;color:#8A6A18;font-weight:700;direction:ltr;text-align:right}\n.rule img{display:block;width:100%;height:auto;border:1px solid #E6E4DC;border-radius:10px;margin-top:11px;background:#fff}\n.rule .hint{margin:8px 0 0;font-size:11.5px;color:#6B7488}\n.rule .jump{margin-top:11px;background:#FBF0D2;border:1px solid #F0DFAE;color:#8A6A18;font-family:inherit;font-weight:800;font-size:13.5px;padding:11px;border-radius:11px;width:100%;cursor:pointer}\n.foot{margin-top:18px;text-align:center;font-size:11.5px;color:rgba(255,255,255,.4);line-height:1.6}\n" + '</style>');
document.body.innerHTML = "\n<div class=\"wrap\">\n  <div class=\"kicker\">\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u00b7 \u062a\u062f\u0631\u064a\u0628\u0627\u062a</div>\n  <h1>\u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a \u0662\u0660\u0661\u0669 \u2013 \u0662\u0660\u0662\u0666</h1>\n  <div class=\"sub\" id=\"sub\">\u0661\u0663\u0663 \u0633\u0624\u0627\u0644 \u0627\u062e\u062a\u064a\u0627\u0631 \u0645\u0646 \u0645\u062a\u0639\u062f\u062f \u0645\u0646 \u0645\u0644\u0632\u0645\u062a\u0643</div>\n  <div class=\"tabs\">\n    <button class=\"tab on\" data-v=\"quiz\">\u0627\u0644\u062a\u062f\u0631\u064a\u0628\u0627\u062a</button>\n    <button class=\"tab\" data-v=\"rules\">\u0627\u0644\u0642\u0648\u0627\u0639\u062f</button>\n  </div>\n  <div id=\"view\"></div>\n  <div class=\"foot\">\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0625\u062c\u0627\u0628\u0627\u062a \u0632\u064a \u0645\u0627 \u0647\u064a \u0641\u064a \u0627\u0644\u0645\u0644\u0632\u0645\u0629\u060c \u0645\u0646 \u063a\u064a\u0631 \u062a\u0639\u062f\u064a\u0644</div>\n</div>\n";

const DATA = [{"s": "It's a great movie. I have ______ that movie many times.", "o": ["saw", "seen", "see"], "a": 1}, {"s": "I am watching TV and my sister ______ a book.", "o": ["reading", "is reading", "reads"], "a": 1}, {"s": "He is Interested ______ History.", "o": ["about", "of", "in", "on"], "a": 2}, {"s": "She runs two miles every day, she is very healthy. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 1}, {"s": "Have you really ______ strange or interesting food?", "o": ["ever eaten", "never eaten", "ate"], "a": 0}, {"s": "Every morning my mother ______ at 6 o'clock.", "o": ["get up", "get ups", "gets up"], "a": 2}, {"s": "Lina and Gehan ______ outside In the yard now.", "o": ["are playing", "is playing", "plays"], "a": 0}, {"s": "I couldn't watch the match becausee I ______ my homework at that time.", "o": ["was do", "did", "was did", "was doing"], "a": 3}, {"s": "It was kind ______ you to help.", "o": ["of", "in", "about", "on"], "a": 0}, {"s": "My sister ______ ridden a bicycle. She is afraid that she will fall off.", "o": ["never", "has ever", "has never"], "a": 2}, {"s": "We wanted to have a party every one agreed to come. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 3}, {"s": "I can't talk to you right now because I.______", "o": ["am studying", "am study", "are studying"], "a": 0}, {"s": "Do you ______ milk in your coffee?", "o": ["like", "likes", "liks"], "a": 0}, {"s": "I burnt my shirt while I ______ It.", "o": ["am ironing", "was ironing", "ironed", "irons"], "a": 1}, {"s": "Should be able to visit This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "The water ______ at 100 degrees.", "o": ["boils", "boiled", "boil"], "a": 0}, {"s": "She ______ to school yesterday.", "o": ["went", "goes", "go"], "a": 0}, {"s": "He ______ late for 30 minutes.", "o": ["was", "is", "has been"], "a": 2}, {"s": "Every morning after breakfast, I go to college. This sentence is:", "o": ["comma splice", "fragment", "correct"], "a": 2}, {"s": "Nagham suffers ______ diabetes.", "o": ["about", "in", "from"], "a": 2}, {"s": "Social networking ______ have made the world really a small village.", "o": ["location", "places", "sites"], "a": 2}, {"s": "The child ______ becausee she wants to sleep now.", "o": ["cried", "cry", "is crying"], "a": 2}, {"s": "He is rich he Is sad. This sentence is:", "o": ["fragment", "comma splice", "fused"], "a": 2}, {"s": "It’s a great movie. I have ______ that movie many times.", "o": ["saw", "seen", "have seen"], "a": 1}, {"s": "She runs two miles every day, she is very healthy. This sentence is:", "o": ["fragment", "correct", "comma splice"], "a": 2}, {"s": "My aunt flew to Paris last year. She ______ on a plane before that.", "o": ["hadn’t been", "didn’t take", "not taken"], "a": 0}, {"s": "At this moment, I ______ English.", "o": ["am studying", "study", "have studied"], "a": 0}, {"s": "He ______ his house.", "o": ["has just left", "just leaves", "was just leaving"], "a": 0}, {"s": "While my dad was reading a newspaper, my brother.______", "o": ["came", "was coming", "had come"], "a": 0}, {"s": "We ______ a tree house last week.", "o": ["will build", "were building", "built"], "a": 2}, {"s": "Two years ago, Fiona ______ her leg.", "o": ["will break", "had broken", "broke"], "a": 2}, {"s": "I ______ the dishes.", "o": ["have been washed", "washes", "have already washed"], "a": 2}, {"s": "Get your coat and umbrella with you; it ______ raining now.", "o": ["had been", "will being", "is"], "a": 2}, {"s": "India is a fantastic country It has lovely people and great food. This structure is:", "o": ["comma splice", "fused one", "fragment"], "a": 1}, {"s": "She gave me a withering stare, I was really scared. This structure is:", "o": ["comma splice", "fused one", "fragment"], "a": 0}, {"s": "Open the door. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 2}, {"s": "This is the best film I ………. Seen.", "o": ["have ever", "was", "have never", "will"], "a": 0}, {"s": "I have waited you ………. 4 hours.", "o": ["for", "ago", "since", "by"], "a": 0}, {"s": "She is poor. She is happy. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 3}, {"s": "Ahmed usually ......…. to school every day.", "o": ["go", "goes", "went", "gone"], "a": 1}, {"s": "The sun ………. From the East.", "o": ["rises", "rise", "rose", "will rise"], "a": 0}, {"s": "He ………. The museum yesterday.", "o": ["visited", "visits", "visit", "will visit"], "a": 0}, {"s": "I ………. My work 3 hours ago.", "o": ["finish", "will finish", "finished"], "a": 2}, {"s": "He is ………. Now.", "o": ["play", "playing", "played", "will play"], "a": 1}, {"s": "Although I have a headache This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "Rania is afraid ………. Spiders.", "o": ["from", "in", "about", "of"], "a": 3}, {"s": "I met Nour while I..........", "o": ["walk", "will walk", "was walking"], "a": 2}, {"s": "I ………. Finished my work yet.", "o": ["have not", "was", "have", "were"], "a": 0}, {"s": "I was eating when my mother..........", "o": ["come", "comes", "came", "will come"], "a": 2}, {"s": "I ………. My work before I went to bed.", "o": ["had finished", "will finish", "finished"], "a": 0}, {"s": "Moushan and Ali __________ when their parents arrived.", "o": ["were play", "played", "were playing", "were played"], "a": 2}, {"s": "She likes tasty food but these days she __________ from fast food restaurants.", "o": ["eats", "eat", "is eating"], "a": 2}, {"s": "Do they __________ how to play chess?", "o": ["know", "knows", "knos"], "a": 0}, {"s": "Eat your meal. _________ This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 2}, {"s": "I have waited you __________ the whole night.", "o": ["for", "ago", "since", "by"], "a": 0}, {"s": "She is Interested __________ History.", "o": ["about", "of", "in", "on"], "a": 2}, {"s": "We wanted to have a party everyone agreed to come. _________ This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 3}, {"s": "Ahmed __________ his arm on a hot Iron.", "o": ["burned", "broke", "sprained"], "a": 0}, {"s": "They __________ In Paris for 20 years.", "o": ["have been", "be", "will be", "has been"], "a": 0}, {"s": "My sister __________ graduated from university yet.", "o": ["have not", "has", "has not", "is"], "a": 2}, {"s": "This is the best article I __________ read.", "o": ["have ever", "was", "have never", "will"], "a": 0}, {"s": "The water __________ at 100 degrees.", "o": ["boils", "boiled", "boil", "will boil"], "a": 0}, {"s": "Amir suffers __________ diabetes.", "o": ["about", "in", "from", "on"], "a": 2}, {"s": "The students __________ when the teacher entered the class.", "o": ["were talk", "talked", "were talking", "were talked"], "a": 2}, {"s": "Because I’m young __________ This sentence Is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "Clean your room. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 2}, {"s": "He ______ ill for 10 days.", "o": ["was", "is", "has been"], "a": 0}, {"s": "He asked what I.______", "o": ["like", "liked", "has liked"], "a": 1}, {"s": "The train had left before we ______ the station.", "o": ["reached", "had reached", "has reached"], "a": 0}, {"s": "All ______ out an hour ago.", "o": ["has gone", "went", "go", "goes"], "a": 1}, {"s": "The child ______ becausee he is hungry now.", "o": ["is crying", "cry", "cried"], "a": 0}, {"s": "Ice ______ at zero degree Celsius.", "o": ["melts", "melting", "melted"], "a": 0}, {"s": "All that is not gold.______", "o": ["glitters", "glittering", "glitter"], "a": 0}, {"s": "Every evening after dinner.______ This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "He is rich but these days he ______ his bike.", "o": ["uses", "use", "is using"], "a": 2}, {"s": "I broke that window while I ______ the room.", "o": ["was painting", "was paint", "painted", "has painted"], "a": 0}, {"s": "The students ______ when the teacher entered the class.", "o": ["were talk", "talked", "were talking", "were talked"], "a": 2}, {"s": "I am worried ______ the exam.", "o": ["in", "about", "on", "of"], "a": 1}, {"s": "She suffers ______ a heart disease.", "o": ["about", "in", "from", "on"], "a": 2}, {"s": "We went camping on Friday, we took our tents, sleeping bags, and some food. This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 1}, {"s": "Criminals are people who are guilty of the law by.__________", "o": ["breaking", "cheating", "committing"], "a": 0}, {"s": "Feeling OK? You don’t look very well.", "o": ["Do you", "You are", "Are you"], "a": 2}, {"s": "I can’t hear you — it’s noisy In here.", "o": ["too", "too much", "too many"], "a": 0}, {"s": "Jamal has just sent me the __________ plans for this weekend.", "o": ["mail", "e-mail", "website"], "a": 1}, {"s": "I promise I’ll call you as soon as I.__________", "o": ["will arrive", "arrive", "’ll arrive"], "a": 1}, {"s": "The thieves had already spent the money when the police ______ them.", "o": ["Catch", "Had caught", "Caught", "Catching"], "a": 2}, {"s": "My students ______ some money after they had seen a documentary on TVAbout Africa.", "o": ["Raised", "Had raised", "Raise", "Are raising"], "a": 0}, {"s": "The car stopped becausee we ______ out of petrol.", "o": ["Run", "Had run", "Ran", "Running"], "a": 1}, {"s": "Sam ______ In San Diego a week ago.", "o": ["Arrive", "Arriving", "Have arrived", "Arrived"], "a": 3}, {"s": "I ______ this much fun since I was a kid.", "o": ["Hadn’t had", "Haven’t had", "Haven’t", "Didn’t have"], "a": 1}, {"s": "I ______ him to stay on the path while he was hiking.", "o": ["Tell", "Were telling", "Told", "Telling"], "a": 2}, {"s": "I ______ In a café when you called.", "o": ["Sit", "Sit", "Were sitting", "Was sitting"], "a": 1}, {"s": "When I walked into the room, everyone ______.", "o": ["Was working", "Were working", "Working", "Works"], "a": 0}, {"s": "It’s a great movie. I have ………… that movie many times.", "o": ["saw", "seen", "see"], "a": 1}, {"s": "I am watching TV and my sister ………… a book.", "o": ["reading", "is reading", "reads"], "a": 1}, {"s": "He is interested ………… History.", "o": ["about", "of", "in", "on"], "a": 2}, {"s": "She runs two miles every day, she is very healthy. → This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 2}, {"s": "Have you ………… really strange or interesting food?", "o": ["ever eaten", "never eaten", "ate"], "a": 0}, {"s": "Every morning my mother ………… at 6 o’clock.", "o": ["get up", "get ups", "gets up"], "a": 2}, {"s": "Lina and Gehan ………… outside in the yard now.", "o": ["are playing", "is playing", "plays"], "a": 0}, {"s": "I couldn’t watch the match because I ………… my homework at that time.", "o": ["was do", "was did", "did", "was doing"], "a": 3}, {"s": "It was kind ………… you to help.", "o": ["of", "in", "about", "on"], "a": 0}, {"s": "My sister … ridden a bicycle. She is afraid that she will fall off.", "o": ["never", "has ever", "has never"], "a": 2}, {"s": "We wanted to have a party every one agreed to come. → This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 3}, {"s": "I can’t talk to you right now because I …………", "o": ["am studying", "am study", "are studying"], "a": 0}, {"s": "Do you ………… milk in your coffee?", "o": ["like", "likes", "liks"], "a": 0}, {"s": "I burnt my shirt while I ………… it.", "o": ["am ironing", "was ironing", "ironed", "irons"], "a": 1}, {"s": "Should be able to visit → This sentence is:", "o": ["fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "While my dad was watching t.v., the telephone ………", "o": ["ringing", "rang", "had rung"], "a": 1}, {"s": "Recently, many tourists ……… several places in Egypt.", "o": ["have visited", "had visited", "was visited"], "a": 0}, {"s": "Get your coat and umbrella with you; it ……… raining now.", "o": ["is", "start", "will be"], "a": 0}, {"s": "We ……… our grandmother for a long time.", "o": ["haven't seen", "didn't see", "saw"], "a": 0}, {"s": "Steven ……… seven Olympic gold medals in 1972.", "o": ["have won", "is winning", "won"], "a": 2}, {"s": "He ……… in London for two years.", "o": ["has lived", "lived", "lives", "have lived"], "a": 0}, {"s": "Shakespeare ……… a lot of plays.", "o": ["wrote", "writes", "have written", "is writing"], "a": 0}, {"s": "This is the best novel I have ……… read.", "o": ["ever", "never", "yet", "ago"], "a": 0}, {"s": "Work-life ……… makes the employees enjoy both work and social life.", "o": ["balance", "imbalance", "conflict", "fighting"], "a": 0}, {"s": "Healthy sleep ……… makes you feel fine and makes the body and brain function properly.", "o": ["hobbies", "habits", "works", "jobs"], "a": 1}, {"s": "I ……… my hand before I ate my food.", "o": ["wash", "had washed", "was washing", "washed"], "a": 1}, {"s": "Such as books and movies – This structure is:", "o": ["Fragment", "comma splice", "correct", "fused"], "a": 0}, {"s": "The water ……… at 100 degrees.", "o": ["boils", "boiled", "boil", "will boil"], "a": 0}, {"s": "I ……… him last June.", "o": ["met", "meets", "meet", "will meet"], "a": 0}, {"s": "He ……… late since 6 o'clock.", "o": ["was", "is", "has been", "had been"], "a": 2}, {"s": "Well! you ............ the test with high marks!", "o": ["have passed", "has been passing", "is passing"], "a": 0}, {"s": "He ............ a film on T.V. when the electricity went out.", "o": ["was watching", "watched", "am watching"], "a": 0}, {"s": "While we ............ past a shopping centre, the rain started.", "o": ["walked", "were walking", "walk"], "a": 1}, {"s": "Be quiet! My father ........", "o": ["is sleeping", "sleeps", "have slept"], "a": 0}, {"s": "The following group of words \"But the circumstances are different\" is ........", "o": ["a fragment", "a fused sentence", "a correct sentence"], "a": 0}, {"s": "The following group of words \"such as travelling and reading\" is ........", "o": ["a fragment", "a fused sentence", "a correct sentence"], "a": 0}, {"s": "The following group of words \"we get up early, we go to school early.\" is ........", "o": ["comma splice", "a fused sentence", "a correct sentence"], "a": 0}, {"s": "Every Monday, Mareez ........ her kids to the club.", "o": ["drives", "is driving", "drived"], "a": 0}, {"s": "Now, John ........ a book about his adventures on the moon.", "o": ["is writing", "have written", "wrote"], "a": 0}, {"s": "The following group of words \"Monica washes the chickens, Samantha feeds the spiders\" is", "o": ["a fragment", "a fused sentence", "a comma splice"], "a": 2}];
const RULES = [
  {ar:'كتابة البراجراف', en:'How to Write a Good Paragraph', imgs:['1-r01.jpg']},
  {ar:'علامات الترقيم', en:'Punctuation Marks', imgs:['2-r02.jpg','3-r03.jpg']},
  {ar:'مشاكل الجملة', en:'Sentence Problems', imgs:['4-r04.jpg']},
  {ar:'المضارع البسيط', en:'Present Simple', imgs:['5-r05.jpg','6-r06.jpg']},
  {ar:'المضارع المستمر', en:'Present Continuous', imgs:['7-r07.jpg']},
  {ar:'المضارع التام', en:'Present Perfect', imgs:['8-r08.jpg']},
  {ar:'المضارع التام المستمر', en:'Present Perfect Continuous', imgs:['9-r09.jpg']},
  {ar:'الماضي البسيط', en:'Past Simple', imgs:['10-r10.jpg']},
  {ar:'الماضي المستمر', en:'Past Continuous', imgs:['11-r11.jpg']},
  {ar:'الماضي التام', en:'Past Perfect', imgs:['12-r12.jpg']}
];
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => AR[+d]);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const L = ['a','b','c','d','e'];
const viewEl = document.getElementById('view');
const subEl = document.getElementById('sub');
const KEY = 'eq_solved_v1';
let solved = new Set();
try { const raw = localStorage.getItem(KEY); if (raw) JSON.parse(raw).forEach(k => solved.add(+k)); } catch (e) {}
function saveSolved(){ try { localStorage.setItem(KEY, JSON.stringify(Array.from(solved))); } catch (e) {} }
let view = 'quiz', i = 0, score = 0, missed = [], answered = false, showGrid = false;

function tabs(){
  document.querySelectorAll('.tabs button').forEach(b => {
    b.onclick = () => { view = b.dataset.v; showGrid = false; document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); render(); };
  });
}

function headBar(){
  const done = solved.size, left = DATA.length - done;
  return '<div class="status"><span>حليت ' + ar(done) + ' من ' + ar(DATA.length) + '</span>' +
    '<span class="chip-score">فاضل ' + ar(left) + '</span></div>' +
    '<div class="bar"><i style="width:' + (done / DATA.length * 100) + '%"></i></div>';
}

function render(){
  if (view === 'rules') return renderRules();
  if (showGrid) return renderGrid();
  if (i >= DATA.length) return result();
  renderQ();
}

function renderRules(){
  subEl.textContent = 'القواعد زي ما هي في الملزمة';
  viewEl.innerHTML = RULES.map((r, k) =>
    '<div class="rule"><h2>' + r.ar + '</h2><p class="en">' + esc(r.en) + '</p>' +
    r.imgs.map(n => '<a href="' + n + '" target="_blank" rel="noopener"><img loading="lazy" src="' + n + '" alt="' + esc(r.en) + '"></a>').join('') +
    '<p class="hint">دوس على الصورة تفتحها بحجم أكبر وتكبر براحتك</p>' +
    '<button class="jump" data-k="' + k + '">روح للتدريبات ›</button></div>').join('');
  viewEl.querySelectorAll('.jump').forEach(b => {
    b.onclick = () => { view = 'quiz'; showGrid = false; document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x.dataset.v === 'quiz')); render(); };
  });
}

function renderGrid(){
  subEl.textContent = ar(DATA.length) + ' سؤال اختيار من متعدد من ملزمتك';
  const cells = DATA.map((d, k) =>
    '<button data-k="' + k + '" class="' + (solved.has(k) ? 'done' : '') + (k === i ? ' cur' : '') + '">' + ar(k + 1) + '</button>').join('');
  const firstUnsolved = DATA.findIndex((d, k) => !solved.has(k));
  viewEl.innerHTML = headBar() +
    (firstUnsolved >= 0 ? '<button class="mini" id="jumpunsolved">كمّل من أول سؤال مش محلول (' + ar(firstUnsolved + 1) + ')</button>' : '') +
    '<button class="mini" id="back">رجّع للسؤال</button>' +
    '<div class="grid">' + cells + '</div>';
  viewEl.querySelectorAll('.grid button').forEach(b => {
    b.onclick = () => { i = +b.dataset.k; score = 0; missed = []; showGrid = false; render(); };
  });
  const bu = document.getElementById('jumpunsolved');
  if (bu) bu.onclick = () => { i = firstUnsolved; score = 0; missed = []; showGrid = false; render(); };
  document.getElementById('back').onclick = () => { showGrid = false; render(); };
}

function renderQ(){
  answered = false;
  const it = DATA[i];
  subEl.textContent = ar(DATA.length) + ' سؤال اختيار من متعدد من ملزمتك';
  const opts = it.o.map((t, k) =>
    '<button class="opt" data-k="' + k + '"><span class="l">' + L[k] + '</span><span>' + esc(t) + '</span></button>').join('');
  viewEl.innerHTML = headBar() +
    '<div class="card"><div class="tagrow"><span class="tag">سؤال ' + ar(i + 1) + '</span>' +
    (solved.has(i) ? '<span class="tag done">محلول قبل كده ✓</span>' : '') + '</div>' +
    '<div class="q">' + esc(it.s) + '</div>' +
    '<div class="opts">' + opts + '</div>' +
    '<div class="fb" id="fb"></div>' +
    '<div class="actions"><button class="btn navy" id="next" disabled>التالي ›</button></div></div>' +
    '<button class="mini" id="gridbtn">كل الأسئلة وشوف المحلول</button>';
  document.getElementById('gridbtn').onclick = () => { showGrid = true; render(); };
  const fb = document.getElementById('fb');
  const nb = document.getElementById('next');
  nb.onclick = () => { i++; render(); };
  viewEl.querySelectorAll('.opt').forEach(b => {
    b.onclick = () => {
      if (answered) return;
      answered = true;
      const pick = Number(b.dataset.k);
      const ok = pick === it.a;
      viewEl.querySelectorAll('.opt').forEach(x => {
        const k = Number(x.dataset.k);
        x.disabled = true;
        if (k === it.a) x.classList.add('correct');
        else if (k === pick) x.classList.add('wrong');
      });
      if (ok) score++; else missed.push(it);
      solved.add(i); saveSolved();
      const stEl = viewEl.querySelector('.status');
      if (stEl) stEl.innerHTML = '<span>حليت ' + ar(solved.size) + ' من ' + ar(DATA.length) + '</span>' +
        '<span class="chip-score">فاضل ' + ar(DATA.length - solved.size) + '</span>';
      const barEl = viewEl.querySelector('.bar i');
      if (barEl) barEl.style.width = (solved.size / DATA.length * 100) + '%';
      const tally = '(' + ar(score) + ' من ' + ar(i + 1) + ')';
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? 'صح ✅ ' : 'غلط ❌ ') + tally +
        (ok ? '' : '<span class="ex">الصح: ' + L[it.a] + ') ' + esc(it.o[it.a]) + '</span>');
      const row = viewEl.querySelector('.tagrow');
      if (row && !row.querySelector('.done')) row.insertAdjacentHTML('beforeend', '<span class="tag done">محلول ✓</span>');
      nb.disabled = false;
    };
  });
}

function result(){
  const total = i || DATA.length;
  const pct = total ? Math.round(score / total * 100) : 0;
  const msg = pct >= 90 ? 'جاهز للامتحان يا عمدة' : pct >= 70 ? 'كويس، راجع الغلط بس' : 'محتاج لفة تانية على التدريبات';
  const firstUnsolved = DATA.findIndex((d, k) => !solved.has(k));
  viewEl.innerHTML = '<div class="card result"><div class="big">' + ar(score) + ' / ' + ar(total) + '</div>' +
    '<div class="pct">' + ar(pct) + '٪ صح</div>' +
    '<div class="msg">' + msg + '</div>' +
    '<div class="msg">حليت ' + ar(solved.size) + ' من ' + ar(DATA.length) + '</div>' +
    '<div class="actions">' +
    (firstUnsolved >= 0 ? '<button class="btn gold" id="cont">كمّل من أول سؤال مش محلول</button>' : '') +
    '<button class="btn ghost" id="again">رجّع من الأول</button>' +
    (missed.length ? '<button class="btn ghost" id="redo">راجع الغلط بس (' + ar(missed.length) + ')</button>' : '') +
    '</div></div>';
  const c = document.getElementById('cont');
  if (c) c.onclick = () => { i = firstUnsolved; score = 0; missed = []; render(); };
  document.getElementById('again').onclick = () => { i = 0; score = 0; missed = []; render(); };
  const rd = document.getElementById('redo');
  if (rd) rd.onclick = () => { const m = missed.slice(); missed = []; score = 0; i = 0; renderFrom(m); };
}

function renderFrom(list){
  const map = new Map(DATA.map((d, k) => [d, k]));
  let idxs = list.map(d => map.get(d)).filter(n => n !== undefined);
  if (!idxs.length) return render();
  let pos = 0;
  const step = () => {
    if (pos >= idxs.length) return render();
    i = idxs[pos]; pos++;
    answered = false;
    const it = DATA[i];
    subEl.textContent = 'مراجعة الغلط';
    const opts = it.o.map((t, k) =>
      '<button class="opt" data-k="' + k + '"><span class="l">' + L[k] + '</span><span>' + esc(t) + '</span></button>').join('');
    viewEl.innerHTML = headBar() + '<div class="card"><div class="tagrow"><span class="tag">مراجعة ' + ar(pos) + ' من ' + ar(idxs.length) + '</span></div>' +
      '<div class="q">' + esc(it.s) + '</div><div class="opts">' + opts + '</div><div class="fb" id="fb"></div>' +
      '<div class="actions"><button class="btn navy" id="next" disabled>التالي ›</button></div></div>';
    const fb = document.getElementById('fb');
    const nb = document.getElementById('next');
    nb.onclick = step;
    viewEl.querySelectorAll('.opt').forEach(b => {
      b.onclick = () => {
        if (answered) return; answered = true;
        const pick = Number(b.dataset.k);
        viewEl.querySelectorAll('.opt').forEach(x => {
          const k = Number(x.dataset.k); x.disabled = true;
          if (k === it.a) x.classList.add('correct'); else if (k === pick) x.classList.add('wrong');
        });
        const ok = pick === it.a;
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.innerHTML = (ok ? 'صح ✅ ' : 'غلط ❌ ') + '<span class="ex">الصح: ' + L[it.a] + ') ' + esc(it.o[it.a]) + '</span>';
        nb.disabled = false;
      };
    });
  };
  step();
}

tabs();
render();
