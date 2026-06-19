// Orthobiosis content library — real, structured starter guides.
// Educational preventive-health content; demo references, not live citations.
export const ARTICLES = [

{
  slug:'the-orthobiosis-plate', cat:'Nutrition', title:'The Orthobiosis Plate: Building a Balanced Daily Plate',
  read:'9 min', words:'1,500', evidence:'Guideline-backed', reviewed:'Jun 2026',
  dek:'A simple, mechanism-first way to assemble meals from ordinary Indian foods — no calorie counting, no expensive products.',
  tldr:{
    what:'A visual rule for composing meals that supports steady energy, satiety and metabolic health.',
    today:'Make your next plate roughly ½ vegetables, ¼ whole grains or millets, ¼ protein (dal, legumes, egg, fish, paneer, curd or meat). Add a thumb of healthy fat.',
    avoid:'Plates dominated by refined carbohydrate (white rice/maida) with little vegetable or protein, and sugary drinks alongside.',
    consult:'You have diabetes, kidney disease, are pregnant, or have been given a specific therapeutic diet by a clinician or dietitian.'
  },
  body:[
    {h:'Why plate composition matters more than any single food', p:[
      'Most diet advice fixates on individual foods — one fruit to add, one ingredient to fear. In practice, the <strong>structure of the plate</strong> does more day to day than any single item. The proportions of vegetables, whole carbohydrate, protein and fat shape how quickly glucose rises after a meal, how full you feel, and how easy the pattern is to sustain.',
      'The Orthobiosis Plate is deliberately a picture, not a formula. You do not need to weigh food or count calories. You need a repeatable default that tilts most meals toward fibre, protein and plants, and away from large servings of refined starch eaten alone.'
    ]},
    {h:'The half-quarter-quarter default', p:[
      'Aim for about half the plate as vegetables (cooked sabzi, salad, or both), a quarter as a whole grain or millet (brown rice, whole-wheat roti, jowar, bajra, ragi), and a quarter as a protein source. Add a small amount of healthy fat for flavour and absorption of fat-soluble vitamins.',
      'Fibre from vegetables and whole grains slows gastric emptying and blunts the post-meal glucose rise; protein supports satiety and helps preserve muscle. The combination tends to keep you fuller for longer than the same calories as refined carbohydrate, which is why the proportions — not just the totals — matter.'
    ]},
    {h:'Adapting it to real Indian meals', p:[
      'A thali adapts naturally: more sabzi and dal, a generous salad, one or two rotis or a controlled portion of rice, a bowl of curd. For a rice-heavy meal, serve the vegetables and dal first and let rice be the accompaniment rather than the centre. For breakfast, pair the carbohydrate (poha, upma, dosa, paratha) with protein such as egg, curd, sprouts or chana so it is not starch alone.',
      'None of this requires special purchases. The lever is proportion and order, using foods already in most kitchens.'
    ]}
  ],
  myths:[
    {m:'Rice and roti must be eliminated for health.', f:'Whole or even modest refined carbohydrate is fine within a balanced plate. Portion and what surrounds it matter more than banning a staple.'},
    {m:'A balanced plate needs expensive “superfoods”.', f:'Ordinary dals, seasonal vegetables, millets, curd and eggs cover the essentials at low cost.'}
  ],
  red:'Unintentional weight loss, persistent loss of appetite, difficulty swallowing, or a new need to restrict food for a diagnosed condition — discuss with a clinician or registered dietitian rather than self-managing.',
  refs:['ICMR-NIN. Dietary Guidelines for Indians (2024).','WHO. Healthy diet fact sheet.','Harvard T.H. Chan School of Public Health. Healthy Eating Plate (educational analogue).'],
  related:['ultra-processed-foods','protein-without-supplements','fibre-and-scfa']
},

{
  slug:'ultra-processed-foods', cat:'Nutrition', title:'Ultra-Processed Foods: How to Identify and Reduce Them',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'May 2026',
  dek:'A practical, non-judgemental way to spot ultra-processed foods on the shelf and dial them down without obsessing.',
  tldr:{
    what:'A working definition of ultra-processed foods (UPFs) and a label test you can do in seconds.',
    today:'Pick one UPF you eat daily and swap it for a minimally processed alternative — e.g. namkeen for roasted chana, cola for water or chaas.',
    avoid:'All-or-nothing “clean eating”. The goal is to reduce frequency, not to feel guilt over any single item.',
    consult:'You have a restrictive relationship with food or a history of an eating disorder — a focus on “good vs bad” foods can be harmful; seek supportive professional guidance.'
  },
  body:[
    {h:'What “ultra-processed” actually means', p:[
      'Processing is a spectrum. Washing dal is processing; so is making bread. <strong>Ultra-processed foods</strong> are industrial formulations made largely from substances extracted from foods (oils, starches, sugars, protein isolates) plus additives such as flavours, emulsifiers, colours and sweeteners — items you would not find in a home kitchen. Typical examples: packaged chips and namkeen, sugary drinks, instant noodles, most biscuits, many breakfast cereals, and reconstituted meat products.',
      'The concern is not a single toxic ingredient. It is that these products are engineered to be highly palatable, easy to overeat, energy-dense and low in fibre — a combination linked in large studies to higher intake and worse cardiometabolic outcomes.'
    ]},
    {h:'The 10-second label test', p:[
      'Turn the pack over. A long ingredient list with names you do not recognise, added sugars under several aliases (syrup, maltodextrin, dextrose), refined oils, and additives signals an ultra-processed product. Front-of-pack health claims (“high protein”, “with added vitamins”) do not change this — many UPFs carry them.',
      'You are not aiming for a perfect score. You are building a quick instinct so the default choice drifts toward whole and minimally processed foods.'
    ]},
    {h:'Reducing without misery', p:[
      'Replace, do not just remove. Keep an easy whole-food snack visible (fruit, roasted chana, nuts, curd) so the convenient option is also the better one. Cook one extra portion at dinner to pre-empt the packaged lunch. Treat genuinely occasional UPFs as exactly that — occasional — without moralising.'
    ]}
  ],
  myths:[
    {m:'If it has added vitamins, an ultra-processed food is healthy.', f:'Fortification does not offset the energy density, low fibre and additive profile that define UPFs.'},
    {m:'You must cut all processed food.', f:'Minimally processed foods (curd, frozen vegetables, dal, whole-grain flour) are useful and affordable. The target is the ultra-processed end.'}
  ],
  red:'Rapid unexplained weight change, or food rules that are causing anxiety, social withdrawal or bingeing — these warrant professional support.',
  refs:['Monteiro CA et al. NOVA food classification (peer-reviewed).','BMJ. Ultra-processed foods and health outcomes — reviews.','FSSAI. Labelling and front-of-pack guidance.'],
  related:['reading-food-labels','the-orthobiosis-plate','salt-sugar-oil']
},

{
  slug:'salt-sugar-oil', cat:'Nutrition', title:'Salt, Sugar and Oil: Practical Household Limits',
  read:'6 min', words:'1,000', evidence:'Guideline-backed', reviewed:'May 2026',
  dek:'Sensible daily ceilings for the three ingredients most worth watching — and how to audit them at the household level.',
  tldr:{
    what:'Rough daily limits for salt, free sugar and cooking oil, framed for a whole household rather than one plate.',
    today:'Measure this month’s salt and oil against the number of people and days. Move the salt shaker off the table.',
    avoid:'Switching to “healthy” fryer oils as a licence to use more. Total quantity matters more than the brand.',
    consult:'You have high blood pressure, heart, kidney or liver disease, or are on a clinician-directed restriction — your targets may be tighter and individualised.'
  },
  body:[
    {h:'The numbers, in plain terms', p:[
      'General guidance for adults: keep <strong>salt under about 5 g a day</strong> (roughly one level teaspoon, including hidden salt in packaged foods), <strong>free sugar under about 25 g</strong> (about 6 teaspoons), and cooking oil to a moderate amount — often cited as around 3–4 teaspoons of added fat per person per day, depending on energy needs. These are population guides, not precise prescriptions.',
      'Most excess salt and sugar in modern diets is hidden in packaged foods and restaurant meals, not added at the table — which is why label-awareness matters alongside home cooking.'
    ]},
    {h:'Audit the household, not the plate', p:[
      'Individual portions are hard to track; the household tin is not. Note how long a 1 kg pack of salt or a litre of oil lasts and divide by people and days. If a family of four finishes a litre of oil in under a week, that is a clear, fixable signal. This shifts the conversation from willpower to a shared, visible target.'
    ]},
    {h:'Lower-effort swaps', p:[
      'Build flavour with spices, herbs, lime, garlic and ginger so less salt is needed. Cut sugary drinks first — they are the easiest large win. Use a spoon, not a free pour, for oil, and favour steaming, roasting and pressure-cooking over deep-frying for everyday meals.'
    ]}
  ],
  myths:[
    {m:'Rock salt or sea salt is much healthier, so quantity doesn’t matter.', f:'They are still sodium chloride. Total sodium is what raises blood pressure risk.'},
    {m:'Fruit juice is a healthy way to get sugar.', f:'Juice delivers free sugars quickly with little fibre. Whole fruit is the better default.'}
  ],
  red:'Swelling, breathlessness, persistent headaches or known high blood pressure — get blood pressure checked and follow individualised medical advice on sodium.',
  refs:['WHO. Sodium and sugars intake guidelines.','ICMR-NIN. Dietary Guidelines for Indians (2024).','FSSAI. Eat Right India resources.'],
  related:['blood-pressure-basics','ultra-processed-foods','reading-food-labels']
},

{
  slug:'protein-without-supplements', cat:'Nutrition', title:'Protein Needs Without Expensive Supplements',
  read:'8 min', words:'1,300', evidence:'Strong', reviewed:'Apr 2026',
  dek:'How much protein most adults actually need, and how to get it from everyday vegetarian and non-vegetarian foods.',
  tldr:{
    what:'A realistic protein target and a list of affordable, everyday sources — no powders required.',
    today:'Add one clear protein source to each main meal: dal or legumes, egg, curd, paneer, sprouts, fish or chicken.',
    avoid:'Assuming you need protein powders. Most people meet needs from food; supplements are a convenience, not a requirement.',
    consult:'You have chronic kidney disease, are pregnant, or have a clinician-set protein restriction — your target must be individualised.'
  },
  body:[
    {h:'How much is enough', p:[
      'For most healthy adults, a common reference is around <strong>0.8–1.0 g of protein per kg of body weight per day</strong>, with somewhat higher intakes (up to ~1.2–1.6 g/kg) discussed for older adults, those doing regular strength training, or during recovery — within what a clinician advises. For a 60 kg adult that is roughly 48–60 g a day at the lower end.',
      'The practical problem in many Indian diets is not a dramatic deficit but uneven distribution: lots of carbohydrate, with protein as an afterthought. Spreading protein across meals helps satiety and muscle maintenance.'
    ]},
    {h:'Everyday sources that add up', p:[
      'Vegetarian: dals and legumes (chana, rajma, moong, masoor), curd and paneer, milk, soya, sprouts, peanuts and a combination of cereals with pulses (dal-chawal, roti-chana) which together provide a fuller amino-acid profile. Non-vegetarian: eggs, fish, chicken. A bowl of dal, a katori of curd, an egg and a handful of peanuts already move you a long way toward a day’s target — at modest cost.',
      'Combining a cereal with a pulse in the same day (the traditional dal-rice or roti-dal pattern) is a simple, evidence-aligned way to improve protein quality without any supplement.'
    ]},
    {h:'When powders make sense — and when they don’t', p:[
      'Protein powders are a convenient concentrated source, useful if appetite or logistics make food-based protein hard. They are not inherently superior, are often expensive, and some products are ultra-processed or poorly regulated. Treat them as an optional tool, not a health requirement, and prioritise food first.'
    ]}
  ],
  myths:[
    {m:'Vegetarians can’t get enough protein.', f:'Varied pulses, dairy, soya and cereal-pulse combinations comfortably meet needs for most people.'},
    {m:'More protein is always better.', f:'Beyond your needs there is little added benefit, and very high intakes are unsuitable for some medical conditions.'}
  ],
  red:'Known kidney disease, unexplained muscle wasting, or pregnancy — protein targets should be set with a clinician or dietitian.',
  refs:['ICMR-NIN. Nutrient requirements for Indians (RDA).','WHO/FAO. Protein and amino acid requirements.','Position stands on protein and ageing/exercise (peer-reviewed).'],
  related:['the-orthobiosis-plate','strength-after-30','fibre-and-scfa']
},

{
  slug:'fibre-and-scfa', cat:'Microbiome', title:'Fibre, Short-Chain Fatty Acids and Gut Health',
  read:'8 min', words:'1,250', evidence:'Mixed (fibre strong; mechanisms emerging)', reviewed:'May 2026',
  dek:'Why dietary fibre does more than “help digestion” — and how to increase it without bloating.',
  tldr:{
    what:'How fibre feeds gut microbes to produce short-chain fatty acids, and what that means for health.',
    today:'Add one extra plant source of fibre — a fruit with skin, a serving of dal, a vegetable, or a handful of nuts or seeds.',
    avoid:'Jumping fibre up suddenly without extra water, which can cause gas and discomfort.',
    consult:'You have IBS, inflammatory bowel disease, a stricture, or are post-abdominal-surgery — fibre needs tailoring with your clinician.'
  },
  body:[
    {h:'Fibre is food for your microbes', p:[
      'Dietary fibre is the part of plant food we cannot digest ourselves. In the colon, gut microbes <strong>ferment</strong> certain fibres and produce <strong>short-chain fatty acids (SCFAs)</strong> — butyrate, propionate and acetate. Butyrate is a preferred fuel for the cells lining the colon, and SCFAs are studied for roles in satiety signalling, glucose handling and immune balance.',
      'This is one plausible mechanism behind a robust, guideline-level message: diets higher in fibre and whole plant foods are associated with lower risk of several chronic diseases and better bowel health.'
    ]},
    {h:'Variety beats any single fibre', p:[
      'Different microbes prefer different fibres, so diversity matters more than one “best” source. Whole grains and millets, legumes and dals, vegetables, fruit (with skin where edible), nuts and seeds each contribute. A practical long-term aim some researchers suggest is breadth — eating many different plants across a week — rather than a single fibre supplement.'
    ]},
    {h:'Increase it comfortably', p:[
      'Raise fibre gradually over a couple of weeks and drink enough water; a sudden large increase commonly causes bloating and gas. Cooking, soaking and combining foods (for example pulses with grains) improves tolerance. If specific foods reliably trigger symptoms, note them and discuss patterns with a clinician rather than cutting fibre wholesale.'
    ]}
  ],
  myths:[
    {m:'A fibre supplement is as good as a varied diet.', f:'Isolated fibres can help regularity but do not replace the diversity of whole foods that feeds a range of microbes.'},
    {m:'Bloating means fibre is bad for you.', f:'Often it reflects too much, too fast, or too little water. A gradual increase usually settles it.'}
  ],
  red:'Blood in stool, unexplained weight loss, persistent change in bowel habit, or severe abdominal pain — seek assessment before adjusting diet alone.',
  refs:['Cochrane reviews on dietary fibre and GI outcomes.','Reviews on SCFAs and host metabolism (peer-reviewed).','ICMR-NIN. Dietary Guidelines for Indians (2024).'],
  related:['short-chain-fatty-acids','the-orthobiosis-plate','fermented-foods-india']
},

{
  slug:'reading-food-labels', cat:'Nutrition', title:'Food Labels: How to Read Them in 60 Seconds',
  read:'6 min', words:'1,000', evidence:'Guideline-backed', reviewed:'Apr 2026',
  dek:'A fast, repeatable routine for reading a packaged-food label so marketing on the front can’t mislead you.',
  tldr:{
    what:'A four-step label routine: serving size, sugar, sodium, and the ingredient list.',
    today:'Read the back of one product you buy regularly using the routine below before your next purchase.',
    avoid:'Trusting front-of-pack claims (“natural”, “high protein”, “sugar-free”) without checking the actual numbers.',
    consult:'You have a condition needing strict sodium, sugar or potassium control — pair label-reading with individualised advice.'
  },
  body:[
    {h:'Start with serving size', p:[
      'Every number on the panel refers to a stated <strong>serving size</strong>, which is often smaller than what people actually eat. A “per serve” sugar figure can look modest until you notice the pack contains three servings. Always anchor the numbers to how much you will really consume.'
    ]},
    {h:'Scan sugar and sodium, then the ingredients', p:[
      'Check <strong>total sugars</strong> and look for added-sugar aliases in the ingredient list (syrup, maltodextrin, dextrose, concentrate). Check <strong>sodium</strong> — a useful rough guide is that foods high in sodium provide a large share of the 2 g/day reference in a single serving. Then read the <strong>ingredient list</strong>, which is ordered by weight: if sugar, refined oil or salt appears near the top, the product is built around them.',
      'Ingredients tell the real story that front-of-pack claims often obscure. A short list of recognisable items is generally a better sign than a long list of additives.'
    ]},
    {h:'Ignore the hype words', p:[
      'Terms like “natural”, “farm fresh” or “immunity” are largely marketing and not reliable indicators of nutrition. “Sugar-free” may still be energy-dense or contain sweeteners; “high protein” products can still be ultra-processed. Let the panel and ingredient list decide.'
    ]}
  ],
  myths:[
    {m:'“No added sugar” means low sugar.', f:'It can still be high in natural sugars or refined carbohydrate. Check total sugars and the ingredient list.'},
    {m:'Fortified means healthy.', f:'Added vitamins do not offset a poor overall formulation.'}
  ],
  red:'If you must track nutrients precisely for a medical condition, use label-reading alongside guidance from your clinician or dietitian rather than alone.',
  refs:['FSSAI. Labelling and Display Regulations.','WHO. Sodium and sugar guidance.','Eat Right India. Consumer label resources.'],
  related:['ultra-processed-foods','salt-sugar-oil','the-orthobiosis-plate']
}
,

{
  slug:'minimum-effective-dose-movement', cat:'Movement', title:'The Minimum Effective Dose of Movement',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'Jun 2026',
  dek:'The least activity that still meaningfully lowers risk — and why “some” is dramatically better than “none”.',
  tldr:{
    what:'A realistic activity floor and the idea that the biggest health gain comes from moving from zero to a little.',
    today:'Take a brisk 10-minute walk. If you already do that, add a second one after another meal.',
    avoid:'All-or-nothing thinking — skipping movement entirely because you can’t do a full workout.',
    consult:'Chest pain on exertion, severe breathlessness, recent heart event, or you are very deconditioned with medical conditions — get clearance before vigorous activity.'
  },
  body:[
    {h:'The steepest gains are at the start', p:[
      'Public-health guidance suggests about <strong>150–300 minutes of moderate activity a week</strong> plus muscle-strengthening on two days. But the single most important step is leaving the “inactive” category at all. The risk-reduction curve is steepest at the beginning: going from no activity to even modest regular movement delivers a large share of the benefit.',
      'This reframes the goal. You are not chasing an athlete’s schedule; you are escaping inactivity, then building gradually.'
    ]},
    {h:'What “moderate” feels like', p:[
      'Moderate activity raises your breathing and heart rate but still lets you talk in short sentences — brisk walking, cycling, swimming, active housework or climbing stairs. It does not require a gym. Accumulating it in short bouts across the day counts; you do not need one continuous block.'
    ]},
    {h:'Make it unavoidable', p:[
      'Attach movement to things you already do: a walk after a meal, stairs instead of the lift, getting off one stop early, a standing or walking phone call. Consistency from convenient habits beats an ambitious plan you abandon in a week.'
    ]}
  ],
  myths:[
    {m:'If you can’t exercise for 30–45 minutes, there’s no point.', f:'Short bouts add up and the move from none to some gives the largest relative benefit.'},
    {m:'Only structured gym workouts count.', f:'Brisk walking, chores and stairs all contribute to weekly activity.'}
  ],
  red:'Chest pain, unusual breathlessness, dizziness or fainting with exertion — stop and seek medical assessment before continuing.',
  refs:['WHO. Physical activity guidelines (2020).','Reviews on dose-response of activity and mortality (peer-reviewed).'],
  related:['walking-preventive-medicine','sedentary-risk','strength-after-30']
},

{
  slug:'walking-preventive-medicine', cat:'Movement', title:'Walking as Preventive Medicine',
  read:'7 min', words:'1,100', evidence:'Strong', reviewed:'May 2026',
  dek:'The most accessible, lowest-cost preventive intervention there is — and how to use it well.',
  tldr:{
    what:'Why regular walking is a serious health tool, and how to build a sustainable habit.',
    today:'Walk for 10–15 minutes after your largest meal of the day.',
    avoid:'Fixating on a single step target. Direction of travel matters more than hitting exactly 10,000.',
    consult:'Severe joint pain, balance problems with falls, or cardiac symptoms — adapt with professional guidance.'
  },
  body:[
    {h:'Why walking works', p:[
      'Walking improves insulin sensitivity, helps blood pressure and lipids, supports mood and sleep, and preserves mobility with age — all with minimal cost, equipment or injury risk. A <strong>post-meal walk</strong> is particularly useful: gentle movement after eating helps blunt the rise in blood glucose.',
      'Because it is low-intensity and joint-friendly, walking is also the easiest activity to restart after illness or years of inactivity.'
    ]},
    {h:'Steps in perspective', p:[
      'The famous 10,000-step figure began as a marketing slogan, not a clinical threshold. Studies suggest meaningful benefits accrue well below that, with risk continuing to fall as steps rise up to a point that varies by age. The practical message: more than your current baseline is good; you do not need a magic number.'
    ]},
    {h:'Building the habit', p:[
      'Anchor walks to existing routines (after meals, a morning loop, a walking meeting). Make it social where possible — a family or neighbour walk is more durable. Track trend, not perfection: a few extra minutes most days compounds.'
    ]}
  ],
  myths:[
    {m:'Walking is too gentle to count as real exercise.', f:'Regular brisk walking measurably lowers cardiometabolic risk and is recommended by guidelines.'},
    {m:'You must hit 10,000 steps or it’s pointless.', f:'Benefits appear well below 10,000; any increase over your baseline helps.'}
  ],
  red:'New chest discomfort, calf pain and swelling, or repeated falls — seek assessment before increasing activity.',
  refs:['Studies on step counts and mortality (peer-reviewed).','WHO. Physical activity guidelines (2020).'],
  related:['minimum-effective-dose-movement','sedentary-risk','diabetes-prevention-india']
},

{
  slug:'sedentary-risk', cat:'Movement', title:'Sedentary Behaviour: The Hidden Risk',
  read:'6 min', words:'1,000', evidence:'Strong', reviewed:'May 2026',
  dek:'Why long, unbroken sitting harms health even in people who exercise — and the simple fix.',
  tldr:{
    what:'Sitting for long uninterrupted periods is an independent risk factor, separate from whether you work out.',
    today:'Set a reminder to stand and move for 2–3 minutes every 30–45 minutes you sit.',
    avoid:'Assuming a morning workout cancels out eight hours of unbroken sitting.',
    consult:'Persistent leg swelling, pain or breathlessness — could indicate circulation issues needing review.'
  },
  body:[
    {h:'Exercise and sitting are two different things', p:[
      'You can meet activity guidelines and still sit for most of your waking hours. Research describes prolonged <strong>sedentary time</strong> as an <strong>independent</strong> contributor to cardiometabolic risk: the harms of long unbroken sitting are not fully cancelled by a single bout of exercise. Both levers — move more, and sit less in long stretches — matter.'
    ]},
    {h:'Why breaks help', p:[
      'When large leg muscles are inactive for hours, glucose and fat handling become less efficient. Brief, frequent interruptions — standing, a short walk, a few squats — re-activate those muscles and improve post-meal glucose, even if total activity is unchanged. It is the breaking-up that does the work.'
    ]},
    {h:'Designing movement back in', p:[
      'Stand for phone calls, walk during one meeting, keep water across the room, take stairs, and use a simple timer. For desk workers, alternating sitting and standing and walking at lunch are realistic, repeatable defaults.'
    ]}
  ],
  myths:[
    {m:'If I exercise daily, sitting doesn’t matter.', f:'Long unbroken sitting carries risk independent of structured exercise; break it up regularly.'},
    {m:'Fidgeting and standing don’t count.', f:'Non-exercise movement (NEAT) meaningfully adds up across a day.'}
  ],
  red:'One-sided calf swelling and pain, or breathlessness after long immobility (e.g. long travel) — seek urgent assessment to exclude a clot.',
  refs:['WHO. Guidelines on physical activity and sedentary behaviour (2020).','Studies on sitting time and metabolic markers (peer-reviewed).'],
  related:['minimum-effective-dose-movement','walking-preventive-medicine','blood-pressure-basics']
},

{
  slug:'strength-after-30', cat:'Movement', title:'Strength Training After 30',
  read:'9 min', words:'1,400', evidence:'Strong', reviewed:'Apr 2026',
  dek:'Muscle is longevity tissue. Why resistance training matters with age and how to start safely with minimal equipment.',
  tldr:{
    what:'Why preserving muscle and strength protects long-term independence, and a beginner-friendly approach.',
    today:'Do two sets of sit-to-stands from a chair and a set of wall push-ups. That’s a real start.',
    avoid:'Ego-lifting heavy loads with poor form, or skipping strength work entirely because cardio feels easier.',
    consult:'Uncontrolled hypertension, recent surgery, hernia, or significant joint disease — get tailored guidance first.'
  },
  body:[
    {h:'Muscle does more than move you', p:[
      'From around the thirties, adults gradually lose muscle mass and strength unless they actively maintain them — a process that accelerates later in life and underlies frailty, falls and loss of independence. Muscle is also metabolically active: it helps with glucose handling and overall function. Preserving it is one of the highest-value investments in a long, capable life — hence “muscle as longevity tissue”.'
    ]},
    {h:'You need less than you think', p:[
      'Guidelines suggest muscle-strengthening on <strong>two or more days a week</strong>, covering major muscle groups. This can begin entirely with bodyweight: sit-to-stands, wall or knee push-ups, step-ups, calf raises, glute bridges and planks. Progress by adding repetitions, slowing the movement, or later using resistance bands or weights. Two short sessions a week beat an elaborate plan you won’t keep.'
    ]},
    {h:'Starting safely', p:[
      'Learn basic form, start light, and prioritise consistency over intensity. Mild muscle soreness for a day or two is normal; sharp joint pain is not. Leave a day between sessions for the same muscle group, and build gradually. Older adults benefit especially from including balance work to reduce fall risk.'
    ]}
  ],
  myths:[
    {m:'Lifting weights makes everyone bulky.', f:'Most people gain strength and function, not large size; that requires very specific, intensive training and nutrition.'},
    {m:'Strength training is unsafe after a certain age.', f:'Supervised, progressive resistance training is beneficial and recommended well into older age.'}
  ],
  red:'Chest pain, severe breathlessness, sudden joint giving-way, or a bulge with pain (possible hernia) — stop and seek assessment.',
  refs:['WHO. Physical activity guidelines (2020).','Position stands on resistance training and ageing (peer-reviewed).'],
  related:['protein-without-supplements','minimum-effective-dose-movement','healthy-ageing-functional']
},

{
  slug:'sleep-preventive-medicine', cat:'Sleep', title:'Sleep as Preventive Medicine',
  read:'10 min', words:'1,500', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Sleep is not downtime — it is active maintenance for metabolism, mood and immunity. What good sleep does and how to protect it.',
  tldr:{
    what:'Why adequate, regular sleep is a core preventive-health pillar, and the hygiene that genuinely helps.',
    today:'Pick a fixed wake time and get 10–15 minutes of daylight soon after waking.',
    avoid:'Chasing sleep with late caffeine, long irregular naps, or scrolling in bed.',
    consult:'Loud snoring with pauses or gasping, severe daytime sleepiness, or insomnia lasting weeks — these need clinical assessment.'
  },
  body:[
    {h:'What sleep is doing while you rest', p:[
      'During sleep the body regulates glucose metabolism and appetite hormones, consolidates memory, clears metabolic by-products from the brain, and supports immune function. Chronic short or disrupted sleep is associated with higher risk of weight gain, type 2 diabetes, hypertension, low mood and impaired concentration. Most adults need around <strong>7–9 hours</strong>, though needs vary.',
      'Regularity matters alongside duration: a consistent sleep–wake schedule helps anchor the circadian clock that governs these processes.'
    ]},
    {h:'Hygiene that actually works', p:[
      'The highest-yield habits: a consistent wake time (even on weekends), morning daylight, a wind-down routine, a cool dark quiet room, and limiting caffeine after early afternoon. Reserve the bed for sleep so your brain associates it with rest. Alcohol may help you fall asleep but fragments sleep later in the night.'
    ]},
    {h:'When you can’t sleep', p:[
      'If you are awake and frustrated for ~20 minutes, get up, do something calm and dimly lit, and return when sleepy — this protects the bed–sleep association. Persistent difficulty falling or staying asleep, or non-restorative sleep over weeks, is worth professional review rather than escalating self-remedies.'
    ]}
  ],
  protocol:[
    {step:'D1',title:'Set the anchor',body:'Choose one fixed wake time for the whole week and stick to it.'},
    {step:'D2',title:'Morning light',body:'Get outdoor daylight within an hour of waking for 10–15 minutes.'},
    {step:'D3',title:'Caffeine cut-off',body:'No caffeine after early afternoon (about 8 hours before bed).'},
    {step:'D4',title:'Wind-down',body:'Build a 30-minute calm, low-light routine before bed.'},
    {step:'D5',title:'Screen sunset',body:'Stop stimulating screens 60 minutes before sleep.'},
    {step:'D6',title:'Bedroom reset',body:'Make the room cool, dark and quiet; reserve the bed for sleep.'},
    {step:'D7',title:'Review',body:'Note which two changes helped most and keep them.'}
  ],
  myths:[
    {m:'You can fully “catch up” on lost sleep at the weekend.', f:'Some recovery occurs, but large weekday-weekend swings disrupt the circadian clock and don’t undo all the effects.'},
    {m:'Alcohol is a good sleep aid.', f:'It speeds sleep onset but worsens sleep quality and fragments the second half of the night.'}
  ],
  red:'Loud snoring with witnessed breathing pauses, choking or gasping, severe daytime sleepiness, or falling asleep while driving — seek assessment for sleep apnoea or other disorders.',
  refs:['Sleep foundations and consensus on sleep duration (peer-reviewed).','Reviews on sleep and cardiometabolic health.'],
  related:['circadian-morning-light','screens-and-sleep','shift-work-sleep']
},

{
  slug:'circadian-morning-light', cat:'Sleep', title:'Circadian Rhythm and Morning Light',
  read:'8 min', words:'1,250', evidence:'Moderate-strong', reviewed:'May 2026',
  dek:'Your internal clock runs on light. How morning daylight anchors sleep, mood and metabolism.',
  tldr:{
    what:'How light timing sets the circadian clock, and why morning light is a simple, powerful lever.',
    today:'Get outside for 10–15 minutes of daylight within an hour of waking.',
    avoid:'Bright screens and harsh light late at night, which push your clock later.',
    consult:'Shift workers, people with bipolar disorder, or severe circadian disruption — light timing should be planned with care and, where relevant, clinical input.'
  },
  body:[
    {h:'Light is the master signal', p:[
      'A small region of the brain acts as a master clock, synchronising the body’s daily rhythms. Its most powerful input is <strong>light</strong>. Morning light advances and stabilises the clock — promoting alertness during the day and, by evening, an appropriate rise in the sleep-promoting hormone melatonin. Evening bright light does the opposite, delaying the clock and sleep.'
    ]},
    {h:'Why morning light is the easy win', p:[
      'Outdoor daylight is far brighter than indoor lighting, even on a cloudy day. A short morning exposure helps you feel alert sooner, supports mood, and makes it easier to fall asleep at night — a low-cost intervention that compounds. Pairing it with a fixed wake time strengthens the effect.'
    ]},
    {h:'Protecting the evening', p:[
      'In the last hour or two before bed, dim the lights, reduce bright screens, and keep the bedroom dark. The aim is to avoid giving your clock a “stay awake” signal when you want it winding down. This is a gentle nudge, not a strict ban — consistency matters more than perfection.'
    ]}
  ],
  myths:[
    {m:'Indoor light is just as good as going outside.', f:'Outdoor daylight is many times brighter and a far stronger circadian signal.'},
    {m:'Blue-light glasses fix everything.', f:'Timing and intensity of overall light matter more; behaviour (dimming, screen sunset) does most of the work.'}
  ],
  red:'Severe mood swings tied to sleep changes, or sleep that is badly out of sync with daily life — seek professional guidance.',
  refs:['Reviews on light, circadian entrainment and sleep (peer-reviewed).','Chronobiology consensus resources.'],
  related:['sleep-preventive-medicine','screens-and-sleep','shift-work-sleep']
},

{
  slug:'screens-and-sleep', cat:'Sleep', title:'How Screens Affect Sleep',
  read:'6 min', words:'1,000', evidence:'Moderate', reviewed:'Apr 2026',
  dek:'It’s not only blue light. How content, timing and habit make screens the enemy of good sleep — and what to change.',
  tldr:{
    what:'The three ways screens harm sleep — light, stimulation and displacement — and practical fixes.',
    today:'Set a screen sunset 60 minutes before bed and charge your phone outside the bedroom.',
    avoid:'Doomscrolling or working in bed; both train your brain to stay alert there.',
    consult:'Persistent insomnia despite good habits, or anxiety that worsens at night — seek support.'
  },
  body:[
    {h:'Three mechanisms, not one', p:[
      'Screens disrupt sleep in three overlapping ways. <strong>Light</strong> in the evening can delay the circadian clock. <strong>Stimulation</strong> — engaging, emotional or stressful content — raises arousal when you need to wind down. And <strong>displacement</strong>: time on screens pushes bedtime later, simply stealing sleep. The content and timing often matter as much as the light itself.'
    ]},
    {h:'A screen sunset', p:[
      'Stop stimulating screen use about an hour before bed. If you use a device, make it calm and dim (an audiobook, a low-brightness reader). Keep work and social feeds out of the wind-down window — those are the most arousing and the most likely to extend into lost sleep.'
    ]},
    {h:'Reclaim the bedroom', p:[
      'Charge the phone in another room or across the bedroom, use a separate alarm clock, and keep the bed for sleep. Removing the phone from arm’s reach quietly prevents both late scrolling and middle-of-the-night checking.'
    ]}
  ],
  myths:[
    {m:'Night mode makes screens harmless before bed.', f:'It reduces blue light but not the stimulation or the lost time, which often matter more.'},
    {m:'I fall asleep with my phone, so it’s fine.', f:'Falling asleep mid-scroll often means later, lighter, more fragmented sleep.'}
  ],
  red:'Chronic insomnia, or night-time phone use driven by compulsive checking or distress — consider professional support.',
  refs:['Reviews on screen use and sleep (peer-reviewed).','Sleep hygiene consensus resources.'],
  related:['sleep-preventive-medicine','problem-smartphone-use','digital-fasting']
},

{
  slug:'shift-work-sleep', cat:'Sleep', title:'Shift Work and Sleep Protection',
  read:'9 min', words:'1,350', evidence:'Moderate', reviewed:'Apr 2026',
  dek:'Night and rotating shifts fight your biology. Practical strategies to protect sleep, alertness and long-term health.',
  tldr:{
    what:'How shift work disrupts the circadian clock and harm-reduction strategies for those who can’t avoid it.',
    today:'If you work nights, plan a dark, quiet daytime sleep window and protect it like a night’s sleep.',
    avoid:'Driving while very drowsy, and relying on heavy caffeine late in a shift.',
    consult:'Persistent insomnia, falling asleep at work or while driving, or mood changes — these need medical review.'
  },
  body:[
    {h:'Why shift work is hard on the body', p:[
      'Working against the circadian clock means trying to sleep when the body is primed to be awake, and vice versa. Shift work is associated with shorter, poorer sleep and, over the long term, higher cardiometabolic risk. It cannot be made physiologically neutral — but the harms can be reduced with deliberate strategy.'
    ]},
    {h:'Protecting daytime sleep', p:[
      'Treat your main sleep window as sacred: a dark room (blackout curtains or an eye mask), quiet (earplugs or white noise), a cool temperature, and a phone on do-not-disturb. Keep the window consistent where rosters allow. A short nap before a night shift can reduce drowsiness on the job.'
    ]},
    {h:'Light, caffeine and safety', p:[
      'Use bright light to stay alert during the shift, and reduce light exposure (sunglasses on the commute home) to help wind down afterwards. Use caffeine strategically early in the shift, not near its end. Above all, do not drive when severely drowsy — drowsy driving is a major, preventable risk; arrange alternatives when needed.'
    ]}
  ],
  myths:[
    {m:'You eventually “get used to” night shifts completely.', f:'Adaptation is partial at best, especially with rotating rosters; protective habits still matter.'},
    {m:'Caffeine fully replaces sleep.', f:'It masks sleepiness temporarily but does not restore the functions of sleep, and late doses harm recovery sleep.'}
  ],
  red:'Falling asleep at work or while driving, chest symptoms, or severe persistent insomnia — seek assessment for shift-work sleep disorder and other conditions.',
  refs:['Reviews on shift work, sleep and health (peer-reviewed).','Occupational health guidance on fatigue management.'],
  related:['sleep-preventive-medicine','circadian-morning-light','medical-student-wellbeing']
}
,

{
  slug:'problem-smartphone-use', cat:'Digital', title:'Problem Smartphone Use',
  read:'7 min', words:'1,150', evidence:'Emerging', reviewed:'May 2026',
  dek:'When does ordinary phone use tip into a problem — and how do you rebuild healthier defaults without going off-grid?',
  tldr:{
    what:'Signs that phone use has become compulsive, and design-based fixes that beat willpower.',
    today:'Move social and video apps off your home screen into a folder, and turn off non-essential notifications.',
    avoid:'Relying on willpower alone against apps engineered to capture attention.',
    consult:'Phone use is harming sleep, work, relationships or mood and you can’t cut back — consider professional support.'
  },
  body:[
    {h:'It’s designed to be hard to put down', p:[
      'Many apps use variable rewards, infinite feeds and notifications to maximise engagement. Feeling pulled back repeatedly is not simply weak self-control — it is the predictable result of that design. Recognising this shifts the strategy from blaming yourself to <strong>changing the environment</strong>.'
    ]},
    {h:'Signs it has become a problem', p:[
      'Useful flags: reaching for the phone reflexively, losing track of large blocks of time, checking through the night, anxiety when separated from it, and use that intrudes on sleep, work or relationships. These are patterns to address, not a formal diagnosis — but they signal it is time to redesign your defaults.'
    ]},
    {h:'Make the better choice the easy one', p:[
      'Turn off non-essential notifications, use greyscale or remove the most magnetic apps from the home screen, set app timers, and keep the phone out of reach during focused work and at night. Replace the habit loop with a substitute (a book, a walk) rather than trying to white-knuckle it.'
    ]}
  ],
  myths:[
    {m:'Heavy phone use just means weak discipline.', f:'App design exploits known psychology; environment changes work better than willpower.'},
    {m:'You have to quit smartphones entirely.', f:'For most people, redesigning notifications, placement and timing is enough to regain control.'}
  ],
  red:'Compulsive use linked to gambling/betting apps, severe anxiety or low mood, or withdrawal from life — seek professional help.',
  refs:['Reviews on problematic smartphone use (peer-reviewed).','Digital wellbeing behavioural research.'],
  related:['digital-fasting','screens-and-sleep','cyberchondria']
},

{
  slug:'digital-fasting', cat:'Digital', title:'Digital Fasting: A 7-Day Reset',
  read:'8 min', words:'1,300', evidence:'Emerging', reviewed:'Jun 2026',
  dek:'A structured week to reclaim attention and protect sleep — without deleting your digital life.',
  tldr:{
    what:'A gradual seven-day plan to reset compulsive digital habits and rebuild intentional use.',
    today:'Start day one below: audit your screen time honestly, with no changes yet.',
    avoid:'Going cold-turkey for a day then rebounding harder. Gradual, sustainable change wins.',
    consult:'If reducing use triggers severe anxiety, or use is tied to gambling — seek support rather than going it alone.'
  },
  body:[
    {h:'Why a reset, not a detox', p:[
      'The word “detox” oversells it — screens are not a toxin. The realistic goal is a <strong>reset</strong>: interrupt automatic habits, notice what you actually miss, and rebuild use around intention. A week is long enough to break reflexes and short enough to commit to.'
    ]}
  ],
  protocol:[
    {step:'D1',title:'Audit',body:'Check your screen-time stats honestly. Note your top three time-sink apps. Change nothing yet.'},
    {step:'D2',title:'Notifications',body:'Turn off all non-essential notifications. Keep only calls and messages from real people.'},
    {step:'D3',title:'Rearrange',body:'Move magnetic apps off the home screen into a folder; put a useful tool in their place.'},
    {step:'D4',title:'Screen sunset',body:'No stimulating screens 60 minutes before bed; charge the phone outside the bedroom.'},
    {step:'D5',title:'Single-task',body:'Pick one focused block with the phone in another room. Notice the urge; let it pass.'},
    {step:'D6',title:'Replace',body:'Swap one habitual scroll for a substitute — a walk, a call, reading, a hobby.'},
    {step:'D7',title:'Reset rules',body:'Choose 2–3 rules to keep permanently (e.g. no phone in bed, notifications off).'}
  ],
  myths:[
    {m:'A digital detox has to mean total disconnection.', f:'Sustainable change is about intentional use, not abstinence; most people need the internet daily.'},
    {m:'One detox weekend fixes the habit.', f:'Lasting change comes from a few permanent rules, not a one-off purge.'}
  ],
  red:'Digital use tied to betting/gambling, self-harm content, or severe distress when offline — seek professional help.',
  refs:['Behavioural research on attention and digital habits.','Sleep hygiene and screen-use reviews.'],
  related:['problem-smartphone-use','screens-and-sleep','cyberchondria']
},

{
  slug:'cyberchondria', cat:'Digital', title:'Cyberchondria and Health Anxiety',
  read:'6 min', words:'1,000', evidence:'Emerging', reviewed:'Apr 2026',
  dek:'When searching symptoms makes you feel worse. How compulsive online health-checking fuels anxiety — and what helps.',
  tldr:{
    what:'How repeated symptom-searching can escalate health anxiety, and calmer alternatives.',
    today:'If you’re tempted to search a symptom repeatedly, set one trusted source and one time limit instead of open-ended searching.',
    avoid:'Doom-spiral searching that jumps to worst-case diagnoses and reassurance-seeking that never satisfies.',
    consult:'Health worries that dominate your thoughts, disrupt daily life, or drive repeated tests — a clinician can help.'
  },
  body:[
    {h:'The reassurance trap', p:[
      '<strong>Cyberchondria</strong> describes a loop where searching symptoms online raises anxiety, which drives more searching. Search engines surface dramatic possibilities, and ambiguous results feed worry. The brief relief from reassurance fades quickly, so the checking repeats — a pattern that strengthens anxiety rather than resolving it.'
    ]},
    {h:'Searching better', p:[
      'If you do look something up, use one or two reputable sources (a recognised health service or public-health body), set a time limit, and stop. Avoid bouncing between forums and worst-case stories. Write down your actual question to take to a clinician rather than self-diagnosing from fragments.'
    ]},
    {h:'When to get help', p:[
      'Persistent, distressing health worry — especially if it drives repeated doctor visits, tests, or avoidance — is itself treatable. Talking therapies are effective for health anxiety. Seeking that help is not an admission that symptoms are “not real”; it is treating the anxiety as the problem worth addressing.'
    ]}
  ],
  myths:[
    {m:'More searching means I’m being responsible about my health.', f:'Beyond a point, repeated searching feeds anxiety without improving decisions.'},
    {m:'Health anxiety means you’re imagining symptoms.', f:'The distress is real and treatable; the issue is the anxiety loop, not honesty.'}
  ],
  red:'Red-flag physical symptoms (see relevant guides) still need real assessment. And if anxiety is severe or persistent, seek mental-health support.',
  refs:['Reviews on cyberchondria and health anxiety (peer-reviewed).','Guidance on health anxiety management.'],
  related:['problem-smartphone-use','digital-fasting','prevention-not-willpower']
},

{
  slug:'blood-pressure-basics', cat:'Metabolic', title:'Blood Pressure: What Every Adult Should Know',
  read:'9 min', words:'1,500', evidence:'Strong', reviewed:'Jun 2026',
  dek:'High blood pressure is common, silent and largely preventable. The numbers, the risks, and what genuinely lowers it.',
  tldr:{
    what:'How to understand blood pressure categories and the lifestyle levers that lower it.',
    today:'Find out your most recent blood pressure reading. If you haven’t had one in a year, plan to get it checked.',
    avoid:'Ignoring high readings because you “feel fine” — hypertension is usually symptomless.',
    consult:'Very high readings, symptoms (severe headache, chest pain, breathlessness, visual changes), pregnancy, or existing heart/kidney disease — seek prompt medical care.'
  },
  body:[
    {h:'Why it matters even when you feel well', p:[
      'Blood pressure is the force of blood against artery walls. Persistently high pressure (<strong>hypertension</strong>) quietly damages arteries, the heart, brain, kidneys and eyes over years, raising the risk of heart attack, stroke and kidney disease. It usually causes no symptoms until damage is advanced — which is why measurement, not how you feel, is the guide.'
    ]},
    {h:'Understanding the numbers', p:[
      'A reading has two numbers: systolic (heart contracting) over diastolic (heart relaxing). Broadly, around <strong>120/80 mmHg</strong> is considered normal; readings above this are categorised as elevated or as stages of hypertension, with exact thresholds varying slightly between guidelines. One high reading is not a diagnosis — pressure varies, and it should be confirmed on repeated measurements, ideally including readings at home or away from the clinic.'
    ]},
    {h:'What lowers it', p:[
      'Evidence-backed lifestyle levers include reducing salt, losing excess weight, regular physical activity, more fruit, vegetables and potassium-rich foods (a DASH-style pattern), limiting alcohol, not smoking, and managing stress and sleep. These can meaningfully lower pressure and, where medication is needed, work alongside it. Medication decisions belong with a clinician — never stop prescribed treatment on your own.'
    ]}
  ],
  myths:[
    {m:'You can feel when your blood pressure is high.', f:'Hypertension is usually silent; only measurement reveals it.'},
    {m:'Once on medication, lifestyle no longer matters.', f:'Lifestyle change improves control and may reduce the dose needed — but only under medical supervision.'}
  ],
  red:'Reading around 180/120 mmHg or above, or symptoms such as severe headache, chest pain, breathlessness, weakness, or vision changes — seek emergency care.',
  refs:['WHO. Hypertension fact sheet and guidelines.','AHA/ESC hypertension guidelines.','India Hypertension Control Initiative (MoHFW/ICMR).'],
  related:['salt-sugar-oil','diabetes-prevention-india','lipids-and-heart']
},

{
  slug:'diabetes-prevention-india', cat:'Metabolic', title:'Diabetes Prevention for Indians',
  read:'11 min', words:'1,700', evidence:'Strong', reviewed:'Jun 2026',
  dek:'South Asians develop type 2 diabetes earlier and at lower body weights. What that means and how to lower your risk.',
  tldr:{
    what:'Why Indians are at elevated risk and the practical levers that reduce progression to type 2 diabetes.',
    today:'Measure your waist at the navel; combine activity, fibre and a balanced plate. Know your fasting glucose/HbA1c if you’re over 30 or higher-risk.',
    avoid:'Waiting for symptoms — early type 2 diabetes and prediabetes are often silent.',
    consult:'You have symptoms (excess thirst, urination, weight loss, fatigue), a strong family history, or abnormal glucose results — see a clinician for testing and a plan.'
  },
  body:[
    {h:'A population at higher risk', p:[
      'South Asians, including Indians, tend to develop type 2 diabetes <strong>earlier and at lower BMIs</strong> than many other populations, partly due to a pattern of central (abdominal) fat and insulin resistance. This means standard weight cut-offs can understate risk, and prevention deserves attention even at “normal-looking” weights — especially with a family history.'
    ]},
    {h:'The modifiable levers', p:[
      'Large trials show that lifestyle change can substantially reduce progression from prediabetes to diabetes. The core levers: regular physical activity (including breaking up sitting), a balanced plate richer in fibre and protein and lighter on refined carbohydrate and sugary drinks, modest weight loss if there is excess weight, and adequate sleep. These are the same right-living habits that help blood pressure and the heart — the systems are linked.'
    ]},
    {h:'Know your numbers', p:[
      'Risk is invisible without measurement. Waist circumference, fasting glucose and HbA1c (a three-month glucose average) help identify prediabetes early, when lifestyle change is most effective. Many guidelines suggest screening from around age 30 in higher-risk populations, and earlier with risk factors. Discuss appropriate timing and interpretation with a clinician.'
    ]}
  ],
  protocol:[
    {step:'W1',title:'Measure',body:'Record waist circumference; arrange fasting glucose/HbA1c if due.'},
    {step:'W2',title:'Move',body:'Build to 150+ minutes/week of activity and break up long sitting daily.'},
    {step:'W3',title:'Plate',body:'Shift toward the Orthobiosis Plate: more vegetables, dal, protein; fewer sugary drinks.'},
    {step:'W4',title:'Sustain',body:'Lock in two or three changes that fit your routine and budget; recheck progress with your clinician.'}
  ],
  myths:[
    {m:'Only overweight people get type 2 diabetes.', f:'South Asians can develop it at lower BMIs, especially with central fat — risk isn’t only about visible weight.'},
    {m:'Eating sugar directly causes diabetes.', f:'Risk is driven by overall pattern, body fat and genetics; sugary drinks contribute, but it’s not a single cause.'}
  ],
  red:'Excessive thirst, frequent urination, unexplained weight loss, blurred vision or recurrent infections — get tested promptly.',
  refs:['ICMR. Guidelines for management of type 2 diabetes.','Diabetes prevention trials (DPP, Indian DPP — peer-reviewed).','IDF/ADA standards of care.'],
  related:['waist-circumference','blood-pressure-basics','the-orthobiosis-plate']
},

{
  slug:'waist-circumference', cat:'Metabolic', title:'Waist Circumference and Health Risk',
  read:'6 min', words:'1,000', evidence:'Strong', reviewed:'May 2026',
  dek:'Why a measuring tape can tell you more about metabolic risk than the bathroom scale — especially for Indians.',
  tldr:{
    what:'How abdominal fat drives risk, and how to measure waist and waist-to-height ratio at home.',
    today:'Measure your waist at the level of the navel, relaxed, after breathing out. Compare to your height.',
    avoid:'Relying on BMI alone, which misses where fat is stored.',
    consult:'A high waist measurement with other risk factors or symptoms — discuss screening with a clinician.'
  },
  body:[
    {h:'Location matters', p:[
      'Fat stored around the abdomen and organs (<strong>visceral fat</strong>) is more metabolically harmful than fat under the skin elsewhere. It is linked to insulin resistance, higher blood pressure and lipid problems. This is why two people with the same weight or BMI can have very different risk — and why waist measurement adds information the scale misses.'
    ]},
    {h:'How to measure', p:[
      'Use a tape at the level of the navel, after a normal exhale, without pulling tight. For a quick risk guide, the <strong>waist-to-height ratio</strong> is handy: keeping your waist under half your height (ratio < 0.5) is a commonly cited target. South Asian waist thresholds for raised risk are lower than for some other populations, so use population-appropriate cut-offs.'
    ]},
    {h:'What to do with the number', p:[
      'A raised waist is a prompt, not a verdict. The same right-living levers — activity, breaking up sitting, a balanced fibre- and protein-forward plate, sleep — reduce visceral fat over time. Track the trend over months rather than fixating on daily change.'
    ]}
  ],
  myths:[
    {m:'BMI is all you need to assess weight risk.', f:'BMI ignores fat distribution; waist measures add important information, especially for South Asians.'},
    {m:'Spot exercises burn belly fat.', f:'You can’t target fat loss to one area; overall activity and diet reduce visceral fat.'}
  ],
  red:'Rapidly increasing abdominal girth with pain, swelling or breathlessness is different from gradual fat gain — seek assessment.',
  refs:['WHO. Waist circumference and waist-hip ratio report.','South Asian-specific anthropometric cut-offs (peer-reviewed).'],
  related:['diabetes-prevention-india','obesity-without-stigma','blood-pressure-basics']
},

{
  slug:'lipids-and-heart', cat:'Metabolic', title:'Lipids and Heart Disease Prevention',
  read:'9 min', words:'1,450', evidence:'Strong', reviewed:'May 2026',
  dek:'What cholesterol numbers mean, why ApoB and LDL matter, and how lifestyle and medical care lower cardiovascular risk.',
  tldr:{
    what:'A plain-language guide to blood lipids and how they fit into overall heart-disease risk.',
    today:'If you’re over 30–40 or have risk factors, find out when you last had a lipid profile and plan one if overdue.',
    avoid:'Judging heart risk on a single number in isolation — it’s the overall risk picture that counts.',
    consult:'Known high cholesterol, family history of early heart disease, diabetes, or chest symptoms — your targets and treatment must be individualised.'
  },
  body:[
    {h:'What lipids are', p:[
      'Lipids are fats carried in the blood. <strong>LDL cholesterol</strong> (and the particle count it reflects) contributes to fatty plaque building up in artery walls; <strong>HDL</strong> is generally protective; <strong>triglycerides</strong> rise with excess refined carbohydrate, alcohol and metabolic problems. <strong>ApoB</strong> is a measure of the number of atherogenic particles and is increasingly used as it can refine risk beyond LDL alone.'
    ]},
    {h:'Risk is a picture, not one number', p:[
      'Cardiovascular risk depends on the combination of lipids, blood pressure, smoking, diabetes, age, family history and more. Clinicians use this overall picture — often with a risk calculator — to decide on action. A single “high” or “normal” value rarely tells the whole story, which is why interpretation belongs with a professional.'
    ]},
    {h:'Lowering risk', p:[
      'Lifestyle levers help: a dietary pattern rich in fibre, vegetables, legumes, nuts and healthy fats and lower in refined carbohydrate and trans/excess saturated fat; regular activity; not smoking; managing weight, blood pressure and blood sugar. When risk is high, medication such as statins is highly effective and decided with your clinician — lifestyle and medication are partners, not alternatives.'
    ]}
  ],
  myths:[
    {m:'Dietary cholesterol (like eggs) is the main driver of blood cholesterol.', f:'For most people overall dietary pattern, body fat and genetics matter more than cholesterol in food.'},
    {m:'If your total cholesterol is normal, you’re safe.', f:'Total cholesterol hides the balance of LDL/HDL and overall risk factors; the full picture matters.'}
  ],
  red:'Chest pain or pressure, breathlessness, pain spreading to the arm/jaw, or sudden weakness/speech difficulty — call emergency services immediately.',
  refs:['ESC/EAS dyslipidaemia guidelines.','AHA cardiovascular risk resources.','Reviews on ApoB and risk (peer-reviewed).'],
  related:['blood-pressure-basics','diabetes-prevention-india','fatty-liver']
},

{
  slug:'fatty-liver', cat:'Metabolic', title:'Fatty Liver Prevention',
  read:'8 min', words:'1,300', evidence:'Moderate-strong', reviewed:'Apr 2026',
  dek:'Non-alcoholic fatty liver disease is common and often silent. What raises risk and what genuinely helps.',
  tldr:{
    what:'How fat accumulates in the liver, why it matters, and the lifestyle steps that reverse early disease.',
    today:'Cut sugary drinks first; build activity and a fibre-forward plate. These directly target liver fat.',
    avoid:'“Liver detox” supplements — they’re unproven and can occasionally harm the liver.',
    consult:'Abnormal liver tests, known fatty liver, diabetes, or significant alcohol use — your care should be individualised.'
  },
  body:[
    {h:'What fatty liver is', p:[
      'In non-alcoholic fatty liver disease (now often called metabolic-associated steatotic liver disease), fat builds up in liver cells in people who drink little or no alcohol. It is closely tied to insulin resistance, central obesity, type 2 diabetes and lipid problems. Early on it is usually <strong>silent</strong>, often found incidentally on a scan or blood test. In some people it progresses to inflammation and scarring, which is why prevention matters.'
    ]},
    {h:'What drives it', p:[
      'Excess energy intake — particularly sugary drinks, refined carbohydrate and ultra-processed foods — combined with inactivity and central fat, promotes liver-fat accumulation. The good news: the liver responds well to change. Modest weight loss, reduced sugar (especially liquid sugar), increased activity and a fibre-rich diet can measurably reduce liver fat.'
    ]},
    {h:'A sensible plan', p:[
      'Prioritise cutting sugary drinks and refined snacks, build regular activity, and aim for gradual weight loss if there is excess weight. Limit alcohol. Be sceptical of products marketed to “cleanse” or “detox” the liver — they are unproven and, ironically, some supplements can cause liver injury. Follow up abnormal tests with a clinician.'
    ]}
  ],
  myths:[
    {m:'Only heavy drinkers get fatty liver.', f:'Non-alcoholic fatty liver is common and driven by metabolic factors, not alcohol.'},
    {m:'A detox cleanse will fix your liver.', f:'No supplement “detoxes” the liver; weight, diet, activity and limiting alcohol do the real work.'}
  ],
  red:'Yellowing of eyes/skin (jaundice), abdominal swelling, vomiting blood, or confusion — seek urgent medical care.',
  refs:['EASL/AASLD guidance on steatotic liver disease.','Reviews on lifestyle and liver fat (peer-reviewed).'],
  related:['diabetes-prevention-india','salt-sugar-oil','lipids-and-heart']
},

{
  slug:'obesity-without-stigma', cat:'Metabolic', title:'Obesity Without Stigma',
  read:'9 min', words:'1,400', evidence:'Moderate-strong', reviewed:'May 2026',
  dek:'A weight-inclusive, mechanism-first approach: health behaviours and risk reduction without shame or blame.',
  tldr:{
    what:'Why obesity is a complex, multi-factor condition — and how to focus on health behaviours rather than willpower or shame.',
    today:'Pick one sustainable behaviour (a daily walk, fewer sugary drinks) rather than a punishing diet.',
    avoid:'Crash diets and shame-based goals, which rarely last and can harm physical and mental health.',
    consult:'You want structured support, have related conditions, or are considering medication/surgery — discuss options with a clinician.'
  },
  body:[
    {h:'Not simply “calories and willpower”', p:[
      'Body weight is shaped by genetics, biology, sleep, stress, medications, the food environment, and social and economic factors — not willpower alone. Strong appetite regulation and a food environment engineered around cheap, energy-dense products make sustained weight loss genuinely hard. Framing obesity as a personal failing is both inaccurate and counterproductive; <strong>stigma itself worsens health</strong>.'
    ]},
    {h:'Health gains don’t require “ideal” weight', p:[
      'Meaningful health improvements — better blood pressure, glucose, lipids, fitness and mood — often come with modest, sustainable changes and even modest weight loss, or with no weight change at all. Focusing on behaviours and risk factors, rather than a number on the scale, is usually more durable and kinder.'
    ]},
    {h:'A sustainable approach', p:[
      'Favour changes you can keep: regular movement, a balanced fibre- and protein-forward plate, better sleep, less liquid sugar, and stress management. Avoid crash diets that rebound. For some, structured programmes, medications or surgery are appropriate medical options — decided collaboratively with a clinician, free of moral judgement.'
    ]}
  ],
  myths:[
    {m:'People with obesity just need more willpower.', f:'Weight is multi-factorial; biology and environment play large roles, and stigma harms outcomes.'},
    {m:'You must reach an “ideal” weight to be healthier.', f:'Modest, sustainable behaviour change improves health markers regardless of reaching a target weight.'}
  ],
  red:'Rapid unexplained weight loss, an eating disorder, or severe distress about weight — seek medical and mental-health support.',
  refs:['Lancet/position statements on obesity as a chronic disease.','Research on weight stigma and health (peer-reviewed).'],
  related:['waist-circumference','diabetes-prevention-india','prevention-not-willpower']
}
,

{
  slug:'prevention-not-willpower', cat:'Public Health', title:'Prevention Is Not Personal Willpower Alone',
  read:'9 min', words:'1,400', evidence:'Conceptual / evidence-informed', reviewed:'Jun 2026',
  dek:'Why right living needs systems — families, schools, workplaces, neighbourhoods and policy — not just individual motivation.',
  tldr:{
    what:'The case that health behaviours are shaped by environment and circumstance, and how to act at the system level.',
    today:'Change one default in your environment (keep fruit visible; keep the salt off the table) rather than relying on resolve.',
    avoid:'Blaming yourself — or others — for outcomes heavily shaped by circumstances.',
    consult:'This is a framing guide; specific medical questions still belong with a clinician.'
  },
  body:[
    {h:'The limits of willpower', p:[
      'Individual motivation matters, but it operates inside an environment. If healthy food is expensive or far away, neighbourhoods are unwalkable, work is sedentary and stressful, and ultra-processed products are cheap and everywhere, even highly motivated people struggle. Treating health purely as a matter of personal discipline ignores the conditions that make “the easy choice” unhealthy for many.'
    ]},
    {h:'Where systems act', p:[
      'Prevention works best when environments make the healthy option the default: family routines, school food and activity, workplace policies, walkable streets, clean air and water, and regulation of harmful products. These <strong>upstream</strong> changes reach whole populations and reduce the burden that lands on individual willpower. This is the heart of public health and community medicine.'
    ]},
    {h:'What you can still do', p:[
      'At the personal and family level, redesign defaults: visible healthy snacks, a screen-free dinner, a family walk, the salt shaker off the table. At the community level, support and advocate for healthier schools, workplaces and neighbourhoods. Individual and system change reinforce each other rather than competing.'
    ]}
  ],
  myths:[
    {m:'If people just tried harder, they’d be healthy.', f:'Outcomes are strongly shaped by environment and circumstance; system-level change reaches what willpower can’t.'},
    {m:'Public health is separate from personal health.', f:'They’re deeply linked — your daily choices happen inside systems that make them easy or hard.'}
  ],
  red:'Not applicable — this is a conceptual guide. For symptoms or medical concerns, consult a clinician.',
  refs:['WHO. Social determinants of health.','Rose G. The Strategy of Preventive Medicine (foundational text).'],
  related:['levels-of-prevention','social-determinants','obesity-without-stigma']
},

{
  slug:'levels-of-prevention', cat:'Public Health', title:'The Five Levels of Prevention, Explained',
  read:'7 min', words:'1,150', evidence:'Conceptual', reviewed:'May 2026',
  dek:'Primordial, primary, secondary, tertiary and quaternary prevention — and where your daily choices fit.',
  tldr:{
    what:'A clear map of the prevention spectrum, from shaping conditions before risk to avoiding over-treatment.',
    today:'Identify which level a habit of yours targets — e.g. a daily walk is primary prevention.',
    avoid:'Thinking prevention is only about screening tests; it spans the whole spectrum.',
    consult:'Screening decisions (secondary prevention) should follow age- and risk-based guidance with a clinician.'
  },
  body:[
    {h:'A spectrum, not a single act', p:[
      'Prevention is usually described in levels. <strong>Primordial</strong> prevention shapes the conditions that create risk factors at all — clean air, safe food environments, walkable design. <strong>Primary</strong> prevention stops disease before it starts — vaccination, activity, not smoking, healthy diet. <strong>Secondary</strong> prevention detects disease early through screening, when treatment is simpler. <strong>Tertiary</strong> prevention limits the impact of established disease and prevents complications. <strong>Quaternary</strong> prevention protects people from the harms of over-diagnosis and unnecessary treatment.'
    ]},
    {h:'Why the full map matters', p:[
      'Each level needs different actions and actors — from policymakers and town planners to clinicians, families and individuals. Seeing the whole spectrum prevents two common errors: assuming prevention is only screening, and over-testing in the name of being “proactive”. Quaternary prevention is a useful reminder that more tests and treatment are not always better.'
    ]},
    {h:'Where you fit', p:[
      'Most daily right-living habits sit in primordial and primary prevention. Knowing your numbers and getting age-appropriate screening is secondary. Managing a diagnosed condition well is tertiary. And resisting unnecessary “full-body” scan packages is quaternary prevention in action.'
    ]}
  ],
  myths:[
    {m:'Prevention just means getting lots of tests.', f:'Screening is one level; much of prevention happens upstream, and over-testing has its own harms.'},
    {m:'More scans always mean safer.', f:'Quaternary prevention guards against over-diagnosis and the cascade of unnecessary follow-ups.'}
  ],
  red:'Not applicable — conceptual guide. Follow clinician guidance for screening and treatment.',
  refs:['Community medicine and public-health textbooks (levels of prevention).','WHO resources on prevention.'],
  related:['prevention-not-willpower','social-determinants','blood-pressure-basics']
},

{
  slug:'social-determinants', cat:'Public Health', title:'Social Determinants of Right Living',
  read:'7 min', words:'1,150', evidence:'Evidence-informed', reviewed:'Apr 2026',
  dek:'Income, education, housing, work and environment shape health more than most medical care does. What that means in practice.',
  tldr:{
    what:'How the conditions people live in drive health outcomes, and why prevention must account for them.',
    today:'Notice which of your healthy choices are made easy or hard by your circumstances — it builds realistic plans.',
    avoid:'Designing advice that assumes everyone has the same time, money and environment.',
    consult:'This is a framing guide; individual concerns belong with a clinician or social support services.'
  },
  body:[
    {h:'Health begins outside the clinic', p:[
      'The <strong>social determinants of health</strong> — income, education, working conditions, housing, food access, neighbourhood safety, water and sanitation, and social support — shape a large share of health outcomes, often more than medical care itself. People’s ability to act on health advice depends heavily on these conditions.'
    ]},
    {h:'Why it matters for advice', p:[
      'Guidance that ignores circumstances can be useless or even harmful — telling someone to “buy more fresh produce” without acknowledging cost and access, for example. Good preventive advice offers <strong>low-cost adaptations</strong>, respects time and budget constraints, and recognises that not everyone starts from the same place. This is why Orthobiosis includes low-cost and family versions throughout.'
    ]},
    {h:'Acting at every level', p:[
      'Individuals can make the most of what they control; communities and policymakers can change the conditions themselves — safer water, better schools, walkable neighbourhoods, fairer food environments. Sustainable prevention works on both, together.'
    ]}
  ],
  myths:[
    {m:'Health is mostly about personal choices.', f:'Choices happen within conditions; determinants like income and environment strongly shape what’s possible.'},
    {m:'Medical care is the biggest driver of population health.', f:'Social and environmental conditions account for a large share of outcomes.'}
  ],
  red:'Not applicable — conceptual guide. Seek clinical or social support for specific needs.',
  refs:['WHO Commission on Social Determinants of Health.','Marmot reviews on health equity.'],
  related:['prevention-not-willpower','levels-of-prevention','safe-water-sanitation']
},

{
  slug:'short-chain-fatty-acids', cat:'Microbiome', title:'Short-Chain Fatty Acids: The Quiet Signals from Fibre',
  read:'8 min', words:'1,250', evidence:'Emerging (fibre benefits strong)', reviewed:'May 2026',
  dek:'When gut microbes ferment fibre, they make molecules that talk to the rest of the body. What we know and what we don’t.',
  tldr:{
    what:'What SCFAs are, their studied roles, and the honest limits of current evidence.',
    today:'Eat a variety of fibre-rich plants — the practical way to support SCFA production.',
    avoid:'Buying SCFA or “postbiotic” supplements expecting the benefits of a varied diet.',
    consult:'Gut conditions (IBD, IBS), or persistent digestive symptoms — tailor fibre with your clinician.'
  },
  body:[
    {h:'Made in the colon', p:[
      'When gut microbes ferment certain dietary fibres, they produce <strong>short-chain fatty acids</strong> — mainly butyrate, propionate and acetate. Butyrate fuels the cells lining the colon; SCFAs are also studied for roles in appetite signalling, glucose and lipid metabolism, gut-barrier support and immune regulation. They are one of the clearest mechanistic links between what we eat and how our microbiome influences the body.'
    ]},
    {h:'What the evidence supports — and doesn’t', p:[
      'The benefits of <strong>fibre-rich diets</strong> are well established. The specific causal roles of individual SCFAs in humans are still an active, partly uncertain research area — much comes from animal and laboratory studies. So the confident, evidence-aligned message is dietary, not pharmaceutical: eat more and more varied fibre, rather than chasing a particular molecule or supplement.'
    ]},
    {h:'How to support them', p:[
      'Diversity of plant fibre is the practical lever: whole grains and millets, legumes, vegetables, fruit, nuts and seeds. Increase gradually with water. There is currently no good reason for most people to buy SCFA or “postbiotic” products instead of eating a varied diet.'
    ]}
  ],
  myths:[
    {m:'You can supplement SCFAs to get fibre’s benefits.', f:'Evidence supports varied dietary fibre, not isolated SCFA supplements, for most people.'},
    {m:'One “magic” fibre is best.', f:'Different fibres feed different microbes; variety matters more than any single source.'}
  ],
  red:'Blood in stool, unexplained weight loss, or persistent change in bowel habit — seek assessment before changing diet alone.',
  refs:['Reviews on SCFAs and host physiology (peer-reviewed).','Cochrane reviews on dietary fibre.'],
  related:['fibre-and-scfa','fermented-foods-india','the-orthobiosis-plate']
},

{
  slug:'fermented-foods-india', cat:'Microbiome', title:'Fermented Foods in Indian Diets',
  read:'7 min', words:'1,100', evidence:'Mixed', reviewed:'Apr 2026',
  dek:'Idli, dosa, dhokla, kanji and curd are part of a varied diet — with real benefits, real limits and food-safety basics.',
  tldr:{
    what:'A balanced look at traditional fermented foods: what they offer, what they don’t, and how to keep them safe.',
    today:'Include one hygienically prepared fermented food as part of a varied diet — not as a “cure”.',
    avoid:'Treating fermented foods or probiotic claims as treatments, and ignoring food-safety basics.',
    consult:'Immune-compromised states, pregnancy, or specific GI conditions — check which fermented/probiotic foods are appropriate.'
  },
  body:[
    {h:'A long, varied tradition', p:[
      'Indian cuisines include many fermented foods — idli and dosa batter, dhokla, kanji, curd, and regional pickles and preparations. Fermentation can improve digestibility, alter flavour and texture, and in some cases reduce anti-nutrients or add beneficial microbes. As part of a varied, plant-forward diet, they are a sensible inclusion.'
    ]},
    {h:'Benefits and limits, honestly', p:[
      'It is reasonable to enjoy fermented foods for taste, tradition and variety. It is not supported to claim they cure disease, “heal the gut”, or replace medical care. Probiotic effects are often strain- and context-specific, and the live-culture content of home foods varies. Keep expectations grounded: a useful, pleasant part of the diet — not medicine.'
    ]},
    {h:'Food safety first', p:[
      'Fermentation is a controlled microbial process, and hygiene matters. Use clean utensils and water, ferment at appropriate temperatures, and discard anything with off smells, mould or signs of spoilage. People who are pregnant or immune-compromised should be more cautious with certain raw or unpasteurised products — check with a clinician if unsure.'
    ]}
  ],
  myths:[
    {m:'Fermented foods heal the gut and cure disease.', f:'They’re a healthy part of a varied diet, but not a treatment; avoid overclaiming.'},
    {m:'All fermented foods are rich in live probiotics.', f:'Cooking (e.g. steaming idli) and processing reduce live cultures; content varies widely.'}
  ],
  red:'Signs of food poisoning (vomiting, diarrhoea, fever) after eating fermented or stored food — hydrate and seek care if severe or persistent.',
  refs:['Reviews on fermented foods and health (peer-reviewed).','FSSAI. Food safety and hygiene guidance.'],
  related:['short-chain-fatty-acids','fibre-and-scfa','safe-water-sanitation']
},

{
  slug:'air-pollution-ncd', cat:'Environment', title:'Air Pollution and NCD Risk',
  read:'8 min', words:'1,300', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Air pollution is a major, often underestimated driver of heart and lung disease. How to understand and reduce your exposure.',
  tldr:{
    what:'How particulate air pollution raises chronic-disease risk, and practical ways to lower exposure.',
    today:'Check today’s air quality index before outdoor exercise; ventilate or filter indoor cooking smoke.',
    avoid:'Vigorous outdoor exercise beside heavy traffic on high-pollution days.',
    consult:'Asthma, COPD, heart disease, pregnancy, or symptoms worsening with pollution — get an individualised plan.'
  },
  body:[
    {h:'Why air quality is a health issue', p:[
      'Fine particulate matter (PM2.5) and other pollutants penetrate deep into the lungs and enter the bloodstream, contributing to heart disease, stroke, respiratory disease and other conditions. Air pollution is among the largest environmental health risks globally, and many Indian cities experience high levels seasonally. This is an <strong>upstream determinant</strong> — largely beyond individual control — but exposure can be reduced.'
    ]},
    {h:'Reducing outdoor exposure', p:[
      'Check the local <strong>air quality index</strong> and time outdoor activity for cleaner periods, avoiding peak traffic and the most polluted hours. Exercise away from busy roads where possible. On high-pollution days, a well-fitted certified mask (e.g. N95-type) can reduce particulate inhalation for vulnerable people; cloth masks offer little protection against fine particles.'
    ]},
    {h:'Cleaner air indoors', p:[
      'Indoor air matters too. Ventilate or use exhaust while cooking, avoid burning solid fuels or incense in poorly ventilated spaces, and consider HEPA filtration in bedrooms during bad spells, especially for children, older adults and those with heart or lung conditions. Not smoking indoors is one of the most important steps.'
    ]}
  ],
  myths:[
    {m:'A cloth mask protects you from air pollution.', f:'Cloth masks do little against fine particles; a certified well-fitted respirator is needed for meaningful protection.'},
    {m:'Air pollution only affects the lungs.', f:'It also raises heart attack, stroke and other cardiometabolic risks.'}
  ],
  red:'Worsening breathlessness, wheeze, chest pain, or a child or older adult struggling to breathe on high-pollution days — seek medical care.',
  refs:['WHO. Air quality guidelines (2021).','State of Global Air reports.','ICMR/Indian studies on PM2.5 and health.'],
  related:['safe-water-sanitation','social-determinants','sleep-preventive-medicine']
},

{
  slug:'safe-water-sanitation', cat:'Environment', title:'Safe Water and Sanitation Basics',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'May 2026',
  dek:'The forgotten foundations of right living. Clean water, safe food handling and sanitation prevent a huge burden of illness.',
  tldr:{
    what:'Why water safety, hygiene and sanitation remain core preventive health, and simple household practices.',
    today:'Make sure drinking water is from a safe source or properly treated; wash hands before eating and after the toilet.',
    avoid:'Assuming water is safe by appearance — clear water can still be contaminated.',
    consult:'Persistent diarrhoea, dehydration, blood in stool, or symptoms in a young child — seek care promptly.'
  },
  body:[
    {h:'The basics that still save the most', p:[
      'Before any advanced optimisation, safe water, hygienic food handling, handwashing and proper sanitation prevent an enormous share of avoidable illness — diarrhoeal disease, typhoid, hepatitis A, cholera and more. These foundations are easy to overlook precisely because, when they work, nothing happens.'
    ]},
    {h:'Water safety at home', p:[
      'Use water from a safe source; where safety is uncertain, treat it — boiling, certified filters, or appropriate disinfection. Store treated water in clean, covered containers and avoid recontamination (use a ladle or tap, not hands). Clear water is not necessarily safe water; contamination is often invisible.'
    ]},
    {h:'Hygiene and sanitation', p:[
      'Handwashing with soap before eating, before preparing food, and after using the toilet is one of the highest-impact health behaviours known. Safe disposal of human waste and keeping it away from water sources protects whole communities — a reminder that sanitation is a system, not just an individual act. During monsoon and outbreaks, extra care with water and food handling is worthwhile.'
    ]}
  ],
  myths:[
    {m:'If water looks and tastes clean, it’s safe to drink.', f:'Many dangerous contaminants are invisible and tasteless; treat water from uncertain sources.'},
    {m:'Hand sanitiser always replaces handwashing.', f:'Soap and water are more effective when hands are visibly dirty or greasy, and for some germs.'}
  ],
  red:'Severe or bloody diarrhoea, signs of dehydration (reduced urine, dizziness, lethargy), or illness in an infant or older adult — seek medical care urgently.',
  refs:['WHO. Drinking-water and sanitation guidelines.','Jal Jeevan Mission / Swachh Bharat resources.','FSSAI food-safety guidance.'],
  related:['air-pollution-ncd','social-determinants','fermented-foods-india']
}
,

{
  slug:'stress-physiology', cat:'Mind', title:'Stress Physiology in Plain Language',
  read:'8 min', words:'1,300', evidence:'Moderate-strong', reviewed:'Jun 2026',
  dek:'What chronic stress actually does to the body — and the recovery practices that genuinely help.',
  tldr:{
    what:'A plain-language map of the stress response and practical ways to restore balance.',
    today:'Do one 5-minute slow-breathing session (about 6 breaths per minute) and name one stressor you can act on.',
    avoid:'Treating stress as a personal weakness, or “managing” it only with alcohol, caffeine or scrolling.',
    consult:'Persistent low mood, anxiety, panic, hopelessness, or thoughts of self-harm — seek professional support promptly.'
  },
  body:[
    {h:'Stress is a body state, not a character flaw', p:[
      'When the brain perceives a threat, it triggers a coordinated response: the sympathetic nervous system and stress hormones such as adrenaline and cortisol raise heart rate, blood pressure, alertness and available energy. This <strong>acute</strong> response is adaptive and protective. The problem is <strong>chronic</strong> activation — when the system rarely switches off, sustained cortisol and sympathetic tone can affect sleep, blood pressure, appetite, mood and inflammation.'
    ]},
    {h:'Recovery is a skill you can train', p:[
      'The counterpart to the stress response is the parasympathetic “rest and digest” state, and you can nudge toward it deliberately. Slow breathing (longer exhales), time in nature, physical activity, connection with people, and adequate sleep all help restore balance. These are not indulgences — they are the physiological off-switch the body needs to recover.'
    ]},
    {h:'Acting on what you can control', p:[
      'Distinguish stressors you can change from those you cannot. For the changeable, take one concrete step; for the rest, focus on recovery practices and support. Chronic stress is easier to carry with sleep, movement, connection and, when needed, professional help — not willpower alone.'
    ]}
  ],
  myths:[
    {m:'Stress is all in your head.', f:'The stress response is a measurable, whole-body physiological state with real health effects when chronic.'},
    {m:'A drink helps you de-stress.', f:'Alcohol may feel calming briefly but worsens sleep and anxiety and is not a recovery tool.'}
  ],
  red:'Persistent anxiety or low mood, panic attacks, inability to function, or any thoughts of self-harm — seek mental-health support urgently.',
  refs:['Reviews on chronic stress and health (peer-reviewed).','Guidance on stress and mental wellbeing (WHO).'],
  related:['medical-student-wellbeing','sleep-preventive-medicine','prevention-not-willpower']
},

{
  slug:'medical-student-wellbeing', cat:'Mind', title:'Medical Student Sleep and Stress',
  read:'9 min', words:'1,350', evidence:'Moderate', reviewed:'May 2026',
  dek:'Long duties, exams and a culture of self-neglect make medical training hard on health. Practical protection that fits the reality.',
  tldr:{
    what:'Targeted strategies for students and trainees facing sleep loss, stress and sedentary, high-pressure routines.',
    today:'Protect one anchor — a fixed wake time or a 20-minute walk — even on a busy day.',
    avoid:'Running on caffeine and all-nighters as a sustainable strategy; it erodes performance and health.',
    consult:'Burnout, persistent low mood, anxiety, or substance use to cope — confidential support and counselling help.'
  },
  body:[
    {h:'The training environment', p:[
      'Medical and healthcare training combines sleep deprivation, irregular hours, high stakes, sedentary study and a culture that often rewards self-neglect. Over time this raises the risk of burnout, low mood, poor metabolic health and impaired learning. Recognising it as an <strong>environmental</strong> problem — not a personal failing — is the first step to protecting yourself within it.'
    ]},
    {h:'Small anchors that survive a bad day', p:[
      'You cannot control the roster, but you can protect a few anchors: a consistent wake time where possible, brief daylight, short movement breaks between study blocks, hydration, and real food rather than only canteen snacks. A 10–20 minute walk doubles as movement and stress recovery. Strategic short naps before night duties reduce drowsiness.'
    ]},
    {h:'Asking for help is clinical maturity', p:[
      'Sustained exhaustion, cynicism, dread, or using alcohol or stimulants to cope are signals to seek support — from peers, mentors, or confidential counselling services. Treating your own health seriously is part of becoming a good clinician, not a distraction from it.'
    ]}
  ],
  myths:[
    {m:'Sacrificing sleep proves dedication.', f:'Sleep loss impairs memory, judgement and mood — it undermines the very performance training demands.'},
    {m:'Burnout means you’re not cut out for medicine.', f:'Burnout is a predictable response to a demanding environment and is addressable with support and changes.'}
  ],
  red:'Thoughts of self-harm, severe depression or anxiety, or reliance on substances to function — seek urgent, confidential professional help.',
  refs:['Studies on trainee burnout and sleep (peer-reviewed).','Institutional wellbeing and counselling resources.'],
  related:['stress-physiology','sleep-preventive-medicine','shift-work-sleep']
},

{
  slug:'healthy-ageing-functional', cat:'Longevity', title:'Healthy Ageing and Functional Capacity',
  read:'9 min', words:'1,400', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Healthspan over lifespan: protecting strength, balance and independence so the years you gain are years you can use.',
  tldr:{
    what:'Why functional capacity — not just years lived — is the real goal of healthy ageing, and how to protect it.',
    today:'Try a 30-second sit-to-stand test and add one balance moment (stand on one leg while brushing teeth).',
    avoid:'Assuming decline is purely inevitable; much of it reflects disuse that training can slow.',
    consult:'Frequent falls, sudden weakness, unexplained weight loss, or memory concerns — seek medical assessment.'
  },
  body:[
    {h:'Healthspan, not just lifespan', p:[
      'Living longer matters most if those extra years are healthy and independent. <strong>Functional capacity</strong> — strength, mobility, balance, cardiorespiratory fitness and cognition — determines whether you can climb stairs, carry shopping, and live independently with age. The aim of healthy ageing is to <strong>compress disability</strong> toward the very end of life rather than spending years in decline.'
    ]},
    {h:'Muscle, balance and fitness', p:[
      'Muscle mass and strength fall with age unless maintained, underlying frailty and falls. Regular resistance training, sufficient protein, aerobic activity and balance work directly protect independence. Even people in their seventies, eighties and beyond gain strength and function with appropriate training — it is rarely “too late”.'
    ]},
    {h:'The whole-system view', p:[
      'Healthy ageing also depends on sleep, social connection, purpose, hearing and vision care, managing chronic conditions, and avoiding falls in the home. It is the sum of the pillars, sustained over decades, rather than any single intervention or supplement.'
    ]}
  ],
  myths:[
    {m:'Frailty and weakness are unavoidable parts of ageing.', f:'Much age-related decline reflects disuse; training preserves strength and function well into later life.'},
    {m:'Strength training is dangerous for older adults.', f:'Supervised, progressive resistance training is safe and strongly recommended for older people.'}
  ],
  red:'Recurrent falls, sudden loss of strength or speech, confusion, or unexplained weight loss — seek prompt medical assessment.',
  refs:['WHO. Decade of Healthy Ageing resources.','Research on sarcopenia and frailty prevention (peer-reviewed).'],
  related:['strength-after-30','muscle-longevity','elderly-fall-prevention']
},

{
  slug:'mitochondria-without-hype', cat:'Longevity', title:'Mitochondria Without the Hype',
  read:'8 min', words:'1,250', evidence:'Emerging (basics strong)', reviewed:'May 2026',
  dek:'“Boost your mitochondria” is everywhere in wellness marketing. What these organelles really do — and what actually helps.',
  tldr:{
    what:'A grounded explanation of mitochondrial function and the ordinary habits that support it.',
    today:'Do some physical activity — exercise is the best-evidenced way to support mitochondrial health.',
    avoid:'Expensive “mitochondrial” supplements promising energy and anti-ageing; evidence in healthy people is weak.',
    consult:'Unexplained severe fatigue, muscle weakness, or exercise intolerance — these need medical evaluation.'
  },
  body:[
    {h:'What mitochondria do', p:[
      'Mitochondria are structures inside cells that convert nutrients and oxygen into usable energy. They are central to metabolism, and their function influences how muscles, brain and other tissues perform. Because “energy” is an appealing marketing word, mitochondria feature heavily in supplement advertising — often far beyond the evidence.'
    ]},
    {h:'What genuinely supports them', p:[
      'The strongest lever is <strong>physical activity</strong>, especially a mix of aerobic and resistance exercise, which stimulates the body to build more and better-functioning mitochondria. Adequate sleep, a balanced diet and not smoking support metabolic health more broadly. These ordinary habits — not exotic products — are what the evidence backs.'
    ]},
    {h:'Be sceptical of “mitochondrial” products', p:[
      'Many supplements marketed for mitochondrial “boosting” or anti-ageing lack good human evidence in healthy people. Some compounds are under genuine study, but study is not the same as proven benefit. Treat dramatic energy and longevity claims as emerging at best, and prioritise movement and sleep.'
    ]}
  ],
  myths:[
    {m:'Supplements can recharge your mitochondria.', f:'For healthy people, exercise is far better evidenced than any “mitochondrial” supplement.'},
    {m:'Feeling tired means your mitochondria are failing.', f:'Fatigue has many common causes (sleep, stress, anaemia, thyroid); it’s rarely a mitochondrial supplement deficiency.'}
  ],
  red:'Profound or progressive fatigue, muscle weakness, or inability to exercise as before — see a clinician to investigate causes.',
  refs:['Reviews on exercise and mitochondrial adaptation (peer-reviewed).','Critical appraisals of supplement claims.'],
  related:['autophagy-fasting','muscle-longevity','minimum-effective-dose-movement']
},

{
  slug:'autophagy-fasting', cat:'Longevity', title:'Autophagy and Fasting, Explained Carefully',
  read:'9 min', words:'1,400', evidence:'Emerging', reviewed:'May 2026',
  dek:'Fasting and “autophagy” are wellness buzzwords. What the science says, what it doesn’t, and who should be cautious.',
  tldr:{
    what:'A careful look at autophagy and intermittent fasting — the real biology versus the online claims.',
    today:'If you’re curious, focus first on meal regularity and an earlier dinner rather than extreme fasts.',
    avoid:'Prolonged or extreme fasting promoted as a cure-all, especially without medical guidance.',
    consult:'Diabetes (especially on medication), pregnancy, history of eating disorders, being underweight, or taking medications with food — get individual advice before fasting.'
  },
  body:[
    {h:'What autophagy is', p:[
      '<strong>Autophagy</strong> is a normal cellular “housekeeping” process that recycles damaged components — fundamental cell biology that won a Nobel Prize. Online, it is often portrayed as a switch you flip by fasting to gain dramatic anti-ageing benefits. The basic biology is real; the specific, quantified human health claims attached to fasting-induced autophagy are largely <strong>extrapolated</strong> from animal and laboratory studies.'
    ]},
    {h:'What fasting evidence supports', p:[
      'Some forms of intermittent fasting or time-restricted eating can help certain people with weight and metabolic markers — often largely because they reduce overall calorie intake and late-night eating. They are one tool among many, not uniquely magical, and results vary. There is no strong evidence that everyone should fast, or that extreme fasts are safe or superior.'
    ]},
    {h:'Who should be cautious', p:[
      'Fasting is not appropriate for everyone. People with diabetes on glucose-lowering medication, those who are pregnant or breastfeeding, anyone with a history of disordered eating, people who are underweight, and those on medicines that must be taken with food should not fast without medical guidance. For many, simple habits — an earlier dinner, fewer late snacks, regular meals — capture most of the benefit safely.'
    ]}
  ],
  myths:[
    {m:'Fasting triggers autophagy that cures disease.', f:'The human health claims are mostly extrapolated; fasting is a tool for some, not a proven cure.'},
    {m:'Longer fasts are always better.', f:'Extreme fasting carries risks and isn’t supported as superior; it’s unsafe for several groups.'}
  ],
  red:'Dizziness, fainting, confusion, or dangerous blood-sugar swings during fasting — stop and seek medical care; people with diabetes need a tailored plan.',
  refs:['Reviews on intermittent fasting and metabolic health (peer-reviewed).','Cautions on fasting in clinical populations.'],
  related:['mitochondria-without-hype','diabetes-prevention-india','obesity-without-stigma']
},

{
  slug:'muscle-longevity', cat:'Longevity', title:'Muscle as Longevity Tissue',
  read:'8 min', words:'1,250', evidence:'Strong', reviewed:'Apr 2026',
  dek:'Strength and muscle mass predict how well you age. Why building and keeping muscle is one of the best long-term investments.',
  tldr:{
    what:'Why muscle matters for metabolism, independence and resilience with age — and how to protect it.',
    today:'Do two sets of a simple strength move (sit-to-stands, wall push-ups) and include a protein source at your next meal.',
    avoid:'Cardio-only routines that neglect strength, and very low protein intakes while losing weight.',
    consult:'Significant unexplained muscle loss or weakness — this needs medical evaluation.'
  },
  body:[
    {h:'More than movement', p:[
      'Muscle moves us, but it also stores and uses glucose, supports metabolism, protects joints and bones, and provides reserve during illness. Higher muscle strength is associated with better functional independence and lower risk of falls and frailty with age. This is why muscle is often called <strong>longevity tissue</strong> — preserving it pays dividends across decades.'
    ]},
    {h:'Use it or lose it', p:[
      'From mid-adulthood, muscle and strength gradually decline without active maintenance, accelerating later in life. Resistance training — bodyweight, bands or weights — is the most direct way to counter this, alongside adequate protein spread across the day. Two short sessions a week, sustained, make a meaningful difference.'
    ]},
    {h:'Protein and recovery', p:[
      'Building and keeping muscle needs both the stimulus (training) and the building blocks (protein) plus recovery (sleep). Most people can meet protein needs from everyday foods. Older adults and those losing weight should be especially careful to keep protein and strength work in the plan so weight loss is fat, not muscle.'
    ]}
  ],
  myths:[
    {m:'Cardio alone is enough for healthy ageing.', f:'Aerobic fitness matters, but strength and muscle independently protect function and metabolism.'},
    {m:'Older adults can’t build muscle.', f:'Muscle remains responsive to training into older age; gains are well documented.'}
  ],
  red:'Rapid, unexplained muscle loss or weakness, difficulty rising from a chair, or frequent falls — seek assessment.',
  refs:['Position stands on resistance training and ageing (peer-reviewed).','Research on strength and mortality/function.'],
  related:['strength-after-30','protein-without-supplements','healthy-ageing-functional']
},

{
  slug:'inflammation-acute-vs-chronic', cat:'Longevity', title:'Inflammation: Acute Protection vs Chronic Risk',
  read:'8 min', words:'1,250', evidence:'Moderate-strong', reviewed:'Apr 2026',
  dek:'Inflammation is not the enemy — it’s essential. The issue is low-grade chronic inflammation, and what drives it.',
  tldr:{
    what:'The difference between protective acute inflammation and harmful chronic inflammation, and lifestyle influences.',
    today:'Support the basics that lower chronic inflammation: activity, sleep, a fibre-rich diet, not smoking.',
    avoid:'“Anti-inflammatory” supplement stacks and elimination diets marketed as cures.',
    consult:'Persistent joint swelling, fevers, or symptoms of an inflammatory condition — these need medical diagnosis.'
  },
  body:[
    {h:'Inflammation is a defence', p:[
      'Acute inflammation is the body’s rapid, protective response to injury or infection — redness, heat, swelling — that clears threats and starts healing. It is essential and self-limiting. Problems arise with <strong>chronic, low-grade inflammation</strong>: a persistent simmer linked to ageing, obesity, inactivity, poor sleep, smoking and chronic disease risk.'
    ]},
    {h:'What drives the chronic kind', p:[
      'Excess visceral fat, physical inactivity, poor sleep, chronic stress, smoking and a diet heavy in ultra-processed foods are associated with higher background inflammation. The reassuring news: the same right-living levers that help metabolic health — activity, weight management, sleep, a fibre- and plant-rich diet, not smoking — also tend to lower markers of chronic inflammation.'
    ]},
    {h:'Beware the “anti-inflammatory” industry', p:[
      'Many products and restrictive diets are marketed as “anti-inflammatory” with little evidence. There is no single food or supplement that reliably “removes inflammation”. Focus on the established pattern rather than chasing individual miracle ingredients, and let clinicians diagnose and treat genuine inflammatory diseases.'
    ]}
  ],
  myths:[
    {m:'All inflammation is bad.', f:'Acute inflammation is protective and necessary; the concern is chronic low-grade inflammation.'},
    {m:'Special anti-inflammatory diets cure disease.', f:'Overall lifestyle patterns help; single “anti-inflammatory” foods or supplements rarely live up to claims.'}
  ],
  red:'Persistent joint swelling, recurrent fevers, night sweats, or unexplained weight loss — seek medical assessment for an underlying condition.',
  refs:['Reviews on chronic inflammation and lifestyle (peer-reviewed).','Critical appraisals of “anti-inflammatory” diet claims.'],
  related:['fatty-liver','diabetes-prevention-india','the-orthobiosis-plate']
},

{
  slug:'senolytics-caution', cat:'Longevity', title:'Senolytics: Why This Field Requires Caution',
  read:'7 min', words:'1,150', evidence:'Emerging / experimental', reviewed:'Apr 2026',
  dek:'“Anti-ageing” senolytics are a genuine research frontier — and a marketing playground. How to think about emerging longevity science.',
  tldr:{
    what:'What senolytics are, why they’re exciting researchers, and why they are not ready for self-experimentation.',
    today:'Invest in the proven longevity levers — strength, fitness, sleep, diet — not experimental compounds.',
    avoid:'Buying senolytic or “anti-ageing” supplements based on animal studies or influencer claims.',
    consult:'Before taking any compound marketed for longevity, especially with existing conditions or medications — discuss with a clinician.'
  },
  body:[
    {h:'What senolytics are', p:[
      'As we age, some cells enter a state called senescence — they stop dividing but linger and can release signals that promote inflammation. <strong>Senolytics</strong> are compounds being studied to selectively clear these cells. In animal models, this has produced striking results, generating real scientific excitement and serious human research.'
    ]},
    {h:'Excitement is not evidence', p:[
      'Promising animal data frequently fails to translate to humans, and dosing, safety and long-term effects in people are still being worked out. Selling supplements for human “anti-ageing” ahead of that evidence is premature and potentially risky. This is a textbook case for distinguishing <strong>hypothesis-generating</strong> science from established medicine.'
    ]},
    {h:'Where to put your effort now', p:[
      'The interventions with the strongest evidence for healthy ageing are unglamorous and free or cheap: strength and aerobic fitness, good sleep, a varied diet, not smoking, social connection and managing chronic conditions. Follow the longevity science with interest, but act on what is proven.'
    ]}
  ],
  myths:[
    {m:'Senolytic supplements will extend your healthy lifespan.', f:'Human evidence is early; benefits and safety are unproven, and products run ahead of the science.'},
    {m:'If it’s studied in labs, it’s safe to try.', f:'Being researched is not the same as being proven safe or effective in people.'}
  ],
  red:'Any new or worsening symptoms after taking an unregulated “anti-ageing” product — stop and seek medical advice.',
  refs:['Reviews on cellular senescence and senolytics (peer-reviewed).','Commentary on translating ageing research responsibly.'],
  related:['mitochondria-without-hype','healthy-ageing-functional','autophagy-fasting']
}
,

{
  slug:'tobacco-cessation', cat:'Prevention', title:'Tobacco Cessation Basics',
  read:'8 min', words:'1,300', evidence:'Strong', reviewed:'Jun 2026',
  dek:'There is no safe level of tobacco — and quitting at any age brings rapid, measurable benefits. A practical starting point.',
  tldr:{
    what:'Why quitting tobacco is the single highest-impact health decision, and how to begin.',
    today:'Set a quit date within two weeks and tell one person. Identify your top two trigger situations.',
    avoid:'Relying on willpower alone; combining support and, where appropriate, medication greatly improves success.',
    consult:'Ask a clinician about nicotine-replacement therapy or other cessation medications, especially with other conditions or in pregnancy.'
  },
  body:[
    {h:'Why it’s worth it', p:[
      'Tobacco use — smoked or smokeless — is a leading preventable cause of cancer, heart disease, stroke and lung disease. There is <strong>no safe level</strong>. The benefits of quitting begin within hours to days and accumulate for years: blood pressure and heart rate fall, circulation and lung function improve, and long-term disease risk drops substantially. It is genuinely never too late.'
    ]},
    {h:'How quitting actually works', p:[
      'Tobacco dependence has behavioural and physiological components. The most effective approach combines a clear quit date, identifying and planning for triggers, behavioural support (counselling or quit-lines), and — where appropriate — nicotine-replacement therapy or other cessation medications prescribed by a clinician. Most people need more than one attempt; each attempt builds toward success rather than being a failure.'
    ]},
    {h:'Smokeless tobacco and vaping', p:[
      'Smokeless tobacco (common in India) is not a safe alternative — it carries serious risks including oral cancers. E-cigarettes are not harmless and are not recommended as a casual habit, particularly for young people and non-smokers. The goal is freedom from nicotine, supported by evidence-based help.'
    ]}
  ],
  myths:[
    {m:'Smokeless tobacco (gutka, khaini) is safer than smoking.', f:'It carries serious risks including oral cancer; there’s no safe form of tobacco.'},
    {m:'Cutting down a little is enough.', f:'Benefits are greatest with full cessation; even light use carries risk.'}
  ],
  red:'Mouth ulcers or white/red patches that don’t heal, a lump, persistent cough or coughing blood — seek medical assessment promptly.',
  refs:['WHO. Tobacco fact sheet and MPOWER.','National Tobacco Control Programme (MoHFW).','Cochrane reviews on cessation interventions.'],
  related:['alcohol-risk-reduction','cancer-prevention-screening','lipids-and-heart']
},

{
  slug:'alcohol-risk-reduction', cat:'Prevention', title:'Alcohol Risk Reduction',
  read:'7 min', words:'1,200', evidence:'Strong', reviewed:'May 2026',
  dek:'No amount of alcohol is actively good for health. A non-judgemental look at risk and how to lower it.',
  tldr:{
    what:'An honest summary of alcohol and health, and practical ways to reduce risk if you drink.',
    today:'Count your alcohol-free days this week and plan to add one more. Avoid drinking close to bedtime.',
    avoid:'Believing daily drinking is protective, or using alcohol as a sleep aid or stress tool.',
    consult:'Difficulty cutting down, drinking to cope, withdrawal symptoms, pregnancy, or liver disease — seek medical support.'
  },
  body:[
    {h:'What the evidence now says', p:[
      'Earlier claims that moderate drinking protects the heart have weakened considerably. Current evidence indicates that, from a pure health standpoint, <strong>less is better and none is safest</strong> — alcohol is linked to several cancers, liver disease, high blood pressure and injury, with risk rising as intake rises. This is about informed choice, not moralising.'
    ]},
    {h:'Lowering risk if you drink', p:[
      'Practical harm-reduction: keep within or below low-risk guidelines, have several alcohol-free days each week, avoid “saving up” for heavy sessions, never drink and drive, and don’t use alcohol to manage sleep or stress — it worsens both. Drinking with food and alternating with water slows intake.'
    ]},
    {h:'When it’s more than a habit', p:[
      'Needing alcohol to relax or function, struggling to cut down, or experiencing withdrawal (tremor, sweating, anxiety when not drinking) are signs to seek help. Effective support exists, and dependence is a treatable medical condition, not a moral failing.'
    ]}
  ],
  myths:[
    {m:'A daily drink is good for your heart.', f:'The protective claim has largely not held up; from a health view, less is better and none is safest.'},
    {m:'A nightcap helps you sleep.', f:'Alcohol fragments sleep and worsens its quality despite speeding sleep onset.'}
  ],
  red:'Withdrawal symptoms, vomiting blood, yellowing skin/eyes, confusion, or drinking you can’t control — seek medical care.',
  refs:['WHO. No safe level of alcohol consumption statements.','Studies on alcohol and cancer/cardiovascular risk (peer-reviewed).'],
  related:['tobacco-cessation','fatty-liver','sleep-preventive-medicine']
},

{
  slug:'cancer-prevention-screening', cat:'Prevention', title:'Cancer Prevention and Screening Basics',
  read:'9 min', words:'1,450', evidence:'Strong', reviewed:'Jun 2026',
  dek:'A large share of cancers are preventable, and screening catches others early. What genuinely lowers risk and when to get checked.',
  tldr:{
    what:'Evidence-based ways to lower cancer risk, and an introduction to age- and risk-based screening.',
    today:'Review the modifiable risk factors below and pick one to act on; note any screening you may be due.',
    avoid:'Fear-driven “full-body” scans marketed direct to consumers, which can cause harm through false alarms.',
    consult:'Any persistent unexplained symptom (lump, bleeding, weight loss, changing mole), or questions about screening eligibility.'
  },
  body:[
    {h:'Much of cancer risk is modifiable', p:[
      'A substantial proportion of cancers are linked to modifiable factors: tobacco (the single largest), alcohol, obesity, physical inactivity, certain infections (such as HPV and hepatitis B, both vaccine-preventable), unhealthy diet, and exposures like air pollution and UV. Acting on these — especially not using tobacco — meaningfully lowers risk, though no one can eliminate it entirely.'
    ]},
    {h:'Screening finds cancer early', p:[
      'Screening looks for cancer or pre-cancer before symptoms, when treatment is most effective. Programmes vary by country and individual risk but commonly include cervical, breast and colorectal screening at appropriate ages, and others based on risk. The key principle is the <strong>right test, at the right age, for the right person</strong> — guided by a clinician, not by anxiety.'
    ]},
    {h:'Avoiding the over-testing trap', p:[
      'More testing is not always better. Direct-to-consumer “full-body” scans and broad tumour-marker panels in people without symptoms often produce false alarms, incidental findings and a cascade of further tests and worry, without clear benefit — an example of where quaternary prevention matters. Follow evidence-based screening rather than marketing.'
    ]}
  ],
  myths:[
    {m:'A full-body scan is the best way to catch cancer early.', f:'In people without symptoms these often cause false alarms and harm; targeted, evidence-based screening is preferred.'},
    {m:'If cancer runs in the family, lifestyle doesn’t matter.', f:'Genetics raise risk, but modifiable factors and appropriate screening still make a meaningful difference.'}
  ],
  red:'A new lump, unexplained bleeding, persistent cough or hoarseness, unexplained weight loss, a changing mole, or any persistent unexplained symptom — see a clinician promptly.',
  refs:['WHO. Cancer prevention and early detection.','USPSTF screening recommendations.','WCRF/AICR cancer prevention recommendations.'],
  related:['tobacco-cessation','adult-vaccination','screening-by-age']
},

{
  slug:'adult-vaccination', cat:'Prevention', title:'Adult Vaccination: An Underused Tool',
  read:'8 min', words:'1,250', evidence:'Strong', reviewed:'May 2026',
  dek:'Vaccines aren’t just for children. A practical overview of adult immunisation as primary prevention.',
  tldr:{
    what:'Why adults benefit from staying up to date on certain vaccines, framed within primary prevention.',
    today:'Note your vaccination history and any gaps to discuss with a clinician (e.g. tetanus, hepatitis B, influenza eligibility).',
    avoid:'Assuming childhood vaccines cover you for life, or relying on misinformation about vaccine safety.',
    consult:'A clinician can advise which vaccines are appropriate for your age, health conditions, pregnancy status, occupation and travel.'
  },
  body:[
    {h:'Prevention you can schedule', p:[
      'Vaccination is one of the clearest examples of <strong>primary prevention</strong> — preventing disease before it starts, often population-wide. Some protection wanes over time or requires boosters, and new vaccines become relevant in adulthood. Adults frequently fall behind simply because no one prompts them.'
    ]},
    {h:'Commonly relevant in adulthood', p:[
      'Depending on age, health and local guidance, relevant adult vaccines can include tetanus boosters, hepatitis B, influenza (especially for older adults and those with chronic conditions), and others such as HPV for eligible groups (which prevents several cancers). Specific recommendations vary — the point is to review your status rather than assume you are covered.'
    ]},
    {h:'Trusting good sources', p:[
      'Vaccine misinformation spreads quickly online. Decisions should rest on guidance from recognised health authorities and your clinician, who can weigh your individual circumstances — conditions, pregnancy, immune status, occupation and travel. Serious adverse events are rare and are monitored; the benefits for recommended vaccines are well established.'
    ]}
  ],
  myths:[
    {m:'Vaccines are only for children.', f:'Several vaccines are recommended or boosted in adulthood, and some prevent cancers.'},
    {m:'Natural infection is always better than vaccination.', f:'Natural infection can cause serious harm; vaccines provide protection at far lower risk.'}
  ],
  red:'High fever, difficulty breathing, or a severe allergic reaction after any vaccine — seek urgent medical care; report adverse events.',
  refs:['WHO. Immunization resources.','National immunisation schedules (MoHFW).','CDC adult immunization schedule (reference).'],
  related:['cancer-prevention-screening','infectious-disease-prevention','screening-by-age']
},

{
  slug:'infectious-disease-prevention', cat:'Prevention', title:'Everyday Infectious Disease Prevention',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'Apr 2026',
  dek:'Simple, high-impact habits that prevent a large share of common infections at home and in the community.',
  tldr:{
    what:'Core everyday practices — hygiene, ventilation, food and water safety, vaccination — that reduce infection.',
    today:'Wash hands with soap before eating and after the toilet; ventilate shared indoor spaces.',
    avoid:'Antibiotic use without prescription, which fuels resistance and doesn’t help viral illness.',
    consult:'High fever, breathing difficulty, dehydration, or symptoms in an infant, older or immunocompromised person.'
  },
  body:[
    {h:'The high-impact basics', p:[
      'Most everyday infections spread through hands, droplets, contaminated food and water, or vectors like mosquitoes. A handful of habits prevent a disproportionate share: <strong>handwashing with soap</strong>, covering coughs, staying home when ill, good ventilation indoors, safe food and water handling, and keeping up with recommended vaccines.'
    ]},
    {h:'Air, food and water', p:[
      'Ventilation reduces airborne spread indoors — open windows or improve airflow in crowded spaces. Safe water and hygienic food handling prevent diarrhoeal disease and typhoid. Around mosquitoes, removing standing water and using protection reduces dengue, malaria and chikungunya risk, especially in the monsoon.'
    ]},
    {h:'Antibiotics and resistance', p:[
      'Antibiotics treat bacterial — not viral — infections, so they do nothing for most colds and flu. Taking them unnecessarily or without a prescription drives <strong>antimicrobial resistance</strong>, a serious global threat. Use antibiotics only when prescribed, and complete the course as directed.'
    ]}
  ],
  myths:[
    {m:'Antibiotics cure colds and flu faster.', f:'These are viral; antibiotics don’t help and overuse drives resistance.'},
    {m:'Hand sanitiser always beats soap and water.', f:'Soap and water are better for visibly dirty hands and certain germs; both have their place.'}
  ],
  red:'High or persistent fever, difficulty breathing, severe dehydration, confusion, or illness in an infant or vulnerable person — seek care promptly.',
  refs:['WHO. Infection prevention and AMR resources.','National guidance on vector-borne disease (NVBDCP).','FSSAI food-safety guidance.'],
  related:['safe-water-sanitation','adult-vaccination','monsoon-prevention']
},

{
  slug:'screening-by-age', cat:'Prevention', title:'Preventive Screening by Age',
  read:'9 min', words:'1,400', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Which checks make sense at which life stage — a calm, non-exhaustive map to discuss with your clinician.',
  tldr:{
    what:'A general framework for age- and risk-based screening, and how to use it without over-testing.',
    today:'Note your age band below and list the checks to raise at your next clinical visit.',
    avoid:'Both under-screening (ignoring blood pressure and glucose for years) and over-screening (unnecessary scans).',
    consult:'A clinician personalises screening to your age, sex, family history and risk — use this only as a conversation starter.'
  },
  body:[
    {h:'Why age-based screening works', p:[
      'Screening is most useful when targeted to people likely to benefit. Risk of most chronic diseases rises with age, so recommendations are organised around <strong>life stages and individual risk</strong>. The aim is early detection of common, treatable conditions — not testing everything in everyone.'
    ]},
    {h:'A rough map (discuss specifics with a clinician)', p:[
      'In broad terms: all adults benefit from periodic <strong>blood pressure</strong> checks; from around the 30s–40s, attention to <strong>blood glucose and lipids</strong> becomes important, earlier with risk factors (family history, central obesity, South Asian ethnicity). Cancer screening such as <strong>cervical, breast and colorectal</strong> applies at recommended ages and intervals. Older adults add attention to bone health, vision, hearing and fall risk. Exact ages and intervals vary by guideline and individual risk.'
    ]},
    {h:'Right test, right person', p:[
      'Use screening as a planned conversation with your clinician, not a shopping list of scans. Knowing your numbers early — when lifestyle change is most effective — is the goal, while avoiding the harms of over-diagnosis from indiscriminate testing.'
    ]}
  ],
  myths:[
    {m:'If I feel fine, I don’t need any screening.', f:'Many conditions (high BP, early diabetes, some cancers) are silent; screening finds them early.'},
    {m:'More scans mean better prevention.', f:'Unnecessary testing causes false alarms and over-treatment; targeted screening is safer.'}
  ],
  red:'Any persistent unexplained symptom should be assessed regardless of screening schedules — screening is for people without symptoms.',
  refs:['USPSTF recommendations.','WHO. Screening programmes guidance.','National screening programmes (MoHFW/NPCDCS).'],
  related:['blood-pressure-basics','cancer-prevention-screening','diabetes-prevention-india']
}
,

{
  slug:'womens-health-prevention', cat:'Life Stage', title:'Women’s Health: A Preventive View',
  read:'9 min', words:'1,400', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Preventive priorities across women’s life stages — from reproductive years to menopause and beyond.',
  tldr:{
    what:'Key preventive-health priorities for women across life stages, framed for action and appropriate care.',
    today:'Note your age-relevant checks (blood pressure, cervical screening if due, iron/bone health) to discuss with a clinician.',
    avoid:'Neglecting cardiovascular risk, which is often under-recognised in women, and skipping recommended screening.',
    consult:'Pregnancy, heavy or irregular bleeding, severe menopausal symptoms, breast changes, or contraception needs — see a clinician.'
  },
  body:[
    {h:'Prevention shifts across life stages', p:[
      'Women’s preventive priorities change over time: reproductive years bring contraception, preconception and pregnancy care, iron status and cervical screening; midlife adds attention to cardiovascular risk, breast and colorectal screening, and the menopause transition; later years emphasise bone health and fall prevention. The constant thread is the core pillars — nutrition, activity, sleep, not smoking — applied through each stage.'
    ]},
    {h:'Under-recognised cardiovascular risk', p:[
      'Heart disease is a leading cause of death in women but is often underestimated by patients and sometimes under-investigated. Risk factors like high blood pressure, diabetes and smoking matter greatly, and some pregnancy complications (such as gestational diabetes or pre-eclampsia) signal higher long-term risk worth monitoring. Knowing your numbers matters.'
    ]},
    {h:'Bone health and menopause', p:[
      'Around and after menopause, bone density can decline, raising fracture risk. Weight-bearing and strength exercise, adequate calcium and vitamin D, not smoking, and limiting alcohol support bone health. Menopausal symptoms vary widely and are manageable — options should be discussed individually with a clinician rather than self-treated with unproven products.'
    ]}
  ],
  myths:[
    {m:'Heart disease is mainly a men’s problem.', f:'It’s a leading cause of death in women too, and risk is often under-recognised.'},
    {m:'Menopause symptoms just have to be endured.', f:'Several evidence-based options exist; discuss them with a clinician.'}
  ],
  red:'Heavy or post-menopausal bleeding, a new breast lump or skin change, severe pelvic pain, or pregnancy concerns — seek medical assessment.',
  refs:['WHO. Women’s health and sexual/reproductive health resources.','Guidelines on cardiovascular risk in women.','National screening programmes.'],
  related:['screening-by-age','cancer-prevention-screening','healthy-ageing-functional']
},

{
  slug:'mens-health-prevention', cat:'Life Stage', title:'Men’s Health: A Preventive View',
  read:'8 min', words:'1,300', evidence:'Strong', reviewed:'May 2026',
  dek:'Men often delay care and under-use prevention. The priorities that matter most — and why earlier is better.',
  tldr:{
    what:'Preventive-health priorities for men, and a nudge to engage with care earlier.',
    today:'If you haven’t had a blood pressure check in a year, plan one; review tobacco and alcohol habits.',
    avoid:'The “tough it out” pattern of ignoring symptoms and delaying care until problems are advanced.',
    consult:'Chest symptoms, urinary changes, erectile dysfunction (a possible cardiovascular signal), testicular lumps, or low mood.'
  },
  body:[
    {h:'Engagement is the first hurdle', p:[
      'On average, men engage less with preventive care and present later when ill, which worsens outcomes for conditions that are very treatable when caught early. Reframing check-ups and screening as routine maintenance — like servicing a vehicle — rather than a sign of weakness, is itself a preventive intervention.'
    ]},
    {h:'The big modifiable risks', p:[
      'Cardiovascular and metabolic disease, driven by blood pressure, smoking, alcohol, central obesity, diabetes and inactivity, dominate preventable risk. The same right-living levers apply. Notably, <strong>erectile dysfunction can be an early warning sign</strong> of cardiovascular disease and is worth raising with a clinician rather than ignoring or self-medicating.'
    ]},
    {h:'Screening and mental health', p:[
      'Age-appropriate screening (blood pressure, glucose, lipids, and others by risk) applies as for everyone; prostate screening decisions should be individualised with a clinician. Men’s mental health is frequently neglected, and suicide rates are high in many settings — low mood, hopelessness or substance use to cope deserve the same seriousness as any physical symptom.'
    ]}
  ],
  myths:[
    {m:'Real men don’t need check-ups.', f:'Delaying care worsens outcomes; routine prevention is maintenance, not weakness.'},
    {m:'Erectile dysfunction is just an embarrassing nuisance.', f:'It can be an early marker of cardiovascular disease and warrants medical review.'}
  ],
  red:'Chest pain, a testicular lump, blood in urine, sudden severe headache, or thoughts of self-harm — seek prompt medical care.',
  refs:['Guidelines on cardiovascular risk and screening.','Research on men’s health-seeking behaviour (peer-reviewed).'],
  related:['blood-pressure-basics','screening-by-age','stress-physiology']
},

{
  slug:'child-adolescent-health', cat:'Life Stage', title:'Child and Adolescent Health',
  read:'9 min', words:'1,400', evidence:'Strong', reviewed:'May 2026',
  dek:'Habits formed early shape lifelong health. Preventive priorities for children and teenagers — without pressure or shame.',
  tldr:{
    what:'Foundational preventive priorities for children and adolescents, set by families and schools.',
    today:'Protect one healthy default at home — a screen-free meal, an active hour, or a consistent bedtime.',
    avoid:'Weight-focused or shaming approaches with children, and unrestricted late-night screen use.',
    consult:'Concerns about growth, development, mood, eating, vision/hearing, or vaccination status — see a paediatric clinician.'
  },
  body:[
    {h:'The foundation years', p:[
      'Childhood and adolescence build the habits, preferences and even physiology that carry into adult health. Priorities include good nutrition, daily physical activity and play, sufficient sleep, vaccination, dental and vision/hearing care, and emotional wellbeing. Families and schools shape the environment far more than lectures to children do.'
    ]},
    {h:'Movement, sleep and screens', p:[
      'Children need substantially more activity and sleep than adults, and both are eroded by excessive screen time. Practical family defaults — active play, screen-free meals, consistent bedtimes, and screens out of bedrooms — work better than rules imposed in isolation. Adolescents’ naturally later body clocks make protected sleep and morning routines especially important.'
    ]},
    {h:'Emotional health and a non-shaming approach', p:[
      'Adolescence is a peak period for emerging mental-health concerns; open conversation, connection and early support matter. With weight and food, avoid shame and restriction, which can backfire and contribute to disordered eating — focus on family habits, balanced meals and activity for everyone, framed positively.'
    ]}
  ],
  myths:[
    {m:'Putting a child on a strict diet is the way to manage weight.', f:'Shame and restriction can harm; whole-family healthy habits are safer and more effective.'},
    {m:'Teenagers are just lazy about sleep.', f:'Adolescent body clocks shift later biologically; protected sleep and routines help.'}
  ],
  red:'Faltering growth, developmental concerns, persistent low mood or withdrawal, disordered eating, or missed vaccinations — seek paediatric assessment.',
  refs:['WHO. Child and adolescent health and activity/sleep guidance.','National immunisation schedule (MoHFW).'],
  related:['child-adolescent-health','screens-and-sleep','adult-vaccination']
},

{
  slug:'elderly-fall-prevention', cat:'Life Stage', title:'Elderly Fall Prevention',
  read:'8 min', words:'1,300', evidence:'Strong', reviewed:'Apr 2026',
  dek:'Falls are a leading cause of injury in older adults — and many are preventable. A practical home and body plan.',
  tldr:{
    what:'Why falls happen and the evidence-based steps that reduce risk at home and through training.',
    today:'Do a quick home hazard check (loose rugs, poor lighting, clutter) and one balance exercise.',
    avoid:'Assuming reduced activity prevents falls — inactivity weakens the muscles that protect against them.',
    consult:'Recent falls, dizziness, unsteadiness, new confusion, or multiple medications — ask for a falls-risk assessment.'
  },
  body:[
    {h:'Why falls matter', p:[
      'In older adults, falls are a major cause of injury, fractures, loss of confidence and loss of independence. Risk rises with reduced strength and balance, vision problems, certain medications, low blood pressure on standing, home hazards and some medical conditions. Crucially, many of these factors are <strong>modifiable</strong>.'
    ]},
    {h:'Strength and balance training', p:[
      'The most effective single intervention is exercise that builds <strong>strength and balance</strong> — programmes specifically designed for older adults reduce falls. Counter-intuitively, becoming less active increases risk by weakening the very muscles that keep you upright. Tai chi and structured balance programmes are well supported.'
    ]},
    {h:'Home, vision and medication', p:[
      'Reduce home hazards: secure rugs, improve lighting (especially on stairs and at night), add grab rails where useful, and keep walkways clear. Keep vision and hearing checked. Review medications with a clinician, as some increase fall risk, and check for dizziness on standing. Adequate vitamin D and protein support bone and muscle health.'
    ]}
  ],
  myths:[
    {m:'Resting and moving less prevents falls.', f:'Inactivity weakens muscles and balance, raising fall risk; targeted exercise lowers it.'},
    {m:'Falls are just an unavoidable part of ageing.', f:'Many falls are preventable through exercise, home safety and medication review.'}
  ],
  red:'A fall with injury, head strike, loss of consciousness, new weakness or confusion, or repeated falls — seek medical assessment.',
  refs:['WHO. Falls fact sheet and prevention guidance.','Cochrane reviews on exercise for fall prevention.'],
  related:['healthy-ageing-functional','strength-after-30','muscle-longevity']
},

{
  slug:'walkable-neighbourhoods', cat:'Environment', title:'Walkable Neighbourhoods as Preventive Medicine',
  read:'7 min', words:'1,150', evidence:'Moderate-strong', reviewed:'May 2026',
  dek:'The design of where we live quietly shapes how much we move. Why the built environment is a health issue.',
  tldr:{
    what:'How neighbourhood design influences physical activity and health, and what individuals and communities can do.',
    today:'Identify one walkable route near you (to a shop, park or transit) and use it instead of driving once.',
    avoid:'Framing inactivity purely as personal failure when the environment makes walking hard or unsafe.',
    consult:'Not applicable — this is a public-health framing; individual mobility concerns belong with a clinician.'
  },
  body:[
    {h:'Environments shape behaviour', p:[
      'How much people walk depends heavily on whether their surroundings make it easy, safe and pleasant: footpaths, crossings, shade, lighting, mixed land use (shops and services within walking distance), parks, and safety from traffic and crime. Neighbourhoods designed around cars and lacking footpaths quietly suppress everyday activity — a clear <strong>built-environment determinant</strong> of health.'
    ]},
    {h:'Why it’s a prevention issue', p:[
      'Because physical activity prevents so much chronic disease, making movement the easy default at population scale is powerful primary and primordial prevention. This is why urban design, public transport and green space are public-health concerns, not just planning matters.'
    ]},
    {h:'What you can do', p:[
      'Individually: choose walkable routes, combine errands with walking, use transit (which adds incidental steps), and seek out parks. At the community level: support safer footpaths, crossings, lighting, green spaces and walkable planning. Both levels reinforce each other.'
    ]}
  ],
  myths:[
    {m:'Whether people exercise is purely personal choice.', f:'The built environment strongly shapes how easy and safe it is to be active.'},
    {m:'City design has nothing to do with health.', f:'Walkability, transit and green space measurably influence activity and chronic-disease risk.'}
  ],
  red:'Not applicable — public-health framing. For mobility or pain limiting walking, consult a clinician or physiotherapist.',
  refs:['WHO. Healthy urban planning and physical activity.','Research on built environment and activity (peer-reviewed).'],
  related:['walkable-neighbourhoods','social-determinants','minimum-effective-dose-movement']
},

{
  slug:'microplastics', cat:'Environment', title:'Microplastics: Known, Unknown and Practical Precautions',
  read:'7 min', words:'1,200', evidence:'Emerging', reviewed:'Apr 2026',
  dek:'Microplastics are everywhere and a genuine research concern — but also a magnet for alarmism. A measured view.',
  tldr:{
    what:'What is and isn’t known about microplastics and health, plus sensible low-effort precautions.',
    today:'Reduce obvious exposures: avoid heating food in plastic, and prefer glass or steel for hot food and drinks.',
    avoid:'Panic-buying “detox” products that claim to remove microplastics — these are unproven.',
    consult:'This is an environmental-health topic; specific concerns can be raised with a clinician, but no test or treatment is established.'
  },
  body:[
    {h:'What we know', p:[
      'Microplastics — tiny plastic particles — are now found widely in the environment, food, water and even human tissues. That they are present is well established. Their <strong>health effects in humans are still being researched</strong>, and much current evidence is from laboratory and animal studies. It is an area of legitimate scientific concern and active study.'
    ]},
    {h:'What we don’t know', p:[
      'The crucial uncertainties are dose and effect: at the levels most people are exposed to, what (if any) health harm results, and through which mechanisms, are not yet clearly established. This uncertainty calls for measured concern and continued research — not either dismissal or alarm.'
    ]},
    {h:'Sensible, low-effort precautions', p:[
      'Reasonable steps without overreacting: avoid heating food or drinks in plastic containers, prefer glass or stainless steel for hot items, reduce single-use plastics, ventilate and dust indoors, and drink water from safe, well-managed sources. Be wary of products marketed to “detox” microplastics — there is no validated way to do so, and the claims are not supported.'
    ]}
  ],
  myths:[
    {m:'There’s a supplement that flushes microplastics out.', f:'No validated method to “detox” microplastics exists; such products are unproven.'},
    {m:'Microplastics are proven to cause specific diseases in people.', f:'Human health effects remain under investigation; current evidence is largely preliminary.'}
  ],
  red:'Not applicable — there is no established microplastic-related clinical syndrome to screen for; discuss general concerns with a clinician.',
  refs:['WHO. Microplastics in drinking-water report.','Reviews on microplastics and health (emerging literature).'],
  related:['safe-water-sanitation','air-pollution-ncd','social-determinants']
},

{
  slug:'noise-and-sleep', cat:'Environment', title:'Noise Pollution and Sleep',
  read:'6 min', words:'1,000', evidence:'Moderate-strong', reviewed:'Apr 2026',
  dek:'Chronic noise is more than an annoyance — it disturbs sleep and is linked to cardiovascular stress. How to protect yourself.',
  tldr:{
    what:'How environmental noise affects sleep and health, and practical ways to reduce its impact.',
    today:'Reduce night-time noise where you sleep — earplugs, white noise, or moving the bed away from a noisy wall/window.',
    avoid:'Normalising disrupted sleep from traffic or neighbourhood noise as something you just tolerate.',
    consult:'Persistent insomnia, or hearing changes/tinnitus from loud noise exposure — seek assessment.'
  },
  body:[
    {h:'Noise reaches you even while asleep', p:[
      'The sleeping brain still processes sound, so environmental noise — traffic, aircraft, neighbours, machinery — can cause awakenings and lighter, more fragmented sleep, often without you fully remembering. Beyond sleep, chronic noise exposure is associated with stress responses and higher cardiovascular risk in population studies, making it a genuine <strong>environmental-health</strong> issue.'
    ]},
    {h:'Protecting your sleep environment', p:[
      'Practical steps: use earplugs or a white-noise source to mask intermittent sounds, position the bed away from the noisiest wall or window, use heavier curtains or soft furnishings to dampen sound, and keep windows closed on the noisy side at night where ventilation allows. Reducing your own evening noise and notifications helps too.'
    ]},
    {h:'Protecting hearing', p:[
      'Separately from sleep, loud recreational and occupational noise can damage hearing over time. Keep personal-audio volumes moderate, take breaks from loud environments, and use hearing protection around machinery or loud events.'
    ]}
  ],
  myths:[
    {m:'You get used to noise so it stops affecting you.', f:'You may stop noticing it, but it can still fragment sleep and raise stress responses.'},
    {m:'Noise only matters if it wakes you fully.', f:'Even sub-awakening disturbances reduce sleep quality.'}
  ],
  red:'New persistent tinnitus, hearing loss, or chronic insomnia despite a quiet environment — seek medical assessment.',
  refs:['WHO. Environmental noise guidelines.','Research on noise, sleep and cardiovascular risk (peer-reviewed).'],
  related:['sleep-preventive-medicine','air-pollution-ncd','social-determinants']
}
,

{
  slug:'apob-vs-ldl', cat:'Biomarkers', title:'ApoB vs LDL: What to Ask Your Doctor',
  read:'7 min', words:'1,150', evidence:'Moderate-strong', reviewed:'Jun 2026',
  dek:'Cholesterol reports can be confusing. A plain-English guide to LDL, ApoB and what the numbers mean for heart risk.',
  tldr:{
    what:'How LDL cholesterol and ApoB relate to cardiovascular risk, and how to read your lipid report sensibly.',
    today:'If you have a recent lipid profile, note your LDL; ask your clinician whether ApoB adds useful information for you.',
    avoid:'Fixating on a single number in isolation, or self-adjusting medication based on one reading.',
    consult:'Known high cholesterol, family history of early heart disease, diabetes — interpretation and targets must be individualised.'
  },
  body:[
    {h:'What these numbers measure', p:[
      '<strong>LDL cholesterol</strong> estimates the cholesterol carried in low-density lipoprotein particles, which contribute to plaque in artery walls. <strong>ApoB</strong> counts the actual number of atherogenic particles (each carries one ApoB molecule). Because risk relates to particle number, ApoB can sometimes refine risk assessment — particularly when triglycerides are high or LDL seems discordant with other markers.'
    ]},
    {h:'Why ApoB is discussed more now', p:[
      'In most people LDL and ApoB tell a similar story, but in some — especially with metabolic problems — they diverge, and ApoB may better reflect true risk. Many guidelines now mention ApoB as a useful secondary measure. It is not a magic number, and not everyone needs it; it is a reasonable question to raise with your clinician.'
    ]},
    {h:'Reading risk in context', p:[
      'No lipid value is interpreted alone. Your clinician weighs lipids alongside blood pressure, smoking, diabetes, age and family history to estimate overall cardiovascular risk and decide on lifestyle and, where needed, medication. The aim is the whole-risk picture, not one perfect number.'
    ]}
  ],
  myths:[
    {m:'A normal total cholesterol means your lipids are fine.', f:'Total cholesterol hides the LDL/HDL/triglyceride balance and particle number; the breakdown matters.'},
    {m:'ApoB is a gimmick.', f:'It’s a recognised measure of atherogenic particle number that can refine risk in some people.'}
  ],
  red:'Chest pain, breathlessness, or stroke symptoms are emergencies regardless of lipid numbers — call emergency services.',
  refs:['ESC/EAS dyslipidaemia guidelines.','Reviews on ApoB and cardiovascular risk (peer-reviewed).'],
  related:['lipids-and-heart','hba1c-explained','blood-pressure-basics']
},

{
  slug:'hba1c-explained', cat:'Biomarkers', title:'HbA1c: A Three-Month Window into Glucose',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'May 2026',
  dek:'One blood test that reflects your average glucose over months. What HbA1c is, what it isn’t, and how to use it.',
  tldr:{
    what:'How HbA1c reflects longer-term glucose exposure, and how it’s used to detect and monitor diabetes risk.',
    today:'If you’re over 30 or higher-risk and haven’t had it checked, consider asking about an HbA1c at your next visit.',
    avoid:'Treating a single value as a verdict, or panicking over a borderline result without context.',
    consult:'Abnormal HbA1c, symptoms of diabetes, pregnancy, or certain blood conditions that affect the test — discuss with a clinician.'
  },
  body:[
    {h:'What HbA1c measures', p:[
      'Glucose in the blood attaches to haemoglobin in red blood cells. Because those cells live around three months, <strong>HbA1c</strong> reflects your <strong>average glucose exposure over roughly the previous 2–3 months</strong> — a longer view than a single fasting glucose snapshot. It is widely used to help diagnose and monitor type 2 diabetes and prediabetes.'
    ]},
    {h:'Prediabetes is an opportunity', p:[
      'HbA1c can identify <strong>prediabetes</strong> — a stage where glucose is above normal but below the diabetes threshold. This is precisely when lifestyle change is most effective at preventing progression. Far from a sentence, a raised HbA1c is an early, actionable signal.'
    ]},
    {h:'Limits and context', p:[
      'HbA1c has caveats: certain conditions (anaemia, some haemoglobin variants, recent blood loss, pregnancy) can make it less accurate, and it does not capture day-to-day swings. It should be interpreted by a clinician alongside other tests and your circumstances — one borderline value is not a diagnosis.'
    ]}
  ],
  myths:[
    {m:'A single HbA1c gives a definite diagnosis.', f:'It’s interpreted in context and often repeated; some conditions affect its accuracy.'},
    {m:'Prediabetes means diabetes is inevitable.', f:'Lifestyle change at the prediabetes stage substantially reduces progression.'}
  ],
  red:'Symptoms of high glucose (excess thirst, urination, weight loss, blurred vision) — get assessed promptly rather than waiting for routine testing.',
  refs:['ADA/IDF standards on HbA1c and diagnosis.','ICMR guidelines on diabetes.'],
  related:['diabetes-prevention-india','waist-circumference','apob-vs-ldl']
},

{
  slug:'hrv-explained', cat:'Biomarkers', title:'HRV: Useful Trend or Overinterpreted Number?',
  read:'7 min', words:'1,150', evidence:'Emerging', reviewed:'May 2026',
  dek:'Wearables made heart-rate variability popular. What HRV reflects, how to use it wisely, and how not to obsess.',
  tldr:{
    what:'What heart-rate variability indicates, its real uses, and the limits of consumer HRV data.',
    today:'If you track HRV, watch your own multi-week trend, not single-day numbers or comparisons to others.',
    avoid:'Treating one low HRV reading as a medical alarm, or comparing your absolute value to other people.',
    consult:'Palpitations, fainting, an irregular pulse, or chest symptoms — these need clinical evaluation, not wearable interpretation.'
  },
  body:[
    {h:'What HRV reflects', p:[
      '<strong>Heart-rate variability</strong> is the variation in time between heartbeats, influenced by the autonomic nervous system. Higher HRV is broadly associated with recovery and parasympathetic activity; lower HRV can reflect stress, poor sleep, illness or hard training. It is a window into your nervous system’s state — but a noisy one.'
    ]},
    {h:'Trends, not single readings', p:[
      'HRV varies a lot day to day and is affected by sleep, alcohol, stress, hydration, illness and measurement conditions. <strong>Absolute values differ hugely between individuals</strong>, so comparing your number to someone else’s is meaningless. Its value, if any, is in <strong>your own trend over weeks</strong> — for example, a sustained drop alongside poor sleep or rising stress.'
    ]},
    {h:'Use it lightly', p:[
      'For most people HRV is an optional, soft signal — useful as a gentle nudge to prioritise recovery, not a precise health metric. Avoid letting a single low reading dictate your mood or decisions. Consumer devices are not diagnostic; genuine cardiac symptoms need a clinician, not an app.'
    ]}
  ],
  myths:[
    {m:'A higher HRV than your friend means you’re healthier.', f:'Absolute HRV varies enormously between people; only your own trend is meaningful.'},
    {m:'One low HRV reading signals a health problem.', f:'Daily HRV is noisy; look at sustained trends, and see a clinician for real symptoms.'}
  ],
  red:'Palpitations, fainting, chest pain, or a persistently irregular pulse — seek medical assessment; do not rely on a wearable.',
  refs:['Reviews on HRV and health/recovery (peer-reviewed).','Commentary on consumer wearable limitations.'],
  related:['vo2max-explained','sleep-preventive-medicine','stress-physiology']
},

{
  slug:'vo2max-explained', cat:'Biomarkers', title:'VO₂ Max: Cardiorespiratory Fitness in Plain English',
  read:'7 min', words:'1,150', evidence:'Strong (fitness–health link)', reviewed:'Apr 2026',
  dek:'One of the strongest predictors of long-term health — and very trainable. What VO₂ max means and how to improve it.',
  tldr:{
    what:'What VO₂ max measures, why cardiorespiratory fitness matters so much, and how to raise it.',
    today:'Add some aerobic activity — brisk walking, cycling, stairs — and, when ready, occasional faster intervals.',
    avoid:'Over-trusting the exact VO₂ max number from a wearable; treat it as a rough, trainable estimate.',
    consult:'Cardiac conditions, chest symptoms on exertion, or being very deconditioned — get clearance before vigorous training.'
  },
  body:[
    {h:'What it measures', p:[
      '<strong>VO₂ max</strong> is the maximum rate at which your body can use oxygen during intense exercise — a strong indicator of <strong>cardiorespiratory fitness</strong>. Across large studies, higher fitness is one of the most powerful predictors of lower mortality and better health, comparable to or exceeding many traditional risk factors.'
    ]},
    {h:'The good news: it’s trainable', p:[
      'Unlike some fixed traits, VO₂ max responds well to training at any age. A combination of regular aerobic activity and occasional higher-intensity efforts (intervals) improves it over weeks to months. For someone starting from low fitness, the gains — and the health benefit — are largest.'
    ]},
    {h:'Wearable estimates: useful but rough', p:[
      'Watches estimate VO₂ max from heart rate and pace; the absolute figure is approximate and can be off. As with HRV, the useful signal is your <strong>own trend</strong> over time and the simple fact that you are training the system. Don’t over-interpret a single number.'
    ]}
  ],
  myths:[
    {m:'VO₂ max is genetic and can’t be changed.', f:'Genetics set a range, but training meaningfully improves VO₂ max at any age.'},
    {m:'A wearable’s VO₂ max number is precise.', f:'It’s an estimate; use the trend, not the exact value.'}
  ],
  red:'Chest pain, severe breathlessness, dizziness or fainting during exertion — stop and seek medical assessment.',
  refs:['Studies on cardiorespiratory fitness and mortality (peer-reviewed).','Exercise physiology reviews on VO₂ max trainability.'],
  related:['hrv-explained','minimum-effective-dose-movement','strength-after-30']
},

{
  slug:'ferritin-b12-d', cat:'Biomarkers', title:'Ferritin, B12 and Vitamin D: When Numbers Need Context',
  read:'8 min', words:'1,300', evidence:'Moderate-strong', reviewed:'Apr 2026',
  dek:'Three commonly tested results that are easy to misread. What they mean, and why context beats reflexive supplementing.',
  tldr:{
    what:'How to interpret ferritin, vitamin B12 and vitamin D results sensibly, and avoid over- or under-reacting.',
    today:'If you have results, note them to discuss with a clinician rather than self-prescribing supplements.',
    avoid:'Reflexively megadosing supplements off a single borderline result, or ignoring genuinely low values.',
    consult:'Fatigue, low values, pregnancy, vegetarian/vegan diets, or symptoms of deficiency — interpretation and treatment should be individualised.'
  },
  body:[
    {h:'Ferritin and iron', p:[
      '<strong>Ferritin</strong> reflects the body’s iron stores, but it is also an inflammatory marker, so it can be falsely high during infection or inflammation. Low ferritin suggests iron deficiency (common, especially in menstruating women and some vegetarian diets), which can cause fatigue. Both low and high results need interpretation in context — and the <em>cause</em> of iron deficiency sometimes needs investigation, not just supplements.'
    ]},
    {h:'Vitamin B12', p:[
      'B12 is important for nerves and blood, and deficiency is more common in vegetarian and vegan diets, older adults, and some gut conditions. Symptoms can be subtle. Results need interpreting alongside diet and symptoms; treatment (diet, oral or injected B12) depends on the cause and severity, guided by a clinician.'
    ]},
    {h:'Vitamin D', p:[
      'Vitamin D supports bone health and is widely tested. Deficiency is common in many populations, including parts of India, due to limited sun exposure and other factors. However, routine testing of everyone and high-dose supplementation without indication is not always warranted. Sensible sun exposure, diet, and correcting genuine deficiency under guidance is the balanced approach — not reflexive megadosing.'
    ]}
  ],
  myths:[
    {m:'If a value is low, just take high-dose supplements.', f:'The cause matters; some deficiencies need investigation, and megadosing can cause harm.'},
    {m:'Everyone should routinely test and supplement these.', f:'Testing and treatment should be guided by risk, diet and symptoms, not done reflexively.'}
  ],
  red:'Severe fatigue, breathlessness, neurological symptoms (numbness, balance problems), or markedly abnormal results — seek medical evaluation.',
  refs:['Guidelines on iron, B12 and vitamin D testing/treatment.','ICMR-NIN nutrient guidance.'],
  related:['protein-without-supplements','womens-health-prevention','the-orthobiosis-plate']
},

{
  slug:'detox-claims', cat:'Hype Detector', title:'Health Hype Detector: Detox Claims',
  read:'6 min', words:'1,050', evidence:'Myth-busting', reviewed:'Jun 2026',
  dek:'“Detox” teas, cleanses and foot pads promise to flush toxins. Here’s how to think about the claim — and what actually protects you.',
  tldr:{
    what:'Why “detox” marketing is so persistent, what the evidence says, and the safer alternative.',
    today:'Skip the detox product; support your body’s own clearance with water, fibre, sleep and not smoking.',
    avoid:'Cleanses, detox teas (often laxatives), and “toxin-removal” devices — unproven and sometimes harmful.',
    consult:'Symptoms attributed to “toxins” (persistent fatigue, digestive issues) deserve a real medical assessment.'
  },
  body:[
    {h:'The claim and why it spreads', p:[
      '“Detox” products promise to rid the body of vaguely defined “toxins” for energy, weight loss or glowing skin. The idea is appealing — a quick reset after indulgence — and the marketing is emotionally powerful. But it rests on a misunderstanding of physiology: in healthy people, the <strong>liver, kidneys, gut, lungs and skin already clear waste continuously</strong>.'
    ]},
    {h:'What the evidence says', p:[
      'There is no good evidence that commercial detoxes or cleanses remove specific toxins or deliver lasting health benefits. Many “detox teas” are simply laxatives or diuretics, causing temporary water and bowel loss mistaken for results — and occasionally causing dehydration, electrolyte problems or harm. The named “toxins” are rarely specified or measured.'
    ]},
    {h:'The safer alternative', p:[
      'Support the body’s own systems: stay hydrated, eat enough fibre and plants, sleep well, limit alcohol, and don’t smoke. If you have genuine symptoms, the answer is medical assessment, not a cleanse. Real detoxification — for poisoning or overdose — is a medical emergency treated by professionals, not a supermarket product.'
    ]}
  ],
  myths:[
    {m:'Detox cleanses flush harmful toxins from your body.', f:'Healthy organs already do this; commercial detoxes lack evidence and can harm.'},
    {m:'Weight lost on a detox is fat.', f:'It’s mostly water and bowel content from laxative/diuretic effects, and returns quickly.'}
  ],
  red:'Persistent fatigue, digestive problems or other symptoms blamed on “toxins” — get a proper medical assessment rather than self-treating.',
  refs:['Critical reviews of detox/cleanse claims (peer-reviewed).','Regulatory warnings on detox products.'],
  related:['glucose-hacks','fatty-liver','ultra-processed-foods']
},

{
  slug:'glucose-hacks', cat:'Hype Detector', title:'Health Hype Detector: Glucose Hacks',
  read:'7 min', words:'1,200', evidence:'Myth-busting', reviewed:'May 2026',
  dek:'Continuous glucose monitors and “anti-spike” hacks are trending among people without diabetes. What’s useful and what’s overblown.',
  tldr:{
    what:'A measured look at glucose-spike claims and CGMs in people without diabetes.',
    today:'Apply the genuinely sound parts (balanced plates, movement after meals) without buying a monitor.',
    avoid:'Anxiety over every glucose “spike”, and treating normal post-meal rises as dangerous.',
    consult:'Diabetes, prediabetes, or symptoms of glucose problems — use monitoring and advice from a clinician, not social media.'
  },
  body:[
    {h:'The trend', p:[
      'Continuous glucose monitors (CGMs), designed for people with diabetes, are now marketed to healthy people, along with “hacks” to flatten glucose spikes — eating foods in a certain order, vinegar, walking after meals. Some underlying advice is reasonable; the framing often is not.'
    ]},
    {h:'What’s actually sound', p:[
      'Several popularised tips align with ordinary good advice: balanced meals with fibre and protein, not eating large amounts of refined carbohydrate alone, and <strong>moving after meals</strong> all genuinely blunt post-meal glucose. You do not need a monitor to do any of this — it is simply the Orthobiosis Plate and a post-meal walk.'
    ]},
    {h:'What’s overblown', p:[
      'In people <strong>without</strong> diabetes, normal post-meal glucose rises are exactly that — normal and expected. There is little evidence that obsessively flattening every spike improves health in non-diabetic people, and CGM data in this group is easily over-interpreted, sometimes fuelling food anxiety. For people with diabetes, CGMs are valuable tools used under medical guidance — a different situation entirely.'
    ]}
  ],
  myths:[
    {m:'Every glucose spike after eating is harmful.', f:'Post-meal rises are normal in people without diabetes; obsessing over them isn’t evidence-based.'},
    {m:'Healthy people need a CGM to eat well.', f:'The sound advice (balance, fibre, post-meal walks) needs no device.'}
  ],
  red:'Symptoms like excessive thirst, urination, unexplained weight loss, or known diabetes — seek clinical guidance rather than relying on consumer trends.',
  refs:['Commentary on CGM use in non-diabetic populations (peer-reviewed).','Diabetes association positions on CGM.'],
  related:['detox-claims','diabetes-prevention-india','hba1c-explained']
},

{
  slug:'heatwave-protection', cat:'Seasonal', title:'Heatwave Protection',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'Jun 2026',
  dek:'Heatwaves are a growing health threat. Practical protection — especially for older adults, children and outdoor workers.',
  tldr:{
    what:'How heat harms the body and concrete steps to stay safe during heatwaves.',
    today:'Plan hydration, shade and cooler indoor times; check on elderly relatives and neighbours.',
    avoid:'Strenuous activity in peak heat, sugary or alcoholic drinks for hydration, and leaving anyone in a parked vehicle.',
    consult:'Signs of heat exhaustion or heat stroke (see red flags) are medical emergencies.'
  },
  body:[
    {h:'Why heat is dangerous', p:[
      'In extreme heat the body struggles to cool itself, which can lead to dehydration, heat exhaustion and life-threatening <strong>heat stroke</strong>, and can worsen heart, kidney and other conditions. Risk is highest for older adults, infants and young children, pregnant women, outdoor workers, and people with chronic illness or on certain medications.'
    ]},
    {h:'Staying cool and hydrated', p:[
      'Drink water regularly before you feel thirsty; avoid sugary drinks and alcohol, which worsen dehydration. Stay in shade or cooler indoor spaces during peak hours (often late morning to mid-afternoon), use fans or cooling where available, wear light loose clothing, and take cool showers. Schedule any strenuous work or exercise for early morning or evening.'
    ]},
    {h:'Protecting the vulnerable', p:[
      'Check on elderly or isolated people daily during heatwaves. Never leave children, older people or pets in parked vehicles, where temperatures rise rapidly. Know the warning signs of heat illness and act fast — early cooling and fluids can prevent escalation.'
    ]}
  ],
  myths:[
    {m:'You only need to drink when you feel thirsty.', f:'Thirst lags behind dehydration in heat; drink regularly, ahead of thirst.'},
    {m:'A cold beer or sugary drink rehydrates you.', f:'Alcohol and very sugary drinks can worsen dehydration; water is best.'}
  ],
  red:'Heat stroke signs — high body temperature, confusion, no sweating or excessive sweating, fainting, seizures — are an emergency: cool the person and call emergency services immediately. Heat exhaustion (heavy sweating, weakness, nausea, headache) needs rest, shade and fluids.',
  refs:['WHO. Heat and health guidance.','NDMA/MoHFW heatwave action plans.'],
  related:['monsoon-prevention','air-pollution-ncd','elderly-fall-prevention']
},

{
  slug:'monsoon-prevention', cat:'Seasonal', title:'Monsoon Infection Prevention',
  read:'7 min', words:'1,150', evidence:'Strong', reviewed:'Jun 2026',
  dek:'The monsoon brings mosquito-borne and water-borne illness. A practical household checklist to lower the risk.',
  tldr:{
    what:'The main monsoon health risks — dengue, malaria, water-borne disease — and how to prevent them.',
    today:'Tip out or cover any standing water around your home; ensure drinking water is safe.',
    avoid:'Storing water uncovered, eating cut food left out in humidity, and ignoring early fever.',
    consult:'High fever, severe headache, bleeding, breathing difficulty, persistent vomiting, or dehydration — seek prompt care.'
  },
  body:[
    {h:'Mosquito-borne disease', p:[
      'Stagnant rainwater breeds mosquitoes that spread <strong>dengue, malaria and chikungunya</strong>. The single most effective household action is removing breeding sites: empty or cover water in coolers, pots, tyres, containers and rooftops weekly, and keep drains clear. Use protection — repellents, full-sleeved clothing, and nets or screens, especially for children and during the day for dengue-carrying mosquitoes.'
    ]},
    {h:'Water- and food-borne disease', p:[
      'Contaminated water and food rise in the monsoon, increasing diarrhoeal disease, typhoid, hepatitis A and cholera. Drink safe or treated water, store it covered, wash hands with soap, eat freshly cooked hot food, avoid cut fruit and street food left exposed in humidity, and wash produce in safe water.'
    ]},
    {h:'Other monsoon care', p:[
      'Keep feet dry and care for any wounds — people with diabetes should be especially vigilant about foot care in wet conditions. Watch for early fever and don’t dismiss it; dengue and other infections need timely assessment and hydration, and warning signs require urgent care.'
    ]}
  ],
  myths:[
    {m:'Dengue mosquitoes only bite at night.', f:'Aedes mosquitoes that spread dengue often bite during the day; daytime protection matters.'},
    {m:'Boiled-looking or clear water is always safe in monsoon.', f:'Contamination is invisible; use safe or properly treated water and keep it covered.'}
  ],
  red:'High fever with severe headache, pain behind the eyes, bleeding (gums, nose, skin), persistent vomiting, breathing difficulty, or signs of dehydration — seek urgent medical care.',
  refs:['National Vector Borne Disease Control Programme (NVBDCP).','WHO. Dengue and water-borne disease guidance.','FSSAI monsoon food-safety advice.'],
  related:['infectious-disease-prevention','safe-water-sanitation','heatwave-protection']
}

/*END*/];

export const INDEX = ARTICLES.map(a=>({slug:a.slug,cat:a.cat,title:a.title,dek:a.dek,read:a.read,evidence:a.evidence,reviewed:a.reviewed,words:a.words}));
export function getArticle(slug){ return ARTICLES.find(a=>a.slug===slug) || ARTICLES[0]; }
