"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Shield,
  Zap,
  Clock,
  Download,
  ExternalLink,
  Activity,
  EyeOff,
  GripVertical,
  Info,
  Bookmark,
} from "lucide-react";
import { MarkGithubIcon, StarIcon } from "@primer/octicons-react";

export default function SiftDeleteLanding() {
  const GITHUB_RAW_URL =
    "https://raw.githubusercontent.com/mkhairulhan/sift-delete/main/siftdelete_userscript/sift_delete.user.js";
  const GITHUB_REPO_URL = "https://github.com/mkhairulhan/sift-delete";
  const X_CLEANUP_TOOL_URL = "https://x-cleanup-tool.pages.dev/en/";

  const bookmarkletRef = useRef<HTMLAnchorElement>(null);
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/repos/mkhairulhan/sift-delete")
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch((err) => console.error("Could not fetch github stars", err));
  }, []);

  // FIXED: Wrapped in single quotes and selectively escaped internal single quotes and backslashes
  // to prevent Next.js template literal parsing collisions.
  const BOOKMARKLET_CODE =
    'javascript:(async function(){if(!location.href.includes("x.com")&&!location.href.includes("twitter.com")){alert("Please run this on x.com");return;}document.getElementById("x-cleanup-ui")?.remove();document.getElementById("x-cleanup-styles")?.remove();const csrfMatch=document.cookie.match(/ct0=([^;]+)/);const csrf=csrfMatch?csrfMatch[1]:null;const BEARER="AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";const style=document.createElement("style");style.id="x-cleanup-styles";style.innerHTML=`#x-cleanup-ui{position:fixed;top:20px;right:20px;width:340px;background:rgba(13,17,23,0.85);backdrop-filter:blur(12px);border:1px solid #30363d;border-radius:12px;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;color:#c9d1d9;z-index:999999;box-shadow:0 8px 32px rgba(0,0,0,0.6);user-select:none}#x-cleanup-ui *{box-sizing:border-box}.x-header{padding:14px 16px;border-bottom:1px solid #30363d;display:flex;align-items:center;justify-content:space-between;cursor:grab;background:rgba(255,255,255,0.03);border-top-left-radius:12px;border-top-right-radius:12px;transition:background 0.2s}.x-header:hover{background:rgba(255,255,255,0.06)}.x-header:active{cursor:grabbing}.x-body{padding:16px}.x-btn{width:100%;padding:10px;border-radius:6px;font-weight:600;cursor:pointer;transition:all 0.2s;border:1px solid transparent;display:flex;flex-direction:column;align-items:flex-start;margin-bottom:8px}.x-btn-primary{background:#238636;color:white;align-items:center;justify-content:center;flex-direction:row;font-size:14px}.x-btn-primary:hover:not(:disabled){background:#2ea043}.x-btn-primary:disabled{opacity:0.5;cursor:not-allowed}.x-btn-danger{background:transparent;color:#f85149;border-color:#f85149;align-items:center;justify-content:center;flex-direction:row;font-size:13px}.x-btn-danger:hover:not(:disabled){background:rgba(248,81,73,0.1)}.x-btn-danger:disabled{opacity:0.4;border-color:#8b949e;color:#8b949e;cursor:not-allowed}.x-btn-outline{background:transparent;border-color:#30363d;color:#c9d1d9;align-items:center;justify-content:center;flex-direction:row;font-size:13px}.x-btn-outline:hover{background:#21262d}.x-btn-menu{background:#21262d;border-color:#30363d;color:#c9d1d9}.x-btn-menu:hover{background:#30363d}.x-input-group{margin-bottom:12px;flex:1}.x-input-group label{display:block;font-size:12px;color:#8b949e;margin-bottom:4px}.x-input{width:100%;padding:8px;border-radius:6px;border:1px solid #30363d;background:#0d1117;color:#c9d1d9;color-scheme:dark;font-size:13px}.x-input:focus{outline:none;border-color:#58a6ff}.x-stats-board{display:flex;justify-content:space-between;background:#0d1117;padding:10px;border-radius:6px;border:1px solid #30363d;margin-bottom:12px;text-align:center}.x-stat-col{display:flex;flex-direction:column;flex:1}.x-stat-label{font-size:11px;color:#8b949e;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px}.x-stat-val{font-size:18px;font-weight:700;color:#c9d1d9;font-variant-numeric:tabular-nums}.x-pulse{display:inline-block;width:10px;height:10px;border-radius:50%;background:#3fb950;margin-right:8px;box-shadow:0 0 8px #3fb950}.x-pulse.active{animation:x-ping 1.5s cubic-bezier(0,0,0.2,1) infinite}.x-pulse.rate-limit{background:#f85149;box-shadow:0 0 8px #f85149;animation:none}.x-pulse.stopped{background:#8b949e;box-shadow:none;animation:none}@keyframes x-ping{75%,100%{transform:scale(2);opacity:0}}.x-dry-run-box{display:flex;align-items:center;gap:8px;padding:10px;background:rgba(88,166,255,0.08);border:1px solid rgba(88,166,255,0.3);border-radius:6px;margin-bottom:12px}.x-status-text{font-size:12px;margin-bottom:12px;min-height:16px;color:#8b949e;word-break:break-word}\`;document.head.appendChild(style);const ui=document.createElement("div");ui.id="x-cleanup-ui";ui.innerHTML=\`<div class="x-header" id="x-drag-handle"><div style="font-weight:600;font-size:15px;display:flex;align-items:center;letter-spacing:0.3px;"><span class="x-pulse stopped" id="x-pulse-indicator"></span>X Bulk Deleter</div><button id="x-close" style="background:none;border:none;color:#8b949e;cursor:pointer;font-size:20px;line-height:1;padding:0 4px;" title="Close Window">&times;</button></div><div class="x-body"><div id="x-step1"><div style="font-size:12px;color:#8b949e;margin-bottom:12px;">Select target payload:</div><button class="x-btn x-btn-menu" id="x-select-post"><span style="font-size:14px;">📝 Delete Posts</span><span style="font-size:11px;color:#8b949e;font-weight:normal;margin-top:2px;">Purge tweets and retweets</span></button><button class="x-btn x-btn-menu" id="x-select-bm"><span style="font-size:14px;">🔖 Delete Bookmarks</span><span style="font-size:11px;color:#8b949e;font-weight:normal;margin-top:2px;">Clear saved bookmarks</span></button></div><div id="x-step2" style="display:none;"><div id="x-mode-label" style="font-size:14px;color:#58a6ff;font-weight:600;margin-bottom:12px;display:flex;align-items:center;gap:6px;"></div><div style="display:flex;gap:10px;"><div class="x-input-group"><label>Start Date (From)</label><input id="x-start" type="date" class="x-input"></div><div class="x-input-group"><label>End Date (Until)</label><input id="x-end" type="date" class="x-input"></div></div><div class="x-dry-run-box"><input type="checkbox" id="x-dry-run" checked style="accent-color:#58a6ff;cursor:pointer;width:16px;height:16px;"><label for="x-dry-run" style="font-size:13px;color:#58a6ff;cursor:pointer;font-weight:500;">Enable Dry Run (Safe Mode)</label></div><div class="x-stats-board"><div class="x-stat-col" style="border-right:1px solid #30363d;"><span class="x-stat-label">Scanned</span><span class="x-stat-val" id="x-stat-scanned">0</span></div><div class="x-stat-col" style="border-right:1px solid #30363d;"><span class="x-stat-label">Actioned</span><span class="x-stat-val" id="x-stat-targeted" style="color:#3fb950;">0</span></div><div class="x-stat-col"><span class="x-stat-label">Limits Hit</span><span class="x-stat-val" id="x-stat-limits" style="color:#f85149;">0</span></div></div><div class="x-status-text" id="x-status">Ready to initialize...</div><button class="x-btn x-btn-primary" id="x-run">▶ Start Operation</button><div style="display:flex;gap:8px;"><button class="x-btn x-btn-danger" id="x-stop" disabled>◼ Stop</button><button class="x-btn x-btn-outline" id="x-back">← Back</button></div></div></div>\`;document.body.appendChild(ui);let running=false;let mode="";let stats={scanned:0,targeted:0,limits:0};let processed=new Set();let isDryRun=false;const sleep=ms=>new Promise(r=>setTimeout(r,ms));const randomJitter=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;const dragHandle=document.getElementById("x-drag-handle");let isDragging=false;let currentX,currentY,initialX,initialY;let xOffset=0,yOffset=0;const dragStart=e=>{if(e.target.id==="x-close")return;initialX=e.clientX-xOffset;initialY=e.clientY-yOffset;isDragging=true};const drag=e=>{if(isDragging){e.preventDefault();currentX=e.clientX-initialX;currentY=e.clientY-initialY;xOffset=currentX;yOffset=currentY;ui.style.transform=\`translate3d(\${currentX}px,\${currentY}px,0)\`}};const dragEnd=()=>{initialX=currentX;initialY=currentY;isDragging=false};dragHandle.addEventListener("mousedown",dragStart);document.addEventListener("mousemove",drag);document.addEventListener("mouseup",dragEnd);const updatePulse=state=>{const p=document.getElementById("x-pulse-indicator");p.className=\`x-pulse \${state}\`};const updateStats=(scannedMod=0,targetedMod=0,limitsMod=0)=>{stats.scanned+=scannedMod;stats.targeted+=targetedMod;stats.limits+=limitsMod;document.getElementById("x-stat-scanned").textContent=stats.scanned;document.getElementById("x-stat-targeted").textContent=stats.targeted;document.getElementById("x-stat-limits").textContent=stats.limits};const updateStatus=(text,color="#8b949e")=>{const statusEl=document.getElementById("x-status");if(statusEl){statusEl.textContent=text;statusEl.style.color=color}};document.getElementById("x-close").onclick=()=>{running=false;ui.remove();document.getElementById("x-cleanup-styles")?.remove()};document.getElementById("x-back").onclick=()=>{running=false;document.getElementById("x-step1").style.display="block";document.getElementById("x-step2").style.display="none";updatePulse("stopped");updateStatus("Ready to initialize...","#8b949e");document.getElementById("x-run").disabled=false;document.getElementById("x-stop").disabled=true};const showStep2=m=>{mode=m;stats={scanned:0,targeted:0,limits:0};updateStats(0,0,0);document.getElementById("x-step1").style.display="none";document.getElementById("x-step2").style.display="block";document.getElementById("x-mode-label").innerHTML=m==="post"?"📝 Targeting: Posts & Retweets":"🔖 Targeting: Saved Bookmarks"};document.getElementById("x-select-post").onclick=()=>showStep2("post");document.getElementById("x-select-bm").onclick=()=>showStep2("bookmark");const inRange=datetime=>{const sv=document.getElementById("x-start").value;const ev=document.getElementById("x-end").value;if(!sv&&!ev)return true;const d=new Date(datetime);if(sv){const s=new Date(sv);s.setHours(0,0,0,0);if(d<s)return false}if(ev){const e=new Date(ev);e.setHours(23,59,59,999);if(d>e)return false}return true};const fetchWithRetry=async(url,options)=>{let backoff=10000;let maxRetries=5;for(let i=0;i<maxRetries;i++){if(!running)return null;updatePulse("active");const res=await fetch(url,options);if(res.status===429){updateStats(0,0,1);updatePulse("rate-limit");const resetHeader=res.headers.get(\'x-rate-limit-reset\');let waitTime=backoff;if(resetHeader){const resetMs=parseInt(resetHeader)*1000;waitTime=Math.max(resetMs-Date.now(),5000)+2000;const resetTime=new Date(resetMs).toLocaleTimeString();updateStatus(\`HTTP 429: API Limit Exceeded. Paused until \${resetTime}.\`,"#f85149")}else{updateStatus(\`HTTP 429: API Limit. Backoff initiated (\${waitTime/1000}s)...\`,"#f85149");backoff*=2}await sleep(waitTime);updateStatus(\`Resuming operation...\`,"#d29922");continue}return res}throw new Error("Max retries exceeded for rate limit.")};const removeBookmarks=async()=>{const articles=document.querySelectorAll("article");let cycleTargeted=0;for(let i=0;i<articles.length;i++){if(!running)break;const article=articles[i];const timeEl=article.querySelector("time");const datetime=timeEl?timeEl.getAttribute("datetime"):null;const btn=article.querySelector(\'[data-testid="removeBookmark"]\')||article.querySelector(\'[aria-label="Bookmarked"]\');if(!btn)continue;updateStats(1,0,0);if(datetime&&!inRange(datetime))continue;if(isDryRun){cycleTargeted++;updateStats(0,1,0);updateStatus(\`[DRY RUN] Identified bookmark for deletion.\`,"#58a6ff");await sleep(100+randomJitter(50,100));continue}updatePulse("active");btn.click();cycleTargeted++;updateStats(0,1,0);updateStatus(\`Removing bookmark...\`,"#c9d1d9");await sleep(600+randomJitter(200,600));const conf=document.querySelector(\'[data-testid="confirmationSheetConfirm"]\');if(conf){conf.click();await sleep(400+randomJitter(100,300))}updatePulse("stopped")}return cycleTargeted};const removePosts=async()=>{const arts=Array.from(document.querySelectorAll(\'article[data-testid="tweet"]\'));let cycleTargeted=0;for(let i=0;i<arts.length;i++){if(!running)break;const a=arts[i];const tEl=a.querySelector("time");const link=a.querySelector(\'a[href*="/status/"]\');if(!link||!tEl)continue;const m=link.href.match(/\\/status\\/(\\d+)/);if(!m)continue;const id=m[1];if(!id||processed.has(id))continue;updateStats(1,0,0);const datetime=tEl.getAttribute("datetime");if(!inRange(datetime)){processed.add(id);continue}processed.add(id);const isRT=!!a.querySelector(\'[data-testid="unretweet"]\');const op=isRT?"Unretweet":"DeleteTweet";if(isDryRun){cycleTargeted++;updateStats(0,1,0);updateStatus(\`[DRY RUN] Would \${isRT?"Un-RT":"Delete"} ID: \${id}\`,"#58a6ff");await sleep(100+randomJitter(50,100));continue}const qid=isRT?"iQtK4v9v8vT8zVO9gU90xw":"VaenaVgh5q5ih7kvyVjgtg";updateStatus(\`\${isRT?"Un-RTing":"Deleting"} payload...\`,"#c9d1d9");try{const url="https://x.com/i/api/graphql/"+qid+"/"+op;const payload={method:"POST",headers:{"authorization":"Bearer "+BEARER,"x-csrf-token":csrf,"content-type":"application/json","x-twitter-active-user":"yes"},body:JSON.stringify({variables:{[isRT?"source_tweet_id":"tweet_id"]:id,dark_request:false},queryId:qid})};const res=await fetchWithRetry(url,payload);if(res&&res.ok){cycleTargeted++;updateStats(0,1,0);updateStatus(\`Successfully processed payload.\`,"#3fb950");updatePulse("stopped");await sleep(2000+randomJitter(500,1500))}}catch(e){console.error("X Bulk Deleter API Error:",e)}}return cycleTargeted};document.getElementById("x-stop").onclick=()=>{running=false;document.getElementById("x-stop").disabled=true;updatePulse("stopped");updateStatus(\`Operation halted by user.\`,"#d29922")};document.getElementById("x-run").onclick=async()=>{if(!csrf&&mode==="post"){alert("Auth Error: Please log in to X and open your profile page.");return}isDryRun=document.getElementById("x-dry-run").checked;running=true;processed.clear();document.getElementById("x-run").disabled=true;document.getElementById("x-stop").disabled=false;updateStatus("Initializing payload sweep...",isDryRun?"#58a6ff":"#3fb950");let noNewCount=0;while(running){let cycleTargeted=mode==="post"?await removePosts():await removeBookmarks();if(cycleTargeted>0){noNewCount=0;await sleep(800+randomJitter(200,500))}else{updateStatus("Sweeping timeline... scrolling down.","#8b949e");window.scrollBy(0,1500);await sleep(1500+randomJitter(300,800));noNewCount++}if(noNewCount>=6){running=false;break}}document.getElementById("x-run").disabled=false;document.getElementById("x-stop").disabled=true;updatePulse("stopped");updateStatus(\`✅ Operation Complete. \${stats.targeted} items actioned.\`,isDryRun?"#58a6ff":"#3fb950")}})();';

  // Inject the bookmarklet code directly into the DOM node to bypass React's XSS sanitization
  useEffect(() => {
    if (bookmarkletRef.current) {
      bookmarkletRef.current.setAttribute("href", BOOKMARKLET_CODE);
    }
  }, [BOOKMARKLET_CODE]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans selection:bg-[#1D9BF0] selection:text-white">
      {/* Background Glow Effects */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#1D9BF0] opacity-10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#1D9BF0] opacity-5 blur-[120px]"></div>
      </div>

      {/* Navigation (Sticky Header with Glassmorphism per Playbook) */}
      <header className="sticky top-0 z-30 w-full bg-gray-900/90 backdrop-blur-md border-b border-gray-700 transition-all">
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧹</span>
            <span className="text-xl font-bold tracking-tight text-white">
              Siftstrym Delete
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 hover:text-white transition-colors shadow-sm"
              title="View on GitHub"
            >
              <MarkGithubIcon size={16} />
              <span>GitHub</span>
              {stars !== null && (
                <div className="flex items-center gap-1 pl-2 ml-1 border-l border-gray-600">
                  <StarIcon size={14} className="text-yellow-500" />
                  <span>{stars}</span>
                </div>
              )}
            </a>

            <a
              href="https://www.buymeacoffee.com/mkhairulhan"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-block hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              <img
                src="https://img.buymeacoffee.com/button-api/?text=Donate&emoji=&slug=mkhairulhan&button_colour=FFDD00&font_colour=000000&font_family=Inter&outline_colour=000000&coffee_colour=ffffff"
                alt="Donate"
                className="h-9 w-auto rounded-lg shadow-sm block"
              />
            </a>

            <a
              href={GITHUB_RAW_URL}
              className="px-4 py-2 flex items-center justify-center h-9 text-sm font-semibold text-white bg-[#1D9BF0] rounded-xl hover:bg-blue-600 transition-all shadow-sm"
            >
              Install Script
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center lg:pt-32 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-sm border rounded-full bg-gray-800 border-gray-700 text-gray-400 shadow-sm">
          <Activity size={14} className="text-[#1D9BF0]" />
          <span>v4.0 is now live with Smart Rate Limits</span>
        </div>

        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-white lg:text-7xl">
          Take back your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1D9BF0] to-blue-300">
            space.
          </span>
        </h1>

        <p className="max-w-2xl mb-10 text-lg lg:text-xl text-gray-400 leading-relaxed">
          A robust, client-side tool to safely and efficiently bulk delete your
          X.com posts and bookmarks. Features humanized timing and rate limit
          evasion to keep your account safe. Unofficial fork of{" "}
          <a
            href={X_CLEANUP_TOOL_URL}
            className="hover:text-white transition-colors"
          >
            X-Cleanup-Tool
          </a>
          .
        </p>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#install"
            className="flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-[#1D9BF0] rounded-xl hover:bg-blue-600 shadow-sm w-full sm:w-auto"
          >
            <Download size={20} />
            Install to Browser
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-gray-800 border border-gray-700 rounded-xl hover:bg-gray-700 w-full sm:w-auto shadow-sm"
          >
            <ExternalLink size={20} />
            View Source
          </a>
        </div>

        {/* --- Product Showcase (GIF) --- */}
        <div className="w-full max-w-4xl pt-16 mx-auto sm:pt-20">
          <div className="relative w-full overflow-hidden border border-gray-700 rounded-2xl bg-gray-800 shadow-2xl aspect-video flex items-center justify-center group">
            {/* Fallback Placeholder (Shows safely behind the image or while loading gracefully) */}
            <div className="absolute flex flex-col items-center gap-3 text-gray-500 z-0 px-4">
              <span className="text-4xl sm:text-5xl text-gray-600 mb-2">
                🎥
              </span>
              <p className="font-medium text-sm sm:text-base text-center">
                Your high-quality showcase demo goes here.
              </p>
              <p className="text-xs text-gray-600 font-mono text-center">
                /public/demo/showcase.gif
              </p>
            </div>

            {/* Showcase Image */}
            <img
              src="/demo/showcase.gif"
              alt="Siftstrym Delete Interactive Showcase"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none group-hover:opacity-100 opacity-90 z-10 bg-gray-900/50"
              onError={(e) => {
                // UI Fix: Automatically hides the broken image icon if the user hasn't uploaded their GIF yet!
                e.currentTarget.style.display = "none";
              }}
            />

            {/* Glassmorphic overlay reflection for extra polish */}
            <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/2 to-white/5 pointer-events-none z-20"></div>
          </div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 px-6 py-20 border-y border-gray-700 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Modified for Safety & Speed
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              To avoid the tool spamming the server and risk getting you banned,
              Siftstrym Delete uses advanced logic to mimic human behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 bg-gray-800 border border-gray-700 rounded-2xl hover:bg-gray-700/30 transition-colors shadow-sm group">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-xl mb-4 border border-gray-700 group-hover:border-[#1D9BF0]/50 transition-colors">
                <Shield className="text-[#1D9BF0]" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Smart Rate Limits
              </h3>
              <p className="text-gray-400 text-sm">
                Intercepts HTTP 429 headers and applies exact exponential
                backoffs. Pauses exactly when X tells it to, and resumes
                automatically.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-gray-800 border border-gray-700 rounded-2xl hover:bg-gray-700/30 transition-colors shadow-sm group">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-xl mb-4 border border-gray-700 group-hover:border-yellow-500/50 transition-colors">
                <Clock className="text-yellow-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Humanized Jitter
              </h3>
              <p className="text-gray-400 text-sm">
                No robotic perfect timing. Introduces randomized mathematical
                delays (jitter) between actions to evade automated bot-detection
                bans.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-gray-800 border border-gray-700 rounded-2xl hover:bg-gray-700/30 transition-colors shadow-sm group">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-xl mb-4 border border-gray-700 group-hover:border-emerald-500/50 transition-colors">
                <EyeOff className="text-emerald-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Dry Run (Safe Mode)
              </h3>
              <p className="text-gray-400 text-sm">
                Measure twice, cut once. Simulate a deletion sweep to verify
                your date filters are perfectly accurate without risking your
                data.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-gray-800 border border-gray-700 rounded-2xl hover:bg-gray-700/30 transition-colors shadow-sm group">
              <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-xl mb-4 border border-gray-700 group-hover:border-indigo-500/50 transition-colors">
                <Zap className="text-indigo-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                State Persistence
              </h3>
              <p className="text-gray-400 text-sm">
                Accidentally close the tab? Siftstrym Delete securely caches
                processed Tweet IDs locally, instantly skipping them on the next
                run to save time.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 bg-gray-800 border border-gray-700 rounded-2xl shadow-sm lg:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 overflow-hidden">
              <div className="z-10">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Native Glassmorphic UI
                </h3>
                <p className="text-gray-400 text-sm max-w-md">
                  A beautiful, GPU-accelerated draggable dark-mode interface
                  injected directly into X.com. It doesn't block your timeline,
                  and it feels like it belongs there.
                </p>
              </div>
              {/* Abstract UI Mockup */}
              <div className="w-full sm:w-64 h-32 bg-gray-900 border border-gray-700 rounded-2xl p-4 shadow-sm z-10 flex flex-col gap-3 opacity-90">
                <div className="w-full h-5 bg-gray-800 rounded-xl flex items-center px-3 border border-gray-700">
                  <div className="w-2 h-2 rounded-full bg-[#1D9BF0] animate-pulse mr-2"></div>
                  <div className="w-24 h-2 bg-gray-600 rounded"></div>
                </div>
                <div className="w-full flex-1 border border-gray-700 border-dashed rounded-xl flex items-center justify-center text-gray-500 text-xs">
                  Draggable Panel
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Options */}
      <section
        id="install"
        className="relative z-10 px-6 py-24 max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Getting Started - Choose One
        </h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {/* Option 1: Userscript */}
          <div className="bg-gray-800 border border-[#1D9BF0]/50 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#1D9BF0] text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">
              Recommended
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
              1. Userscript
            </h3>
            <p className="text-gray-400 mb-6">
              Integrates directly into the X.com native sidebar, features state
              persistence, and auto-updates.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 border border-gray-700 text-xs font-bold text-gray-300 shrink-0 mt-0.5 shadow-sm">
                  1
                </div>
                <p className="text-sm text-gray-300">
                  Install{" "}
                  <a
                    href="https://www.tampermonkey.net/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1D9BF0] hover:underline"
                  >
                    Tampermonkey
                  </a>{" "}
                  or{" "}
                  <a
                    href="https://violentmonkey.github.io/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1D9BF0] hover:underline"
                  >
                    Violentmonkey
                  </a>
                  .
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 border border-gray-700 text-xs font-bold text-gray-300 shrink-0 mt-0.5 shadow-sm">
                  2
                </div>
                <p className="text-sm text-gray-300">
                  Click below to inject the script. Your extension will ask for
                  confirmation.
                </p>
              </div>
            </div>

            <a
              href={GITHUB_RAW_URL}
              className="mt-8 flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#1D9BF0] hover:bg-blue-600 text-white font-bold rounded-xl transition-colors shadow-sm"
            >
              Install Userscript (v4.0)
            </a>
          </div>

          {/* Option 2: Bookmarklet */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 sm:p-8 shadow-sm relative">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
              2. Bookmarklet
            </h3>
            <p className="text-gray-400 mb-6">
              A quick, temporary tool. No extension required. Click the bookmark
              to launch the UI anytime you are on X.com.
            </p>

            <div className="flex flex-col items-center justify-center py-8 bg-gray-900 border-2 border-dashed border-gray-700 rounded-2xl mb-6 group hover:border-[#1D9BF0]/50 transition-colors">
              <Bookmark
                className="text-[#1D9BF0] mb-4 opacity-50 group-hover:opacity-100 transition-opacity"
                size={32}
              />

              {/* Draggable Bookmarklet */}
              <a
                ref={bookmarkletRef}
                onClick={(e) => e.preventDefault()}
                title="Drag me to your bookmarks bar!"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white font-bold cursor-grab active:cursor-grabbing hover:bg-gray-700 transition-all shadow-sm"
              >
                <GripVertical size={18} className="text-[#1D9BF0]" />
                Siftstrym Delete
              </a>

              <p className="text-sm text-gray-400 mt-4 font-medium">
                ↑ Drag this button to Bookmarks Bar
              </p>
            </div>

            <p className="text-xs text-gray-500 text-center">
              Note: Bookmarklets cannot securely save progress across page
              refreshes like the Userscript can.
            </p>
          </div>
        </div>
      </section>

      {/* Lineage & Credits Section */}
      <section className="relative z-10 px-6 py-12 max-w-4xl mx-auto mb-12">
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-sm relative overflow-hidden">
          {/* Subtle background icon */}
          <Info className="absolute -right-4 -bottom-4 text-gray-700 opacity-20 w-48 h-48 pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center shadow-sm">
              <Shield className="text-[#1D9BF0]" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Project Lineage & Credits
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Siftstrym Delete is an open-source, modernized fork built upon
                the foundational logic conceived by the original developer of
                the{" "}
                <a
                  href="https://x-cleanup-tool.pages.dev/en/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1D9BF0] hover:underline font-medium"
                >
                  X-Cleanup-Tool
                </a>
                .
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                While the original project successfully identified how to
                intercept X.com's internal GraphQL API without requiring
                third-party OAuth access, <strong>Siftstrym Delete</strong>{" "}
                completely re-architects the execution layer. It introduced
                Smart Rate Limit headers, exponential backoff, humanized timing
                (jitter), state persistence, and a native React-inspired
                Glassmorphic UI to ensure maximum account safety and developer
                experience.
              </p>
              <div className="flex flex-col border-t border-gray-700 pt-6 mt-6">
                <p className="text-gray-300 text-sm font-semibold mb-2">
                  All credit for the original API interception methodology
                  belongs to the original developer.
                </p>
                <p className="text-gray-400 text-sm font-medium mb-4">
                  Siftstrym Delete is proudly licensed under the{" "}
                  <strong>MIT License</strong>.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  <strong>Project Origins & Privacy:</strong> Even though this
                  tool is a modernized fork of the original creator's logic,
                  this version was initially "vibe-coded" to add specific
                  functionality for personal use. Over time, I decided to
                  open-source the tool so that other people could choose between
                  using the original tool or this version. Most importantly, it
                  allows users to actively audit the code themselves to
                  definitively prove that the tool does not collect any personal
                  data and will not pose a privacy nightmare.
                </p>
                <div className="flex items-center text-left">
                  <a
                    href="https://www.buymeacoffee.com/mkhairulhan"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-sm rounded-lg overflow-hidden"
                  >
                    <img
                      src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=&slug=mkhairulhan&button_colour=FFDD00&font_colour=000000&font_family=Inter&outline_colour=000000&coffee_colour=ffffff"
                      alt="Buy me a coffee"
                      className="block h-10 w-auto"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-gray-700 bg-gray-900 pb-8">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">
          <span className="text-3xl mb-4 opacity-80 transition-all cursor-default flex items-center justify-center drop-shadow-sm">
            🧹
          </span>
          <p className="text-white font-semibold mb-2">Siftstrym Delete</p>
          <p className="text-gray-400 text-sm max-w-xl mb-6">
            An open-source tool for the community. Use responsibly. Automating
            actions via the web client violates X.com's Terms of Service. While
            this script uses new techniques to mask its behavior, use it at your
            own risk. Both the original author and I assume no liability for
            account restrictions, bans, or any other consequences.
          </p>

          <div className="flex flex-col items-center gap-4 text-sm text-gray-500 w-full max-w-2xl border-t border-gray-800 pt-8 mt-2">
            <div className="flex flex-wrap items-center justify-center gap-4 mb-2">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
                title="View on GitHub"
              >
                <MarkGithubIcon size={18} />
                <span>GitHub Repository</span>
                {stars !== null && (
                  <span className="flex items-center gap-1 bg-gray-800 px-2 py-0.5 rounded-full text-xs font-semibold border border-gray-700">
                    <StarIcon size={12} className="text-yellow-500" /> {stars}
                  </span>
                )}
              </a>
              <span className="hidden sm:inline-block text-gray-700">
                &bull;
              </span>
              <span className="flex items-center gap-1.5">
                <Shield size={14} className="text-[#1D9BF0]" />
                MIT License
              </span>
            </div>

            <p className="text-xs">
              Powered by open-source logic originally conceived by the{" "}
              <a
                href={X_CLEANUP_TOOL_URL}
                target="_blank"
                rel="noreferrer"
                className="text-[#1D9BF0] hover:underline font-medium"
              >
                X-Cleanup-Tool
              </a>{" "}
              developer.
              <br />
              Maintained by <strong>mkhairulhan</strong> &copy;{" "}
              {new Date().getFullYear()}.
            </p>
            <p className="text-[10px] text-gray-600 mt-2 uppercase tracking-wider font-semibold">
              X and Twitter are trademarks of X Corp.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
