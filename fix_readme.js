const fs = require('fs');

try {
    let rawText = fs.readFileSync('bookmarklet_raw.txt', 'utf8');
    
    // Clean all markdown string escapes from the javascript
    let jsCode = rawText.replace(/\\!/g, '!')
                        .replace(/\\[/g, '[')
                        .replace(/\\]/g, ']')
                        .replace(/\\</g, '<')
                        .replace(/\\>/g, '>')
                        .replace(/\\#/g, '#')
                        .replace(/\\*/g, '*')
                        .replace(/\\_/g, '_');

    // Fix the markdown-destroyed hyperlink inside the javascript code
    jsCode = jsCode.replace(/\[https:\/\/x\.com\/i\/api\/graphql\/\]\(https:\/\/x\.com\/i\/api\/graphql\/\)/g, 'https://x.com/i/api/graphql/');

    const newReadme = `# 🧹 Siftstrym Delete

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
2. [**Click here to install the script**](https://raw.githubusercontent.com/mkhairulhan/sift-delete/main/sift_delete.user.js).
3. Go to [x.com](https://x.com) and log in.
4. Look at the left-hand navigation menu (under Profile/More). Click the new **🧹 Bulk Deleter** button to open the interface.

### Option 2: Bookmarklet (Quick & Temporary)

If you don't want to install an extension, you can use the script as a bookmarklet. *Note: Bookmarklets cannot save state across page reloads and must be clicked manually every time.*

1. Create a new Bookmark in your browser.
2. Name it "X Deleter".
3. Copy the entire block of code from the dropdown below and paste it into the **URL** field of the bookmark.

<details>
<summary><strong>👉 Click here to reveal the full Bookmarklet Code</strong></summary>

\`\`\`javascript
${jsCode}
\`\`\`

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

## 🤝 Contributing

**I am not open for project contributions at the moment.**
I will keep the idea open in the future, but currently, I am actively managing and updating the script independently.

## 📄 License & Credits

This project is licensed under the **MIT License**.

**Credits:** This project is a completely re-architected and modernized fork based on the original logic conceived by the developer at [X-Cleanup-Tool](https://x-cleanup-tool.pages.dev/en/). All credit for the original interception methodology goes to them.

## ☕ Support Me

If you find this tool helpful and it saved you hours of manual deletion or organizing your account, please consider supporting my work!

<a href="https://buymeacoffee.com/mkhairulhan" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;">
</a>

---

*Open Source tool for the community. Use responsibly.*
`;

    fs.writeFileSync('README.md', newReadme);
    console.log("SUCCESS!");
} catch (error) {
    console.error("Error generating README:", error);
}
