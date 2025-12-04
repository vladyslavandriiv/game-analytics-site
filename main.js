function setHTML(id, html){
  const el = document.getElementById(id);
  if(el) el.innerHTML = html;
}

document.getElementById("gameFilter").addEventListener("change", (e)=>{
  const v = e.target.value;
  updateFilterResult(v, "filterResult");
});

document.getElementById("game")?.addEventListener("change", (e)=>{
  updateFilterResult(e.target.value, "filterResultMain");
});

function updateFilterResult(value, targetId){
  let text = "";
  if(value === "dota") text = "Показано матчі гри: <span style='color:var(--accent);font-weight:700'>Dota 2</span>";
  else if(value === "cs2") text = "Показано матчі гри: <span style='color:var(--accent-2);font-weight:700'>CS2</span>";
  else text = "Показано всі матчі (Dota 2 + CS2).";
  setHTML(targetId, text);
  // Mirror main and sidebar filters visually
  if(targetId === "filterResult") {
    // set main filter select if needed
    const mainSelect = document.getElementById("game");
    if(mainSelect && mainSelect.value !== value) mainSelect.value = value;
  } else if(targetId === "filterResultMain") {
    const side = document.getElementById("gameFilter");
    if(side && side.value !== value) side.value = value;
  }
}

function generateRandomMatch(){
  const games = ["Dota 2","CS2"];
  const teams = ["OG","NaVi","G2","Spirit","Liquid","Vitality","Heroic","Fnatic","Tundra","VP"];
  const game = games[Math.floor(Math.random()*games.length)];
  const a = teams[Math.floor(Math.random()*teams.length)];
  let b = teams[Math.floor(Math.random()*teams.length)];
  while(b === a) b = teams[Math.floor(Math.random()*teams.length)];
  const scoreA = Math.floor(Math.random()*3);
  const scoreB = Math.floor(Math.random()*3);
  const score = `${scoreA} : ${scoreB}`;
  const content = `
    Гра: <span style="color:var(--accent);font-weight:800">${game}</span><br>
    Матч: <span style="font-weight:800">${a}</span> VS <span style="font-weight:800">${b}</span><br>
    Рахунок (демо): <span style="font-weight:800">${score}</span><br>
    Тип: <span class="muted-2">Демо-генерація — для UI</span>
  `;
  setHTML("randomResult", content);
}

function searchByTeam(){
  const team = document.getElementById("teamInput").value.trim();
  if(!team){
    setHTML("searchResult","Введіть назву команди!");
    return;
  }
  const demo = `
    Результати для <span style="color:var(--accent);font-weight:800">${escapeHtml(team)}</span>:<br>
    <ul style="margin:8px 0;padding-left:18px;color:var(--muted)">
      <li>Матч: ${escapeHtml(team)} vs OG — 2:1</li>
      <li>Матч: ${escapeHtml(team)} vs Spirit — 0:2</li>
      <li>Останні 5: W L W W L (демо)</li>
    </ul>
  `;
  setHTML("searchResult", demo);
}

/* escape html for small inputs */
function escapeHtml(s){
  if(!s) return "";
  return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}

function searchPlayer(){
  const p = document.getElementById("playerInput").value.trim();
  if(!p){
    setHTML("playerResult","Введіть нік гравця!");
    return;
  }
  // demo random stats
  const kda = (Math.random()*3+1).toFixed(2);
  const gpm = Math.floor(Math.random()*800 + 300);
  const win = Math.floor(Math.random()*30 + 40) + "%";
  const content = `
    Профіль: <b style="color:var(--accent)">${escapeHtml(p)}</b><br>
    Статистика (демо):<br>
    <div style="display:flex;gap:10px;margin-top:8px">
      <div style="flex:1;padding:8px;border-radius:8px;background:rgba(255,255,255,0.01)"><div class="muted-2">KDA</div><div style="font-weight:800">${kda}</div></div>
      <div style="flex:1;padding:8px;border-radius:8px;background:rgba(255,255,255,0.01)"><div class="muted-2">GPM</div><div style="font-weight:800">${gpm}</div></div>
      <div style="flex:1;padding:8px;border-radius:8px;background:rgba(255,255,255,0.01)"><div class="muted-2">Win</div><div style="font-weight:800">${win}</div></div>
    </div>
    <div class="muted-2" style="margin-top:8px">Дані демо — для візуалізації інтерфейсу</div>
  `;
  setHTML("playerResult", content);
}

function compareTeams(){
  const a = document.getElementById("teamA").value.trim();
  const b = document.getElementById("teamB").value.trim();
  if(!a || !b){
    setHTML("compareResult","Введіть обидві команди!");
    return;
  }
  const winA = Math.floor(Math.random()*40 + 30);
  const winB = 100 - winA;
  const html = `
    Порівняння: <b style="color:var(--accent)">${escapeHtml(a)}</b> vs <b style="color:var(--accent-2)">${escapeHtml(b)}</b><br>
    <div style="display:flex;gap:8px;margin-top:8px">
      <div style="flex:1;text-align:center;padding:8px;border-radius:8px;background:rgba(255,255,255,0.01)"><div class="muted-2">Win%</div><div style="font-weight:800">${winA}%</div></div>
      <div style="flex:1;text-align:center;padding:8px;border-radius:8px;background:rgba(255,255,255,0.01)"><div class="muted-2">Win%</div><div style="font-weight:800">${winB}%</div></div>
    </div>
    <div class="muted-2" style="margin-top:8px">Алгоритм: демо-рандом — для UI.</div>
  `;
  setHTML("compareResult", html);
}

function applyQuick(val){
  document.getElementById("gameFilter").value = val;
  updateFilterResult(val, "filterResult");
  updateFilterResult(val, "filterResultMain");
}

function downloadDemoJSON(){
  const data = {
    meta: {app:"DotaStat Demo", date: new Date().toISOString()},
    demo: {players:10, matches:5}
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'dota_demo_data.json';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

function drawFormChart(){
  const canvas = document.getElementById("formChart");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width; const h = canvas.height;
  ctx.clearRect(0,0,w,h);

  // generate fake form points
  const points = Array.from({length:12}, ()=> Math.random()*0.6 + 0.2); // 0.2..0.8
  // background gradient
  const grad = ctx.createLinearGradient(0,0,0,h);
  grad.addColorStop(0, "rgba(77,160,255,0.06)");
  grad.addColorStop(1, "rgba(155,92,255,0.02)");
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // draw line
  ctx.beginPath();
  points.forEach((p,i)=>{
    const x = (i/(points.length-1))* (w-20) + 10;
    const y = h - (p*(h-30)) - 10;
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // draw area under curve
  ctx.lineTo(w-10,h-10);
  ctx.lineTo(10,h-10);
  ctx.closePath();
  ctx.fillStyle = 'rgba(77,160,255,0.06)';
  ctx.fill();

  // draw dots
  points.forEach((p,i)=>{
    const x = (i/(points.length-1))* (w-20) + 10;
    const y = h - (p*(h-30)) - 10;
    ctx.beginPath();
    ctx.arc(x,y,3.2,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fill();
  });
}
drawFormChart();

/* initialize some default UI states */
updateFilterResult(document.getElementById("gameFilter").value, "filterResult");
updateFilterResult(document.getElementById("game").value || 'all', "filterResultMain");

/* handle enter key for team search and player search */
document.getElementById("teamInput").addEventListener("keydown", function(e){
  if(e.key === "Enter"){ searchByTeam(); }
});

document.getElementById("playerInput").addEventListener("keydown", function(e){
  if(e.key === "Enter"){ searchPlayer(); }
});

document.querySelectorAll('.nav-item').forEach(i=>{
  i.addEventListener('mouseover', ()=> i.style.transform='translateY(-2px)');
  i.addEventListener('mouseout', ()=> i.style.transform='translateY(0px)');
});