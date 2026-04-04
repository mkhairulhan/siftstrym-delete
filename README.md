# 🧹 Siftstrym Delete

<!-- Shields.io Badges -->
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/Language-JavaScript-f7df1e.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Contributions Not Open](https://img.shields.io/badge/Contributions-Not_Currently_Open-red.svg)](#🤝-contributing)

A robust, modernized, and safe client-side script to bulk delete your posts (tweets, retweets, replies) and saved bookmarks on X.com (formerly Twitter).

## 📸 Interface Preview

<!-- NOTE: Replace the string below with an actual image link showing your tool interface -->
![Siftstrym Delete UI Preview](placeholder-image-url.png)

## 🚀 Features

* **Smart Rate Limit Evasion:** Implements API header tracking and exponential backoff to automatically pause and resume if X's servers rate-limit your account.
* **Humanized Timing (Jitter):** Introduces randomized mathematical delays between API requests to avoid bot-detection bans.
* **Dry Run (Safe Mode):** Test your date filters safely! Simulate a deletion run to see exactly what *would* be deleted in the browser console without risking your actual data.
* **Modern Glassmorphic UI:** Features a sleek, GPU-accelerated draggable dark-mode interface that doesn't block your view of the timeline.
* **State Persistence (Userscript Only):** Remembers which tweets you've already scanned across page reloads to prevent infinite scanning loops.

## 🛠️ Installation

You can run this tool in two ways: as a permanent browser extension (Recommended) or as a quick Bookmarklet.

### Option 1: Userscript (Highly Recommended)

This method integrates the tool natively into the X.com sidebar, saves your progress across page refreshes, and auto-updates.

1. Install a Userscript manager for your browser:
   * **Chrome/Edge:** [Tampermonkey](https://www.tampermonkey.net/)
   * **Firefox:** [Violentmonkey](https://violentmonkey.github.io/)
2. [**Click here to install the script**](https://raw.githubusercontent.com/mkhairulhan/sift-delete/main/siftdelete_userscript/sift_delete.user.js).
3. Go to [x.com](https://x.com) and log in.
4. Look at the left-hand navigation menu (under Profile/More). Click the new **🧹 Bulk Deleter** button to open the interface.

### Option 2: Bookmarklet (Quick & Temporary)

If you don't want to install an extension, you can use the script as a bookmarklet. *Note: Bookmarklets cannot save state across page reloads and must be clicked manually every time.*

1. Create a new Bookmark in your browser.
2. Name it "X Deleter".
3. Copy the entire block of code from the dropdown below and paste it into the **URL** field of the bookmark.

<details>
<summary><strong>👉 Click here to reveal the full Bookmarklet Code</strong></summary>

```javascript
javascript:(async function(){if(!location.href.includes("x.com")&&!location.href.includes("twitter.com")){alert("Please run this on x.com");return;}document.getElementById("x-cleanup-ui")?.remove();document.getElementById("x-cleanup-styles")?.remove();const csrfMatch=document.cookie.match(/ct0=([^;]+)/);const csrf=csrfMatch?csrfMatch[1]:null;const BEARER="AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";const style=document.createElement("style");style.id="x-cleanup-styles";style.innerHTML=`#x-cleanup-ui{position:fixed;top:20px;right:20px;width:340px;background:rgba(13,17,23,0.85);backdrop-filter:blur(12px);border:1px solid #30363d;border-radius:12px;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;color:#c9d1d9;z-index:999999;box-shadow:0 8px 32px rgba(0,0,0,0.6);user-select:none}#x-cleanup-ui *{box-sizing:border-box}.x-header{padding:14px 16px;border-bottom:1px solid #30363d;display:flex;align-items:center;justify-content:space-between;cursor:grab;background:rgba(255,255,255,0.03);border-top-left-radius:12px;border-top-right-radius:12px;transition:background 0.2s}.x-header:hover{background:rgba(255,255,255,0.06)}.x-header:active{cursor:grabbing}.x-body{padding:16px}.x-btn{width:100%;padding:10px;border-radius:6px;font-weight:600;cursor:pointer;transition:all 0.2s;border:1px solid transparent;display:flex;flex-direction:column;align-items:flex-start;margin-bottom:8px}.x-btn-primary{background:#238636;color:white;align-items:center;justify-content:center;flex-direction:row;font-size:14px}.x-btn-primary:hover:not(:disabled){background:#2ea043}.x-btn-primary:disabled{opacity:0.5;cursor:not-allowed}.x-btn-danger{background:transparent;color:#f85149;border-color:#f85149;align-items:center;justify-content:center;flex-direction:row;font-size:13px}.x-btn-danger:hover:not(:disabled){background:rgba(248,81,73,0.1)}.x-btn-danger:disabled{opacity:0.4;border-color:#8b949e;color:#8b949e;cursor:not-allowed}.x-btn-outline{background:transparent;border-color:#30363d;color:#c9d1d9;align-items:center;justify-content:center;flex-direction:row;font-size:13px}.x-btn-outline:hover{background:#21262d}.x-btn-menu{background:#21262d;border-color:#30363d;color:#c9d1d9}.x-btn-menu:hover{background:#30363d}.x-input-group{margin-bottom:12px;flex:1}.x-input-group label{display:block;font-size:12px;color:#8b949e;margin-bottom:4px}.x-input{width:100%;padding:8px;border-radius:6px;border:1px solid #30363d;background:#0d1117;color:#c9d1d9;color-scheme:dark;font-size:13px}.x-input:focus{outline:none;border-color:#58a6ff}.x-stats-board{display:flex;justify-content:space-between;background:#0d1117;padding:10px;border-radius:6px;border:1px solid #30363d;margin-bottom:12px;text-align:center}.x-stat-col{display:flex;flex-direction:column;flex:1}.x-stat-label{font-size:11px;color:#8b949e;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px}.x-stat-val{font-size:18px;font-weight:700;color:#c9d1d9;font-variant-numeric:tabular-nums}.x-pulse{display:inline-block;width:10px;height:10px;border-radius:50%;background:#3fb950;margin-right:8px;box-shadow:0 0 8px #3fb950}.x-pulse.active{animation:x-ping 1.5s cubic-bezier(0,0,0.2,1) infinite}.x-pulse.rate-limit{background:#f85149;box-shadow:0 0 8px #f85149;animation:none}.x-pulse.stopped{background:#8b949e;box-shadow:none;animation:none}@keyframes x-ping{75%,100%{transform:scale(2);opacity:0}}.x-dry-run-box{display:flex;align-items:center;gap:8px;padding:10px;background:rgba(88,166,255,0.08);border:1px solid rgba(88,166,255,0.3);border-radius:6px;margin-bottom:12px}.x-status-text{font-size:12px;margin-bottom:12px;min-height:16px;color:#8b949e;word-break:break-word}`;document.head.appendChild(style);const ui=document.createElement("div");ui.id="x-cleanup-ui";ui.innerHTML=`<div class="x-header" id="x-drag-handle"><div style="font-weight:600;font-size:15px;display:flex;align-items:center;letter-spacing:0.3px;"><span class="x-pulse stopped" id="x-pulse-indicator"></span>X Bulk Deleter</div><button id="x-close" style="background:none;border:none;color:#8b949e;cursor:pointer;font-size:20px;line-height:1;padding:0 4px;" title="Close Window">×</button></div><div class="x-body"><div id="x-step1"><div style="font-size:12px;color:#8b949e;margin-bottom:12px;">Select target payload:</div><button class="x-btn x-btn-menu" id="x-select-post"><span style="font-size:14px;">📝 Delete Posts</span><span style="font-size:11px;color:#8b949e;font-weight:normal;margin-top:2px;">Purge tweets and retweets</span></button><button class="x-btn x-btn-menu" id="x-select-bm"><span style="font-size:14px;">🔖 Delete Bookmarks</span><span style="font-size:11px;color:#8b949e;font-weight:normal;margin-top:2px;">Clear saved bookmarks</span></button></div><div id="x-step2" style="display:none;"><div id="x-mode-label" style="font-size:14px;color:#58a6ff;font-weight:600;margin-bottom:12px;display:flex;align-items:center;gap:6px;"></div><div style="display:flex;gap:10px;"><div class="x-input-group"><label>Start Date (From)</label><input id="x-start" type="date" class="x-input"></div><div class="x-input-group"><label>End Date (Until)</label><input id="x-end" type="date" class="x-input"></div></div><div class="x-dry-run-box"><input type="checkbox" id="x-dry-run" checked style="accent-color:#58a6ff;cursor:pointer;width:16px;height:16px;"><label for="x-dry-run" style="font-size:13px;color:#58a6ff;cursor:pointer;font-weight:500;">Enable Dry Run (Safe Mode)</label></div><div class="x-stats-board"><div class="x-stat-col" style="border-right:1px solid #30363d;"><span class="x-stat-label">Scanned</span><span class="x-stat-val" id="x-stat-scanned">0</span></div><div class="x-stat-col" style="border-right:1px solid #30363d;"><span class="x-stat-label">Actioned</span><span class="x-stat-val" id="x-stat-targeted" style="color:#3fb950;">0</span></div><div class="x-stat-col"><span class="x-stat-label">Limits Hit</span><span class="x-stat-val" id="x-stat-limits" style="color:#f85149;">0</span></div></div><div class="x-status-text" id="x-status">Ready to initialize...</div><button class="x-btn x-btn-primary" id="x-run">▶ Start Operation</button><div style="display:flex;gap:8px;"><button class="x-btn x-btn-danger" id="x-stop" disabled>◼ Stop</button><button class="x-btn x-btn-outline" id="x-back">← Back</button></div></div></div>`;document.body.appendChild(ui);let running=false;let mode="";let stats={scanned:0,targeted:0,limits:0};let processed=new Set();let isDryRun=false;const sleep=ms=>new Promise(r=>setTimeout(r,ms));const randomJitter=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;const dragHandle=document.getElementById("x-drag-handle");let isDragging=false;let currentX,currentY,initialX,initialY;let xOffset=0,yOffset=0;const dragStart=e=>{if(e.target.id==="x-close")return;initialX=e.clientX-xOffset;initialY=e.clientY-yOffset;isDragging=true};const drag=e=>{if(isDragging){e.preventDefault();currentX=e.clientX-initialX;currentY=e.clientY-initialY;xOffset=currentX;yOffset=currentY;ui.style.transform=`translate3d(${currentX}px,${currentY}px,0)`}};const dragEnd=()=>{initialX=currentX;initialY=currentY;isDragging=false};dragHandle.addEventListener("mousedown",dragStart);document.addEventListener("mousemove",drag);document.addEventListener("mouseup",dragEnd);const updatePulse=state=>{const p=document.getElementById("x-pulse-indicator");p.className=`x-pulse ${state}`};const updateStats=(scannedMod=0,targetedMod=0,limitsMod=0)=>{stats.scanned+=scannedMod;stats.targeted+=targetedMod;stats.limits+=limitsMod;document.getElementById("x-stat-scanned").textContent=stats.scanned;document.getElementById("x-stat-targeted").textContent=stats.targeted;document.getElementById("x-stat-limits").textContent=stats.limits};const updateStatus=(text,color="#8b949e")=>{const statusEl=document.getElementById("x-status");if(statusEl){statusEl.textContent=text;statusEl.style.color=color}};document.getElementById("x-close").onclick=()=>{running=false;ui.remove();document.getElementById("x-cleanup-styles")?.remove()};document.getElementById("x-back").onclick=()=>{running=false;document.getElementById("x-step1").style.display="block";document.getElementById("x-step2").style.display="none";updatePulse("stopped");updateStatus("Ready to initialize...","#8b949e");document.getElementById("x-run").disabled=false;document.getElementById("x-stop").disabled=true};const showStep2=m=>{mode=m;stats={scanned:0,targeted:0,limits:0};updateStats(0,0,0);document.getElementById("x-step1").style.display="none";document.getElementById("x-step2").style.display="block";document.getElementById("x-mode-label").innerHTML=m==="post"?"📝 Targeting: Posts & Retweets":"🔖 Targeting: Saved Bookmarks"};document.getElementById("x-select-post").onclick=()=>showStep2("post");document.getElementById("x-select-bm").onclick=()=>showStep2("bookmark");const inRange=datetime=>{const sv=document.getElementById("x-start").value;const ev=document.getElementById("x-end").value;if(!sv&&!ev)return true;const d=new Date(datetime);if(sv){const s=new Date(sv);s.setHours(0,0,0,0);if(d<s)return false}if(ev){const e=new Date(ev);e.setHours(23,59,59,999);if(d>e)return false}return true};const fetchWithRetry=async(url,options)=>{let backoff=10000;let maxRetries=5;for(let i=0;i<maxRetries;i++){if(!running)return null;updatePulse("active");const res=await fetch(url,options);if(res.status===429){updateStats(0,0,1);updatePulse("rate-limit");const resetHeader=res.headers.get('x-rate-limit-reset');let waitTime=backoff;if(resetHeader){const resetMs=parseInt(resetHeader)*1000;waitTime=Math.max(resetMs-Date.now(),5000)+2000;const resetTime=new Date(resetMs).toLocaleTimeString();updateStatus(`HTTP 429: API Limit Exceeded. Paused until ${resetTime}.`,"#f85149")}else{updateStatus(`HTTP 429: API Limit. Backoff initiated (${waitTime/1000}s)...`,"#f85149");backoff*=2}await sleep(waitTime);updateStatus(`Resuming operation...`,"#d29922");continue}return res}throw new Error("Max retries exceeded for rate limit.")};const removeBookmarks=async()=>{const articles=document.querySelectorAll("article");let cycleTargeted=0;for(let i=0;i<articles.length;i++){if(!running)break;const article=articles[i];const timeEl=article.querySelector("time");const datetime=timeEl?timeEl.getAttribute("datetime"):null;const btn=article.querySelector('[data-testid="removeBookmark"]')||article.querySelector('[aria-label="Bookmarked"]');if(!btn)continue;updateStats(1,0,0);if(datetime&&!inRange(datetime))continue;if(isDryRun){cycleTargeted++;updateStats(0,1,0);updateStatus(`[DRY RUN] Identified bookmark for deletion.`,"#58a6ff");await sleep(100+randomJitter(50,100));continue}updatePulse("active");btn.click();cycleTargeted++;updateStats(0,1,0);updateStatus(`Removing bookmark...`,"#c9d1d9");await sleep(600+randomJitter(200,600));const conf=document.querySelector('[data-testid="confirmationSheetConfirm"]');if(conf){conf.click();await sleep(400+randomJitter(100,300))}updatePulse("stopped")}return cycleTargeted};const removePosts=async()=>{const arts=Array.from(document.querySelectorAll('article[data-testid="tweet"]'));let cycleTargeted=0;for(let i=0;i<arts.length;i++){if(!running)break;const a=arts[i];const tEl=a.querySelector("time");const link=a.querySelector('a[href*="/status/"]');if(!link||!tEl)continue;const m=link.href.match(/\/status\/(\d+)/);if(!m)continue;const id=m[1];if(!id||processed.has(id))continue;updateStats(1,0,0);const datetime=tEl.getAttribute("datetime");if(!inRange(datetime)){processed.add(id);continue}processed.add(id);const isRT=!!a.querySelector('[data-testid="unretweet"]');const op=isRT?"Unretweet":"DeleteTweet";if(isDryRun){cycleTargeted++;updateStats(0,1,0);updateStatus(`[DRY RUN] Would ${isRT?"Un-RT":"Delete"} ID: ${id}`,"#58a6ff");await sleep(100+randomJitter(50,100));continue}const qid=isRT?"iQtK4v9v8vT8zVO9gU90xw":"VaenaVgh5q5ih7kvyVjgtg";updateStatus(`${isRT?"Un-RTing":"Deleting"} payload...`,"#c9d1d9");try{const url="https://x.com/i/api/graphql/"+qid+"/"+op;const payload={method:"POST",headers:{"authorization":"Bearer "+BEARER,"x-csrf-token":csrf,"content-type":"application/json","x-twitter-active-user":"yes"},body:JSON.stringify({variables:{[isRT?"source_tweet_id":"tweet_id"]:id,dark_request:false},queryId:qid})};const res=await fetchWithRetry(url,payload);if(res&&res.ok){cycleTargeted++;updateStats(0,1,0);updateStatus(`Successfully processed payload.`,"#3fb950");updatePulse("stopped");await sleep(2000+randomJitter(500,1500))}}catch(e){console.error("X Bulk Deleter API Error:",e)}}return cycleTargeted};document.getElementById("x-stop").onclick=()=>{running=false;document.getElementById("x-stop").disabled=true;updatePulse("stopped");updateStatus(`Operation halted by user.`,"#d29922")};document.getElementById("x-run").onclick=async()=>{if(!csrf&&mode==="post"){alert("Auth Error: Please log in to X and open your profile page.");return}isDryRun=document.getElementById("x-dry-run").checked;running=true;processed.clear();document.getElementById("x-run").disabled=true;document.getElementById("x-stop").disabled=false;updateStatus("Initializing payload sweep...",isDryRun?"#58a6ff":"#3fb950");let noNewCount=0;while(running){let cycleTargeted=mode==="post"?await removePosts():await removeBookmarks();if(cycleTargeted>0){noNewCount=0;await sleep(800+randomJitter(200,500))}else{updateStatus("Sweeping timeline... scrolling down.","#8b949e");window.scrollBy(0,1500);await sleep(1500+randomJitter(300,800));noNewCount++}if(noNewCount>=6){running=false;break}}document.getElementById("x-run").disabled=false;document.getElementById("x-stop").disabled=true;updatePulse("stopped");updateStatus(`✅ Operation Complete. ${stats.targeted} items actioned.`,isDryRun?"#58a6ff":"#3fb950")}})();
```

</details>

4. Navigate to [x.com](https://x.com), click the bookmark in your bookmark bar, and the UI will appear.

## 🆚 Userscript vs. Bookmarklet

| Feature | Userscript (Tampermonkey) | Bookmarklet |
| :--- | :--- | :--- |
| **Setup** | Requires extension | No extension needed |
| **Integration** | Native sidebar button | Manual click required |
| **State Persistence** | ✅ Saves skipped IDs locally | ❌ Resets on refresh |
| **CSP Evasion** | ✅ Bypasses strict security headers | ❌ Can be blocked by X |
| **Auto-Updates** | ✅ Yes | ❌ No |

## 🔒 Security Assessment

**Is it safe from hackers? Yes.**
This script runs entirely locally within your browser. It does **not** send your data, credentials, or cookies to any third-party servers. It communicates directly and exclusively with x.com. It does not require you to authenticate a third-party OAuth app.

**Is it safe from account bans? Moderate Risk.**
X.com aggressively combats automation. This script uses "Jitter" to mimic human clicking speed, but deleting hundreds of posts a minute is inherently unnatural. **Advice: Do not delete more than 500 tweets per day to keep your account safe.**

## ❓ FAQ (Frequently Asked Questions)

**Q: Why does the script suddenly pause and turn red?**
> A: You hit an API Rate Limit. X temporarily blocked you from making requests. The script intercepted the "Penalty Box Timeout" header from X and is intelligently waiting exactly as long as required before automatically resuming. Do not refresh the page.

**Q: Can I close the tab while it's running?**
> A: No. The script only exists inside the active tab. If you close it, the process stops.

**Q: The progress bar isn't a percentage. Why?**
> A: Because X uses "Infinite Scrolling," the script physically cannot know how many total tweets you have until it reaches the very bottom of the page. Therefore, it shows a count of items *scanned* vs. items *deleted*.

**Q: Will this delete my Likes?**
> A: No. Currently, this script only supports deleting your Posts/Retweets and Saved Bookmarks.

## ⚖️ Disclaimer & Liability

**USE AT YOUR OWN RISK.**

Automating actions via the web client violates X.com's Terms of Service. While this script uses advanced anti-bot techniques (Jitter and Header-Aware Exponential Backoff) to mask its behavior, there is **always** a risk that your account could be rate-limited, shadowbanned, or permanently suspended.

The authors of this script are **not responsible** for any data loss, account suspensions, or damages resulting from the use of this tool.

**Project Origins & Privacy Statement:** Even though this tool is a modernized fork of the original creator's logic, my version was initially "vibe-coded" to add specific functionality for personal use. Over time, I decided to open-source the tool so that other people could choose between using the original tool or my version. Most importantly, it allows users to actively audit the code themselves to definitively prove that the tool does not collect any personal data and will not pose a privacy nightmare.

## 🤝 Contributing

**I am not open for project contributions at the moment.**
I will keep the idea open in the future, but currently, I am actively managing and updating the script independently.

## 📄 License & Credits

This project is licensed under the **MIT License**.

**Credits:** This project is a completely re-architected and modernized fork based on the original logic conceived by the developer at [X-Cleanup-Tool](https://x-cleanup-tool.pages.dev/en/). All credit for the original interception methodology goes to them.

## ☕ Support Me

If you find this tool helpful and it saved you hours of manual deletion or organizing your account, please consider supporting my work!

<a href="https://www.buymeacoffee.com/mkhairulhan"><img src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=&slug=mkhairulhan&button_colour=FFDD00&font_colour=000000&font_family=Inter&outline_colour=000000&coffee_colour=ffffff" /></a>

---

*Open Source tool for the community. Use responsibly.*