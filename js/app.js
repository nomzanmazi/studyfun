    const questions = [
      { q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter"], answer: 1 },
      { q: "What is 9 × 7?", options: ["63", "56", "72"], answer: 0 },
      { q: "Which word is a synonym of 'happy'?", options: ["Tired", "Joyful", "Angry"], answer: 1 },
      { q: "What do plants use to make food?", options: ["Moonlight", "Sunlight", "Sand"], answer: 1 },
      { q: "Which shape has three sides?", options: ["Square", "Circle", "Triangle"], answer: 2 }
    ];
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
