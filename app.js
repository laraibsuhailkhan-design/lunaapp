if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}

let chart;

function login(){
  const name=document.getElementById("username").value;
  if(!name) return alert("Enter name");

  localStorage.setItem("user",name);
  showApp();
}

function showApp(){
  const user=localStorage.getItem("user");
  if(user){
    document.getElementById("loginScreen").style.display="none";
    document.getElementById("appScreen").style.display="block";
    document.getElementById("welcomeText").innerText="Hello "+user+" 🌸";
    loadData();
  }
}

function switchView(id){
  document.querySelectorAll(".view").forEach(v=>v.style.display="none");
  document.getElementById(id).style.display="block";
  if(id==="calendarView") generateCalendar();
  if(id==="analyticsView") generateChart();
}

function saveData(){
  localStorage.setItem("lastPeriod",document.getElementById("lastPeriod").value);
  localStorage.setItem("cycleLength",document.getElementById("cycleLength").value);
  localStorage.setItem("periodLength",document.getElementById("periodLength").value);
  loadData();
}

function loadData(){
  const last=localStorage.getItem("lastPeriod");
  const cycle=parseInt(localStorage.getItem("cycleLength"))||28;
  const period=parseInt(localStorage.getItem("periodLength"))||5;

  if(last) document.getElementById("lastPeriod").value=last;
  document.getElementById("cycleLength").value=cycle;
  document.getElementById("periodLength").value=period;

  if(last) drawRing(last,cycle);
}

function drawRing(last,cycle){
  const today=new Date();
  const lastDate=new Date(last);
  const diff=Math.floor((today-lastDate)/(1000*60*60*24));
  const day=(diff%cycle)+1;
  const daysLeft=cycle-day;

  const canvas=document.getElementById("cycleRing");
  const ctx=canvas.getContext("2d");
  const center=125;
  const radius=90;

  ctx.clearRect(0,0,250,250);

  ctx.beginPath();
  ctx.arc(center,center,radius,0,2*Math.PI);
  ctx.lineWidth=20;
  ctx.strokeStyle="#f7d1d5";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(center,center,radius,-Math.PI/2,-Math.PI/2+2*Math.PI*(day/cycle));
  ctx.lineWidth=20;
  ctx.strokeStyle="#b76e79";
  ctx.lineCap="round";
  ctx.stroke();

  ctx.fillStyle="#b76e79";
  ctx.font="bold 22px sans-serif";
  ctx.textAlign="center";
  ctx.fillText("Day "+day,center,110);
  ctx.fillText(daysLeft+" days left",center,150);

  document.getElementById("phaseText").innerText=
    day<=5?"Menstrual 🌹":
    day<=13?"Follicular ✨":
    day<=15?"Ovulation 💫":
    "Luteal 🌙";
}

function generateCalendar(){
  const calendar=document.getElementById("calendar");
  calendar.innerHTML="";
  const now=new Date();
  const days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();

  for(let i=1;i<=days;i++){
    const div=document.createElement("div");
    div.className="day";
    div.innerText=i;
    calendar.appendChild(div);
  }
}

function generateChart(){
  const ctx=document.getElementById("analyticsChart");
  const cycle=parseInt(localStorage.getItem("cycleLength"))||28;
  const period=parseInt(localStorage.getItem("periodLength"))||5;

  if(chart) chart.destroy();

  chart=new Chart(ctx,{
    type:"doughnut",
    data:{
      labels:["Cycle Length","Period Length"],
      datasets:[{
        data:[cycle,period]
      }]
    }
  });
}

document.addEventListener("DOMContentLoaded",showApp);