    const questions = [
      { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter"], answer: 1 },
      { q: "What is 9 × 7?", options: ["63", "56", "72"], answer: 0 },
      { q: "Which word is a synonym of 'happy'?", options: ["Tired", "Joyful", "Angry"], answer: 1 },
      { q: "What do plants use to make food?", options: ["Moonlight", "Sunlight", "Sand"], answer: 1 },
      { q: "Which shape has three sides?", options: ["Square", "Circle", "Triangle"], answer: 2 }
    ];

    questions.push(
      { q: "What is 125 + 75?", options: ["190", "200", "210"], answer: 1 },
      { q: "Which part of a plant takes in water from the soil?", options: ["Roots", "Flowers", "Leaves"], answer: 0 },
      { q: "Which word is the opposite of 'ancient'?", options: ["Old", "Modern", "Historic"], answer: 1 },
      { q: "What is half of 48?", options: ["22", "24", "26"], answer: 1 },
      { q: "Which force pulls objects towards Earth?", options: ["Gravity", "Sound", "Light"], answer: 0 },
      { q: "Which sentence is written as a question?", options: ["I like reading.", "Where is my book?", "The book is blue."], answer: 1 },
      { q: "How many minutes are in 2 hours?", options: ["100", "120", "140"], answer: 1 },
      { q: "Which material can be recycled to make new paper?", options: ["Used paper", "Food scraps", "Wet paint"], answer: 0 },
      { q: "What is the next number: 3, 6, 12, 24, ...?", options: ["30", "36", "48"], answer: 2 },
      { q: "Which punctuation mark ends an exclamation?", options: ["!", "?", ","], answer: 0 }
    );

    let currentQuestion = 0;
    let score = 0;
    let answered = false;
    const modal = document.getElementById("quizModal");
    const progress = document.getElementById("modalProgress");
    const questionText = document.getElementById("questionText");
    const options = document.getElementById("options");

    function renderQuestion() {
      answered = false;
      progress.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
      questionText.textContent = `${currentQuestion + 1}. ${questions[currentQuestion].q}`;
      options.innerHTML = "";
      questions[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => chooseAnswer(index, button));
        options.appendChild(button);
      });
    }
    function chooseAnswer(index, button) {
      if (answered) return;
      answered = true;
      const correct = questions[currentQuestion].answer;
      if (index === correct) { score++; button.classList.add("correct"); }
      else {
        button.classList.add("wrong");
        options.children[correct].classList.add("correct");
      }
      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) renderQuestion();
        else showResult();
      }, 700);
    }
    function showResult() {
      progress.style.width = "100%";
      questionText.textContent = `You scored ${score} out of ${questions.length}!`;
      options.innerHTML = `<button class="primary-button" id="playAgain" style="width:100%">Play again</button>`;
      document.getElementById("playAgain").addEventListener("click", openQuiz);
      const streak = document.getElementById("streakCount");
      streak.textContent = String(Number(streak.textContent) + (score >= 4 ? 1 : 0));
      localStorage.setItem("studyfun-best-score", String(Math.max(score, Number(localStorage.getItem("studyfun-best-score") || 0))));
    }
    function openQuiz() {
      currentQuestion = 0; score = 0;
      modal.classList.add("open");
      renderQuestion();
      document.getElementById("closeQuiz").focus();
    }
    function closeQuiz() { modal.classList.remove("open"); }
    document.getElementById("openQuiz").addEventListener("click", openQuiz);
    document.getElementById("startLearning").addEventListener("click", openQuiz);
    document.getElementById("exploreGames").addEventListener("click", () => document.getElementById("games").scrollIntoView());
    document.getElementById("closeQuiz").addEventListener("click", closeQuiz);
    modal.addEventListener("click", event => { if (event.target === modal) closeQuiz(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeQuiz(); });
    document.getElementById("menuButton").addEventListener("click", event => {
      const links = document.getElementById("navLinks");
      const open = links.classList.toggle("mobile-open");
      event.currentTarget.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
      document.getElementById("navLinks").classList.remove("mobile-open");
      document.getElementById("menuButton").setAttribute("aria-expanded", "false");
    }));

/* Phase 2: playable learning adventure worlds */
const adventureSets={
 pirate:{title:"🏴‍☠️ Pirate Island",intro:"Ahoy, explorer! Solve five treasure clues to find the captain's golden chest.",missions:[
 {topic:"Treasure maths",q:"You find 12 gold coins and then 8 more. How many coins do you have?",options:["18","20","22"],answer:1,explain:"12 + 8 = 20 gold coins!"},
 {topic:"Number patterns",q:"Complete the treasure pattern: 5, 10, 15, __.",options:["18","20","25"],answer:1,explain:"We add 5 each time. The next number is 20."},
 {topic:"Shapes",q:"A treasure map marks a triangle. How many sides does it have?",options:["3","4","5"],answer:0,explain:"A triangle has 3 sides."},
 {topic:"Logic puzzle",q:"The key is in the box, not under it. Where should you look?",options:["Under the box","Inside the box","In the sea"],answer:1,explain:"Read the clue carefully: the key is inside the box."},
 {topic:"Treasure sharing",q:"Share 15 gems equally between 3 pirates. How many gems each?",options:["4","5","6"],answer:1,explain:"15 divided by 3 is 5 gems each."}
 ]},
 space:{title:"🚀 Space Explorers",intro:"Blast off! Answer five discovery questions as you explore planets and our world.",missions:[
 {topic:"Our solar system",q:"Which planet is famous for its beautiful rings?",options:["Saturn","Mercury","Earth"],answer:0,explain:"Saturn is famous for its bright rings."},
 {topic:"Our planet",q:"What covers most of Earth's surface?",options:["Forests","Water","Deserts"],answer:1,explain:"Water covers about 71% of Earth's surface."},
 {topic:"Space science",q:"What gives Earth light and warmth during the day?",options:["The Moon","The Sun","Mars"],answer:1,explain:"The Sun is our star and gives us light and warmth."},
 {topic:"Geography",q:"What is the name of the continent where South Africa is?",options:["Asia","Africa","Europe"],answer:1,explain:"South Africa is at the southern tip of Africa."},
 {topic:"Nature discovery",q:"Which of these is a natural satellite of Earth?",options:["The Moon","The Sun","Jupiter"],answer:0,explain:"The Moon travels around Earth."}
 ]}
};

adventureSets.superhero={title:"🦸 Superhero Academy",intro:"Everyday heroes use kindness, courage and teamwork. Complete your training!",missions:[
 {topic:"Kindness power",q:"A classmate is sitting alone. What is a kind thing to do?",options:["Invite them to join you","Laugh at them","Ignore them"],answer:0,explain:"Including others helps everyone feel welcome."},
 {topic:"Teamwork",q:"Your team has different ideas. What should you do?",options:["Listen and work together","Shout the loudest","Give up"],answer:0,explain:"Listening helps a team find a good solution."},
 {topic:"Problem solving",q:"You make a mistake while learning. What is the brave choice?",options:["Never try again","Learn from it and try again","Blame a friend"],answer:1,explain:"Mistakes help our brains learn and grow."}
]};
adventureSets.ocean={title:"🐬 Underwater Kingdom",intro:"Dive beneath the waves and discover amazing ocean life!",missions:[
 {topic:"Sea life",q:"Which animal is a mammal that lives in the ocean?",options:["Dolphin","Shark","Octopus"],answer:0,explain:"Dolphins breathe air and feed their babies milk."},
 {topic:"Ocean habitats",q:"What is a coral reef?",options:["A type of cloud","A busy underwater habitat","A mountain"],answer:1,explain:"Coral reefs are homes for many ocean creatures."},
 {topic:"Ocean protection",q:"What should you do with plastic litter at the beach?",options:["Leave it in the sand","Throw it into the sea","Put it in the correct bin"],answer:2,explain:"Keeping plastic out of the ocean protects sea animals."}
]};
adventureSets.robot={title:"🤖 Robot & Technology City",intro:"Power up your thinking and discover how technology works!",missions:[
 {topic:"Coding basics",q:"A sequence is...",options:["A set of steps in order","A kind of battery","A screen colour"],answer:0,explain:"Computers follow instructions in a particular order."},
 {topic:"Robotics",q:"What does a robot need to follow a task?",options:["Instructions","A sandwich","A school bag"],answer:0,explain:"Robots use instructions or programs to do tasks."},
 {topic:"Smart technology",q:"Which is a safe way to use a computer?",options:["Share your password","Ask a trusted adult if unsure","Click every pop-up"],answer:1,explain:"A trusted adult can help you stay safe online."}
]};
adventureSets.nature={title:"🦒 Nature & Discovery",intro:"Explore the living world and learn how to care for our planet!",missions:[
 {topic:"Wildlife",q:"Which animal is native to Africa?",options:["Giraffe","Kangaroo","Polar bear"],answer:0,explain:"Giraffes live naturally in parts of Africa."},
 {topic:"Plants",q:"What do most plants need to grow?",options:["Plastic and paint","Sunlight and water","Only darkness"],answer:1,explain:"Plants need sunlight, water and nutrients to grow."},
 {topic:"Conservation",q:"Why should we protect forests?",options:["They are homes for wildlife","They make litter","They stop all rain"],answer:0,explain:"Forests provide habitats for many plants and animals."}
]};
let activeAdventure=null,activeAdventureKey="",adventureIndex=0,adventureScore=0,adventureLocked=false;
const adventureModal=document.getElementById("adventureModal");
const adventureTitle=document.getElementById("adventureTitle");
const adventureIntro=document.getElementById("adventureIntro");
const adventureProgress=document.getElementById("adventureProgress");
const adventureTopic=document.getElementById("adventureTopic");
const adventureQuestion=document.getElementById("adventureQuestion");
const adventureOptions=document.getElementById("adventureOptions");
const adventureFeedback=document.getElementById("adventureFeedback");
function openAdventure(name){
 activeAdventure=adventureSets[name];if(!activeAdventure)return;
 activeAdventureKey=name;
 adventureIndex=0;adventureScore=0;adventureTitle.textContent=activeAdventure.title;
 adventureIntro.textContent=activeAdventure.intro;adventureModal.classList.add("open");
 renderAdventureMission();document.getElementById("closeAdventure").focus();
}
function renderAdventureMission(){
 adventureLocked=false;const mission=activeAdventure.missions[adventureIndex];
 adventureProgress.style.width=`${(adventureIndex/activeAdventure.missions.length)*100}%`;
 adventureTopic.textContent=mission.topic;adventureQuestion.textContent=`${adventureIndex+1}. ${mission.q}`;
 adventureFeedback.textContent="";adventureOptions.innerHTML="";
 mission.options.forEach((answer,index)=>{
  const button=document.createElement("button");button.className="quiz-option";button.textContent=answer;
  button.addEventListener("click",()=>chooseAdventureAnswer(index,button));adventureOptions.appendChild(button);
 });
}
function chooseAdventureAnswer(index,button){
 if(adventureLocked)return;adventureLocked=true;const mission=activeAdventure.missions[adventureIndex];
 if(index===mission.answer){adventureScore++;button.classList.add("correct");adventureFeedback.textContent="⭐ Brilliant! "+mission.explain;}
 else{button.classList.add("wrong");adventureOptions.children[mission.answer].classList.add("correct");adventureFeedback.textContent="Good try! "+mission.explain;}
 window.setTimeout(()=>{adventureIndex++;if(adventureIndex<activeAdventure.missions.length)renderAdventureMission();else showAdventureResult();},1100);
}
function loadLearnerProgress(){
 try{return JSON.parse(localStorage.getItem("studyfun-learner-progress")||'{"completed":[],"bestStars":{}}');}
 catch(error){return {completed:[],bestStars:{}};}
}
function saveLearnerProgress(data){
 try{localStorage.setItem("studyfun-learner-progress",JSON.stringify(data));}catch(error){}
}
function updateProgressDisplay(){
 const data=loadLearnerProgress();
 const completed=Array.isArray(data.completed)?data.completed:[];
 const bestStars=data.bestStars||{};
 const stars=Object.values(bestStars).reduce((sum,value)=>sum+Number(value||0),0);
 document.getElementById("progressWorlds").textContent=String(completed.length);
 document.getElementById("progressStars").textContent=String(stars);
 const achievements=[
  {label:"🌱 First Explorer",unlocked:completed.length>=1},
  {label:"🧭 World Traveller",unlocked:completed.length>=3},
  {label:"🏆 Six-World Champion",unlocked:completed.length>=6}
 ];
 document.getElementById("achievementList").innerHTML=achievements.map(item=>`<span class="achievement ${item.unlocked?"":"locked"}">${item.label}</span>`).join("");
}
function saveAdventureProgress(){
 const data=loadLearnerProgress();
 if(!Array.isArray(data.completed))data.completed=[];
 if(!data.bestStars)data.bestStars={};
 if(!data.completed.includes(activeAdventureKey))data.completed.push(activeAdventureKey);
 const total=activeAdventure.missions.length;
 const earned=adventureScore>=total-1?3:adventureScore>=Math.ceil(total/2)?2:1;
 data.bestStars[activeAdventureKey]=Math.max(Number(data.bestStars[activeAdventureKey]||0),earned);
 saveLearnerProgress(data);updateProgressDisplay();
}
function showAdventureResult(){
 adventureProgress.style.width="100%";const total=activeAdventure.missions.length;
 saveAdventureProgress();
 const earned=adventureScore>=total-1?3:adventureScore>=Math.ceil(total/2)?2:1;
 const stars="⭐".repeat(earned);
 adventureQuestion.textContent="";adventureTopic.textContent="Mission complete";adventureFeedback.textContent="";
 adventureOptions.innerHTML=`<div class="adventure-result"><div class="result-emoji">${adventureScore===total?"🏆":"🎉"}</div><h3>${stars}</h3><p>You answered <strong>${adventureScore} out of ${total}</strong> correctly!</p><p>${adventureScore===total?"Amazing explorer! You mastered every clue.":"Great effort! Every mission helps your brain grow."}</p><button class="primary-button" id="replayAdventure" style="width:100%;margin-top:12px">Play again</button></div>`;
 document.getElementById("replayAdventure").addEventListener("click",()=>{adventureIndex=0;adventureScore=0;renderAdventureMission();});
}
function closeAdventure(){adventureModal.classList.remove("open");}
document.querySelectorAll("[data-adventure]").forEach(button=>button.addEventListener("click",()=>openAdventure(button.dataset.adventure)));
document.getElementById("closeAdventure").addEventListener("click",closeAdventure);
adventureModal.addEventListener("click",event=>{if(event.target===adventureModal)closeAdventure();});

/* Save age and language preferences locally; no learner account or server is used. */
const learnerAge=document.getElementById("learnerAge");
const learningLanguage=document.getElementById("learningLanguage");
try{
 learnerAge.value=localStorage.getItem("studyfun-learner-age")||"";
 learningLanguage.value=localStorage.getItem("studyfun-language")||"en";
}catch(error){}
learnerAge.addEventListener("change",()=>{try{localStorage.setItem("studyfun-learner-age",learnerAge.value);}catch(error){}});
learningLanguage.addEventListener("change",()=>{try{localStorage.setItem("studyfun-language",learningLanguage.value);}catch(error){}});
updateProgressDisplay();


/* Friendly character reactions: the learning crew is interactive, not decorative. */
const mascotMessages={
 fox:"Hi, explorer! I'm Zuri. Let's solve something clever!",
 lion:"Roar-some work starts with courage! I'm Leo. You can do it!",
 panda:"Hey friend! I'm Pippa. Every little step is a big win!"
};
document.querySelectorAll("[data-mascot]").forEach(character=>{
 character.addEventListener("click",()=>{
  document.querySelectorAll("[data-mascot]").forEach(item=>item.setAttribute("aria-pressed",String(item===character)));
  const speech=document.getElementById("mascotSpeech");
  speech.textContent=mascotMessages[character.dataset.mascot]||"Let's learn and play!";
  speech.classList.remove("mascot-speech");void speech.offsetWidth;speech.classList.add("mascot-speech");
 });
});

document.querySelectorAll("[data-quickgame]").forEach(button=>button.addEventListener("click",openQuiz));


/* Extended learning journeys: 12 missions per world, grouped into 3 stages. */
adventureSets.pirate.missions.push(
 {topic:"Multiplication cave",q:"There are 4 rows of 6 treasure coins. How many coins are there?",options:["20","24","28"],answer:1,explain:"4 groups of 6 make 24."},
 {topic:"Fractions",q:"You split a pizza into 4 equal slices and eat 1. What fraction did you eat?",options:["One quarter","One half","Three quarters"],answer:0,explain:"One of four equal parts is one quarter."},
 {topic:"Money maths",q:"A map costs R18 and a compass costs R12. What is the total?",options:["R28","R30","R32"],answer:1,explain:"R18 + R12 = R30."},
 {topic:"Direction challenge",q:"You face north and turn right. Which direction are you facing?",options:["West","East","South"],answer:1,explain:"A right turn from north points east."},
 {topic:"Division",q:"24 gold coins are shared equally by 4 pirates. How many does each get?",options:["5","6","8"],answer:1,explain:"24 ÷ 4 = 6."},
 {topic:"Word problem",q:"The crew has 35 supplies and uses 9. How many remain?",options:["24","26","27"],answer:1,explain:"35 − 9 = 26 supplies remain."},
 {topic:"Final treasure code",q:"Solve the code: (5 × 3) + 7.",options:["20","22","25"],answer:1,explain:"5 × 3 = 15, then 15 + 7 = 22."}
);
adventureSets.space.missions.push(
 {topic:"Planet facts",q:"Which planet is closest to the Sun?",options:["Mercury","Neptune","Earth"],answer:0,explain:"Mercury is the closest planet to the Sun."},
 {topic:"Moon phases",q:"What do we call the Moon when its whole face looks bright?",options:["New Moon","Full Moon","Half Moon"],answer:1,explain:"A full Moon appears as a bright round disc."},
 {topic:"Space maths",q:"A rocket travels 120 km in one hour. How far in 3 hours at the same speed?",options:["240 km","360 km","420 km"],answer:1,explain:"120 × 3 = 360 km."},
 {topic:"Earth science",q:"What causes day and night on Earth?",options:["Earth spinning","The Moon spinning","Clouds moving"],answer:0,explain:"Earth rotates once about every 24 hours."},
 {topic:"Continents",q:"Which is the largest continent?",options:["Africa","Asia","Europe"],answer:1,explain:"Asia is the largest continent by area."},
 {topic:"Weather",q:"Which instrument measures temperature?",options:["Thermometer","Ruler","Compass"],answer:0,explain:"A thermometer measures how hot or cold something is."},
 {topic:"Final space mission",q:"An astronaut sees 8 stars in each of 7 groups. How many stars?",options:["54","56","64"],answer:1,explain:"8 × 7 = 56 stars."}
);
adventureSets.superhero.missions.push(
 {topic:"Confidence power",q:"You find a task difficult. What is a helpful thought?",options:["I can learn step by step","I must be perfect","I should stop trying"],answer:0,explain:"A growth mindset reminds us that skills improve with practice."},
 {topic:"Healthy choices",q:"Which habit helps your body and brain?",options:["Getting enough sleep","Skipping breakfast every day","Never taking breaks"],answer:0,explain:"Sleep helps your body rest and your brain learn."},
 {topic:"Friendship",q:"A friend tells you a problem. What should you do first?",options:["Listen kindly","Interrupt them","Tell everyone"],answer:0,explain:"Listening shows care and respect."},
 {topic:"Courage",q:"You see someone being treated unfairly. What is a safe response?",options:["Join in","Get help from a trusted adult","Ignore danger"],answer:1,explain:"A trusted adult can help keep everyone safe."},
 {topic:"Goal setting",q:"Which is the best first step towards a big goal?",options:["Make a small plan","Wait and hope","Try to do everything at once"],answer:0,explain:"Small steps make big goals easier to reach."},
 {topic:"Team challenge",q:"Your team disagrees. What helps you decide fairly?",options:["Take turns explaining ideas","Let one person decide always","Stop listening"],answer:0,explain:"Respectful discussion helps teams find solutions."},
 {topic:"Hero finale",q:"What makes someone a real everyday hero?",options:["Helping others and making thoughtful choices","Being better than everyone","Never making mistakes"],answer:0,explain:"Kindness, courage and responsibility are everyday superpowers."},
 {topic:"Resilience",q:"After a disappointing result, what can you do?",options:["Review and practise","Give up forever","Blame someone"],answer:0,explain:"Reflecting and practising helps you improve."},
 {topic:"Self-belief",q:"Which sentence shows positive self-talk?",options:["I cannot learn this","I am learning and getting better","Everyone else is smarter"],answer:1,explain:"Positive self-talk encourages effort and confidence."}
);
adventureSets.ocean.missions.push(
 {topic:"Ocean food chains",q:"Which tiny organisms are an important food source for many sea animals?",options:["Plankton","Pebbles","Plastic"],answer:0,explain:"Plankton supports many ocean food webs."},
 {topic:"Marine mammals",q:"How do dolphins breathe?",options:["Through lungs at the surface","Through fish gills","Through their tails"],answer:0,explain:"Dolphins are mammals and breathe air through a blowhole."},
 {topic:"Ocean zones",q:"Which ocean area receives the most sunlight?",options:["Sunlit zone near the surface","Deep ocean floor","Underwater caves"],answer:0,explain:"Sunlight reaches the upper ocean zone."},
 {topic:"Protect sea life",q:"Why are reusable water bottles helpful?",options:["They can reduce single-use plastic","They make more litter","They pollute rivers"],answer:0,explain:"Reusable bottles help reduce disposable plastic waste."},
 {topic:"Coastal habitats",q:"Which habitat can protect coastlines and provide homes for fish?",options:["Mangrove forest","Car park","Shopping centre"],answer:0,explain:"Mangroves shelter wildlife and help protect shorelines."},
 {topic:"Water cycle",q:"What is evaporation?",options:["Liquid water changing into vapour","Ice turning into rock","Rain falling from clouds"],answer:0,explain:"Heat changes liquid water into water vapour."},
 {topic:"Ocean maths",q:"A diver sees 9 fish, then 8 more. How many fish?",options:["16","17","18"],answer:1,explain:"9 + 8 = 17 fish."},
 {topic:"Sea turtle safety",q:"What should you do if you see a nesting sea turtle?",options:["Keep your distance and tell an adult","Touch the eggs","Shine a bright light at it"],answer:0,explain:"Wild animals need space; follow local conservation guidance."},
 {topic:"Ocean finale",q:"Which action best protects ocean animals?",options:["Keep rubbish out of drains and waterways","Leave fishing line on the beach","Pour chemicals into storm drains"],answer:0,explain:"Preventing pollution protects ocean habitats."}
);
adventureSets.robot.missions.push(
 {topic:"Algorithms",q:"An algorithm is...",options:["A clear set of steps to solve a problem","A type of screen","A computer snack"],answer:0,explain:"Algorithms are ordered instructions for completing tasks."},
 {topic:"Debugging",q:"What does debugging mean?",options:["Finding and fixing mistakes in code","Turning off every computer","Drawing a robot"],answer:0,explain:"Debugging helps a program work as intended."},
 {topic:"Patterns",q:"What comes next: circle, square, circle, square, ...?",options:["Triangle","Circle","Star"],answer:1,explain:"The pattern alternates circle, square."},
 {topic:"Inputs and outputs",q:"A keyboard is mainly used to...",options:["Enter information","Print paper","Play sound"],answer:0,explain:"A keyboard is an input device."},
 {topic:"Online safety",q:"A stranger online asks for your home address. What should you do?",options:["Keep it private and tell a trusted adult","Send it quickly","Post it publicly"],answer:0,explain:"Never share private information with strangers online."},
 {topic:"Machines",q:"Which simple machine is a ramp?",options:["Inclined plane","Pulley","Wheel and axle"],answer:0,explain:"A ramp is an inclined plane that makes moving objects easier."},
 {topic:"Coding logic",q:"If a robot repeats an instruction 4 times, this is called a...",options:["Loop","Battery","Wallpaper"],answer:0,explain:"A loop repeats a set of instructions."},
 {topic:"Technology maths",q:"A robot has 3 wheels. How many wheels do 5 robots have?",options:["8","15","20"],answer:1,explain:"3 × 5 = 15 wheels."},
 {topic:"Robot finale",q:"What should you do before trusting information from a website?",options:["Check it with a trusted source or adult","Believe every headline","Share it immediately"],answer:0,explain:"Checking information helps you spot mistakes and misinformation."}
);
adventureSets.nature.missions.push(
 {topic:"Habitats",q:"What is a habitat?",options:["A place where an organism lives","A type of weather","A kind of rock"],answer:0,explain:"A habitat provides the conditions living things need."},
 {topic:"Food chains",q:"Which living thing usually starts a food chain by making its own food?",options:["A green plant","A lion","A mushroom"],answer:0,explain:"Plants use sunlight to make food."},
 {topic:"Weather and climate",q:"Which tool measures rainfall?",options:["Rain gauge","Thermometer","Compass"],answer:0,explain:"A rain gauge collects and measures rainfall."},
 {topic:"Animal adaptations",q:"Why does a giraffe have a long neck?",options:["It can reach leaves high in trees","It can breathe underwater","It can fly"],answer:0,explain:"A long neck helps giraffes reach food in tall trees."},
 {topic:"Reduce and reuse",q:"Which is an example of reusing?",options:["Using a jar again for storage","Throwing every jar away","Buying a new jar each day"],answer:0,explain:"Reusing an item gives it another purpose."},
 {topic:"Water conservation",q:"Which action saves water?",options:["Turn off the tap while brushing teeth","Leave taps running","Wash one item at a time under a running tap"],answer:0,explain:"Turning off taps when not needed saves water."},
 {topic:"South African wildlife",q:"Which animal is one of Africa's Big Five?",options:["Elephant","Penguin","Dolphin"],answer:0,explain:"The elephant is one of the Big Five."},
 {topic:"Plant science",q:"What is the process called when plants make food using sunlight?",options:["Photosynthesis","Evaporation","Digestion"],answer:0,explain:"Photosynthesis uses light energy to make sugars."},
 {topic:"Nature finale",q:"A habitat is damaged. Which action can help wildlife?",options:["Restore native plants and protect the area","Leave more litter","Remove all trees"],answer:0,explain:"Healthy native habitats support local wildlife."}
);
/* Show stage, mission count and a clear sense of progress throughout each journey. */
const originalRenderAdventureMission=renderAdventureMission;
renderAdventureMission=function(){
 originalRenderAdventureMission();
 const stage=Math.floor(adventureIndex/4)+1;
 const stageNames=["Learn","Practise","Master"];
 adventureTopic.textContent=stageNames[stage-1]+" • Stage "+stage+" of 3 • Mission "+(adventureIndex+1)+" of "+activeAdventure.missions.length;
 adventureIntro.textContent=activeAdventure.intro+" Keep going — each stage unlocks a tougher challenge!";
};

