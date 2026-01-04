let chart;

// Section navigation
function showSection(id){
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Slider values live
["age","smoking","alcohol","pain"].forEach(id=>{
  const input=document.getElementById(id);
  const span=document.getElementById(id+"Val");
  input.addEventListener("input",()=>span.innerText=input.value);
});

// ===== PREDICT =====
function predict(){
  const name=document.getElementById("name").value || "Patient";
  const age=+document.getElementById("age").value;
  const s=+document.getElementById("smoking").value;
  const a=+document.getElementById("alcohol").value;
  const p=+document.getElementById("pain").value;

  let risk=Math.min(100, Math.round(age*0.3+s*5+a*3+p*4));
  document.getElementById("scoreText").innerText=risk+"% Risk Score";

  if(chart) chart.destroy();
  chart=new Chart(document.getElementById("riskChart"),{
    type:"doughnut",
    data:{labels:["Risk","Safe"], datasets:[{data:[risk,100-risk],backgroundColor:["#ff4d6d","#4dd599"]}]},
    options:{cutout:"65%"}
  });

  const meaning=document.getElementById("riskMeaning");
  const factors=document.getElementById("riskFactors");
  const steps=document.getElementById("riskSteps");

  factors.innerHTML=""; steps.innerHTML="";
  if(risk>60){
    meaning.innerText="High lung cancer risk detected.";
    if(s>5) factors.innerHTML+="<li>Smoking</li>";
    if(a>5) factors.innerHTML+="<li>Alcohol</li>";
    if(p>4) factors.innerHTML+="<li>Chest pain</li>";
    if(age>50) factors.innerHTML+="<li>Age factor</li>";
    steps.innerHTML="<li>Consult a doctor</li><li>Quit smoking</li><li>Medical screening</li>";
  } else{
    meaning.innerText="Low risk. Maintain healthy habits.";
    steps.innerHTML="<li>Avoid smoking</li><li>Exercise regularly</li>";
  }

  document.getElementById("rName").innerText=name;
  document.getElementById("rRisk").innerText=risk>60?"High Risk":"Low Risk";
  document.getElementById("rSummary").innerText=meaning.innerText;
}

// ===== GAMES =====
function quiz(correct){document.getElementById("quizResult").innerText=correct?"✅ Correct!":"❌ Try again!";}
function myth(correct){document.getElementById("mythResult").innerText=correct?"✅ Correct!":"❌ Incorrect!";}
function simulate(){const smoking=document.getElementById("smoking");smoking.value=Math.max(0,smoking.value-3);document.getElementById("smokingVal").innerText=smoking.value;predict();document.getElementById("simResult").innerText="Risk reduced by healthy choice!";}

// ===== LUNG HEALTH SCORE GAME =====
function healthScore(){
  let score=100;
  if(document.getElementById("gSmoke").checked) score-=40;
  if(document.getElementById("gPollution").checked) score-=20;
  if(document.getElementById("gExercise").checked) score+=10;
  if(document.getElementById("gMask").checked) score+=10;
  let msg=`🫁 Lung Health Score: ${score}/100<br>`;
  if(score<50) msg+="⚠️ Poor lung health. Lifestyle changes strongly advised.";
  else if(score<80) msg+="🙂 Moderate lung health. Improvements recommended.";
  else msg+="✅ Excellent lung health. Keep it up!";
  document.getElementById("healthScoreResult").innerHTML=msg;
}

// ===== SYMPTOM CHECKER =====
function checkSymptoms(){
  let count=0;
  ["sCough","sPain","sBreath","sFatigue"].forEach(id=>{if(document.getElementById(id).checked) count++;});
  let result="";
  if(count>=3) result="🚨 Multiple symptoms detected. Consult a doctor.";
  else if(count===2) result="⚠️ Mild risk. Monitor symptoms closely.";
  else result="✅ Low risk symptoms.";
  document.getElementById("symptomResult").innerText=result;
}

// ===== DAILY CHALLENGE =====
const challenges=["🚭 Avoid smoking for 24 hours","🏃 Walk for 20 minutes","😷 Wear a mask outdoors","🥗 Eat antioxidant-rich food","💧 Drink 8 glasses of water"];
function newChallenge(){const c=challenges[Math.floor(Math.random()*challenges.length)];document.getElementById("challengeText").innerText=c;}

// ===== TRUE/FALSE RAPID FIRE =====
function tf(correct){document.getElementById("tfResult").innerText=correct?"✅ Correct!":"❌ Incorrect!";}
