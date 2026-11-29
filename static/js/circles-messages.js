// Version B253 (DD21): no content change; ?v bumped B252->B253 in lockstep (DD21 changes are in app.py and index.html: Personalized Insights / Week at a Glance no longer cut off, monthly e-mail report).
// Version B252 (DD20 = DD19 rev 1): no content change; ?v bumped B251->B252 in lockstep (ROUND RESULT: GREEN (review of DD19 found only minor functional / aesthetic issues; no major or moderate defects; fixes are in app.py and index.html, marked "DD20")).
// Version B251 (DD19 = DD18 rev 1): no content change; ?v bumped B250->B251 in lockstep (ROUND RESULT: YELLOW (review of DD18 found a small set of moderate issues, none critical; fixed in app.py and index.html, marked "DD19")).
// Version B250 (DD18): no content change; ?v bumped B249->B250 in lockstep (DD18 changes are in index.html and app.py: "Completed a check-in" trigger, trigger authorization review, performance items #P9-#P16).
// Version B249 (DD17 = DD16 rev 1): no content change; ?v bumped B248->B249 in lockstep (ROUND RESULT: GREEN (review of DD16 found only minor functional / aesthetic issues; no major or moderate defects); fixes are in index.html and app.py).
// Version B248 (DD16 = DD15 rev 1): no content change; ?v bumped B247->B248 in lockstep (ROUND RESULT: RED (review of DD15 found a MAJOR defect, fixed here, marked "DD16"); fixes are in index.html and app.py).
// Version B247 (DD15): no content change; ?v bumped B246->B247 in lockstep (app.py DD15 also appends this file's content hash to ?v at serve time).
// Version B246 (DD14 = DD13 rev 1): no content change; ?v bumped B245->B246 in lockstep.
// Version B245 (DD13 = DD12 rev 1): no content change; ?v bumped B244->B245 in lockstep.
// Version B244 (DD12): no content change; ?v bumped B243->B244 in lockstep.
// Version B243 (DD9 = DD8 rev 1): no content change; ?v bumped B242->B243 in lockstep.
// Version B242 (DD8 = DD7 rev 1): no content change; ?v bumped B241->B242 in lockstep.
// Version B241 (DD7): no content change; ?v bumped B240->B241 in lockstep.
// Version B240 (DD4 = DD3 rev 1): no content change; ?v bumped B239->B240 in lockstep.
// Version B239 (DD3 = DD2 rev 1): no content change; ?v bumped B238->B239 in lockstep.
// Version B238 (DD2): no content change; ?v bumped B237->B238 in lockstep.
// Version B237 (CC15 = CC14 rev 1): no content change; ?v bumped B236->B237 in lockstep.
// Version B236 (CC14): no content change; ?v bumped B235->B236 in lockstep.
// Version B235 (CC13 = C12 rev 1): no content change; ?v bumped B234->B235 in lockstep.
// Version B234 (C12): no content change; ?v bumped B233->B234 in lockstep.
// Version B233 (C7 = C6 rev 2): no content change; ?v bumped B232->B233 in lockstep.
// Version B232 (C6): no content change; ?v bumped B231->B232 in lockstep.
// Version B228 (A51 rev 6): no content change; ?v bumped B227->B228 in lockstep.
// Version B227 (A51 rev 5): no content change; ?v bumped B226->B227 in lockstep.
// Version B226 (A51 rev 4): no content change; ?v bumped B225->B226 in lockstep.
// Version B225 (A51 rev 3 — ROUND RESULT: GREEN): no content change; ?v bumped B224->B225 in lockstep.
// Version B224 (A51 rev 2 — ROUND RESULT: ORANGE): no content change; ?v bumped B223->B224 in lockstep.
// Version B223 (A51): no content change; ?v bumped B222->B223 in lockstep (F50-batch refresh).
// Version B222 (A32): no content change; ?v bumped B221->B222 in lockstep.
// Version B221 (A31): the message field asks phone keyboards for a "Send" key (enterkeyhint="send"; Enter already sends). ?v bumped B220->B221 in lockstep.
// Version B220 (Rnd 6): no content change; ?v bumped B219->B220 in lockstep.
// Version B219 (F21 rev 5): MINOR: text typed while a message is still sending is no longer wiped (nor its draft).
// Version B218 (F21 rev 4): ROUND RESULT: RED (major defects found in review of F21 rev 3: the back-navigation feature; parked here, see index). MINOR (privacy): message drafts are now keyed by member + recipient
//   ('msg_draft_<me>_<recipient>'), so an idle/expired logout no longer leaves them to the next account on the phone.
// Version B217 (F21 rev 3): no content change; ?v bumped B216->B217 in lockstep.
// Version B216 (F21 rev 2): ROUND RESULT: YELLOW (a small set of moderate issues found in review of F21; fixed here; none critical). Messages merged from the open thread are marked read
//   (the unread badge could come back on the chat just opened).
// Version B215 (F21): dormant-bug fixes, each marked "F21" in place (grep F21):
//   * showNotification (the live one on the Circles page, see the note there): every notice was red and gone in
//     3 s, including the crisis-support notice; now coloured by type, info stays 12 s, tap to close.
//   * sendMessage: double tap sent the message twice; switching chats mid-send wiped the other chat's draft.
//   * selectConversation: unread badge now clears locally; the open thread is fetched on its own and merged, so
//     threads beyond the newest 50+50 messages are complete.
//   * Following list asks for 100 entries (server default page is 50).
// MAINTAINER MAP: loaded by circles.html AND index.html (index.html's own functions with the same names, declared
//   later, win on index). Sections: toast polyfill -> formatMessageTime/_tsToUTCDate (server times are UTC without
//   "Z") -> CIRCLES MANAGEMENT -> MESSAGES SYSTEM (loadMessages, selectConversation, sendMessage, drafts in
//   localStorage 'msg_draft_<recipientId>', cleared at logout by index.html/parameters.html) -> CIRCLES PRIVACY ->
//   FOLLOWING. Message bodies are decrypted/encrypted transparently by e2ee.js (it wraps fetch for /api/messages).
//   Always escapeHtml() member text that goes into innerHTML.
// Version B214 (F18 rev 2): no content change; ?v bumped B213->B214 in lockstep.
// Version B213 (F18): no content change; ?v bumped B212->B213 in lockstep.
// Version B205 (F6): no content change; ?v bumped B204->B205 in lockstep.
// Version B204 (A94) audit 1 (pre-existing): escapeHtml() now escapes quotes and keeps 0.
// Version B204 (A94): otherwise no content change; ?v bumped B203->B204 in lockstep. Checked against the
//   new strict CSP: every inline handler this file builds is picked up by app.py's handler
//   bridge (no eval, string timers or javascript: links here).
// Version B201 (A92 audit round 1): no content change; ?v bumped B200->B201 in lockstep.
// Version B200 (A92): (referenced as ?v=B200). Copy only: the "Connected — choose a circle"
//   reason label now uses a colon in all 4 languages (long-dash cleanup). No logic change.
// Version B199 (A91): No functional change. Cache-bust lockstep only — the HTML ?v refs to this
//   file were bumped B198->B199 in sync with index/circles/parameters/about (about.html was stale
//   at B196 and was resynced this round). File content is otherwise identical to A81/B198.
// Version B198 (A81): (referenced as ?v=B198, in lockstep with index/circles/parameters/support).
//   loadCircleRecommendations() now ALSO lists mutual connections that are not yet in any circle
//   (via /api/following + /api/circles), so a connection APPROVED from the Connections page still
//   appears in the "Connection Options Pending for Classification" box to be sorted into a circle.
//   addToCircle() calls window.refreshCirclesBadge() (defined in index.html) so the Circles-menu
//   counter updates immediately. New i18n key circles.reason_connected_unclassified added in all 4
//   languages via addCircleTranslations() (no i18n.js change). Additive only; no existing circle
//   logic changed. Cache-bust sync B197 -> B198.
// Version B196 (A51): (referenced as ?v=B196, in lockstep with index/circles/parameters).
//   H2 (Hebrew note): showCircleAddMenu() no longer uses a browser prompt() that asked the user
//   to TYPE "1/2/3" to classify a connection into a circle. It now opens a clean, self-contained,
//   tappable button popup (three labelled circle choices + a short description each, RTL-aware).
//   Same signature and same addToCircle() call, so both callers — the "Add to Circle" button on a
//   pending connection request and the circles list — get the nicer picker with no other change.
//   Additive only. Cache-bust sync B185 -> B196.
//
// Version B185 (A41): (referenced as ?v=B185, in lockstep with index/circles/parameters).
//   TIMEZONE FIX: formatMessageTime() now parses the backend's naive-UTC timestamps as UTC
//   (via _tsToUTCDate) instead of local time, so "Just now / min ago / same-day time / Yesterday"
//   and the fallback date are correct for non-UTC users. Idempotent — timestamps that already
//   carry a Z/offset are untouched; the two message-to-message comparisons elsewhere were left
//   as-is (comparing two backend timestamps is unaffected by the shared offset). CSRF for the
//   POST/DELETE calls in this file is handled centrally by the i18n.js fetch interceptor.
// Version B175 (A26): (referenced as ?v=B175). ONE additive change - sendMessage() now
// reads the response body and surfaces `support_notice` when the backend delivers a
// message containing a crisis disclosure. index.html already did this; without the
// same handling a member reaching out from the Circles page saw no resources at all.
// No existing logic changed.
// Version B145 (A12 audit): cache-bust sync only (referenced as ?v=B145). No functional changes in this file.
// Version B140 (A12): cache-bust sync only (referenced as ?v=B140). No functional changes in this file.
// Version B135 (A8): cache-bust sync only (referenced as ?v=B135). No functional changes in this file.
// Circles and Messages Management System with i18n support
// B110: Cache-buster sync to B110; no functional changes in this file.
// B105: Cache-buster sync to B105; no functional changes in this file.
// B30: Cache-buster sync to B30; no functional changes in this file
// B20: Cache-buster sync to B20; no functional changes in this file
// B7: Cache-buster sync to B7; no functional changes in this file
// C30: Cache-buster sync to C30; no functional changes in this file
// C25: Cache-buster sync to C25; no functional changes in this file
// C20: Cache-buster sync to C20; no functional changes in this file
// C15: Added message draft saving — drafts auto-save to localStorage per recipient,
//   restore when conversation is reopened, clear on successful send.
// C13: Cache-buster version sync to C13; no functional changes in this file
// C9: Cache-buster version sync to C9; no functional changes in this file
// C7: Cache-buster version sync to C7; no functional changes in this file
// G15: Cache-buster version sync; no functional changes in this file
// G13: Cache-buster version sync; no functional changes in this file

// Complete Fixed Version Lang with null safety and proper error handling

// 10Link: Circle member names now clickable to navigate to profile (uses /?view=profile&user_id=)
// 10LinkN: Confirmed createMemberElement has clickable names - actual fix was in index.html updateCircleDisplay()
// 10LinkN2: Fixed color from var(--primary) to hardcoded #667eea - var(--primary) resolves to muted gray #6B8BA4
// 10LinkN3: Fixed THIRD rendering path - updateCircleDisplay() at line ~1158 also had plain member-name without onclick
// PJ501 Changes: Added block check to viewUserProfileFromSearch, Fixed Block button translation
// PJ601 Changes: Block/Unblock toggle in search results
// PJ602 Changes: Fixed Follow button width
// PJ703 Changes: Version update only
// PJ704 Changes: Backend fix for alerts - no frontend changes needed
// PJ702 Changes: Version sync with indexPhase702 and circlesPhase702
// PJ703 Changes: Version sync - no functional changes needed for circles-messages.js
// MVP-FIX: Replaced alert() with toast notifications

// ============================================================
// Version Lang - Replaced hardcoded English notification strings with i18n translation keys
// Notification Polyfill - ensures showNotification always works
// ============================================================
(function() {
    if (typeof window.showNotification !== 'function') {
        // Create toast container if it doesn't exist
        function ensureToastContainer() {
            let container = document.getElementById('toastContainer');
            if (!container) {
                container = document.createElement('div');
                container.id = 'toastContainer';
                container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:10000;display:flex;flex-direction:column;gap:10px;';
                document.body.appendChild(container);
            }
            return container;
        }

        window.showNotification = function(message, type) {
            type = type || 'info';
            const container = ensureToastContainer();
            
            const toast = document.createElement('div');
            const colors = {
                success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                info: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
            };
            
            toast.style.cssText = 'padding:16px 24px;border-radius:12px;color:white;font-weight:500;box-shadow:0 4px 20px rgba(0,0,0,0.2);display:flex;align-items:center;gap:12px;max-width:350px;animation:toastSlideIn 0.3s ease;background:' + (colors[type] || colors.info);
            
            // Add animation keyframes if not present
            if (!document.getElementById('toastAnimStyles')) {
                const style = document.createElement('style');
                style.id = 'toastAnimStyles';
                style.textContent = '@keyframes toastSlideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes toastSlideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';
                document.head.appendChild(style);
            }
            
            const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
            
            const iconSpan = document.createElement('span');
            iconSpan.textContent = icons[type] || icons.info;
            toast.appendChild(iconSpan);
            
            const msgSpan = document.createElement('span');
            msgSpan.textContent = message;
            toast.appendChild(msgSpan);
            
            const closeBtn = document.createElement('button');
            closeBtn.textContent = '×';
            closeBtn.style.cssText = 'background:none;border:none;color:white;font-size:18px;cursor:pointer;margin-inline-start:auto;opacity:0.8;';
            closeBtn.onclick = function() { removeToast(toast); };
            toast.appendChild(closeBtn);
            
            container.appendChild(toast);
            
            function removeToast(t) {
                if (!t || !t.parentNode) return;
                t.style.animation = 'toastSlideOut 0.3s ease forwards';
                setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
            }
            
            setTimeout(function() { removeToast(toast); }, 5000);
        };
        
        console.log('[circles-messages.js] Notification polyfill installed');
    }
})();

// Translation helper
const translateCircle = (key) => {
    return window.i18n && window.i18n.translate ? window.i18n.translate(key) : key;
};


// Wait for i18n to be ready
function waitForI18n() {
    return new Promise((resolve) => {
        if (window.i18n && window.i18n.t) {
            resolve();
        } else {
            const checkInterval = setInterval(() => {
                if (window.i18n && window.i18n.t) {
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 50);
            // Timeout after 5 seconds
            setTimeout(() => {
                clearInterval(checkInterval);
                resolve();
            }, 5000);
        }
    });
}

// ============================================================
// Time formatting function with null safety
// ============================================================
function formatMessageTime(timestamp) {
    try {
        if (!timestamp) return t('messages.unknown_time', 'Unknown time');

        const now = new Date();
        const msgTime = _tsToUTCDate(timestamp);  // A41: parse backend naive-UTC as UTC

        if (isNaN(msgTime.getTime())) {
            return t('messages.unknown_time', 'Unknown time');
        }

        const diffSeconds = Math.floor((now - msgTime) / 1000);

        // Just now (less than 60 seconds)
        if (diffSeconds < 60) {
            return t('messages.just_now', 'Just now');
        }

        // Minutes ago
        if (diffSeconds < 3600) {
            const minutes = Math.floor(diffSeconds / 60);
            return `${minutes} ${t('messages.minutes_ago', 'min ago')}`;
        }

        // Hours ago (same day)
        if (msgTime.toDateString() === now.toDateString()) {
            return msgTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        // Yesterday
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        if (msgTime.toDateString() === yesterday.toDateString()) {
            return t('messages.yesterday', 'Yesterday');
        }

        // Older messages
        return msgTime.toLocaleDateString();
    } catch (error) {
        console.error('Error formatting time:', error);
        return t('messages.unknown_time', 'Unknown time');
    }
}

// ============================================================
// Safe HTML escape function
// ============================================================
function escapeHtml(text) {
    // B204 audit 1 (pre-existing): this global copy can replace index's escapeHtml (same name,
    // loaded later), so it now matches it: 0 renders as "0" (was ''), and quotes are escaped so
    // the result is also safe inside quoted HTML attributes.
    if (text === null || text === undefined) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// A41: parse a backend timestamp as UTC. The API emits naive ISO datetimes with no timezone
// suffix; `new Date(that)` would read them as LOCAL time and skew relative labels for non-UTC
// users. Append 'Z' only for a bare (offset-less) datetime so values that already carry a
// Z/±HH:MM offset, or are non-standard, are left to the native parser. Idempotent and safe.
function _tsToUTCDate(s) {
    if (s instanceof Date) return s;
    if (typeof s === 'string') {
        const v = s.trim();
        if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(v)) {
            return new Date(v.replace(' ', 'T') + 'Z');
        }
        return new Date(v);
    }
    return new Date(s);
}

// ===================
// CIRCLES MANAGEMENT
// ===================
window.circlesHTML = `
<div class="circles-container">
    <style>
        .circles-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        .circles-header {
            text-align: center;
            margin-bottom: 30px;
        }

        .circles-header h1 {
            color: #667eea;
            font-size: 2.5em;
            margin-bottom: 10px;
        }

.circle-privacy-section {
            max-width: 600px;
            margin: 0 auto 30px;
            padding: 20px;
            background: white;
            border-radius: 15px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .circle-privacy-section label {
            display: block;
            font-size: 16px;
            font-weight: 600;
            color: #667eea;
            margin-bottom: 10px;
        }

        .circle-privacy-section .privacy-select {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #e1e8ed;
            border-radius: 10px;
            font-size: 16px;
            background: white;
            cursor: pointer;
            transition: all 0.3s;
        }

        .circle-privacy-section .privacy-select:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }






        .user-search {
            max-width: 600px;
            margin: 0 auto 40px;
            position: relative;
        }

        .search-input {
            width: 100%;
            padding: 15px 50px 15px 20px;
            border: 2px solid #e1e8ed;
            border-radius: 30px;
            font-size: 16px;
            transition: all 0.3s;
        }

        .search-input:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .search-btn {
            position: absolute;
            right: 5px;
            top: 50%;
            transform: translateY(-50%);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            color: white;
            cursor: pointer;
            transition: all 0.3s;
        }

        .search-results {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            margin-top: 10px;
            max-height: 300px;
            overflow-y: auto;
            display: none;
            z-index: 10;
        }

      .search-results.active {
    display: block !important;
    visibility: visible !important;
    z-index: 9999 !important;
}

        .search-result-item {
            padding: 15px 20px;
            border-bottom: 1px solid #f0f0f0;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: background 0.2s;
        }

        .search-result-item:hover {
            background: #f8f9fa;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .user-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        }

        .add-to-circle-btn {
            background: #667eea;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 20px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s;
        }

        .add-to-circle-btn:hover {
            background: #764ba2;
        }

        .circles-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
        }

        .circle-card {
            background: white;
            border-radius: 20px;
            padding: 25px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
            transition: all 0.3s;
        }

        .circle-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .circle-header {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #f0f0f0;
        }

        .circle-icon {
            font-size: 2em;
        }

        .circle-title {
            font-size: 1.5em;
            color: #2d3436;
            font-weight: 600;
        }

        .circle-count {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 14px;
            margin-left: auto;
        }

        .circle-members {
            max-height: 300px;
            overflow-y: auto;
        }

        .member-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 10px;
            border-radius: 10px;
            transition: background 0.2s;
        }

        .member-item:hover {
            background: #f8f9fa;
        }

        .member-name {
            flex-grow: 1;
            color: #2d3436;
        }

        .remove-btn {
            background: #ff6b6b;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 12px;
            opacity: 0;
            transition: all 0.3s;
        }

        .member-item:hover .remove-btn {
            opacity: 1;
        }

        .empty-state {
            text-align: center;
            padding: 40px;
            color: #8898aa;
        }

        .empty-state-icon {
            font-size: 3em;
            margin-bottom: 15px;
            opacity: 0.5;
        }
    </style>

  <div class="circles-header">
            <h1 data-i18n="circles.title">Your Circles</h1>
            <p style="color: #8898aa;" data-i18n="circles.subtitle">Organize your connections</p>
        </div>

        <!-- Language Selector -->
        <div style="text-align: center; margin-bottom: 20px;">
            <label for="languageSelect" style="margin-inline-end: 10px; color: #8898aa;" data-i18n="settings.language">Language:</label>
            <select id="languageSelect" onchange="window.i18n.setLanguage(this.value)" style="padding: 8px 15px; border: 2px solid #dfe1e6; border-radius: 8px; font-size: 14px; background: white; cursor: pointer;">
                <option value="en">English</option>
                <option value="he">עברית (Hebrew)</option>
                <option value="ar">العربية (Arabic)</option>
                <option value="ru">Русский (Russian)</option>
            </select>
        </div>

      <!-- Circle Privacy Selector -->
<div class="circle-privacy-section" id="circlesPrivacySelector" style="display: none;">
    <label data-i18n="circles.privacy_label">Circle Visibility</label>
    <select id="circlesPrivacySelect" class="privacy-select" onchange="updateCirclesPrivacy(this.value)">
        <option value="public" data-i18n="privacy.public">General</option>
        <option value="class_b" data-i18n="privacy.class_b">Close Friends</option>
        <option value="class_a" data-i18n="privacy.class_a">Family</option>
        <option value="private" data-i18n="privacy.private">Private</option>
    </select>
</div>

        <div class="user-search">
        <input type="text" class="search-input" id="userSearchInput" data-i18n="circles.search_placeholder" placeholder="Search users...">
        <button class="search-btn" onclick="searchUsers()">🔍</button>
        <div class="search-results" id="searchResults"></div>
    </div>

    <!-- Recommended Users to Add to Circle Section -->
    <div id="circleRecommendationsSection" style="max-width: 600px; margin: 0 auto 30px; background: white; border-radius: 15px; padding: 20px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);">
        <h3 style="color: #667eea; margin-bottom: 15px;" data-i18n="circles.recommended_title">Connection Options Pending for Classification</h3>
        <div id="circleRecommendationsList" style="max-height: 300px; overflow-y: auto;"></div>
    </div>

<div class="circles-grid">
        <div class="circle-card" data-circle="general">
            <div class="circle-header">
                <span class="circle-icon">👥</span>
                <span class="circle-title" data-i18n="circles.title_public">General</span>
                <span class="circle-count" id="publicCount">0</span>
            </div>
            <div class="circle-members" id="publicMembers">
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <p data-i18n="circles.no_members">No members yet</p>
                </div>
            </div>
        </div>

        <div class="circle-card" data-circle="close_friends">
            <div class="circle-header">
                <span class="circle-icon">❤️</span>
                <span class="circle-title" data-i18n="circles.title_class_b">Close Friends</span>
                <span class="circle-count" id="class_bCount">0</span>
            </div>
            <div class="circle-members" id="class_bMembers">
                <div class="empty-state">
                    <div class="empty-state-icon">❤️</div>
                    <p data-i18n="circles.no_members">No members yet</p>
                </div>
            </div>
        </div>

        <div class="circle-card" data-circle="family">
        <div class="circle-header">
                <span class="circle-icon">👨‍👩‍👧‍👦</span>
                <span class="circle-title" data-i18n="circles.title_class_a">Family</span>
                <span class="circle-count" id="class_aCount">0</span>
            </div>
            <div class="circle-members" id="class_aMembers">
                <div class="empty-state">
                    <div class="empty-state-icon">👨‍👩‍👧‍👦</div>
                    <p data-i18n="circles.no_members">No members yet</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Home Button - INSERT THIS SECTION -->
    <div style="text-align: center; margin-top: 40px; margin-bottom: 20px;">
        <button onclick="window.location.href='/'" style="
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
            color: white;
            border: none;
            padding: 15px 40px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(40, 167, 69, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(40, 167, 69, 0.3)'">
            <span style="font-size: 20px;">🏠</span>
            <span data-i18n="nav.home">Home</span>
        </button>
    </div>
    <!-- End Home Button -->

</div>
`;

// Circles Data Storage - maps backend names to frontend display
let circlesData = {
    general: [],      // Maps to "Public" display
    close_friends: [], // Maps to "Close Friends" display
    family: []        // Maps to "Family" display
};


let isLoadingCircles = false;
let loadCirclesTimeout = null;
// Prevent rapid language switching
let lastLanguageChange = 0;
const LANGUAGE_CHANGE_DELAY = 500; // ms


// NEW: Function to show private circles message
function showPrivateCirclesMessage() {
    const container = document.querySelector('.circles-grid');
    if (container) {
        container.innerHTML = `
            <div style="
                grid-column: 1 / -1;
                text-align: center;
                padding: 40px;
                background: white;
                border-radius: 15px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            ">
                <div style="font-size: 48px; margin-bottom: 20px;">🔒</div>
                <h3 style="color: #667eea; margin-bottom: 10px;" data-i18n="circles.private_title">${translateCircle('circles.private_title') || 'Private Circles'}</h3>
                <p style="color: #8898aa;">This user's circles are private.</p>
            </div>
        `;
    }
}






// Load circles from backend
// Load circles from backend
async function loadCircles() {
    // Debounce: prevent multiple simultaneous loads
    if (isLoadingCircles) {
        console.log('Already loading circles, skipping duplicate call...');
        return;
    }

    // Clear any pending timeout
    if (loadCirclesTimeout) {
        clearTimeout(loadCirclesTimeout);
    }

    isLoadingCircles = true;

    try {
        // NEW: Check if viewing another user's circles
        const urlParams = new URLSearchParams(window.location.search);
        const viewingUserId = urlParams.get('user_id');

        // CRITICAL: Load privacy setting FIRST before loading circles
        // This ensures the dropdown shows the correct value
        await loadCirclesPrivacy(viewingUserId);

        // Build URL with optional user_id parameter
        let url = '/api/circles';
        if (viewingUserId) {
            url += `?user_id=${viewingUserId}`;
            console.log(`Loading circles for user ${viewingUserId}`);
        } else {
            console.log('Loading own circles');
        }

        const response = await fetch(url);
        if (response.status === 401) {
            window.location.href = '/';
            return;
        }

        const circles = await response.json();

        // Disable/enable privacy dropdown based on viewing context
        const privacySelect = document.getElementById('circlesPrivacySelect');
        if (privacySelect) {
            privacySelect.disabled = viewingUserId ? true : false;
        }



        console.log('Loaded circles data:', circles);

        // Store globally for debugging
        window.circlesData = circles;

        // Check if circles are private
      // Check if circles are private
        if (circles.private) {
            // Display privacy message for all circle types - ALWAYS show the same message
            const publicMembers = document.getElementById('publicMembers');
            const classBMembers = document.getElementById('class_bMembers');
            const classAMembers = document.getElementById('class_aMembers');

           const privateMessage = `
                <div class="empty-state">
                    <div class="empty-state-icon">🔒</div>
                    <p data-i18n="circles.circles_private">Circles set to private</p>
                </div>`;

            // ALWAYS show private message regardless of whether circles have members or not
            if (publicMembers) {
                publicMembers.innerHTML = privateMessage;
            }
            if (classBMembers) {
                classBMembers.innerHTML = privateMessage;
            }
            if (classAMembers) {
                classAMembers.innerHTML = privateMessage;
            }

            // RE-APPLY TRANSLATIONS after setting innerHTML
           // RE-APPLY TRANSLATIONS after setting innerHTML
if (window.i18n && window.i18n.applyLanguage) {
    const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : 'en';
    console.log('Applying language to private message:', currentLang);
    window.i18n.applyLanguage(currentLang);
}

            // Set counts to 0
            const publicCount = document.getElementById('publicCount');
            const classBCount = document.getElementById('class_bCount');
            const classACount = document.getElementById('class_aCount');
            if (publicCount) publicCount.textContent = '0';
            if (classBCount) classBCount.textContent = '0';
            if (classACount) classACount.textContent = '0';

            return;
}
      // Update display for Public - Backend NOW returns 'public'
        const publicMembers = document.getElementById('publicMembers');
        if (publicMembers) {
            if (circles.public && circles.public.length > 0) {
                publicMembers.innerHTML = '';
                circles.public.forEach(member => {
                    const memberDiv = createMemberElement(member, 'public');
                    publicMembers.appendChild(memberDiv);
                });
            } else {
                publicMembers.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">👥</div>
                        <p data-i18n="circles.no_members">No members yet</p>
                    </div>`;
            }
            // A21 (dormant-bug fix): guard the .length read — circles.public can be null/absent
            // (the render block above already treats it as optional). An unguarded read here threw
            // and aborted loadCircles() mid-way, leaving Class B / Class A unrendered.
            document.getElementById('publicCount').textContent = (circles.public && circles.public.length) || 0;
        }

        // Update display for Class B/Friends - Backend NOW returns 'class_b'
        const classBMembers = document.getElementById('class_bMembers');
        if (classBMembers) {
            if (circles.class_b && circles.class_b.length > 0) {
                classBMembers.innerHTML = '';
                circles.class_b.forEach(member => {
                    const memberDiv = createMemberElement(member, 'class_b');
                    classBMembers.appendChild(memberDiv);
                });
            } else {
                classBMembers.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">❤️</div>
                        <p data-i18n="circles.no_members">No members yet</p>
                    </div>`;
            }
            document.getElementById('class_bCount').textContent = (circles.class_b && circles.class_b.length) || 0;  // A21: null-safe (see publicCount)
        }

        // Update display for Class A/Family - Backend NOW returns 'class_a'
        const classAMembers = document.getElementById('class_aMembers');
        if (classAMembers) {
            if (circles.class_a && circles.class_a.length > 0) {
                classAMembers.innerHTML = '';
                circles.class_a.forEach(member => {
                    const memberDiv = createMemberElement(member, 'class_a');
                    classAMembers.appendChild(memberDiv);
                });
            } else {
                classAMembers.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">👨‍👩‍👧‍👦</div>
                        <p data-i18n="circles.no_members">No members yet</p>
                    </div>`;
            }
            document.getElementById('class_aCount').textContent = (circles.class_a && circles.class_a.length) || 0;  // A21: null-safe (see publicCount)
        }

        // Re-apply translations after modifying DOM
        if (window.i18n && window.i18n.applyLanguage) {
            const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : 'en';
            window.i18n.applyLanguage(currentLang);
        }

        updateCircleTitles();

        // Load circle recommendations
        loadCircleRecommendations();

    } catch (error) {
        console.error('Error loading circles:', error);
        if (window.showMessage) {
            window.showMessage(translateCircle('circles.error_loading') || 'Error loading circles', 'error');
        }
    } finally {
        // Reset the loading flag after a short delay to prevent rapid successive calls
        loadCirclesTimeout = setTimeout(() => {
            isLoadingCircles = false;
        }, 300);
    }
}



// Load recommended users to add to circles
async function loadCircleRecommendations() {
    console.log('[CircleRecs] ========================================');
    console.log('[CircleRecs] Starting loadCircleRecommendations...');
    console.log('[CircleRecs] Time:', new Date().toISOString());
    
    try {
        const recommendationsContainer = document.getElementById("circleRecommendationsList");
        if (!recommendationsContainer) {
            console.error('[CircleRecs] ERROR: Container #circleRecommendationsList not found in DOM');
            return;
        }
        console.log('[CircleRecs] Container found');

        // A81: the "to classify" box is strictly about MY OWN connections. When viewing ANOTHER
        // user's circles (?user_id= / window.viewingUserId), do NOT render it — otherwise MY
        // pending requests and MY connections would appear on their page. Hide the section and
        // bail; re-show it for my own circles. (Also fixes the pre-existing A80 leak where my
        // received requests were shown on another user's circles page.)
        const _rSection = document.getElementById("circleRecommendationsSection");
        const _rViewingUserId = new URLSearchParams(window.location.search).get("user_id") ||
                                (typeof window !== "undefined" && window.viewingUserId) || null;
        if (_rViewingUserId) {
            recommendationsContainer.innerHTML = "";
            if (_rSection) _rSection.style.display = "none";
            return;
        }
        if (_rSection) _rSection.style.display = "";

        // Show loading state
        recommendationsContainer.innerHTML = `<p style="color: #8898aa; text-align: center;">Loading requests...</p>`;

        // T2: Fetch pending follow requests (same source as Connection Requests tab)
        console.log('[CircleRecs] Fetching /api/follow-requests/received...');
        const response = await fetch("/api/follow-requests/received", {
            credentials: 'include'
        });
        
        console.log('[CircleRecs] Response status:', response.status);
        console.log('[CircleRecs] Response ok:', response.ok);
        
        if (!response.ok) {
            console.error("[CircleRecs] FAILED to load follow requests");
            console.error("[CircleRecs] Status:", response.status);
            const errorText = await response.text();
            console.error("[CircleRecs] Response body:", errorText);
            recommendationsContainer.innerHTML = `<p style="color: #8898aa; text-align: center;" data-i18n="circles.no_recommendations">No pending requests</p>`;
            return;
        }

        const data = await response.json();
        console.log('[CircleRecs] Response data:', JSON.stringify(data, null, 2));

        const requests = data.requests || [];

        // A81: also surface mutual connections that are NOT yet sorted into any circle, so a
        // connection APPROVED from the Connections page (which only creates the follow, not a
        // circle membership) still appears here to be classified. Frontend-only — reuses the
        // existing /api/following and /api/circles endpoints. A connection drops off this list
        // the moment it is placed into a circle.
        let unclassified = [];
        try {
            const pendingIds = new Set(requests.map(r => Number(r.requester_id)));
            const myCirclesRes = await fetch('/api/circles', { credentials: 'include' });
            // A81: paginate /api/following (backend caps per_page at 100) so a user with >100
            // connections isn't silently undercounted in the "to classify" list.
            let following = [];
            let page = 1, guard = 0;
            while (guard++ < 20) {
                const fr = await fetch('/api/following?per_page=100&page=' + page, { credentials: 'include' });
                if (!fr.ok) break;
                const fd = await fr.json();
                const arr = fd.following || [];
                following = following.concat(arr);
                const pages = fd.pages || 1;
                if (page >= pages || arr.length === 0) break;
                page++;
            }
            if (myCirclesRes.ok) {
                const myCircles = await myCirclesRes.json();
                const circledIds = new Set();
                ['public', 'class_b', 'class_a', 'general', 'close_friends', 'family'].forEach(k => {
                    (myCircles && myCircles[k] ? myCircles[k] : []).forEach(m => {
                        if (m && m.id != null) circledIds.add(Number(m.id));
                    });
                });
                unclassified = following.filter(u =>
                    u && u.follows_you && !circledIds.has(Number(u.id)) && !pendingIds.has(Number(u.id))
                );
                console.log('[CircleRecs] Unclassified connections:', unclassified.length);
            }
        } catch (e) {
            console.error('[CircleRecs] Could not load unclassified connections:', e);
        }

        if (requests.length === 0 && unclassified.length === 0) {
            console.log('[CircleRecs] Nothing to classify');
            recommendationsContainer.innerHTML = `<p style="color: #8898aa; text-align: center;" data-i18n="circles.no_recommendations">No pending requests</p>`;
            if (window.i18n && window.i18n.applyLanguage) {
                window.i18n.applyLanguage(window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : "en");
            }
            return;
        }

        console.log('[CircleRecs] Building HTML for', requests.length, 'pending requests');
        let html = "";
        requests.forEach((req, index) => {
            console.log(`[CircleRecs] Req ${index + 1}: ${req.requester_name} (${req.selected_city || 'no city'})`);
            // Escape username for onclick to prevent XSS and quote issues
            // A21 (XSS): unicode-escape so the value is safe as a single-quoted onclick arg INSIDE a
            // double-quoted attribute. The old `\\'`/`\\"` form did not neutralize a `"` (backslash
            // is not an HTML-attribute escape), leaving an attribute-breakout XSS.
            const escapedUsername = String(req.requester_name || '').replace(/[\\'"<>&]/g,
                c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
            // A21 (XSS): escapedUsername only neutralizes the JS-string context inside onclick;
            // fields rendered into innerHTML still need HTML-escaping. Escape name/initial/city so a
            // scripted requester_name or selected_city can't run in the viewer's session.
            const recSafeName = escapeHtml(req.requester_name || 'U');
            const recSafeInitial = escapeHtml(((req.requester_name || 'U')[0] || 'U').toUpperCase());
            const recSafeCity = escapeHtml(req.selected_city || '');
            html += `
                <div class="member-item" style="display: flex; align-items: center; gap: 15px; padding: 12px; border-radius: 10px; transition: background 0.2s; margin-bottom: 8px; background: #f8f9fa;">
                    <div class="user-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: ${req.avatar_color || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold;">
                        ${recSafeInitial}
                    </div>
                    <div style="flex-grow: 1;">
                        <div style="font-weight: 600; color: #667eea; cursor: pointer;" 
                             onclick="window.location.href='/?view=profile&user_id=${req.requester_id}'"
                             onmouseover="this.style.textDecoration='underline'" 
                             onmouseout="this.style.textDecoration='none'">${recSafeName}</div>
                        <div style="font-size: 12px; color: #8898aa;" data-i18n="circles.reason_pending_request">Sent you a connection request</div>
                        ${req.selected_city ? `<div style="font-size: 11px; color: #adb5bd;">📍 ${recSafeCity}</div>` : ""}
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button onclick="showCircleAddMenu(${req.requester_id}, '${escapedUsername}')" 
                            style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.3s;"
                            onmouseover="this.style.transform='scale(1.05)'" 
                            onmouseout="this.style.transform='scale(1)'">
                            <span data-i18n="circles.add_to_circle">Add to Circle</span>
                        </button>
                        <button onclick="(typeof blockUser === 'function' ? blockUser : blockUserFromSearch)(${req.requester_id}, '${escapedUsername}')" 
                            style="background: #ef4444; color: white; border: none; padding: 8px 12px; border-radius: 20px; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.3s;"
                            onmouseover="this.style.transform='scale(1.05)'; this.style.background='#dc2626';" 
                            onmouseout="this.style.transform='scale(1)'; this.style.background='#ef4444';">
                            <span data-i18n="following.block">Block</span>
                        </button>
                    </div>
                </div>
            `;
        });

        // A81: append the "connected but not yet in a circle" entries after the pending requests.
        // Same "Add to Circle" picker; no Accept/Block needed since they are already connections.
        unclassified.forEach((u) => {
            const uName = u.display_name || u.username || 'User';
            const uSafeName = escapeHtml(uName);
            const uSafeInitial = escapeHtml((uName[0] || 'U').toUpperCase());
            const uSafeCity = escapeHtml(u.selected_city || '');
            // Same JS-string hardening used for pending requests above.
            const uJsName = String(uName).replace(/[\\'"<>&]/g,
                c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
            html += `
                <div class="member-item" style="display: flex; align-items: center; gap: 15px; padding: 12px; border-radius: 10px; transition: background 0.2s; margin-bottom: 8px; background: #f1f8f4;">
                    <div class="user-avatar" style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; display: flex; align-items: center; justify-content: center; font-weight: bold;">
                        ${uSafeInitial}
                    </div>
                    <div style="flex-grow: 1;">
                        <div style="font-weight: 600; color: #667eea; cursor: pointer;"
                             onclick="window.location.href='/?view=profile&user_id=${Number(u.id)}'"
                             onmouseover="this.style.textDecoration='underline'"
                             onmouseout="this.style.textDecoration='none'">${uSafeName}</div>
                        <div style="font-size: 12px; color: #20a144;" data-i18n="circles.reason_connected_unclassified">Connected: choose a circle</div>
                        ${u.selected_city ? `<div style="font-size: 11px; color: #adb5bd;">📍 ${uSafeCity}</div>` : ""}
                    </div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button onclick="showCircleAddMenu(${Number(u.id)}, '${uJsName}')"
                            style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 14px; font-weight: 500; transition: all 0.3s;"
                            onmouseover="this.style.transform='scale(1.05)'"
                            onmouseout="this.style.transform='scale(1)'">
                            <span data-i18n="circles.add_to_circle">Add to Circle</span>
                        </button>
                    </div>
                </div>
            `;
        });

        recommendationsContainer.innerHTML = html;

        if (window.i18n && window.i18n.applyLanguage) {
            const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : "en";
            window.i18n.applyLanguage(currentLang);
        }

        console.log('[CircleRecs] SUCCESS: Displayed', requests.length, 'pending +', unclassified.length, 'unclassified');
        console.log('[CircleRecs] ========================================');

    } catch (error) {
        console.error("[CircleRecs] EXCEPTION in loadCircleRecommendations:");
        console.error("[CircleRecs] Error:", error);
        console.error("[CircleRecs] Stack:", error.stack);
        const recommendationsContainer = document.getElementById("circleRecommendationsList");
        if (recommendationsContainer) {
            recommendationsContainer.innerHTML = `<p style="color: #8898aa; text-align: center;" data-i18n="circles.no_recommendations">No pending requests</p>`;
        }
    }
}

// Show menu to select which circle to add user to.
// A51 (Hebrew note H2): the old flow used a browser prompt() asking the user to TYPE "1, 2 or 3"
// — cumbersome and easy to get wrong, and it can't be styled or localised well. Replaced with a
// clean, self-contained, tappable button popup (one card, three labelled circle buttons + a
// short description of each). Same signature and same addToCircle(userId, circleType) call, so
// every existing caller — the "Add to Circle" button on a pending connection request and the
// circles list — now shows the nicer picker with no other change. RTL-aware; no dependencies.
function showCircleAddMenu(userId, username) {
    const currentLang = window.i18n && window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : "en";

    const labels = {
        "en": { public: "General", close_friends: "Close Friends", family: "Family",
                title: "Add to which circle?", cancel: "Cancel",
                d_public: "Acquaintances", d_close: "People you trust", d_family: "Closest people" },
        "he": { public: "כללי", close_friends: "חברים קרובים", family: "משפחה",
                title: "להוסיף לאיזה מעגל?", cancel: "ביטול",
                d_public: "מכרים", d_close: "אנשים שאתם סומכים עליהם", d_family: "האנשים הקרובים ביותר" },
        "ar": { public: "عام", close_friends: "أصدقاء مقربون", family: "عائلة",
                title: "إضافة إلى أي دائرة؟", cancel: "إلغاء",
                d_public: "معارف", d_close: "أشخاص تثق بهم", d_family: "الأقرب إليك" },
        "ru": { public: "Общий", close_friends: "Близкие друзья", family: "Семья",
                title: "Добавить в какой круг?", cancel: "Отмена",
                d_public: "Знакомые", d_close: "Люди, которым вы доверяете", d_family: "Самые близкие" }
    };

    const t = labels[currentLang] || labels["en"];
    const rtl = (currentLang === "he" || currentLang === "ar");

    // Never stack two pickers.
    const existing = document.getElementById("tsCircleAddMenu");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    const overlay = document.createElement("div");
    overlay.id = "tsCircleAddMenu";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("dir", rtl ? "rtl" : "ltr");
    overlay.style.cssText =
        "position:fixed;inset:0;z-index:100060;background:rgba(45,55,72,0.45);" +
        "display:flex;align-items:center;justify-content:center;padding:20px;" +
        "-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);";

    const card = document.createElement("div");
    card.style.cssText =
        "background:#fff;border-radius:18px;max-width:380px;width:100%;padding:22px 20px 16px;" +
        "box-shadow:0 20px 60px rgba(0,0,0,0.22);text-align:" + (rtl ? "right" : "left") + ";" +
        "max-height:88vh;overflow-y:auto;" +
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;";

    const h = document.createElement("h3");
    h.textContent = t.title;
    h.style.cssText = "margin:0 0 4px 0;font-size:1.12rem;font-weight:700;color:#2D3748;line-height:1.35;";
    card.appendChild(h);

    if (username) {
        const sub = document.createElement("p");
        sub.textContent = String(username);
        sub.style.cssText = "margin:0 0 14px 0;font-size:0.9rem;color:#6B7280;font-weight:600;";
        card.appendChild(sub);
    }

    const close = function () {
        document.removeEventListener("keydown", onEsc, true);
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    };
    const onEsc = function (e) { if (e.key === "Escape") { e.preventDefault(); close(); } };

    const options = [
        { type: "public",  emoji: "🌐", label: t.public,        desc: t.d_public, color: "#6B8BA4" },
        { type: "class_b", emoji: "💛", label: t.close_friends, desc: t.d_close,  color: "#9DB8A0" },
        { type: "class_a", emoji: "❤️", label: t.family,        desc: t.d_family, color: "#C99BB0" }
    ];

    options.forEach(function (opt) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.style.cssText =
            "display:flex;align-items:center;gap:12px;width:100%;margin:0 0 10px 0;padding:12px 14px;" +
            "border:1.5px solid #E5E7EB;border-radius:12px;background:#fff;cursor:pointer;" +
            "text-align:" + (rtl ? "right" : "left") + ";min-height:52px;transition:border-color .15s,background .15s;" +
            "font-family:inherit;";
        btn.onmouseover = function () { btn.style.borderColor = opt.color; btn.style.background = "#F7FAFC"; };
        btn.onmouseout = function () { btn.style.borderColor = "#E5E7EB"; btn.style.background = "#fff"; };

        const ic = document.createElement("span");
        ic.textContent = opt.emoji;
        ic.setAttribute("aria-hidden", "true");
        ic.style.cssText = "font-size:22px;line-height:1;flex-shrink:0;";

        const txt = document.createElement("span");
        txt.style.cssText = "display:flex;flex-direction:column;gap:2px;";
        const name = document.createElement("span");
        name.textContent = opt.label;
        name.style.cssText = "font-size:0.98rem;font-weight:600;color:#2D3748;";
        const desc = document.createElement("span");
        desc.textContent = opt.desc;
        desc.style.cssText = "font-size:0.78rem;color:#8898aa;";
        txt.appendChild(name);
        txt.appendChild(desc);

        btn.appendChild(ic);
        btn.appendChild(txt);
        btn.addEventListener("click", function () {
            close();
            addToCircle(userId, opt.type, username);
        });
        card.appendChild(btn);
    });

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = t.cancel;
    cancel.style.cssText =
        "width:100%;margin-top:4px;padding:11px 14px;border:none;border-radius:12px;cursor:pointer;" +
        "background:transparent;color:#6B7280;font-size:0.92rem;font-weight:500;min-height:44px;font-family:inherit;";
    cancel.addEventListener("click", close);
    card.appendChild(cancel);

    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    document.addEventListener("keydown", onEsc, true);
    try { card.querySelector("button").focus(); } catch (e) {}
}

window.loadCircleRecommendations = loadCircleRecommendations;
window.showCircleAddMenu = showCircleAddMenu;


// Create member element
function createMemberElement(member, circleType) {
    const memberDiv = document.createElement('div');
    memberDiv.className = 'member-item';
    // 10Link: Make member name clickable to view their profile (same pattern as circles search)
    const displayName = member.display_name || member.username || member.email || 'U';
    // A21 (dormant-bug fix / XSS): escape the display name before inserting into innerHTML.
    // A member who sets their name to markup (e.g. "<img src=x onerror=...>") would otherwise run
    // script in every viewer's session. Mirrors updateCircleDisplay(), which already escapes.
    const safeName = escapeHtml(displayName);
    const safeInitial = escapeHtml((displayName[0] || 'U').toUpperCase());
    memberDiv.innerHTML = `
        <div class="user-avatar">${safeInitial}</div>
        <div class="member-name" style="cursor: pointer; color: #667eea; font-weight: 600;"
             onclick="window.location.href='/?view=profile&user_id=${member.id}'"
             onmouseover="this.style.textDecoration='underline'"
             onmouseout="this.style.textDecoration='none'">${safeName}</div>
        <button class="remove-btn" onclick="removeFromCircle(${member.id}, '${circleType}')">Remove</button>
    `;
    return memberDiv;
}


// Re-render circles UI without reloading data from server
function renderCirclesUI() {
    console.log('Re-rendering circles UI with current data');

    // Use cached circles data
    if (!window.circlesData) {
        console.log('No circles data available to render');
        return;
    }

    const circles = window.circlesData;

    // Check if circles are private
    if (circles.private) {
        console.log('Circles are private, skipping render');
        return;
    }

    // Re-render Public circle
    const publicMembers = document.getElementById('publicMembers');
    if (publicMembers && circles.public) {
        publicMembers.innerHTML = '';
        if (circles.public.length > 0) {
            circles.public.forEach(member => {
                publicMembers.appendChild(createMemberElement(member, 'public'));
            });
        } else {
            publicMembers.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <p data-i18n="circles.no_members">${t('circles.no_members', 'No members yet')}</p>
                </div>`;
        }
    }

    // Re-render Class B circle
    const classBMembers = document.getElementById('class_bMembers');
    if (classBMembers && circles.class_b) {
        classBMembers.innerHTML = '';
        if (circles.class_b.length > 0) {
            circles.class_b.forEach(member => {
                classBMembers.appendChild(createMemberElement(member, 'class_b'));
            });
        } else {
            classBMembers.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <p data-i18n="circles.no_members">${t('circles.no_members', 'No members yet')}</p>
                </div>`;
        }
    }

    // Re-render Class A circle
    const classAMembers = document.getElementById('class_aMembers');
    if (classAMembers && circles.class_a) {
        classAMembers.innerHTML = '';
        if (circles.class_a.length > 0) {
            circles.class_a.forEach(member => {
                classAMembers.appendChild(createMemberElement(member, 'class_a'));
            });
        } else {
            classAMembers.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <p data-i18n="circles.no_members">${t('circles.no_members', 'No members yet')}</p>
                </div>`;
        }
    }

    console.log('Circles UI re-rendered successfully');
}

// Export the function
if (typeof window !== 'undefined') {
    window.renderCirclesUI = renderCirclesUI;
}

// Search users
async function searchUsers() {
    const searchInput = document.getElementById('userSearchInput');
    const query = searchInput.value.trim();

    if (!query) return;

    try {
        const response = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        const users = data.users || [];

        const searchResults = document.getElementById('searchResults');
        searchResults.innerHTML = '';
        searchResults.classList.add('active');

        if (users.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">No users found</div>';
      } else {
            users.forEach(user => {
                const resultItem = document.createElement('div');
                resultItem.className = 'search-result-item';

                // Build user details
                const displayName = user.display_name || user.username;
                const email = user.email || '';
                const bio = user.bio || '';
                const occupation = user.occupation || '';
                const interests = user.interests || '';
                const city = user.selected_city || '';

                // A21 (XSS): escape every user-supplied field before it enters innerHTML.
                // safe* are HTML-entity escaped for text contexts; jsName is unicode-escaped so it
                // can neither break out of the single-quoted onclick argument nor the double-quoted
                // attribute that wraps it (a raw ' or " would otherwise escape those contexts).
                const safeName = escapeHtml(displayName || 'U');
                const safeInitialChar = escapeHtml(((displayName || 'U')[0] || 'U').toUpperCase());
                const safeCity = escapeHtml(city);
                const safeEmail = escapeHtml(email);
                const safeOccupation = escapeHtml(occupation);
                const safeInterests = escapeHtml(interests);
                const jsName = String(displayName || '').replace(/[\\'"<>&]/g,
                    c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

                // Build detail line (occupation and interests)
                let detailLine = '';
                if (occupation && interests) {
                    detailLine = `<div style="font-size: 12px; color: #6c757d; margin-top: 2px;">${safeOccupation} • ${safeInterests}</div>`;
                } else if (occupation) {
                    detailLine = `<div style="font-size: 12px; color: #6c757d; margin-top: 2px;">${safeOccupation}</div>`;
                } else if (interests) {
                    detailLine = `<div style="font-size: 12px; color: #6c757d; margin-top: 2px;">${safeInterests}</div>`;
                }

                // PJN452: Make user info clickable to view profile
               resultItem.innerHTML = `
                    <div class="user-info" style="cursor: pointer;" onclick="viewUserProfileFromCircles(${user.id})">
                        <div class="user-avatar">${safeInitialChar}</div>
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-weight: 600;">${safeName}</div>
                            ${city ? `<div style="font-size: 12px; color: #8898aa;">📍 ${safeCity}</div>` : ''}
                            <div style="font-size: 13px; color: #8898aa;">${safeEmail}</div>
                            ${detailLine}
                        </div>
                    </div>
                    <select onchange="if(this.value) addToCircle('${user.id}', this.value, '${jsName}')" style="margin-inline-start: 10px; flex-shrink: 0;" onclick="event.stopPropagation()">
                        <option value="">Add to circle...</option>
                        <option value="public" data-i18n="circles.public">General</option>
                        <option value="class_b" data-i18n="circles.class_b">Close Friends</option>
                        <option value="class_a" data-i18n="circles.class_a">Family</option>
                    </select>
                `;
                searchResults.appendChild(resultItem);
            });
        }
    } catch (error) {
        console.error('Error searching users:', error);
    }
}

// PJN452: View user profile from circles search
function viewUserProfileFromCircles(userId) {
    // Hide search results
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.classList.remove('active');
    }
    // Clear search input
    const searchInput = document.getElementById('userSearchInput');
    if (searchInput) {
        searchInput.value = '';
    }
    // Redirect to main page with profile view
    window.location.href = `/?view=profile&user_id=${userId}`;
}

// Export the function
window.viewUserProfileFromCircles = viewUserProfileFromCircles;


// Initialize circles
// Initialize circles
async function initializeCircles() {
    console.log('Initializing circles...');
    // Get user_id from URL if viewing another user's circles
    const urlParams = new URLSearchParams(window.location.search);
    const viewingUserId = urlParams.get('user_id');

    // Load circles privacy setting (with optional user_id)
    await loadCirclesPrivacy(viewingUserId);
    await loadCircles();

    // Re-apply translations after circles are loaded
    if (window.i18n && window.i18n.applyLanguage) {
        const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : 'en';
        window.i18n.applyLanguage(currentLang);
    }

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        const searchContainer = document.querySelector('.user-search');
        if (!searchContainer && e.target.id !== 'userSearchInput') {
            const searchResults = document.getElementById('searchResults');
            if (searchResults) {
                searchResults.classList.remove('active');
            }
        }
    });
}

// Update all circle displays with current data
function updateCirclesDisplay() {
    // Use the correct keys from backend
    if (window.circlesData) {
        updateCircleDisplay('public', window.circlesData.public, 'publicMembers', 'publicCount');
        updateCircleDisplay('class_b', window.circlesData.class_b, 'class_bMembers', 'class_bCount');
        updateCircleDisplay('class_a', window.circlesData.class_a, 'class_aMembers', 'class_aCount');
    }

    updateCircleTitles();
}

// Update individual circle display
// Update individual circle display
function updateCircleDisplay(circleType, members, containerId, countId) {
    const container = document.getElementById(containerId);
    const count = document.getElementById(countId);

    if (!container || !count) return;

    count.textContent = members ? members.length : 0;

    if (!members || members.length === 0) {
        const icon = circleType === 'public' ? '👥' :
                    circleType === 'class_b' ? '❤️' : '👨‍👩‍👧‍👦';
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <p data-i18n="circles.no_members">${t('circles.no_members', 'No members yet')}</p>
            </div>
        `;
    } else {
        container.innerHTML = members.map(member => {
            if (!member || !member.username || !member.id) return '';
            return `
                <div class="member-item">
                    <div class="user-avatar">${member.username[0].toUpperCase()}</div>
                    <div class="member-name" style="cursor: pointer; color: #667eea; font-weight: 600;"
                         onclick="window.location.href='/?view=profile&user_id=${member.id}'"
                         onmouseover="this.style.textDecoration='underline'"
                         onmouseout="this.style.textDecoration='none'">${escapeHtml(member.username)}</div>
                    <button class="remove-btn" onclick="removeFromCircle(${member.id}, '${circleType}')" data-i18n="btn.remove">${t('btn.remove', 'Remove')}</button>
                </div>
            `;
        }).filter(html => html).join('');
    }

    // Re-apply translations after DOM modification
    if (window.i18n && window.i18n.applyLanguage) {
        const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : 'en';
        window.i18n.applyLanguage(currentLang);
    }
}

// Export for use in other files
if (typeof window !== 'undefined') {
    window.loadCircles = loadCircles;
    window.initializeCircles = initializeCircles;
    window.searchUsers = searchUsers;
    window.addToCircle = addToCircle;
    window.updatePrivacyDropdownTranslations = updatePrivacyDropdownTranslations;
    window.removeFromCircle = removeFromCircle;
    window.updateCirclesDisplay = updateCirclesDisplay;  // Export the display update function
}



// Force update circle title translations
function updateCircleTitles() {
    if (!window.i18n || !window.i18n.translate) return;

    const t = window.i18n.translate;

    // Update Public circle title
    const publicTitle = document.querySelector('[data-circle="general"] .circle-title');
    if (publicTitle) {
        publicTitle.textContent = t('circles.title_public', 'General');
    }

    // Update Class B circle title
    const classBTitle = document.querySelector('[data-circle="close_friends"] .circle-title');
    if (classBTitle) {
        classBTitle.textContent = t('circles.title_class_b', 'Close Friends');
    }

    // Update Class A circle title
    const classATitle = document.querySelector('[data-circle="family"] .circle-title');
    if (classATitle) {
        classATitle.textContent = t('circles.title_class_a', 'Family');
    }
}




async function addToCircle(userId, circleType, username) {
    if (!circleType || !userId) return;

    try {
        const response = await fetch('/api/circles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                user_id: userId,
                circle_type: circleType
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to add to circle');
        }

       const circleNames = {
    'public': t('circles.public', 'General'),
    'class_b': t('circles.class_b', 'Close Friends'),
    'class_a': t('circles.class_a', 'Family'),
    // Support old names for backwards compatibility
    'general': t('circles.public', 'General'),
    'close_friends': t('circles.class_b', 'Close Friends'),
    'family': t('circles.class_a', 'Family')
};

        showNotification(
            `${username} ${t('circles.user_added', 'added to')} ${circleNames[circleType]} ${t('circles.circle', 'circle')}`,
            'success'
        );

        loadCircles();
        // A81: refresh the Circles menu counter after a classification (index.html defines this).
        if (typeof window.refreshCirclesBadge === 'function') window.refreshCirclesBadge();

        const searchResults = document.getElementById('searchResults');
        const searchInput = document.getElementById('userSearchInput');
        if (searchResults) searchResults.classList.remove('active');
        if (searchInput) searchInput.value = '';
    } catch (error) {
        console.error('Error adding to circle:', error);
        showNotification(error.message || t('error.saving', 'Error saving'), 'error');
    }
}




function addCircleTranslations() {
    if (window.i18n && window.i18n.translations) {
        // Update English translations
      // Update English translations
        Object.assign(window.i18n.translations.en, {
           'circles.public': 'General',
            'circles.class_b': 'Close Friends',
            'circles.class_a': 'Family',
            'circles.add_to_circle': 'Add to Circle',
            'circles.privacy_label': 'Circle Visibility',
            'circles.circles_private': 'Circles set to private',
            'circles.search_placeholder': 'Search users by name or email...',
            'circles.no_permission': 'You don\'t have permission to view these circles',
            'circles.no_members': 'No members yet',
            'circles.visibility_label': 'Who can see your circles',
            'circles.visibility_private': 'Private',
            'circles.visibility_public': 'General',
            'circles.visibility_class_b': 'Close Friends',
            'circles.visibility_class_a': 'Family',
            'circles.title_public': 'General',
'circles.title_class_b': 'Close Friends',
'circles.title_class_a': 'Family',
'circles.your_access_level': 'Your Level of Access',
            'privacy.public': 'General',
            'privacy.class_b': 'Close Friends',
            'privacy.class_a': 'Family',
            'privacy.private': 'Private',
            'circles.reason_pending_request': 'Sent you a connection request',
            'circles.reason_connected_unclassified': 'Connected: choose a circle',
            'circles.no_recommendations': 'No pending requests'
        });

        // Update Hebrew translations
      // Update Hebrew translations
        Object.assign(window.i18n.translations.he, {
            'circles.public': 'כללי',
            'circles.class_b': 'חברים קרובים',
            'circles.class_a': 'משפחה',
            'circles.add_to_circle': 'הוסף למעגל',
            'circles.privacy_label': 'נראות מעגלים',
            'circles.circles_private': 'מעגלים מוגדרים כפרטיים',
            'circles.search_placeholder': 'חפש משתמשים לפי שם או אימייל...',
            'circles.no_permission': 'אין לך הרשאה לצפות במעגלים אלה',
            'circles.no_members': 'עדיין אין חברים',
            'circles.visibility_label': 'מי יכול לראות את המעגלים שלך',
            'circles.visibility_private': 'פרטי',
            'circles.visibility_public': 'כללי',
            'circles.visibility_class_b': 'חברים קרובים ❤️',
            'circles.visibility_class_a': 'משפחה 👨‍👩‍👧‍👦',
            'circles.your_access_level': 'רמת הגישה שלך',
            'circles.title_public': 'כללי',
'circles.title_class_b': 'חברים קרובים',
'circles.title_class_a': 'משפחה',
            'privacy.public': 'כללי',
            'privacy.class_b': 'חברים קרובים',
            'privacy.class_a': 'משפחה',
            'privacy.private': 'פרטי',
            'circles.reason_pending_request': 'שלח לך בקשת חיבור',
            'circles.reason_connected_unclassified': 'מחוברים: בחרו מעגל',
            'circles.no_recommendations': 'אין בקשות ממתינות'
        });

        // Update Arabic translations
     // Update Arabic translations
        Object.assign(window.i18n.translations.ar, {
            'circles.public': 'عام',
            'circles.class_b': 'الأصدقاء المقربون',
            'circles.class_a': 'العائلة',
            'circles.add_to_circle': 'أضف إلى الدائرة',
            'circles.privacy_label': 'رؤية الدوائر',
            'circles.circles_private': 'تم تعيين الدوائر كخاصة',
            'circles.search_placeholder': 'ابحث عن المستخدمين بالاسم أو البريد الإلكتروني...',
            'circles.no_permission': 'ليس لديك إذن لعرض هذه الدوائر',
            'circles.no_members': 'لا يوجد أعضاء بعد',
            'circles.visibility_label': 'من يمكنه رؤية دوائرك',
            'circles.visibility_private': 'خاص',
            'circles.visibility_public': 'عام',
            'circles.visibility_class_b': 'الأصدقاء المقربون ❤️',
            'circles.visibility_class_a': 'العائلة 👨‍👩‍👧‍👦',
            'circles.title_public': 'عام',
'circles.title_class_b': 'الأصدقاء المقربون',
'circles.title_class_a': 'العائلة',
'circles.your_access_level': 'مستوى وصولك',
            'privacy.public': 'عام',
            'privacy.class_b': 'الأصدقاء المقربون',
            'privacy.class_a': 'العائلة',
            'privacy.private': 'خاص',
            'circles.reason_pending_request': 'أرسل لك طلب اتصال',
            'circles.reason_connected_unclassified': 'متصل: اختر دائرة',
            'circles.no_recommendations': 'لا توجد طلبات معلقة'
        });

        // Update Russian translations
     // Update Russian translations
     // Update Russian translations
        Object.assign(window.i18n.translations.ru, {
             'circles.public': 'Общий',
            'circles.class_b': 'Близкие друзья',
            'circles.class_a': 'Семья',
            'circles.add_to_circle': 'Добавить в круг',
            'circles.privacy_label': 'Видимость кругов',
            'circles.circles_private': 'Круги установлены как приватные',
            'circles.search_placeholder': 'Поиск пользователей по имени или email...',
            'circles.no_permission': 'У вас нет разрешения на просмотр этих кругов',
            'circles.no_members': 'Пока нет участников',
            'circles.visibility_label': 'Кто может видеть ваши круги',
            'circles.visibility_private': 'Приватный',
            'circles.visibility_public': 'Общий',
            'circles.visibility_class_b': 'Близкие друзья ❤️',
            'circles.visibility_class_a': 'Семья 👨‍👩‍👧‍👦',
            'circles.your_access_level': 'Ваш уровень доступа',
            'circles.title_public': 'Общий',
'circles.title_class_b': 'Близкие друзья',
'circles.title_class_a': 'Семья',
            'privacy.public': 'Общий',
            'privacy.class_b': 'Близкие друзья',
            'privacy.class_a': 'Семья',
            'privacy.private': 'Приватный',
            'circles.reason_pending_request': 'Отправил вам запрос на подключение',
            'circles.reason_connected_unclassified': 'В контактах: выберите круг',
            'circles.no_recommendations': 'Нет ожидающих запросов'
        });

        // Update privacy dropdown translations immediately
        if (typeof updatePrivacyDropdownTranslations === 'function') {
            updatePrivacyDropdownTranslations();
        }
    }
}




function updatePrivacyDropdownTranslations() {
    const privacySelect = document.getElementById('circlesPrivacySelect');
    if (!privacySelect) return;

    const currentValue = privacySelect.value;

    // Update each option with emoji + translation
    privacySelect.querySelectorAll('option').forEach(option => {
        const value = option.value;
        const i18nKey = option.getAttribute('data-i18n');

        if (i18nKey && window.i18n && window.i18n.translate) {
            // Get translation
            const translation = window.i18n.translate(i18nKey);

            // Remove any existing emojis from translation
            const cleanTranslation = translation
                .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{200D}\u{FE0F}\u{FE0E}]/ug, '')
                .replace(/\s+/g, ' ')
                .trim();

            // Emoji map
            const emojiMap = {
                'private': '🔒',
                'public': '🌍',
                'class_b': '👥',
                'class_a': '👨‍👩‍👧‍👦'
            };

            // Add emoji based on value
            const emoji = emojiMap[value] || '';
            option.textContent = emoji ? cleanTranslation + ' ' + emoji : cleanTranslation;
        }
    });

    // Restore the selected value
    privacySelect.value = currentValue;
}





async function removeFromCircle(userId, circleType) {
    if (!confirm(t('circles.remove_confirm', 'Remove this member from the circle?'))) return;

    try {
        const response = await fetch('/api/circles/remove', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                user_id: userId,
                circle_type: circleType
            })
        });

        if (!response.ok) {
            throw new Error('Failed to remove from circle');
        }

        showNotification(t('circles.user_removed', 'User removed'), 'success');
        loadCircles();
    } catch (error) {
        console.error('Error removing from circle:', error);
        showNotification(t('error.removing', 'Error removing user'), 'error');
    }
}

// ===================
// MESSAGES SYSTEM
// ===================

const messagesHTML = `
<div class="messages-container">
    <style>
        .messages-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            display: grid;
            grid-template-columns: 350px 1fr;
            gap: 30px;
            height: 80vh;
        }

        @media (max-width: 768px) {
            .messages-container {
                grid-template-columns: 1fr;
                height: auto;
            }
        }

        .conversations-sidebar {
            background: white;
            border-radius: 20px;
            padding: 20px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
            overflow-y: auto;
        }

        .sidebar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #f0f0f0;
        }

        .sidebar-title {
            font-size: 1.5em;
            color: #2d3436;
            font-weight: 600;
        }

        .new-message-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s;
        }

        .conversation-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s;
            margin-bottom: 10px;
        }

        .conversation-item:hover {
            background: #f8f9fa;
        }

        .conversation-item.active {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
        }

        .conversation-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            flex-shrink: 0;
        }

        .conversation-info {
            flex-grow: 1;
            min-width: 0;
        }

        .conversation-name {
            font-weight: 600;
            color: #2d3436;
            margin-bottom: 5px;
        }

        .conversation-preview {
            font-size: 14px;
            color: #8898aa;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .unread-badge {
            background: #ff6b6b;
            color: white;
            padding: 3px 8px;
            border-radius: 10px;
            font-size: 12px;
        }

        .message-area {
            background: white;
            border-radius: 20px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
            display: flex;
            flex-direction: column;
        }

        .message-header {
            padding: 20px;
            border-bottom: 2px solid #f0f0f0;
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .message-recipient {
            flex-grow: 1;
            font-size: 1.2em;
            font-weight: 600;
            color: #2d3436;
        }

        .messages-display {
            flex-grow: 1;
            padding: 20px;
            overflow-y: auto;
            background: #f8f9fa;
        }

        .message-bubble {
            max-width: 70%;
            margin: 10px 0;
            padding: 15px 20px;
            border-radius: 20px;
            position: relative;
            word-wrap: break-word;
        }

        .message-sent {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            margin-left: auto;
            border-bottom-right-radius: 5px;
        }

        .message-received {
            background: white;
            border: 1px solid #e1e8ed;
            border-bottom-left-radius: 5px;
        }

        .message-time {
            font-size: 12px;
            opacity: 0.7;
            margin-top: 5px;
        }

        .message-input-area {
            padding: 20px;
            border-top: 2px solid #f0f0f0;
            display: flex;
            gap: 15px;
        }

        .message-input {
            flex-grow: 1;
            padding: 12px 20px;
            border: 2px solid #e1e8ed;
            border-radius: 25px;
            font-size: 16px;
            transition: all 0.3s;
        }

        .message-input:focus {
            outline: none;
            border-color: #667eea;
        }

        .send-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 16px;
        }

        .send-btn:hover {
            transform: scale(1.05);
        }

        .send-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        /* MS-6: Orientation change viewport handling */
        @media (orientation: landscape) and (max-height: 500px) {
            .messages-container {
                height: calc(100vh - 10px);
                max-height: calc(100vh - 10px);
            }
            .conversations-sidebar {
                max-height: calc(100vh - 30px);
            }
        }
    </style>

    <div class="conversations-sidebar">
        <div class="sidebar-header">
            <div class="sidebar-title" data-i18n="messages.title">Messages</div>
        </div>
        <div id="conversationsList">
            <div style="text-align: center; padding: 20px; color: #8898aa;" data-i18n="messages.loading">Loading...</div>
        </div>
    </div>

    <div class="message-area">
        <div class="message-header">
            <div class="conversation-avatar" id="currentRecipientAvatar">?</div>
            <div class="message-recipient" id="currentRecipient" data-i18n="messages.select_conversation">Select a conversation</div>
        </div>

        <div class="messages-display" id="messagesDisplay">
            <div style="text-align: center; padding: 50px; color: #8898aa;" data-i18n="messages.select_conversation">
                Select a conversation to start messaging
            </div>
        </div>

        <div class="message-input-area">
            <input type="text" class="message-input" id="messageInput" data-i18n="messages.type_message" placeholder="Type a message..." enterkeyhint="send" disabled>
            <button class="send-btn" id="sendBtn" onclick="sendMessage()" disabled data-i18n="messages.send">Send</button>
        </div>
    </div>
</div>
`;

// Messages JavaScript Functions
let messagesData = {
    sent: [],
    received: []
};
if (typeof currentRecipient === 'undefined') {
    var currentRecipient = null;
}
if (typeof currentUserId === 'undefined') {
    var currentUserId = null;
}

async function getCurrentUser() {
    try {
        const response = await fetch('/api/user/profile', {
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const user = await response.json();
        currentUserId = user.id;
        return user;
    } catch (error) {
        console.error('Error getting current user:', error);
        return null;
    }
}

async function loadMessages() {
    try {
        const response = await fetch('/api/messages', {
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        messagesData = {
            sent: data.sent || [],
            received: data.received || []
        };

        updateConversationsList();
    } catch (error) {
        console.error('Error loading messages:', error);
        const container = document.getElementById('conversationsList');
        if (container) {
            container.innerHTML = `<div style="text-align: center; padding: 20px; color: #ff6b6b;">${t('error.loading_messages', 'Error loading messages')}</div>`;
        }
    }
}

function updateConversationsList() {
    const conversations = {};

    // Safely process messages
    [...(messagesData.sent || []), ...(messagesData.received || [])].forEach(msg => {
        try {
            if (!msg || !msg.sender || !msg.recipient) return;

            const partnerId = msg.sender.id === currentUserId ? msg.recipient.id : msg.sender.id;
            const partnerName = msg.sender.id === currentUserId ?
                (msg.recipient.username || 'Unknown') :
                (msg.sender.username || 'Unknown');

            if (!conversations[partnerId]) {
                conversations[partnerId] = {
                    id: partnerId,
                    name: partnerName,
                    lastMessage: msg,
                    unread: 0
                };
            } else {
                // Update last message if newer
                if (new Date(msg.created_at) > new Date(conversations[partnerId].lastMessage.created_at)) {
                    conversations[partnerId].lastMessage = msg;
                }
            }

            // Count unread messages
            if (msg.recipient && msg.recipient.id === currentUserId && !msg.is_read) {
                conversations[partnerId].unread++;
            }
        } catch (error) {
            console.error('Error processing message:', error);
        }
    });

    // Display conversations
    const container = document.getElementById('conversationsList');
    if (!container) return;

    const conversationArray = Object.values(conversations).sort((a, b) =>
        new Date(b.lastMessage.created_at) - new Date(a.lastMessage.created_at)
    );

    if (conversationArray.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 20px; color: #8898aa;" data-i18n="messages.no_conversations">${t('messages.no_conversations', 'No conversations yet')}</div>`;
    } else {
     container.innerHTML = conversationArray.map(conv => {
    try {
        const lastMsgSent = conv.lastMessage.sender && conv.lastMessage.sender.id === currentUserId;
        const youText = t('messages.you', 'You');
        const messagePreview = lastMsgSent
            ? `${youText}: ${conv.lastMessage.content || ''}`
            : conv.lastMessage.content || '';
        const timeDisplay = formatMessageTime(conv.lastMessage.created_at);

        return `
            <div class="conversation-item ${currentRecipient?.id === conv.id ? 'active' : ''}"
                 onclick="selectConversation(${conv.id}, '${String(conv.name || '').replace(/[\\'"<>&]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))}')">
                <div class="conversation-avatar">${escapeHtml((String(conv.name || 'U')[0] || 'U').toUpperCase())}</div>
                <div class="conversation-info">
                    <div class="conversation-name">
                        ${escapeHtml(conv.name)}
                        <span style="font-size: 12px; color: #8898aa; margin-inline-start: 10px;">${timeDisplay}</span>
                    </div>
                    <div class="conversation-preview">${escapeHtml(messagePreview.substring(0, 50))}${messagePreview.length > 50 ? '...' : ''}</div>
                </div>
                ${conv.unread > 0 ? `<div class="unread-badge">${conv.unread}</div>` : ''}
            </div>
        `;
            } catch (error) {
                console.error('Error rendering conversation:', error);
                return '';
            }
        }).filter(html => html).join('');
    }
}

function selectConversation(recipientId, recipientName) {
    if (!recipientId || !recipientName) {
        console.error('Invalid recipient:', recipientId, recipientName);
        return;
    }

    currentRecipient = { id: recipientId, username: recipientName };

    // Update header
    const headerEl = document.getElementById('currentRecipient');
    const avatarEl = document.getElementById('currentRecipientAvatar');
    if (headerEl) headerEl.textContent = recipientName;
    if (avatarEl) avatarEl.textContent = recipientName[0].toUpperCase();

    // Enable input
    const inputEl = document.getElementById('messageInput');
    const sendBtn = document.getElementById('sendBtn');
    if (inputEl) inputEl.disabled = false;
    if (sendBtn) sendBtn.disabled = false;

    // C15: Restore draft for this recipient
    if (inputEl) {
        try {
            const draft = localStorage.getItem(_f21DraftKey(recipientId));
            inputEl.value = draft || '';
        } catch (e) { /* localStorage unavailable */ }
    }

    // Display messages
    displayConversationMessages(recipientId);

    // Mark messages as read
    markMessagesAsRead(recipientId);
    // F21 (dormant bug): the server was told, but the local copy was not, so the unread badge stayed on
    // the conversation that was just opened until the page was reloaded.
    (messagesData.received || []).forEach(m => { if (m && m.sender && m.sender.id === recipientId) m.is_read = true; });

    // Update active state
    updateConversationsList();

    // F21 (dormant bug): loadMessages() gets only the newest 50 sent + 50 received across ALL contacts, so
    // past ~50 messages a thread showed only part of its history (and could look one-sided). Fetch this
    // thread on its own (e2ee.js decrypts this endpoint too) and merge anything missing.
    fetch('/api/messages?recipient_id=' + encodeURIComponent(recipientId), { credentials: 'include' })
        .then(r => r.ok ? r.json() : null)
        .then(d => {
            if (!d || !Array.isArray(d.messages) || !currentRecipient || currentRecipient.id !== recipientId) return;
            const ids = new Set([...(messagesData.sent || []), ...(messagesData.received || [])].map(m => m && m.id));
            let added = 0;
            d.messages.forEach(m => {
                if (!m || !m.sender || ids.has(m.id)) return;
                if (m.sender.id === recipientId) m.is_read = true;   // rev 2: this thread is open, so it has been read
                (m.sender.id === currentUserId ? messagesData.sent : messagesData.received).push(m);
                added++;
            });
            if (added) displayConversationMessages(recipientId);
        })
        .catch(() => {});
}

function displayConversationMessages(recipientId) {
    const container = document.getElementById('messagesDisplay');
    if (!container) return;

    const messages = [...(messagesData.sent || []), ...(messagesData.received || [])]
        .filter(msg => {
            try {
                return msg && msg.sender && msg.recipient &&
                    ((msg.sender.id === currentUserId && msg.recipient.id === recipientId) ||
                     (msg.sender.id === recipientId && msg.recipient.id === currentUserId));
            } catch (error) {
                return false;
            }
        })
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

    if (messages.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 50px; color: #8898aa;" data-i18n="messages.start_conversation">${t('messages.start_conversation', 'Start the conversation!')}</div>`;
    } else {
        container.innerHTML = messages.map(msg => {
            try {
                const isSent = msg.sender && msg.sender.id === currentUserId;
                const time = formatMessageTime(msg.created_at);
                const senderPrefix = isSent ? t('messages.you', 'You') : (msg.sender.username || 'Unknown');

                return `
                    <div class="message-bubble ${isSent ? 'message-sent' : 'message-received'}">
                        <div style="font-size: 12px; font-weight: 600; margin-bottom: 5px; opacity: 0.8;">${escapeHtml(senderPrefix)}</div>
                        <div>${escapeHtml(msg.content || '')}</div>
                        <div class="message-time">${time}</div>
                    </div>
                `;
            } catch (error) {
                console.error('Error rendering message:', error);
                return '';
            }
        }).filter(html => html).join('');

        // Scroll to bottom
        setTimeout(() => {
            container.scrollTop = container.scrollHeight;
        }, 0);
    }
}

// F21 rev 4 (privacy): message drafts are keyed by the signed-in member as well as the recipient
// ('msg_draft_<me>_<recipient>'), so after an idle/expired logout the next account on the same phone never gets
// the previous member's unsent text. Logout still removes every 'msg_draft_' key.
function _f21DraftKey(recipientId) {
    return 'msg_draft_' + (currentUserId == null ? 'anon' : String(currentUserId)) + '_' + recipientId;
}

async function sendMessage() {
    const input = document.getElementById('messageInput');
    if (!input) return;

    const content = input.value.trim();

    if (!content || !currentRecipient) {
        console.error('No content or recipient');
        return;
    }

    // F21 (dormant bug): a double tap (or Enter + tap) posted the same message twice; and switching chats
    // while a send was in flight cleared the OTHER chat's restored draft. Guard + remember who we sent to.
    if (sendMessage._busy) return;
    sendMessage._busy = true;
    const _f21Rid = currentRecipient.id;

    try {
        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                recipient_id: currentRecipient.id,
                content: content
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        // A26: the backend now DELIVERS a message containing a crisis disclosure and
        // returns support resources alongside the confirmation. index.html surfaces
        // these; without the same handling here, a member who reaches out from the
        // Circles page would see nothing at all.
        try {
            const _data = await response.json();
            if (_data && _data.support_notice) {
                const _t2 = (k, f) => (window.i18n && window.i18n.translate)
                    ? (window.i18n.translate(k) !== k ? window.i18n.translate(k) : f) : f;
                const _msg = _t2(_data.support_notice_key || 'msg.crisis_support_notice', _data.support_notice);
                if (typeof showNotification === 'function') showNotification(_msg, 'info');
                else if (typeof window.showMessage === 'function') window.showMessage(_msg, 'info');
            }
        } catch (e) { /* body already consumed or not JSON - delivery still succeeded */ }

        // F21 rev 5: text typed while the send was in flight is kept (box cleared only if it still holds what was sent)
        const _f21Same = input.value.trim() === content;
        if (currentRecipient && currentRecipient.id === _f21Rid && _f21Same) input.value = '';   // F21: see the guard above

        // C15: Clear draft after successful send (rev 5: not when a newer draft was typed meanwhile)
        if (_f21Rid && (_f21Same || !currentRecipient || currentRecipient.id !== _f21Rid)) {
            try { localStorage.removeItem(_f21DraftKey(_f21Rid)); } catch (e) {}
        }

        // Reload messages
        await loadMessages();

        // Reselect conversation to show new message
        if (currentRecipient) {
            displayConversationMessages(currentRecipient.id);
        }
    } catch (error) {
        console.error('Error sending message:', error);
        showNotification(t('error.sending_message', 'Error sending message'), 'error');
    } finally {
        sendMessage._busy = false;   // F21
    }
}

async function markMessagesAsRead(recipientId) {
    try {
        await fetch(`/api/messages/read/${recipientId}`, {
            method: 'POST',
            credentials: 'include'
        });
    } catch (error) {
        console.error('Error marking messages as read:', error);
    }
}

// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${({ success: '#9DB8A0', error: '#C17C74', warning: '#D4A574' })[type] || '#6B8BA4'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    // F21 (dormant bug): this top-level declaration is hoisted, so the toast polyfill near the top of this file
    // (and circles.html's) never installs; on the Circles page EVERY notice, including the A26 crisis-support
    // notice ('info'), showed as a red error and vanished after 3 s. Colour by type; info stays 12 s; tap closes.
    notification.setAttribute('role', type === 'error' ? 'alert' : 'status');
    notification.addEventListener('click', () => notification.remove());
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), type === 'info' ? 12000 : 3000);
}

// ============================================================
// CIRCLES PRIVACY FUNCTIONS
// ============================================================

async function loadCirclesPrivacy(viewingUserId = null) {
    try {
        // Build URL with optional user_id parameter
        let url = '/api/circles/privacy';
        if (viewingUserId) {
            url += `?user_id=${viewingUserId}`;
        }

        const response = await fetch(url, {
            credentials: 'include'
        });

        if (response.ok) {
            const data = await response.json();
            const privacyLevel = data.privacy || data.circles_privacy || 'private';

            // Control visibility of entire privacy selector section
            const privacySelector = document.getElementById('circlesPrivacySelector');
            const selector = document.getElementById('circlesPrivacySelect');

            if (privacySelector) {
                // Only show privacy selector if viewing own circles
                if (viewingUserId) {
                    privacySelector.style.display = 'none';
                    console.log('[loadCirclesPrivacy] Hidden privacy selector (viewing another user)');
                } else {
                    privacySelector.style.display = 'block';
                    console.log('[loadCirclesPrivacy] Showing privacy selector (own circles)');
                }
            }

            if (selector) {
                selector.value = privacyLevel;
            }
        }
    } catch (error) {
        console.error('Error loading circles privacy:', error);
    }
}

async function updateCirclesPrivacy(privacyLevel) {
    try {
        const response = await fetch('/api/circles/privacy', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                privacy_level: privacyLevel
            })
        });

        if (response.ok) {
            showNotification(
                t('circles.privacy_updated', 'Privacy setting updated'),
                'success'
            );
        } else {
            throw new Error('Failed to update privacy');
        }
    } catch (error) {
        console.error('Error updating circles privacy:', error);
        showNotification(
            t('error.updating_privacy', 'Error updating privacy'),
            'error'
        );
    }
}


// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    // Wait for i18n
    await waitForI18n();

    // Apply initial translations
    // RE-APPLY TRANSLATIONS after setting innerHTML
if (window.i18n && window.i18n.applyLanguage) {
    const currentLang = window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : 'en';
    window.i18n.applyLanguage(currentLang);
}

    // Get current user
    await getCurrentUser();

    // Load data based on page
    if (document.getElementById('conversationsList')) {
        loadMessages();
    }

     if (document.getElementById('publicMembers')) {
        addCircleTranslations();  // Add this line
        loadCircles();
    }

    // Add event listener for Enter key in message input
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
        // C15: Auto-save draft on typing
        messageInput.addEventListener('input', () => {
            if (currentRecipient && currentRecipient.id) {
                try {
                    const val = messageInput.value;
                    if (val) {
                        localStorage.setItem(_f21DraftKey(currentRecipient.id), val);
                    } else {
                        localStorage.removeItem(_f21DraftKey(currentRecipient.id));
                    }
                } catch (e) { /* localStorage unavailable */ }
            }
        });
    }

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        const searchResults = document.getElementById('searchResults');
        const searchInput = document.getElementById('userSearchInput');
        if (searchResults && !searchResults.contains(e.target) && e.target !== searchInput) {
            searchResults.classList.remove('active');
        }
    });


});
// ===================
// NEW FOLLOWING SECTION WITH USER SEARCH - ADDED FEATURES
// ===================

// Update/Add the updateFollowingSection function
function updateFollowingSection() {
    const followingSection = document.getElementById('followingSection');
    if (!followingSection) return;

    fetch('/api/following?per_page=100')   // F21: server default is 50; members following more were cut off
        .then(response => response.json())
        .then(data => {
            let html = '<h2 data-i18n="following.title">Following</h2>';

            if (data.following && data.following.length > 0) {
                html += '<div class="following-list">';
                data.following.forEach(user => {
                    html += `<div class="user-card" data-user-id="${user.id}">
                        <div class="user-name">${escapeHtml(user.username)}</div>
                        ${user.note ? `<div class="user-note">${escapeHtml(user.note)}</div>` : ''}
                        <button onclick="unfollowUser(${user.id})" class="btn btn-secondary">Unfollow</button>
                    </div>`;
                });
                html += '</div>';
            } else {
                html += '<p>You are not following anyone yet.</p>';
            }

            followingSection.innerHTML = html;

            // Add search functionality after updating section
            setTimeout(() => {
                addUserSearchToFollowing();
            }, 100);
        })
        .catch(error => {
            console.error('Error loading following list:', error);
            followingSection.innerHTML = '<h2>' + (translateCircle('following.title') || 'Following') + '</h2><p>' + (translateCircle('circles.error_loading_following') || 'Error loading following list') + '</p>';
        });
}

// Add User Search Functionality to Following Section
function addUserSearchToFollowing() {
    const followingSection = document.getElementById('followingSection');
    if (!followingSection) return;

    // Check if search container already exists
    if (document.getElementById('userSearchContainer')) return;

    const searchHtml = `
        <div id="userSearchContainer" class="user-search-container" style="margin: 20px 0; padding: 15px; background: #f9f9f9; border-radius: 8px;">
            <h3 data-i18n="follow.search_users">Search users to follow</h3>
            <div style="display: flex; gap: 10px; margin: 10px 0;">
                <input type="text" id="followSearchInput"
                       placeholder="Enter username or email"
                       data-i18n-placeholder="follow.search_placeholder"
                       style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                <button onclick="searchUsersToFollow()" class="btn btn-primary" style="padding: 8px 16px;">
                    🔍 Search
                </button>
            </div>
            <div id="followSearchResults" style="margin-top: 15px;"></div>
        </div>
    `;

    // Insert after the h2 title
    const title = followingSection.querySelector('h2');
    if (title) {
        title.insertAdjacentHTML('afterend', searchHtml);
    }
}

async function searchUsersToFollow() {
    const query = document.getElementById('followSearchInput').value.trim();
    if (query.length < 1) {
        showNotification(translateCircle('circles.search_min_chars') || 'Please enter at least 1 character', 'warning');
        return;
    }

    try {
        const response = await fetch(`/api/users/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();

        const resultsDiv = document.getElementById('followSearchResults');
        if (!data.users || data.users.length === 0) {
            resultsDiv.innerHTML = '<p>No users found</p>';
            return;
        }

        let html = '<div class="search-results-list">';
        data.users.forEach(user => {
            html += `
                <div class="user-card" style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: white; margin: 5px 0; border-radius: 8px;">
                    <div>
                        <strong>${escapeHtml(user.username)}</strong><br>
                        <small style="color: #666;">${escapeHtml(user.email)}</small>
                    </div>
                    ${user.is_following ?
                        '<span style="color: green;">Following ✓</span>' :
                        `<button onclick="followWithNote(${user.id}, '${String(user.username || '').replace(/[\\'"<>&]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))}')" class="btn btn-primary" style="padding: 6px 12px;">Follow</button>`  /* A21 (XSS): unicode-escape onclick arg (quotes survive escapeHtml) */
                    }
                </div>
            `;
        });
        html += '</div>';
        resultsDiv.innerHTML = html;

    } catch (error) {
        console.error('Search error:', error);
        showNotification(translateCircle('circles.search_failed') || 'Search failed', 'error');
    }
}

function followWithNote(userId, username) {
    const note = prompt(`Add a note for ${username} (optional, max 300 characters):`);

    fetch(`/api/follow/${userId}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({note: note || ''})
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification((translateCircle('circles.now_following') || 'You are now following {username}').replace('{username}', username), 'success');
            // Refresh search results if visible
            const searchInput = document.getElementById('followSearchInput');
            if (searchInput && searchInput.value) {
                searchUsersToFollow();
            }
            updateFollowingSection(); // Refresh following list
        } else {
            showNotification(data.error || translateCircle('circles.follow_failed') || 'Failed to follow user', 'error');
        }
    })
    .catch(error => {
        console.error('Follow error:', error);
        showNotification(translateCircle('circles.follow_failed') || 'Failed to follow user', 'error');
    });
}

function unfollowUser(userId) {
    if (!confirm(translateCircle('circles.confirm_unfollow') || 'Are you sure you want to unfollow this user?')) return;

    fetch(`/api/unfollow/${userId}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'}
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(translateCircle('circles.user_unfollowed') || 'User unfollowed', 'success');
            updateFollowingSection();
        } else {
            showNotification(data.error || translateCircle('circles.unfollow_failed') || 'Failed to unfollow user', 'error');
        }
    })
    .catch(error => {
        console.error('Unfollow error:', error);
        showNotification(translateCircle('circles.unfollow_failed') || 'Failed to unfollow user', 'error');
    });
}

// Update existing follow buttons to include note option
function updateFollowButtons() {
    const followButtons = document.querySelectorAll('.follow-btn');
    followButtons.forEach(button => {
        if (!button.hasAttribute('data-note-enabled')) {
            button.setAttribute('data-note-enabled', 'true');
            const userId = button.getAttribute('data-user-id');
            const username = button.parentElement.querySelector('.user-name')?.textContent || 'this user';
            button.onclick = function() {
                followWithNote(userId, username);
            };
        }
    });
}

// Instant search with debounce for following view
let followSearchDebounceTimer = null;

async function searchUsersToFollowInstant(query) {
    const resultsContainer = document.getElementById('followSearchResults');

    // Clear previous timer
    if (followSearchDebounceTimer) {
        clearTimeout(followSearchDebounceTimer);
    }

    // If empty query, hide results
    if (!query || query.trim().length < 1) {
        if (resultsContainer) {
            resultsContainer.style.display = 'none';
            resultsContainer.innerHTML = '';
        }
        return;
    }

    // Debounce: wait 200ms before searching
    followSearchDebounceTimer = setTimeout(async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/users/search?q=${encodeURIComponent(query.trim())}`, {
                headers: { 'Authorization': `Bearer ${token}` },
                credentials: 'include'
            });

            if (!response.ok) throw new Error('Search failed');

            const data = await response.json();

            // Check if response is an array or has users property
            const users = Array.isArray(data) ? data : (data.users || []);
            
            // PJ601: Fetch blocked users list for toggle functionality
            let blockedUserIds = new Set();
            try {
                const blockedResponse = await fetch('/api/blocked-users', { credentials: 'include' });
                if (blockedResponse.ok) {
                    const blockedData = await blockedResponse.json();
                    if (blockedData.blocked_users) {
                        // A21 (pre-existing dormant bug): coerce ids to Number so Set.has() (below)
                        // still matches when the search API and blocked-users API disagree on id type
                        // (string vs number) — otherwise an already-blocked user shows "Block".
                        blockedUserIds = new Set(blockedData.blocked_users.map(u => Number(u.id)));
                    }
                }
            } catch (e) {
                console.error('Error fetching blocked users:', e);
            }
            
            // PJ501: Get translated texts
            const lang = localStorage.getItem('selectedLanguage') || 'en';
            const blockTexts = {
                'en': { block: 'Block', unblock: 'Unblock' },
                'he': { block: 'חסום', unblock: 'בטל חסימה' },
                'ar': { block: 'حظر', unblock: 'إلغاء الحظر' },
                'ru': { block: 'Заблокировать', unblock: 'Разблокировать' }
            };
            const blockT = blockTexts[lang] || blockTexts['en'];

            if (resultsContainer) {
                if (users.length === 0) {
                    resultsContainer.innerHTML = '<p style="text-align: center; color: #6B7280;">No users found</p>';
                } else {
                    // PJ601: Make names clickable to view profile, add Follow + Block/Unblock toggle buttons
                    resultsContainer.innerHTML = users.map(user => {
                        const isBlocked = blockedUserIds.has(Number(user.id));  // A21: coerce (see Set build above)
                        const buttonText = isBlocked ? blockT.unblock : blockT.block;
                        const buttonStyle = isBlocked
                            ? 'background: #6c757d;'  // Gray for unblock
                            : 'background: #ef4444;'; // Red for block
                        // A21 (XSS): escape user fields for the innerHTML below. uJsName is
                        // unicode-escaped so it survives inside the single-quoted onclick argument
                        // that sits in a double-quoted attribute (a raw ' or " would break out).
                        const uSafeName = escapeHtml(user.username || 'U');
                        const uSafeInitial = escapeHtml((String(user.username || 'U').charAt(0) || 'U').toUpperCase());
                        const uSafeCity = escapeHtml(user.selected_city || '');
                        const uBioRaw = user.bio ? (user.bio.substring(0, 50) + (user.bio.length > 50 ? '...' : '')) : '';
                        const uSafeBio = escapeHtml(uBioRaw);
                        const uJsName = String(user.username || '').replace(/[\\'"<>&]/g,
                            c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
                        const buttonAction = isBlocked
                            ? `unblockUserFromSearch(${user.id})`
                            : `blockUserFromSearch(${user.id}, '${uJsName}')`;
                        
                        return `
                        <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; border-bottom: 1px solid #E5E7EB;" data-user-id="${user.id}">
                            <div style="display: flex; align-items: center; gap: 10px; cursor: pointer; flex: 1;" onclick="viewUserProfileFromSearch(${user.id})">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                                    ${uSafeInitial}
                                </div>
                                <div>
                                    <strong style="color: #2d3436;">${uSafeName}</strong>
                                    ${user.selected_city ? `<p style="font-size: 12px; color: #6B7280; margin: 0;">📍 ${uSafeCity}</p>` : ''}
                                    ${user.bio ? `<p style="font-size: 12px; color: #6B7280; margin: 0;">${uSafeBio}</p>` : ''}
                                </div>
                            </div>
                            <div style="display: flex; gap: 6px; align-items: center;">
                                <button onclick="event.stopPropagation(); followUserById(${user.id})" class="btn btn-primary" style="padding: 6px 12px; font-size: 14px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; width: auto;">
                                    Follow
                                </button>
                                <button onclick="event.stopPropagation(); ${buttonAction}" style="padding: 6px 10px; font-size: 14px; ${buttonStyle} color: white; border: none; border-radius: 6px; cursor: pointer;">
                                    ${buttonText}
                                </button>
                            </div>
                        </div>
                    `}).join('');
                }
                resultsContainer.style.display = 'block';
            }
        } catch (error) {
            console.error('Search error:', error);
            if (resultsContainer) {
                resultsContainer.innerHTML = '<p style="text-align: center; color: #EF4444;">Search failed. Please try again.</p>';
                resultsContainer.style.display = 'block';
            }
        }
    }, 200);
}

// PJN452: View user profile from search and hide search results
// PJ501: Added block check before viewing profile
async function viewUserProfileFromSearch(userId) {
    // PJ501: Check if blocked by this user first
    try {
        const blockCheckResponse = await fetch(`/api/users/${userId}/check-blocked`, { credentials: 'include' });
        if (blockCheckResponse.ok) {
            const blockStatus = await blockCheckResponse.json();
            if (blockStatus.blockedBy || blockStatus.is_blocked) {
                // Show Account Not Available message
                const lang = localStorage.getItem('selectedLanguage') || 'en';
                const messages = {
                    'en': 'Account Not Available',
                    'he': 'חשבון לא זמין',
                    'ar': 'الحساب غير متاح',
                    'ru': 'Аккаунт недоступен'
                };
                if (typeof showNotification === 'function') {
                    showNotification(messages[lang] || messages['en'], 'error');
                } else {
                    // Fallback: showNotification polyfill should always be available
                    console.warn('showNotification not available, message:', messages[lang] || messages['en']);
                }
                return;
            }
        }
    } catch (e) {
        console.error('Error checking block status:', e);
    }
    
    // Hide search results
    const resultsContainer = document.getElementById('followSearchResults');
    if (resultsContainer) {
        resultsContainer.style.display = 'none';
        resultsContainer.innerHTML = '';
    }
    // Clear search input
    const searchInput = document.getElementById('followSearchInput');
    if (searchInput) {
        searchInput.value = '';
    }
    // View the profile
    if (typeof window.viewUserProfile === 'function') {
        window.viewUserProfile(userId);
    }
}

// PJN452: Follow user by ID from search
async function followUserById(userId) {
    try {
        const response = await fetch(`/api/follow/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ note: '' })
        });
        const data = await response.json();
        if (data.success) {
            if (typeof showNotification === 'function') {
                showNotification(translateCircle('circles.now_following_short') || 'Now following user', 'success');
            }
            // Refresh following list if function exists
            if (typeof window.loadFollowing === 'function') {
                window.loadFollowing();
            }
        } else {
            if (typeof showNotification === 'function') {
                showNotification(data.error || translateCircle('circles.follow_failed_short') || 'Failed to follow', 'error');
            }
        }
    } catch (error) {
        console.error('Follow error:', error);
        if (typeof showNotification === 'function') {
            showNotification(translateCircle('circles.follow_failed') || 'Failed to follow user', 'error');
        }
    }
}

// PJN452: Block user from search
async function blockUserFromSearch(userId, username) {
    if (typeof window.blockUser === 'function') {
        await window.blockUser(userId, username);
        // Refresh following list
        if (typeof window.loadFollowing === 'function') {
            window.loadFollowing();
        }
    }
}

// PJ601: Unblock user from search
async function unblockUserFromSearch(userId) {
    try {
        const response = await fetch(`/api/users/${userId}/unblock`, {
            method: 'POST',
            credentials: 'include'
        });
        
        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to unblock user');
        }
        
        const lang = localStorage.getItem('selectedLanguage') || 'en';
        const successMessages = {
            'en': 'User unblocked successfully',
            'he': 'החסימה הוסרה בהצלחה',
            'ar': 'تم إلغاء حظر المستخدم بنجاح',
            'ru': 'Пользователь разблокирован'
        };
        if (typeof showNotification === 'function') {
            showNotification(successMessages[lang] || successMessages['en'], 'success');
        }
        
        // Refresh following list
        if (typeof window.loadFollowing === 'function') {
            window.loadFollowing();
        }
    } catch (error) {
        console.error('Error unblocking user:', error);
        if (typeof showNotification === 'function') {
            showNotification(error.message || 'Failed to unblock user', 'error');
        }
    }
}

// Export new functions
window.viewUserProfileFromSearch = viewUserProfileFromSearch;
window.followUserById = followUserById;
window.blockUserFromSearch = blockUserFromSearch;
window.unblockUserFromSearch = unblockUserFromSearch;

// Export the new functions
window.updateFollowingSection = updateFollowingSection;
window.addUserSearchToFollowing = addUserSearchToFollowing;
window.searchUsersToFollow = searchUsersToFollow;
window.searchUsersToFollowInstant = searchUsersToFollowInstant;
window.followWithNote = followWithNote;
window.unfollowUser = unfollowUser;
window.updateFollowButtons = updateFollowButtons;

// Add initialization for new features
const originalDOMContentLoaded = document.addEventListener;
document.addEventListener('DOMContentLoaded', function() {
    // Check for following section and initialize if present
    setTimeout(() => {
        if (document.getElementById('followingSection')) {
            updateFollowingSection();
            // Initialize follow buttons after a delay
            setTimeout(() => {
                updateFollowButtons();
            }, 500);
        }
    }, 1000);
});

console.log('Circles-messages.js 10LinkN3 - All 3 member-name rendering paths now have onclick + #667eea');

// MS-6: Orientation change viewport recalculation for messages
(function() {
    function recalcMessagesViewport() {
        const container = document.getElementById('messagesContainer') || document.querySelector('.messages-container');
        if (container) {
            container.style.maxHeight = window.innerHeight - 20 + 'px';
        }
        const chatContainer = document.querySelector('.chat-messages');
        if (chatContainer) {
            chatContainer.style.maxHeight = (window.innerHeight - 150) + 'px';
        }
    }
    window.addEventListener('orientationchange', function() {
        setTimeout(recalcMessagesViewport, 100);
        setTimeout(recalcMessagesViewport, 300);
    });
    window.addEventListener('resize', recalcMessagesViewport);
})();
