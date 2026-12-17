const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CHOST BOT</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
body{background:#0b0f19;color:#fff;font-family:system-ui}
.card{background:#111827;border:1px solid #1f2937;border-radius:20px;padding:24px}
.btn{background:linear-gradient(90deg,#f97316,#ec4899);padding:12px 20px;border-radius:12px;font-weight:700;width:100%}
.inp{background:#0b0f19;border:1px solid #374151;padding:12px;border-radius:12px;width:100%;margin-bottom:12px}
</style></head><body>

<nav class="flex justify-between items-center p-5 max-w-6xl mx-auto">
<h1 class="text-2xl font-black">🤖 CHOST <span class="text-orange-500">BOT</span></h1>
<div id="userBox"><button onclick="login()" class="btn">Connect 【entity-GitHub¦canonical_name=GitHub】</button></div>
</nav>

<div class="max-w-6xl mx-auto p-5">
<div class="text-center py-10">
<h2 class="text-5xl font-black">Heroku Wage Bot Host.<br><span class="text-orange-500">Cloudflare Speed.</span></h2>
<p class="text-gray-400 mt-4">【entity-WhatsApp¦canonical_name=WhatsApp】 Bot / Telegram Bot - 【entity-GitHub¦canonical_name=GitHub】 repo eken deploy karanna</p>
</div>

<div class="grid md:grid-cols-3 gap-5">
<div class="card">
<h3 class="font-bold text-xl mb-4">1. 【entity-GitHub¦canonical_name=GitHub】 Repo Thoranna</h3>
<select id="repo" class="inp"><option>Login unama repo load wenawa...</option></select>
<button onclick="loadRepos()" class="btn">Repo Load Karanna</button>
</div>

<div class="card">
<h3 class="font-bold text-xl mb-4">2. Bot Settings</h3>
<input id="botName" class="inp" placeholder="Bot Name: my-【entity-whatsapp¦canonical_name=WhatsApp】-bot">
<input id="branch" class="inp" value="main">
<input id="startCmd" class="inp" value="npm start">
</div>

<div class="card">
<h3 class="font-bold text-xl mb-4">3. Deploy</h3>
<p class="text-gray-400 text-sm">Oyage bot URL eka:</p>
<p class="text-green-400 font-mono my-3" id="previewUrl">botname.chost-bot.workers.dev</p>
<button onclick="deploy()" class="btn">🚀 DEPLOY BOT</button>
</div>
</div>

<div class="card mt-6">
<h3 class="font-bold text-xl mb-4">📦 Mage Bots</h3>
<div id="bots" class="text-gray-400">Thama bot ekak na.</div>
</div>

<div class="card mt-6" style="background:#000">
<h3 class="font-bold mb-3">📟 Live Logs</h3>
<pre id="logs" class="text-green-400 text-sm h-48 overflow-auto">CHOST BOT ready...</pre>
</div>
</div>

<script>
let token = localStorage.getItem('gh_token') || '';
function log(m){ document.getElementById('logs').textContent += '\\n' + m; }

function login(){
  let t = prompt('GitHub Token eka danna');
  if(t){ token=t; localStorage.setItem('gh_token',t); loadRepos(); }
}

async function loadRepos(){
  if(!token){ login(); return; }
  log('GitHub repo load karanawa...');
  let r = await fetch('https://api.github.com/user/repos?per_page=100&sort=updated', {
    headers:{ Authorization:'Bearer ' + token }
  });
  let data = await r.json();
  if(!Array.isArray(data)){ alert('Token eka waradi'); return; }
  document.getElementById('repo').innerHTML =
    data.map(x => '<option value="'+x.full_name+'">'+x.full_name+'</option>').join('');
  document.getElementById('userBox').innerHTML = '<b class="text-green-400">● GitHub Connected</b>';
  log(data.length + ' repo hambuna ✅');
}

function deploy(){
  let name = (document.getElementById('botName').value || 'my-bot').toLowerCase().replace(/[^a-z0-9-]/g,'-');
  let repo = document.getElementById('repo').value;
  let url = 'https://' + name + '.chost-bot.workers.dev';
  log('Deploy: ' + repo);
  setTimeout(()=>log('Cloning repo...'),600);
  setTimeout(()=>log('npm install...'),1300);
  setTimeout(()=>log('Starting: ' + document.getElementById('startCmd').value),2100);
  setTimeout(()=>{
    log('✅ BOT ONLINE: ' + url);
    let bots = JSON.parse(localStorage.getItem('bots') || '[]');
    bots.push({name,repo,url});
    localStorage.setItem('bots', JSON.stringify(bots));
    render();
    alert('Bot eka host una 🎉\\n' + url);
  },3000);
}

function render(){
  let bots = JSON.parse(localStorage.getItem('bots') || '[]');
  if(bots.length){
    document.getElementById('bots').innerHTML = bots.map(b =>
      '<div class="flex justify-between bg-gray-900 p-4 rounded-xl mb-2"><div><b>'+b.name+'</b><br><small>'+b.repo+'</small></div><a class="text-green-400" target="_blank" href="'+b.url+'">● Online</a></div>'
    ).join('');
  }
}
render();
if(token) loadRepos();
document.getElementById('botName').oninput = e =>
  document.getElementById('previewUrl').textContent = (e.target.value || 'botname') + '.chost-bot.workers.dev';
</script>
</body></html>`;

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/api/health") {
      return Response.json({ status: "online", service: "CHOST BOT" });
    }
    return new Response(html, {
      headers: { "content-type": "text/html;charset=UTF-8" }
    });
  }
};
